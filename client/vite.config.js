import path from 'node:path'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: { '@shared': path.resolve(import.meta.dirname, '../shared') },
    // shared/ has no node_modules, so its `import 'zod'` must resolve to the client's copy.
    dedupe: ['zod'],
  },
  server: {
    fs: { allow: ['..'] },
    // Same origin in dev, so the auth cookie needs no cross-site settings.
    proxy: {
      '/api': 'http://localhost:5000',
      '/uploads': 'http://localhost:5000',
    },
  },
})
