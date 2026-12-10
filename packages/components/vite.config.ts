import vue from '@vitejs/plugin-vue'
import dts from 'unplugin-dts/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  build: {
    lib: {
      entry: './src/index.ts',
      name: 'index',
      fileName: 'index',
    },
    rollupOptions: {
      external: [
        'vue',
        'vue/server-renderer',
        'html-to-text',
        'pretty',
      ],
      output: {
        exports: 'named',
        globals: {
          'vue': 'Vue',
          'vue/server-renderer': 'VueServerRenderer',
          'html-to-text': 'htmlToText',
          'pretty': 'pretty',
        },
      },
    },
  },
  plugins: [
    vue(),
    dts({
      processor: 'vue',
      include: ['src/**/*.ts', 'src/**/*.vue'],
      bundleTypes: true,
    }),
  ],
  resolve: {
    dedupe: ['vue'],
  },
})
