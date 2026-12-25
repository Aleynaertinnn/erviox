import { contactCopy } from '~/data/contact'

export function useContactLinks(message: () => string = () => '') {
  const { locale } = useI18n()
  const { contactEmail: email, whatsappNumber } = useRuntimeConfig().public
  // Reserved example number for local previews only.
  const number = (whatsappNumber.trim() || (import.meta.dev ? '12025550123' : ''))
    .replace(/[\s()-]/g, '')
    .replace(/^\+/, '')
  const copy = computed(() => contactCopy[locale.value])
  const text = computed(() => [copy.value.greeting, message().trim() || copy.value.enquiry].join('\n\n'))
  const whatsapp = computed(() =>
    /^[1-9]\d{7,14}$/.test(number)
      ? 'https://wa.me/' + number + '?text=' + encodeURIComponent(text.value)
      : undefined,
  )
  const mailto = computed(
    () =>
      'mailto:' +
      email +
      '?subject=' +
      encodeURIComponent(copy.value.subject) +
      '&body=' +
      encodeURIComponent(text.value),
  )
  return { email, whatsapp, mailto, copy }
}
