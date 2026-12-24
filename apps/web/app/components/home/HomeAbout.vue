<script setup lang="ts">
import SectionHeading from '~/components/ui/SectionHeading.vue'
import AboutMark from './about/AboutMark.vue'
import { about } from '~/data/about'

const { locale } = useI18n()
const copy = computed(() => about[locale.value])
const icons = ['solar:pen-tool-bold', 'solar:layers-bold', 'solar:route-bold']
const manifesto = ref<HTMLElement>()
let dispose: (() => void) | undefined

onMounted(async () => {
  const [{ gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')])
  const el = manifesto.value
  if (!el) return
  gsap.registerPlugin(ScrollTrigger)
  const media = gsap.matchMedia()
  dispose = () => media.revert()
  media.add('(prefers-reduced-motion: no-preference)', () => {
    gsap.from(el.querySelectorAll('span'), {
      color: '#82838c',
      ease: 'none',
      stagger: 0.08,
      duration: 0.55,
      scrollTrigger: { trigger: el, start: 'top 88%', end: 'bottom 55%', scrub: 0.4 },
    })
  })
})
onBeforeUnmount(() => dispose?.())
</script>
<template>
  <section
    id="about"
    aria-labelledby="about-heading"
    class="relative isolate mx-auto max-w-[1080px] pt-12 pb-20 text-center wide:pt-20 wide:pb-28"
  >
    <AboutMark :replay="copy.replay" />
    <SectionHeading id="about-heading" :label="copy.label" :title="copy.title">
      <div ref="manifesto" class="space-y-4 text-mist">
        <p v-for="line in copy.paragraphs" :key="line">
          <span v-for="(word, i) in line.split(' ')" :key="i">{{ (i ? ' ' : '') + word }}</span>
        </p>
      </div>
    </SectionHeading>
    <ul
      class="mt-12 grid divide-y divide-white/10 rounded-[22px] border border-white/8 bg-linear-to-br from-white/[.045] to-white/[.012] px-6 text-left shadow-[inset_0_1px_1px_#ffffff12] backdrop-blur-xl wide:mt-16 wide:grid-cols-3 wide:divide-x wide:divide-y-0 wide:px-0 wide:py-8"
    >
      <li v-for="(value, i) in copy.values" :key="value.title" class="py-6 wide:px-8 wide:py-0">
        <h3 class="flex items-center gap-2.5 font-display text-lg font-semibold tracking-tight">
          <Icon :name="icons[i]!" size="19" class="text-[#ff8047]" aria-hidden="true" />{{ value.title }}
        </h3>
        <p class="mt-2.5 text-sm leading-relaxed text-muted">{{ value.text }}</p>
      </li>
    </ul>
  </section>
</template>
