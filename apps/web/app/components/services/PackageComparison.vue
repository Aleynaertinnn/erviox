<script setup lang="ts">
import type { Value } from '~/data/webPackageScope'
import { packageCopy } from '~/data/webPackages'
const { locale } = useI18n()
const t = computed(() => packageCopy[locale.value])
defineProps<{
  names: readonly string[]
  groups: { title?: [string, string]; rows: [string, string, ...Value[]][] }[]
}>()
const lang = computed(() => (locale.value === 'tr' ? 0 : 1))
</script>
<template>
  <div id="package-comparison" class="mt-8 rounded-3xl border border-white/10 bg-white/2 p-3 sm:p-6">
    <table class="w-full table-fixed text-center text-xs max-sm:block sm:text-sm">
      <caption class="sr-only">
        {{
          t.compare
        }}
      </caption>
      <thead
        class="sticky top-[calc(var(--nav-height)+var(--nav-top))] z-1 bg-[#101114]/95 backdrop-blur-xl max-sm:block"
      >
        <tr class="max-sm:grid" :class="names.length === 2 ? 'max-sm:grid-cols-2' : 'max-sm:grid-cols-3'">
          <th scope="col" class="hidden w-[35%] text-left font-medium sm:table-cell">{{ t.feature }}</th>
          <th
            v-for="(name, index) in names"
            :key="name"
            scope="col"
            class="py-4 font-display font-semibold"
            :class="{ 'text-[#ff9966]': index === 1 }"
          >
            {{ name }}
          </th>
        </tr>
      </thead>
      <tbody v-for="group in groups" :key="group.rows[0]?.[0]" class="max-sm:block">
        <tr v-if="group.title" class="max-sm:block">
          <th
            scope="rowgroup"
            :colspan="names.length + 1"
            class="bg-white/5 px-3 py-3 text-left font-display text-sm font-semibold text-mist max-sm:block sm:text-base"
          >
            {{ group.title[lang] }}
          </th>
        </tr>
        <tr
          v-for="row in group.rows"
          :key="row[0]"
          class="border-t border-white/10 max-sm:grid"
          :class="names.length === 2 ? 'max-sm:grid-cols-2' : 'max-sm:grid-cols-3'"
        >
          <th scope="row" class="col-span-full pt-4 font-medium sm:pb-4 sm:text-left">{{ row[lang] }}</th>
          <td
            v-for="(value, i) in row.slice(2)"
            :key="i"
            class="py-4 text-zinc-300 [overflow-wrap:anywhere]"
            :class="{ 'sm:bg-brand/4': i === 1 }"
          >
            <span v-if="value === true">{{ t.included }}</span>
            <span v-else-if="value === false" class="text-muted"
              ><span class="sr-only">{{ t.excluded }}</span
              ><span aria-hidden="true">—</span></span
            >
            <template v-else>{{ typeof value === 'string' ? value : value[lang] }}</template>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
