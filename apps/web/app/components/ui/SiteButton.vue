<script setup lang="ts">
import EdgeLight from './EdgeLight.vue'
import type { ButtonVariant } from '~/composables/useButton'
const props = withDefaults(
  defineProps<{
    variant?: ButtonVariant
    href?: string
    subtitle?: string
  }>(),
  { variant: 'white' },
)
const button = useButton(props)
</script>

<template>
  <component :is="button.is" v-bind="button.attrs" :class="button.classes">
    <template v-if="variant === 'dark'">
      <EdgeLight />
      <span
        class="grid size-11 flex-none place-items-center rounded-[13px] bg-[linear-gradient(145deg,#393332,#171517)] shadow-[inset_0_1px_1px_#ffffff45,0_2px_6px_#0007]"
        aria-hidden="true"
      >
        <slot name="icon"><img src="/erviox.svg" alt="" width="28" height="28" /></slot>
      </span>
      <span class="grid gap-0.5 text-[13px] leading-[18px] text-[#cdcecebf]">
        <strong class="text-[15px] leading-5 font-semibold text-white"><slot /></strong>
        <span v-if="subtitle">{{ subtitle }}</span>
      </span>
    </template>
    <template v-else><slot name="icon" /><slot /></template>
  </component>
</template>
