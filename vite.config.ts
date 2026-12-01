import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: './', // Ensure relative paths are used so it deploys correctly on GitHub Pages
  server: {
    port: 3000,
    host: '0.0.0.0',
    hmr: false,
  },
})
