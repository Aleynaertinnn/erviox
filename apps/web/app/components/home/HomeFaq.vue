<script setup lang="ts">
import FaqAccordion from '~/components/shared/FaqAccordion.vue'
import SectionHeading from '~/components/ui/SectionHeading.vue'
import { faq } from '~/data/faq'

const { locale } = useI18n()
const copy = computed(() => faq[locale.value])
function focusMessage() {
  document.getElementById('project-note')?.focus({ preventScroll: true })
}
</script>

<template>
  <section
    id="faq"
    aria-labelledby="faq-title"
    class="mx-auto grid w-[90%] max-w-[1120px] items-start gap-12 pt-10 pb-24 wide:grid-cols-[minmax(280px,2fr)_3fr] wide:gap-[7%] wide:py-24"
  >
    <div class="wide:sticky wide:top-32">
      <SectionHeading
        id="faq-title"
        align="left"
        :label="copy.label"
        :title="copy.title"
        :description="copy.description"
      />
      <a
        href="#project-note"
        @click.exact="focusMessage"
        class="group relative isolate mt-8 flex max-w-[356px] items-end gap-3 rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand wide:mt-11"
      >
        <span
          class="relative mb-1 size-11 shrink-0 rounded-full bg-linear-to-b from-white/45 to-white/10 p-px shadow-[0_5px_18px_#0008]"
        >
          <img
            src="/support-avatar.svg"
            alt=""
            width="44"
            height="44"
            loading="lazy"
            class="size-full rounded-full saturate-60"
          />
          <span
            class="absolute -right-1 -bottom-1 grid size-5 place-items-center rounded-full border-2 border-space bg-[#212125]"
            ><img src="/erviox.svg" alt="" width="11" height="11"
          /></span>
        </span>
        <span
          class="relative isolate flex-1 overflow-hidden rounded-[20px] rounded-bl-[5px] border border-white/10 bg-[linear-gradient(135deg,#1a1b20bb,#10111599)] px-5 py-4 shadow-[inset_0_1px_1px_#ffffff1f,0_12px_36px_-12px_#000b] backdrop-blur-xl group-hover:border-white/20 motion-safe:transition motion-safe:duration-300 motion-safe:group-hover:-translate-y-0.5"
        >
          <span
            aria-hidden="true"
            class="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_100%_110%,#ff510021,transparent_58%)] opacity-65 group-hover:opacity-100 motion-safe:transition-opacity"
          />
          <span class="flex items-center justify-between text-xs font-medium tracking-tight text-muted"
            >{{ copy.team }}
            <span aria-hidden="true" class="flex gap-1"
              ><i
                v-for="dot in 3"
                :key="dot"
                class="size-1 rounded-full bg-white/30 motion-safe:group-hover:animate-pulse even:[animation-delay:180ms] last:[animation-delay:360ms]"
            /></span>
          </span>
          <span
            class="mt-2 block max-w-[23ch] text-balance text-[16px] leading-snug font-medium tracking-tight text-zinc-100"
            >{{ copy.prompt }}</span
          >
          <span
            class="mt-4 flex items-center justify-between border-t border-white/8 pt-3 text-[13px] font-medium text-zinc-300 group-hover:text-white"
            >{{ copy.contact }}
            <span
              class="grid size-7 place-items-center rounded-full bg-[#ff51001a] text-[#ff884e] shadow-[inset_0_0_0_1px_#ff905433] group-hover:bg-brand group-hover:text-white motion-safe:transition-colors"
            >
              <Icon name="solar:arrow-right-up-linear" size="16" aria-hidden="true" />
            </span>
          </span>
        </span>
      </a>
    </div>
    <FaqAccordion :items="copy.items" />
  </section>
</template>
