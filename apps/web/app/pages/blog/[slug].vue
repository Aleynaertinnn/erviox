<script setup lang="ts">
import { posts, blogCopy, blogPath, blogIndexPath } from '~/data/blog'
import BlogArt from '~/components/blog/BlogArt.vue'
definePageMeta({ key: (route) => route.path })
const route = useRoute()
const { locale } = useI18n()
const post = posts.find((item) => item[locale.value].slug === route.params.slug)
if (!post) throw createError({ statusCode: 404, statusMessage: 'Article not found', fatal: true })
const article = post[locale.value]
usePageSeo(() => ({
  title: article.title + ' — Erviox',
  description: article.summary,
  path: (lang) => blogPath(post, lang),
}))
</script>
<template>
  <main class="mx-auto w-[90%] max-w-[760px] py-20">
    <NuxtLink :to="blogIndexPath(locale)" class="text-sm text-muted hover:text-white"
      >← {{ blogCopy[locale].back }}</NuxtLink
    >
    <article>
      <p class="mt-12 text-sm text-[#ff945d]">{{ article.category }}</p>
      <h1
        class="mt-3 text-balance font-display text-[clamp(34px,5vw,56px)] font-semibold leading-[1.1] tracking-[-.045em]"
      >
        {{ article.title }}
      </h1>
      <p class="mt-6 text-xl leading-relaxed text-muted">{{ article.summary }}</p>
      <BlogArt :post="post" class="mt-9 w-full rounded-2xl border border-white/10" />
      <section v-for="[heading, body] in article.sections" :key="heading" class="mt-10">
        <h2 class="text-2xl font-semibold tracking-tight">{{ heading }}</h2>
        <p class="mt-3 text-lg leading-relaxed text-zinc-300">{{ body }}</p>
      </section>
    </article>
  </main>
</template>
