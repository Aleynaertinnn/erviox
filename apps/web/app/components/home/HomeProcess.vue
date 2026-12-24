<script setup lang="ts">
import SectionHeading from '~/components/ui/SectionHeading.vue'
import { sectionHeadings } from '~/data/sectionHeadings'
import EdgeLight from '../ui/EdgeLight.vue'
import ProcessPreview from './process/ProcessPreview.vue'

const { locale } = useI18n()
const tr = computed(() => locale.value === 'tr')
const icons = [
  'solar:compass-bold',
  'solar:route-bold',
  'solar:pen-new-square-bold',
  'solar:graph-up-bold',
  'solar:headphones-round-bold',
]
const steps = computed<[string, string][]>(() =>
  tr.value
    ? [
        ['Sizi tanıyoruz', 'Markanızı, hedeflerinizi ve müşterilerinizi tanımak için önce sizi dinliyoruz.'],
        [
          'Yol haritasını oluşturuyoruz',
          'Projenin kapsamını, kullanacağımız teknolojileri ve teslim takvimini birlikte belirliyoruz.',
        ],
        [
          'Tasarlıyor ve geliştiriyoruz',
          'Markanıza özel bir arayüz tasarlıyor, ürünlerinizi sergileyeceğiniz ve siparişlerinizi yöneteceğiniz mağazayı geliştiriyoruz.',
        ],
        [
          'Her detayı test ediyoruz',
          'Ürün seçiminden ödemeye kadar her adımı farklı cihazlarda deniyor, hız ve güvenlik kontrollerini tamamlıyoruz.',
        ],
        [
          'Yayına alıyoruz',
          'Mağazanızı açıyor, paneli kullanmayı gösteriyor ve yayından sonra da teknik destek sağlıyoruz.',
        ],
      ]
    : [
        [
          'Getting to know you',
          'We listen to understand your brand, your goals and the people you want to reach.',
        ],
        [
          'Planning the project',
          'Together we define the scope, choose the technology and agree on a delivery schedule.',
        ],
        [
          'Design and development',
          'We design a storefront that reflects your brand and build the tools you need to manage products and orders.',
        ],
        [
          'Testing every detail',
          'We test the journey from product selection to payment across devices and check speed and security.',
        ],
        [
          'Launch and support',
          'We launch your store, show you how to manage it and provide ongoing technical support.',
        ],
      ],
)
const durations = [18, 10, 16, 15, 19]
const elapsed = ref(0)
const progress = computed(() => elapsed.value / durations[current.value]!)
const reduced = ref(false)
const hidden = ref(false)
const manual = ref(false)
const current = ref(0)
const stage = ref<HTMLElement>()
const paused = ref(true)
const visible = ref(false)
const buttons = ref<HTMLButtonElement[]>([])
function choose(i: number) {
  manual.value = true
  current.value = i
  elapsed.value = reduced.value ? durations[i]! : 0
  paused.value = reduced.value
}
function navigate(i: number) {
  choose((i + icons.length) % icons.length)
  buttons.value[current.value]?.focus()
}
let dispose: (() => void) | undefined
onMounted(() => {
  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  const stop = () => {
    reduced.value = motion.matches
    paused.value = motion.matches
    if (motion.matches) elapsed.value = durations[current.value]!
  }
  const visibility = () => {
    hidden.value = document.hidden
  }
  stop()
  visibility()
  document.addEventListener('visibilitychange', visibility)
  const observer = new IntersectionObserver(
    ([entry]) => {
      visible.value = (entry?.intersectionRatio ?? 0) >= 0.35
    },
    { threshold: 0.35 },
  )
  if (stage.value) observer.observe(stage.value)
  motion.addEventListener('change', stop)
  dispose = () => {
    observer.disconnect()
    document.removeEventListener('visibilitychange', visibility)
    motion.removeEventListener('change', stop)
  }
})
function toggle() {
  manual.value = false
  if (progress.value >= 1) elapsed.value = 0
  paused.value = !paused.value
}
watch([paused, visible, hidden], ([stopped, onscreen, background], _, cleanup) => {
  if (stopped || !onscreen || background) return
  let last = performance.now()
  const timer = setInterval(() => {
    const now = performance.now()
    elapsed.value = Math.min(durations[current.value]!, elapsed.value + (now - last) / 1000)
    last = now
    if (progress.value < 1) return
    if (manual.value) {
      paused.value = true
      return
    }
    elapsed.value = 0
    current.value = (current.value + 1) % icons.length
  }, 50)
  cleanup(() => clearInterval(timer))
})
onUnmounted(() => dispose?.())
</script>

<template>
  <section
    class="text-center py-9 min-[651px]:pt-[90px] min-[651px]:pb-[110px]"
    id="process"
    aria-labelledby="process-title"
  >
    <SectionHeading id="process-title" v-bind="sectionHeadings[locale].process" class="mb-10 sm:mb-16" />
    <div
      ref="stage"
      class="relative p-2 max-[651px]:p-1 bg-[#131316] rounded-[19px] shadow-[0_0_0_1px_#ffffff12,inset_0_1px_2px_#ffffff20,0_0_60px_#a1a1aa12,0_0_120px_#98989f0d]"
    >
      <div
        class="relative isolate grid grid-rows-[44px_1fr_116px] h-[clamp(520px,54vw,722px)] overflow-hidden border border-white/7 rounded-xl bg-[#09090b] bg-[radial-gradient(ellipse_65%_72%_at_50%_45%,#343439_0%,#19191d_52%,transparent_100%)] after:absolute after:inset-0 after:-z-10 after:opacity-55 after:[background:radial-gradient(#ffffff75_.65px,transparent_1px)_10px_12px/89px_117px,radial-gradient(#d4d4d866_.8px,transparent_1px)_32px_41px/151px_93px]"
      >
        <div
          class="flex items-center gap-3 pl-5 pr-3.5 text-[#dedee2] text-[13px] max-[651px]:text-[11px] max-[651px]:gap-1.5 max-[651px]:pl-3 max-[651px]:pr-1.5"
        >
          <img src="/erviox.svg" alt="" width="18" height="18" /> Erviox Workspace
          <span class="text-xs text-[#a9a9b1] max-[651px]:hidden">{{
            tr ? 'Örnek proje' : 'Sample project'
          }}</span>
          <code class="ml-auto text-[#a9a9b1] text-xs max-[651px]:text-[10px] whitespace-nowrap"
            >0{{ current + 1 }} / 05</code
          >
          <button
            class="grid size-[34px] place-items-center rounded-[10px] cursor-pointer hover:bg-white/8"
            :aria-label="paused ? (tr ? 'Oynat' : 'Play') : tr ? 'Duraklat' : 'Pause'"
            @click="toggle"
          >
            <Icon :name="paused ? 'solar:play-bold' : 'solar:pause-bold'" size="15" />
          </button>
        </div>
        <div class="relative grid place-items-center min-h-0">
          <Transition
            enter-active-class="motion-safe:transition motion-safe:duration-450"
            leave-active-class="motion-safe:transition motion-safe:duration-320"
            enter-from-class="opacity-0 translate-y-4 scale-97"
            leave-to-class="opacity-0 -translate-y-3 scale-98"
          >
            <ProcessPreview :key="current" :step="current" :progress="progress" :label="steps[current]![0]" />
          </Transition>
        </div>
        <div
          class="group/dock flex items-center m-auto gap-2.5 p-2 bg-[#101013db] backdrop-blur-xl rounded-panel shadow-[inset_0_1px_1px_#ffffff29,0_0_0_1px_#ffffff15,0_8px_20px_#0009] max-[651px]:gap-1.5 max-[651px]:p-1.5"
          role="group"
          :aria-label="tr ? 'Proje aşamaları' : 'Project stages'"
        >
          <button
            class="group relative grid place-items-center cursor-pointer [--light-radius:16px] size-[54px] rounded-2xl text-[#bcbcc3] bg-[linear-gradient(#29292e,#19191c)] shadow-[inset_0_1px_1px_#ffffff20,0_3px_9px_#0005] [&:is([aria-pressed=true],:hover,:focus-visible)]:bg-[linear-gradient(145deg,#53535b,#29292f)] [&:is([aria-pressed=true],:hover,:focus-visible)]:-translate-y-1.5 [&:is([aria-pressed=true],:hover,:focus-visible)]:scale-116 [&:is([aria-pressed=true],:hover,:focus-visible)]:text-[#fafafa] motion-safe:transition motion-safe:duration-300 max-[651px]:[--light-radius:12px] max-[651px]:w-[clamp(39px,12vw,48px)] max-[651px]:h-11 max-[651px]:rounded-xl"
            v-for="([label], i) in steps"
            :key="i"
            ref="buttons"
            :aria-label="label"
            :aria-pressed="current === i"
            aria-controls="process-description"
            @click="choose(i)"
            @keydown.right.prevent="navigate(i + 1)"
            @keydown.left.prevent="navigate(i - 1)"
          >
            <Icon :name="icons[i]!" size="23" />
            <EdgeLight v-if="current === i && !reduced" :progress="progress" />
            <span
              class="absolute bottom-[calc(100%+6px)] py-[5px] px-[9px] rounded-[7px] bg-[#18181c] text-white text-[11px] font-medium pointer-events-none whitespace-nowrap motion-safe:transition-opacity opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 group-aria-pressed:opacity-100 group-has-[:hover]/dock:group-[:not(:hover)]:opacity-0 max-[651px]:group-first:left-0 max-[651px]:group-last:right-0 max-[651px]:group-nth-4:-right-4"
              >{{ label }}</span
            >
          </button>
        </div>
      </div>
    </div>
    <p
      class="max-w-[570px] mt-7 mx-auto text-base text-muted leading-[1.55] min-h-[5em] text-balance"
      id="process-description"
      :aria-live="paused ? 'polite' : 'off'"
    >
      <strong class="text-[#f5f5f7] font-[550]">{{ steps[current]![0] }}.</strong> {{ steps[current]![1] }}
    </p>
  </section>
</template>
