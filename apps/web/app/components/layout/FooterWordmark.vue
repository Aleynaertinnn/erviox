<script setup lang="ts">
const id = useId()
const reflections = ref<SVGSVGElement>()
// Positions in the original 1920 × 960 blog-orbit.png, along its diagonal ridges.
const ridges = [
  [-558, -145],
  [-412, 25],
  [-260, 48],
  [274, 406],
  [438, 578],
  [603, 665],
]
let dispose: (() => void) | undefined
onMounted(async () => {
  const { gsap } = await import('gsap')
  const svg = reflections.value
  if (!svg) return
  const media = gsap.matchMedia()
  dispose = () => media.revert()
  media.add('(prefers-reduced-motion: no-preference)', () => {
    const lights = Array.from(svg.querySelectorAll('[data-light]'), (light, i) =>
      gsap
        .timeline({ repeat: -1, paused: true, repeatDelay: 1 + i * 0.35 })
        .fromTo(light, { y: 65, opacity: 0 }, { y: 0, opacity: 0.54, duration: 2.3, ease: 'sine.inOut' })
        .to(light, { y: -65, opacity: 0, duration: 2.8, ease: 'sine.inOut' })
        .progress([0.46, 0.04, 0.77, 0.19, 0.88, 0.38][i]!),
    )
    const observer = new IntersectionObserver(([entry]) => {
      lights.forEach((light) => light.paused(!entry?.isIntersecting))
    })
    observer.observe(svg)
    return () => observer.disconnect()
  })
})
onBeforeUnmount(() => dispose?.())
</script>
<template>
  <div aria-hidden="true" class="relative select-none text-center">
    <div
      class="absolute inset-x-0 bottom-0 -z-10 h-[165%] bg-[url('/blog-orbit.png')] bg-cover bg-center opacity-30 [mask-image:linear-gradient(transparent_40%,black_90%)]"
    />
    <svg
      ref="reflections"
      viewBox="-960 -480 1920 960"
      preserveAspectRatio="xMidYMid slice"
      class="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[165%] w-full [mask-image:linear-gradient(transparent_66%,black_79%,black_86%,transparent)]"
    >
      <defs>
        <linearGradient :id="id + 'ray'" x2="0" y2="1">
          <stop stop-color="#ff5100" stop-opacity="0" />
          <stop offset=".3" stop-color="#ff5100" />
          <stop offset=".5" stop-color="#ffab76" />
          <stop offset=".7" stop-color="#ff5100" />
          <stop offset="1" stop-color="#ff5100" stop-opacity="0" />
        </linearGradient>
        <radialGradient :id="id + 'glow'">
          <stop stop-color="#ff5100" stop-opacity=".36" />
          <stop offset="1" stop-color="#ff5100" stop-opacity="0" />
        </radialGradient>
      </defs>
      <g transform="matrix(.8103 -.5862 .5862 .8103 0 0)">
        <g v-for="[x, y] in ridges" :key="x" :transform="'translate(' + x + ' ' + y + ')'">
          <g data-light opacity=".22">
            <ellipse rx="22" ry="110" :fill="'url(#' + id + 'glow)'" />
            <rect x="-1.2" y="-120" width="2.4" height="240" :fill="'url(#' + id + 'ray)'" />
          </g>
        </g>
      </g>
    </svg>
    <div
      class="bg-[linear-gradient(165deg,#ffffff3d_0%,#ffffff0c_34%,#ffffff28_57%,#ffffff08_86%)] bg-clip-text pr-[.075em] font-display text-[min(31vw,386px)] leading-[.86] font-semibold tracking-[-.06em] text-transparent [mask-image:linear-gradient(black_40%,transparent_104%)]"
    >
      erviox
    </div>
  </div>
</template>
