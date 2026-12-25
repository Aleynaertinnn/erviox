import { legalDocs, legalPath } from '~/data/legal'
import { packagesPath } from '~/data/packages'
import { contactPath } from '~/data/contact'
import { posts, blogPath, blogIndexPath } from '~/data/blog'
import { services, servicePath, servicesPath } from '~/data/services'
export function useLanguageLink() {
  const route = useRoute()
  const { locale } = useI18n()
  return computed(() => {
    const other = locale.value === 'tr' ? 'en' : 'tr'
    const legal = legalDocs.find((item) => legalPath(item, locale.value) === route.path)
    if (legal) return legalPath(legal, other)
    if (route.path === packagesPath[locale.value])
      return packagesPath[other] + (route.query.service === 'e-commerce' ? '?service=e-commerce' : '')
    if (route.path === servicesPath[locale.value]) return servicesPath[other]
    if (route.path === contactPath[locale.value]) return contactPath[other]
    if (route.path === blogIndexPath(locale.value)) return blogIndexPath(other)
    const post = posts.find((item) => blogPath(item, locale.value) === route.path)
    if (post) return blogPath(post, other)
    const current = services.find((item) => item[locale.value].slug === route.params.slug)
    return current ? servicePath(current, other) : '/' + other
  })
}
