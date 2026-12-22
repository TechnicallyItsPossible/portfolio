import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // Relative asset paths let the same build work at a user or project Pages URL.
  base: './',
  plugins: [react()],
});
