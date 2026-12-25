<script setup lang="ts">
import { cookieCopy } from '~/data/cookies'
import { legalDocs, legalPath } from '~/data/legal'

const { locale } = useI18n()
const t = computed(() => cookieCopy[locale.value])
const { externalImages, settingsOpen } = useCookiePreferences()
const choice = useCookie<string | null>('erviox_media_v1', {
  maxAge: 180 * 86400,
  path: '/',
  sameSite: 'lax',
  secure: import.meta.client && location.protocol === 'https:',
})
const ready = ref(false)
const dismissed = ref(false)
const draft = ref(false)
const panel = ref<HTMLDialogElement>()
onMounted(() => {
  externalImages.value = choice.value === 'allow' ? true : choice.value === 'deny' ? false : null
  ready.value = true
})
watch(choice, (value) => {
  externalImages.value = value === 'allow' ? true : value === 'deny' ? false : null
})
watch(settingsOpen, (open) => {
  if (open) {
    draft.value = externalImages.value === true
    panel.value?.showModal()
  }
})
function save(allow: boolean) {
  externalImages.value = allow
  choice.value = allow ? 'allow' : 'deny'
  panel.value?.close()
}
</script>
<template>
  <aside
    v-if="ready && externalImages === null && !dismissed && !settingsOpen"
    aria-labelledby="cookie-title"
    class="fixed z-50 bottom-[max(1rem,env(safe-area-inset-bottom))] left-4 max-h-[80dvh] w-[calc(100%-2rem)] max-w-[410px] overflow-y-auto rounded-3xl border border-white/15 bg-[#101115]/95 p-5 text-sm text-mist shadow-[0_18px_60px_#0009,inset_0_1px_0_#ffffff20] backdrop-blur-2xl sm:bottom-8 sm:left-8"
  >
    <div class="flex items-center gap-2">
      <Icon name="solar:shield-check-bold" size="21" class="text-orange-400" />
      <h2 id="cookie-title" class="font-display text-lg font-semibold tracking-tight">{{ t.title }}</h2>
      <button
        class="ml-auto cursor-pointer text-xs text-zinc-300 underline underline-offset-4 hover:text-white"
        @click="settingsOpen = true"
      >
        {{ t.customize }}
      </button>
      <button
        class="grid size-8 shrink-0 cursor-pointer place-items-center text-muted hover:text-white"
        :aria-label="t.close"
        @click="dismissed = true"
      >
        <Icon name="solar:close-circle-bold" size="20" />
      </button>
    </div>
    <p class="my-4 leading-relaxed text-zinc-300">
      {{ t.text }}
      <NuxtLink
        class="underline underline-offset-4 hover:text-white"
        :to="legalPath(legalDocs[2], locale)"
        @click="dismissed = true"
        >{{ t.policy }}</NuxtLink
      >
    </p>
    <div class="grid grid-cols-2 gap-2">
      <button
        v-for="allow in [false, true]"
        :key="String(allow)"
        class="min-h-11 cursor-pointer rounded-xl border border-white/10 bg-white/7 px-2 py-2 text-[13px] font-medium hover:bg-white/15 focus-visible:outline-brand"
        @click="save(allow)"
      >
        {{ allow ? t.allow : t.deny }}
      </button>
    </div>
  </aside>
  <dialog
    ref="panel"
    aria-labelledby="preferences-title"
    class="m-auto max-h-[90dvh] w-[min(92%,440px)] overflow-y-auto rounded-3xl border border-white/15 bg-[#121316] p-6 text-sm text-mist shadow-2xl backdrop:bg-black/65 backdrop:backdrop-blur-sm"
    @close="settingsOpen = false"
  >
    <header class="flex items-center justify-between">
      <h2 id="preferences-title" class="font-display text-xl font-semibold">{{ t.title }}</h2>
      <button
        :aria-label="t.close"
        class="grid size-10 cursor-pointer place-items-center rounded-full text-muted hover:text-white"
        @click="panel?.close()"
      >
        <Icon name="solar:close-circle-bold" size="25" />
      </button>
    </header>
    <div class="my-5 border-y border-white/10 py-5">
      <div class="flex justify-between font-medium">
        {{ t.required }}<span class="text-xs text-muted">{{ t.active }}</span>
      </div>
      <p class="mt-2 leading-relaxed text-muted">{{ t.remember }}</p>
    </div>
    <label class="flex min-h-10 cursor-pointer items-center justify-between font-medium"
      >{{ t.media }}
      <input
        v-model="draft"
        type="checkbox"
        role="switch"
        aria-describedby="media-details"
        class="h-6 w-11 cursor-pointer appearance-none rounded-full bg-zinc-600 p-1 checked:bg-brand after:block after:size-4 after:rounded-full after:bg-white after:motion-safe:transition-transform checked:after:translate-x-5 forced-colors:appearance-auto"
      />
    </label>
    <p id="media-details" class="mt-1 leading-relaxed text-muted">{{ t.detail }}</p>
    <button
      class="mt-6 min-h-11 w-full cursor-pointer rounded-xl bg-white font-medium text-black hover:bg-zinc-200"
      @click="save(draft)"
    >
      {{ t.save }}
    </button>
  </dialog>
</template>
