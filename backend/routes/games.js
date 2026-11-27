import express from 'express';
import { getStore, saveStore, makeId, nowIso, PICKUP_LINES } from '../store/dataStore.js';

const router = express.Router();

router.get('/pickup-lines', (_req, res) => {
  res.json({ pickupLines: PICKUP_LINES });
});

router.get('/progress', (_req, res) => {
  const store = getStore();
  res.json({ progress: store.progress });
});

router.post('/quiz', (req, res) => {
  const { playerName, score, totalQuestions, verdict } = req.body;
  if (typeof score !== 'number' || typeof totalQuestions !== 'number' || totalQuestions < 1) {
    return res.status(400).json({ error: 'Valid score and totalQuestions are required.' });
  }

  const { progress } = getStore();
  progress.quizAttempts.unshift({
    _id: makeId(),
    playerName: (playerName || 'Mizrah').trim(),
    score,
    totalQuestions,
    verdict: verdict || '',
    createdAt: nowIso(),
  });
  progress.quizAttempts = progress.quizAttempts.slice(0, 15);
  if (score > progress.quizHighScore) {
    progress.quizHighScore = score;
  }
  if (score >= Math.ceil(totalQuestions * 0.6)) {
    progress.secretLetterUnlocked = true;
  }
  saveStore();
  res.status(201).json({ progress });
});

router.post('/puzzle', (req, res) => {
  const { puzzleId, moves } = req.body;
  if (!puzzleId?.trim()) {
    return res.status(400).json({ error: 'puzzleId is required.' });
  }

  const { progress } = getStore();
  const id = puzzleId.trim();
  if (!progress.solvedPuzzles.includes(id)) {
    progress.solvedPuzzles.push(id);
  }
  if (id === 'sliding-photo' && typeof moves === 'number' && moves > 0) {
    if (!progress.bestSlidingMoves || moves < progress.bestSlidingMoves) {
      progress.bestSlidingMoves = moves;
    }
  }
  if (progress.solvedPuzzles.length >= 2) {
    progress.secretLetterUnlocked = true;
  }
  saveStore();
  res.json({ progress });
});

router.post('/favorites', (req, res) => {
  const { line } = req.body;
  if (!line?.trim()) {
    return res.status(400).json({ error: 'Pickup line text is required.' });
  }

  const { progress } = getStore();
  const cleaned = line.trim();
  const exists = progress.favoritePickupLines.includes(cleaned);
  if (exists) {
    progress.favoritePickupLines = progress.favoritePickupLines.filter((item) => item !== cleaned);
  } else {
    progress.favoritePickupLines.unshift(cleaned);
  }
  saveStore();
  res.json({ progress, saved: !exists });
});

export default router;
