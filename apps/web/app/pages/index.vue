<script setup lang="ts">
import { homeHero } from '~/data/homeHero'
import HomeHero from '~/components/home/hero/HomeHero.vue'
import HomeServices from '~/components/home/services/HomeServices.vue'
import HomeAbout from '~/components/home/HomeAbout.vue'
import HomeProcess from '~/components/home/HomeProcess.vue'

const { locale } = useI18n()
const copy = computed(() => homeHero[locale.value])
const { data: home } = await useFetch('/api/home', { query: { locale } })
const title = computed(() => home.value?.data?.title || copy.value.title)
const description = computed(() => home.value?.data?.description || copy.value.description)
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
