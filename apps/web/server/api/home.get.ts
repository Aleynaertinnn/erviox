interface Home {
  title: string
  description?: string
  seoTitle?: string
  seoDescription?: string
}

export default defineEventHandler(async (event) => {
  const locale = getQuery(event).locale
  if (locale !== 'en' && locale !== 'tr') throw createError({ statusCode: 400 })
  const config = useRuntimeConfig(event)
  if (!config.strapiToken) return { data: null }
  const { data } = await $fetch<{ data: Home | null }>('/api/homepage', {
    baseURL: config.strapiUrl,
    headers: { Authorization: 'Bearer ' + config.strapiToken },
    query: { locale, status: 'published', fields: ['title', 'description', 'seoTitle', 'seoDescription'] },
    timeout: 3500,
    retry: 0,
  })
  return { data }
})
