import fs from 'node:fs';
import path from 'node:path';
import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { initStore, COUPLE_PROFILE } from './store/dataStore.js';
import memoriesRouter from './routes/memories.js';
import notesRouter from './routes/notes.js';
import gamesRouter from './routes/games.js';
import audioRouter from './routes/audio.js';

export function createApp() {
  const app = express();

  // Allow localhost in dev, *.vercel.app previews, and explicit CORS_ORIGIN from Render env
  const rawOrigins = process.env.CORS_ORIGIN || '';
  const allowedOrigins = rawOrigins
    .split(',')
    .map((o) => o.trim())
    .filter(Boolean);

  const corsOptions = {
    origin: (origin, callback) => {
      if (!origin) return callback(null, true);
      if (/^https?:\/\/localhost(:\d+)?$/.test(origin)) return callback(null, true);
      if (/\.vercel\.app$/.test(origin)) return callback(null, true);
      if (allowedOrigins.includes(origin)) return callback(null, true);
      return callback(new Error(`CORS: origin "${origin}" not allowed`));
    },
    credentials: true,
  };

  app.use(cors(corsOptions));
  app.use(express.json({ limit: '2mb' }));

  const uploadsDir = path.resolve(process.cwd(), 'uploads');
  fs.mkdirSync(uploadsDir, { recursive: true });
  app.use('/uploads', express.static(uploadsDir));

  app.get('/api/health', (_req, res) => {
    res.json({
      ok: true,
      service: 'soyel-mizrah-backend',
      storage: 'in-memory-json',
      env: process.env.NODE_ENV || 'development',
      couple: COUPLE_PROFILE,
    });
  });

  app.use('/api/memories', memoriesRouter);
  app.use('/api/notes', notesRouter);
  app.use('/api/games', gamesRouter);
  app.use('/api/audio', audioRouter);

  // Serve built frontend locally when frontend/dist exists
  const frontendDist = path.resolve(process.cwd(), '../frontend/dist');
  if (fs.existsSync(frontendDist)) {
    app.use(express.static(frontendDist));
    app.get(/^(?!\/api\/|\/uploads\/).*/, (_req, res) => {
      res.sendFile(path.join(frontendDist, 'index.html'));
    });
  }

  app.use((err, _req, res, _next) => {
    console.error('[API Error]', err.message);
    res.status(err.status || 500).json({ error: err.message || 'Internal server error' });
  });

  return app;
}

const isDirectRun =
  process.argv[1] &&
  path.resolve(process.argv[1]) ===
    path.resolve(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'));

if (isDirectRun) {
  const PORT = Number(process.env.PORT || 5000);
  initStore();
  const app = createApp();
  app.listen(PORT, '0.0.0.0', () => {
    console.log(
      `[Backend] Soyel ♥ Mizrah API running on http://0.0.0.0:${PORT} (no MongoDB required)`
    );
  });
}
