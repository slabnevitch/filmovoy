import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    vueDevTools(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        // Обязательно добавьте "as *", чтобы вызывать @include mixin() без префикса
        additionalData: `
          @use "@/assets/scss/main" as *;
        `
      }
    },
    // dev: {
    //   sourcemap: {
    //     js: true,
    //     css: true,
    //   },
    // },
    devSourcemap: true
  },
  api: 'modern-compiler'
})
