<script setup lang="ts">
const props = defineProps<{ progress?: number }>()
const filled = computed(() => 100 * Math.min(1, Math.max(0, props.progress ?? 0)))
</script>

<template>
  <svg
    class="absolute inset-0 size-full overflow-visible pointer-events-none fill-none stroke-brand stroke-[1.5] [&_rect]:[rx:var(--light-radius,20px)]"
    aria-hidden="true"
  >
    <g v-if="progress !== undefined">
      <rect width="100%" height="100%" pathLength="100" :stroke-dasharray="filled + ' 100'" />
      <rect
        v-for="i in 16"
        :key="i"
        width="100%"
        height="100%"
        pathLength="100"
        stroke="white"
        :stroke-opacity="i * 0.022"
        :stroke-dasharray="`0 ${Math.max(0, filled - (9 - i * 0.45))} ${Math.min(filled, 9 - i * 0.45)} 100`"
      />
    </g>
    <g v-else class="motion-safe:animate-sweep motion-reduce:[stroke-dashoffset:-30]">
      <!-- Each dash ends at the same point on the normalized perimeter. -->
      <rect
        v-for="i in 32"
        :key="'tail' + i"
        width="100%"
        height="100%"
        pathLength="100"
        :stroke-dasharray="`0 ${80 + i * 0.55} ${20 - i * 0.55} 0`"
        :stroke-opacity="i * 0.004"
      />
      <!-- Overlapping translucent highlights blend into the orange base. -->
      <rect
        v-for="i in 40"
        :key="'glow' + i"
        width="100%"
        height="100%"
        pathLength="100"
        stroke="white"
        :stroke-opacity="0.19 * (i / 40) ** 1.8"
        :stroke-dasharray="`0 ${92 + i * 0.19} ${8 - i * 0.19} 0`"
      />
    </g>
  </svg>
</template>
