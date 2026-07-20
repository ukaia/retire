import { resolve } from 'node:path';
import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  build: {
    rollupOptions: {
      input: {
        home: resolve(import.meta.dirname, 'index.html'),
        results: resolve(import.meta.dirname, 'results.html'),
        methodology: resolve(import.meta.dirname, 'methodology.html'),
      },
    },
  },
});
