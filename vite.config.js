import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// A relative base lets the same build work on Vercel and in a GitHub Pages sub-folder.
export default defineConfig({
  base: './',
  plugins: [react()],
});
