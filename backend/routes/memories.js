import express from 'express';
import { getStore, saveStore, makeId, nowIso } from '../store/dataStore.js';

const router = express.Router();

router.get('/', (_req, res) => {
  const store = getStore();
  const memories = [...store.memories].sort((a, b) => (a.order ?? 100) - (b.order ?? 100));
  res.json({ memories });
});

router.post('/', (req, res) => {
  const { title, subtitle, dateLabel, category, story, teaseLine, photoUrl } = req.body;
  if (!title?.trim() || !dateLabel?.trim() || !story?.trim()) {
    return res.status(400).json({ error: 'Title, date label, and story are required.' });
  }

  const store = getStore();
  const maxOrder = store.memories.reduce((max, m) => Math.max(max, m.order || 0), 0);

  const memory = {
    _id: makeId(),
    title: title.trim(),
    subtitle: subtitle?.trim() || '',
    dateLabel: dateLabel.trim(),
    category: category || 'moment',
    story: story.trim(),
    teaseLine: teaseLine?.trim() || '',
    photoUrl: photoUrl?.trim() || '/photos/turf-smile.jpg',
    likes: 0,
    reactions: [],
    order: maxOrder + 1,
    isFeatured: false,
    createdAt: nowIso(),
  };

  store.memories.push(memory);
  saveStore();
  res.status(201).json({ memory });
});

router.patch('/:id/like', (req, res) => {
  const store = getStore();
  const memory = store.memories.find((m) => m._id === req.params.id);
  if (!memory) {
    return res.status(404).json({ error: 'Memory not found.' });
  }
  memory.likes = (memory.likes || 0) + 1;
  saveStore();
  res.json({ memory });
});

router.post('/:id/react', (req, res) => {
  const { author, text } = req.body;
  if (!author?.trim() || !text?.trim()) {
    return res.status(400).json({ error: 'Author and reaction text are required.' });
  }
  const store = getStore();
  const memory = store.memories.find((m) => m._id === req.params.id);
  if (!memory) {
    return res.status(404).json({ error: 'Memory not found.' });
  }
  memory.reactions.push({
    _id: makeId(),
    author: author.trim(),
    text: text.trim(),
    createdAt: nowIso(),
  });
  saveStore();
  res.status(201).json({ memory });
});

router.delete('/:id', (req, res) => {
  const store = getStore();
  const idx = store.memories.findIndex((m) => m._id === req.params.id);
  if (idx === -1) {
    return res.status(404).json({ error: 'Memory not found.' });
  }
  store.memories.splice(idx, 1);
  saveStore();
  res.json({ ok: true, id: req.params.id });
});

export default router;
