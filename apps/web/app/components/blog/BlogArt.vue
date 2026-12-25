<script setup lang="ts">
import type { BlogPost } from '~/data/blog'
defineProps<{ post: BlogPost }>()
const { externalImages } = useCookiePreferences()
const failed = ref(false)
const id = useId()
</script>
<template>
  <img
    v-if="externalImages && !failed"
    referrerpolicy="no-referrer"
    :src="post.image"
    loading="lazy"
    alt=""
    width="800"
    height="400"
    class="aspect-[2/1] h-auto object-cover saturate-60"
    @error="failed = true"
  />
  <svg
    v-else
    viewBox="0 0 360 182"
    fill="none"
    aria-hidden="true"
    preserveAspectRatio="xMidYMid slice"
    class="bg-[#0e0f13]"
    :class="{
      'text-[#ff7136]': ['brief', 'handover'].includes(post.art),
      'text-[#ffb47b]': post.art === 'store',
      'text-[#c0afff]': ['flow', 'integration'].includes(post.art),
      'text-[#ff6530]': post.art === 'speed',
      'text-[#9dded6]': post.art === 'language',
    }"
  >
    <defs>
      <linearGradient :id="id + 'foil'" x2=".85" y2="1">
        <stop stop-color="currentColor" />
        <stop offset=".27" stop-color="currentColor" stop-opacity=".14" />
        <stop offset=".55" stop-color="#101115" />
        <stop offset=".85" stop-color="currentColor" stop-opacity=".38" />
        <stop offset="1" stop-color="currentColor" />
      </linearGradient>
      <radialGradient :id="id + 'glow'">
        <stop stop-color="currentColor" stop-opacity=".36" />
        <stop offset="1" stop-color="currentColor" stop-opacity="0" />
      </radialGradient>
      <pattern :id="id + 'dots'" width="12" height="12" patternUnits="userSpaceOnUse">
        <circle cx="6" cy="6" r=".7" fill="white" opacity=".19" />
      </pattern>
    </defs>
    <ellipse cx="180" cy="96" rx="188" ry="124" :fill="'url(#' + id + 'glow)'" />
    <path d="M0 0H360V182H0Z" :fill="'url(#' + id + 'dots)'" />
    <g stroke="currentColor" :fill="'url(#' + id + 'foil)'" stroke-width=".7">
      <g v-if="['brief', 'handover'].includes(post.art)" transform="translate(180 88) rotate(-24) skewX(16)">
        <rect v-for="n in 4" :key="n" x="-72" :y="-6 - n * 16" width="144" height="90" rx="9" />
        <path d="M-58 -49H-10M-58 -37H26M-58 -25H0" stroke="white" stroke-width="4" stroke-linecap="round" />
      </g>
      <g v-else-if="post.art === 'store'">
        <path d="M133 54H227L237 152H123Z" />
        <path d="M160 68V45a20 20 0 0 1 40 0V68" fill="none" stroke-width="4" />
        <path d="M180 85Q180 106 201 106Q180 106 180 127Q180 106 159 106Q180 106 180 85" fill="white" />
      </g>
      <g v-else-if="['flow', 'integration'].includes(post.art)">
        <path
          v-for="n in 17"
          :key="n"
          :d="'M-10 ' + (42 + n * 5) + 'C125 180 228 -45 370 ' + (64 + n * 5)"
          fill="none"
          stroke-width="1.4"
        />
        <circle v-for="n in 3" :key="n" :cx="n * 84 + 12" :cy="154 - n * 33" r="17" />
        <circle cx="180" cy="88" r="6" fill="white" />
      </g>
      <g v-else-if="post.art === 'speed'" transform="translate(180 95) rotate(-24)">
        <ellipse
          v-for="n in 25"
          :key="n"
          :cx="n * 5 - 65"
          rx="33"
          ry="65"
          :fill="n === 25 ? 'url(#' + id + 'foil)' : 'none'"
          :opacity="0.2 + n * 0.032"
        />
        <path d="M-220 0H60" stroke="white" />
        <circle cx="60" r="4" fill="white" />
      </g>
      <g v-else transform="translate(180 91) rotate(26)">
        <circle r="72" />
        <ellipse v-for="n in 5" :key="n" :rx="n * 13" ry="72" fill="none" />
        <ellipse v-for="n in 4" :key="n" rx="72" :ry="n * 14" fill="none" />
        <ellipse rx="122" ry="29" fill="none" stroke="white" transform="rotate(-45)" />
      </g>
    </g>
  </svg>
</template>
