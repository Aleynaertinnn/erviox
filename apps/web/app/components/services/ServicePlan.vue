<script setup lang="ts">
import { headings, type Detail, type ServiceKey } from '~/data/serviceDetails'
import CommercePackages from './CommercePackages.vue'
import WebPackages from './WebPackages.vue'
import SiteButton from '~/components/ui/SiteButton.vue'
import SectionHeading from '~/components/ui/SectionHeading.vue'
defineProps<{ kind: ServiceKey; detail: Detail; scope: readonly string[]; href: string; cta: string }>()
const { locale } = useI18n()
const t = computed(() => headings[locale.value])
</script>
<template>
  <section aria-labelledby="scope">
    <SectionHeading id="scope" :title="t.scope" />
    <ul class="mx-auto mt-10 grid max-w-[940px] gap-x-12 wide:grid-cols-2">
      <li
        v-for="item in [...scope, ...detail.included]"
        :key="item"
        class="flex items-center gap-3 border-b border-white/10 py-5 text-zinc-300"
      >
        <Icon name="solar:check-circle-bold" class="shrink-0 text-[#ff8352]" size="20" />{{ item }}
      </li>
    </ul>
  </section>
  <section aria-labelledby="delivery">
    <SectionHeading id="delivery" :title="t.process" />
    <ol class="mt-12 grid sm:grid-cols-5">
      <li
        v-for="(step, i) in detail.process"
        :key="step"
        class="relative flex items-center gap-4 pb-6 sm:flex-col sm:pb-0 sm:text-center"
      >
        <span
          v-if="i < detail.process.length - 1"
          aria-hidden="true"
          class="absolute top-5 left-5 h-full w-px bg-linear-to-b from-brand/70 to-white/15 sm:left-1/2 sm:h-px sm:w-full sm:bg-linear-to-r"
        ></span>
        <span
          class="relative grid size-10 place-items-center rounded-full border border-white/10 bg-[#141519] font-mono text-xs shadow-[inset_0_1px_1px_#fff2]"
          >0{{ i + 1 }}</span
        >{{ step }}
      </li>
    </ol>
  </section>
  <CommercePackages v-if="kind === 'e-commerce'" :href="href" :cta="cta" />
  <WebPackages v-else-if="kind === 'web-design'" :href="href" :cta="cta" />
  <section
    v-else-if="detail.pricing"
    aria-labelledby="pricing"
    class="relative isolate grid gap-8 overflow-hidden rounded-[28px] border border-white/10 bg-[#111215] p-7 shadow-[inset_0_1px_1px_#fff2] sm:p-12 wide:grid-cols-[3fr_2fr]"
  >
    <div class="absolute inset-0 -z-10 bg-[url('/blog-orbit.png')] bg-cover opacity-40"></div>
    <div
      class="absolute inset-x-0 bottom-0 -z-10 h-full bg-[radial-gradient(ellipse_at_15%_120%,#ff510036,transparent_55%)]"
    ></div>
    <div>
      <SectionHeading
        id="pricing"
        variant="card"
        :title="t.quote"
        :label="t.pricing"
        :description="detail.pricing.reason"
        align="left"
      />
      <SiteButton :href="href" class="mt-7">{{ cta }}<Icon name="solar:arrow-right-up-bold" /></SiteButton>
    </div>
    <div
      class="space-y-4 border-t border-white/10 pt-6 text-sm wide:border-t-0 wide:border-l wide:pt-0 wide:pl-8"
    >
      <p v-if="detail.pricing.startingPrice">{{ t.from }} · {{ detail.pricing.startingPrice }}</p>
      <p v-if="detail.pricing.duration">{{ t.duration }} · {{ detail.pricing.duration }}</p>
      <p v-for="item in scope" :key="item" class="flex items-center gap-2">
        <Icon name="solar:check-circle-bold" class="shrink-0 text-muted" />{{ item }}
      </p>
      <p class="border-t border-white/10 pt-4 leading-relaxed text-muted">
        {{ t.extra }} · {{ detail.pricing.extras }}
      </p>
    </div>
  </section>
</template>
