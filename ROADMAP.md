# Sk Soyel Aftab ♥ Mizrah — Interactive Website Roadmap

> **Couple:** Sk Soyel Aftab & Mizrah  
> **Mizrah's Birthday:** August 31, 2008  
> **Anniversary:** October 28, 2024  
> **Signature Song:** *Be Intehaan* — Atif Aslam & Sunidhi Chauhan (*Race 2*)  
> **Stack:** HTML5, CSS3, JavaScript (ES6+), React.js, Node.js, Express.js, MongoDB (Mongoose)

---

## Phase 1: Architecture, Design & Assets
- [x] Define full-stack MERN folder layout (`client/` + `server/` + root orchestrator).
- [x] Import and orientation-correct the 5 couple photographs into `client/public/photos/`.
- [x] Draft enhanced, heartfelt, human-sounding memory narratives with moderate language and clean punctuation:
  - **Memory 1:** The School Stairs & Principal's Office Complaint.
  - **Memory 2:** The KTM Duke Request & The Toy Bike Surprise.
- [x] Design romantic editorial theme (Midnight Velvet, Rose-Gold, Candlelit Amber, Ivory Parchment) with responsive mobile & desktop layouts.

## Phase 2: Backend Engineering (Node.js + Express.js + MongoDB)
- [x] Initialize `server/` with Express, Mongoose, CORS, Multer, and `dotenv`.
- [x] Configure resilient MongoDB connection (`MONGODB_URI` with automatic `mongodb-memory-server` fallback for zero-friction local execution).
- [x] Build Mongoose schemas & models:
  - `Memory` (title, story, dateLabel, category, photoUrl, likes, reactions, order)
  - `LoveNote` (author, message, pickupLine, mood, isPinned)
  - `GameProgress` (quizHighScore, quizAttempts, solvedPuzzles, unlockedPickupLines, favoritePickupLines)
  - `AudioConfig` (trackTitle, artist, movie, customAudioUrl, youtubeUrl, preferMode)
- [x] Build REST API endpoints (`/api/memories`, `/api/notes`, `/api/games`, `/api/audio`, `/api/health`) and automatic seed script.

## Phase 3: Persistent Music Experience ("Be Intehaan" — Race 2)
- [x] Build global `MusicContext` + floating vinyl `MusicPlayerBar` visible across every section of the website.
- [x] Support three seamless playback modes:
  1. **Local / Uploaded MP3** (`be-intehaan.mp3` via HTML5 Audio with seek bar & equalizer).
  2. **YouTube Track Link** (embedded player / custom URL saved to MongoDB).
  3. **Built-in Acoustic Romantic Ambient Mode** (Web Audio API chord progression so the player always produces gentle music immediately).
- [x] Display curated *Be Intehaan* mood card & synced highlight quotes throughout the experience.

## Phase 4: Frontend React Application & Interactive Features
- [x] **Hero & Live Counters:** Real-time relationship clock (since Oct 28, 2024) + countdown to Mizrah's next birthday (Aug 31).
- [x] **Enhanced Memories Timeline:** Story cards for the school stairs & Duke toy bike memories, plus photo milestones, heart likes, and "Add Memory" form backed by MongoDB.
- [x] **Couple Photo Gallery:** Editorial Polaroid gallery for all 5 couple photos with lightbox modal.
- [x] **Tease Mode Quiz:** Interactive relationship & prank quiz with cheeky pickup-line responses on every answer and an unlockable secret love letter.
- [x] **Interactive Puzzles:**
  - 3×3 Sliding Couple Photo Puzzle.
  - Memory Word Scramble / Cipher (`BE INTEHAAN`, `TOY BIKE`, `PRINCIPAL`, `OCTOBER`).
  - Pickup Line Teaser Deck with favorite saving to MongoDB.
- [x] **Love Notes Wall:** Persistent message & promise board for Soyel & Mizrah.

## Phase 5: Integration, Testing & Verification
- [x] Build React client (`npm run build`).
- [x] Complete MongoDB/Express API test suite verification (`npm test` — 4/4 passed).
- [x] Verify live Express server endpoints and all 5 photo assets on `http://localhost:5000` (HTTP 200).
- [ ] Optional automated Chrome DevTools UI check (skipped: Chrome remote debugging inactive; ready to open directly at `http://localhost:5000`).
