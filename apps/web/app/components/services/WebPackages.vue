<script setup lang="ts">
import { packageCopy, packageNames } from '~/data/webPackages'
import { packageGroups } from '~/data/webPackageScope'
import PackageCards from './PackageCards.vue'
import PackageComparison from './PackageComparison.vue'
import SectionHeading from '~/components/ui/SectionHeading.vue'
defineProps<{ href: string; cta: string }>()
const { locale } = useI18n()
const t = computed(() => packageCopy[locale.value])
</script>
<template>
  <section aria-labelledby="pricing">
    <SectionHeading id="pricing" :title="t.title" />
    <PackageCards :names="packageNames" :plans="t.plans" :href="href" :cta="cta" />
    <PackageComparison :groups="packageGroups" :names="packageNames" />
    <div class="mt-12 grid gap-8 border-y border-white/10 py-10 wide:grid-cols-[3fr_2fr]">
      <section aria-labelledby="standards">
        <SectionHeading
          id="standards"
          variant="card"
          align="left"
          :title="t.standardsTitle"
          :description="t.standardsIntro"
        />
        <ul class="mt-6 grid gap-4 text-sm text-zinc-200 sm:grid-cols-2">
          <li v-for="item in t.standards" :key="item" class="flex items-center gap-2">
            <Icon
              name="solar:check-circle-bold"
              class="shrink-0 text-[#ff905c]"
              size="17"
              aria-hidden="true"
            />{{ item }}
          </li>
        </ul>
      </section>
      <section aria-labelledby="extras" class="rounded-2xl border border-white/10 bg-white/3 p-6">
        <h3 id="extras" class="font-display text-lg font-semibold tracking-tight">{{ t.extrasTitle }}</h3>
        <ul class="mt-4 grid gap-3 text-sm text-muted">
          <li
            v-for="item in t.extras"
            :key="item"
            class="flex items-baseline gap-3 before:size-1 before:shrink-0 before:rounded-full before:bg-white/35"
          >
            {{ item }}
          </li>
        </ul>
      </section>
    </div>
    <div class="mt-6 flex flex-wrap items-center justify-center gap-x-3 text-center text-sm text-muted">
      <p>{{ t.custom }}</p>
      <NuxtLink :to="href" class="inline-flex items-center gap-2 py-2 text-sm text-zinc-300 hover:text-white"
        >{{ t.discuss }} <Icon name="solar:arrow-right-up-bold" class="text-brand"
      /></NuxtLink>
    </div>
  </section>
</template>
