<script setup lang="ts">
import { briefCopy } from '~/data/brief'
const props = defineProps<{ groups: { title: string; body: string; step: number }[]; summary: string }>()
defineEmits<{ edit: [step: number] }>()
const { locale } = useI18n()
const t = computed(() => briefCopy[locale.value])
const status = ref('')
async function copySummary() {
  try {
    await navigator.clipboard.writeText(props.summary)
    status.value = t.value.copied
  } catch {
    status.value = t.value.failed
  }
}
</script>
<template>
  <div class="divide-y divide-white/10">
    <div v-for="group in groups" :key="group.step" class="py-3">
      <div class="flex items-center justify-between">
        <h3 class="font-medium">{{ group.title }}</h3>
        <button
          type="button"
          class="flex cursor-pointer items-center gap-2 py-2 text-sm text-muted hover:text-white"
          :aria-label="t.edit + ' — ' + group.title"
          @click="$emit('edit', group.step)"
        >
          <Icon name="solar:pen-bold" aria-hidden="true" />{{ t.edit }}
        </button>
      </div>
      <p class="text-sm whitespace-pre-line break-words text-zinc-300">{{ group.body }}</p>
    </div>
    <div class="pt-4 text-sm text-muted">
      <p>{{ t.review }}</p>
      <button type="button" class="mt-2 cursor-pointer py-2 text-mist hover:underline" @click="copySummary">
        {{ t.copy }}
      </button>
      <span class="ml-3" role="status">{{ status }}</span>
    </div>
  </div>
</template>
