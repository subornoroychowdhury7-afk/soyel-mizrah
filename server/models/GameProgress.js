import mongoose from 'mongoose';

const quizAttemptSchema = new mongoose.Schema(
  {
    playerName: { type: String, default: 'Mizrah', trim: true, maxlength: 50 },
    score: { type: Number, required: true, min: 0 },
    totalQuestions: { type: Number, required: true, min: 1 },
    verdict: { type: String, trim: true, maxlength: 200 },
    createdAt: { type: Date, default: Date.now },
  },
  { _id: true }
);

const gameProgressSchema = new mongoose.Schema(
  {
    profileKey: { type: String, unique: true, default: 'soyel-mizrah' },
    quizHighScore: { type: Number, default: 0 },
    quizAttempts: { type: [quizAttemptSchema], default: [] },
    solvedPuzzles: { type: [String], default: [] },
    bestSlidingMoves: { type: Number, default: null },
    favoritePickupLines: { type: [String], default: [] },
    secretLetterUnlocked: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const GameProgress = mongoose.model('GameProgress', gameProgressSchema);
