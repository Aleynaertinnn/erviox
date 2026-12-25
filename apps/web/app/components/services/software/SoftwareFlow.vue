<script setup lang="ts">
import { softwareCopy, integrations } from '~/data/software'
import type { Detail } from '~/data/serviceDetails'
import SectionHeading from '~/components/ui/SectionHeading.vue'
import SystemBuilder from './SystemBuilder.vue'
defineProps<{ detail: Detail; href: string }>()
const { locale } = useI18n()
const t = computed(() => softwareCopy[locale.value])
const active = ref(0)
</script>
<template>
  <section aria-labelledby="solutions">
    <SectionHeading id="solutions" class="scroll-mt-28" :title="t.solutions" />
    <div class="mt-10 grid items-center gap-8 wide:grid-cols-[2fr_3fr]">
      <div class="grid gap-1 max-wide:hidden">
        <button
          v-for="([label], i) in detail.solutions"
          :key="label"
          :aria-pressed="active === i"
          aria-controls="flow-preview"
          type="button"
          class="flex cursor-pointer items-center justify-between rounded-xl px-4 py-3 text-left text-muted hover:text-white aria-pressed:bg-white/8 aria-pressed:text-white"
          @click="active = i"
        >
          {{ label }}<Icon v-if="active === i" name="solar:arrow-right-bold" class="text-brand" />
        </button>
      </div>
      <select
        v-model="active"
        :aria-label="t.solutions"
        class="min-w-0 rounded-xl border border-white/15 bg-[#151619] p-4 wide:hidden"
      >
        <option v-for="([label], i) in detail.solutions" :key="label" :value="i">{{ label }}</option>
      </select>
      <div
        id="flow-preview"
        aria-live="polite"
        class="rounded-[28px] border border-white/10 bg-[url('/blog-orbit.png')] bg-cover p-6 shadow-[inset_0_1px_1px_#fff2] sm:p-10"
      >
        <div :key="active" class="motion-safe:animate-appear">
          <p class="mb-5 font-mono text-xs text-muted">{{ t.demo }}</p>
          <ol class="space-y-2">
            <li
              v-for="(label, i) in t.samples[active]"
              :key="label"
              class="flex items-center gap-4 rounded-xl border border-white/10 bg-white/5 p-4 text-sm shadow-lg backdrop-blur-lg motion-safe:animate-appear"
              :style="{ animationDelay: i * 100 + 'ms', animationFillMode: 'both', marginLeft: i * 5 + '%' }"
            >
              <span class="font-mono text-xs text-muted">0{{ i + 1 }}</span
              >{{ label }}<Icon name="solar:check-circle-bold" class="ml-auto text-[#ff905d]" />
            </li>
          </ol>
          <h3 class="mt-8 font-display text-2xl font-semibold">{{ detail.solutions[active]?.[0] }}</h3>
          <p class="mt-2 min-h-14 text-zinc-300">{{ detail.solutions[active]?.[1] }}</p>
        </div>
      </div>
    </div>
  </section>
  <SystemBuilder :href="href" />
  <section aria-labelledby="integrations">
    <SectionHeading id="integrations" :title="t.connected" :description="t.compatibility" />
    <div class="relative mx-auto mt-10 max-w-[900px]">
      <svg
        aria-hidden="true"
        class="absolute inset-0 hidden size-full fill-none wide:block"
        viewBox="0 0 900 300"
        preserveAspectRatio="none"
      >
        <g v-for="side in [1, -1]" :key="side" :transform="side === 1 ? '' : 'translate(900 0) scale(-1 1)'">
          <g v-for="y in [33, 111, 189, 267]" :key="y">
            <path :d="'M200 ' + y + ' C350 ' + y + ' 300 150 450 150'" stroke="#ffffff24" />
            <path
              :d="'M200 ' + y + ' C350 ' + y + ' 300 150 450 150'"
              stroke="#ff793d"
              pathLength="100"
              stroke-dasharray="6 94"
              class="motion-safe:animate-sweep motion-reduce:hidden"
              :style="{ animationDelay: -y / 70 + 's' }"
            />
          </g>
        </g>
      </svg>
      <div
        class="relative mx-auto mb-5 grid size-24 place-items-center rounded-3xl border border-white/20 bg-[#17171a] shadow-[0_0_60px_#ff510028,inset_0_1px_1px_#fff3] wide:absolute wide:top-1/2 wide:left-1/2 wide:-translate-1/2"
      >
        <img src="/erviox.svg" width="48" alt="Erviox" />
      </div>
      <ul class="grid grid-cols-2 gap-3 wide:grid-cols-[220px_220px] wide:justify-between">
        <li
          v-for="item in integrations"
          :key="item.en"
          class="relative flex min-h-[66px] items-center justify-center gap-2 rounded-2xl border border-white/10 bg-[#111215] px-2 text-center text-sm max-sm:flex-col"
        >
          <Icon :name="item.icon" size="21" class="text-muted" />{{ item[locale] }}
        </li>
      </ul>
    </div>
  </section>
  <section aria-labelledby="delivery">
    <SectionHeading id="delivery" :title="t.timeline" />
    <ol class="mt-12 grid gap-y-5 lg:grid-cols-7">
      <li
        v-for="(step, i) in detail.process"
        :key="step"
        class="relative grid grid-cols-[40px_1fr] items-center gap-x-4 lg:flex lg:flex-col lg:px-2 lg:text-center"
      >
        <span
          v-if="i < 6"
          aria-hidden="true"
          class="absolute top-5 left-5 h-[calc(100%+20px)] w-px bg-linear-to-b from-brand/70 to-white/15 lg:left-1/2 lg:h-px lg:w-full lg:bg-linear-to-r"
        ></span>
        <span
          class="relative row-span-2 grid size-10 place-items-center rounded-full border border-white/10 bg-[#17181b] font-mono text-xs"
          >0{{ i + 1 }}</span
        >
        <h3 class="font-semibold lg:mt-4">{{ step }}</h3>
        <p class="mt-1 text-sm text-muted">{{ t.steps[i] }}</p>
      </li>
    </ol>
  </section>
</template>
