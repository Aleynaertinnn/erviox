<script setup lang="ts">
import SectionHeading from '~/components/ui/SectionHeading.vue'
import { sectionHeadings } from '~/data/sectionHeadings'
import ServiceDrawing from './ServiceDrawing.vue'

import { services, servicePath } from '~/data/services'

const { locale } = useI18n()
const tr = computed(() => locale.value === 'tr')
</script>

<template>
  <section class="py-[clamp(60px,7vw,100px)]" id="services" aria-labelledby="services-heading">
    <SectionHeading
      id="services-heading"
      v-bind="sectionHeadings[locale].services"
      class="pt-5 pb-28 motion-safe:supports-[animation-timeline:view()]:animate-enter motion-safe:[animation-timeline:view()] motion-safe:[animation-range:entry_0%_entry_70%]"
    />
    <div
      class="relative mx-auto max-w-[1065px] border-x border-white/7 before:absolute before:pointer-events-none before:-inset-y-[85px] before:-inset-x-[4%] min-[1301px]:before:-inset-x-[10%] before:[background:linear-gradient(90deg,transparent_30%,#ffffff10_30%_calc(30%+1px),transparent_calc(30%+1px))_0_0/27.78%_100%] before:[mask-image:linear-gradient(transparent,#000_4%,transparent_4%_96%,#000_96%,transparent)] after:pointer-events-none after:absolute after:-inset-y-12 after:-inset-x-[4%] min-[1301px]:after:-inset-x-[10%] after:border-y after:border-white/7 after:[mask-image:linear-gradient(90deg,transparent,black_12%_88%,transparent)]"
    >
      <div class="relative grid wide:grid-cols-3 border-y border-white/7 mb-12 wide:min-h-[484px]">
        <div class="flex flex-col items-start">
          <h3
            class="text-[clamp(36px,4.25vw,58px)] leading-[1.12] tracking-[-.045em] w-full px-[22px] py-[26px] wide:min-h-[50%] border-b border-white/7 wrap-anywhere"
          >
            {{ tr ? 'Dijital hizmetler.' : 'Digital services.' }}
          </h3>
          <p class="p-[22px] font-mono text-sm leading-[1.55] text-[#aaa8a7]">
            {{
              tr
                ? 'Web sitenizi ve satış kanallarınızı tasarlıyor, ekibinizin ihtiyaç duyduğu yazılımları geliştiriyoruz.'
                : 'We design websites and online stores, build custom software and help people find your business.'
            }}
          </p>
          <a
            class="mt-auto p-[22px] max-wide:pt-0 font-mono text-sm leading-[1.55] hover:text-[#ff8146]"
            href="#contact"
            >{{ tr ? 'Projenizi konuşalım' : 'Discuss your project' }} ↗</a
          >
        </div>
        <ServiceDrawing class="wide:col-span-2 border-white/7 wide:border-l max-wide:border-t" :index="0" />
      </div>
      <article
        class="group relative grid wide:grid-cols-3 border-y border-white/7 wide:min-h-[430px] [&+article]:border-t-0 hover:bg-[#ff510005] focus-within:outline-2 focus-within:outline-brand focus-within:outline-offset-2"
        v-for="service in services"
        :key="service.en.slug"
      >
        <ServiceDrawing class="wide:col-span-2" :index="service.drawing" />
        <div
          class="flex flex-col items-start justify-end p-[26px] border-white/7 max-wide:border-t wide:border-l wide:group-even:order-first wide:group-even:border-l-0 wide:group-even:border-r"
        >
          <h3 class="text-[26px] font-medium leading-[1.2] tracking-[-.035em] mb-2.5">
            <NuxtLink class="after:absolute after:inset-0" :to="servicePath(service, locale)">
              {{ service[locale].name }}
              <Icon
                class="absolute right-[22px] top-5 text-brand pointer-events-none pointer-fine:opacity-0 pointer-fine:-translate-x-1 pointer-fine:translate-y-1 group-hover:opacity-100 group-hover:translate-none group-focus-within:opacity-100 group-focus-within:translate-none motion-safe:transition motion-safe:duration-300"
                name="solar:arrow-right-up-linear"
                size="28"
                aria-hidden="true"
              />
            </NuxtLink>
          </h3>
          <p class="text-sm font-mono leading-[1.55] text-[#aaa8a7]">{{ service[locale].description }}</p>
        </div>
      </article>
    </div>
  </section>
</template>
