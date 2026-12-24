<script setup lang="ts">
const stage = ref<SVGGElement>()
const id = useId()
const panes = [
  { x: -230, opacity: 0.32, period: 9, offset: 0.3 },
  { x: -164, opacity: 0.59, period: 7, offset: 0.64 },
  { x: -111, opacity: 0.94, period: 6, offset: 0.47 },
  { x: 78, opacity: 0.82, period: 7.6, offset: 0.58 },
  { x: 128, opacity: 0.65, period: 6.5, offset: 0.25 },
  { x: 195, opacity: 0.38, period: 9.5, offset: 0.71 },
]

let dispose: (() => void) | undefined
onMounted(async () => {
  const { gsap } = await import('gsap')
  const el = stage.value
  if (!el) return
  const media = gsap.matchMedia()
  dispose = () => media.revert()
  media.add('(prefers-reduced-motion: no-preference)', () => {
    const elements = el.querySelectorAll('[data-beam]')
    const beams = panes.map((pane, i) =>
      gsap
        .fromTo(
          elements[i]!,
          { y: 240 },
          {
            y: -240,
            duration: pane.period,
            ease: 'none',
            repeat: -1,
            paused: true,
          },
        )
        .progress(pane.offset),
    )

    const observer = new IntersectionObserver(([entry]) => {
      beams.forEach((beam) => beam.paused(!entry?.isIntersecting))
    })
    observer.observe(el.ownerSVGElement!)
    return () => observer.disconnect()
  })
})
onBeforeUnmount(() => dispose?.())
</script>
<template>
  <g
    ><defs>
      <linearGradient :id="id + 'glass'">
        <stop stop-color="#dce2ef" stop-opacity=".19" />
        <stop offset=".08" stop-color="#abb5c8" stop-opacity=".09" />
        <stop offset=".55" stop-color="#c5cddf" stop-opacity=".022" />
        <stop offset="1" stop-color="#c5cddf" stop-opacity="0" />
      </linearGradient>
      <linearGradient :id="id + 'beam'" x2="0" y2="1">
        <stop stop-color="#ff5100" stop-opacity="0" />
        <stop offset=".36" stop-color="#ff8143" stop-opacity=".4" />
        <stop offset=".47" stop-color="#ffe3c7" />
        <stop offset=".56" stop-color="#ff651a" stop-opacity=".85" />
        <stop offset="1" stop-color="#ff5100" stop-opacity="0" />
      </linearGradient>
      <radialGradient :id="id + 'frost'">
        <stop stop-color="#ff993d" stop-opacity=".35" />
        <stop offset="1" stop-color="#ff5100" stop-opacity="0" />
      </radialGradient>
      <linearGradient :id="id + 'fade'" gradientUnits="userSpaceOnUse" x1="0" y1="-106" x2="0" y2="106">
        <stop stop-color="white" stop-opacity="0" />
        <stop offset=".09" stop-color="white" stop-opacity=".05" />
        <stop offset=".24" stop-color="white" stop-opacity=".52" />
        <stop offset=".42" stop-color="white" />
        <stop offset=".58" stop-color="white" />
        <stop offset=".76" stop-color="white" stop-opacity=".52" />
        <stop offset=".91" stop-color="white" stop-opacity=".05" />
        <stop offset="1" stop-color="white" stop-opacity="0" />
      </linearGradient>
      <mask :id="id + 'ends'" maskUnits="userSpaceOnUse" x="-480" y="-112" width="960" height="224">
        <rect x="-480" y="-112" width="960" height="224" :fill="'url(#' + id + 'fade)'" />
      </mask>
    </defs>
    <g ref="stage" :mask="'url(#' + id + 'ends)'">
      <g transform="skewX(-36)">
        <g
          v-for="pane in panes"
          :key="pane.x"
          :transform="'translate(' + pane.x + ' 0)'"
          :opacity="pane.opacity"
        >
          <rect y="-114" width="40" height="228" :fill="'url(#' + id + 'glass)'" />
          <path d="M0 -114V114" stroke="#dfe4ed" stroke-opacity=".28" stroke-width=".75" />
          <g data-beam :transform="'translate(0 ' + 480 * (0.5 - pane.offset) + ')'">
            <ellipse
              rx="21"
              ry="92"
              :fill="'url(#' + id + 'frost)'"
              :opacity="pane.opacity > 0.8 ? 1 : 0.4"
            />
            <rect x="-.65" y="-98" width="1.3" height="196" :fill="'url(#' + id + 'beam)'" />
            <rect x="3" y="-82" width=".7" height="140" :fill="'url(#' + id + 'beam)'" opacity=".29" />
          </g>
        </g>
      </g>
    </g>
  </g>
</template>
