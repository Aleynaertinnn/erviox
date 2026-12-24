<script setup lang="ts">
const unavailable = ref(false)
const host = ref<HTMLDivElement>()
let dispose: (() => void) | undefined
onMounted(async () => {
  try {
    const { mountLight } = await import('~/utils/heroLight')
    if (host.value) dispose = mountLight(host.value)
  } catch {
    unavailable.value = true
  }
})
onUnmounted(() => dispose?.())
</script>
<template>
  <div
    ref="host"
    class="absolute top-[calc(-1*var(--nav-space))] bottom-0 left-1/2 -z-10 w-screen -translate-x-1/2 overflow-hidden [mask-image:linear-gradient(transparent,#000_18%_84%,transparent)] wide:[mask-image:linear-gradient(90deg,transparent,#000_12%_88%,transparent)] [&_canvas]:block [&_canvas]:size-full motion-safe:[&_canvas]:animate-reveal"
    :class="{ 'bg-[radial-gradient(ellipse_at_50%_80%,#aaaaae26,transparent_60%)]': unavailable }"
    aria-hidden="true"
  />
</template>
