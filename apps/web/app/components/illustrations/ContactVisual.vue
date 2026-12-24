<template>
  <div class="relative mx-auto w-full max-w-[420px]" aria-hidden="true">
    <img src="/contact-glass.webp" width="1402" height="1122" alt="" class="block h-auto w-full" />
    <span
      v-for="([x, y], index) in [
        [50.3, 55.5],
        [63.5, 55.9],
        [76, 56.2],
      ]"
      :key="x"
      class="absolute aspect-square w-[14%] -translate-1/2 rounded-full bg-radial from-white/60 via-orange-100/25 to-transparent to-70% motion-safe:animate-[pulse_2.6s_ease-in-out_infinite] motion-reduce:hidden"
      :style="{ left: x + '%', top: y + '%', animationDelay: index * 0.48 + 's' }"
    />
  </div>
</template>
