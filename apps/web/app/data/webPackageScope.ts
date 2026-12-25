type Text = [string, string]
export type Value = boolean | string | Text
type Row = [string, string, Value, Value, Value]
const optional: Text = ['Opsiyonel', 'Optional']
const basic: Text = ['Temel', 'Basic']
const advanced: Text = ['Gelişmiş', 'Advanced']
const cms: Text = ['Panel eklenirse', 'With dashboard']
const all = (tr: string, en: string): Row => [tr, en, true, true, true]
const design: Row = ['Markaya özel tasarım', 'Brand design', basic, advanced, ['Tamamen özel', 'Bespoke']]
const animation: Row = [
  'Animasyon',
  'Animation',
  basic,
  ['Orta', 'Intermediate'],
  ['İleri seviye', 'Advanced'],
]
const contact: Row = ['İletişim formu', 'Contact form', optional, true, true]
const quote: Row = ['Gelişmiş teklif formu', 'Advanced quote form', false, optional, true]
const publishing: [Value, Value, Value] = [false, optional, true]
const portfolio: Row = ['Proje ve portföy alanı', 'Projects / portfolio', ...publishing]
const blog: Row = ['Blog ve haber alanı', 'Blog / news', ...publishing]
const revisions: Row = ['Revizyon turu', 'Revision rounds', '2', '3', '4']

const transitions: Row = ['Sayfa geçiş animasyonları', 'Page transitions', false, optional, true]
const interactions: Row = ['Buton ve menü efektleri', 'Button and menu effects', basic, true, true]
const threeD: Row = ['Özel 3D deneyimler', 'Custom 3D experiences', false, optional, optional]
const servicePages: Row = ['Hizmet detay sayfaları', 'Service detail pages', false, true, true]
const search: Row = ['Site içi arama', 'Site search', false, optional, optional]
const analytics: Row = ['Google Analytics', 'Google Analytics', optional, true, true]
const consoleSetup: Row = ['Google Search Console', 'Google Search Console', optional, true, true]
const seo: Row = ['Panelden SEO ayarları', 'SEO settings in the dashboard', false, cms, true]
const training: Row = ['Yönetim paneli eğitimi', 'Dashboard training', false, cms, true]
const pages: Row = ['Sayfa sayısı', 'Pages', '1', '4–5', '7–10']
const languages: Row = ['Çoklu dil desteği', 'Multiple languages', optional, optional, optional]
const dashboard: Row = ['Yönetim paneli', 'Content dashboard', false, optional, true]
const delivery: Row = [
  'Tahmini teslim süresi',
  'Estimated delivery',
  ['3–5 iş günü', '3–5 business days'],
  ['7–12 iş günü', '7–12 business days'],
  ['15–25 iş günü', '15–25 business days'],
]

export const packageGroups: { title?: Text; rows: Row[] }[] = [
  { rows: [pages] },
  {
    title: ['Tasarım ve deneyim', 'Design and experience'],
    rows: [design, animation, transitions, interactions, threeD],
  },
  {
    title: ['İçerik ve fonksiyonlar', 'Content and features'],
    rows: [servicePages, contact, quote, blog, portfolio, search, languages],
  },
  { title: ['İçerik yönetimi', 'Content management'], rows: [dashboard, seo, training] },
  {
    title: ['SEO ve analiz', 'SEO and analytics'],
    rows: [['SEO altyapısı', 'SEO setup', basic, advanced, advanced], analytics, consoleSetup],
  },
  { title: ['Teslimat', 'Delivery'], rows: [revisions, delivery] },
]

// Detailed internal scope for proposals
export const comparison: { title: Text; rows: Row[] }[] = [
  {
    title: ['Tasarım ve geliştirme', 'Design and development'],
    rows: [
      pages,
      design,
      all('Mobil uyumluluk', 'Mobile support'),
      all('Tablet uyumluluğu', 'Tablet support'),
      all('Responsive geliştirme', 'Responsive development'),
      ['Özel component geliştirme', 'Custom components', basic, advanced, advanced],
      animation,
      transitions,
      interactions,
      threeD,
      ['Açık / koyu tema', 'Light / dark theme', optional, optional, optional],
    ],
  },
  {
    title: ['İçerik ve fonksiyonlar', 'Content and functionality'],
    rows: [
      all('Hakkımızda alanı', 'About section'),
      all('Hizmet tanıtımı', 'Service overview'),
      servicePages,
      all('Galeri', 'Gallery'),
      portfolio,
      blog,
      all('Sıkça sorulan sorular', 'FAQ'),
      all('WhatsApp bağlantısı', 'WhatsApp link'),
      all('Google Haritalar', 'Google Maps'),
      contact,
      quote,
      dashboard,
      languages,
      search,
    ],
  },
  {
    title: ['Teknik altyapı ve SEO', 'Technical setup and SEO'],
    rows: [
      all('SSL kurulumu', 'SSL setup'),
      all('Görsel optimizasyonu', 'Image optimisation'),
      all('Semantik HTML', 'Semantic HTML'),
      all('Meta başlık ve açıklama', 'Meta title and description'),
      all('Open Graph', 'Open Graph'),
      all('Sitemap / robots.txt', 'Sitemap / robots.txt'),
      ['Yapılandırılmış veri', 'Structured data', basic, advanced, advanced],
      consoleSetup,
      analytics,
      seo,
      all('Performans optimizasyonu', 'Performance optimisation'),
      all('Temel erişilebilirlik kontrolleri', 'Basic accessibility checks'),
    ],
  },
  {
    title: ['Proje teslimi', 'Project delivery'],
    rows: [
      all('İhtiyaç analizi', 'Requirements analysis'),
      revisions,
      all('Tarayıcı testleri', 'Browser testing'),
      all('Yayına alma', 'Launch'),
      training,
      [
        'Teslim sonrası hata desteği',
        'Post-launch bug fixes',
        ['30 gün', '30 days'],
        ['30 gün', '30 days'],
        ['30 gün', '30 days'],
      ],
      delivery,
    ],
  },
]
