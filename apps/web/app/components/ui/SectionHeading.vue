<script setup lang="ts">
const styles = {
  hero: {
    title:
      'mx-auto max-w-[10em] pb-2 text-[clamp(39px,min(8vw,10svh),100px)] leading-[1.02] tracking-[-.055em] [overflow-wrap:anywhere]',
    description: 'mt-3 max-w-[56ch] text-base leading-relaxed text-zinc-300 sm:text-lg',
  },
  section: {
    title: 'text-[clamp(34px,4.4vw,52px)] leading-[1.08] tracking-[-.045em]',
    description: 'mt-5 max-w-[60ch] text-base leading-[1.6] text-muted wide:text-lg',
  },
  card: {
    title: 'text-[clamp(24px,2.4vw,30px)] leading-[1.14] tracking-[-.035em]',
    description: 'mt-3 max-w-[42ch] text-[15px] leading-relaxed text-zinc-300',
  },
  closing: {
    title: 'text-[clamp(38px,5.3vw,72px)] leading-[1.04] tracking-[-.05em]',
    description: 'mt-5 max-w-[510px] text-base leading-relaxed text-muted wide:text-lg',
  },
} as const

withDefaults(
  defineProps<{
    id: string
    title: string | readonly string[]
    label?: string
    description?: string
    variant?: keyof typeof styles
    align?: 'center' | 'left'
    as?: 'h1' | 'h2'
  }>(),
  { align: 'center', as: 'h2', variant: 'section' },
)
</script>

<template>
  <header :class="align === 'center' ? 'text-center' : 'text-left'">
    <p v-if="label" class="mb-4 font-mono text-[11px] uppercase tracking-[.13em] text-muted">{{ label }}</p>
    <component
      :is="as"
      :id="id"
      class="font-display font-semibold text-balance"
      :class="[
        styles[variant].title,
        {
          'bg-linear-to-b from-white via-mist to-zinc-400 bg-clip-text text-transparent forced-colors:text-[CanvasText]':
            as === 'h1',
        },
      ]"
    >
      <template v-if="typeof title === 'string'">{{ title }}</template>
      <template v-else
        >{{ title[0] }}
        <span v-for="line in title.slice(1)" :key="line" class="block text-[#99999f]">{{
          line
        }}</span></template
      >
    </component>
    <div
      v-if="description || $slots.default"
      class="text-balance font-sans"
      :class="[styles[variant].description, { 'mx-auto': align === 'center' }]"
    >
      <slot
        ><p>{{ description }}</p></slot
      >
    </div>
  </header>
</template>
