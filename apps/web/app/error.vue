<script setup lang="ts">
import type { NuxtError } from '#app'
import SiteButton from '~/components/ui/SiteButton.vue'
import { errorCopy } from '~/data/errors'
import { contactPath } from '~/data/contact'
import { servicesPath } from '~/data/services'
import { blogIndexPath } from '~/data/blog'

defineOptions({ name: 'ErvioxErrorPage' })
const props = defineProps<{ error: NuxtError }>()
const path = useRoute().path
const locale = /^\/tr(\/|$)/.test(path) ? 'tr' : 'en'
const copy = errorCopy[locale]
const code = props.error.statusCode || 500
const home = '/' + locale
const articles = blogIndexPath(locale)
const services = servicesPath[locale]
function errorType() {
  if (code === 404 || code === 410) {
    if (path.startsWith(articles + '/')) return 'article'
    if (path.startsWith(services + '/')) return 'service'
    return 'missing'
  }
  if (code === 401 || code === 403) return 'forbidden'
  if (code === 429) return 'busy'
  if ([502, 503, 504].includes(code)) return 'unavailable'
  return 'failure'
}
const kind = errorType()
const [title, description] = copy[kind]
const retry = ['failure', 'unavailable', 'busy'].includes(kind)
const secondary =
  kind === 'article'
    ? ([articles, copy.articles] as const)
    : kind === 'service' || kind === 'missing'
      ? ([services, copy.services] as const)
      : ([contactPath[locale], copy.contact] as const)
function reload() {
  window.location.reload()
}
useHead({
  title: code + ' · ' + title + ' — Erviox',
  htmlAttrs: { lang: locale },
  bodyAttrs: { class: 'bg-space text-mist' },
  meta: [{ name: 'robots', content: 'noindex, nofollow' }],
})
</script>
<template>
  <main class="relative isolate flex min-h-dvh flex-col items-center overflow-hidden px-5 py-7 text-center">
    <div
      aria-hidden="true"
      class="pointer-events-none absolute inset-0 -z-10 bg-[url('/blog-orbit.png')] bg-cover bg-center opacity-55 mask-b-from-35% mask-b-to-100%"
    ></div>
    <a
      :href="home"
      class="flex items-center gap-2 font-display text-lg font-semibold focus-visible:outline-brand"
      ><img src="/erviox.svg" width="26" height="26" alt="" />Erviox</a
    >
    <div class="my-auto flex w-full flex-col items-center py-10">
      <div class="relative grid aspect-[5/2] w-full max-w-[640px] place-items-center">
        <span
          class="bg-linear-to-b from-white via-zinc-400 to-[#17181c] bg-clip-text pr-[.065em] font-display text-[min(30vw,210px)] leading-none font-semibold tracking-[-.065em] text-transparent tabular-nums forced-colors:text-white"
          >{{ code }}</span
        >
        <svg
          aria-hidden="true"
          viewBox="0 0 640 256"
          class="pointer-events-none absolute inset-0 size-full overflow-visible fill-none"
        >
          <g transform="rotate(-13 320 128)">
            <ellipse cx="320" cy="128" rx="310" ry="55" stroke="white" stroke-opacity=".13" />
            <path d="M10 128a310 55 0 0 0 620 0" stroke="white" stroke-opacity=".32" />
            <g class="motion-safe:animate-sweep [animation-duration:11s]">
              <ellipse
                v-for="n in 12"
                :key="n"
                cx="320"
                cy="128"
                rx="310"
                ry="55"
                pathLength="100"
                :stroke-dasharray="`0 ${22 + n} ${13 - n} 65`"
                stroke="#ff5100"
                stroke-opacity=".16"
                stroke-width="2"
              />
              <ellipse
                cx="320"
                cy="128"
                rx="310"
                ry="55"
                pathLength="100"
                stroke-dasharray="0 34.6 0.4 65"
                stroke-linecap="round"
                stroke="white"
                stroke-width="3"
                class="drop-shadow-[0_0_6px_#ff5100]"
              />
            </g>
          </g>
        </svg>
      </div>
      <h1
        class="mt-5 max-w-[18ch] font-display text-[clamp(32px,5vw,56px)] leading-[1.08] font-semibold tracking-[-.05em] text-balance"
      >
        {{ title }}
      </h1>
      <p class="mt-4 max-w-[48ch] text-base leading-relaxed text-balance text-muted sm:text-lg">
        {{ description }}
      </p>
      <div class="mt-8 flex flex-wrap items-center justify-center gap-5">
        <SiteButton v-if="retry" class="min-h-11!" @click="reload"
          ><Icon name="solar:restart-bold" aria-hidden="true" />{{ copy.retry }}</SiteButton
        >
        <SiteButton v-else :href="home" class="min-h-11!"
          ><Icon name="solar:arrow-left-bold" aria-hidden="true" />{{ copy.home }}</SiteButton
        >
        <a
          :href="secondary[0]"
          class="flex min-h-11 items-center gap-2 text-sm text-zinc-300 hover:text-white focus-visible:outline-brand"
          >{{ secondary[1] }}<Icon name="solar:arrow-right-up-bold" aria-hidden="true"
        /></a>
      </div>
    </div>
  </main>
</template>
