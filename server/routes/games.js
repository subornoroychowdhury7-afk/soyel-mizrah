import express from 'express';
import { GameProgress } from '../models/GameProgress.js';
import { PICKUP_LINES } from '../seed/seedData.js';

const router = express.Router();

async function getOrCreateProgress() {
  let doc = await GameProgress.findOne({ profileKey: 'soyel-mizrah' });
  if (!doc) {
    doc = await GameProgress.create({ profileKey: 'soyel-mizrah' });
  }
  return doc;
}

router.get('/pickup-lines', (_req, res) => {
  res.json({ pickupLines: PICKUP_LINES });
});

router.get('/progress', async (_req, res, next) => {
  try {
    const progress = await getOrCreateProgress();
    res.json({ progress });
  } catch (err) {
    next(err);
  }
});

router.post('/quiz', async (req, res, next) => {
  try {
    const { playerName, score, totalQuestions, verdict } = req.body;
    if (typeof score !== 'number' || typeof totalQuestions !== 'number' || totalQuestions < 1) {
      return res.status(400).json({ error: 'Valid score and totalQuestions are required.' });
    }
    const progress = await getOrCreateProgress();
    progress.quizAttempts.unshift({
      playerName: (playerName || 'Mizrah').trim(),
      score,
      totalQuestions,
      verdict: verdict || '',
    });
    progress.quizAttempts = progress.quizAttempts.slice(0, 15);
    if (score > progress.quizHighScore) {
      progress.quizHighScore = score;
    }
    if (score >= Math.ceil(totalQuestions * 0.6)) {
      progress.secretLetterUnlocked = true;
    }
    await progress.save();
    res.status(201).json({ progress });
  } catch (err) {
    next(err);
  }
});

router.post('/puzzle', async (req, res, next) => {
  try {
    const { puzzleId, moves } = req.body;
    if (!puzzleId?.trim()) {
      return res.status(400).json({ error: 'puzzleId is required.' });
    }
    const progress = await getOrCreateProgress();
    if (!progress.solvedPuzzles.includes(puzzleId.trim())) {
      progress.solvedPuzzles.push(puzzleId.trim());
    }
    if (puzzleId === 'sliding-photo' && typeof moves === 'number' && moves > 0) {
      if (!progress.bestSlidingMoves || moves < progress.bestSlidingMoves) {
        progress.bestSlidingMoves = moves;
      }
    }
    if (progress.solvedPuzzles.length >= 2) {
      progress.secretLetterUnlocked = true;
    }
    await progress.save();
    res.json({ progress });
  } catch (err) {
    next(err);
  }
});

router.post('/favorites', async (req, res, next) => {
  try {
    const { line } = req.body;
    if (!line?.trim()) {
      return res.status(400).json({ error: 'Pickup line text is required.' });
    }
    const progress = await getOrCreateProgress();
    const cleaned = line.trim();
    const exists = progress.favoritePickupLines.includes(cleaned);
    if (exists) {
      progress.favoritePickupLines = progress.favoritePickupLines.filter((item) => item !== cleaned);
    } else {
      progress.favoritePickupLines.unshift(cleaned);
    }
    await progress.save();
    res.json({ progress, saved: !exists });
  } catch (err) {
    next(err);
  }
});

export default router;
