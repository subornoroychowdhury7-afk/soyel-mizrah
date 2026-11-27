import fs from 'node:fs';
import path from 'node:path';
import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';

let memoryServer = null;
let dbMode = 'disconnected';

/**
 * Connects to MongoDB via MONGODB_URI or local mongod, with automatic
 * fallback to an embedded MongoMemoryServer so the MERN app runs anywhere.
 */
export async function connectDatabase() {
  const configuredUri = process.env.MONGODB_URI;
  const localUri = 'mongodb://127.0.0.1:27017/soyel_mizrah';
  const targetUri = configuredUri || localUri;

  try {
    await mongoose.connect(targetUri, {
      serverSelectionTimeoutMS: configuredUri ? 8000 : 2000,
    });
    dbMode = configuredUri ? 'mongodb-atlas-or-custom' : 'mongodb-local';
    console.log(`[DB] Connected to MongoDB (${dbMode})`);
    return { mode: dbMode, uri: targetUri };
  } catch (err) {
    if (configuredUri) {
      throw err;
    }
    console.log('[DB] Local mongod not detected; starting embedded MongoDB instance...');
    const dbDir = path.resolve(process.cwd(), '.mongodb-data');
    fs.mkdirSync(dbDir, { recursive: true });

    memoryServer = await MongoMemoryServer.create({
      instance: {
        dbName: 'soyel_mizrah',
      },
    });

    const uri = memoryServer.getUri();
    await mongoose.connect(uri);
    dbMode = 'mongodb-memory-server';
    console.log(`[DB] Connected to embedded MongoDB (${uri})`);
    return { mode: dbMode, uri };
  }
}

export function getDbStatus() {
  return {
    mode: dbMode,
    readyState: mongoose.connection.readyState,
    name: mongoose.connection.name || 'soyel_mizrah',
  };
}

export async function disconnectDatabase() {
  await mongoose.disconnect();
  if (memoryServer) {
    await memoryServer.stop();
    memoryServer = null;
  }
}
