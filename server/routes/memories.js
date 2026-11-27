import express from 'express';
import { Memory } from '../models/Memory.js';

const router = express.Router();

router.get('/', async (_req, res, next) => {
  try {
    const memories = await Memory.find().sort({ order: 1, createdAt: 1 });
    res.json({ memories });
  } catch (err) {
    next(err);
  }
});

router.post('/', async (req, res, next) => {
  try {
    const { title, subtitle, dateLabel, category, story, teaseLine, photoUrl } = req.body;
    if (!title?.trim() || !dateLabel?.trim() || !story?.trim()) {
      return res.status(400).json({ error: 'Title, date label, and story are required.' });
    }
    const maxOrderDoc = await Memory.findOne().sort({ order: -1 });
    const nextOrder = maxOrderDoc ? maxOrderDoc.order + 1 : 10;

    const memory = await Memory.create({
      title: title.trim(),
      subtitle: subtitle?.trim() || '',
      dateLabel: dateLabel.trim(),
      category: category || 'moment',
      story: story.trim(),
      teaseLine: teaseLine?.trim() || '',
      photoUrl: photoUrl?.trim() || '/photos/turf-smile.jpg',
      order: nextOrder,
    });
    res.status(201).json({ memory });
  } catch (err) {
    next(err);
  }
});

router.patch('/:id/like', async (req, res, next) => {
  try {
    const memory = await Memory.findByIdAndUpdate(
      req.params.id,
      { $inc: { likes: 1 } },
      { new: true }
    );
    if (!memory) {
      return res.status(404).json({ error: 'Memory not found.' });
    }
    res.json({ memory });
  } catch (err) {
    next(err);
  }
});

router.post('/:id/react', async (req, res, next) => {
  try {
    const { author, text } = req.body;
    if (!author?.trim() || !text?.trim()) {
      return res.status(400).json({ error: 'Author and reaction text are required.' });
    }
    const memory = await Memory.findById(req.params.id);
    if (!memory) {
      return res.status(404).json({ error: 'Memory not found.' });
    }
    memory.reactions.push({ author: author.trim(), text: text.trim() });
    await memory.save();
    res.status(201).json({ memory });
  } catch (err) {
    next(err);
  }
});

router.delete('/:id', async (req, res, next) => {
  try {
    const deleted = await Memory.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Memory not found.' });
    }
    res.json({ ok: true, id: req.params.id });
  } catch (err) {
    next(err);
  }
});

export default router;
