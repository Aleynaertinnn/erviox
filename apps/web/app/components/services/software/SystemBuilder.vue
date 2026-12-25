<script setup lang="ts">
import { softwareModules, softwareCopy } from '~/data/software'
import ModulePicker from './ModulePicker.vue'
import SectionHeading from '~/components/ui/SectionHeading.vue'
import SiteButton from '~/components/ui/SiteButton.vue'
defineProps<{ href: string }>()
const { locale } = useI18n()
const t = computed(() => softwareCopy[locale.value])
const chosen = ref(['clients', 'orders', 'reports'])
const cards = computed(() => softwareModules.filter((m) => chosen.value.includes(m.id)))
</script>
<template>
  <section aria-labelledby="builder" class="scroll-mt-28">
    <SectionHeading id="builder" :title="t.builder" :description="t.hint" />
    <div class="mt-10 grid items-center gap-8 lg:grid-cols-2">
      <ModulePicker v-model="chosen" />
      <div
        class="relative isolate min-w-0 overflow-hidden rounded-[26px] border border-white/10 bg-[#101115] p-4 shadow-[inset_0_1px_1px_#fff2] sm:p-6"
      >
        <div class="absolute inset-0 -z-10 bg-[url('/blog-orbit.png')] bg-cover opacity-50"></div>
        <div class="mb-5 flex flex-wrap items-center justify-between gap-2 text-sm">
          <span class="flex items-center gap-2 font-display font-semibold"
            ><img src="/erviox.svg" width="20" alt="" />Erviox</span
          ><span class="text-xs text-muted">{{ t.demo }}</span>
        </div>
        <div aria-live="polite" class="grid min-h-60 grid-cols-2 content-start gap-3">
          <p v-if="!cards.length" class="col-span-full py-20 text-center text-sm text-muted">{{ t.empty }}</p>
          <div
            v-for="card in cards"
            :key="card.id"
            class="rounded-2xl border border-white/10 bg-white/5 p-3 backdrop-blur-xl motion-safe:animate-appear"
            :class="{ 'col-span-2': card.id === 'reports' || cards.length === 1 }"
          >
            <div class="flex items-center gap-2 text-xs text-zinc-300">
              <Icon :name="card.icon" class="shrink-0 text-[#ff8957]" />{{ card[locale] }}
            </div>
            <div v-if="card.id === 'reports'" class="mt-4 flex h-20 items-end gap-1.5" aria-hidden="true">
              <span
                v-for="(v, i) in [20, 31, 25, 54, 35, 46, 60, 44, 70, 56, 85, 65, 74, 100]"
                :key="i"
                class="flex-1 rounded-t bg-linear-to-t from-white/10 to-white/50 last:from-brand/30 last:to-brand"
                :style="{ height: v + '%' }"
              />
            </div>
            <div v-else class="mt-3 font-display text-xl font-semibold sm:text-2xl">{{ card.value }}</div>
          </div>
        </div>
      </div>
    </div>
    <div class="mt-6 text-center">
      <SiteButton :href="chosen.length ? href + '&modules=' + chosen.join(',') : href"
        >{{ chosen.length ? t.cta : t.contact }}<Icon name="solar:arrow-right-up-bold"
      /></SiteButton>
    </div>
  </section>
</template>
