<script setup lang="ts">
import { services, servicePath, servicesPath, webDesignHero } from '~/data/services'
import PageHero from '~/components/shared/PageHero.vue'
import { contactPath } from '~/data/contact'
import BenefitGrid from '~/components/services/BenefitGrid.vue'
import MarketingFlow from '~/components/services/marketing/MarketingFlow.vue'
import { marketingCopy } from '~/data/marketing'
import SoftwareFlow from '~/components/services/software/SoftwareFlow.vue'
import { softwareCopy } from '~/data/software'
import ServicePlan from '~/components/services/ServicePlan.vue'
import SolutionGallery from '~/components/services/SolutionGallery.vue'
import SectionHeading from '~/components/ui/SectionHeading.vue'
import FaqAccordion from '~/components/shared/FaqAccordion.vue'
import { details, headings } from '~/data/serviceDetails'
import SiteButton from '~/components/ui/SiteButton.vue'

definePageMeta({ key: (route) => route.path })
const { locale } = useI18n()
const route = useRoute()
const service = services.find((item) => item[locale.value].slug === route.params.slug)
if (!service) throw createError({ statusCode: 404, statusMessage: 'Service not found', fatal: true })
const key = service.en.slug
const t = headings[locale.value]
const detail = details[key][locale.value]
const image = '/' + key + '-glass.webp'
const quote = contactPath[locale.value] + '?service=' + key
const related = services.filter((item) => item.en.slug !== key)
const faq = detail.faq.map(([question, answer]) => ({ question, answer }))
const content = service[locale.value]
const software = key === 'custom-software' ? softwareCopy[locale.value] : null
const marketing = key === 'digital-marketing' ? marketingCopy[locale.value] : null
const intro = marketing ?? software
const hero =
  intro ??
  (key === 'web-design'
    ? webDesignHero[locale.value]
    : { title: content.name, description: content.description })
usePageSeo(() => ({
  title: content.name + ' — Erviox',
  description: content.description,
  path: (lang) => servicePath(service, lang),
}))
</script>

<template>
  <main>
    <PageHero
      :title="hero.title"
      :description="hero.description"
      class="[&_p]:max-w-[56ch] [&_p]:text-balance"
    >
      <template #visual
        ><img
          :src="image"
          width="680"
          :height="key === 'web-design' ? 545 : 680"
          fetchpriority="high"
          alt=""
          class="block w-full"
      /></template>
      <div class="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
        <SiteButton :href="quote"
          >{{ intro?.contact ?? webDesignHero[locale].cta }}
          <Icon name="solar:arrow-right-up-bold" aria-hidden="true"
        /></SiteButton>
        <a
          v-if="intro"
          href="#solutions"
          class="inline-flex min-h-11 items-center gap-2 text-sm text-zinc-300 hover:text-white"
          >{{ intro.explore }}<Icon name="solar:arrow-right-bold" class="rotate-90"
        /></a>
        <NuxtLink
          v-else
          :to="servicesPath[locale]"
          class="inline-flex min-h-11 items-center gap-2 text-sm text-zinc-300 hover:text-white"
          ><Icon name="solar:layers-bold" aria-hidden="true" />{{ t.back }}</NuxtLink
        >
      </div>
    </PageHero>
    <div class="mx-auto grid w-[90%] max-w-[1100px] gap-24 pb-24 wide:gap-32">
      <MarketingFlow v-if="marketing" :detail="detail" :href="quote" />
      <template v-else>
        <BenefitGrid :detail="detail" :kind="key" />
        <SoftwareFlow v-if="software" :detail="detail" :href="quote" />
        <template v-else>
          <SolutionGallery :items="detail.solutions" :image="image" />
          <ServicePlan
            :kind="key"
            :detail="detail"
            :scope="content.scope"
            :href="quote"
            :cta="webDesignHero[locale].cta"
          />
        </template>
      </template>
      <section aria-labelledby="service-faq" class="mx-auto grid w-full max-w-[820px] gap-10">
        <SectionHeading id="service-faq" :title="t.faq" />
        <FaqAccordion :items="faq" compact />
      </section>
      <section aria-labelledby="related">
        <SectionHeading id="related" :title="t.related" />
        <div class="mt-10 grid gap-4 sm:grid-cols-3">
          <NuxtLink
            v-for="item in related"
            :key="item.en.slug"
            :to="servicePath(item, locale)"
            class="group flex items-center gap-4 rounded-3xl border border-white/10 bg-linear-to-br from-white/7 to-transparent p-5 shadow-[inset_0_1px_1px_#fff1] hover:border-brand/40 sm:flex-col sm:justify-between sm:text-center"
          >
            <img
              :src="'/' + item.en.slug + '-glass.webp'"
              alt=""
              loading="lazy"
              class="size-16 object-contain motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:-translate-y-1 sm:size-32"
            />
            <span class="flex items-center gap-2 font-display text-lg font-medium"
              >{{ item[locale].name
              }}<Icon name="solar:arrow-right-up-bold" class="shrink-0 text-muted group-hover:text-brand"
            /></span>
          </NuxtLink>
        </div>
      </section>
    </div>
  </main>
</template>
