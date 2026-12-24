<script setup lang="ts">
import SectionHeading from '~/components/ui/SectionHeading.vue'
import { sectionHeadings } from '~/data/sectionHeadings'
import WhatsAppButton from '~/components/ui/WhatsAppButton.vue'

const { locale } = useI18n()
const tr = computed(() => locale.value === 'tr')
const message = ref('')
const card = ref<HTMLElement>()
const examples = computed(() =>
  tr.value
    ? [
        'Yeni koleksiyonumuzu online satmak istiyoruz.',
        'Web sitemizi yenilemek istiyoruz.',
        'Teklif ve siparişleri tek panelden takip etmek istiyoruz.',
      ]
    : [
        'We want to sell our new collection online.',
        'We’re looking to redesign our website.',
        'We want to track quotes and orders in one place.',
      ],
)
const sample = ref(0)
const example = computed(() => examples.value[sample.value]!)
const visible = ref(false)
const focused = ref(false)
const letters = ref(100)
const placeholder = computed(() =>
  focused.value
    ? tr.value
      ? 'Projenizi kısaca anlatın…'
      : 'Tell us a little about your project…'
    : example.value.slice(0, letters.value),
)
const { email, whatsapp, mailto, copy } = useContactLinks(() => message.value)
let dispose: (() => void) | undefined
onMounted(() => {
  const observer = new IntersectionObserver(
    ([entry]) => {
      visible.value = !!entry?.isIntersecting
    },
    { threshold: 0.3 },
  )
  if (card.value) observer.observe(card.value)
  dispose = () => observer.disconnect()
})
onUnmounted(() => dispose?.())
watch([visible, example, focused, message], (_, __, cleanup) => {
  letters.value = example.value.length
  if (
    !visible.value ||
    focused.value ||
    message.value ||
    matchMedia('(prefers-reduced-motion: reduce)').matches
  )
    return
  letters.value = 0
  const timer = setInterval(() => {
    if (++letters.value >= example.value.length) clearInterval(timer)
  }, 40)
  cleanup(() => clearInterval(timer))
})
</script>

<template>
  <section
    id="contact"
    ref="card"
    aria-labelledby="contact-title"
    class="relative isolate mx-auto mb-14 grid w-[90%] max-w-[960px] gap-[18px] overflow-hidden rounded-2xl border border-white/6 px-3 pb-3 bg-[linear-gradient(105deg,#10101299_30%,#1d100cbf_68%,#09090bbf)] backdrop-blur-[20px] not-supports-[backdrop-filter:blur(1px)]:bg-[#0c0d0f] shadow-[inset_0_1px_1px_#ffffff26,0_6px_20px_-4px_#0009] min-[761px]:grid-cols-[42%_1fr] min-[761px]:gap-[4%] min-[761px]:p-[0_16px_16px_0] min-[761px]:mb-24"
  >
    <div
      v-for="angle in ['-rotate-12', 'rotate-[58deg] opacity-48 mix-blend-screen']"
      :key="angle"
      :class="angle"
      aria-hidden="true"
      class="absolute -z-10 [inset:15%_-45%_-35%_-18%] min-[761px]:[inset:-50%_-10%_-60%_23%] bg-[repeating-linear-gradient(128deg,#100c09_0%,#411b0b_9%,#ff5100_15%,#ffa264_15.3%,#180e0a_15.6%,#08090b_24%)] [mask-image:radial-gradient(ellipse_closest-side,black_15%,transparent_98%)]"
    />
    <div class="flex flex-col items-start pt-6 px-2.5 min-[761px]:p-[30px_0_10px_28px]">
      <SectionHeading
        id="contact-title"
        variant="card"
        align="left"
        v-bind="sectionHeadings[locale].contact"
        class="mb-6"
      />
      <a class="mt-auto font-mono text-[13px] text-[#ffab82] hover:underline" :href="'mailto:' + email">{{
        email
      }}</a>
    </div>
    <div
      class="rounded-xl bg-[#121114b8] p-[15px] backdrop-blur-[15px] min-[761px]:p-[21px_22px_14px] min-[761px]:rounded-[0_0_13px_13px] shadow-[0_0_0_1px_#ffffff21,0_10px_22px_#0004,inset_0_-1px_#ffffff12] focus-within:ring-1 focus-within:ring-[#ff986b99]"
    >
      <label for="project-note">{{ tr ? 'Merhaba Erviox,' : 'Hello Erviox,' }}</label>
      <textarea
        class="block w-full resize-y scroll-mt-32 min-h-[76px] max-h-[220px] mt-[7px] mb-3 leading-[1.45] text-white caret-[#ff8247] placeholder:text-[#ede4dfb8] focus:outline-none"
        id="project-note"
        v-model="message"
        :placeholder="placeholder"
        rows="3"
        maxlength="500"
        :aria-label="tr ? 'Proje notunuz' : 'Project note'"
        aria-describedby="draft-help"
      />
      <div class="flex flex-wrap items-center justify-between gap-2 text-xs text-[#cec6c2]">
        <button
          class="grid size-9 cursor-pointer place-items-center rounded-[9px] hover:bg-white/8"
          v-if="!message"
          type="button"
          :aria-label="tr ? 'Başka örnek göster' : 'Show another example'"
          :title="tr ? 'Başka örnek göster' : 'Show another example'"
          @click="sample = (sample + 1) % examples.length"
        >
          <Icon name="solar:restart-bold" size="19" />
        </button>
        <code v-else>{{ message.length }}/500</code>
        <WhatsAppButton :href="whatsapp" />
      </div>
      <div class="mt-3 text-xs text-[#cec6c2]" id="draft-help">
        <a
          v-if="!whatsapp"
          :href="mailto"
          class="inline-flex items-center gap-1.5 py-1 text-sm text-white underline-offset-4 hover:underline"
          ><Icon name="solar:letter-bold" aria-hidden="true" />{{ copy.send }}</a
        >
        <span v-else>{{ copy.whatsappInfo }}</span>
      </div>
    </div>
  </section>
</template>
