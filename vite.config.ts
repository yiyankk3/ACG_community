import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue(), vueDevTools()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    // 前一版注册/登录是裸axios直连后端3000
    // utils/request.ts中baseURL是/api，前端请求走/api前缀，由vite转发后端
    // 浏览器只和前端5173通信（同源，不触发CORS），5173->3000是服务端之间转发，没有跨域
    // rewrite剥掉/api: /api/post/1 -> http://localhost:3000/post/1
    proxy: {
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ''),
      },
    },
  },
})
