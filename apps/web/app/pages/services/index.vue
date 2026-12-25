<script setup lang="ts">
import PageHero from '~/components/shared/PageHero.vue'
import { services, servicePath, servicesHero, servicesPath } from '~/data/services'
const { locale } = useI18n()
const copy = computed(() => servicesHero[locale.value])
usePageSeo(() => ({
  title: copy.value.label + ' — Erviox',
  description: copy.value.description,
  path: (lang) => servicesPath[lang],
}))
</script>
<template>
  <main>
    <PageHero
      :title="copy.title"
      :description="copy.description"
      class="[&_p]:max-w-[54ch] [&_p]:text-balance"
    >
      <template #visual>
        <img
          src="/services-glass.webp"
          width="680"
          height="655"
          alt=""
          class="block w-full"
          fetchpriority="high"
        />
      </template>
      <nav
        :aria-label="copy.label"
        class="mt-9 grid w-full max-w-[940px] grid-cols-2 gap-2 sm:gap-3 wide:flex wide:flex-wrap wide:justify-center"
      >
        <NuxtLink
          v-for="service in services"
          :key="service.en.slug"
          :to="servicePath(service, locale)"
          class="group/link relative isolate flex items-center justify-center gap-2 overflow-hidden rounded-2xl border border-white/10 bg-white/4 px-3 py-4 text-sm font-medium text-balance text-zinc-200 shadow-[inset_0_1px_1px_#ffffff21] backdrop-blur-xl hover:bg-white/8 hover:text-white focus-visible:outline-brand motion-safe:transition-colors sm:px-5 max-sm:flex-col"
        >
          <Icon
            :name="service.icon"
            size="20"
            class="shrink-0 text-muted group-hover/link:text-brand motion-safe:transition-colors"
            aria-hidden="true"
          />
          {{ service[locale].name }}
          <Icon
            name="solar:arrow-right-up-bold"
            size="15"
            class="shrink-0 text-muted group-hover/link:text-white motion-safe:transition-transform motion-safe:group-hover/link:-translate-y-0.5 max-sm:absolute max-sm:top-3 max-sm:right-3"
            aria-hidden="true"
          />
        </NuxtLink>
      </nav>
    </PageHero>
  </main>
</template>
