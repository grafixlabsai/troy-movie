import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import savesPlugin from './vite-plugin-saves'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), savesPlugin()],
})
