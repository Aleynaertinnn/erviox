<script setup lang="ts">
import SectionHeading from '~/components/ui/SectionHeading.vue'
import { posts, blogCopy, blogPath, blogIndexPath } from '~/data/blog'
import BlogArt from '~/components/blog/BlogArt.vue'
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Autoplay, A11y, Mousewheel } from 'swiper/modules'
import type { Swiper as Slider } from 'swiper'
import 'swiper/css'
const { locale } = useI18n()
const copy = computed(() => blogCopy[locale.value])
const slider = shallowRef<Slider>()
const paused = ref(false)
const reduced = ref(false)
const hovering = ref(false)
const focused = ref(false)
const visible = ref(false)
const rail = ref<HTMLElement>()
const auto = computed(
  () => !paused.value && !reduced.value && !hovering.value && !focused.value && visible.value,
)
watchEffect(() => {
  const swiper = slider.value
  if (!swiper || swiper.destroyed) return
  if (auto.value) swiper.autoplay.start()
  else swiper.autoplay.stop()
})
let dispose: (() => void) | undefined
onMounted(() => {
  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  function sync() {
    reduced.value = motion.matches
  }
  sync()
  motion.addEventListener('change', sync)
  const observer = new IntersectionObserver(([entry]) => {
    visible.value = !!entry?.isIntersecting
  })
  if (rail.value) observer.observe(rail.value)
  dispose = () => {
    observer.disconnect()
    motion.removeEventListener('change', sync)
  }
})
onUnmounted(() => dispose?.())
</script>
<template>
  <section
    id="blog"
    class="relative isolate mx-auto w-[90%] max-w-[1120px] py-20 wide:py-28"
    aria-labelledby="blog-title"
  >
    <img
      src="/blog-orbit.png"
      alt=""
      width="1920"
      height="960"
      loading="lazy"
      class="pointer-events-none absolute left-1/2 top-0 -z-10 h-[80%] w-screen max-w-[1920px] -translate-x-1/2 object-fill opacity-85 [mask-image:linear-gradient(transparent,black_15%_70%,transparent)]"
    />
    <SectionHeading id="blog-title" :title="copy.title" :description="copy.description" class="mb-10" />
    <div class="mx-auto grid max-w-[930px] gap-5 md:grid-cols-2">
      <NuxtLink
        v-for="post in posts.slice(0, 2)"
        :key="post.art"
        :to="blogPath(post, locale)"
        class="group relative isolate flex flex-col overflow-hidden rounded-[22px] border border-white/10 bg-[#101115aa] p-6 shadow-[inset_0_1px_1px_#ffffff1a,0_12px_28px_#0004] backdrop-blur-xl transition-colors hover:border-white/25 wide:p-8"
      >
        <BlogArt
          :post="post"
          class="absolute right-0 top-0 -z-10 w-[75%] opacity-60 [mask-image:radial-gradient(ellipse_90%_84%_at_85%_0%,black_25%,transparent_94%)] motion-safe:transition-transform motion-safe:duration-700 group-hover:scale-110"
        />
        <span class="mb-12 text-xs font-medium text-[#dddce1]">{{ post[locale].category }}</span>
        <h3 class="text-balance text-[clamp(22px,2vw,27px)] font-semibold leading-tight tracking-[-.035em]">
          {{ post[locale].title }}
        </h3>
        <p class="mt-3 mb-7 text-[15px] leading-relaxed text-muted">{{ post[locale].summary }}</p>
        <span
          class="mt-auto inline-flex items-center gap-2 self-start rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm font-medium shadow-[inset_0_1px_1px_#ffffff12] group-hover:bg-white/10"
          >{{ copy.read }}<Icon name="solar:arrow-right-up-linear" size="16" aria-hidden="true"
        /></span>
      </NuxtLink>
    </div>
    <div v-if="posts.length > 2" class="mt-10">
      <div class="mb-5 flex items-center justify-between">
        <h3 class="text-lg font-medium tracking-tight">{{ copy.more }}</h3>
        <div class="flex gap-2">
          <button
            v-if="!reduced"
            type="button"
            class="grid size-10 cursor-pointer place-items-center rounded-full border border-white/10 bg-white/5 hover:bg-white/10"
            :aria-label="paused ? copy.play : copy.pause"
            @click="paused = !paused"
          >
            <Icon :name="paused ? 'solar:play-bold' : 'solar:pause-bold'" size="16" aria-hidden="true" />
          </button>
          <button
            v-for="dir in [-1, 1]"
            :key="dir"
            type="button"
            :aria-label="dir === 1 ? copy.next : copy.previous"
            class="grid size-10 cursor-pointer place-items-center rounded-full border border-white/10 bg-white/5 hover:bg-white/10 disabled:opacity-35"
            @click="dir === 1 ? slider?.slideNext() : slider?.slidePrev()"
          >
            <Icon
              :name="dir === 1 ? 'solar:arrow-right-linear' : 'solar:arrow-left-linear'"
              size="18"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
      <div
        ref="rail"
        class="relative overflow-hidden min-[960px]:px-[6%] [mask-image:linear-gradient(90deg,transparent,black_6%,black_94%,transparent)]"
        @mouseenter="hovering = true"
        @mouseleave="hovering = false"
        @focusin="focused = true"
        @focusout="focused = false"
      >
        <Swiper
          class="min-[960px]:overflow-visible!"
          :modules="[Autoplay, A11y, Mousewheel]"
          :mousewheel="{ forceToAxis: true, thresholdDelta: 3 }"
          :autoplay="{ delay: 4200, disableOnInteraction: false }"
          :speed="reduced ? 0 : 850"
          :loop="true"
          :centered-slides="true"
          :slides-per-view="1.18"
          :space-between="20"
          :breakpoints="{ 640: { slidesPerView: 1.85 }, 960: { slidesPerView: 3 } }"
          :grab-cursor="true"
          @swiper="slider = $event"
        >
          <SwiperSlide v-for="post in posts.slice(2)" :key="post.art">
            <NuxtLink
              :to="blogPath(post, locale)"
              class="group block rounded-2xl focus-visible:outline-offset-[-3px]"
            >
              <div class="overflow-hidden rounded-2xl border border-white/10 group-hover:border-white/25">
                <BlogArt
                  :post="post"
                  class="aspect-[2/1] w-full motion-safe:transition-transform motion-safe:duration-700 group-hover:scale-105"
                />
              </div>
              <p class="mt-4 text-xs text-muted">{{ post[locale].category }}</p>
              <h4 class="mt-1.5 text-balance text-lg font-medium leading-snug tracking-tight">
                {{ post[locale].title }}
              </h4>
            </NuxtLink></SwiperSlide
          ></Swiper
        >
      </div>
    </div>
    <div class="mt-9 text-center">
      <NuxtLink
        :to="blogIndexPath(locale)"
        class="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm hover:bg-white/10"
        >{{ copy.back }}<Icon name="solar:arrow-right-bold" aria-hidden="true"
      /></NuxtLink>
    </div>
  </section>
</template>
