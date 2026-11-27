import fs from 'node:fs';
import path from 'node:path';
import express from 'express';
import multer from 'multer';
import { AudioConfig } from '../models/AudioConfig.js';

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
  const publicAudioPath = path.resolve(process.cwd(), '../client/public/audio/be-intehaan.mp3');
  const distAudioPath = path.resolve(process.cwd(), '../client/dist/audio/be-intehaan.mp3');
  return fs.existsSync(publicAudioPath) || fs.existsSync(distAudioPath);
}

const DEFAULT_YOUTUBE_URL = 'https://www.youtube.com/watch?v=72kpFGVJyH8';

router.get('/config', async (_req, res, next) => {
  try {
    let config = await AudioConfig.findOne({ configKey: 'primary-soundtrack' });
    if (!config) {
      config = await AudioConfig.create({
        configKey: 'primary-soundtrack',
        youtubeUrl: DEFAULT_YOUTUBE_URL,
      });
    } else if (!config.youtubeUrl) {
      config.youtubeUrl = DEFAULT_YOUTUBE_URL;
      await config.save();
    }
    res.json({
      config,
      bundledMp3Available: hasBundledMp3(),
    });
  } catch (err) {
    next(err);
  }
});

router.put('/config', async (req, res, next) => {
  try {
    const { youtubeUrl, customAudioUrl, preferMode } = req.body;
    const config = await AudioConfig.findOneAndUpdate(
      { configKey: 'primary-soundtrack' },
      {
        ...(youtubeUrl !== undefined ? { youtubeUrl: youtubeUrl.trim() } : {}),
        ...(customAudioUrl !== undefined ? { customAudioUrl: customAudioUrl.trim() } : {}),
        ...(preferMode ? { preferMode } : {}),
      },
      { new: true, upsert: true }
    );
    res.json({ config, bundledMp3Available: hasBundledMp3() });
  } catch (err) {
    next(err);
  }
});

router.post('/upload', upload.single('audio'), async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No audio file provided.' });
    }
    const audioUrl = `/uploads/${req.file.filename}`;
    const config = await AudioConfig.findOneAndUpdate(
      { configKey: 'primary-soundtrack' },
      { customAudioUrl: audioUrl, preferMode: 'mp3' },
      { new: true, upsert: true }
    );
    res.status(201).json({ config, audioUrl });
  } catch (err) {
    next(err);
  }
});

export default router;
