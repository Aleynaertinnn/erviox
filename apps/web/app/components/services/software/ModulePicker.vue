<script setup lang="ts">
import { softwareModules, softwareCopy } from '~/data/software'
const chosen = defineModel<string[]>({ required: true })
const { locale } = useI18n()
</script>
<template>
  <fieldset class="min-w-0">
    <legend class="mb-3 text-sm text-muted">
      {{ softwareCopy[locale].modules }} · {{ chosen.length }} / {{ softwareModules.length }}
    </legend>
    <div class="grid gap-2 sm:grid-cols-2">
      <label
        v-for="item in softwareModules"
        :key="item.id"
        class="flex min-h-14 cursor-pointer items-center gap-2 rounded-xl border border-white/10 bg-white/3 px-3 text-sm text-zinc-300 hover:bg-white/7 has-checked:border-brand/50 has-checked:bg-brand/6 has-focus-visible:outline-2"
      >
        <input type="checkbox" v-model="chosen" :value="item.id" class="peer sr-only" />
        <Icon
          :name="item.icon"
          size="18"
          class="shrink-0 text-muted peer-checked:text-[#ff8851]"
          aria-hidden="true"
        />{{ item[locale] }}
        <Icon
          name="solar:check-circle-bold"
          class="ml-auto shrink-0 text-brand opacity-0 peer-checked:opacity-100"
          aria-hidden="true"
        />
      </label>
    </div>
  </fieldset>
</template>
