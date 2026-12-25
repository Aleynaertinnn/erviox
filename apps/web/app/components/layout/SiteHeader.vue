<script setup lang="ts">
import { blogIndexPath } from '~/data/blog'
import { packagesPage, packagesPath } from '~/data/packages'
import { servicesPath } from '~/data/services'
import { about } from '~/data/about'
import SiteButton from '~/components/ui/SiteButton.vue'
const route = useRoute()
const { locale } = useI18n()
const tr = computed(() => locale.value === 'tr')
const languageLink = useLanguageLink()
const open = ref(false)
const toggle = ref<HTMLButtonElement>()
const header = ref<HTMLElement>()
const active = ref('home')
const links = computed(
  () =>
    [
      ['home', tr.value ? 'Ana sayfa' : 'Home'],
      ['services', tr.value ? 'Hizmetler' : 'Services'],
      ['packages', packagesPage[locale.value].nav],
      ['about', about[locale.value].nav],
      ['process', tr.value ? 'Süreç' : 'Process'],
      ['blog', 'Blog'],
    ] as const,
)
function navTarget(id: string) {
  if (id === 'blog') return blogIndexPath(locale.value)
  if (id === 'packages') return packagesPath[locale.value]
  if (id === 'services') return servicesPath[locale.value]
  return '/' + locale.value + '#' + id
}
function update() {
  if (route.path === packagesPath[locale.value]) {
    active.value = 'packages'
    return
  }
  if (route.path.startsWith(servicesPath[locale.value])) {
    active.value = 'services'
    return
  }
  const bottom = innerHeight + scrollY >= document.documentElement.scrollHeight - 2
  if (
    route.path === blogIndexPath(locale.value) ||
    route.path.includes('/blog/') ||
    (bottom && document.getElementById('blog'))
  ) {
    active.value = 'blog'
    return
  }
  active.value = bottom
    ? 'contact'
    : (['blog', 'faq', 'contact', 'process', 'about', 'services', 'home'].find(
        (id) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= 130,
      ) ?? '')
}
function closeOutside(e: Event) {
  if (!header.value?.contains(e.target as Node)) open.value = false
}
function escape() {
  if (open.value) {
    open.value = false
    toggle.value?.focus()
  }
}
onMounted(() => {
  update()
  window.addEventListener('scroll', update, { passive: true })
  document.addEventListener('pointerdown', closeOutside)
  document.addEventListener('focusin', closeOutside)
})
onUnmounted(() => {
  window.removeEventListener('scroll', update)
  document.removeEventListener('pointerdown', closeOutside)
  document.removeEventListener('focusin', closeOutside)
})
</script>
<template>
  <header
    ref="header"
    class="sticky top-(--nav-top) z-10 mx-auto mt-(--nav-top) grid min-h-(--nav-height) w-[94%] wide:w-[min(calc(100%-32px),1204px)] grid-cols-[1fr_auto_auto] wide:grid-cols-[1fr_auto_1fr] items-center rounded-2xl border border-white/6 py-2 pr-[7px] pl-3.5 wide:py-4 wide:px-4 lg:px-8 text-sm font-medium tracking-[.2px] leading-[normal] bg-[linear-gradient(137deg,#11121499_4.87%,#0c0d0fbf_75.88%)] backdrop-blur-[20px] not-supports-[backdrop-filter:blur(1px)]:bg-[#0c0d0f] shadow-[inset_0_1px_1px_#ffffff26,0_6px_20px_-4px_#0009]"
    @keydown.esc="escape"
  >
    <a
      class="flex items-center gap-1.5 justify-self-start text-base font-display font-semibold tracking-normal text-mist"
      :href="'/' + locale + '#home'"
      @click="open = false"
      ><img src="/erviox.svg" width="24" height="24" alt="" />Erviox</a
    >
    <button
      class="col-start-3 row-start-1 flex size-[42px] items-center justify-center cursor-pointer wide:hidden"
      ref="toggle"
      type="button"
      aria-controls="navigation"
      :aria-expanded="open"
      :aria-label="tr ? 'Menü' : 'Menu'"
      @click="open = !open"
    >
      <Icon :name="open ? 'solar:close-bold' : 'solar:hamburger-menu-bold'" size="22" aria-hidden="true" />
    </button>
    <nav
      id="navigation"
      class="col-span-full row-start-2 mt-2 gap-1.5 border-t border-white/10 pt-2 wide:col-auto wide:row-auto wide:mt-0 wide:border-0 wide:pt-0 wide:gap-0 lg:gap-4 wide:flex"
      :class="open ? 'grid' : 'hidden'"
      :aria-label="tr ? 'Ana menü' : 'Main menu'"
    >
      <a
        class="flex items-center gap-1.5 px-1.5 lg:px-2 py-3 text-[#9c9c9d] hover:text-white motion-safe:transition-colors"
        v-for="[id, label] in links"
        :key="id"
        :href="navTarget(id)"
        :aria-current="active === id ? 'location' : undefined"
        @click="open = false"
        >{{ label }}</a
      >
    </nav>
    <div
      class="flex items-center justify-self-end gap-0.5 wide:gap-1 lg:gap-6 max-wide:col-start-2 max-wide:row-start-1 max-[341px]:[&_svg]:hidden"
    >
      <a
        class="flex items-center gap-1.5 px-1.5 lg:px-2 py-3 text-[#9c9c9d] hover:text-white motion-safe:transition-colors max-wide:py-0"
        :href="languageLink"
        :hreflang="tr ? 'en' : 'tr'"
        :aria-label="tr ? 'English' : 'Türkçe'"
      >
        <Icon name="solar:earth-bold" size="18" aria-hidden="true" />
        {{ tr ? 'EN' : 'TR' }}
      </a>
      <SiteButton
        class="max-wide:px-2.5 max-wide:py-0 max-wide:text-[13px] max-wide:gap-1"
        href="#contact"
        @click="open = false"
      >
        <template #icon><Icon name="solar:letter-unread-bold" size="18" aria-hidden="true" /></template>
        {{ tr ? 'İletişim' : 'Contact' }}
      </SiteButton>
    </div>
  </header>
</template>
