import { defineConfig } from 'vite'
import { rmSync } from 'node:fs'
import { resolve } from 'node:path'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      // Keep archived project source assets in the repository, not in the
      // public production output (including direct image URLs).
      name: 'exclude-archived-project-assets',
      apply: 'build',
      closeBundle() {
        rmSync(resolve('dist', 'dokkaebi'), { recursive: true, force: true })
      },
    },
  ],
  base: '/',
  build: {
    rollupOptions: {
      output: {
        // Obfuscate file names
        chunkFileNames: 'assets/[hash].js',
        entryFileNames: 'assets/[hash].js',
        assetFileNames: 'assets/[hash][extname]',
      },
    },
  },
})
