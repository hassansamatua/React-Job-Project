import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  optimizeDeps: {
    include: ['react', 'react-dom'], // Only optimize these
    exclude: ['react-router-dom'],   // ← CRITICAL: Skip react-router-dom
  },

server: {
    port: 3000,
    proxy:{
      '/api':{
        target: 'http://localhost:5000',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, '')
      }

    },
    open: true,
  },
})
