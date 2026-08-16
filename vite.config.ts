import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
  build: {
    // Evită blocaje la ștergerea dist pe Desktop/iCloud
    emptyOutDir: false,
  },
  server: {
    watch: {
      usePolling: true,
      interval: 1000,
    },
  },
});
