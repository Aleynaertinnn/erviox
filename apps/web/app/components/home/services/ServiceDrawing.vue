<script setup lang="ts">
const props = defineProps<{ index: number }>()
const drawing = ref<HTMLElement>()
let cleanup: (() => void) | undefined

onMounted(async () => {
  const [{ gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')])
  const el = drawing.value
  if (!el) return
  gsap.registerPlugin(ScrollTrigger)
  const media = gsap.matchMedia()
  cleanup = () => media.revert()
  media.add('(prefers-reduced-motion: no-preference)', () => {
    const select = gsap.utils.selector(el)
    const timeline = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: el, start: 'top 95%', end: 'bottom 12%', scrub: 0.55 },
    })
    timeline.fromTo(select('svg'), { y: 14 }, { y: -12, duration: 1 }, 0)
    switch (props.index) {
      case 0:
        timeline
          .fromTo(select('.layer3'), { y: 86 }, { y: -18, duration: 0.68 }, 0)
          .fromTo(select('.layer2'), { y: 44 }, { y: 0, duration: 0.6 }, 0)
          .from(select('.legend'), { opacity: 0, duration: 0.24 }, 0.23)
          .from(select('.trend'), { strokeDashoffset: 1, duration: 0.42 }, 0.24)
          .to(select('.layer3'), { y: 18, duration: 0.32 }, 0.68)
        break
      case 1:
        timeline
          .from(select('.layout-block'), { opacity: 0, y: 15, duration: 0.22, stagger: 0.07 }, 0.05)
          .from(select('.phone'), { opacity: 0, x: -58, y: 26, duration: 0.4 }, 0.32)
        break
      case 4:
        timeline
          .from(
            select('.bar'),
            { scaleY: 0.06, transformOrigin: '50% 100%', stagger: 0.055, duration: 0.35 },
            0.02,
          )
          .to(
            select('.bar'),
            { scaleY: (i: number) => (i % 2 ? 0.74 : 1.12), stagger: 0.025, duration: 0.18 },
            0.67,
          )
        timeline.from(select('.growth'), { strokeDashoffset: 1, duration: 0.62 }, 0.23)
        break
      case 2:
        timeline
          .from(select('.receipt'), { x: -28, opacity: 0, duration: 0.35 }, 0.21)
          .fromTo(select('.lid'), { y: 17 }, { y: -62, duration: 0.54, ease: 'sine.inOut' }, 0)
          .fromTo(select('.package-light'), { opacity: 0 }, { opacity: 1, duration: 0.4 }, 0.08)
          .to(select('.lid'), { y: 17, duration: 0.46, ease: 'sine.inOut' }, 0.54)
          .to(select('.package-light'), { opacity: 0, duration: 0.36 }, 0.64)
        break
      case 3:
        timeline
          .to(select('.flow'), { strokeDashoffset: -108, duration: 1 }, 0)
          .to(select('.signal'), { attr: { 'stroke-dashoffset': -100 }, duration: 1 }, 0)
          .to(select('.node'), { y: -16, duration: 0.12, repeat: 1, yoyo: true, stagger: 0.24 }, 0)
    }
  })
})
onUnmounted(() => cleanup?.())
</script>
<template>
  <figure
    ref="drawing"
    class="relative grid place-items-center min-w-0 py-8 before:absolute before:inset-0 before:pointer-events-none before:[background:radial-gradient(circle,#c2b9ac42_.8px,transparent_1.05px)_center/12px_12px] wide:before:bg-size-[15px_15px] before:[mask-image:radial-gradient(ellipse_at_center,black_28%,#0009_68%,transparent_94%)]"
    aria-hidden="true"
  >
    <span class="absolute left-4 top-3.5 text-[11px] font-mono tracking-[.06em] text-[#a29d9b]"
      >FIG_0{{ index + 1 }}</span
    >
    <svg
      class="relative w-[90%] max-w-[585px] overflow-visible"
      viewBox="0 0 620 400"
      fill="none"
      stroke="#45454b"
      stroke-linejoin="round"
      stroke-linecap="round"
    >
      <defs>
        <linearGradient :id="'surface' + index" x2="1" y2=".8">
          <stop stop-color="#ff5100" stop-opacity=".42" />
          <stop offset="1" stop-color="#421400" stop-opacity=".86" />
        </linearGradient>
      </defs>
      <g v-if="index === 0">
        <g v-for="n in 3" :key="n" :class="'layer' + n">
          <g :transform="'translate(260 ' + (200 - n * 53) + ') matrix(.91 .51 -.91 .51 0 0)'">
            <rect
              width="336"
              height="218"
              rx="9"
              :fill="n === 2 ? 'url(#surface0)' : '#101013'"
              :fill-opacity="n === 2 ? 1 : 0.63"
              :stroke="n === 2 ? '#ff5100' : '#46464a'"
            />
            <g v-if="n === 2" stroke="#ff793e">
              <rect x="13" y="15" width="310" height="29" rx="6" fill="#ff5100" />
              <rect v-for="i in 5" :key="i" x="16" :y="35 + i * 27" width="12" height="12" rx="3" />
              <path d="M42 68h87M42 95h68M42 122h106M42 149h74M42 176h56M175 52V200" />
              <path
                class="trend"
                pathLength="1"
                stroke-dasharray="1"
                d="M194 169l29-37 19 9 32-42 17 9 22-28"
                stroke-width="3"
              />
            </g>
            <g v-if="n === 3">
              <circle v-for="i in 3" :key="i" :cx="i * 11 + 7" cy="12" r="2.5" />
              <path d="M0 24H336M0 196H336" />
            </g>
          </g>
        </g>
        <g stroke-dasharray="3 5"><path d="M62 154v106M565 213v105M367 324v60" /></g>
        <path d="M180 141V85H102M376 134V47H447M297 268v83h-70" />
        <g class="legend text-[11px] font-mono tracking-[.06em] fill-[#a29d9b] stroke-none">
          <text x="102" y="76">INTERFACE</text>
          <text x="397" y="38">API</text>
          <text x="226" y="369">DATA</text>
        </g>
      </g>
      <g v-else-if="index === 1">
        <g transform="matrix(1 .39 0 1 95 23)">
          <rect width="368" height="216" rx="12" fill="#101114" />
          <path d="M0 29h368" />
          <circle v-for="i in 3" :key="i" :cx="i * 11 + 6" cy="15" r="2.5" fill="#ff7131" />
          <rect
            class="layout-block"
            x="16"
            y="45"
            width="336"
            height="94"
            rx="6"
            fill="url(#surface1)"
            stroke="#ff7131"
          />
          <path class="layout-block" d="M33 66h117M33 80h78M33 112h42" stroke="#ff9452" stroke-width="6" />
          <path class="layout-block" d="M219 120l48-60 30 45 23-30 22 45Z" fill="#ff5100" stroke="none" />
          <rect
            v-for="i in 3"
            :key="i"
            class="layout-block"
            :x="16 + (i - 1) * 115"
            y="153"
            width="106"
            height="46"
            rx="5"
            fill="#1c1d21"
          />
        </g>
        <g class="phone">
          <g transform="matrix(1 -.36 0 1 399 208)">
            <rect width="95" height="166" rx="13" fill="#111214" stroke="#777" />
            <rect x="9" y="23" width="77" height="66" rx="5" fill="url(#surface1)" stroke="#ff5100" />
            <path d="M38 11h19M17 104h60m-60 10h42m-25 40h27" stroke="#aaa" />
            <rect x="17" y="129" width="61" height="9" rx="3" fill="#ff5100" stroke="none" />
          </g>
        </g>
      </g>
      <g v-else-if="index === 4" transform="translate(84 8)">
        <path d="M222 209v77l-68 34 85 44 82-41-67-35v-79" fill="#101012" />
        <path d="M60 30l21-11 307 151v183l-21 11L60 213Z" fill="#131316" />
        <g transform="matrix(1 .49 0 1 60 30)">
          <rect width="307" height="184" rx="9" fill="#0a0a0c" />
          <rect x="12" y="12" width="283" height="153" rx="4" fill="url(#surface4)" stroke="#ff5100" />
          <path d="M74 12v153M12 40h283M24 57h35m-35 18h23m-23 18h30" stroke="#ff884f" />
          <path d="M92 140h180M92 63v77" stroke="#ff5100" />
          <rect
            class="bar"
            v-for="(h, i) in [27, 39, 23, 53, 41, 65, 79]"
            :key="i"
            :x="104 + i * 24"
            :y="139 - h"
            width="13"
            :height="h"
            fill="#ff5100"
            stroke="none"
          />
          <path
            class="growth"
            d="M101 100L134 85 160 95 183 68 211 76 260 45M249 45H260V56"
            stroke="#ffe1c5"
            stroke-width="2"
            pathLength="1"
            stroke-dasharray="1"
          />
        </g>
        <path d="M367 181l21-11M374 342v-48m6 44v-48" />
      </g>
      <g v-else-if="index === 2">
        <path d="M136 156l174 84 174-84v118l-174 88-174-88Z" fill="#151518" />
        <path d="M310 240v122M136 156l174-84 174 84M155 251l54 27v23l-54-27Z" />
        <path
          class="package-light"
          d="M137 156l173-84 173 84-173 84Z"
          fill="url(#surface2)"
          stroke="#ff742b"
          opacity="0"
        />
        <g class="lid">
          <path d="M136 122l174-86 174 86-174 87Z" fill="url(#surface2)" stroke="#ff7736" />
          <path d="M136 122l174 87 174-87v22l-174 87-174-87Z" fill="#371404" stroke="#ff5100" />
          <path d="M211 85l172 87v22l28-14v-22L239 71Z" fill="#ff5100" stroke="#ff8542" />
        </g>
        <path d="M383 210v41l28-14v-41" stroke="#ff5100" />
        <g class="receipt">
          <g transform="matrix(1 -.43 0 1 433 187)">
            <rect width="106" height="136" rx="8" fill="#131315" stroke="#ff833b" />
            <path
              d="M15 18h15l10 38h38l10-28H33M16 82h74M16 94h48M16 115h74"
              stroke="#ff843d"
              stroke-width="2"
            />
            <circle cx="44" cy="66" r="3" fill="#ff5100" />
            <circle cx="75" cy="66" r="3" fill="#ff5100" />
          </g>
        </g>
      </g>
      <g v-else>
        <path d="M95 210l208-110 217 110-217 110Z" stroke="#ff5100" stroke-dasharray="5 7" class="flow" />
        <path
          class="signal"
          d="M95 210l208-110 217 110-217 110Z"
          pathLength="100"
          stroke="#ffb46d"
          stroke-width="3"
          stroke-dasharray="5 95"
        />
        <g
          v-for="(xy, i) in ['112 203', '305 104', '500 203', '305 302']"
          :key="xy"
          :transform="'translate(' + xy + ')'"
        >
          <path d="M-80 0V18L0 60 80 18V0" fill="#141416" />
          <path
            d="M-80 0L0-42 80 0 0 42Z"
            :fill="i % 2 ? 'url(#surface3)' : '#1a1a1f'"
            :stroke="i % 2 ? '#ff5100' : '#54545c'"
          />
          <g class="node">
            <ellipse rx="34" ry="19" stroke="#ff7634" fill="#1c100a" />
            <text
              y="5"
              text-anchor="middle"
              font-family="var(--font-mono)"
              font-size="14"
              fill="#ffad71"
              stroke="none"
            >
              {{ ['UI', 'API', 'DB', '&lt;/&gt;'][i] }}
            </text>
          </g>
        </g>
      </g>
    </svg>
  </figure>
</template>
