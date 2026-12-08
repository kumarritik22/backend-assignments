import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), VitePWA({
    registerType: "autoUpdate",
    manifest: {
      name: "To Do App",
      short_name: "Action manager",
      description: "List of actions",
      theme_color: "#ffff",
      background_color: "#1111"
    }
  })],
})
