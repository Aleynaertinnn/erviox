<script setup lang="ts">
import EdgeLight from '~/components/ui/EdgeLight.vue'
import SiteButton from '~/components/ui/SiteButton.vue'
import { packageCopy } from '~/data/webPackages'
const { locale } = useI18n()
const t = computed(() => packageCopy[locale.value])
defineProps<{
  names: readonly string[]
  plans: readonly { purpose: string; features: readonly string[] }[]
  href: string
  cta: string
}>()
</script>
<template>
  <div class="mt-12 grid gap-5" :class="names.length === 2 ? 'wide:grid-cols-2' : 'wide:grid-cols-3'">
    <article
      v-for="(name, i) in names"
      :key="name"
      class="relative isolate flex flex-col overflow-hidden rounded-[26px] border bg-[#101114] p-6 shadow-[inset_0_1px_1px_#fff2] lg:p-8"
      :class="i === 1 ? 'border-brand/45 shadow-[0_0_40px_#ff510012]' : 'border-white/10'"
    >
      <EdgeLight
        v-if="i === 1"
        class="[--light-radius:25px] [&_g]:[animation-duration:7s] drop-shadow-[0_0_5px_#ff510088]"
      />
      <div
        aria-hidden="true"
        class="absolute inset-0 -z-10 bg-[url('/blog-orbit.png')] bg-cover opacity-40 mask-b-from-0% mask-b-to-80%"
      ></div>
      <div
        aria-hidden="true"
        class="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_25%_0%,currentColor,transparent_55%)]"
        :class="['text-white/5', 'text-brand/20', 'text-zinc-200/15'][i]"
      ></div>
      <span
        v-if="name === 'Business'"
        class="absolute top-6 right-6 rounded-full border border-brand/25 bg-brand/10 px-3 py-1 text-xs font-medium text-[#ffab82]"
        >{{ t.recommended }}</span
      >
      <div aria-hidden="true" class="relative mb-4 h-16 w-16">
        <span
          v-for="n in i + 1"
          :key="n"
          class="absolute left-2 h-10 w-10 rounded-xl border bg-linear-to-br from-white/30 to-black/75 shadow-[inset_1px_1px_3px_#fff4,0_5px_8px_#0007] backdrop-blur-sm"
          :class="i === 1 ? 'border-orange-300/60 shadow-[0_4px_8px_#ff510055]' : 'border-white/30'"
          :style="{ top: 24 - (n - 1) * 10 + 'px', transform: 'scaleY(.62) rotate(45deg)' }"
        ></span>
      </div>
      <h3 class="font-display text-3xl font-semibold tracking-tight">{{ name }}</h3>
      <p class="mt-3 text-sm leading-relaxed text-zinc-300">{{ plans[i]?.purpose }}</p>
      <ul class="mt-auto mb-6 space-y-3 pt-6 text-sm">
        <li v-for="line in plans[i]?.features" :key="line" class="flex items-center gap-3">
          <Icon name="solar:alt-arrow-right-bold" class="shrink-0 text-muted" aria-hidden="true" />{{ line }}
        </li>
      </ul>
      <SiteButton
        :href="href + '&package=' + name.toLowerCase().replaceAll(' ', '-')"
        :aria-label="name + ' — ' + cta"
        class="min-h-11!"
        :class="i === 1 ? '' : 'bg-white/6! text-mist! shadow-[inset_0_0_0_1px_#fff2]! hover:bg-white/12!'"
        >{{ cta }}<Icon name="solar:arrow-right-up-bold"
      /></SiteButton>
    </article>
  </div>
</template>
