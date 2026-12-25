export const servicesPath = { tr: '/tr/hizmetler', en: '/en/services' }
export const servicesHero = {
  tr: {
    label: 'Hizmetler',
    title: 'İşiniz için ne geliştirelim?',
    description:
      'Markanızı anlatan bir site, satış yapacağınız bir mağaza veya ekibinizin işini kolaylaştıran bir uygulama tasarlayalım.',
  },
  en: {
    label: 'Services',
    title: 'What can we build for you?',
    description:
      'Let’s create a website that tells your story, a store that sells your products or an app that simplifies your team’s work.',
  },
}

export const webDesignHero = {
  tr: {
    title: 'Markanıza özel web tasarım',
    description:
      'Ziyaretçileriniz aradığını kolayca bulsun, size hızla ulaşsın. Her ekranda hızlı açılan web siteleri tasarlıyoruz.',
    cta: 'Teklif alın',
  },
  en: {
    title: 'Web design for your brand',
    description:
      'Give visitors a clear path to what they need. We design fast websites that work on every screen and make it easy to get in touch.',
    cta: 'Request a quote',
  },
}

export const services = [
  {
    drawing: 1,
    icon: 'solar:monitor-smartphone-bold',
    tr: {
      slug: 'web-tasarim',
      name: 'Web tasarım',
      description:
        'Ziyaretçilerin aradığını kolayca bulduğu, telefon ve masaüstünde hızlı açılan siteler tasarlıyoruz. CMS ile içeriklerinizi kendiniz güncelleyebilirsiniz.',
      scope: [
        'İçerik haritası ve sayfa akışları',
        'Mobil ve masaüstü arayüz tasarımı',
        'CMS seçildiğinde panel kurulumu ve eğitimi',
      ],
    },
    en: {
      slug: 'web-design',
      name: 'Web design',
      description:
        'We design fast, easy-to-navigate websites for mobile and desktop. Your team can update content directly in the CMS.',
      scope: [
        'Content mapping and user flows',
        'Mobile and desktop interface design',
        'Dashboard setup and training with CMS',
      ],
    },
  },
  {
    drawing: 2,
    icon: 'solar:bag-4-bold',
    tr: {
      slug: 'e-ticaret',
      name: 'E-ticaret',
      description:
        'Ürün kataloğundan ödeme adımına kadar alışveriş deneyimini tasarlıyor, mağazanızı stok ve kargo sistemlerinize bağlıyoruz.',
      scope: [
        'Ürün, kategori ve stok yönetimi',
        'Ödeme ve kargo entegrasyonları',
        'Sipariş takibi ve iade akışları',
      ],
    },
    en: {
      slug: 'e-commerce',
      name: 'E-commerce',
      description:
        'We design the shopping experience from catalog to checkout and connect your store to inventory and shipping systems.',
      scope: [
        'Catalog and inventory management',
        'Payment and shipping integrations',
        'Order tracking and returns',
      ],
    },
  },
  {
    drawing: 3,
    icon: 'solar:code-square-bold',
    tr: {
      slug: 'ozel-yazilim',
      name: 'Özel yazılım geliştirme',
      description:
        'Randevu, başvuru ve sipariş takibi için ekibinize özel web uygulamaları geliştiriyoruz. API entegrasyonlarıyla tekrarlanan işleri otomatikleştiriyoruz.',
      scope: [
        'İş akışı analizi ve etkileşimli prototip',
        'Rol bazlı yönetim panelleri',
        'API bağlantıları ve bildirim otomasyonu',
      ],
    },
    en: {
      slug: 'custom-software',
      name: 'Custom software development',
      description:
        'We build web apps for bookings, applications and order tracking. API integrations connect your tools and automate repetitive work.',
      scope: [
        'Workflow analysis and interactive prototypes',
        'Role-based dashboards',
        'API integrations and automated notifications',
      ],
    },
  },
  {
    drawing: 4,
    icon: 'solar:chart-square-bold',
    tr: {
      slug: 'dijital-pazarlama',
      name: 'Dijital pazarlama',
      description:
        'Müşterilerinizin hangi kelimelerle arama yaptığını araştırıyor, SEO ve sosyal medya içeriklerini buna göre planlıyoruz. Hangi kanalların talep getirdiğini ölçüyoruz.',
      scope: [
        'Anahtar kelime ve arama niyeti analizi',
        'SEO ve sosyal medya içerik takvimi',
        'Kanal bazlı dönüşüm raporları',
      ],
    },
    en: {
      slug: 'digital-marketing',
      name: 'Digital marketing',
      description:
        'We research what your customers search for, plan SEO and social content around those topics, and measure which channels bring in leads.',
      scope: [
        'Keyword and search intent research',
        'SEO and social content calendars',
        'Conversion reporting by channel',
      ],
    },
  },
] as const

export function servicePath(service: (typeof services)[number], locale: 'en' | 'tr') {
  return locale === 'tr' ? '/tr/hizmetler/' + service.tr.slug : '/en/services/' + service.en.slug
}
