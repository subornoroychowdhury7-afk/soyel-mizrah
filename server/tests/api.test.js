import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { connectDatabase, disconnectDatabase } from '../config/db.js';
import { ensureSeeded } from '../seed/seedData.js';
import { createApp } from '../index.js';

let server;
let baseUrl;

test.before(async () => {
  await connectDatabase();
  await ensureSeeded();
  const app = createApp();
  server = http.createServer(app);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();
  baseUrl = `http://127.0.0.1:${port}`;
});

test.after(async () => {
  if (server) {
    await new Promise((resolve) => server.close(resolve));
  }
  await disconnectDatabase();
});

test('GET /api/health returns couple profile and active MongoDB connection', async () => {
  const res = await fetch(`${baseUrl}/api/health`);
  assert.equal(res.status, 200);
  const data = await res.json();
  assert.equal(data.ok, true);
  assert.equal(data.couple.boyfriendName, 'Sk Soyel Aftab');
  assert.equal(data.couple.girlfriendName, 'Mizrah');
  assert.equal(data.couple.anniversaryDate, '2024-10-28');
  assert.equal(data.couple.girlfriendDob, '2008-08-31');
  assert.equal(data.db.readyState, 1);
});

test('GET /api/memories returns seeded stairs and Duke toy bike memories', async () => {
  const res = await fetch(`${baseUrl}/api/memories`);
  assert.equal(res.status, 200);
  const { memories } = await res.json();
  assert.ok(memories.length >= 5);
  assert.ok(memories.some((m) => m.title.includes('School Stairs')));
  assert.ok(memories.some((m) => m.title.includes('KTM Duke')));
});

test('POST /api/memories & PATCH /api/memories/:id/like persist to MongoDB', async () => {
  const createRes = await fetch(`${baseUrl}/api/memories`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      title: 'Ice Cream Walk',
      dateLabel: 'Summer Evening',
      category: 'moment',
      story: 'Walking together while laughing about old school stories.',
    }),
  });
  assert.equal(createRes.status, 201);
  const { memory } = await createRes.json();

  const likeRes = await fetch(`${baseUrl}/api/memories/${memory._id}/like`, { method: 'PATCH' });
  assert.equal(likeRes.status, 200);
  const liked = await likeRes.json();
  assert.equal(liked.memory.likes, 1);

  const delRes = await fetch(`${baseUrl}/api/memories/${memory._id}`, { method: 'DELETE' });
  assert.equal(delRes.status, 200);
});

test('Quiz, puzzle, and love notes endpoints persist state cleanly', async () => {
  const quizRes = await fetch(`${baseUrl}/api/games/quiz`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      playerName: 'Mizrah',
      score: 7,
      totalQuestions: 8,
      verdict: 'Certified Souly-Mizrah Icon',
    }),
  });
  assert.equal(quizRes.status, 201);
  const quizData = await quizRes.json();
  assert.equal(quizData.progress.secretLetterUnlocked, true);

  const puzzleRes = await fetch(`${baseUrl}/api/games/puzzle`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ puzzleId: 'sliding-photo', moves: 18 }),
  });
  assert.equal(puzzleRes.status, 200);
  const puzzleData = await puzzleRes.json();
  assert.ok(puzzleData.progress.solvedPuzzles.includes('sliding-photo'));

  const noteRes = await fetch(`${baseUrl}/api/notes`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      author: 'Mizrah',
      recipient: 'Sk Soyel Aftab',
      message: 'Stop teasing me with toy bikes!',
      mood: 'teasing',
    }),
  });
  assert.equal(noteRes.status, 201);
  const noteData = await noteRes.json();
  assert.equal(noteData.note.author, 'Mizrah');

  await fetch(`${baseUrl}/api/notes/${noteData.note._id}`, { method: 'DELETE' });
});
