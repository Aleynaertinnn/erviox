<script setup lang="ts">
import { legalDocs, legalPath } from '~/data/legal'
import ModulePicker from '~/components/services/software/ModulePicker.vue'
import { packageCopy } from '~/data/webPackages'
import FaqAccordion from '~/components/shared/FaqAccordion.vue'
import SectionHeading from '~/components/ui/SectionHeading.vue'
import { contactFaq } from '~/data/contactFaq'
import PageHero from '~/components/shared/PageHero.vue'
import ContactVisual from '~/components/illustrations/ContactVisual.vue'
import WhatsAppButton from '~/components/ui/WhatsAppButton.vue'
import SiteButton from '~/components/ui/SiteButton.vue'
import { services } from '~/data/services'
import { contactPath } from '~/data/contact'
import DirectContact from '~/components/contact/DirectContact.vue'
import ContactFlow from '~/components/contact/ContactFlow.vue'
import BriefReview from '~/components/contact/BriefReview.vue'
const { locale } = useI18n()
const { modules, packages, step, t, selected, unsure, answers, questions, plan, profile, groups, summary } =
  useProjectBrief()
const heading = ref<HTMLElement>()
const {
  copy,
  mailto: draftMail,
  whatsapp: draftWhatsApp,
} = useContactLinks(() => (step.value === 5 ? summary.value : ''))
const editing = ref(false)
async function changeStep(next: number) {
  step.value = next
  if (next === 5) editing.value = false
  await nextTick()
  heading.value?.focus()
}
function editStep(target: number) {
  editing.value = true
  changeStep(target)
}
function advance() {
  if (step.value === 5 || !questions.value.length) return
  changeStep(editing.value && step.value !== 1 ? 5 : step.value + 1)
}
usePageSeo(() => ({
  title: copy.value.title + ' — Erviox',
  description: copy.value.description,
  path: (lang) => contactPath[lang],
}))
</script>
<template>
  <main id="contact">
    <PageHero :compact="step > 1" :title="copy.heroTitle" :description="copy.intro">
      <template #visual><ContactVisual /></template>

      <section
        class="relative mt-8 w-full max-w-[820px] rounded-[26px] border border-white/10 bg-[linear-gradient(145deg,#21212599,#101114d9_58%,#16161acc)] p-5 text-left shadow-[inset_0_1px_1px_#ffffff24,0_20px_60px_#0005] backdrop-blur-2xl sm:p-8"
      >
        <div
          aria-hidden="true"
          class="absolute inset-x-[20%] -top-px h-px bg-linear-to-r from-transparent via-[#ff9966] to-transparent shadow-[0_0_24px_2px_#ff51001c]"
        ></div>
        <div class="mb-4 flex items-center gap-4">
          <p class="font-mono text-xs text-muted">
            <span class="text-mist">0{{ step }}</span> / 05 · {{ t.steps[step - 1] }}
          </p>
          <div aria-hidden="true" class="h-0.5 flex-1 rounded-full bg-white/10">
            <div
              class="relative h-full rounded-full bg-linear-to-r from-brand/50 via-brand via-90% to-white motion-safe:transition-[width] motion-safe:duration-500"
              :style="{ width: step * 20 + '%' }"
            >
              <span
                class="absolute top-1/2 right-0 size-1 -translate-y-1/2 rounded-full bg-white shadow-[0_0_8px_2px_#ff5100]"
              ></span>
            </div>
          </div>
        </div>
        <h2
          ref="heading"
          tabindex="-1"
          class="scroll-mt-28 text-balance font-display text-[clamp(24px,2.5vw,32px)] leading-[1.08] font-semibold tracking-[-.045em] outline-none"
        >
          <span class="sr-only">{{ step }} / 5. </span>{{ step === 1 ? copy.select : t.titles[step - 2] }}
        </h2>
        <form
          @submit.prevent="advance"
          class="[&_input:not([type=checkbox],[type=radio])]:bg-white/4 [&_textarea]:bg-white/4"
        >
          <div :key="step" class="motion-safe:animate-appear">
            <template v-if="step === 1">
              <p class="mt-2 text-sm text-muted">{{ copy.hint }}</p>
              <div class="my-5 grid gap-3 sm:grid-cols-2">
                <label
                  v-for="service in services"
                  :key="service.en.slug"
                  class="flex cursor-pointer items-center gap-3 rounded-2xl border border-white/10 bg-white/4 px-4 py-4 shadow-[inset_0_1px_1px_#ffffff12] hover:bg-white/7 has-checked:border-brand/60 has-checked:bg-brand/8 has-focus-visible:outline-2"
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
              </div>
              <label
                v-for="pkg in packages.filter((item) => selected.includes(item.id) && !unsure)"
                :key="pkg.id"
                class="mb-4 flex flex-wrap items-center gap-3 text-sm"
                >{{ pkg.choice }}
                <select
                  v-model="pkg.value"
                  class="rounded-xl border border-white/15 bg-[#191a1e] p-3 text-white outline-brand"
                >
                  <option value="">{{ packageCopy[locale].none }}</option>
                  <option v-for="name in pkg.names" :key="name" :value="name">{{ name }}</option>
                </select></label
              >
              <div class="flex flex-wrap items-center justify-between gap-3">
                <label class="flex min-h-11 cursor-pointer items-center gap-3 text-sm text-muted"
                  ><input
                    type="checkbox"
                    class="size-4 accent-brand"
                    v-model="unsure"
                    @change="selected = []"
                  />{{ copy.unsure }}</label
                >
              </div>
            </template>
            <div v-else-if="step === 2" class="mt-5 grid gap-5">
              <ModulePicker v-if="selected.includes('custom-software') && !unsure" v-model="modules" />
              <label v-for="q in questions" :key="q.id" class="grid gap-2 text-sm">
                <span class="text-muted">{{ q.label }} · {{ t.optional }}</span>
                {{ q.prompt }}
                <textarea
                  v-model="answers[q.id]"
                  rows="3"
                  maxlength="300"
                  class="rounded-xl border border-white/10 p-4 text-base outline-brand"
                />
              </label>
            </div>
            <div v-else-if="step === 3" class="mt-6 grid gap-3">
              <label class="grid gap-2"
                >{{ t.budget }}
                <input
                  v-model.trim="plan.budget"
                  :disabled="plan.later"
                  required
                  pattern=".*\S.*"
                  maxlength="60"
                  :placeholder="t.amount"
                  class="rounded-xl border border-white/10 p-3 outline-brand disabled:opacity-40"
                />
              </label>
              <label class="flex cursor-pointer items-center gap-2 text-sm text-muted"
                ><input v-model="plan.later" type="checkbox" class="size-4 accent-brand" />{{
                  t.later
                }}</label
              >
              <fieldset class="mt-4 grid gap-3 sm:grid-cols-2">
                <legend class="mb-3">{{ t.time }}</legend>
                <label
                  v-for="(time, i) in t.times"
                  :key="i"
                  class="flex cursor-pointer items-center gap-3 rounded-xl border border-white/10 bg-white/4 p-4 text-sm has-checked:border-brand/60 has-checked:bg-brand/8"
                >
                  <input
                    v-model="plan.time"
                    type="radio"
                    name="time"
                    required
                    :value="i"
                    class="accent-brand"
                  />{{ time }}</label
                >
              </fieldset>
            </div>
            <div
              v-else-if="step === 4"
              class="mt-6 grid gap-5 text-sm sm:grid-cols-2 [&_label]:grid [&_label]:gap-2 [&_input]:rounded-xl [&_input]:border [&_input]:border-white/10 [&_input]:p-3 [&_input]:text-base [&_input]:outline-brand"
            >
              <p class="text-sm leading-relaxed text-muted sm:col-span-2">
                {{
                  locale === 'tr'
                    ? 'Bilgilerinizi paylaşmadan önce inceleyin'
                    : 'Before sharing your details, review'
                }}
                <a
                  target="_blank"
                  rel="noopener"
                  class="text-white underline underline-offset-4"
                  :href="legalPath(legalDocs[1], locale)"
                  >{{ legalDocs[1][locale].title }}</a
                >
              </p>
              <label
                >{{ t.name
                }}<input
                  v-model.trim="profile.name"
                  autocomplete="name"
                  required
                  pattern=".*\S.*"
                  maxlength="80"
              /></label>
              <label
                >{{ t.company }} · {{ t.optional
                }}<input v-model.trim="profile.company" autocomplete="organization" maxlength="90"
              /></label>
              <fieldset class="flex flex-wrap items-center gap-x-5 gap-y-2 sm:col-span-2">
                <legend class="mb-3 text-muted">{{ t.channel }}</legend>
                <label
                  v-for="channel in ['call', 'whatsapp', 'email'] as const"
                  :key="channel"
                  class="cursor-pointer grid-flow-col items-center py-2"
                >
                  <input
                    v-model="profile.channel"
                    name="reply"
                    type="radio"
                    :value="channel"
                    class="accent-brand"
                  />{{ t[channel] }}</label
                >
              </fieldset>
              <label v-if="profile.channel !== 'email'" class="sm:col-span-2"
                >{{ t.phone
                }}<input
                  v-model.trim="profile.phone"
                  type="tel"
                  autocomplete="tel"
                  required
                  pattern="\+?[0-9](?:[ \(\)\-]*[0-9]){7,14}"
                  maxlength="28"
              /></label>
              <label v-else class="sm:col-span-2"
                >{{ t.email
                }}<input
                  v-model.trim="profile.email"
                  type="email"
                  required
                  autocomplete="email"
                  maxlength="150"
              /></label>
              <fieldset
                v-if="profile.channel === 'call'"
                class="grid gap-3 sm:col-span-2 sm:grid-cols-2 motion-safe:animate-appear"
              >
                <legend class="mb-3 text-muted">{{ t.callTime }}</legend>
                <label
                  v-for="(label, slot) in t.callSlots"
                  :key="slot"
                  class="cursor-pointer grid-flow-col items-center justify-start rounded-xl border border-white/10 bg-white/4 p-3 hover:bg-white/7 has-checked:border-brand/60 has-checked:bg-brand/8"
                >
                  <input
                    v-model="profile.callSlot"
                    name="call-time"
                    type="radio"
                    :value="slot"
                    class="accent-brand"
                  />{{ label }}
                </label>
              </fieldset>
            </div>
            <BriefReview v-else :groups="groups" :summary="summary" @edit="editStep" />
          </div>
          <div class="mt-5 flex flex-wrap items-center justify-between gap-4">
            <button
              v-if="step > 1"
              type="button"
              class="flex min-h-11 cursor-pointer items-center gap-2 text-sm text-muted hover:text-white"
              @click="changeStep(step - 1)"
            >
              <Icon name="solar:arrow-left-bold" aria-hidden="true" />{{ t.back }}
            </button>
            <SiteButton v-if="step < 5" type="submit" class="ml-auto" :disabled="!questions.length"
              >{{ step === 4 || (editing && step !== 1) ? t.steps[4] : copy.next
              }}<Icon name="solar:arrow-right-bold" aria-hidden="true"
            /></SiteButton>
            <template v-else>
              <WhatsAppButton v-if="draftWhatsApp" :href="draftWhatsApp" />
              <SiteButton :href="draftMail"
                ><Icon name="solar:letter-bold" aria-hidden="true" />{{ copy.send }}</SiteButton
              >
            </template>
          </div>
        </form>
      </section>
    </PageHero>
    <DirectContact />
    <ContactFlow />
    <section aria-labelledby="contact-faq-title" class="mx-auto grid w-[92%] max-w-[820px] gap-8 pt-10 pb-24">
      <SectionHeading id="contact-faq-title" :title="contactFaq[locale].title" />
      <FaqAccordion :items="contactFaq[locale].items" compact />
    </section>
  </main>
</template>
