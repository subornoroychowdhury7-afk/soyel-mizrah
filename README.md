# Sk Soyel Aftab ♥ Mizrah — Anniversary & Birthday Website

A full-stack **MERN** (MongoDB, Express.js, React.js, Node.js) interactive website celebrating **Sk Soyel Aftab** & **Mizrah** — her birthday (**August 31, 2008**), their anniversary (**October 28, 2024**), enhanced memories, couple photography, teasing pickup-line quizzes & puzzles, and a persistent **"Be Intehaan" (Atif Aslam, Race 2)** music player.

## Features
- **Live Relationship Timer & Birthday Countdown:** Real-time counter since October 28, 2024 and countdown to August 31.
- **Enhanced Memories Timeline (MongoDB):** Includes the school stairs & principal's office story, the KTM Duke vs. toy bike prank, photo milestones, heart likes, replies, and an "Add New Memory" modal.
- **Couple Photo Gallery:** Editorial Polaroid gallery with full-screen lightbox for all 5 couple photographs.
- **Persistent "Be Intehaan" (Race 2) Music Bar:** Floating vinyl-disc player visible across the entire site with three modes:
  1. Built-in Acoustic Romantic Synth (works immediately offline).
  2. Local / Uploaded `.mp3` (drop `be-intehaan.mp3` in `client/public/audio/` or upload directly via the player settings button).
  3. YouTube Embed URL saved in MongoDB.
- **Tease Mode Quiz:** 8 tailored questions about Soyel & Mizrah where every answer reveals a pickup line and unlocks a secret love letter in MongoDB.
- **Interactive Puzzles:**
  - 3×3 Sliding Couple Photo Puzzle (tracks best moves in MongoDB).
  - Memory Word Cipher / Scramble (`BE INTEHAAN`, `TOY BIKE`, `PRINCIPAL`, `OCTOBER`).
  - Pickup Line Teaser Deck with MongoDB favorites.
- **Love Notes Wall:** Persistent guestbook for Soyel & Mizrah with pinning and pickup-line attachments.

## Getting Started

1. **Install dependencies** (already installed if built here):
   ```bash
   npm run install:all
   ```
2. **Optional MongoDB URI:**
   Copy `server/.env.example` to `server/.env` if you want to connect to MongoDB Atlas or a local `mongod`. If `MONGODB_URI` is not set and local `mongod` is not running, the backend automatically starts an embedded MongoDB instance via `mongodb-memory-server` and seeds initial memories & notes.
3. **Run development servers (Express API + Vite React):**
   ```bash
   npm run dev
   ```
   - Frontend: `http://localhost:5173`
   - Backend API: `http://localhost:5000`
4. **Or run production build (single server):**
   ```bash
   npm run build
   npm start
   ```
   Then open `http://localhost:5000`.
5. **Run backend integration tests:**
   ```bash
   npm test
   ```
