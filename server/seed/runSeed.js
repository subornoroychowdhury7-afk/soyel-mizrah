import 'dotenv/config';
import { connectDatabase, disconnectDatabase } from '../config/db.js';
import { ensureSeeded } from './seedData.js';

async function run() {
  await connectDatabase();
  await ensureSeeded();
  console.log('[Seed] Completed successfully.');
  await disconnectDatabase();
}

run().catch((err) => {
  console.error('[Seed] Failed:', err);
  process.exit(1);
});
