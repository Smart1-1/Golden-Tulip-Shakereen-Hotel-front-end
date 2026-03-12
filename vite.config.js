import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

const createProxyConfig = (target) => ({
  target,
  changeOrigin: true,
  configure(proxy) {
    proxy.on('error', (error, req, res) => {
      if (!res) return

      const payload = JSON.stringify({
        error: {
          message: 'Vite proxy could not reach backend.',
          details: {
            code: error?.code ?? 'PROXY_ERROR',
            target,
            method: req?.method ?? '',
            path: req?.url ?? '',
            hint: 'Start backend with `npm run server:dev` or `npm run dev`.'
          }
        }
      })

      if (!res.headersSent) {
        res.writeHead(502, { 'Content-Type': 'application/json; charset=utf-8' })
      }
      if (!res.writableEnded) {
        res.end(payload)
      }
    })
  }
})

export default defineConfig(({ mode }) => {
  const runtimeEnv = loadEnv(mode, process.cwd(), '')
  const backendPort = runtimeEnv.PORT || '8787'
  const devApiTarget = runtimeEnv.VITE_DEV_API_PROXY_TARGET || `http://127.0.0.1:${backendPort}`

  return {
    plugins: [react()],
    server: {
      proxy: {
        '/api': createProxyConfig(devApiTarget),
        '/uploads': createProxyConfig(devApiTarget)
      }
    }
  }
})
