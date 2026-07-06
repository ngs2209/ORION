import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks(id: string) {
          if (id.includes('node_modules')) {
            if (id.includes('three')) return 'three'
            if (id.includes('framer-motion')) return 'motion'
            if (id.includes('react-dom') || id.includes('react-router') || id.includes('/react/')) return 'vendor'
          }
        },
      },
    },
  },
})
