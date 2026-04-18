import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],

  server: {
    host: true,
    port: 3000,
    strictPort: true,
    allowedHosts: [
      '3000-i88zcay32yt3x3jp6wwd9-ecea8f22.sandbox.novita.ai'
    ]
  },

  build: {
    outDir: 'dist'
  }
})