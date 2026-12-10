export default defineNuxtConfig({
  srcDir: '.',
  compatibilityDate: '2026-12-10',
  devtools: { enabled: false },
  css: ['~/assets/css/main.css'],
  postcss: {
    plugins: {
      '@tailwindcss/postcss': {},
    },
  },
  modules: [
    '@element-plus/nuxt',
    'nuxt-svgo',
  ],
})
