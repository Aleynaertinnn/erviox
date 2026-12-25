<script setup lang="ts">
import { headings, type Pair } from '~/data/serviceDetails'
import SectionHeading from '~/components/ui/SectionHeading.vue'
defineProps<{ items: Pair[]; image: string }>()
const { locale } = useI18n()
const selected = ref(0)
</script>
<template>
  <section aria-labelledby="solutions" class="grid items-center gap-8 wide:grid-cols-[2fr_3fr] wide:gap-16">
    <div>
      <SectionHeading id="solutions" :title="headings[locale].solutions" align="left" />
      <div class="mt-8 divide-y divide-white/10 border-y border-white/10">
        <button
          v-for="([name], i) in items"
          :key="name"
          type="button"
          :aria-pressed="selected === i"
          aria-controls="solution-preview"
          class="flex w-full cursor-pointer items-center justify-between gap-3 py-5 text-left text-lg text-muted hover:text-white focus-visible:outline-brand aria-pressed:text-white"
          @pointerenter="$event.pointerType === 'mouse' && (selected = i)"
          @click="selected = i"
        >
          {{ name }}
          <Icon name="solar:arrow-right-bold" :class="selected === i ? 'text-brand' : 'opacity-30'" />
        </button>
      </div>
    </div>
    <div
      id="solution-preview"
      class="overflow-hidden rounded-[28px] border border-white/10 bg-[url('/blog-orbit.png')] bg-cover p-6 shadow-[inset_0_1px_1px_#fff2] sm:p-10"
      aria-live="polite"
    >
      <div :key="selected" class="motion-safe:animate-appear">
        <div
          aria-hidden="true"
          class="mx-auto mb-8 max-w-[420px] rounded-xl border border-white/15 bg-black/45 p-4 shadow-2xl backdrop-blur-md"
        >
          <div class="mb-4 flex items-center gap-1.5 border-b border-white/10 pb-3">
            <span v-for="n in 3" :key="n" class="size-1.5 rounded-full bg-white/25 first:bg-brand" /><span
              class="ml-auto font-mono text-xs text-muted"
              >{{ headings[locale].example }} / 0{{ selected + 1 }}</span
            >
          </div>
          <div
            class="grid h-40 gap-2"
            :class="
              ['grid-cols-2', 'grid-rows-2', 'grid-cols-3', 'grid-cols-[2fr_1fr]', 'grid-cols-[1fr_2fr]'][
                selected
              ]
            "
          >
            <div
              v-for="n in [2, 2, 6, 3, 4][selected]"
              :key="n"
              class="flex min-h-0 flex-col items-center justify-center gap-2 rounded-lg border border-white/5 bg-linear-to-br from-white/10 to-transparent"
              :class="{ 'row-span-2': selected === 3 && n === 1 }"
            >
              <img v-if="n === 1" :src="image" alt="" loading="lazy" class="h-4/5 w-full object-contain" />
              <template v-else
                ><span class="h-1.5 w-1/2 rounded bg-white/40" /><span
                  class="h-1 w-2/3 rounded bg-white/15" /><span class="h-2 w-1/4 rounded-full bg-brand/75"
              /></template>
            </div>
          </div>
        </div>
        <h3 class="font-display text-2xl font-semibold tracking-tight">{{ items[selected]?.[0] }}</h3>
        <p class="mt-2 min-h-14 text-zinc-300">{{ items[selected]?.[1] }}</p>
      </div>
    </div>
  </section>
</template>
