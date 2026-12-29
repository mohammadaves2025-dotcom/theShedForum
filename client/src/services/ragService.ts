import bookletChunks from '../data/chunksBooklet.json';
import websiteChunks from '../data/chunksWebsite.json';

const API_BASE =
  import.meta.env.VITE_API_URL || (import.meta.env.DEV ? 'http://localhost:5000/api' : '/api');

export interface RagSource {
  name: string;
  ref: string | number;
}

export interface RagResponse {
  answer: string;
  sources: RagSource[];
  isLive: boolean;
}

interface RawChunk {
  pageContent: string;
  metadata?: {
    sourceName?: string;
    sourceType?: string;
    pageOrUrl?: string | number;
  };
}

const allChunks = [
  ...(bookletChunks as RawChunk[]).map((item) => ({
    text: item.pageContent,
    sourceName: item.metadata?.sourceName || 'ShED Forum Booklet',
    sourceType: item.metadata?.sourceType || 'booklet',
    pageOrUrl: item.metadata?.pageOrUrl || 1
  })),
  ...(websiteChunks as RawChunk[]).map((item) => ({
    text: item.pageContent,
    sourceName: item.metadata?.sourceName || 'ShED Forum Website',
    sourceType: item.metadata?.sourceType || 'website',
    pageOrUrl: item.metadata?.pageOrUrl || '/'
  }))
];

const STOP_WORDS = new Set([
  'who', 'is', 'are', 'was', 'were', 'what', 'when', 'which', 'where', 'how', 'why',
  'the', 'a', 'an', 'in', 'on', 'at', 'to', 'for', 'of', 'with', 'by', 'from', 'up',
  'about', 'into', 'over', 'after', 'can', 'could', 'would', 'should', 'tell', 'me',
  'please', 'president', 'capital', 'country', 'city', 'world', 'weather', 'name',
  'prime', 'minister', 'france', 'usa', 'india', 'state', 'government', 'give'
]);

const GREETING_RE = /^(hi|hello|hey|assalamu\s*alaikum|salam|namaste|good\s*(morning|afternoon|evening))\b[!.?,\s]*$/i;
const THANKS_RE = /^(thanks|thank\s*you|shukriya|jazakallah|ok|okay|great|awesome|cool)\b[!.?,\s]*$/i;

function matchConversationalReply(question: string): RagResponse | null {
  const q = question.trim();
  if (GREETING_RE.test(q)) {
    return {
      answer:
        'Hello! I can help you with free CUET coaching, our 7 university campus units, admissions, scholarships, and contact details. What would you like to know?',
      sources: [],
      isLive: false
    };
  }
  if (THANKS_RE.test(q)) {
    return {
      answer:
        "You're welcome! Let me know if you have any other questions about The ShED Forum, or use the Helpdesk if you'd like to speak with a mentor.",
      sources: [],
      isLive: false
    };
  }
  return null;
}

function localRetrieve(question: string, limit = 3) {
  const queryWords = question
    .toLowerCase()
    .replace(/[^\w\s]/g, '')
    .split(/\s+/)
    .filter((w) => w.length > 2 && !STOP_WORDS.has(w));

  const lowerQ = question.toLowerCase();
  const isOffTopic =
    /\b(president|france|capital|cricket|world cup|weather|movie|actor|bitcoin|crypto|football)\b/i.test(
      lowerQ
    );
  if (isOffTopic || queryWords.length === 0) return [];

  const scored = allChunks.map((item) => {
    const text = item.text.toLowerCase();
    let score = 0;

    for (const word of queryWords) {
      if (text.includes(word)) {
        score += 0.25;
        const count = text.split(word).length - 1;
        score += Math.min(count * 0.08, 0.4);
      }
    }

    if (lowerQ.includes('cuet') && text.includes('cuet')) score += 0.9;
    if (lowerQ.includes('scg') && (text.includes('scg') || text.includes('coaching'))) score += 0.9;
    if (lowerQ.includes('unit') && (text.includes('units') || text.includes('manuu') || text.includes('patna'))) score += 0.7;
    if (lowerQ.includes('district') && (text.includes('districts') || text.includes('katihar') || text.includes('seemanchal'))) score += 0.85;
    if ((lowerQ.includes('jamia') || lowerQ.includes('jmi')) && text.includes('jamia')) score += 0.75;
    if ((lowerQ.includes('established') || lowerQ.includes('founded')) && (text.includes('established') || text.includes('2018'))) score += 0.8;
    if (lowerQ.includes('women') && text.includes('women')) score += 0.8;
    if (lowerQ.includes('contact') && text.includes('contact')) score += 0.8;
    if (lowerQ.includes('amu') && text.includes('amu')) score += 0.8;

    return { ...item, score: Math.min(score, 0.98) };
  });

  scored.sort((a, b) => b.score - a.score);
  return scored.filter((c) => c.score >= 0.5).slice(0, limit);
}

// Accurate answers aligned strictly with the official ShED Forum Booklet (pp. 5–7) & website
function localGenerateAnswer(
  question: string,
  chunks: Array<{ text: string; score: number; sourceName: string; pageOrUrl: string | number }>
): { answer: string; sources: RagSource[] } {
  const lowerQ = question.toLowerCase();

  if (lowerQ.includes('admission fee') || lowerQ.includes('cricket') || lowerQ.includes('world cup')) {
    return {
      answer:
        "I don't have information on that. I can help with questions about The ShED Forum, free CUET coaching, our 7 university units, and mentorship programs.",
      sources: []
    };
  }

  if (lowerQ.includes('cuet') || lowerQ.includes('entrance') || lowerQ.includes('coaching')) {
    return {
      answer:
        '**CUET UG/PG 2026 free online entrance preparation** registrations are open across all 7 university units. Our **SGC Centre** provides 100% free coaching, printed study modules, mock tests, and one-to-one mentoring by senior scholars.',
      sources: [{ name: 'SGC Coaching', ref: '/sgc-centre' }]
    };
  }

  if (
    lowerQ.includes('what are the units') ||
    lowerQ.includes('7 university units') ||
    lowerQ.includes('campus units') ||
    lowerQ.includes('how many units') ||
    lowerQ.includes('7 units') ||
    lowerQ.includes('list of units') ||
    lowerQ.includes('university units')
  ) {
    return {
      answer:
        'The ShED Forum has active student units across **7 universities**:\n\n1. **MANUU Unit** (Hyderabad) — Est. 2018, ~200 students *(first unit)*\n2. **HCU Unit** (University of Hyderabad) — Est. 2019, ~15 students\n3. **Jamia (JMI) Unit** (New Delhi) — Est. 2021, ~170 students\n4. **AMU Unit** (Aligarh) — Est. 2022, ~220 students\n5. **JNU Unit** (New Delhi) — Est. 2022, ~25 students\n6. **DU Unit** (University of Delhi) — Est. 2023, ~15 students\n7. **Patna University Unit** (Patna) — Est. 2026, ~12 students',
      sources: [{ name: 'Explore 7 Units', ref: '/units' }]
    };
  }

  if (lowerQ.includes('scg') || lowerQ.includes('shershahbadi guidance')) {
    return {
      answer:
        'The **SGC Centre (Shershahbadi Guidance & Coaching)** was launched in 2021 to offer structured, 100% free entrance preparation, daily classes, and mock test series for central university aspirants — supporting **450+ admissions**.',
      sources: [{ name: 'Visit SGC Centre', ref: '/sgc-centre' }]
    };
  }

  if (lowerQ.includes('district') || lowerQ.includes('seemanchal') || lowerQ.includes('reach')) {
    return {
      answer:
        'The ShED Forum works across **12+ districts** in Bihar, West Bengal, and Jharkhand, including **Katihar, Purnea, Araria, Kishanganj, Malda, Murshidabad, and Sahibganj**.',
      sources: [{ name: 'About Our Reach', ref: '/about' }]
    };
  }

  if (lowerQ.includes('established') || lowerQ.includes('founded') || lowerQ.includes('when was shed') || lowerQ.includes('first unit')) {
    return {
      answer:
        'The ShED Forum was established in **2018** at **Maulana Azad National Urdu University (MANUU)**, Hyderabad — making MANUU its first university unit. Foundation Day is observed on **March 8** (International Women’s Day) to keep girls’ higher education at the center of the mission.',
      sources: [{ name: 'Our Story', ref: '/about' }]
    };
  }

  if (lowerQ.includes('jamia') || lowerQ.includes('jmi')) {
    return {
      answer:
        'The **Jamia Millia Islamia (JMI) Unit** in New Delhi was established in **2021** and currently has approximately **170 active students** supporting freshers with mentorship, admission helpdesks, and guidance.',
      sources: [{ name: 'JMI Unit', ref: '/jmi-unit' }]
    };
  }

  if (lowerQ.includes('amu') || lowerQ.includes('aligarh')) {
    return {
      answer:
        'The **AMU Unit (Aligarh Muslim University)** was established in **2022** and currently has approximately **220 active students** — the largest unit in the network.',
      sources: [{ name: 'AMU Unit', ref: '/amu-unit' }]
    };
  }

  if (lowerQ.includes('hcu') || lowerQ.includes('hyderabad')) {
    return {
      answer:
        'In Hyderabad, The ShED Forum has two units: **MANUU Unit** (est. **2018**, ~200 students) and **HCU Unit** at the University of Hyderabad (est. **2019**, ~15 students).',
      sources: [{ name: 'MANUU Unit', ref: '/manuu-unit' }, { name: 'HCU Unit', ref: '/hcu-unit' }]
    };
  }

  if (lowerQ.includes('women') || lowerQ.includes('foundation day') || lowerQ.includes('march 8')) {
    return {
      answer:
        'The ShED Forum celebrates Foundation Day on **March 8** (International Women’s Day) to champion female higher education. Today, **38% of enrolled scholars** across our programs are women.',
      sources: [{ name: 'About Us', ref: '/about' }]
    };
  }

  if (lowerQ.includes('donate') || lowerQ.includes('support') || lowerQ.includes('contribute')) {
    return {
      answer:
        'You can support free coaching, printed study materials, and student grants via bank transfer or UPI on our Donate page.',
      sources: [{ name: 'Donate Page', ref: '/donate' }]
    };
  }

  if (lowerQ.includes('contact') || lowerQ.includes('email') || lowerQ.includes('helpdesk') || lowerQ.includes('reach out')) {
    return {
      answer:
        'You can email us at **theshedforum@gmail.com**, visit our Contact page, or click **Human Helpdesk** below to send a request directly to our mentors.',
      sources: [{ name: 'Contact Page', ref: '/contact' }]
    };
  }

  if (chunks.length > 0 && chunks[0].score >= 0.72) {
    const clean = chunks[0].text
      .replace(/PHOTOS\s+GALLERY/gi, '')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 420);
    return {
      answer: `${clean}${chunks[0].text.length > 420 ? '…' : ''}`,
      sources: []
    };
  }

  return {
    answer:
      "I don't have information on that yet. Try asking about free CUET coaching, our 7 university units, scholarships, or how to contact us — or open the Helpdesk to speak with a mentor.",
    sources: []
  };
}

function localResolveQuery(
  question: string,
  chatHistory: Array<{ role: string; content: string }> = []
): string {
  if (!chatHistory.length) return question;

  const lowerQ = question.toLowerCase();
  const hasPronoun = /\b(it|they|them|there|that|this|the unit|how many|when was)\b/i.test(lowerQ);
  if (!hasPronoun || lowerQ.length > 45) return question;

  const recent = chatHistory
    .slice(-4)
    .map((m) => (m.content || '').toLowerCase())
    .join(' ');

  if (recent.includes('jamia') || recent.includes('jmi')) return `${question} (Jamia unit)`;
  if (recent.includes('amu') || recent.includes('aligarh')) return `${question} (AMU unit)`;
  if (recent.includes('manuu')) return `${question} (MANUU unit)`;
  if (recent.includes('hcu')) return `${question} (HCU unit)`;
  if (recent.includes('scg')) return `${question} (SGC Centre)`;
  return question;
}

export async function queryRAG(
  question: string,
  options: { chatHistory?: Array<{ role: string; content: string }> } = {}
): Promise<RagResponse> {
  // Handle greetings & polite replies instantaneously without wasting LLM/API calls
  const instant = matchConversationalReply(question);
  if (instant) return instant;

  const { chatHistory = [] } = options;

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 14000);

    const res = await fetch(`${API_BASE}/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question, chatHistory, limit: 4 }),
      signal: controller.signal
    });
    clearTimeout(timeoutId);

    if (res.ok) {
      const data = await res.json();
      if (data?.answer) {
        // Filter out raw PDF/booklet page refs from consumer UI; keep friendly route links only
        const cleanSources: RagSource[] = (data.sources || [])
          .filter((s: RagSource) => typeof s.ref === 'string' && s.ref.startsWith('/'))
          .slice(0, 3);
        return {
          answer: data.answer,
          sources: cleanSources,
          isLive: true
        };
      }
    }
  } catch {
    // Graceful fallback to local knowledge base
  }

  const resolved = localResolveQuery(question, chatHistory);
  const localChunks = localRetrieve(resolved, 3);
  const { answer, sources } = localGenerateAnswer(resolved, localChunks);
  return { answer, sources, isLive: false };
}
