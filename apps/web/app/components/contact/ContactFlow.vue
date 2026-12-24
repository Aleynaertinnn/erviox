<script setup lang="ts">
import SectionHeading from '~/components/ui/SectionHeading.vue'
import { contactFlow } from '~/data/contactFlow'
const { locale } = useI18n()
const copy = computed(() => contactFlow[locale.value])
const icons = ['solar:inbox-in-bold', 'solar:compass-bold', 'solar:calendar-bold', 'solar:document-text-bold']
const track = ref<HTMLElement>()
const stage = ref<HTMLElement>()
const active = ref(0)
const stacked = ref(false)
let dispose: (() => void) | undefined

function distance() {
  return (track.value?.offsetHeight ?? 0) - (stage.value?.offsetHeight ?? 0)
}
function start() {
  return (track.value?.getBoundingClientRect().top ?? 0) - parseFloat(getComputedStyle(stage.value!).top)
}
onMounted(() => {
  const media = window.matchMedia('(prefers-reduced-motion: no-preference) and (min-height: 680px)')
  function sync() {
    if (!stacked.value || !stage.value || !track.value) return
    const progress = Math.min(1, Math.max(0, -start() / Math.max(1, distance())))
    active.value = Math.round(progress * (icons.length - 1))
  }
  function setup() {
    stacked.value = media.matches
    nextTick(sync)
  }
  setup()
  media.addEventListener('change', setup)
  window.addEventListener('scroll', sync, { passive: true })
  window.addEventListener('resize', setup)
  dispose = () => {
    media.removeEventListener('change', setup)
    window.removeEventListener('scroll', sync)
    window.removeEventListener('resize', setup)
  }
})
onBeforeUnmount(() => dispose?.())
</script>
<template>
  <section ref="track" aria-labelledby="flow-heading" class="relative mx-auto max-w-[1200px]">
    <div
      ref="stage"
      class="isolate grid items-center gap-8 px-[5%] py-10 wide:grid-cols-2 wide:gap-12 wide:py-20"
      :class="stacked ? 'sticky top-24 wide:top-[max(96px,calc(50svh-245px))]' : 'relative'"
    >
      <div
        aria-hidden="true"
        class="pointer-events-none absolute inset-0 -z-10 bg-[url('/blog-orbit.png')] bg-cover bg-center opacity-55 [mask-image:radial-gradient(ellipse_at_65%_50%,black,transparent_70%)]"
      ></div>
      <SectionHeading
        id="flow-heading"
        :label="copy.label"
        :title="copy.title"
        :description="copy.description"
        align="left"
      />
      <div class="relative mx-auto w-full max-w-[460px]">
        <div
          aria-hidden="true"
          class="absolute inset-0 -z-10 bg-radial from-brand/15 to-transparent to-65%"
        ></div>
        <ol class="grid gap-3" :class="stacked ? 'pt-16' : ''">
          <li
            v-for="([title, body], i) in copy.steps"
            :key="i"
            class="relative rounded-[22px] border border-white/12 bg-linear-to-br from-[#28282beb] to-[#0f1014f5] p-5 shadow-[inset_0_1px_1px_#ffffff24,0_14px_36px_#0006] backdrop-blur-xl sm:p-6"
            :class="
              stacked
                ? 'col-start-1 row-start-1 motion-safe:transition-[transform,opacity] motion-safe:duration-500 motion-safe:ease-out'
                : ''
            "
            :style="
              stacked
                ? {
                    zIndex: icons.length - i,
                    transform:
                      i < active
                        ? 'translateY(32px) scale(1.04)'
                        : 'translateY(-' + (i - active) * 19 + 'px) scale(' + (1 - (i - active) * 0.06) + ')',
                    opacity: i < active ? 0 : 1 - (i - active) * 0.19,
                    pointerEvents: i === active ? 'auto' : 'none',
                  }
                : undefined
            "
          >
            <span
              aria-hidden="true"
              class="absolute inset-x-[15%] -top-px h-px bg-linear-to-r from-transparent via-[#ff9766] to-transparent"
            ></span>
            <div class="mb-4 flex items-center gap-2 text-xs text-muted">
              <img src="/erviox.svg" width="16" height="16" alt="" />Erviox<span class="ml-auto font-mono"
                >0{{ i + 1 }} / 04</span
              >
            </div>
            <div class="flex items-start gap-4">
              <span
                class="grid size-10 shrink-0 place-items-center rounded-xl bg-linear-to-br from-[#ff804633] to-white/3 text-[#ff9260] shadow-[inset_0_1px_1px_#ffffff30]"
                ><Icon :name="icons[i]!" size="22" aria-hidden="true"
              /></span>
              <div>
                <h3 class="font-display text-lg font-semibold tracking-tight">{{ title }}</h3>
                <p class="mt-1 text-sm leading-relaxed text-zinc-400">{{ body }}</p>
              </div>
            </div>
          </li>
        </ol>
      </div>
    </div>
    <div aria-hidden="true" :class="stacked ? 'h-[85svh]' : 'h-16'"></div>
  </section>
</template>
