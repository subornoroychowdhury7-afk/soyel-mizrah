import express from 'express';
import { getStore, saveStore, makeId, nowIso } from '../store/dataStore.js';

const router = express.Router();

router.get('/', (_req, res) => {
  const store = getStore();
  const notes = [...store.notes].sort((a, b) => {
    if (Boolean(b.isPinned) !== Boolean(a.isPinned)) {
      return Number(b.isPinned) - Number(a.isPinned);
    }
    return new Date(b.createdAt) - new Date(a.createdAt);
  });
  res.json({ notes });
});

router.post('/', (req, res) => {
  const { author, recipient, message, pickupLine, mood } = req.body;
  if (!author?.trim() || !message?.trim()) {
    return res.status(400).json({ error: 'Author and message are required.' });
  }
  const store = getStore();
  const note = {
    _id: makeId(),
    author: author.trim(),
    recipient: recipient?.trim() || 'Mizrah',
    message: message.trim(),
    pickupLine: pickupLine?.trim() || '',
    mood: mood || 'romantic',
    isPinned: false,
    createdAt: nowIso(),
  };
  store.notes.unshift(note);
  saveStore();
  res.status(201).json({ note });
});

router.patch('/:id/pin', (req, res) => {
  const store = getStore();
  const note = store.notes.find((n) => n._id === req.params.id);
  if (!note) {
    return res.status(404).json({ error: 'Love note not found.' });
  }
  note.isPinned = !note.isPinned;
  saveStore();
  res.json({ note });
});

router.delete('/:id', (req, res) => {
  const store = getStore();
  const idx = store.notes.findIndex((n) => n._id === req.params.id);
  if (idx === -1) {
    return res.status(404).json({ error: 'Love note not found.' });
  }
  store.notes.splice(idx, 1);
  saveStore();
  res.json({ ok: true, id: req.params.id });
});

export default router;
