<script setup lang="ts">
import EdgeLight from '~/components/ui/EdgeLight.vue'
import FaqAccordion from '~/components/shared/FaqAccordion.vue'
import { faq } from '~/data/faq'
import { support } from '~/data/support'
import { contactPath } from '~/data/contact'
import { services, servicePath } from '~/data/services'
const props = defineProps<{ home: boolean }>()
const { locale } = useI18n()
const route = useRoute()
const t = computed(() => support[locale.value])
const questions = computed(() => faq[locale.value])
const service = services.find((item) => servicePath(item, locale.value) === route.path)
const meeting = computed(() => contactPath[locale.value] + (service ? '?service=' + service.en.slug : ''))
const { whatsapp, email, mailto } = useContactLinks(() => {
  if (!service) return ''
  const name = service[locale.value].name
  return locale.value === 'tr' ? name + ' ' + t.value.context : t.value.context + ' ' + name + '.'
})
const phone = useRuntimeConfig().public.contactPhone.replace(/[\s()+-]/g, '')
const dialog = ref<HTMLDialogElement>()
const heading = ref<HTMLElement>()
const visible = ref(false)
const opened = ref(false)
const view = ref<'menu' | 'faq' | 'ai'>('menu')
const answer = ref<{ question: string; answer: string }>()
const links = computed(() => [
  { label: t.value.meet, detail: t.value.brief, icon: 'solar:calendar-bold', href: meeting.value },
  ...(whatsapp.value
    ? [{ label: 'WhatsApp', detail: t.value.chat, icon: 'fa6-brands:whatsapp', href: whatsapp.value }]
    : []),
  ...(/^[1-9]\d{7,14}$/.test(phone)
    ? [{ label: t.value.call, detail: '+' + phone, icon: 'solar:phone-bold', href: 'tel:+' + phone }]
    : []),
  { label: t.value.mail, detail: email, icon: 'solar:letter-bold', href: mailto.value },
])
let observer: IntersectionObserver | undefined
onMounted(() => {
  const hero = props.home ? document.getElementById('home') : null
  const footer = document.getElementById('footer')
  const update = () => {
    visible.value =
      (!hero || hero.getBoundingClientRect().bottom <= 0) &&
      (!footer || footer.getBoundingClientRect().top >= window.innerHeight)
  }
  observer = new IntersectionObserver(update)
  if (hero) observer.observe(hero)
  if (footer) observer.observe(footer)
  update()
})
onBeforeUnmount(() => {
  observer?.disconnect()
  dialog.value?.close()
})
function show() {
  opened.value = true
  dialog.value?.showModal()
}
function change(next: 'menu' | 'faq' | 'ai') {
  view.value = next
  answer.value = undefined
  nextTick(() => heading.value?.focus())
}
function reset() {
  opened.value = false
  view.value = 'menu'
  answer.value = undefined
}
</script>
<template>
  <Transition
    enter-active-class="motion-safe:transition motion-safe:duration-300"
    leave-active-class="motion-safe:transition"
    enter-from-class="opacity-0 translate-y-3"
    leave-to-class="opacity-0 translate-y-3"
  >
    <button
      v-if="visible"
      type="button"
      class="fixed right-5 bottom-[calc(1.25rem+env(safe-area-inset-bottom))] z-40 grid size-14 cursor-pointer place-items-center rounded-[20px] border border-white/15 bg-gradient-to-br from-zinc-700/90 to-black/85 text-white shadow-[0_8px_32px_#0009,inset_0_1px_0_#ffffff30] backdrop-blur-xl hover:text-orange-300 focus-visible:outline-brand sm:right-8 sm:bottom-8"
      :aria-label="t.open"
      aria-haspopup="dialog"
      :aria-expanded="opened"
      @click="show"
    >
      <EdgeLight /><Icon name="solar:chat-round-dots-bold" size="27" aria-hidden="true" />
    </button>
  </Transition>
  <dialog
    ref="dialog"
    aria-labelledby="support-title"
    class="fixed inset-auto right-0 bottom-0 m-0 max-h-[90dvh] w-full max-w-none flex-col overflow-hidden rounded-t-[28px] border border-white/15 bg-[#101115]/95 text-mist shadow-[0_20px_80px_#000a,inset_0_1px_0_#ffffff20] backdrop-blur-2xl open:flex backdrop:bg-black/40 sm:right-8 sm:bottom-8 sm:w-[390px] sm:rounded-[28px] sm:backdrop:bg-black/15 motion-safe:transition-[opacity,translate] motion-safe:duration-300 starting:translate-y-4 starting:opacity-0"
    @close="reset"
    @click.self="dialog?.close()"
  >
    <header
      class="relative isolate flex shrink-0 items-center gap-3 overflow-hidden border-b border-white/10 bg-[radial-gradient(ellipse_at_top_left,#ff510032,transparent_72%)] p-5"
    >
      <div
        aria-hidden="true"
        class="pointer-events-none absolute inset-0 -z-10 bg-[url('/blog-orbit.png')] bg-cover bg-center opacity-40"
      ></div>
      <button
        v-if="view !== 'menu'"
        type="button"
        class="grid size-10 shrink-0 cursor-pointer place-items-center rounded-xl bg-white/7 hover:bg-white/15"
        :aria-label="t.back"
        @click="change('menu')"
      >
        <Icon name="solar:arrow-left-bold" size="20" />
      </button>
      <div class="flex-1">
        <div class="mb-1 flex items-center gap-2 text-xs font-medium text-zinc-300">
          <img src="/erviox.svg" width="16" height="16" alt="" />Erviox
        </div>
        <h2
          id="support-title"
          ref="heading"
          tabindex="-1"
          class="font-display text-xl font-semibold tracking-tight outline-none"
        >
          {{ view === 'menu' ? t.title : view === 'faq' ? questions.label : 'Erviox AI · ' + t.preview }}
        </h2>
      </div>
      <button
        type="button"
        autofocus
        class="grid size-10 shrink-0 cursor-pointer place-items-center rounded-full text-zinc-400 hover:text-white"
        :aria-label="t.close"
        @click="dialog?.close()"
      >
        <Icon name="solar:close-circle-bold" size="26" />
      </button>
    </header>
    <div
      :key="view"
      class="overflow-y-auto overscroll-contain p-4 pb-[max(1rem,env(safe-area-inset-bottom))]"
    >
      <div
        v-if="view === 'menu'"
        class="grid gap-2 [&>a]:flex [&>button]:flex [&>*]:w-full [&>*]:cursor-pointer [&>*]:items-center [&>*]:gap-3 [&>*]:rounded-2xl [&>*]:border [&>*]:border-white/8 [&>*]:bg-white/3 [&>*]:p-3 [&>*]:text-left [&>*:hover]:bg-white/8 [&_small]:block [&_small]:text-xs [&_small]:text-muted [&_strong]:text-sm [&_strong]:font-medium [&_.tile]:grid [&_.tile]:size-10 [&_.tile]:shrink-0 [&_.tile]:place-items-center [&_.tile]:rounded-xl [&_.tile]:bg-white/6"
      >
        <button type="button" @click="change('ai')">
          <span class="tile text-orange-400"><Icon name="solar:stars-bold" size="21" /></span
          ><span
            ><strong>Erviox AI</strong>
            <span class="rounded-full bg-brand/10 px-2 py-1 text-[10px] text-orange-300">{{ t.preview }}</span
            ><small>{{ t.assistant }}</small></span
          ><Icon name="solar:alt-arrow-right-bold" class="ml-auto text-muted" />
        </button>
        <button type="button" @click="change('faq')">
          <span class="tile"><Icon name="solar:question-circle-bold" size="21" /></span
          ><span
            ><strong>{{ questions.label }}</strong
            ><small>{{ t.faq }}</small></span
          ><Icon name="solar:alt-arrow-right-bold" class="ml-auto text-muted" />
        </button>
        <a
          v-for="link in links"
          :key="link.label"
          :href="link.href"
          :target="link.href.startsWith('https:') ? '_blank' : undefined"
          rel="noopener noreferrer"
          @click="dialog?.close()"
          ><span class="tile"><Icon :name="link.icon" size="20" /></span
          ><span class="min-w-0 break-words"
            ><strong>{{ link.label }}</strong
            ><small>{{ link.detail }}</small></span
          ><Icon name="solar:arrow-right-up-bold" class="ml-auto shrink-0 text-muted"
        /></a>
      </div>
      <FaqAccordion v-else-if="view === 'faq'" :items="questions.items" compact />
      <div v-else class="grid gap-3 text-sm leading-relaxed">
        <p class="rounded-2xl rounded-tl-sm bg-white/6 p-4">{{ t.intro }}</p>
        <div aria-live="polite" class="grid gap-3">
          <template v-if="answer"
            ><p class="ml-8 justify-self-end rounded-2xl rounded-tr-sm bg-brand/15 px-4 py-3 text-orange-100">
              {{ answer.question }}
            </p>
            <p class="rounded-2xl rounded-tl-sm bg-white/6 p-4">{{ answer.answer }}</p></template
          >
        </div>
        <button v-if="answer" class="cursor-pointer text-orange-300" @click="answer = undefined">
          {{ t.more }}
        </button>
        <template v-else
          ><button
            v-for="item in questions.items.slice(0, 3)"
            :key="item.question"
            class="cursor-pointer rounded-xl border border-white/10 px-4 py-3 text-left hover:bg-white/5"
            @click="answer = item"
          >
            {{ item.question }}
          </button></template
        >
        <a :href="meeting" class="rounded-xl bg-white py-3 text-center font-medium text-black">{{ t.ask }}</a>
      </div>
    </div>
  </dialog>
</template>
