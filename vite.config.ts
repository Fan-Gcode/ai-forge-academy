import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const __dirname = fileURLToPath(new URL('.', import.meta.url));

export default defineConfig({
  base: './',
  plugins: [react()],
  server: {
    host: '127.0.0.1',
    port: 5173,
  },
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        mobile: resolve(__dirname, 'mobile.html'),
      },
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/react') || id.includes('node_modules/react-dom')) {
            return 'vendor-react';
          }
          if (id.includes('node_modules/lucide-react')) {
            return 'vendor-icons';
          }
          if (id.includes('/src/data/course1') || id.includes('/src/data/course2')) {
            return 'data-stage-1-2';
          }
          if (id.includes('/src/data/course3') || id.includes('/src/data/course4')) {
            return 'data-stage-3-4';
          }
          if (id.includes('/src/data/course6') || id.includes('/src/data/course7')) {
            return 'data-stage-6-7';
          }
        },
      },
    },
  },
});
