import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // This is crucial for InfinityFree/Shared Hosting
  // It ensures assets are loaded relative to index.html, not root /
  base: './', 
})