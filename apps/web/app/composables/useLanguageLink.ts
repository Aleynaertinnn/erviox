import { contactPath } from '~/data/contact'
import { posts, blogPath } from '~/data/blog'
import { services, servicePath, servicesPath } from '~/data/services'
export function useLanguageLink() {
  const route = useRoute()
  const { locale } = useI18n()
  return computed(() => {
    const other = locale.value === 'tr' ? 'en' : 'tr'
    if (route.path === servicesPath[locale.value]) return servicesPath[other]
    if (route.path === contactPath[locale.value]) return contactPath[other]
    const post = posts.find((item) => blogPath(item, locale.value) === route.path)
    if (post) return blogPath(post, other)
    const current = services.find((item) => item[locale.value].slug === route.params.slug)
    return current ? servicePath(current, other) : '/' + other
  })
}
