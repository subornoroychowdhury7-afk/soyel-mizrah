import fs from 'node:fs';
import path from 'node:path';
import express from 'express';
import multer from 'multer';
import { getStore, saveStore } from '../store/dataStore.js';

const router = express.Router();

const uploadDir = path.resolve(process.cwd(), 'uploads');
fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadDir),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname) || '.mp3';
    cb(null, `be-intehaan-custom-${Date.now()}${ext}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 25 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (file.mimetype.startsWith('audio/') || /\.(mp3|wav|ogg|m4a)$/i.test(file.originalname)) {
      cb(null, true);
    } else {
      cb(new Error('Only audio files (.mp3, .wav, .ogg, .m4a) are supported.'));
    }
  },
});

function hasBundledMp3() {
  const publicAudioPath = path.resolve(process.cwd(), '../frontend/public/audio/be-intehaan.mp3');
  const distAudioPath = path.resolve(process.cwd(), '../frontend/dist/audio/be-intehaan.mp3');
  return fs.existsSync(publicAudioPath) || fs.existsSync(distAudioPath);
}

router.get('/config', (_req, res) => {
  const store = getStore();
  res.json({
    config: store.audioConfig,
    bundledMp3Available: hasBundledMp3(),
  });
});

router.put('/config', (req, res) => {
  const { youtubeUrl, customAudioUrl, preferMode } = req.body;
  const store = getStore();
  store.audioConfig = {
    ...store.audioConfig,
    ...(youtubeUrl !== undefined ? { youtubeUrl: youtubeUrl.trim() } : {}),
    ...(customAudioUrl !== undefined ? { customAudioUrl: customAudioUrl.trim() } : {}),
    ...(preferMode ? { preferMode } : {}),
  };
  saveStore();
  res.json({ config: store.audioConfig, bundledMp3Available: hasBundledMp3() });
});

router.post('/upload', upload.single('audio'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No audio file provided.' });
  }
  const audioUrl = `/uploads/${req.file.filename}`;
  const store = getStore();
  store.audioConfig = {
    ...store.audioConfig,
    customAudioUrl: audioUrl,
    preferMode: 'mp3',
  };
  saveStore();
  res.status(201).json({ config: store.audioConfig, audioUrl });
});

export default router;
