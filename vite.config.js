import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    host: "0.0.0.0",   // ✅ IMPORTANT (better than true for tunnel)
    port: 5173,
    strictPort: true,

    proxy: {
      '/api': {
        target: 'http://localhost:5000', // ✅ FIX (important change)
        changeOrigin: true,
        secure: false,
      }
    }
  }
})