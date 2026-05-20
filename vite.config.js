import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    host: true, 
    port: 5173,
    strictPort: true, // Agar 5173 busy ho toh error dega, port badlega nahi
    proxy: {
      '/api': {
        target: 'http://172.20.10.8:5000', 
        changeOrigin: true,
        secure: false,
        // Optional: path rewrite agar backend direct /api expect nahi kar raha
        // rewrite: (path) => path.replace(/^\/api/, '') 
      }
    }
  }
})