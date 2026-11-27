import fs from 'node:fs';
import path from 'node:path';
import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { connectDatabase, getDbStatus } from './config/db.js';
import { ensureSeeded, COUPLE_PROFILE } from './seed/seedData.js';
import memoriesRouter from './routes/memories.js';
import notesRouter from './routes/notes.js';
import gamesRouter from './routes/games.js';
import audioRouter from './routes/audio.js';

export function createApp() {
  const app = express();

  // ── CORS ─────────────────────────────────────────────────────────────────────
  // In production set CORS_ORIGIN in Render env vars (comma-separated URLs).
  // e.g. CORS_ORIGIN=https://soyel-mizrah.vercel.app
  const rawOrigins = process.env.CORS_ORIGIN || '';
  const allowedOrigins = rawOrigins
    .split(',')
    .map((o) => o.trim())
    .filter(Boolean);

  const corsOptions = {
    origin: (origin, callback) => {
      // Allow requests with no origin (mobile apps, curl, Render health checks)
      if (!origin) return callback(null, true);
      // Always allow localhost for local development
      if (/^https?:\/\/localhost(:\d+)?$/.test(origin)) return callback(null, true);
      // Allow any *.vercel.app subdomain (preview deployments)
      if (/\.vercel\.app$/.test(origin)) return callback(null, true);
      // Allow explicit allowlist from env
      if (allowedOrigins.includes(origin)) return callback(null, true);
      return callback(new Error(`CORS: origin "${origin}" not allowed`));
    },
    credentials: true,
  };

  app.use(cors(corsOptions));
  app.use(express.json({ limit: '2mb' }));

  // ── Static uploads ────────────────────────────────────────────────────────────
  const uploadsDir = path.resolve(process.cwd(), 'uploads');
  fs.mkdirSync(uploadsDir, { recursive: true });
  app.use('/uploads', express.static(uploadsDir));

  // ── Health check ──────────────────────────────────────────────────────────────
  app.get('/api/health', (_req, res) => {
    res.json({
      ok: true,
      service: 'soyel-mizrah-api',
      env: process.env.NODE_ENV || 'development',
      db: getDbStatus(),
      couple: COUPLE_PROFILE,
    });
  });

  // ── API routes ────────────────────────────────────────────────────────────────
  app.use('/api/memories', memoriesRouter);
  app.use('/api/notes', notesRouter);
  app.use('/api/games', gamesRouter);
  app.use('/api/audio', audioRouter);

  // ── Serve React SPA in production (only when dist/ exists locally) ────────────
  const clientDist = path.resolve(process.cwd(), '../client/dist');
  if (fs.existsSync(clientDist)) {
    app.use(express.static(clientDist));
    app.get(/^(?!\/api\/|\/uploads\/).*/, (_req, res) => {
      res.sendFile(path.join(clientDist, 'index.html'));
    });
  }

  // ── Global error handler ──────────────────────────────────────────────────────
  app.use((err, _req, res, _next) => {
    console.error('[API Error]', err.message);
    res.status(err.status || 500).json({ error: err.message || 'Internal server error' });
  });

  return app;
}

// ── Bootstrap when run directly ───────────────────────────────────────────────
const isDirectRun =
  process.argv[1] &&
  path.resolve(process.argv[1]) ===
    path.resolve(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'));

if (isDirectRun) {
  const PORT = Number(process.env.PORT || 5000);
  connectDatabase()
    .then(async () => {
      await ensureSeeded();
      const app = createApp();
      app.listen(PORT, '0.0.0.0', () => {
        console.log(
          `[Server] Soyel ♥ Mizrah MERN API → http://0.0.0.0:${PORT}  [${process.env.NODE_ENV || 'development'}]`
        );
      });
    })
    .catch((err) => {
      console.error('[Startup Error]', err);
      process.exit(1);
    });
}
