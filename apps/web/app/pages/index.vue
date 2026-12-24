<script setup lang="ts">
import HomeHero from '~/components/home/hero/HomeHero.vue'
import HomeServices from '~/components/home/services/HomeServices.vue'
import HomeAbout from '~/components/home/HomeAbout.vue'
import HomeProcess from '~/components/home/HomeProcess.vue'

const { locale } = useI18n()
const tr = computed(() => locale.value === 'tr')
const { data: home } = await useFetch('/api/home', { query: { locale } })
const title = computed(
  () =>
    home.value?.data?.title ||
    (tr.value ? 'Size özel yazılım geliştiriyoruz.' : 'Custom software for your business.'),
)
const description = computed(
  () =>
    home.value?.data?.description ||
    (tr.value
      ? 'Ekibinizin kullandığı araçları birbirine bağlıyor, siparişten teslimata kadar tekrarlanan işleri otomatikleştiriyoruz.'
      : 'We connect the tools your team uses and automate repetitive tasks from checkout to delivery.'),
)
usePageSeo(() => ({
  title: home.value?.data?.seoTitle || title.value + ' — Erviox',
  description: home.value?.data?.seoDescription || description.value,
  path: (lang) => '/' + lang,
}))
</script>

<template>
  <main class="mx-auto w-[90%] max-w-[1200px]">
    <HomeHero :title="title" :description="description" />
    <HomeServices />
    <HomeAbout :key="locale" />
    <HomeProcess />
  </main>
</template>
