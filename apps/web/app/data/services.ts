export const services = [
  {
    drawing: 1,
    icon: 'solar:monitor-smartphone-bold',
    tr: {
      slug: 'web-tasarim',
      name: 'Web tasarım',
      description:
        'Ziyaretçilerin aradığını kolayca bulduğu, telefon ve masaüstünde hızlı açılan siteler tasarlıyoruz. İçeriği ekibiniz kendi panelinden güncelleyebilir.',
      scope: [
        'İçerik haritası ve sayfa akışları',
        'Mobil ve masaüstü arayüz tasarımı',
        'CMS kurulumu ve editör eğitimi',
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
        'CMS setup and editor training',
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
