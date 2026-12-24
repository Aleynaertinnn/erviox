<script setup lang="ts">
defineProps<{ compact?: boolean; title: string; description: string }>()

const glow = ref<HTMLElement>()
function illuminate(event: PointerEvent) {
  if (event.pointerType !== 'mouse' || !glow.value) return
  const bounds = (event.currentTarget as HTMLElement).getBoundingClientRect()
  glow.value.style.transform = `translate3d(${event.clientX - bounds.left}px,${event.clientY - bounds.top}px,0)`
}
</script>
<template>
  <section class="group relative isolate" @pointermove="illuminate">
    <div
      aria-hidden="true"
      class="pointer-events-none absolute inset-x-0 -top-24 h-[850px] -z-10 overflow-hidden mask-b-from-60% mask-b-to-100%"
    >
      <div class="absolute inset-0 bg-[url('/blog-orbit.png')] bg-cover bg-center opacity-60"></div>
      <div
        ref="glow"
        class="absolute top-24 left-0 -m-48 size-96 bg-radial from-brand/10 to-transparent to-70% opacity-0 transition-[opacity,transform] duration-700 ease-out motion-safe:group-hover:opacity-100 motion-reduce:hidden"
      ></div>
    </div>
    <div class="mx-auto flex w-[92%] flex-col items-center pt-5 pb-24 text-center">
      <div
        aria-hidden="true"
        class="pointer-events-none mask-b-from-65% mask-b-to-100% motion-safe:transition-[width] motion-safe:duration-500"
        :class="compact ? 'w-24' : 'w-[clamp(145px,22svh,224px)]'"
      >
        <slot name="visual" />
      </div>
      <h1
        class="relative bg-linear-to-b from-white via-mist to-zinc-400 bg-clip-text pb-2 font-display leading-[1.02] font-semibold tracking-[-.055em] text-balance text-transparent forced-colors:text-white motion-safe:transition-[font-size] motion-safe:duration-500"
        :class="
          compact
            ? '-mt-3 text-[clamp(28px,4vw,50px)]'
            : '-mt-[min(4svh,36px)] max-w-[8em] text-[clamp(39px,min(8vw,10svh),100px)]'
        "
      >
        {{ title }}
      </h1>
      <p v-if="!compact" class="mt-2 text-base text-muted sm:text-lg">{{ description }}</p>
      <slot />
    </div>
  </section>
</template>
