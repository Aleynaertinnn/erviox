<script setup lang="ts">
import { commerceCopy, platformLabels, platforms } from '~/data/commerce'
import SectionHeading from '~/components/ui/SectionHeading.vue'
import SiteButton from '~/components/ui/SiteButton.vue'
defineProps<{ href: string }>()
const { locale } = useI18n()
const copy = computed(() => commerceCopy[locale.value])
const labels = computed(() => platformLabels[locale.value])
const selected = ref(platforms[0]!.id)
const current = computed(() => platforms.find((item) => item.id === selected.value)!)
</script>
<template>
  <section class="mt-24" aria-labelledby="platforms">
    <SectionHeading id="platforms" :title="copy.platform" :description="copy.platformHint" />
    <div class="mt-10 grid gap-5 wide:grid-cols-[minmax(0,4fr)_minmax(0,5fr)]">
      <div class="hidden flex-col justify-center gap-1 wide:flex" role="group" :aria-label="labels.priority">
        <button
          v-for="item in platforms"
          :key="item.id"
          type="button"
          :aria-pressed="item.id === selected"
          aria-controls="platform-info"
          @click="selected = item.id"
          class="group flex min-h-16 cursor-pointer items-center gap-4 rounded-2xl border border-transparent px-4 py-3 text-left font-medium tracking-tight text-muted hover:text-white focus-visible:outline-brand aria-pressed:border-white/10 aria-pressed:bg-linear-to-r aria-pressed:from-white/9 aria-pressed:to-white/2 aria-pressed:text-mist aria-pressed:shadow-[inset_0_1px_1px_#fff2] motion-safe:transition-colors"
        >
          <Icon
            :name="item.scenarioIcon"
            size="21"
            class="shrink-0 group-aria-pressed:text-[#ff8851]"
            aria-hidden="true"
          />
          {{ item.need[locale] }}
          <Icon
            name="solar:arrow-right-bold"
            size="18"
            class="ml-auto shrink-0 opacity-0 group-aria-pressed:opacity-100"
            aria-hidden="true"
          />
        </button>
      </div>
      <label class="grid min-w-0 gap-2 text-sm text-muted wide:hidden"
        >{{ labels.priority }}
        <select
          v-model="selected"
          aria-controls="platform-info"
          class="w-full min-w-0 rounded-xl border border-white/15 bg-[#16171b] p-3 text-base text-mist outline-brand"
        >
          <option v-for="item in platforms" :key="item.id" :value="item.id">{{ item.need[locale] }}</option>
        </select></label
      >
      <article
        class="relative isolate flex min-w-0 flex-col items-center overflow-hidden rounded-[28px] border border-white/10 bg-[#101115] px-5 pb-8 text-center shadow-[inset_0_1px_1px_#ffffff24] sm:px-10"
      >
        <div
          class="absolute inset-0 -z-10 bg-[url('/blog-orbit.png')] bg-cover bg-center opacity-40 mask-b-from-10% mask-b-to-90%"
        ></div>
        <div
          class="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_17%,#ff510021,transparent_45%)]"
        ></div>
        <div aria-hidden="true" class="relative grid h-36 w-full place-items-center">
          <svg viewBox="0 0 480 120" class="absolute w-full fill-none stroke-white/15" stroke-width="1">
            <g v-for="i in 2" :key="i" :transform="i === 2 ? 'translate(480 0) scale(-1 1)' : undefined">
              <path d="M12 20H98C150 20 130 60 190 60H240M12 100H98C150 100 130 60 190 60M40 60H190" />
              <path
                :key="selected"
                d="M12 20H98C150 20 130 60 190 60H240"
                class="stroke-brand motion-safe:animate-sweep"
                pathLength="100"
                stroke-dasharray="9 91"
                stroke-linecap="round"
              />
              <circle
                v-for="y in [20, 60, 100]"
                :key="y"
                :cx="y === 60 ? 40 : 12"
                :cy="y"
                r="4"
                class="fill-[#292a2e]"
              />
            </g>
          </svg>
          <div
            :key="selected"
            class="relative grid size-20 place-items-center rounded-[23px] border border-white/20 bg-linear-to-br from-[#39393b] via-[#19191d] to-[#291a14] shadow-[inset_0_1px_2px_#ffffff40,0_8px_32px_#0009,0_1px_1px_#ff793c] motion-safe:animate-appear"
          >
            <Icon :name="current.icon || current.scenarioIcon" size="35" class="text-mist" />
          </div>
        </div>
        <div id="platform-info" aria-live="polite" aria-atomic="true" class="flex-1">
          <div :key="selected" class="motion-safe:animate-appear">
            <p class="font-mono text-[11px] tracking-widest text-muted">{{ labels.suggestion }}</p>
            <h3 class="mt-2 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              {{ current.name }}
            </h3>
            <p class="mt-2 text-sm text-[#ffa37b]">{{ current.focus[locale] }}</p>
            <p
              class="mx-auto mt-4 max-w-[48ch] text-sm leading-relaxed text-pretty text-zinc-300 sm:text-base"
            >
              {{ current[locale] }}
            </p>
          </div>
        </div>
        <SiteButton :href="href + '&platform=' + current.id" class="mt-6"
          >{{ labels.cta }} <Icon name="solar:arrow-right-up-bold" aria-hidden="true"
        /></SiteButton>
      </article>
    </div>
  </section>
</template>
