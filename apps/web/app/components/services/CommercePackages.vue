<script setup lang="ts">
import { commerceCopy, commerceNames, commerceGroups } from '~/data/commerce'
import PlatformGuide from './PlatformGuide.vue'
import PackageCards from './PackageCards.vue'
import PackageComparison from './PackageComparison.vue'
import SectionHeading from '~/components/ui/SectionHeading.vue'
defineProps<{ href: string; cta: string; showGuide?: boolean }>()
const { locale } = useI18n()
const t = computed(() => commerceCopy[locale.value])
</script>
<template>
  <section aria-labelledby="pricing">
    <SectionHeading id="pricing" :title="t.title" />
    <PackageCards id="commerce-plans" :plans="t.plans" :names="commerceNames" :href="href" :cta="cta" />
    <PackageComparison :names="commerceNames" :groups="commerceGroups" />
    <p class="mx-auto mt-5 max-w-[78ch] text-center text-sm text-muted">{{ t.terms }}</p>
    <PlatformGuide v-if="showGuide !== false" :href="href" />
    <section class="mt-14 rounded-3xl border border-white/10 bg-white/3 p-7 sm:p-10" aria-labelledby="extras">
      <SectionHeading id="extras" variant="card" align="left" :title="t.extrasTitle" />
      <ul class="mt-6 grid gap-4 text-sm text-muted wide:grid-cols-2">
        <li v-for="line in t.extras" :key="line" class="flex items-center gap-3">
          <Icon name="solar:minus-bold" class="shrink-0" />{{ line }}
        </li>
      </ul>
    </section>
  </section>
</template>
