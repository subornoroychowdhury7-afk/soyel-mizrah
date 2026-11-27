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

  app.use(cors());
  app.use(express.json({ limit: '2mb' }));

  const uploadsDir = path.resolve(process.cwd(), 'uploads');
  fs.mkdirSync(uploadsDir, { recursive: true });
  app.use('/uploads', express.static(uploadsDir));

  app.get('/api/health', (_req, res) => {
    res.json({
      ok: true,
      service: 'soyel-mizrah-api',
      db: getDbStatus(),
      couple: COUPLE_PROFILE,
    });
  });

  app.use('/api/memories', memoriesRouter);
  app.use('/api/notes', notesRouter);
  app.use('/api/games', gamesRouter);
  app.use('/api/audio', audioRouter);

  const clientDist = path.resolve(process.cwd(), '../client/dist');
  if (fs.existsSync(clientDist)) {
    app.use(express.static(clientDist));
    app.get(/^(?!\/api\/|\/uploads\/).*/, (_req, res) => {
      res.sendFile(path.join(clientDist, 'index.html'));
    });
  }

  app.use((err, _req, res, _next) => {
    console.error('[API Error]', err);
    res.status(err.status || 500).json({
      error: err.message || 'Internal server error',
    });
  });

  return app;
}

const isDirectRun =
  process.argv[1] &&
  path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'));

if (isDirectRun) {
  const PORT = Number(process.env.PORT || 5000);
  connectDatabase()
    .then(async () => {
      await ensureSeeded();
      const app = createApp();
      app.listen(PORT, () => {
        console.log(`[Server] Soyel ♥ Mizrah MERN API running on http://localhost:${PORT}`);
      });
    })
    .catch((err) => {
      console.error('[Startup Error]', err);
      process.exit(1);
    });
}
