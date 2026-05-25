import { defineConfig } from '@tanstack/start/config'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  appDirectory: 'src',
  vite: {
    plugins: [
      tailwindcss()
    ],
  }
})
