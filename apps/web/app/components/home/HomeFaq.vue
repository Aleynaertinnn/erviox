<script setup lang="ts">
import SectionHeading from '~/components/ui/SectionHeading.vue'
import { faq } from '~/data/faq'

const { locale } = useI18n()
const copy = computed(() => faq[locale.value])
const expanded = ref<number | null>(0)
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
    <div class="min-w-0">
      <div class="divide-y divide-white/[.085] border-y border-white/[.085]">
        <div v-for="(item, i) in copy.items" :key="i">
          <h3>
            <button
              type="button"
              class="group flex w-full cursor-pointer items-center justify-between gap-4 py-5 wide:py-[22px] text-left text-base font-medium tracking-tight text-[#c3c3ca] hover:text-white focus-visible:outline-2 focus-visible:outline-brand aria-expanded:text-white motion-safe:transition-colors wide:text-[17px]"
              :aria-expanded="expanded === i"
              :aria-controls="'faq-answer-' + i"
              @click="expanded = expanded === i ? null : i"
            >
              {{ item.question }}
              <span
                class="grid size-8 shrink-0 place-items-center rounded-full border border-white/7 bg-white/[.025] text-muted group-hover:bg-white/8 group-hover:text-white group-aria-expanded:border-brand/25 group-aria-expanded:bg-brand/8 group-aria-expanded:text-[#ff8047] motion-safe:transition-colors"
                aria-hidden="true"
              >
                <Icon :name="expanded === i ? 'solar:minus-bold' : 'solar:add-bold'" size="16" />
              </span>
            </button>
          </h3>
          <div
            :id="'faq-answer-' + i"
            :aria-hidden="expanded !== i"
            class="grid motion-safe:transition-[grid-template-rows,opacity] motion-safe:duration-300"
            :class="expanded === i ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'"
          >
            <div class="overflow-hidden">
              <p class="pb-7 text-[15px] leading-[1.75] text-muted wide:pr-12">{{ item.answer }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
