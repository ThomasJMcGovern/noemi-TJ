import { defineConfig } from 'vite';
import { resolve } from 'node:path';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        artReview: resolve(import.meta.dirname, 'art-review/index.html'),
      },
    },
  },
});
