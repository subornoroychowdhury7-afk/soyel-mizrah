import mongoose from 'mongoose';

const reactionSchema = new mongoose.Schema(
  {
    author: { type: String, required: true, trim: true, maxlength: 40 },
    text: { type: String, required: true, trim: true, maxlength: 280 },
    createdAt: { type: Date, default: Date.now },
  },
  { _id: true }
);

const memorySchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 120 },
    subtitle: { type: String, trim: true, maxlength: 140, default: '' },
    dateLabel: { type: String, required: true, trim: true, maxlength: 60 },
    category: {
      type: String,
      enum: ['first-meet', 'prank', 'anniversary', 'birthday', 'moment'],
      default: 'moment',
    },
    story: { type: String, required: true, trim: true, maxlength: 2000 },
    teaseLine: { type: String, trim: true, maxlength: 300, default: '' },
    photoUrl: { type: String, trim: true, default: '' },
    likes: { type: Number, default: 0, min: 0 },
    reactions: { type: [reactionSchema], default: [] },
    order: { type: Number, default: 100 },
    isFeatured: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const Memory = mongoose.model('Memory', memorySchema);
