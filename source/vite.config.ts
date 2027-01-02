import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' = relative paths, so the build works on GitHub Pages under any repository name.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: { chunkSizeWarningLimit: 1600, rollupOptions: { input: { main: 'index.html', projects: 'projects.html' } } },
})
