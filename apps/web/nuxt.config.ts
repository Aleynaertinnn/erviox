import tailwind from '@tailwindcss/vite'

export default defineNuxtConfig({
  app: { head: { link: [{ rel: 'icon', type: 'image/svg+xml', href: '/erviox.svg' }] } },
  compatibilityDate: '2026-01-01',
  modules: ['@nuxtjs/i18n', '@nuxt/icon'],
  icon: {
    mode: 'svg',
    provider: 'server',
    fallbackToApi: false,
    serverBundle: { collections: ['solar', 'fa6-brands'] },
    clientBundle: { scan: true },
  },
  css: [
    '@fontsource-variable/inter',
    '@fontsource-variable/geist',
    '@fontsource-variable/geist-mono',
    '~/theme.css',
  ],
  vite: { plugins: [tailwind()] },
  runtimeConfig: {
    strapiUrl: 'http://localhost:1337',
    strapiToken: '',
    public: {
      controllerName: '',
      controllerAddress: '',
      contactPhone: '',
      whatsappNumber: '',
      contactEmail: 'hello@erviox.com',
      siteUrl: 'http://localhost:3000',
    },
  },
  i18n: {
    customRoutes: 'config',
    pages: {
      'legal/[slug]': { tr: '/yasal/[slug]', en: '/legal/[slug]' },
      packages: { tr: '/paketler', en: '/packages' },
      contact: { tr: '/iletisim', en: '/contact' },
      'services/index': { tr: '/hizmetler', en: '/services' },
      'services/[slug]': { tr: '/hizmetler/[slug]', en: '/services/[slug]' },
    },
    strategy: 'prefix',
    defaultLocale: 'tr',
    detectBrowserLanguage: false,
    locales: [
      { code: 'en', language: 'en' },
      { code: 'tr', language: 'tr' },
    ],
  },
  routeRules: { '/': { redirect: '/tr' }, '/blog': { redirect: '/tr/blog' } },
})
