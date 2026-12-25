<script setup lang="ts">
import { benefitExamples, headings, type Detail, type ServiceKey } from '~/data/serviceDetails'
import SectionHeading from '~/components/ui/SectionHeading.vue'
const props = defineProps<{ detail: Detail; kind: ServiceKey }>()
const { locale } = useI18n()
const tr = computed(() => locale.value === 'tr')
const demo = reactive([false, false, false, false])
const examples = computed(() => benefitExamples(props.kind, tr.value))
</script>
<template>
  <section aria-labelledby="benefits">
    <SectionHeading id="benefits" :title="detail.headline" />
    <div class="mt-10 grid gap-4 wide:grid-cols-5">
      <button
        v-for="([title, body], i) in detail.benefits"
        :key="title"
        type="button"
        :aria-pressed="demo[i]"
        :aria-label="title + ' — ' + headings[locale].try"
        @click="demo[i] = !demo[i]"
        class="group relative flex min-w-0 cursor-pointer flex-col overflow-hidden rounded-[26px] border border-white/10 bg-linear-to-br from-[#191a1e] to-[#0b0c0f] p-6 text-left shadow-[inset_0_1px_1px_#ffffff14] hover:border-white/25 focus-visible:outline-brand sm:p-8"
        :class="i === 0 || i === 3 ? 'wide:col-span-3' : 'wide:col-span-2'"
      >
        <span class="font-display text-2xl font-semibold tracking-tight">{{ title }}</span>
        <span class="mt-2 text-sm leading-relaxed text-muted">{{ body }}</span>
        <span
          class="relative mt-auto grid h-52 w-full place-items-center bg-[radial-gradient(ellipse_at_50%_65%,#ff510013,transparent_65%)]"
        >
          <span
            class="absolute inset-0 bg-[radial-gradient(#ffffff21_1px,transparent_1px)] bg-size-[14px_14px] mask-radial-from-20%"
          ></span>
          <span
            v-if="i === 0 && kind === 'web-design'"
            class="relative flex h-32 flex-col gap-2 rounded-2xl border border-white/20 bg-[#19191d] p-3 shadow-2xl motion-safe:transition-[width] motion-safe:duration-500"
            :class="demo[i] ? 'w-24' : 'w-[86%]'"
          >
            <span class="flex gap-1"
              ><i v-for="n in 3" :key="n" class="size-1.5 rounded-full bg-white/25 first:bg-brand"
            /></span>
            <span
              class="flex flex-1 items-center justify-evenly rounded-lg bg-[url('/blog-orbit.png')] bg-cover bg-black/60"
              :class="{ 'flex-col': demo[i] }"
              ><img src="/erviox.svg" width="32" height="32" alt="" /><span class="w-2/5 space-y-2"
                ><i class="block h-1 rounded bg-white/70" /><i
                  class="block h-1 w-2/3 rounded bg-white/30" /></span
            ></span>
          </span>
          <span
            v-else-if="kind === 'e-commerce' && i === 0"
            class="relative flex w-full max-w-[330px] items-center justify-between rounded-2xl border border-white/10 bg-[#191a1d] p-5"
          >
            <img src="/e-commerce-glass.webp" width="68" height="68" loading="lazy" alt="" />
            <span class="flex items-center gap-4 rounded-full border border-white/15 px-4 py-2 font-mono"
              ><Icon name="solar:minus-bold" class="text-muted" />{{ demo[i] ? 2 : 1
              }}<Icon name="solar:add-bold" class="text-brand" /></span
          ></span>
          <span
            v-else-if="kind === 'web-design' && i === 2"
            class="relative grid w-full gap-2 rounded-xl border border-white/10 bg-[#15161b] p-5 shadow-xl"
          >
            <span class="flex items-center gap-2 text-xs text-muted"
              ><img src="/erviox.svg" alt="" width="16" height="16" />{{
                examples[i]?.[demo[i] ? 1 : 0]
              }}</span
            >
            <span class="font-medium">{{
              demo[i] ? 'Erviox — Blog' : 'Erviox — ' + (tr ? 'Hizmetler' : 'Services')
            }}</span>
            <span class="h-1 rounded bg-white/25" /><span
              class="h-1 rounded bg-white/15"
              :class="demo[i] ? 'w-2/3' : 'w-1/3'"
            />
          </span>
          <span v-else-if="kind === 'custom-software' && i === 0" class="relative grid w-full max-w-80 gap-2">
            <span
              v-for="(name, n) in ['Atlas', 'Nova', 'Orion']"
              :key="name"
              class="flex items-center justify-between rounded-lg border border-white/10 bg-[#1c1d21] p-3 text-xs shadow-xl motion-safe:transition-transform motion-safe:duration-500"
              :style="{
                transform: demo[i]
                  ? 'none'
                  : 'rotate(' + (n - 1) * 5 + 'deg) translateY(' + (1 - n) * 17 + 'px)',
              }"
            >
              <span class="flex items-center gap-2"
                ><Icon
                  :name="demo[i] ? 'solar:user-bold' : 'solar:document-text-bold'"
                  class="text-[#ff8851]"
                />{{ name }}{{ demo[i] ? '' : '.xlsx' }}</span
              >
              <span class="font-mono text-muted">{{ demo[i] ? 'CRM' : 'XLS' }} · 0{{ n + 1 }}</span>
            </span></span
          >
          <span
            v-else-if="kind === 'custom-software' && (i === 1 || i === 2)"
            class="relative flex w-full max-w-[320px] items-center justify-center"
          >
            <span
              class="grid size-14 shrink-0 place-items-center rounded-2xl border border-white/15 bg-[#1c1d21]"
              ><Icon :name="i === 1 ? 'solar:bell-bold' : 'solar:shop-bold'" size="24"
            /></span>
            <span class="relative h-px flex-1 bg-white/20"
              ><span
                class="absolute -top-1 left-0 size-2 rounded-full bg-white shadow-[0_0_10px_#ff5100] motion-safe:transition-[left] motion-safe:duration-700"
                :class="{ 'left-full!': demo[i] }"
              ></span
            ></span>
            <span
              class="grid size-14 shrink-0 place-items-center rounded-2xl border border-white/15 bg-[#1c1d21] motion-safe:transition-colors"
              :class="{ 'text-brand': demo[i] }"
              ><Icon :name="i === 1 ? 'solar:users-group-rounded-bold' : 'solar:database-bold'" size="24"
            /></span>
          </span>
          <span
            v-else-if="i === 3 && kind !== 'custom-software'"
            class="relative grid w-full max-w-[340px] gap-4 rounded-2xl border border-white/15 bg-[#191a1df5] p-5 shadow-xl"
          >
            <span class="flex items-center justify-between gap-2 text-sm"
              ><span class="flex items-center gap-2"><img src="/erviox.svg" width="18" alt="" />Erviox</span>
              <span
                class="rounded-full border border-white/10 px-3 py-1 text-xs"
                :class="demo[i] ? 'text-orange-300' : 'text-muted'"
                >{{ examples[i]?.[demo[i] ? 1 : 0] }}</span
              ></span
            >
            <span class="flex items-center justify-between border-t border-white/10 pt-4 text-sm"
              >{{ title
              }}<span
                class="flex w-10 rounded-full p-1 motion-safe:transition-colors"
                :class="demo[i] ? 'bg-brand' : 'bg-white/20'"
                ><i
                  class="size-4 rounded-full bg-white motion-safe:transition-transform"
                  :class="{ 'translate-x-4': demo[i] }" /></span
            ></span>
          </span>
          <span
            v-else-if="i === 1"
            class="relative grid size-36 place-items-center rounded-full bg-[conic-gradient(from_220deg,#ff5100,#ffd4b3_68%,#ffffff12_69%)] p-[3px] shadow-[0_0_36px_#ff510016] motion-safe:transition-transform motion-safe:duration-500"
            :class="demo[i] ? 'rotate-45' : ''"
            ><span class="grid size-full place-items-center rounded-full bg-[#121316]"
              ><span
                class="font-display text-xl font-medium motion-safe:transition-transform motion-safe:duration-500"
                :class="{ '-rotate-45': demo[i] }"
                >{{ examples[i]?.[demo[i] ? 1 : 0] }}</span
              ></span
            ></span
          >
          <span
            v-else-if="(i === 2 && kind !== 'web-design') || (kind === 'custom-software' && i === 3)"
            class="relative flex h-28 w-4/5 items-end justify-center gap-2"
          >
            <i
              v-for="n in 12"
              :key="n"
              class="w-4 rounded-t bg-linear-to-t from-white/5 to-white/40 motion-safe:transition-[height] motion-safe:duration-500"
              :class="{ 'to-brand!': n % 4 === 0 }"
              :style="{ height: 20 + ((n * (demo[i] ? 31 : 19)) % 80) + '%' }"
            />
          </span>
          <span
            v-else
            class="relative grid w-full max-w-[340px] gap-3 rounded-2xl border border-white/15 bg-[#191a1df5] p-4 shadow-2xl"
          >
            <span class="flex items-center gap-3"
              ><Icon
                :name="demo[i] ? 'solar:check-circle-bold' : 'solar:layers-bold'"
                class="text-[#ff8050]"
                size="24"
              /><span class="font-display text-sm">{{ examples[i]?.[demo[i] ? 1 : 0] }}</span></span
            >
            <span
              v-for="n in 2"
              :key="n"
              class="h-1.5 rounded bg-white/15 motion-safe:transition-[width]"
              :class="demo[i] ? 'w-4/5 last:w-full' : 'w-full last:w-1/2'"
            />
          </span>
        </span>
        <span class="flex w-full flex-wrap items-center justify-between gap-2 font-mono text-xs text-muted"
          ><span aria-live="polite">{{ examples[i]?.[demo[i] ? 1 : 0] }}</span
          ><span class="flex items-center gap-2"
            >{{ headings[locale].try }}
            <Icon name="solar:restart-bold" size="16" class="group-hover:text-white" /></span
        ></span>
      </button>
    </div>
  </section>
</template>
