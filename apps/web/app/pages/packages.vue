<script setup lang="ts">
import WebPackages from '~/components/services/WebPackages.vue'
import CommercePackages from '~/components/services/CommercePackages.vue'
import { contactPath } from '~/data/contact'
import { packagesPage, packagesPath } from '~/data/packages'
import { services } from '~/data/services'
const route = useRoute()
const { locale } = useI18n()
const copy = computed(() => packagesPage[locale.value])
const options = services.filter((s) => s.en.slug === 'web-design' || s.en.slug === 'e-commerce')
const commerce = computed(() => route.query.service === 'e-commerce')
const quote = computed(
  () => contactPath[locale.value] + '?service=' + (commerce.value ? 'e-commerce' : 'web-design'),
)
usePageSeo(() => ({
  title: copy.value.nav + ' — Erviox',
  description: copy.value.description,
  path: (lang) => packagesPath[lang],
}))
</script>
<template>
  <main class="relative isolate pb-24">
    <div
      aria-hidden="true"
      class="pointer-events-none absolute inset-x-0 -top-24 -z-10 h-[740px] bg-[url('/blog-orbit.png')] bg-cover bg-center opacity-60 mask-b-from-30% mask-b-to-100%"
    ></div>
    <header class="mx-auto flex w-[92%] flex-col items-center pt-12 pb-12 text-center sm:pt-16">
      <div class="relative mb-4 flex h-24 w-44 items-center justify-center" aria-hidden="true">
        <img src="/web-design-glass.webp" alt="" class="absolute left-1 w-28 -rotate-12" />
        <img src="/e-commerce-glass.webp" alt="" class="absolute right-2 w-24 rotate-12" />
      </div>
      <h1
        class="bg-linear-to-b from-white via-mist to-zinc-400 bg-clip-text pb-2 font-display text-[clamp(40px,6vw,80px)] leading-[1.05] font-semibold tracking-[-.055em] text-balance text-transparent forced-colors:text-white"
      >
        {{ copy.title }}
      </h1>
      <p class="mt-3 max-w-[52ch] text-balance text-muted sm:text-lg">{{ copy.description }}</p>
      <nav
        :aria-label="copy.nav"
        class="mt-8 flex rounded-2xl border border-white/10 bg-white/4 p-1 shadow-[inset_0_1px_1px_#fff2] backdrop-blur-xl"
      >
        <NuxtLink
          v-for="service in options"
          :key="service.en.slug"
          :to="{
            path: packagesPath[locale],
            query: service.en.slug === 'e-commerce' ? { service: 'e-commerce' } : {},
          }"
          :aria-current="commerce === (service.en.slug === 'e-commerce') ? 'page' : undefined"
          class="flex min-h-11 items-center gap-2 rounded-xl px-3 text-sm font-medium text-muted hover:text-white aria-[current=page]:bg-white/10 aria-[current=page]:text-white aria-[current=page]:shadow-[inset_0_1px_1px_#fff3] sm:px-6"
        >
          <Icon
            :name="service.icon"
            size="18"
            :class="{ 'text-[#ff8851]': commerce === (service.en.slug === 'e-commerce') }"
            aria-hidden="true"
          />{{ service[locale].name }}</NuxtLink
        >
      </nav>
    </header>
    <div class="mx-auto w-[90%] max-w-[1100px] [&_h2#pricing]:text-3xl">
      <CommercePackages v-if="commerce" :href="quote" :cta="copy.cta" :show-guide="false" />
      <WebPackages v-else :href="quote" :cta="copy.cta" />
    </div>
  </main>
</template>
