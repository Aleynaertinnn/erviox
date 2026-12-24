<script setup lang="ts">
import { services, servicePath } from '~/data/services'
import ServiceDrawing from '~/components/home/services/ServiceDrawing.vue'
import SiteButton from '~/components/ui/SiteButton.vue'

definePageMeta({ key: (route) => route.path })
const { locale } = useI18n()
const route = useRoute()
const service = services.find((item) => item[locale.value].slug === route.params.slug)
if (!service) throw createError({ statusCode: 404, statusMessage: 'Service not found' })
const tr = locale.value === 'tr'
const content = service[locale.value]
usePageSeo(() => ({
  title: content.name + ' — Erviox',
  description: content.description,
  path: (lang) => servicePath(service, lang),
}))
</script>

<template>
  <main class="mx-auto w-[90%] max-w-[1200px] pt-16 pb-24">
    <NuxtLink class="font-mono text-sm text-[#ff864e]" :to="'/' + locale + '#services'"
      >← {{ tr ? 'Tüm hizmetler' : 'All services' }}</NuxtLink
    >
    <div class="mt-10 mb-16 grid items-center border-y border-white/10 wide:grid-cols-2">
      <div>
        <h1
          class="mt-9 font-display text-[clamp(36px,5vw,72px)] leading-[1.05] font-semibold tracking-[-.045em]"
        >
          {{ content.name }}
        </h1>
        <p class="mt-7 mb-9 max-w-[440px] text-[clamp(18px,1.6vw,22px)] text-muted">
          {{ content.description }}
        </p>
      </div>
      <ServiceDrawing :index="service.drawing" />
    </div>
    <h2 class="mb-5 font-display text-[32px] font-semibold leading-[1.12] tracking-[-.055em]">
      {{ tr ? 'Hizmet kapsamı' : 'What we deliver' }}
    </h2>
    <ul class="mb-9 grid gap-[18px] wide:grid-cols-3">
      <li
        class="border-t border-white/12 pt-5 text-[#ddd] before:mr-2.5 before:text-brand before:content-['+']"
        v-for="item in content.scope"
        :key="item"
      >
        {{ item }}
      </li>
    </ul>
    <SiteButton href="#contact">{{ tr ? 'Projenizi konuşalım' : 'Discuss your project' }} ↗</SiteButton>
  </main>
</template>
