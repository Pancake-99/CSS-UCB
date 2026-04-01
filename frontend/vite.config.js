import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

//configuración de vite con tailwind
export default defineConfig({
  plugins: [react(), tailwindcss()],
})
