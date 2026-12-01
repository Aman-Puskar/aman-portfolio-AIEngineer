import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // Dev-only proxy for the chatbot API, which does not send CORS headers.
      '/api/chat': {
        target: 'https://aman-ai-assistant-backed-1.onrender.com',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/chat/, '/response'),
      },
    },
  },
})
