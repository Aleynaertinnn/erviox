<script setup lang="ts">
useHead({
  htmlAttrs: { class: 'overflow-x-clip scroll-pt-[110px] motion-safe:scroll-smooth' },
  bodyAttrs: {
    class:
      'bg-space text-[#f5f5f7] font-sans [--nav-height:60px] [--nav-top:10px] wide:[--nav-height:76px] wide:[--nav-top:16px]',
  },
})
</script>
<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
