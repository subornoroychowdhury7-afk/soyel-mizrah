# Sk Soyel Aftab ♥ Mizrah — Anniversary & Birthday Website

Separated into two independent folders for clean deployment — **no MongoDB required**:

- `frontend/` → **React + Vite** (deploy directly on **Vercel**)
- `backend/` → **Node.js + Express** with built-in JSON/in-memory store (deploy directly on **Render**)

## Deploy to Render (`backend/`)
1. Create a new **Web Service** on [Render](https://render.com) from this GitHub repository.
2. Set **Root Directory** to `backend`.
3. **Build Command:** `npm install`
4. **Start Command:** `node index.js`
5. Add **Environment Variable** after Vercel deploy:
   - `CORS_ORIGIN=https://<your-vercel-domain>.vercel.app`

*(No `MONGODB_URI` or database add-on is needed.)*

## Deploy to Vercel (`frontend/`)
1. Import this GitHub repository in the [Vercel Dashboard](https://vercel.com).
2. Set **Root Directory** to `frontend`.
3. **Framework Preset:** Vite (`npm run build`, output `dist`).
4. Add **Environment Variable**:
   - `VITE_API_URL=https://<your-render-service>.onrender.com`

## Local Development
```bash
npm run install:all
npm run dev
```
- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:5000`
- Tests: `npm test`
