import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
export default defineConfig({
  root,
  plugins: [react()],
  publicDir: path.resolve(root, 'public'),
  server: { proxy: { '/api': 'http://localhost:3000', '/uploads': 'http://localhost:3000', '/mota.html': 'http://localhost:3000', '/showroom.js': 'http://localhost:3000', '/mota.js': 'http://localhost:3000', '/motorcycles.js': 'http://localhost:3000', '/styles.css': 'http://localhost:3000' } },
  build: { outDir: path.resolve(root, '../dist'), emptyOutDir: true }
});
