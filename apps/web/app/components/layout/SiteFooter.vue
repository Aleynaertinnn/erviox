<script setup lang="ts">
import { cookieCopy } from '~/data/cookies'
import { legalDocs, legalPath } from '~/data/legal'
import { blogIndexPath } from '~/data/blog'
import WhatsAppButton from '~/components/ui/WhatsAppButton.vue'
import { contactPath } from '~/data/contact'
import { about } from '~/data/about'
import FooterWordmark from './FooterWordmark.vue'
import { services, servicePath } from '~/data/services'
import { footerCopy, socialLinks } from '~/data/footer'

const { email, whatsapp } = useContactLinks()
const { settingsOpen } = useCookiePreferences()
const { locale } = useI18n()
const copy = computed(() => footerCopy[locale.value])
const languageLink = useLanguageLink()
const year = new Date().getUTCFullYear()
const groups = computed(() => [
  {
    title: copy.value.services,
    links: services.map((service) => ({
      href: servicePath(service, locale.value),
      label: service[locale.value].name,
      icon: service.icon,
    })),
  },
  {
    title: copy.value.explore,
    links: [
      { href: '/' + locale.value + '#about', label: about[locale.value].nav, icon: 'solar:layers-bold' },
      { href: '/' + locale.value + '#process', label: copy.value.process, icon: 'solar:route-bold' },
      { href: '/' + locale.value + '#faq', label: copy.value.faq, icon: 'solar:question-circle-bold' },
      { href: blogIndexPath(locale.value), label: 'Blog', icon: 'solar:book-2-bold' },
      { href: contactPath[locale.value], label: copy.value.contact, icon: 'solar:chat-round-dots-bold' },
    ],
  },
])
</script>

<template>
  <footer id="footer" class="relative isolate overflow-hidden text-sm text-muted">
    <div class="mx-auto w-[90%] max-w-[1120px]">
      <div
        class="grid grid-cols-2 gap-x-4 gap-y-9 pt-8 pb-10 wide:grid-cols-[1.35fr_1fr_1fr] wide:gap-8 wide:py-14"
      >
        <div class="@container col-span-full wide:col-auto">
          <NuxtLink
            :to="'/' + locale + '#home'"
            class="inline-flex items-center gap-2 font-display text-2xl font-semibold tracking-tight text-mist"
          >
            <img src="/erviox.svg" width="32" height="32" alt="" />Erviox
          </NuxtLink>
          <p class="mt-4 max-w-[32ch] leading-relaxed">{{ copy.description }}</p>
          <div
            class="mt-6 flex w-fit max-w-full flex-col divide-y divide-white/10 rounded-2xl border border-white/8 bg-linear-to-br from-white/[.055] to-white/[.015] px-4 py-1 shadow-[inset_0_1px_1px_#ffffff18,0_6px_20px_-4px_#0008] backdrop-blur-xl @[320px]:flex-row @[320px]:items-center @[320px]:gap-4 @[320px]:divide-y-0"
          >
            <a
              class="inline-flex min-h-10 items-center gap-2 text-sm text-zinc-200 transition-colors hover:text-white"
              :href="'mailto:' + email"
            >
              <Icon name="solar:letter-opened-bold" size="17" class="text-[#ff773d]" aria-hidden="true" />
              {{ email }}
            </a>
            <span aria-hidden="true" class="hidden h-4 w-px bg-white/12 @[320px]:block" />
            <WhatsAppButton :href="whatsapp" compact />
          </div>
        </div>
        <nav v-for="group in groups" :key="group.title" :aria-label="group.title" class="min-w-0">
          <h2 class="mb-3 font-display text-base font-semibold tracking-tight text-mist">
            {{ group.title }}
          </h2>
          <ul>
            <li v-for="item in group.links" :key="item.href">
              <NuxtLink
                :to="item.href"
                class="group flex min-h-11 w-fit items-center gap-2.5 py-2 text-[13px] leading-snug hover:text-white focus-visible:text-white motion-safe:transition-colors sm:text-sm"
              >
                <Icon
                  :name="item.icon"
                  size="17"
                  aria-hidden="true"
                  class="shrink-0 text-zinc-500 group-hover:text-[#ff773d] group-focus-visible:text-[#ff773d] motion-safe:transition-colors"
                />
                {{ item.label }}
              </NuxtLink>
            </li>
          </ul>
        </nav>
      </div>
      <nav
        :aria-label="locale === 'tr' ? 'Yasal sayfalar' : 'Legal pages'"
        class="flex flex-wrap justify-center gap-x-6 pb-4 text-xs text-zinc-400"
      >
        <NuxtLink
          v-for="doc in legalDocs"
          :key="doc.en.slug"
          :to="legalPath(doc, locale)"
          class="py-3 hover:text-white"
          >{{ doc[locale].title }}</NuxtLink
        >
        <button class="cursor-pointer py-3 hover:text-white" @click="settingsOpen = true">
          {{ cookieCopy[locale].title }}
        </button>
      </nav>
      <div
        class="grid grid-cols-2 items-center gap-y-2 border-t border-white/8 py-5 text-xs sm:grid-cols-[1fr_auto_1fr]"
      >
        <small class="text-xs max-sm:order-last max-sm:col-span-full max-sm:text-center"
          >© {{ year }} Erviox. {{ copy.rights }}</small
        >
        <div
          role="group"
          :aria-label="copy.social"
          class="flex items-center gap-1 max-sm:col-span-full max-sm:justify-self-center"
        >
          <component
            v-for="link in socialLinks"
            :key="link.label"
            :is="link.href ? 'a' : 'span'"
            v-bind="
              link.href ? { href: link.href, target: '_blank', rel: 'noopener noreferrer' } : { role: 'img' }
            "
            :title="link.label"
            :aria-label="link.label"
            class="grid size-10 place-items-center rounded-xl text-zinc-400 motion-safe:transition"
            :class="
              link.href
                ? 'hover:bg-white/8 hover:text-white focus-visible:text-white motion-safe:hover:-translate-y-0.5'
                : 'cursor-default'
            "
          >
            <Icon :name="link.icon" size="17" aria-hidden="true" />
          </component>
        </div>
        <div class="col-span-full flex items-center justify-between gap-5 sm:col-span-1 sm:justify-self-end">
          <a
            :href="languageLink"
            :hreflang="locale === 'tr' ? 'en' : 'tr'"
            :aria-label="copy.language"
            class="inline-flex min-h-11 items-center gap-2 hover:text-white sm:ml-auto"
          >
            <Icon name="solar:earth-bold" size="16" aria-hidden="true" />{{
              locale === 'tr' ? 'English' : 'Türkçe'
            }}
          </a>
          <a href="#page-top" class="group flex min-h-11 items-center gap-2 hover:text-white">
            {{ copy.top }}
            <span
              class="grid size-8 place-items-center rounded-full border border-white/10 bg-white/5 shadow-[inset_0_1px_1px_#ffffff18] group-hover:bg-white/10"
              ><Icon
                name="solar:arrow-up-bold"
                size="16"
                aria-hidden="true"
                class="motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5"
            /></span>
          </a>
        </div>
      </div>
      <FooterWordmark />
    </div>
  </footer>
</template>
