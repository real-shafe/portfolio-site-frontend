// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  nitro: {
    preset: 'cloudflare_module',
    cloudflare: {
      deployConfig: true,
      nodeCompat: true,
    },
  },
  routeRules: {
    // the game moved to its own Worker; keep old links working
    '/weasel-run': { redirect: { to: 'https://weasel-run.shafe.dev', statusCode: 301 } },
    '/weasel-run/**': { redirect: { to: 'https://weasel-run.shafe.dev', statusCode: 301 } },
  },
  app: {
    head: {
      link: [
        { rel: 'icon', type: 'image/png', sizes: '192x192', href: '/favicon.png' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' }
      ]
    }
  }
})
