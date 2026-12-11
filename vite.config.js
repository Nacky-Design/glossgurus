import { resolve } from 'node:path';
import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        home: resolve(import.meta.dirname, 'index.html'),
        kit: resolve(import.meta.dirname, 'ui-kit/index.html'),
      },
    },
  },
});
