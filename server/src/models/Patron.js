import mongoose from 'mongoose';

const patronSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    role: { type: String, default: 'Patron, The ShED Forum', trim: true },
    institution: { type: String, default: '', trim: true },
    designation: { type: String, default: '', trim: true },
    messageTitle: { type: String, default: '', trim: true },
    quote: { type: String, default: '', trim: true },
    fullMessage: { type: String, default: '', trim: true },
    image: { type: String, default: '/images/hero/slide-3-campus.jpg', trim: true },
    featured: { type: Boolean, default: false },
    isVerbatimMessage: { type: Boolean, default: false },
    order: { type: Number, default: 100 }
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
      transform: (doc, ret) => {
        ret.id = ret._id.toString();
        return ret;
      }
    },
    toObject: { virtuals: true }
  }
);

patronSchema.index({ order: 1, createdAt: -1 });

export const Patron = mongoose.models.Patron || mongoose.model('Patron', patronSchema);
