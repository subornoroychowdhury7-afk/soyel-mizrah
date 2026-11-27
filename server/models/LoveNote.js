import mongoose from 'mongoose';

const loveNoteSchema = new mongoose.Schema(
  {
    author: {
      type: String,
      required: true,
      trim: true,
      maxlength: 50,
    },
    recipient: {
      type: String,
      default: 'Mizrah',
      trim: true,
      maxlength: 50,
    },
    message: {
      type: String,
      required: true,
      trim: true,
      maxlength: 800,
    },
    pickupLine: {
      type: String,
      trim: true,
      maxlength: 300,
      default: '',
    },
    mood: {
      type: String,
      enum: ['romantic', 'teasing', 'grateful', 'forever'],
      default: 'romantic',
    },
    isPinned: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

export const LoveNote = mongoose.model('LoveNote', loveNoteSchema);
