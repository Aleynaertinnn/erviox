<script setup lang="ts">
import { contactCopy } from '~/data/contact'
defineProps<{ href?: string; compact?: boolean }>()
const { locale } = useI18n()
const copy = computed(() => contactCopy[locale.value])
</script>
<template>
  <component
    :is="href ? 'a' : 'button'"
    :type="href ? undefined : 'button'"
    class="inline-flex min-h-10 items-center gap-2 bg-transparent text-sm text-zinc-300 [&:any-link:hover]:text-white focus-visible:outline-2 focus-visible:outline-brand disabled:cursor-default disabled:text-muted motion-safe:transition-colors"
    :href="href"
    :disabled="!href"
    :title="href ? undefined : copy.pending"
    :aria-label="href ? copy.whatsapp : copy.pending"
    :target="href ? '_blank' : undefined"
    :rel="href ? 'noopener noreferrer' : undefined"
  >
    <Icon name="fa6-brands:whatsapp" size="18" aria-hidden="true" class="text-muted" />
    {{ href && !compact ? copy.whatsapp : 'WhatsApp' }}
  </component>
</template>
