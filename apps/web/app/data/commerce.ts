import type { Value } from './webPackageScope'
export const commerceNames = ['Essential', 'Custom'] as const
export const commerceCopy = {
  tr: {
    title: 'E-ticaret çözümlerimiz',
    choice: 'E-ticaret paketi',
    plans: [
      {
        purpose: 'Hazır bir platformda markanıza uyarlanan bir temayla satışa başlayın.',
        features: [
          'Tema tabanlı ürün ve kampanya sayfaları',
          'Standart ödeme ve kargo bağlantıları',
          'Paket fiyatı ve isteğe bağlı ek hizmetler',
        ],
      },
      {
        purpose:
          'Mağazanızı müşterilerinizin alışveriş alışkanlıklarına ve ekibinizin iş akışına göre tasarlayalım.',
        features: [
          'Sıfırdan geliştirilen özgün arayüz',
          'Özel bileşenler ve entegrasyonlar',
          'Projeye özel teklif',
        ],
      },
    ],
    platform: 'Hangi altyapı size uygun?',
    platformHint:
      'Önceliğinizi seçin. Hangi çözümle başlayabileceğinizi ve karar vermeden önce nelere bakmanız gerektiğini görün.',
    extrasTitle: 'Paket dışında kalan giderler',
    extras: [
      'Altyapı aboneliği, domain ve hosting',
      'Ücretli tema ve eklentiler',
      'Ödeme kuruluşu ve pazaryeri komisyonları',
      'Profesyonel ürün fotoğrafçılığı',
      'Düzenli bakım ve teknik destek',
    ],
    terms:
      'Bağlantıları seçtiğiniz altyapı ve sağlayıcılarla uyumunu kontrol ettikten sonra teklifte netleştiririz.',
  },
  en: {
    title: 'E-commerce solutions',
    choice: 'Commerce package',
    plans: [
      {
        purpose: 'Start selling on a ready-made platform with a theme tailored to your brand.',
        features: [
          'Theme-based product and campaign pages',
          'Standard payment and shipping integrations',
          'Package pricing with optional extras',
        ],
      },
      {
        purpose: 'Build a store around how your customers shop and how your team works.',
        features: [
          'Original interface built from scratch',
          'Custom components and integrations',
          'Project-based quote',
        ],
      },
    ],
    platform: 'Which platform fits your store?',
    platformHint: 'Choose your priority to explore a starting point and what to check before committing.',
    extrasTitle: 'Costs outside the packages',
    extras: [
      'Platform subscription, domain and hosting',
      'Paid themes and extensions',
      'Payment provider and marketplace fees',
      'Product photography',
      'Ongoing maintenance and support',
    ],
    terms:
      'We confirm integrations in your proposal after checking compatibility with your platform and providers.',
  },
}
export const platformLabels = {
  tr: {
    priority: 'Önceliğiniz',
    suggestion: 'Değerlendirilecek çözüm',
    cta: 'Bu seçeneği konuşalım',
    note: 'Değerlendirmek istediğim çözüm',
  },
  en: {
    priority: 'Your priority',
    suggestion: 'A starting point',
    cta: 'Discuss this option',
    note: 'I’d like to explore',
  },
}
export const platforms = [
  {
    id: 'shopify',
    scenarioIcon: 'solar:shop-bold',
    need: { tr: 'İlk mağazamı açacağım', en: 'Launch my first store' },
    focus: { tr: 'Tema ile hızlı başlangıç', en: 'Launch with a theme' },
    name: 'Shopify',
    icon: 'fa6-brands:shopify',
    tr: 'Hazır temayla başlamak istiyorsanız ödeme sağlayıcınızı, satış ülkelerinizi ve gereken uygulamaların maliyetini birlikte inceleyelim.',
    en: 'For a theme-based launch, let’s check payment providers, target countries and app costs.',
  },
  {
    id: 'woocommerce',
    scenarioIcon: 'solar:monitor-bold',
    need: { tr: 'WordPress siteme satış ekleyeceğim', en: 'Sell on my WordPress site' },
    focus: { tr: 'Mevcut siteyi koruma', en: 'Keep your current site' },
    name: 'WooCommerce',
    icon: 'fa6-brands:wordpress',
    tr: 'Mevcut WordPress sitenize mağaza eklemek istiyorsanız tema uyumunu, eklentileri ve sunucu kapasitesini kontrol edelim.',
    en: 'To add a store to your WordPress site, let’s review your theme, extensions and hosting capacity.',
  },
  {
    id: 'ikas',
    scenarioIcon: 'solar:bag-4-bold',
    need: { tr: 'Pazaryerlerini birlikte yöneteceğim', en: 'Manage multiple marketplaces' },
    focus: { tr: 'Tek stok akışı', en: 'Shared inventory' },
    name: 'ikas',
    tr: 'Mağazanızla pazaryerlerini birlikte yönetmek için stok eşitleme ve kargo ihtiyaçlarınızı seçtiğiniz paketle karşılaştıralım.',
    en: 'For marketplace sales, let’s compare your stock sync and shipping needs with the selected plan.',
  },
  {
    id: 'ticimax',
    scenarioIcon: 'solar:widget-4-bold',
    need: { tr: 'Geniş bir ürün kataloğum var', en: 'Manage a large catalogue' },
    focus: { tr: 'Ürün ve varyant yönetimi', en: 'Products and variants' },
    name: 'Ticimax',
    tr: 'Geniş bir kataloğunuz varsa kategori, varyant ve kampanya kurallarınızı örnek ürünlerle değerlendirelim.',
    en: 'For a large catalogue, let’s review categories, variants and promotions using sample products.',
  },
  {
    id: 'ideasoft',
    scenarioIcon: 'solar:transfer-horizontal-bold',
    need: { tr: 'Mağazamı taşıyacağım', en: 'Move my existing store' },
    focus: { tr: 'İçerik ve bağlantı aktarımı', en: 'Content and URL migration' },
    name: 'IdeaSoft',
    tr: 'Mağazanızı taşımayı planlıyorsanız ürün aktarımı, eski bağlantılar ve muhasebe entegrasyonlarını inceleyelim.',
    en: 'For a migration, let’s check product imports, existing URLs and accounting integrations.',
  },
  {
    id: 'headless',
    scenarioIcon: 'solar:code-square-bold',
    need: { tr: 'Özel bir alışveriş akışı istiyorum', en: 'Build a custom shopping flow' },
    focus: { tr: 'Bağımsız vitrin tasarımı', en: 'Independent storefront' },
    name: 'Headless Commerce',
    icon: 'solar:layers-bold',
    tr: 'Özgün bir vitrin veya birden fazla satış arayüzü için mevcut sipariş sisteminizi API üzerinden nasıl bağlayabileceğimizi planlayalım.',
    en: 'For a bespoke storefront or multiple sales interfaces, let’s plan how to connect your order system through an API.',
  },
]

const optional: Value = ['Opsiyonel', 'Optional']
const theme: Value = ['Tema tabanlı', 'Theme-based']
const custom: Value = ['Özel', 'Custom']
const standard: Value = ['Standart', 'Standard']
const flexible: Value = ['Özelleştirilebilir', 'Customisable']
export const commerceGroups: { rows: [string, string, Value, Value][] }[] = [
  {
    rows: [
      [
        'E-ticaret altyapısı',
        'Commerce platform',
        ['Hazır platform', 'Ready-made platform'],
        ['Headless / özel', 'Headless / custom'],
      ],
      [
        'Markaya özel tasarım',
        'Brand design',
        ['Tema özelleştirme', 'Theme customisation'],
        ['Tamamen özgün', 'Fully bespoke'],
      ],
      [
        'Frontend geliştirme',
        'Frontend development',
        ['Tema üzerinde', 'On an existing theme'],
        ['Sıfırdan', 'From scratch'],
      ],
      ['Özel bileşen geliştirme', 'Custom components', optional, true],
      ['Animasyon', 'Animation', ['Temel', 'Basic'], flexible],
      ['Ürün detay tasarımı', 'Product page design', theme, custom],
      ['Ürün filtreleme', 'Product filtering', ['Altyapıya bağlı', 'Platform-dependent'], flexible],
      ['Kampanya sayfaları', 'Campaign pages', theme, custom],
      ['Entegrasyonlar', 'Integrations', standard, ['Özel geliştirme', 'Custom development']],
      ['İşletmeye özel modüller', 'Business-specific modules', optional, ['İhtiyaca göre', 'As needed']],
      ['Performans optimizasyonu', 'Performance optimisation', standard, ['Kapsamlı', 'Comprehensive']],
      [
        'Fiyatlandırma modeli',
        'Pricing model',
        ['Paket + ek hizmetler', 'Package + extras'],
        ['Projeye özel teklif', 'Project-based quote'],
      ],
      [
        'Tahmini teslim süresi',
        'Estimated delivery',
        ['Tema ve kurulum kapsamına göre', 'Based on theme and setup'],
        ['Modül ve entegrasyon kapsamına göre', 'Based on modules and integrations'],
      ],
    ],
  },
]
