import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// GitHub Pages compatible base path:
// Set VITE_BASE_PATH="/<repo-name>/" in GitHub Actions or .env for project sites,
// or leave default "./" so the built site works both at a subpath and locally.
export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE_PATH || './',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/three')) return 'three-vendor'
          if (id.includes('node_modules/framer-motion')) return 'motion-vendor'
          if (id.includes('node_modules/react')) return 'react-vendor'
        },
      },
    },
  },
})
