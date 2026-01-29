import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// IMPORTANT: base must match GitHub Pages repo name exactly.
// If your Pages URL is https://<user>.github.io/Fire/, base should be '/Fire/'.
export default defineConfig({
  base: '/Ffire/',
  plugins: [react()],
})
