<script setup lang="ts">
defineProps<{ phase?: number }>()
const { locale } = useI18n()
const tr = computed(() => locale.value === 'tr')
const id = useId()
</script>
<template>
  <div
    class="@container relative isolate h-full min-h-28 overflow-hidden rounded-lg p-3 text-[#31281f] bg-[#eee7dc] motion-safe:transition-colors duration-700"
    :class="{ grayscale: phase === 0 }"
  >
    <div class="flex items-center justify-between text-[10px]">
      <strong class="tracking-[.18em] font-serif">AUREN</strong>
      <span class="hidden @xs:inline">{{ tr ? 'Koleksiyon · Hakkımızda' : 'Collection · About' }}</span>
      <span>{{ tr ? 'Sepet' : 'Bag' }} ({{ phase === 5 ? 1 : 0 }})</span>
    </div>
    <div v-if="phase === 0" class="mt-4 grid h-2/3 grid-cols-2 gap-3">
      <div class="space-y-2 pt-2"><div v-for="i in 3" :key="i" class="h-2 bg-black/20 last:w-1/2" /></div>
      <div class="border border-dashed border-black/40" />
    </div>
    <template v-else>
      <div class="absolute left-3 top-[32%] w-[48%]">
        <strong
          class="block font-[Georgia] text-[clamp(13px,6cqw,34px)] leading-none font-normal tracking-tight"
          >{{ tr ? 'Işığa yeni' : 'Light,' }}<br />{{ tr ? 'bir bakış.' : 'reimagined.' }}</strong
        >
        <span class="mt-3 block text-[clamp(9px,2cqw,12px)] leading-tight">{{
          phase === 5
            ? tr
              ? 'Sepete eklendi ✓'
              : 'Added to bag ✓'
            : phase === 4
              ? tr
                ? 'Sepete ekle +'
                : 'Add to bag +'
              : tr
                ? 'Koleksiyonu keşfet ↗'
                : 'Explore collection ↗'
        }}</span>
      </div>
      <div v-if="phase === 1" class="absolute right-[10%] top-1/2 flex -space-x-1">
        <i
          v-for="color in ['bg-[#43362d]', 'bg-[#ae9272]', 'bg-[#fcfaf4]']"
          :key="color"
          class="size-[10cqw] rounded-full border border-white"
          :class="color"
        />
      </div>
      <svg
        v-else
        viewBox="0 0 180 160"
        class="absolute right-[2%] top-[17%] h-[65%] w-[45%] motion-safe:animate-reveal"
        aria-hidden="true"
      >
        <defs>
          <linearGradient :id="id">
            <stop stop-color="#544333" />
            <stop offset=".22" stop-color="#ad9477" />
            <stop offset=".4" stop-color="#fcf4df" />
            <stop offset=".55" stop-color="#d3bda1" />
            <stop offset=".9" stop-color="#665240" />
            <stop offset="1" stop-color="#ae9983" />
          </linearGradient>
          <radialGradient :id="id + 'light'">
            <stop stop-color="#fff5c4" />
            <stop offset="1" stop-color="#ffcd6b" stop-opacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="90" cy="96" rx="90" ry="59" :fill="'url(#' + id + 'light)'" />
        <ellipse cx="90" cy="146" rx="54" ry="5" fill="#382613" opacity=".17" class="blur-[3px]" />
        <g :fill="'url(#' + id + ')'">
          <path d="M80 64h20l5 69q0 4 21 7v5H54v-5q21-3 21-7Z" />
          <path d="M18 77a72 69 0 0 1 144 0Z" />
        </g>
        <ellipse cx="90" cy="77" rx="72" ry="4" fill="#fff7ce" />
      </svg>
      <span v-if="phase !== 1" class="absolute bottom-[4%] right-[4%] text-[9px] @xs:text-[11px]"
        >Eclipse · €240</span
      >
    </template>
  </div>
</template>
