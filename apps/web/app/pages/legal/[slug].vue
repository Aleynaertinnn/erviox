<script setup lang="ts">
import { cookieCopy } from '~/data/cookies'
import { legalDocs, legalPath } from '~/data/legal'
definePageMeta({ key: (route) => route.path })
const { settingsOpen } = useCookiePreferences()
const { locale } = useI18n()
const route = useRoute()
const doc = legalDocs.find((item) => item[locale.value].slug === route.params.slug)
if (!doc) throw createError({ statusCode: 404, fatal: true })
const tr = locale.value === 'tr'
const page = doc[locale.value]
const { contactEmail, controllerName, controllerAddress } = useRuntimeConfig().public
const draft = page.slug === 'kvkk' && !(controllerName && controllerAddress)
if (draft) useSeoMeta({ robots: 'noindex' })
usePageSeo(() => ({
  title: page.title + ' — Erviox',
  description: page.intro,
  path: (lang) => legalPath(doc, lang),
}))
</script>
<template>
  <main class="relative isolate mx-auto w-[90%] max-w-[1060px] py-16 sm:py-24">
    <div
      aria-hidden="true"
      class="pointer-events-none absolute inset-x-0 top-0 -z-10 h-96 bg-[url('/blog-orbit.png')] bg-cover bg-center opacity-40 mask-b-from-10% mask-b-to-100%"
    ></div>
    <header class="mx-auto max-w-3xl text-center">
      <p class="mb-5 font-mono text-xs uppercase tracking-widest text-muted">
        {{ tr ? 'Yasal bilgiler' : 'Legal information' }}
      </p>
      <h1
        class="font-display text-[clamp(36px,6vw,72px)] leading-tight font-semibold tracking-[-.05em] text-balance"
      >
        {{ page.title }}
      </h1>
      <p class="mx-auto mt-5 max-w-xl text-lg text-balance text-muted">{{ page.intro }}</p>
    </header>
    <div class="mt-14 grid items-start gap-10 md:grid-cols-[260px_1fr] md:gap-16">
      <nav
        :aria-label="tr ? 'Yasal sayfalar' : 'Legal pages'"
        class="grid rounded-3xl border border-white/10 bg-white/3 p-2 shadow-[inset_0_1px_0_#ffffff12] backdrop-blur-xl md:sticky md:top-32"
      >
        <NuxtLink
          v-for="item in legalDocs"
          :key="item.en.slug"
          :to="legalPath(item, locale)"
          class="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm text-muted hover:text-white aria-[current=page]:bg-white/8 aria-[current=page]:text-white"
          ><Icon name="solar:document-text-bold" :class="item === doc ? 'text-brand' : 'text-zinc-500'" />{{
            item[locale].title
          }}</NuxtLink
        >
      </nav>
      <article class="space-y-9 leading-7 text-zinc-300">
        <p v-if="draft" class="rounded-2xl border border-brand/20 bg-brand/5 p-4 text-sm text-orange-200">
          {{
            tr
              ? 'Taslak · Veri sorumlusunun resmi adı ve başvuru adresi henüz eklenmedi.'
              : 'Draft · The controller’s legal name and address for applications are pending.'
          }}
        </p>
        <p v-else-if="page.slug === 'kvkk'">
          {{ tr ? 'Veri sorumlusu' : 'Data controller' }} · {{ controllerName }}<br />{{ controllerAddress }}
        </p>
        <button
          v-if="page.slug === 'cookies' || page.slug === 'cerezler'"
          class="cursor-pointer rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-white hover:bg-white/10"
          @click="settingsOpen = true"
        >
          {{ cookieCopy[locale].title }}
        </button>
        <section v-for="([title, body], index) in page.sections" :key="title">
          <h2
            class="mb-3 flex items-baseline gap-3 font-display text-xl font-semibold tracking-tight text-white"
          >
            <span aria-hidden="true" class="font-mono text-xs text-muted">0{{ index + 1 }}</span
            >{{ title }}
          </h2>
          <p>{{ body }}</p>
        </section>
        <p class="border-t border-white/10 pt-6">
          {{ tr ? 'İletişim' : 'Contact' }} ·
          <a class="underline underline-offset-4 hover:text-white" :href="'mailto:' + contactEmail">{{
            contactEmail
          }}</a>
        </p>
      </article>
    </div>
  </main>
</template>
