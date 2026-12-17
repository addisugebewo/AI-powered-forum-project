import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    include: ['prop-types', 'react-avatar'],
  },
 preview: {
  allowedHosts: [
    'refreshing-mercy-production-edb56198.up.railway.app',
    'addisu-ai-forum.up.railway.app',
  ],
},
})
