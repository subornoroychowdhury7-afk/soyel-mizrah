import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// In local dev, proxy /api and /uploads to Express so CORS is never an issue.
// In production (Vercel → Render), VITE_API_URL is set and the proxy is not used.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
      '/uploads': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
    },
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
});
