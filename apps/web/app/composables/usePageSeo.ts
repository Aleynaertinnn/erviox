type PageSeo = {
  title: string
  description: string
  path: (language: 'tr' | 'en') => string
}

export function usePageSeo(page: () => PageSeo) {
  const { locale } = useI18n()
  const site = useRuntimeConfig().public.siteUrl.replace(/\/$/, '')
  useHead(() => {
    const { title, description, path } = page()
    return {
      htmlAttrs: { lang: locale.value },
      title,
      meta: [{ name: 'description', content: description }],
      link: [
        { rel: 'canonical', href: site + path(locale.value) },
        ...['tr', 'en', 'x-default'].map((hreflang) => ({
          rel: 'alternate' as const,
          hreflang,
          href: site + path(hreflang === 'tr' ? 'tr' : 'en'),
        })),
      ],
    }
  })
}
