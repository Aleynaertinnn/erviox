<script setup lang="ts">
import { marketingCopy } from '~/data/marketing'
import SectionHeading from '~/components/ui/SectionHeading.vue'
const { locale } = useI18n()
const t = computed(() => marketingCopy[locale.value])
const days = ref(30)
const source = ref(0)
const cursor = ref(0)
watch([days, source], () => (cursor.value = days.value - 1), { immediate: true })
const series = computed(() =>
  Array.from({ length: days.value }, (_, i) => {
    const day = 90 - days.value + i
    const traffic = [
      220 + day * 3 + Math.sin(day * 1.3) * 95,
      170 + day * 2 + Math.cos(day * 0.7) * 127,
      120 + day + Math.sin(day * 0.4) * 85,
    ].map(Math.round)
    const channels = traffic.map((visits, index) => {
      const sales = Math.round(visits * (0.025 + 0.009 * Math.cos(day * 0.5 + index)))
      return {
        visits,
        sales,
        revenue: sales * 470,
        paidRevenue: index === 1 ? sales * 470 : 0,
        cost: index === 1 ? visits * 3 : 0,
      }
    })
    return source.value ? channels[source.value - 1]! : channels.reduce(combine)
  }),
)
function combine(a: Stats, b: Stats) {
  return {
    visits: a.visits + b.visits,
    sales: a.sales + b.sales,
    revenue: a.revenue + b.revenue,
    paidRevenue: a.paidRevenue + b.paidRevenue,
    cost: a.cost + b.cost,
  }
}
type Stats = { visits: number; sales: number; revenue: number; paidRevenue: number; cost: number }
const totals = computed(() => series.value.reduce(combine))
const metrics = computed(() => {
  const x = totals.value
  const language = locale.value === 'tr' ? 'tr-TR' : 'en-GB'
  const fmt = new Intl.NumberFormat(language)
  const percent = new Intl.NumberFormat(language, { style: 'percent', maximumFractionDigits: 2 })
  return [
    fmt.format(x.visits),
    percent.format(x.sales / x.visits),
    '₺' + fmt.format(x.revenue),
    x.cost ? fmt.format(x.paidRevenue / x.cost) + '×' : '—',
  ]
})
const points = computed(() => {
  const max = Math.max(...series.value.map((d) => d.visits))
  return series.value.map((d, i) => ({ x: (1000 * i) / (days.value - 1), y: 200 - (185 * d.visits) / max }))
})
const line = computed(() => points.value.map((p) => p.x + ',' + p.y).join(' '))
function inspect(event: PointerEvent) {
  const rect = (event.currentTarget as HTMLElement).getBoundingClientRect()
  cursor.value = Math.max(
    0,
    Math.min(days.value - 1, Math.round(((event.clientX - rect.left) / rect.width) * (days.value - 1))),
  )
}
</script>
<template>
  <section aria-labelledby="analytics">
    <SectionHeading id="analytics" :title="t.analytics" />
    <div
      class="mt-10 rounded-[26px] border border-white/10 bg-linear-to-br from-[#191a1e] to-[#0c0d10] p-5 shadow-[inset_0_1px_1px_#fff2] sm:p-10"
    >
      <div class="flex flex-wrap items-center justify-between gap-4">
        <h3 class="flex items-center gap-2 font-display font-semibold">
          <img src="/erviox.svg" alt="" width="22" />Erviox Analytics
        </h3>
        <span class="rounded-full border border-white/10 px-3 py-1 font-mono text-xs text-muted">{{
          t.demo
        }}</span>
      </div>
      <div class="my-6 flex flex-wrap justify-between gap-3 text-sm">
        <div class="flex flex-wrap">
          <button
            v-for="(channel, i) in t.sources"
            :key="i"
            type="button"
            :aria-pressed="source === i"
            class="cursor-pointer rounded-lg px-3 py-2 text-muted aria-pressed:bg-white/10 aria-pressed:text-white"
            @click="source = i"
          >
            {{ channel }}
          </button>
        </div>
        <div>
          <button
            v-for="n in [7, 30, 90]"
            :key="n"
            type="button"
            class="cursor-pointer px-3 py-2 text-muted aria-pressed:text-[#ff935e]"
            :aria-pressed="days === n"
            @click="days = n"
          >
            {{ n }} {{ t.days }}
          </button>
        </div>
      </div>
      <dl class="grid grid-cols-2 gap-5 border-y border-white/10 py-6 sm:grid-cols-4">
        <div v-for="(label, i) in t.metrics" :key="i">
          <dt class="text-sm text-muted">{{ label }}</dt>
          <dd class="mt-1 font-display text-xl font-semibold tracking-tight tabular-nums lg:text-3xl">
            {{ metrics[i] }}
          </dd>
        </div>
      </dl>
      <div class="mt-6 flex flex-wrap justify-between gap-2 text-sm">
        <span>{{ t.chart }}</span
        ><output class="font-mono text-xs text-[#ff9868]"
          >{{ t.day }} {{ cursor + 1 }} · {{ series[cursor]?.visits }} {{ t.visits }}</output
        >
      </div>
      <div
        class="relative mt-4 h-48 focus-within:outline-brand focus-within:outline-2 bg-[linear-gradient(#ffffff0e_1px,transparent_1px)] bg-size-[100%_25%]"
        @pointermove="inspect"
        @pointerdown="inspect"
      >
        <svg viewBox="0 0 1000 200" preserveAspectRatio="none" class="size-full" aria-hidden="true">
          <defs>
            <linearGradient id="traffic" x2="0" y2="1">
              <stop stop-color="#ff5100" stop-opacity=".35" />
              <stop offset="1" stop-color="#ff5100" stop-opacity="0" />
            </linearGradient>
          </defs>
          <polygon :points="'0,200 ' + line + ' 1000,200'" fill="url(#traffic)" />
          <polyline
            :key="days + '-' + source"
            :points="line"
            pathLength="1"
            stroke-dasharray="1"
            fill="none"
            stroke="#ff7836"
            stroke-width="2"
            vector-effect="non-scaling-stroke"
            class="motion-safe:animate-trace motion-safe:[animation-timeline:view()] motion-safe:[animation-range:entry_0%_cover_30%]"
          />
        </svg>
        <span
          class="pointer-events-none absolute inset-y-0 w-px bg-white/40"
          :style="{ left: points[cursor]!.x / 10 + '%' }"
          ><i
            class="absolute size-2 -translate-1/2 rounded-full bg-white shadow-[0_0_14px_#ff5100]"
            :style="{ top: points[cursor]!.y / 2 + '%' }"
        /></span>
        <input
          v-model.number="cursor"
          type="range"
          min="0"
          :max="days - 1"
          :aria-label="t.chart"
          :aria-valuetext="t.day + ' ' + (cursor + 1) + ' · ' + series[cursor]?.visits"
          class="absolute inset-0 size-full cursor-crosshair opacity-0"
        />
      </div>
    </div>
  </section>
</template>
