<script setup lang="ts">
import WhatsAppButton from '~/components/ui/WhatsAppButton.vue'
import SiteButton from '~/components/ui/SiteButton.vue'
import { services } from '~/data/services'
import { contactPath } from '~/data/contact'
const { locale } = useI18n()
const selected = ref<string[]>([])
const unsure = ref(false)
const note = ref('')
const details = ref(false)
const heading = ref<HTMLElement>()
const summary = computed(() =>
  unsure.value
    ? copy.value.unsure
    : services
        .filter((s) => selected.value.includes(s.en.slug))
        .map((s) => s[locale.value].name)
        .join(', '),
)
const { whatsapp, mailto, copy } = useContactLinks(() => [summary.value, note.value.trim()].join('\n\n'))
async function changeStep(next: boolean) {
  details.value = next
  await nextTick()
  heading.value?.focus()
}
usePageSeo(() => ({
  title: copy.value.title + ' — Erviox',
  description: copy.value.description,
  path: (lang) => contactPath[lang],
}))
</script>
<template>
  <main
    id="contact"
    class="mx-auto grid min-h-[calc(100svh-92px)] w-[90%] max-w-[720px] content-center py-16"
  >
    <p class="mb-5 font-mono text-xs text-muted">
      <span class="text-[#ff8851]">{{ details ? '02' : '01' }}</span> / 02
    </p>
    <h1
      ref="heading"
      tabindex="-1"
      class="scroll-mt-28 text-balance font-display text-[clamp(34px,5vw,56px)] leading-[1.08] font-semibold tracking-[-.045em] outline-none"
    >
      {{ details ? copy.note : copy.select }}
    </h1>
    <form v-if="!details" @submit.prevent="changeStep(true)">
      <p class="mt-4 text-muted">{{ copy.hint }}</p>
      <div class="my-8 grid gap-3 sm:grid-cols-2">
        <label
          v-for="service in services"
          :key="service.en.slug"
          class="flex cursor-pointer items-center gap-3 rounded-2xl border border-white/10 bg-white/4 p-5 shadow-[inset_0_1px_1px_#ffffff12] hover:bg-white/7 has-checked:border-brand/60 has-checked:bg-brand/8 has-focus-visible:outline-2"
        >
          <input
            type="checkbox"
            class="peer sr-only"
            v-model="selected"
            :value="service.en.slug"
            @change="unsure = false"
          />
          <Icon
            :name="service.icon"
            class="shrink-0 text-muted peer-checked:text-brand"
            size="23"
            aria-hidden="true"
          />
          {{ service[locale].name }}
          <Icon
            name="solar:check-circle-bold"
            class="ml-auto shrink-0 text-brand opacity-0 peer-checked:opacity-100"
            aria-hidden="true"
          />
        </label>
        <label class="flex min-h-11 cursor-pointer items-center gap-3 text-sm text-muted"
          ><input type="checkbox" class="size-4 accent-brand" v-model="unsure" @change="selected = []" />{{
            copy.unsure
          }}</label
        >
      </div>
      <SiteButton type="submit" :disabled="!summary"
        >{{ copy.next }}<Icon name="solar:arrow-right-bold" aria-hidden="true"
      /></SiteButton>
    </form>
    <div v-else>
      <p class="mt-5 text-[#ffa37c]">{{ summary }}</p>
      <textarea
        v-model="note"
        :placeholder="copy.example"
        :aria-label="copy.note"
        maxlength="500"
        rows="5"
        class="my-6 w-full rounded-2xl border border-white/10 bg-white/4 p-5 outline-brand placeholder:text-muted"
      />
      <div class="flex flex-wrap items-center justify-between gap-4">
        <button
          class="flex min-h-11 cursor-pointer items-center gap-2 text-sm text-muted hover:text-white"
          @click="changeStep(false)"
        >
          <Icon name="solar:arrow-left-bold" aria-hidden="true" />{{ copy.back }}
        </button>
        <WhatsAppButton :href="whatsapp" />
        <SiteButton v-if="!whatsapp" :href="mailto"
          ><Icon name="solar:letter-bold" aria-hidden="true" />{{ copy.send }}</SiteButton
        >
      </div>
      <p class="mt-5 text-sm leading-relaxed text-muted">{{ whatsapp ? copy.whatsappInfo : copy.info }}</p>
    </div>
  </main>
</template>
