import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'node:path'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: { '@': path.resolve(import.meta.dirname, './src') },
  },
  // The SSR bundle (prerender only) inlines gsap: its ESM subpaths do not load in plain Node.
  ssr: { noExternal: ['gsap'] },
  build: { target: 'es2020' },
})
