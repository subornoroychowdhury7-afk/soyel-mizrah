import express from 'express';
import { LoveNote } from '../models/LoveNote.js';

const router = express.Router();

router.get('/', async (_req, res, next) => {
  try {
    const notes = await LoveNote.find().sort({ isPinned: -1, createdAt: -1 });
    res.json({ notes });
  } catch (err) {
    next(err);
  }
});

router.post('/', async (req, res, next) => {
  try {
    const { author, recipient, message, pickupLine, mood } = req.body;
    if (!author?.trim() || !message?.trim()) {
      return res.status(400).json({ error: 'Author and message are required.' });
    }
    const note = await LoveNote.create({
      author: author.trim(),
      recipient: recipient?.trim() || 'Mizrah',
      message: message.trim(),
      pickupLine: pickupLine?.trim() || '',
      mood: mood || 'romantic',
    });
    res.status(201).json({ note });
  } catch (err) {
    next(err);
  }
});

router.patch('/:id/pin', async (req, res, next) => {
  try {
    const existing = await LoveNote.findById(req.params.id);
    if (!existing) {
      return res.status(404).json({ error: 'Love note not found.' });
    }
    existing.isPinned = !existing.isPinned;
    await existing.save();
    res.json({ note: existing });
  } catch (err) {
    next(err);
  }
});

router.delete('/:id', async (req, res, next) => {
  try {
    const deleted = await LoveNote.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Love note not found.' });
    }
    res.json({ ok: true, id: req.params.id });
  } catch (err) {
    next(err);
  }
});

export default router;
