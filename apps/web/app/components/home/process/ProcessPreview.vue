<script setup lang="ts">
import AurenStore from './AurenStore.vue'
const props = defineProps<{ step: number; label: string; progress: number }>()
const { locale } = useI18n()
const tr = computed(() => locale.value === 'tr')
const copy = computed(() =>
  tr.value
    ? {
        hello: [
          'Merhaba! Tasarım lambalar üretiyoruz. Markamızı internete taşımak istiyoruz.',
          'Merhaba! Sitenizde neler yapmak istersiniz?',
          'Koleksiyonlarımızı sergilemek ve doğrudan satış yapmak istiyoruz.',
          'Markanıza özel bir mağaza tasarlayalım.',
        ],
        plan: [
          'Marka analizi',
          'Arayüz tasarımı',
          'Yazılım geliştirme',
          'Ödeme entegrasyonu',
          'Test ve yayın',
        ],
        week: 'Hafta',
        brief: 'E-ticaret · UI/UX tasarım · Özel yazılım',
        approved: 'Auren proje planını onayladı',
        build: [
          'Sayfa taslağı',
          'Tipografi ve renk paleti',
          'Ürün kataloğunu geliştiriyoruz',
          'Eclipse masa lambası · €240',
          'Ürünü sepete ekliyoruz',
          'Eclipse sepette · €240',
        ],
        devices: ['Bilgisayar', 'Tablet', 'Telefon'],
        scores: ['Hız', 'Erişilebilirlik', 'Kalite', 'SEO'],
        checks: [
          'Mobil uyumluluk',
          'Ürün seçimi ve sepet',
          'Ödeme altyapısı',
          'Performans',
          'Güvenlik',
          'SEO',
        ],
        speed: 'Sayfa açılışı',
        images: 'Görsel boyutu',
        ready: 'Tüm kontroller tamam. Yayına hazır!',
        deploy: ['Sunucu yapılandırıldı', 'Alan adı bağlandı', 'SSL etkinleştirildi', 'Mağaza yayında'],
        goodbye: [
          'Mağazanız yayında! Panel erişimini ve kullanım rehberini gönderdik.',
          'İlk siparişimizi aldık! Tam hayal ettiğimiz gibi. Teşekkürler!',
          'Birlikte başardık. Bundan sonra da yanınızdayız.',
        ],
        order: 'İlk siparişiniz geldi!',
        product: 'Eclipse masa lambası',
        demo: 'Temsili proje',
        sample: 'Temsili sonuçlar',
        write: 'Mesaj yazın…',
      }
    : {
        hello: [
          'Hi! We design lighting and want to bring our brand online.',
          'Hi! What would you like to do on your site?',
          'Show our collections and sell directly to customers.',
          'Let’s design a store around your brand.',
        ],
        plan: ['Brand research', 'Interface design', 'Development', 'Payments', 'Testing and launch'],
        week: 'Week',
        brief: 'E-commerce · UI/UX design · Custom software',
        approved: 'Auren approved the plan',
        build: [
          'Page layout',
          'Typography and colors',
          'Building the product catalog',
          'Eclipse table lamp · €240',
          'Adding to bag',
          'Eclipse in bag · €240',
        ],
        devices: ['Desktop', 'Tablet', 'Phone'],
        scores: ['Speed', 'Accessibility', 'Quality', 'SEO'],
        checks: ['Mobile layout', 'Product selection and bag', 'Checkout', 'Performance', 'Security', 'SEO'],
        speed: 'Load time',
        images: 'Image size',
        ready: 'All checks passed. Ready to launch!',
        deploy: ['Server configured', 'Domain connected', 'SSL enabled', 'Store live'],
        goodbye: [
          'Your store is live! We sent your dashboard login and guide.',
          'Our first order just came in! Just as we imagined. Thank you!',
          'We did it together. We’re here whenever you need us.',
        ],
        order: 'Your first order is in!',
        product: 'Eclipse table lamp',
        demo: 'Illustrative project',
        sample: 'Illustrative results',
        write: 'Write a message…',
      },
)
const launch = computed(() => (props.progress < 0.24 ? 0 : props.progress < 0.54 ? 1 : 2))
const production = computed(() => [0.14, 0.28, 0.47, 0.63, 0.82].filter((t) => props.progress >= t).length)
const dialog = computed(() => (props.step === 0 ? copy.value.hello : copy.value.goodbye))
const chatTime = computed(() => (props.step === 0 ? props.progress : (props.progress - 0.54) / 0.46))
const tests = computed(() => (props.progress < 0.26 ? 0 : props.progress < 0.68 ? 1 : 2))
const percent = (value: number) => Math.max(0, Math.min(1, value))
const scoreProgress = computed(() => percent((props.progress - 0.26) / 0.25))
</script>

<template>
  <div
    class="absolute w-[min(74%,720px)] rounded-[18px] overflow-hidden bg-linear-[120deg,#1c1c22f5,#101015f5] backdrop-blur-[22px] shadow-[0_0_0_1px_#ffffff24,0_0_0_6px_#0004,0_24px_50px_#000a] text-left text-[15px] max-[901px]:w-[92%] max-[901px]:text-[13px]"
  >
    <div
      class="flex items-center gap-[9px] px-[18px] h-[38px] bg-[#ffffff04] max-[901px]:px-2.5 max-[901px]:h-8"
    >
      <i class="size-2 rounded-full bg-[#595962] first:bg-[#bcbcc3]" /><i
        class="size-2 rounded-full bg-[#595962] first:bg-[#bcbcc3]"
      /><i class="size-2 rounded-full bg-[#595962] first:bg-[#bcbcc3]" /><strong>{{ label }}</strong>
    </div>
    <div
      class="h-[clamp(276px,23vw,310px)] py-3.5 px-[22px] grid content-center gap-[9px] max-[901px]:p-2.5 max-[901px]:gap-1.5"
    >
      <template v-if="step === 0 || (step === 4 && launch === 2)">
        <small v-if="step === 4" class="text-center text-xs text-emerald-200"
          >✓ {{ copy.order }} · Eclipse · €240</small
        >
        <div
          v-for="(message, i) in dialog"
          :key="i"
          class="flex items-center gap-[9px] min-h-9 max-[901px]:min-h-7 max-[901px]:gap-[5px] text-sm leading-tight max-[901px]:text-xs max-[360px]:text-[11px]"
          :class="{
            'flex-row-reverse [&>*]:bg-[#bcbcc322] text-[#e4e4e7]': (i + step / 4) % 2,
            invisible: chatTime < i * 0.215,
          }"
        >
          <b class="bg-[#36363c] rounded-full size-[25px] flex-none grid place-items-center text-xs">{{
            (i + step / 4) % 2 ? 'E' : 'A'
          }}</b>
          <span class="bg-[#ffffff0a] py-[7px] px-3 rounded-[11px] max-[901px]:py-[5px] max-[901px]:px-2">{{
            chatTime < i * 0.215 + 0.055 ? '•••' : message
          }}</span>
        </div>
        <small
          class="font-medium text-sm font-sans normal-case tracking-normal text-center max-[901px]:text-xs text-[#d4d4d8]"
          v-if="step === 0 && progress > 0.85"
          >✓ {{ copy.brief }}</small
        >
        <div
          v-else-if="step === 0"
          class="flex items-center gap-[9px] justify-between font-mono text-xs text-[#b5b3bd] max-[901px]:text-[10px] bg-[#ffffff0a] py-[7px] px-3 rounded-[11px] max-[901px]:py-[5px] max-[901px]:px-2"
        >
          ＋&emsp;{{ copy.write }} <span>↑</span>
        </div>
      </template>
      <template v-else-if="step === 1">
        <div class="grid grid-cols-[42%_repeat(4,1fr)] gap-0.5 items-center min-h-[25px]">
          <em class="font-mono text-xs text-[#b5b3bd] max-[901px]:text-[10px] not-italic">{{ copy.week }}</em
          ><code
            class="font-mono text-xs text-[#b5b3bd] max-[901px]:text-[10px] text-center"
            v-for="n in 4"
            :key="n"
            >0{{ n }}</code
          >
        </div>
        <div
          v-for="(task, i) in copy.plan"
          :key="task"
          class="grid grid-cols-[42%_repeat(4,1fr)] gap-0.5 items-center min-h-[25px]"
        >
          <span>{{ task }}</span
          ><b
            class="h-[11px] rounded-lg bg-linear-to-r from-zinc-500 to-[#e4e4e7] origin-left [grid-column:var(--column)] scale-x-(--scale)"
            :style="{
              '--column': [2, 2, 3, 4, 5][i] + ' / span ' + [1, 2, 2, 2, 1][i],
              '--scale': percent((progress - i * 0.12) / 0.25),
            }"
          />
        </div>
        <small
          class="font-medium text-sm font-sans normal-case tracking-normal text-center max-[901px]:text-xs text-[#d4d4d8]"
          >✓ {{ progress > 0.8 ? copy.approved : copy.brief }}</small
        >
      </template>
      <template v-else-if="step === 2">
        <div class="relative items-center h-[clamp(144px,15vw,215px)] flex gap-3 [&>*]:flex-1 [&>*]:min-w-0">
          <code
            class="font-mono text-xs whitespace-pre-wrap text-[#d4d4d8] wrap-anywhere max-[901px]:text-[9px]"
            v-if="production === 2"
            >{{
              '&lt;main&gt;\n  &lt;Collection /&gt;\n  &lt;Products /&gt;\n&lt;/main&gt;'.slice(
                0,
                Math.floor((progress - 0.28) * 320),
              )
            }}</code
          >
          <AurenStore :phase="production" />
          <div
            v-if="production === 0"
            class="absolute left-[65%] top-[65%] text-black -rotate-125 motion-safe:animate-drag"
          >
            ➤
          </div>
        </div>
        <div
          class="font-medium text-sm font-sans normal-case tracking-normal text-center max-[901px]:text-xs text-[#d4d4d8] motion-safe:animate-appear"
        >
          {{ copy.build[production] }}
        </div>
      </template>
      <template v-else-if="step === 3">
        <template v-if="tests === 0">
          <div
            class="relative items-center h-[clamp(144px,15vw,215px)] m-auto grid gap-1 grid-rows-[auto_minmax(0,1fr)] [&>:only-child]:row-span-full motion-safe:transition-[width] duration-550"
            :class="progress < 0.09 ? 'w-[88%]' : progress < 0.18 ? 'w-[60%]' : 'w-[41%]'"
          >
            <AurenStore />
          </div>
          <small
            class="font-medium text-sm font-sans normal-case tracking-normal text-center max-[901px]:text-xs text-[#d4d4d8]"
            >✓ {{ copy.devices[progress < 0.09 ? 0 : progress < 0.18 ? 1 : 2] }}</small
          >
        </template>
        <template v-else-if="tests === 1">
          <div class="flex items-center gap-[9px] justify-between max-[901px]:gap-0">
            <div
              v-for="(name, i) in copy.scores"
              :key="name"
              class="w-1/4 text-center text-xs max-[901px]:text-[10px] wrap-anywhere"
            >
              <b
                class="grid place-items-center w-[min(10vw,72px)] aspect-square mx-auto mb-2 rounded-full bg-[radial-gradient(closest-side,#19191d_86%,transparent_89%),conic-gradient(#81d9ad_var(--score),#ffffff15_0)] text-base max-[901px]:min-w-[42px] max-[901px]:text-xs"
                :style="{ '--score': scoreProgress * (i ? 100 : 98) + '%' }"
                >{{ Math.round(scoreProgress * (i ? 100 : 98)) }}</b
              >{{ name }}
            </div>
          </div>
          <div class="flex items-center gap-[9px] justify-between mt-4 text-[13px]">
            <div>{{ copy.speed }} <strong>3.2s → 0.8s</strong><br />{{ copy.images }} −68%</div>
            <svg
              class="w-[36%] fill-none stroke-[#d4d4d8] stroke-3 [stroke-dasharray:1]"
              viewBox="0 0 200 52"
              aria-hidden="true"
            >
              <path
                d="M1 4L26 11 48 9 80 28 106 22 146 39 167 36 199 48"
                pathLength="1"
                :stroke-dashoffset="1 - scoreProgress"
              />
            </svg>
          </div>
        </template>
        <template v-else>
          <div
            v-for="(check, i) in copy.checks"
            :key="check"
            class="flex items-center gap-[9px] min-h-[25px] [&:not(.opacity-100)]:opacity-46 [&>span]:ml-auto"
            :class="{ 'opacity-100 text-[#8ae1b7] motion-safe:animate-appear': progress > 0.68 + i * 0.038 }"
          >
            ✓&emsp;{{ check }}
          </div>
          <small
            class="font-medium text-sm font-sans normal-case tracking-normal text-center max-[901px]:text-xs text-[#d4d4d8]"
            >{{ progress > 0.91 ? copy.ready : label }}</small
          >
        </template>
      </template>
      <template v-else-if="launch === 0">
        <div
          v-for="(row, i) in copy.deploy"
          :key="row"
          class="flex items-center gap-[9px] min-h-[25px] [&:not(.opacity-100)]:opacity-46 [&>span]:ml-auto"
          :class="{
            'opacity-100 text-[#8ae1b7] motion-safe:animate-appear': progress > i * 0.045,
          }"
        >
          {{ row }} <span>✓</span>
        </div>
        <progress class="accent-zinc-300 w-full h-1.5" :value="progress / 0.18" max="1" />
      </template>
      <div v-else class="relative h-[clamp(180px,17vw,230px)]">
        <AurenStore />
        <div
          v-if="progress >= 0.35"
          class="absolute right-2 top-2 rounded-xl bg-zinc-950/90 px-4 py-3 text-xs shadow-xl backdrop-blur-lg motion-safe:animate-appear"
        >
          <strong class="block mb-1 text-sm">{{ copy.order }}</strong
          >{{ copy.product }} · €240
        </div>
      </div>
    </div>
    <div
      class="flex items-center gap-[9px] px-[18px] h-[38px] bg-[#ffffff04] max-[901px]:px-2.5 max-[901px]:h-8 justify-between font-mono text-xs text-[#b5b3bd] max-[901px]:text-[10px]"
    >
      <span>Auren</span><span>{{ step === 3 ? copy.sample : copy.demo }}</span>
    </div>
  </div>
</template>
