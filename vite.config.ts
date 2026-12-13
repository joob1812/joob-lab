import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Le site est servi par GitHub Pages sous /joob-lab/
export default defineConfig({
  plugins: [react()],
  base: '/joob-lab/',
})
