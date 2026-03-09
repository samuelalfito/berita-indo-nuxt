// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ['@nuxtjs/tailwindcss'],

  // Auto-import components tanpa prefix nama subfolder
  components: [
    { path: '~/components', pathPrefix: false }
  ],
  devtools: { enabled: true },
  compatibilityDate: 'latest',

  css: ['~/assets/css/main.css'],

  app: {
    head: {
      title: 'Berita Indonesia - Portal Berita Terpercaya',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Portal berita Indonesia dari berbagai sumber terpercaya' }
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }
      ]
    }
  },

  runtimeConfig: {
    apiBase: process.env.API_BASE
  }
})