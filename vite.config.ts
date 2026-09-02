import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// repositório é nbmiranda.github.io (user site) → servido na raiz
export default defineConfig({
  base: '/',
  plugins: [react()],
  build: { outDir: 'dist', sourcemap: false }
})
