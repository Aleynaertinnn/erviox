<script setup lang="ts">
import CookiePreferences from '~/components/layout/CookiePreferences.vue'
import FloatingContact from '~/components/layout/FloatingContact.vue'
import SiteHeader from '~/components/layout/SiteHeader.vue'
import ContactCard from '~/components/layout/ContactCard.vue'
import FooterInvite from '~/components/layout/FooterInvite.vue'
import SiteFooter from '~/components/layout/SiteFooter.vue'
import HomeBlog from '~/components/home/HomeBlog.vue'
import HomeFaq from '~/components/home/HomeFaq.vue'

const route = useRoute()
const getRouteBaseName = useRouteBaseName()
const page = computed(() => getRouteBaseName(route))
</script>

<template>
  <div id="page-top">
    <SiteHeader />
    <slot />
    <template v-if="page !== 'contact'">
      <ContactCard />
      <template v-if="page === 'index'">
        <HomeFaq />
        <HomeBlog />
      </template>
      <FooterInvite />
    </template>
    <SiteFooter />
    <CookiePreferences />
    <FloatingContact v-if="page !== 'contact'" :key="route.fullPath" :home="page === 'index'" />
  </div>
</template>
