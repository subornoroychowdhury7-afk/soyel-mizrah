// In production (Vercel), VITE_API_URL is set to the Render backend URL.
// In local dev, Vite proxies /api → http://localhost:5000 so this falls back to ''.
const API_BASE = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '') + '/api';

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: {
      ...(options.body instanceof FormData ? {} : { 'Content-Type': 'application/json' }),
      ...options.headers,
    },
    ...options,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data;
}

export const api = {
  getHealth: () => request('/health'),
  getMemories: () => request('/memories'),
  createMemory: (payload) =>
    request('/memories', { method: 'POST', body: JSON.stringify(payload) }),
  likeMemory: (id) => request(`/memories/${id}/like`, { method: 'PATCH' }),
  reactMemory: (id, payload) =>
    request(`/memories/${id}/react`, { method: 'POST', body: JSON.stringify(payload) }),
  deleteMemory: (id) => request(`/memories/${id}`, { method: 'DELETE' }),

  getNotes: () => request('/notes'),
  createNote: (payload) =>
    request('/notes', { method: 'POST', body: JSON.stringify(payload) }),
  togglePinNote: (id) => request(`/notes/${id}/pin`, { method: 'PATCH' }),
  deleteNote: (id) => request(`/notes/${id}`, { method: 'DELETE' }),

  getPickupLines: () => request('/games/pickup-lines'),
  getProgress: () => request('/games/progress'),
  saveQuizResult: (payload) =>
    request('/games/quiz', { method: 'POST', body: JSON.stringify(payload) }),
  savePuzzleSolved: (payload) =>
    request('/games/puzzle', { method: 'POST', body: JSON.stringify(payload) }),
  toggleFavoriteLine: (line) =>
    request('/games/favorites', { method: 'POST', body: JSON.stringify({ line }) }),

  getAudioConfig: () => request('/audio/config'),
  updateAudioConfig: (payload) =>
    request('/audio/config', { method: 'PUT', body: JSON.stringify(payload) }),
  uploadAudioFile: (file) => {
    const fd = new FormData();
    fd.append('audio', file);
    return request('/audio/upload', { method: 'POST', body: fd });
  },
};
