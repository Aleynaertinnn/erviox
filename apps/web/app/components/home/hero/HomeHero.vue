<script setup lang="ts">
import SectionHeading from '~/components/ui/SectionHeading.vue'
import SiteButton from '~/components/ui/SiteButton.vue'
import HeroLight from './HeroLight.vue'

const { locale } = useI18n()
const tr = computed(() => locale.value === 'tr')
defineProps<{ title: string; description: string }>()
</script>

<template>
  <section
    id="home"
    class="relative isolate grid items-center text-center [--nav-space:calc(var(--nav-height)+var(--nav-top))] min-h-[calc(100dvh-var(--nav-space))] pt-6 pb-[calc(24px+var(--nav-space))] [@media(max-height:540px)]:pt-3.5 [@media(max-height:540px)]:pb-6"
  >
    <div>
      <SectionHeading
        id="hero-title"
        as="h1"
        :title="title"
        :description="description"
        class="mx-auto mb-8 max-w-[540px]"
      />
      <div class="flex flex-col items-center gap-[clamp(32px,7vh,72px)]">
        <SiteButton href="#contact">
          <template #icon><Icon name="solar:chat-square-call-bold" size="18" aria-hidden="true" /></template>
          {{ tr ? 'İhtiyacınızı anlatın' : 'Tell us what you need' }}
        </SiteButton>
        <SiteButton
          variant="dark"
          href="#services"
          :subtitle="tr ? 'Web, e-ticaret, yazılım ve pazarlama' : 'Web, commerce, software and marketing'"
        >
          <template #icon><Icon name="solar:layers-bold" size="27" color="var(--color-brand)" /></template>
          {{ tr ? 'Çözümlerimizi inceleyin' : 'Explore our solutions' }}
        </SiteButton>
      </div>
    </div>

    <HeroLight />
  </section>
</template>
