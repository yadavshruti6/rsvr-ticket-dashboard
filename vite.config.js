import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // GitHub Pages project site: served from /rsvr-ticket-dashboard/
  base: '/rsvr-ticket-dashboard/',
  plugins: [react()],
})
