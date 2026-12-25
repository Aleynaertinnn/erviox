<script setup lang="ts">
import BlogArt from '~/components/blog/BlogArt.vue'
import { blogCopy, blogIndexPath, blogPath, posts } from '~/data/blog'
const { locale } = useI18n()
const copy = computed(() => blogCopy[locale.value])
const search = ref('')
const query = computed(() => search.value.trim().toLocaleLowerCase(locale.value))
const articles = computed(() =>
  posts.filter((post) => {
    const { title, summary, category } = post[locale.value]
    return [title, summary, category].some((text) =>
      text.toLocaleLowerCase(locale.value).includes(query.value),
    )
  }),
)
usePageSeo(() => ({ title: copy.value.title, description: copy.value.description, path: blogIndexPath }))
</script>
<template>
  <main class="relative isolate pb-24">
    <div
      class="pointer-events-none absolute inset-x-0 -top-24 -z-10 h-[760px] bg-[url('/blog-orbit.png')] bg-cover bg-center opacity-65 mask-b-from-20% mask-b-to-100%"
      aria-hidden="true"
    ></div>
    <div class="mx-auto w-[90%] max-w-[1100px]">
      <header class="mx-auto flex max-w-[660px] flex-col items-center py-12 text-center sm:py-16">
        <h1
          class="bg-linear-to-b from-white via-mist to-zinc-400 bg-clip-text pb-2 font-display text-[clamp(48px,7vw,88px)] leading-[1.05] font-semibold tracking-[-.055em] text-transparent forced-colors:text-white"
        >
          {{ copy.title }}
        </h1>
        <p class="mt-3 max-w-[48ch] text-balance text-muted sm:text-lg">{{ copy.description }}</p>
        <label
          class="mt-7 flex w-full max-w-[420px] items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 shadow-[inset_0_1px_1px_#fff2] backdrop-blur-xl focus-within:border-brand/60"
        >
          <Icon name="solar:book-2-bold" class="shrink-0 text-muted" aria-hidden="true" />
          <input
            type="search"
            v-model="search"
            :aria-label="copy.search"
            :placeholder="copy.search"
            class="min-h-12 min-w-0 flex-1 outline-none placeholder:text-muted"
          />
          <span aria-live="polite" class="font-mono text-xs text-muted"
            >{{ articles.length }} / {{ posts.length }}</span
          >
        </label>
      </header>
      <div v-if="articles.length" class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <NuxtLink
          v-for="(post, i) in articles"
          :key="post.art"
          :to="blogPath(post, locale)"
          class="group flex min-w-0 flex-col overflow-hidden rounded-[24px] border border-white/10 bg-linear-to-br from-[#1a1b20cc] to-[#0d0e11ee] shadow-[inset_0_1px_1px_#fff2] backdrop-blur-xl hover:border-white/25 focus-visible:outline-brand"
          :class="!query && i === 0 ? 'sm:col-span-full sm:grid sm:grid-cols-2 sm:items-stretch' : ''"
        >
          <div
            class="relative min-h-44 overflow-hidden"
            :class="!query && i === 0 ? 'sm:min-h-80' : 'aspect-[2/1]'"
          >
            <BlogArt
              :post="post"
              class="absolute inset-0 size-full! motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105"
            />
            <span
              class="absolute top-4 left-4 rounded-full border border-white/15 bg-black/65 px-3 py-1.5 text-xs text-white backdrop-blur-lg"
              >{{ post[locale].category }}</span
            >
          </div>
          <div class="flex flex-1 flex-col justify-center p-6" :class="{ 'sm:p-9': !query && i === 0 }">
            <span v-if="!query && i === 0" class="mb-4 font-mono text-xs text-[#ff9668]">{{
              copy.featured
            }}</span>
            <h2
              class="font-display leading-tight font-semibold tracking-[-.035em] text-balance"
              :class="!query && i === 0 ? 'text-2xl lg:text-4xl' : 'text-xl'"
            >
              {{ post[locale].title }}
            </h2>
            <p class="mt-3 mb-6 text-[15px] leading-relaxed text-muted">{{ post[locale].summary }}</p>
            <span class="flex items-center gap-2 text-sm font-medium" :class="{ 'mt-auto': query || i !== 0 }"
              >{{ copy.read
              }}<Icon name="solar:arrow-right-up-bold" class="group-hover:text-brand" aria-hidden="true"
            /></span></div
        ></NuxtLink>
      </div>
      <div v-else class="py-12 text-center">
        <p role="status">{{ copy.empty }}</p>
        <button class="mt-4 cursor-pointer text-[#ff9668]" @click="search = ''">{{ copy.clear }}</button>
      </div>
    </div>
  </main>
</template>
