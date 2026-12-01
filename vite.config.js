import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' => el build funciona en cualquier ruta (GitHub Pages, Netlify, etc.)
export default defineConfig({
  plugins: [react()],
  base: './',
});
