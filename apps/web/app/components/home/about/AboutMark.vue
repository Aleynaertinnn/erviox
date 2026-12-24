<script setup lang="ts">
import GlassTrails from '~/components/ui/GlassTrails.vue'
defineProps<{ replay: string }>()
const id = useId()
const stage = ref<HTMLElement>()
const interactive = ref(false)
let dispose: (() => void) | undefined
let replayMark: (() => void) | undefined

onMounted(async () => {
  const [{ gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')])
  const el = stage.value
  if (!el) return
  gsap.registerPlugin(ScrollTrigger)
  const media = gsap.matchMedia()
  dispose = () => media.revert()
  media.add('(prefers-reduced-motion: no-preference)', () => {
    const select = gsap.utils.selector(el)
    const entry = gsap.timeline({ paused: true })
    const offsets = [
      [-88, -28],
      [86, -46],
      [-62, 54],
    ] as const
    select('[data-piece]').forEach((piece, i) => {
      const [x, y] = offsets[i]!
      entry.fromTo(
        piece,
        { x, y, opacity: 0 },
        { x: 0, y: 0, opacity: 1, duration: 1.24, ease: 'expo.out' },
        i * 0.11,
      )
    })
    entry
      .fromTo(select('[data-halo]'), { opacity: 0.12 }, { opacity: 0.96, duration: 0.52 }, 0.25)
      .to(select('[data-halo]'), { opacity: 0.42, duration: 1.1 }, 0.77)
    ScrollTrigger.create({
      trigger: el,
      start: 'top 94%',
      end: 'bottom top',
      onToggle: ({ isActive }) => {
        entry.paused(!isActive)
      },
    })
    replayMark = () => entry.restart()
    interactive.value = true
    return () => {
      interactive.value = false
      replayMark = undefined
    }
  })
})
onBeforeUnmount(() => dispose?.())
</script>
<template>
  <div ref="stage" class="relative mx-auto mb-3 grid w-full max-w-[760px] place-items-center">
    <svg
      aria-hidden="true"
      viewBox="-320 -112 640 224"
      preserveAspectRatio="xMidYMid slice"
      class="pointer-events-none h-[clamp(144px,32vw,252px)] w-full [mask-image:radial-gradient(ellipse_50%_50%_at_center,black_42%,#0009_67%,#0002_86%,transparent_100%)]"
    >
      <defs>
        <radialGradient :id="id + 'halo'">
          <stop stop-color="#ff6316" stop-opacity=".48" />
          <stop offset=".43" stop-color="#ff5100" stop-opacity=".13" />
          <stop offset="1" stop-color="#ff5100" stop-opacity="0" />
        </radialGradient>
        <linearGradient :id="id + 'metal'" x2=".32" y2="1">
          <stop stop-color="#ffcca1" />
          <stop offset=".25" stop-color="#ff7730" />
          <stop offset=".65" stop-color="#ff5100" />
          <stop offset="1" stop-color="#da3900" />
        </linearGradient>
      </defs>
      <ellipse data-halo rx="158" ry="90" :fill="'url(#' + id + 'halo)'" opacity=".42" />
      <GlassTrails />
      <g
        transform="scale(1.65) translate(-32 -31)"
        :fill="'url(#' + id + 'metal)'"
        class="drop-shadow-[0_3px_12px_#ff510032]"
      >
        <path data-piece d="M17 6H36L44 18H8Z" />
        <path data-piece d="M50 6H64L43 34L58 56H42L29 37H4L13 25H36Z" />
        <path data-piece d="M10 44H28L19 56H1Z" />
      </g>
    </svg>
    <button
      v-if="interactive"
      type="button"
      :aria-label="replay"
      :title="replay"
      class="absolute size-24 cursor-pointer rounded-full focus-visible:outline-2 focus-visible:outline-brand focus-visible:outline-offset-4"
      @click="replayMark?.()"
    />
  </div>
</template>
