<script setup lang="ts">
import { marketingCopy, toolsList } from '~/data/marketing'
import type { Detail } from '~/data/serviceDetails'
import SectionHeading from '~/components/ui/SectionHeading.vue'
import MarketingStrategy from './MarketingStrategy.vue'
import MarketingAnalytics from './MarketingAnalytics.vue'
defineProps<{ detail: Detail; href: string }>()
const { locale } = useI18n()
const t = computed(() => marketingCopy[locale.value])
const toggles = reactive([false, false, false, false])
const active = ref(0)
const phase = ref(0)
</script>
<template>
  <section aria-labelledby="benefits">
    <SectionHeading id="benefits" :title="detail.headline" />
    <div class="mt-10 grid gap-4 wide:grid-cols-5">
      <button
        v-for="([label, body], i) in detail.benefits"
        :key="label"
        type="button"
        @click="toggles[i] = !toggles[i]"
        :aria-pressed="toggles[i]"
        class="flex min-w-0 cursor-pointer flex-col rounded-[26px] border border-white/10 bg-linear-to-br from-[#191a1e] to-[#0c0d10] p-6 text-left shadow-[inset_0_1px_1px_#fff2] hover:border-white/25 sm:p-8"
        :class="i === 0 || i === 3 ? 'wide:col-span-3' : 'wide:col-span-2'"
      >
        <span class="font-display text-2xl font-semibold tracking-tight">{{ label }}</span
        ><span class="mt-2 text-sm text-muted">{{ body }}</span>
        <span
          class="relative mt-auto grid h-48 w-full place-items-center bg-[radial-gradient(ellipse_at_center,#ff510012,transparent_70%)]"
        >
          <span
            v-if="i === 0"
            class="relative grid size-40 place-items-center rounded-full border border-white/10"
          >
            <span class="absolute size-28 rounded-full border border-white/15"></span>
            <span
              class="absolute size-3 rounded-full bg-brand shadow-[0_0_25px_#ff5100] motion-safe:transition-transform motion-safe:duration-500"
              :class="toggles[i] ? 'translate-x-12 translate-y-10' : '-translate-x-10 -translate-y-10'"
            ></span>
            <span
              class="absolute w-max rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm backdrop-blur-xl"
              >{{ t.audience[Number(toggles[i])] }}</span
            ></span
          >
          <span
            v-else-if="i === 1"
            class="grid w-full gap-2 rounded-xl border border-white/10 bg-black/25 p-4"
            ><span class="font-mono text-xs text-muted">atelier.example</span
            ><span class="text-lg text-orange-200">{{ t.search[Number(toggles[i])] }}</span
            ><span class="h-1 rounded bg-white/20"></span><span class="h-1 w-2/3 rounded bg-white/10"></span
          ></span>
          <span v-else-if="i === 2" class="w-full space-y-3"
            ><span class="flex justify-between text-sm"><span>Google Ads</span><span>Meta Ads</span></span
            ><span class="block h-3 overflow-hidden rounded-full bg-zinc-500"
              ><span
                class="block h-full bg-linear-to-r from-brand to-orange-300 motion-safe:transition-[width]"
                :class="toggles[i] ? 'w-[35%]' : 'w-[70%]'"
              ></span></span
            ><span class="flex justify-between font-mono text-sm"
              >{{ toggles[i] ? '35%' : '70%' }}<span>{{ toggles[i] ? '65%' : '30%' }}</span></span
            ></span
          >
          <span v-else class="flex h-32 w-full items-end gap-2"
            ><i
              v-for="n in 16"
              :key="n"
              class="flex-1 rounded-t bg-linear-to-t from-white/5 to-white/40 last:to-brand motion-safe:transition-[height] motion-safe:duration-500"
              :style="{ height: 15 + n * 3 + ((n * (toggles[i] ? 9 : 17)) % 36) + '%' }"
          /></span>
        </span>
        <span class="flex w-full justify-between text-xs text-muted"
          ><span>{{ i === 3 ? (toggles[i] ? t.sales : t.visits) : t.demo }}</span
          ><span>{{ t.more }} <Icon name="solar:restart-bold" /></span
        ></span>
      </button>
    </div>
  </section>
  <section aria-labelledby="solutions">
    <SectionHeading id="solutions" :title="t.solutions" class="scroll-mt-28" />
    <div class="mt-10 grid items-center gap-6 wide:grid-cols-[2fr_3fr]">
      <div class="grid grid-cols-2 gap-1 wide:grid-cols-1">
        <button
          v-for="([label], i) in detail.solutions"
          :key="label"
          type="button"
          :aria-pressed="active === i"
          aria-controls="channel-preview"
          class="cursor-pointer rounded-xl px-3 py-3 text-left text-sm text-muted hover:text-white aria-pressed:bg-white/8 aria-pressed:text-white sm:text-base"
          @click="active = i"
        >
          {{ label }}
        </button>
      </div>
      <div
        id="channel-preview"
        aria-live="polite"
        class="min-w-0 rounded-[28px] border border-white/10 bg-[url('/blog-orbit.png')] bg-cover p-6 sm:p-10"
      >
        <div :key="active" class="motion-safe:animate-appear">
          <div
            class="mb-7 grid min-h-52 content-center gap-4 rounded-2xl border border-white/15 bg-black/40 p-5 backdrop-blur-xl"
          >
            <div class="flex flex-wrap justify-between gap-2 font-mono text-xs text-muted">
              {{ t.demo }}<span>0{{ active + 1 }} / 08</span>
            </div>
            <span class="font-medium">{{ t.samples[active] }}</span>
            <div v-if="active < 2" class="space-y-1">
              <p class="text-xs text-muted">atelier.example</p>
              <p class="text-orange-200">{{ t.search[active] }} · {{ t.theme }}</p>
            </div>
            <div v-else-if="active === 2" class="flex items-center gap-4">
              <img src="/e-commerce-glass.webp" loading="lazy" width="70" height="70" alt="" />{{ t.theme }}
            </div>
            <div v-else-if="active === 3 || active === 4" class="grid grid-cols-7 gap-1">
              <span
                v-for="n in 14"
                :key="n"
                class="rounded p-1 text-center text-xs"
                :class="n % (active + 1) === 0 ? 'bg-brand/30' : 'bg-white/5'"
                >{{ n }}</span
              >
            </div>
            <div v-else class="space-y-2">
              <div
                v-for="n in 3"
                :key="n"
                class="h-2 rounded bg-linear-to-r from-brand/60 to-orange-200"
                :style="{ width: (active === 6 ? [48, 85, 63][n - 1] : 115 - n * 25) + '%' }"
              ></div>
            </div>
          </div>
          <h3 class="font-display text-2xl font-semibold">{{ detail.solutions[active]?.[0] }}</h3>
          <p class="mt-3 min-h-14 text-zinc-300">{{ detail.solutions[active]?.[1] }}</p>
        </div>
      </div>
    </div>
  </section>
  <MarketingStrategy :href="href" />
  <MarketingAnalytics />
  <section aria-labelledby="platforms">
    <SectionHeading id="platforms" :title="t.platforms" :description="t.platformHint" />
    <ul
      class="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-3"
    >
      <li
        v-for="[tool, icon] in toolsList"
        :key="tool"
        class="flex min-h-24 flex-col items-center justify-center gap-2 bg-[#101114] sm:flex-row px-2 text-center font-display text-sm font-semibold text-zinc-300 sm:text-lg"
      >
        <Icon :name="icon" size="20" aria-hidden="true" />{{ tool }}
      </li>
    </ul>
  </section>
  <section aria-labelledby="delivery" class="grid items-center gap-10 wide:grid-cols-2">
    <div>
      <SectionHeading id="delivery" align="left" :title="t.cycle" />
      <div class="mt-6 flex flex-wrap gap-2">
        <button
          v-for="(step, i) in detail.process"
          :key="step"
          type="button"
          class="cursor-pointer rounded-full border border-white/10 px-4 py-2 text-sm text-muted aria-pressed:border-brand/40 aria-pressed:bg-brand/10 aria-pressed:text-white"
          :aria-pressed="phase === i"
          @click="phase = i"
        >
          {{ step }}
        </button>
      </div>
    </div>
    <div
      class="relative mx-auto grid aspect-square w-full max-w-[360px] place-items-center rounded-full border border-white/10 bg-radial from-white/10 to-transparent shadow-[inset_0_0_50px_#ffffff0a]"
    >
      <svg
        viewBox="0 0 300 300"
        class="pointer-events-none absolute inset-0 size-full fill-none"
        aria-hidden="true"
      >
        <circle cx="150" cy="150" r="138" stroke="#ffffff20" />
        <circle
          cx="150"
          cy="150"
          r="138"
          pathLength="100"
          stroke="#ff793d"
          stroke-dasharray="10 90"
          class="motion-safe:animate-sweep"
        />
        <circle
          v-for="n in 5"
          :key="n"
          cx="150"
          cy="12"
          r="4"
          :transform="'rotate(' + (n - 1) * 72 + ' 150 150)'"
          :fill="phase === n - 1 ? '#ff8040' : '#56565c'"
        />
      </svg>
      <div class="w-2/3 text-center" aria-live="polite">
        <img src="/erviox.svg" width="36" alt="" class="mx-auto mb-4" />
        <h3 class="font-display text-xl font-semibold">{{ detail.process[phase] }}</h3>
        <p class="mt-2 text-sm text-muted">{{ t.steps[phase] }}</p>
      </div>
    </div>
  </section>
</template>
