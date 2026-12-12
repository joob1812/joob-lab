import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Le site est servi par GitHub Pages sous /joob-ap/
export default defineConfig({
  plugins: [react()],
  base: '/joob-ap/',
})
