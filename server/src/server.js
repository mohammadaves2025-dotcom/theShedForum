import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import crypto from 'crypto';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { initialData } from './data.js';
import { sendHelpdeskNotification } from './emailService.js';
import { connectDB, isConnected } from './db.js';
import { Submission } from './models/Submission.js';
import { GalleryItem } from './models/Gallery.js';
import { Event } from './models/Event.js';
import { Stats } from './models/Stats.js';
import { Patron } from './models/Patron.js';
import multer from 'multer';
import { uploadBufferToCloudinary, isCloudinaryConfigured } from './cloudinary.js';
import { askRagQuestion, retrieveChunks, isRagConfigured } from './ragService.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;
const NODE_ENV = process.env.NODE_ENV || 'development';
const isVercel = Boolean(process.env.VERCEL || process.env.VERCEL_ENV);
const isProduction = NODE_ENV === 'production' || isVercel;

app.set('trust proxy', 1);

// --- Security Headers ---
app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));

// --- CORS Allowlist ---
const envOrigins = (process.env.ALLOWED_ORIGINS || '')
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean);

const defaultOrigins = [
  'https://theshedforum.org',
  'https://www.theshedforum.org',
  'https://theshedforum.vercel.app',
  'http://localhost:5173',
  'http://localhost:4173',
  'http://127.0.0.1:5173'
];
const allowedOrigins = new Set([...defaultOrigins, ...envOrigins]);

app.use(
  cors({
    origin(origin, callback) {
      if (!origin) return callback(null, true);
      if (allowedOrigins.has(origin) || (!isProduction && /^https?:\/\/localhost:\d+$/.test(origin))) {
        return callback(null, true);
      }
      if (/^https:\/\/(the-?shed-?forum)(-[a-z0-9-]+)?\.vercel\.app$/i.test(origin)) {
        return callback(null, true);
      }
      return callback(new Error('Origin not allowed by CORS'));
    },
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
  })
);

app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true, limit: '1mb' }));

// --- Rate Limiters ---
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 180,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Too many requests. Please try again shortly.' }
});

const ragLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Rate limit exceeded for AI assistant. Please wait a minute.' }
});

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Too many form submissions. Please try again later.' }
});

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Too many login attempts. Please wait 15 minutes.' }
});

// --- Lightweight In-Memory TTL Cache ---
const responseCache = new Map();
const CACHE_TTL_MS = 60 * 1000;

function getCache(key) {
  const entry = responseCache.get(key);
  if (!entry) return null;
  if (Date.now() > entry.expiresAt) {
    responseCache.delete(key);
    return null;
  }
  return entry.value;
}

function setCache(key, value, ttlMs = CACHE_TTL_MS) {
  responseCache.set(key, { value, expiresAt: Date.now() + ttlMs });
}

const isValidObjectId = (id) => typeof id === 'string' && mongoose.Types.ObjectId.isValid(id);

function pickFields(source, allowedKeys) {
  const out = {};
  if (!source || typeof source !== 'object' || Array.isArray(source)) return out;
  for (const key of allowedKeys) {
    if (key.startsWith('$') || key.includes('.')) continue;
    if (Object.prototype.hasOwnProperty.call(source, key) && source[key] !== undefined) {
      out[key] = source[key];
    }
  }
  return out;
}

function isSafeUrl(value) {
  if (!value || typeof value !== 'string') return false;
  const trimmed = value.trim();
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

const ALLOWED_CONTACT_STATUSES = new Set([
  'New Inquiry',
  'Contacted',
  'Mentor Assigned',
  'Admitted',
  'Closed'
]);

function invalidateCache(prefix) {
  for (const key of responseCache.keys()) {
    if (!prefix || key.startsWith(prefix)) {
      responseCache.delete(key);
    }
  }
}

// --- HMAC-Signed Admin Auth Tokens ---
const TOKEN_SECRET = process.env.ADMIN_TOKEN_SECRET || process.env.JWT_SECRET || crypto.randomBytes(32).toString('hex');
const TOKEN_TTL_MS = 12 * 60 * 60 * 1000;

function createAdminToken(payload) {
  const data = Buffer.from(JSON.stringify({ ...payload, exp: Date.now() + TOKEN_TTL_MS })).toString('base64url');
  const sig = crypto.createHmac('sha256', TOKEN_SECRET).update(data).digest('base64url');
  return `${data}.${sig}`;
}

function verifyAdminToken(token) {
  if (!token || typeof token !== 'string' || !token.includes('.')) return null;
  const [data, sig] = token.split('.');
  if (!data || !sig) return null;
  const expected = crypto.createHmac('sha256', TOKEN_SECRET).update(data).digest('base64url');
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expected);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) return null;
  try {
    const parsed = JSON.parse(Buffer.from(data, 'base64url').toString('utf8'));
    if (!parsed.exp || Date.now() > parsed.exp) return null;
    return parsed;
  } catch {
    return null;
  }
}

function requireAdmin(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7).trim() : '';
  const session = verifyAdminToken(token);
  if (!session) {
    return res.status(401).json({ success: false, message: 'Unauthorized. Please log in to the Admin Portal.' });
  }
  req.admin = session;
  next();
}

// Serve static gallery assets if requested directly from backend
app.use('/gallery', express.static(path.join(__dirname, '../../client/public/gallery')));
app.use('/images', express.static(path.join(__dirname, '../../client/public/images')));

// In-Memory Database store with initial data fallback
let db = { ...initialData };

// --- Automatic Seeding for Fresh MongoDB Atlas Instance ---
async function seedInitialDataIfEmpty() {
  try {
    if (!isConnected()) return;

    // Seed Gallery
    const galleryCount = await GalleryItem.countDocuments();
    if (galleryCount === 0 && initialData.gallery?.length > 0) {
      await GalleryItem.insertMany(initialData.gallery.map(item => ({
        title: item.title,
        unit: item.unit || 'general',
        category: item.category || 'Campus Life',
        eventTag: item.category || 'Unit Gathering',
        type: item.type || 'photo',
        url: item.url,
        caption: item.caption || '',
        isHero: item.url === '/gallery/jmi-unit/jmi-group-centenary-gate-01.jpg'
      })));
      console.log('✓ [MongoDB Seed] Seeded authentic campus gallery assets');
    }

    // Seed Events
    const eventsCount = await Event.countDocuments();
    if (eventsCount === 0 && initialData.events?.length > 0) {
      await Event.insertMany(initialData.events);
      console.log('✓ [MongoDB Seed] Seeded initial events and announcements');
    }

    // Seed Stats
    const statsCount = await Stats.countDocuments();
    if (statsCount === 0 && initialData.stats) {
      await Stats.create(initialData.stats);
      console.log('✓ [MongoDB Seed] Seeded organization impact numbers');
    }
  } catch (err) {
    console.error('Seed check warning:', err.message);
  }
}

// Initial DB connect attempt on startup
connectDB().then(() => {
  if (isConnected()) {
    seedInitialDataIfEmpty();
  }
});

// Multer configuration: store validated image buffers in memory for streaming to Cloudinary
const ALLOWED_MIME = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/gif']);
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 12 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (ALLOWED_MIME.has(file.mimetype)) return cb(null, true);
    cb(new Error('Only JPEG, PNG, WebP, and GIF images are allowed.'));
  }
});

// Middleware to ensure DB connection is ready on each request
app.use(async (req, res, next) => {
  if (process.env.MONGODB_URI && !isConnected()) {
    await connectDB();
  }
  next();
});

// --- Express Router for Dual /api and Root Mounting ---
const router = express.Router();
router.use(apiLimiter);

// Health Check
router.get('/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    environment: NODE_ENV,
    isVercel,
    database: isConnected() ? 'MongoDB Atlas (Connected)' : 'In-Memory (Fallback)',
    cloudinary: isCloudinaryConfigured() ? 'Cloudinary (Ready)' : 'Awaiting credentials in .env',
    rag: isRagConfigured() ? 'Gemini + Atlas Vector Search (Ready)' : 'Local fallback mode',
    organization: 'The ShED Forum', 
    timestamp: new Date().toISOString() 
  });
});

// Organization Stats
router.get('/stats', async (req, res) => {
  res.set('Cache-Control', 'public, max-age=60, stale-while-revalidate=300');
  const cached = getCache('stats');
  if (cached) return res.json({ success: true, data: cached });
  try {
    if (isConnected()) {
      const statsDoc = await Stats.findOne().sort({ createdAt: -1 }).lean();
      if (statsDoc) {
        setCache('stats', statsDoc);
        return res.json({ success: true, data: statsDoc });
      }
    }
    res.json({ success: true, data: db.stats });
  } catch (e) {
    res.json({ success: true, data: db.stats });
  }
});

router.put('/stats', requireAdmin, async (req, res) => {
  try {
    const updates = pickFields(req.body, [
      'totalGraduates',
      'activeUnits',
      'districtsCovered',
      'coachingBeneficiaries',
      'womenParticipationRate',
      'establishedYear'
    ]);
    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ success: false, message: 'No valid stats fields provided.' });
    }
    invalidateCache('stats');
    if (isConnected()) {
      const updated = await Stats.findOneAndUpdate({}, { $set: updates }, { upsert: true, new: true });
      return res.json({ success: true, message: 'Stats updated in MongoDB', data: updated });
    }
    db.stats = { ...db.stats, ...updates };
    res.json({ success: true, message: 'Stats updated successfully', data: db.stats });
  } catch (e) {
    res.status(500).json({ success: false, message: 'Failed to update stats.' });
  }
});

// University Units (Static NGO units definition)
router.get('/units', (req, res) => {
  res.json({ success: true, data: db.universityUnits });
});

router.get('/units/:id', (req, res) => {
  const unit = db.universityUnits.find(u => u.id === req.params.id || u.code.toLowerCase() === req.params.id.toLowerCase());
  if (!unit) {
    return res.status(404).json({ success: false, message: 'Unit not found' });
  }
  res.json({ success: true, data: unit });
});

// Initiatives
router.get('/initiatives', (req, res) => {
  res.json({ success: true, data: db.initiatives });
});

router.get('/initiatives/:id', (req, res) => {
  const item = db.initiatives.find(i => i.id === req.params.id);
  if (!item) {
    return res.status(404).json({ success: false, message: 'Initiative not found' });
  }
  res.json({ success: true, data: item });
});

// Patrons & Leadership (MongoDB-backed with fallback)
router.get('/patrons', async (req, res) => {
  res.set('Cache-Control', 'public, max-age=60, stale-while-revalidate=300');
  const cached = getCache('patrons');
  if (cached) return res.json({ success: true, data: cached });
  try {
    if (isConnected()) {
      const patrons = await Patron.find().sort({ order: 1, createdAt: -1 }).lean();
      if (patrons.length > 0) {
        const mapped = patrons.map((p) => ({ ...p, id: p._id.toString() }));
        setCache('patrons', mapped);
        return res.json({ success: true, data: mapped });
      }
    }
    res.json({ success: true, data: db.patrons });
  } catch (e) {
    res.json({ success: true, data: db.patrons });
  }
});

router.post('/patrons', requireAdmin, upload.single('image'), async (req, res) => {
  invalidateCache('patrons');
  try {
    let imageUrl = req.body.image || req.body.url || '/images/hero/slide-3-campus.jpg';
    if (req.file) {
      if (!isCloudinaryConfigured()) {
        return res.status(503).json({
          success: false,
          message: 'Cloudinary is not configured in server/.env.'
        });
      }
      const uploadResult = await uploadBufferToCloudinary(req.file.buffer, 'shed_forum/patrons');
      imageUrl = uploadResult.url;
    }

    const payload = {
      name: req.body.name,
      role: req.body.role || 'Patron, The ShED Forum',
      institution: req.body.institution || req.body.designation || '',
      designation: req.body.designation || req.body.institution || '',
      messageTitle: req.body.messageTitle || '',
      quote: req.body.quote || '',
      fullMessage: req.body.fullMessage || '',
      image: imageUrl,
      featured: req.body.featured === true || req.body.featured === 'true',
      isVerbatimMessage: req.body.isVerbatimMessage !== false && req.body.isVerbatimMessage !== 'false',
      order: Number(req.body.order) || 100
    };

    if (!payload.name || !payload.name.trim()) {
      return res.status(400).json({ success: false, message: 'Patron name is required.' });
    }
    if (!isSafeUrl(payload.image)) {
      return res.status(400).json({ success: false, message: 'Invalid image URL protocol.' });
    }

    if (isConnected()) {
      const created = await Patron.create(payload);
      return res.status(201).json({
        success: true,
        message: 'Patron added to MongoDB',
        data: { ...created.toObject(), id: created._id.toString() }
      });
    }

    const fallback = { id: 'p_' + Date.now().toString(), ...payload };
    db.patrons.push(fallback);
    res.status(201).json({ success: true, message: 'Patron added', data: fallback });
  } catch (e) {
    res.status(500).json({ success: false, message: e.message });
  }
});

router.put('/patrons/:id', requireAdmin, upload.single('image'), async (req, res) => {
  invalidateCache('patrons');
  try {
    const updates = pickFields(req.body, [
      'name',
      'role',
      'institution',
      'designation',
      'messageTitle',
      'quote',
      'fullMessage',
      'image',
      'featured',
      'isVerbatimMessage',
      'order'
    ]);
    if (req.file) {
      if (!isCloudinaryConfigured()) {
        return res.status(503).json({ success: false, message: 'Cloudinary is not configured in server/.env.' });
      }
      const uploadResult = await uploadBufferToCloudinary(req.file.buffer, 'shed_forum/patrons');
      updates.image = uploadResult.url;
    }
    if (updates.image !== undefined && !isSafeUrl(updates.image)) {
      return res.status(400).json({ success: false, message: 'Invalid image URL protocol.' });
    }
    if (typeof updates.featured === 'string') updates.featured = updates.featured === 'true';
    if (typeof updates.isVerbatimMessage === 'string') updates.isVerbatimMessage = updates.isVerbatimMessage === 'true';
    if (updates.order !== undefined) updates.order = Number(updates.order) || 100;

    if (isConnected()) {
      if (!isValidObjectId(req.params.id)) {
        return res.status(404).json({ success: false, message: 'Patron not found' });
      }
      const updated = await Patron.findByIdAndUpdate(req.params.id, { $set: updates }, { new: true });
      if (!updated) return res.status(404).json({ success: false, message: 'Patron not found' });
      return res.json({
        success: true,
        message: 'Patron updated in MongoDB',
        data: { ...updated.toObject(), id: updated._id.toString() }
      });
    }

    const idx = db.patrons.findIndex((p) => p.id === req.params.id);
    if (idx === -1) return res.status(404).json({ success: false, message: 'Patron not found' });
    db.patrons[idx] = { ...db.patrons[idx], ...updates };
    res.json({ success: true, message: 'Patron updated', data: db.patrons[idx] });
  } catch (e) {
    res.status(500).json({ success: false, message: e.message });
  }
});

router.delete('/patrons/:id', requireAdmin, async (req, res) => {
  invalidateCache('patrons');
  try {
    if (isConnected()) {
      if (!isValidObjectId(req.params.id)) {
        return res.status(404).json({ success: false, message: 'Patron not found' });
      }
      const deleted = await Patron.findByIdAndDelete(req.params.id);
      if (!deleted) return res.status(404).json({ success: false, message: 'Patron not found' });
      return res.json({ success: true, message: 'Patron deleted from MongoDB' });
    }
    db.patrons = db.patrons.filter((p) => p.id !== req.params.id);
    res.json({ success: true, message: 'Patron deleted' });
  } catch (e) {
    res.status(500).json({ success: false, message: e.message });
  }
});

// News & Events
router.get('/events', async (req, res) => {
  res.set('Cache-Control', 'public, max-age=60, stale-while-revalidate=300');
  const cached = getCache('events');
  if (cached) return res.json({ success: true, data: cached });
  try {
    if (isConnected()) {
      const events = await Event.find().sort({ createdAt: -1 }).lean();
      if (events.length > 0) {
        const mapped = events.map((e) => ({ ...e, id: e._id.toString() }));
        setCache('events', mapped);
        return res.json({ success: true, data: mapped });
      }
    }
    res.json({ success: true, data: db.events });
  } catch (e) {
    res.json({ success: true, data: db.events });
  }
});

router.post('/events', requireAdmin, async (req, res) => {
  try {
    const payload = pickFields(req.body, ['title', 'date', 'category', 'location', 'summary', 'details']);
    if (!payload.title || typeof payload.title !== 'string') {
      return res.status(400).json({ success: false, message: 'Event title is required.' });
    }
    invalidateCache('events');
    if (isConnected()) {
      const newEvent = await Event.create(payload);
      const resEvent = { ...newEvent.toObject(), id: newEvent._id.toString() };
      return res.status(201).json({ success: true, message: 'Event added to MongoDB', data: resEvent });
    }
    const newEvent = {
      id: Date.now().toString(),
      ...payload,
      date: payload.date || new Date().toISOString().split('T')[0]
    };
    db.events.unshift(newEvent);
    res.status(201).json({ success: true, message: 'Event added', data: newEvent });
  } catch (e) {
    res.status(500).json({ success: false, message: 'Failed to create event.' });
  }
});

router.put('/events/:id', requireAdmin, async (req, res) => {
  try {
    const updates = pickFields(req.body, ['title', 'date', 'category', 'location', 'summary', 'details']);
    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ success: false, message: 'No valid event fields provided.' });
    }
    invalidateCache('events');
    if (isConnected()) {
      if (!isValidObjectId(req.params.id)) {
        return res.status(404).json({ success: false, message: 'Event not found' });
      }
      const updated = await Event.findByIdAndUpdate(req.params.id, { $set: updates }, { new: true });
      if (!updated) return res.status(404).json({ success: false, message: 'Event not found' });
      return res.json({
        success: true,
        message: 'Event updated in MongoDB',
        data: { ...updated.toObject(), id: updated._id.toString() }
      });
    }
    const idx = db.events.findIndex((e) => e.id === req.params.id || e._id === req.params.id);
    if (idx === -1) return res.status(404).json({ success: false, message: 'Event not found' });
    db.events[idx] = { ...db.events[idx], ...updates };
    res.json({ success: true, message: 'Event updated', data: db.events[idx] });
  } catch (e) {
    res.status(500).json({ success: false, message: 'Failed to update event.' });
  }
});

router.delete('/events/:id', requireAdmin, async (req, res) => {
  try {
    invalidateCache('events');
    if (isConnected() && isValidObjectId(req.params.id)) {
      const deleted = await Event.findByIdAndDelete(req.params.id);
      if (deleted) {
        return res.json({ success: true, message: 'Event deleted from MongoDB' });
      }
      return res.status(404).json({ success: false, message: 'Event not found' });
    }
    const before = db.events.length;
    db.events = db.events.filter(e => e.id !== req.params.id && e._id !== req.params.id);
    if (db.events.length === before && isConnected()) {
      return res.status(404).json({ success: false, message: 'Event not found' });
    }
    res.json({ success: true, message: 'Event deleted' });
  } catch (e) {
    res.status(500).json({ success: false, message: e.message });
  }
});

// Gallery Items
router.get('/gallery', async (req, res) => {
  res.set('Cache-Control', 'public, max-age=60, stale-while-revalidate=300');
  const cached = getCache('gallery');
  if (cached) return res.json({ success: true, data: cached });
  try {
    if (isConnected()) {
      const items = await GalleryItem.find().sort({ createdAt: -1 }).lean();
      if (items.length > 0) {
        const mapped = items.map((item) => ({ ...item, id: item._id.toString() }));
        setCache('gallery', mapped);
        return res.json({ success: true, data: mapped });
      }
    }
    res.json({ success: true, data: db.gallery });
  } catch (e) {
    res.json({ success: true, data: db.gallery });
  }
});

// Standalone Image Upload Endpoint (Returns Cloudinary CDN URL)
router.post('/upload', requireAdmin, upload.single('image'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'No image file uploaded' });
    }

    if (!isCloudinaryConfigured()) {
      return res.status(503).json({ 
        success: false, 
        message: 'Cloudinary credentials are not set in server/.env. Please configure CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET.' 
      });
    }

    const uploadResult = await uploadBufferToCloudinary(req.file.buffer, 'shed_forum/gallery');
    res.status(201).json({
      success: true,
      message: 'Image uploaded to Cloudinary successfully',
      url: uploadResult.url,
      public_id: uploadResult.public_id,
      format: uploadResult.format,
      width: uploadResult.width,
      height: uploadResult.height
    });
  } catch (err) {
    console.error('Cloudinary upload error:', err.message);
    res.status(500).json({ success: false, message: err.message });
  }
});

// Gallery Asset Publisher (Supports JSON or Direct Multipart File Upload)
router.post('/gallery', requireAdmin, upload.single('image'), async (req, res) => {
  invalidateCache('gallery');
  try {
    let imageUrl = req.body.url;

    // If an image file was attached in the request, upload it to Cloudinary
    if (req.file) {
      if (isCloudinaryConfigured()) {
        const uploadResult = await uploadBufferToCloudinary(req.file.buffer, 'shed_forum/gallery');
        imageUrl = uploadResult.url;
      } else {
        return res.status(503).json({
          success: false,
          message: 'Cloudinary credentials are not set in server/.env. Please configure your Cloudinary keys to upload files.'
        });
      }
    }

    if (!imageUrl || !isSafeUrl(imageUrl)) {
      return res.status(400).json({ success: false, message: 'A valid image file or safe HTTP(S)/relative image URL is required' });
    }

    const assetData = {
      title: req.body.title || 'Campus Photo',
      unit: req.body.unit || 'general',
      category: req.body.category || 'Campus Life',
      eventTag: req.body.eventTag || 'Unit Gathering',
      type: req.body.type || 'photo',
      url: imageUrl,
      caption: req.body.caption || '',
      isHero: req.body.isHero === true || req.body.isHero === 'true'
    };

    if (isConnected()) {
      const newItem = await GalleryItem.create(assetData);
      const resItem = { ...newItem.toObject(), id: newItem._id.toString() };
      return res.status(201).json({ success: true, message: 'Gallery asset saved to MongoDB Atlas', data: resItem });
    }

    const newItem = {
      id: 'g_' + Date.now().toString(),
      ...assetData
    };
    db.gallery.unshift(newItem);
    res.status(201).json({ success: true, message: 'Gallery item added', data: newItem });
  } catch (e) {
    res.status(500).json({ success: false, message: e.message });
  }
});

router.put('/gallery/:id', requireAdmin, async (req, res) => {
  invalidateCache('gallery');
  try {
    const allowed = ['title', 'unit', 'category', 'eventTag', 'caption', 'isHero'];
    const updates = {};
    for (const k of allowed) {
      if (req.body[k] !== undefined) updates[k] = req.body[k];
    }
    if (isConnected()) {
      if (!isValidObjectId(req.params.id)) {
        return res.status(404).json({ success: false, message: 'Gallery item not found' });
      }
      const updated = await GalleryItem.findByIdAndUpdate(req.params.id, updates, { new: true });
      if (!updated) return res.status(404).json({ success: false, message: 'Gallery item not found' });
      return res.json({
        success: true,
        message: 'Gallery item updated in MongoDB',
        data: { ...updated.toObject(), id: updated._id.toString() }
      });
    }
    const idx = db.gallery.findIndex((g) => g.id === req.params.id || g._id === req.params.id);
    if (idx === -1) return res.status(404).json({ success: false, message: 'Gallery item not found' });
    db.gallery[idx] = { ...db.gallery[idx], ...updates };
    res.json({ success: true, message: 'Gallery item updated', data: db.gallery[idx] });
  } catch (e) {
    res.status(500).json({ success: false, message: e.message });
  }
});

router.delete('/gallery/:id', requireAdmin, async (req, res) => {
  invalidateCache('gallery');
  try {
    if (isConnected()) {
      if (!isValidObjectId(req.params.id)) {
        return res.status(404).json({ success: false, message: 'Gallery item not found' });
      }
      const deleted = await GalleryItem.findByIdAndDelete(req.params.id);
      if (deleted) {
        return res.json({ success: true, message: 'Gallery item deleted from MongoDB' });
      }
      return res.status(404).json({ success: false, message: 'Gallery item not found' });
    }
    db.gallery = db.gallery.filter(g => g.id !== req.params.id && g._id !== req.params.id);
    res.json({ success: true, message: 'Gallery item deleted' });
  } catch (e) {
    res.status(500).json({ success: false, message: e.message });
  }
});

// Set active hero image live
router.put('/gallery/:id/hero', requireAdmin, async (req, res) => {
  invalidateCache('gallery');
  invalidateCache('stats');
  try {
    if (isConnected()) {
      if (!isValidObjectId(req.params.id)) {
        return res.status(404).json({ success: false, message: 'Gallery item not found' });
      }
      await GalleryItem.updateMany({}, { isHero: false });
      const target = await GalleryItem.findByIdAndUpdate(req.params.id, { isHero: true }, { new: true });
      if (target) {
        await Stats.findOneAndUpdate({}, { 'heroImage.url': target.url, 'heroImage.title': target.title }, { upsert: true });
        return res.json({ success: true, message: 'Hero image updated in MongoDB', data: { ...target.toObject(), id: target._id.toString() } });
      }
      return res.status(404).json({ success: false, message: 'Gallery item not found' });
    }
    db.gallery = db.gallery.map(g => ({
      ...g,
      isHero: (g.id === req.params.id || g._id === req.params.id)
    }));
    const found = db.gallery.find(g => g.id === req.params.id || g._id === req.params.id);
    res.json({ success: true, message: 'Hero image updated', data: found });
  } catch (e) {
    res.status(500).json({ success: false, message: e.message });
  }
});

router.put('/gallery/set-hero', requireAdmin, async (req, res) => {
  invalidateCache('gallery');
  invalidateCache('stats');
  const { url, title } = req.body;
  try {
    if (isConnected()) {
      await GalleryItem.updateMany({}, { isHero: false });
      await GalleryItem.findOneAndUpdate({ url }, { isHero: true });
      await Stats.findOneAndUpdate({}, { 'heroImage.url': url, 'heroImage.title': title || 'Homepage Hero' }, { upsert: true });
      return res.json({ success: true, message: 'Hero image updated in MongoDB' });
    }
    res.json({ success: true, message: 'Hero image updated' });
  } catch (e) {
    res.status(500).json({ success: false, message: e.message });
  }
});

// Contact Form Submission (Helpdesk CRM)
router.post('/contact', contactLimiter, async (req, res) => {
  const { name, email, phone, university, course, district, message, type } = req.body || {};
  if (!name || typeof name !== 'string' || name.trim().length > 120 || (!email && !phone)) {
    return res.status(400).json({ success: false, message: 'Valid name and contact info are required.' });
  }
  const cleanEmail = typeof email === 'string' && !/[\r\n]/.test(email) ? email.trim().slice(0, 160) : '';
  const cleanPhone = typeof phone === 'string' ? phone.trim().slice(0, 40) : '';

  let savedDoc = null;
  const submissionData = {
    name: name.trim().slice(0, 120),
    email: cleanEmail,
    phone: cleanPhone,
    university: typeof university === 'string' ? university.trim().slice(0, 120) : 'General',
    course: typeof course === 'string' ? course.trim().slice(0, 160) : 'CUET / Entrance Preparation',
    district: typeof district === 'string' ? district.trim().slice(0, 120) : 'Seemanchal Region',
    message: typeof message === 'string' ? message.trim().slice(0, 2000) : '',
    type: typeof type === 'string' ? type.trim().slice(0, 80) : 'General Inquiry',
    status: 'New Inquiry'
  };

  try {
    if (isConnected()) {
      const created = await Submission.create(submissionData);
      savedDoc = { ...created.toObject(), id: created._id.toString() };
    }
  } catch (dbErr) {
    console.error('MongoDB save error (falling back to memory):', dbErr.message);
  }

  if (!savedDoc) {
    savedDoc = {
      id: Date.now().toString(),
      ...submissionData,
      createdAt: new Date().toISOString()
    };
    db.contactSubmissions.unshift(savedDoc);
  }

  // Send email notification to client via SMTP
  const emailResult = await sendHelpdeskNotification(savedDoc);

  res.status(201).json({ 
    success: true, 
    message: 'Inquiry submitted successfully! Our help desk will connect with you soon.', 
    data: savedDoc,
    emailStatus: emailResult
  });
});

router.get('/contact', requireAdmin, async (req, res) => {
  try {
    if (isConnected()) {
      const submissions = await Submission.find().sort({ createdAt: -1 });
      if (submissions.length > 0) {
        return res.json({ 
          success: true, 
          data: submissions.map(s => ({ ...s.toObject(), id: s._id.toString() })) 
        });
      }
    }
    res.json({ success: true, data: db.contactSubmissions });
  } catch (e) {
    res.json({ success: true, data: db.contactSubmissions });
  }
});

// Update submission status in CRM
router.put('/contact/:id', requireAdmin, async (req, res) => {
  try {
    const { status } = req.body || {};
    if (typeof status !== 'string' || !ALLOWED_CONTACT_STATUSES.has(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid status value.'
      });
    }
    if (isConnected() && isValidObjectId(req.params.id)) {
      const updated = await Submission.findByIdAndUpdate(
        req.params.id, 
        { $set: { status } }, 
        { new: true }
      );
      if (updated) {
        return res.json({ 
          success: true, 
          message: 'Status updated in MongoDB', 
          data: { ...updated.toObject(), id: updated._id.toString() } 
        });
      }
      return res.status(404).json({ success: false, message: 'Submission not found' });
    }

    const item = db.contactSubmissions.find(s => s.id === req.params.id || s._id === req.params.id);
    if (item) {
      if (req.body.status) item.status = req.body.status;
      return res.json({ success: true, message: 'Status updated', data: item });
    }
    res.status(404).json({ success: false, message: 'Submission not found' });
  } catch (e) {
    res.status(500).json({ success: false, message: e.message });
  }
});

// Delete submission from CRM
router.delete('/contact/:id', requireAdmin, async (req, res) => {
  try {
    if (isConnected() && isValidObjectId(req.params.id)) {
      const deleted = await Submission.findByIdAndDelete(req.params.id);
      if (deleted) {
        return res.json({ success: true, message: 'Submission deleted from MongoDB' });
      }
      return res.status(404).json({ success: false, message: 'Submission not found' });
    }
    db.contactSubmissions = db.contactSubmissions.filter(s => s.id !== req.params.id && s._id !== req.params.id);
    res.json({ success: true, message: 'Submission deleted' });
  } catch (e) {
    res.status(500).json({ success: false, message: e.message });
  }
});

// Ticker Announcement endpoints
router.get('/ticker', async (req, res) => {
  try {
    if (isConnected()) {
      const statsDoc = await Stats.findOne().sort({ createdAt: -1 });
      if (statsDoc && statsDoc.ticker) {
        return res.json({ success: true, data: statsDoc.ticker });
      }
    }
    res.json({
      success: true,
      data: db.ticker || {
        enabled: true,
        category: 'CUET 2026 ALERT',
        text: 'CUET UG/PG 2026 Free Online Entrance Preparation Batch Registrations Now Open across all 7 University Units!',
        link: '/centre'
      }
    });
  } catch (e) {
    res.json({ success: true, data: { enabled: true, category: 'CUET 2026 ALERT', text: 'CUET 2026 Guidance Active', link: '/centre' } });
  }
});

router.put('/ticker', requireAdmin, async (req, res) => {
  const ticker = pickFields(req.body, ['enabled', 'category', 'text', 'link']);
  if (ticker.link !== undefined && !isSafeUrl(ticker.link)) {
    return res.status(400).json({ success: false, message: 'Invalid ticker link URL protocol.' });
  }
  if (typeof ticker.enabled === 'string') ticker.enabled = ticker.enabled === 'true';
  invalidateCache('ticker');
  invalidateCache('stats');
  try {
    if (isConnected()) {
      const updated = await Stats.findOneAndUpdate({}, { $set: { ticker } }, { upsert: true, new: true });
      return res.json({ success: true, message: 'Ticker updated in MongoDB', data: updated.ticker });
    }
    db.ticker = ticker;
    res.json({ success: true, message: 'Ticker updated', data: ticker });
  } catch (e) {
    res.status(500).json({ success: false, message: 'Failed to update ticker.' });
  }
});

// Global NGO Settings endpoints
router.get('/settings', async (req, res) => {
  try {
    if (isConnected()) {
      const statsDoc = await Stats.findOne().sort({ createdAt: -1 });
      if (statsDoc && statsDoc.ngoSettings) {
        return res.json({ success: true, data: statsDoc.ngoSettings });
      }
    }
    res.json({
      success: true,
      data: db.ngoSettings || {
        helplinePhone: '+91 77372-80758',
        helplineEmail: 'theshedforum@gmail.com',
        whatsappGroupUrl: 'https://chat.whatsapp.com/TheShEDForum',
        delhiOffice: 'Batla House, Jamia Nagar, Okhla, New Delhi 110025',
        biharOffice: 'Kishanganj City Center, Line Mohalla, Kishanganj 855107',
        registrationNo: 'S-712/NGO/2018 (Registered Educational Society)'
      }
    });
  } catch (e) {
    res.status(500).json({ success: false, message: e.message });
  }
});

router.put('/settings', requireAdmin, async (req, res) => {
  const ngoSettings = pickFields(req.body, [
    'helplinePhone',
    'helplineEmail',
    'whatsappGroupUrl',
    'delhiOffice',
    'biharOffice',
    'registrationNo'
  ]);
  if (ngoSettings.whatsappGroupUrl !== undefined && !isSafeUrl(ngoSettings.whatsappGroupUrl)) {
    return res.status(400).json({ success: false, message: 'Invalid WhatsApp URL protocol.' });
  }
  invalidateCache('settings');
  invalidateCache('stats');
  try {
    if (isConnected()) {
      const updated = await Stats.findOneAndUpdate({}, { $set: { ngoSettings } }, { upsert: true, new: true });
      return res.json({ success: true, message: 'NGO settings saved in MongoDB', data: updated.ngoSettings });
    }
    db.ngoSettings = ngoSettings;
    res.json({ success: true, message: 'NGO settings saved', data: ngoSettings });
  } catch (e) {
    res.status(500).json({ success: false, message: 'Failed to save settings.' });
  }
});

// Admin Auth Login (HMAC-signed expiring token)
router.post('/admin/login', loginLimiter, (req, res) => {
  const { password } = req.body || {};
  const configuredPassword = process.env.ADMIN_PASSWORD || (!isProduction ? 'shed2026' : '');

  if (!configuredPassword) {
    return res.status(503).json({
      success: false,
      message: 'ADMIN_PASSWORD is not configured on the server.'
    });
  }

  if (typeof password !== 'string' || password.length === 0) {
    return res.status(400).json({ success: false, message: 'Password is required.' });
  }

  const a = Buffer.from(password);
  const b = Buffer.from(configuredPassword);
  const matches = a.length === b.length && crypto.timingSafeEqual(a, b);

  if (matches) {
    const token = createAdminToken({ name: 'ShED Forum Admin', role: 'SuperAdmin' });
    return res.json({
      success: true,
      token,
      user: { name: 'ShED Forum Admin', role: 'SuperAdmin' }
    });
  }

  res.status(401).json({ success: false, message: 'Invalid password.' });
});

// Verify active Admin session token
router.get('/admin/verify', requireAdmin, (req, res) => {
  res.json({
    success: true,
    user: { name: req.admin.name || 'ShED Forum Admin', role: req.admin.role || 'SuperAdmin' }
  });
});

// --- Live ShED RAG AI Endpoints (Gemini + MongoDB Atlas Vector Search) ---
router.post('/chat', ragLimiter, async (req, res) => {
  const startTime = Date.now();
  const { question, chatHistory = [], sourceType, limit = 4 } = req.body || {};

  if (!question || typeof question !== 'string') {
    return res.status(400).json({ error: 'question is required as a string' });
  }

  if (!isRagConfigured()) {
    return res.status(503).json({
      error: 'RAG environment variables missing in server/.env. Using client-side local fallback.'
    });
  }

  try {
    const { answer, sources, chunks, reformulatedQuery } = await askRagQuestion(question, {
      chatHistory,
      sourceType,
      limit
    });

    res.json({
      answer,
      sources,
      chunks: (chunks || []).map((c) => ({
        text: c.text,
        score: c.score,
        sourceName: c.sourceName,
        sourceType: c.sourceType,
        pageOrUrl: c.pageOrUrl
      })),
      reformulatedQuery,
      latencyMs: Date.now() - startTime,
      retrievedCount: (chunks || []).length
    });
  } catch (err) {
    console.error('Error in /api/chat:', err);
    res.status(500).json({
      error: err.message || 'Failed to process RAG question',
      latencyMs: Date.now() - startTime
    });
  }
});

router.post('/retrieve', ragLimiter, async (req, res) => {
  const startTime = Date.now();
  const { question, sourceType, limit = 5 } = req.body || {};

  if (!question || typeof question !== 'string') {
    return res.status(400).json({ error: 'question is required as a string' });
  }

  if (!isRagConfigured()) {
    return res.status(503).json({ error: 'RAG environment variables missing in server/.env.' });
  }

  try {
    const chunks = await retrieveChunks(question, { limit, sourceType });
    res.json({
      chunks: chunks.map((c) => ({
        text: c.text,
        score: c.score,
        sourceName: c.sourceName,
        sourceType: c.sourceType,
        pageOrUrl: c.pageOrUrl
      })),
      count: chunks.length,
      latencyMs: Date.now() - startTime
    });
  } catch (err) {
    console.error('Error in /api/retrieve:', err);
    res.status(500).json({
      error: err.message || 'Vector retrieval failed',
      latencyMs: Date.now() - startTime
    });
  }
});

// Mount router on both '/api' and '/' to ensure 100% compatibility in all environments
app.use('/api', router);
app.use('/', router);

// Clean JSON error handler (handles Multer size/MIME errors & CORS rejections)
app.use((err, req, res, next) => {
  if (!err) return next();
  if (err.code === 'LIMIT_FILE_SIZE') {
    return res.status(400).json({ success: false, message: 'File is too large. Maximum image size is 12 MB.' });
  }
  const status = err.status || 400;
  res.status(status).json({ success: false, message: err.message || 'Request failed.' });
});

// --- Universal Execution Controller (Local Machine, Vercel Services, and Serverless) ---
if (!isVercel) {
  app.listen(PORT, () => {
    console.log(`=======================================================`);
    console.log(`[${NODE_ENV.toUpperCase()}] ShED Forum Backend Server running on port ${PORT}`);
    console.log(`Database:  ${isConnected() ? 'MongoDB Atlas' : 'In-Memory (Awaiting MONGODB_URI)'}`);
    console.log(`=======================================================`);
  });
}

// Export app for Vercel functions/services runtime
export default app;
