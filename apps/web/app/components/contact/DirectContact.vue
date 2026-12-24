<script setup lang="ts">
import SectionHeading from '~/components/ui/SectionHeading.vue'
const { copy, email, whatsapp } = useContactLinks()
const phone = useRuntimeConfig()
  .public.contactPhone.trim()
  .replace(/[\s()+-]/g, '')
const tel = /^[1-9]\d{7,14}$/.test(phone) ? 'tel:+' + phone : undefined
const channels = computed(() => [
  { icon: 'solar:phone-bold', title: copy.value.phone, href: tel, detail: '+' + phone },
  {
    icon: 'fa6-brands:whatsapp',
    title: 'WhatsApp',
    href: whatsapp.value,
    detail: copy.value.chat,
    external: true,
  },
  { icon: 'solar:letter-bold', title: copy.value.email, href: 'mailto:' + email, detail: email },
])
</script>
<template>
  <section aria-labelledby="direct-contact" class="mx-auto w-[92%] max-w-[820px] pb-24">
    <SectionHeading id="direct-contact" :title="copy.direct" variant="card" />
    <div class="mt-7 grid gap-3 md:grid-cols-3">
      <component
        v-for="channel in channels"
        :key="channel.icon"
        :is="channel.href ? 'a' : 'div'"
        :href="channel.href"
        :target="channel.external && channel.href ? '_blank' : undefined"
        :rel="channel.external && channel.href ? 'noopener noreferrer' : undefined"
        class="group relative isolate flex items-center gap-4 overflow-hidden rounded-[20px] border border-white/10 bg-linear-to-br from-white/7 to-white/1 p-5 shadow-[inset_0_1px_1px_#ffffff1f] backdrop-blur-xl focus-visible:outline-brand motion-safe:transition-colors md:flex-col md:items-start md:gap-7 md:p-6"
        :class="channel.href ? 'hover:border-white/25' : 'text-zinc-400'"
      >
        <span
          class="grid size-11 shrink-0 place-items-center rounded-[14px] bg-linear-to-br from-white/12 to-white/2 shadow-[inset_0_1px_1px_#fff3,0_3px_8px_#0003]"
        >
          <Icon :name="channel.icon" size="23" aria-hidden="true" />
        </span>
        <div>
          <h3 class="font-display text-lg font-semibold tracking-tight">{{ channel.title }}</h3>
          <p class="mt-1 text-sm text-muted">{{ channel.href ? channel.detail : copy.soon }}</p>
        </div>
        <template v-if="channel.href">
          <Icon
            name="solar:arrow-right-up-bold"
            size="19"
            class="absolute top-6 right-5 text-muted group-hover:text-white motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
          <span
            class="absolute inset-x-0 bottom-0 -z-10 h-24 bg-[radial-gradient(ellipse_at_bottom,#ff510022,transparent_70%)] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 motion-safe:transition-opacity motion-safe:duration-500"
            aria-hidden="true"
          ></span>
        </template>
      </component>
    </div>
  </section>
</template>
