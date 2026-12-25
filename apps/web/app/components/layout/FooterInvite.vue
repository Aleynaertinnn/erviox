<script setup lang="ts">
import SectionHeading from '~/components/ui/SectionHeading.vue'
import WhatsAppButton from '~/components/ui/WhatsAppButton.vue'
import SiteButton from '~/components/ui/SiteButton.vue'
import { services } from '~/data/services'
import { contactPath } from '~/data/contact'
const { whatsapp, copy } = useContactLinks()
const { locale } = useI18n()
const route = useRoute()
const target = computed(() => {
  const service = services.find((item) => item[locale.value].slug === route.params.slug)
  return contactPath[locale.value] + (service ? '?service=' + service.en.slug : '')
})
</script>
<template>
  <section
    id="start-project"
    aria-labelledby="invite-title"
    class="relative isolate overflow-hidden px-5 pt-20 pb-44 sm:pb-36 text-center wide:pt-28 wide:pb-48"
  >
    <div aria-hidden="true" class="pointer-events-none absolute inset-0 -z-10">
      <div
        class="absolute inset-0 bg-[url('/blog-orbit.png')] bg-cover bg-center opacity-45 [mask-image:linear-gradient(transparent,black_40%,black_78%,transparent)]"
      />
      <div
        class="absolute inset-x-0 bottom-0 h-[58%] bg-[radial-gradient(ellipse_42%_50%_at_50%_69%,#ff510036,transparent)]"
      />
      <div
        class="absolute top-[79%] left-1/2 h-[clamp(360px,44vw,810px)] w-[max(160%,950px)] -translate-x-1/2 overflow-hidden rounded-[50%] bg-[linear-gradient(90deg,transparent_25%,#ff51004a_41%,#ff7c33_48%,#fff2d3_50%,#ff7c33_52%,#ff51004a_59%,transparent_75%)] pt-px"
      >
        <div class="size-full rounded-[50%] bg-space shadow-[inset_0_5px_20px_-12px_#ff692b]" />
      </div>
      <div
        class="absolute inset-x-0 bottom-0 h-[21%] bg-linear-to-t from-space via-space/60 to-transparent"
      />
    </div>
    <SectionHeading
      id="invite-title"
      variant="closing"
      :title="copy.title"
      :description="copy.description"
      class="mx-auto max-w-[840px]"
    />
    <div class="mt-8 flex flex-col items-center justify-center gap-x-6 gap-y-3 sm:flex-row sm:flex-wrap">
      <SiteButton
        :href="target"
        variant="dark"
        :subtitle="locale === 'tr' ? '5 adımda projenizi anlatın' : 'Describe your project in 5 steps'"
      >
        <template #icon
          ><Icon name="solar:arrow-right-up-bold" size="25" color="var(--color-brand)" aria-hidden="true"
        /></template>
        {{ copy.start }}
      </SiteButton>
      <WhatsAppButton :href="whatsapp" />
    </div>
  </section>
</template>
