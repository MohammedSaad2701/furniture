import { fileURLToPath, URL } from 'node:url'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ mode }) => {
  const { API_PROXY_TARGET = 'https://forma-ys31.onrender.com' } = loadEnv(mode, process.cwd(), 'API_PROXY_TARGET')
  return {
    plugins: [react(), tailwindcss()],
    resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
    server: {
      port: 3000,
      proxy: { '/api': { target: API_PROXY_TARGET, changeOrigin: true } },
    },
  }
})
