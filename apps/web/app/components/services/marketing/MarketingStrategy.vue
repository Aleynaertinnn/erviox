<script setup lang="ts">
import { marketingCopy, priorities } from '~/data/marketing'
import SectionHeading from '~/components/ui/SectionHeading.vue'
import SiteButton from '~/components/ui/SiteButton.vue'
defineProps<{ href: string }>()
const { locale } = useI18n()
const t = computed(() => marketingCopy[locale.value])
const inputs = ref([0, 0, 0, 0])
const existing = ref<number[]>([])
const mix = computed(() => priorities(inputs.value, existing.value))
</script>
<template>
  <section aria-labelledby="strategy">
    <SectionHeading id="strategy" :title="t.strategy" :description="t.hint" class="scroll-mt-28" />
    <div
      class="mt-10 grid gap-8 rounded-[28px] border border-white/10 bg-linear-to-br from-white/5 to-transparent p-5 shadow-[inset_0_1px_1px_#fff2] sm:p-9 wide:grid-cols-2"
    >
      <div class="grid min-w-0 gap-5 sm:grid-cols-2 wide:grid-cols-1 lg:grid-cols-2">
        <label v-for="(choices, i) in t.options" :key="i" class="grid min-w-0 gap-2 text-sm text-muted"
          >{{ t.fields[i] }}
          <select
            v-model="inputs[i]"
            class="w-full min-w-0 rounded-xl border border-white/10 bg-[#16171b] p-3 text-base text-white outline-brand"
          >
            <option v-for="(label, n) in choices" :key="n" :value="n">{{ label }}</option>
          </select></label
        >
        <fieldset class="flex flex-wrap gap-2 sm:col-span-full">
          <legend class="mb-3 text-sm text-muted">{{ t.fields[4] }}</legend>
          <label
            v-for="(name, i) in t.channels"
            :key="i"
            class="cursor-pointer rounded-full border border-white/10 px-4 py-2 text-sm text-zinc-300 has-checked:border-brand/60 has-checked:bg-brand/10 has-focus-visible:outline-2"
            ><input type="checkbox" v-model="existing" :value="i" class="sr-only" />{{ name }}</label
          >
        </fieldset>
      </div>
      <div
        class="flex min-w-0 flex-col border-t border-white/10 pt-6 wide:border-t-0 wide:border-l wide:pt-0 wide:pl-8"
      >
        <p class="font-mono text-xs text-muted">{{ t.recommend }}</p>
        <h3 aria-live="polite" class="mt-2 font-display text-2xl font-semibold tracking-tight">
          {{
            mix
              .slice(0, 2)
              .map((row) => t.channels[row.i])
              .join(' + ')
          }}
        </h3>
        <p class="mt-5 mb-3 text-sm text-muted">{{ t.effort }}</p>
        <div
          v-for="row in mix"
          :key="row.i"
          class="mb-3 grid grid-cols-[6rem_1fr_3rem] items-center gap-2 text-sm"
        >
          {{ t.channels[row.i]
          }}<span class="h-1 rounded-full bg-white/10"
            ><span
              class="block h-full rounded-full bg-linear-to-r from-brand via-[#ff7938] to-white motion-safe:transition-[width] motion-safe:duration-500"
              :style="{ width: row.share + '%' }" /></span
          ><span class="text-right font-mono text-xs">{{ row.share }}%</span>
        </div>
        <p class="mb-5 text-xs leading-relaxed text-muted">{{ t.note }}</p>
        <SiteButton
          class="mt-auto self-start"
          :href="href + '&strategy=' + inputs.join('') + '-' + existing.join('')"
          >{{ t.cta }}<Icon name="solar:arrow-right-up-bold"
        /></SiteButton>
      </div>
    </div>
  </section>
</template>
