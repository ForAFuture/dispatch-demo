/*
 * @Description: 文件描述
 * @Author: liangyongxiang
 * @Date: 2025-11-25 15:31:13
 * @LastEditors: liangyongxiang
 * @LastEditTime: 2025-12-04 17:33:37
 */
import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'

// https://vite.dev/config/
export default defineConfig({
  base: './',
  server: {
    port: 3000, // 端口号
    host: '0.0.0.0', // 允许外部通过ip地址访问
    open: true, // 自动打开浏览器
    proxy: {
      '/load': {
        target: 'http://192.168.169.92:10003', // 代理的目标地址
        changeOrigin: true, // 是否改变源地址
        ws: false, // 是否支持 WebSocket
        rewrite: (path) => {
          console.log('代理接口url:', path)
          return path.replace(/^\/load/, '')
        },
      },
    },
  },
  plugins: [
    vue(),
    vueDevTools(),
    AutoImport({
      resolvers: [ElementPlusResolver()],
    }),
    Components({
      resolvers: [ElementPlusResolver()],
    }),
  ],
  css: {
    // css预处理器
    preprocessorOptions: {
      scss: {
        additionalData: `@use "@/assets/scss/variables.scss" as *;`,
      },
    },
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
