import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // If you deploy to GitHub Pages at https://<user>.github.io/<repo>/,
  // set base to '/<repo>/'. Vercel and Netlify need no change.
  base: '/',
})
