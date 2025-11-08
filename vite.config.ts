import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import svgr from 'vite-plugin-svgr';
import tailwindcss from '@tailwindcss/vite';
import path from 'path';

// import { visualizer } from "rollup-plugin-visualizer";

// https://vite.dev/config/
export default defineConfig({
  optimizeDeps: {
    include: ['wx-react-gantt'],
  },
  plugins: [
    tailwindcss(),
    [react(), svgr()],
    // visualizer({ open: true })
  ],
  server: {
    host: '0.0.0.0',
    port: 3000,
  },

  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
});
