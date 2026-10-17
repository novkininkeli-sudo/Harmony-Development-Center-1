import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  server: {
    port: 5200,
    host: true,
  },
  build: {
    // Split node_modules into a separate cached vendor chunk
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            return 'vendor';
          }
        },
      },
    },
    // Inline assets smaller than 4KB as base64 (saves HTTP requests)
    assetsInlineLimit: 4096,
    // Minify CSS in production
    cssMinify: true,
  },
})
