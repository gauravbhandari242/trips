import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

import path from 'path'

const compatFns = ['range', 'get', 'omit', 'maxBy', 'sumBy', 'sortBy', 'throttle', 'minBy', 'last', 'isPlainObject', 'uniqBy'];
const compatAliases = {};
compatFns.forEach(fn => {
  compatAliases[`es-toolkit/compat/${fn}`] = path.resolve(import.meta.dirname, `./src/utils/compat/${fn}.js`);
});

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: compatAliases
  },
  server: {
    host: "0.0.0.0",   // ✅ IMPORTANT (better than true for tunnel)
    port: 5173,
    strictPort: false,

    proxy: {
      '/api': {
        target: 'http://localhost:5000', // ✅ FIX (important change)
        changeOrigin: true,
        secure: false,
      }
    }
  }
  
})