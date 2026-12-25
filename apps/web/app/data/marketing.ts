export const marketingCopy = {
  tr: {
    title: 'Görünür olun. Ölçerek büyüyün.',
    description:
      'Müşterilerinizin sizi nerede bulduğunu ve hangi ziyaretlerin satışa dönüştüğünü takip ediyor, kampanyalarınızı bu verilere göre geliştiriyoruz.',
    contact: 'Stratejimizi konuşalım',
    explore: 'Hizmetleri keşfedin',
    solutions: 'Markanız için doğru kanallar.',
    strategy: 'Büyüme hedefinizi seçin.',
    hint: 'İşletmenizi tanıyalım ve hangi kanallara öncelik verebileceğinizi birlikte inceleyelim.',
    fields: ['İşletme türü', 'Büyüme hedefi', 'Hedef pazar', 'Aylık reklam bütçesi', 'Mevcut kanallar'],
    options: [
      ['E-ticaret', 'Hizmet işletmesi', 'B2B', 'Yerel işletme'],
      ['Satışları artırmak', 'Marka bilinirliği', 'Müşteri kazanımı', 'Organik trafik', 'Yerel görünürlük'],
      ['Türkiye', 'Yerel', 'Uluslararası'],
      ['Henüz belirlemedim', 'Reklamsız ilerlemek istiyorum', 'Test bütçesi', 'Düzenli reklam bütçesi'],
    ],
    channels: ['SEO', 'Google Ads', 'Meta Ads', 'İçerik', 'E-posta'],
    recommend: 'Önerilen başlangıç',
    effort: 'Örnek çalışma dağılımı',
    note: 'Oranlar ekibin çalışma önceliklerini gösterir. Satış tahmini veya bütçe taahhüdü içermez.',
    cta: 'Stratejimi konuşalım',
    none: 'Henüz yok',
    analytics: 'Hangi kanal sonuç getiriyor?',
    demo: 'Örnek veriler',
    days: 'gün',
    day: 'Gün',
    sources: ['Tümü', 'Organik', 'Reklam', 'Sosyal'],
    metrics: ['Ziyaret', 'Dönüşüm oranı', 'Gelir', 'Reklam getirisi'],
    chart: 'Günlük ziyaretler',
    platforms: 'Ölçümden kampanyaya.',
    platformHint: 'Hedeflerinize göre birlikte değerlendirebileceğimiz araçlar.',
    cycle: 'Her ölçüm bir sonraki adımı belirler.',
    steps: [
      'Ziyaretlerinizi ve satışlarınızı inceliyoruz.',
      'Öncelikli kanalları ve başarı ölçütlerini seçiyoruz.',
      'İçerikleri ve kampanyaları yayına alıyoruz.',
      'Hangi kanalların talep getirdiğini ölçüyoruz.',
      'Sonuçlara göre hedefleri ve kampanyaları güncelliyoruz.',
    ],
    samples: [
      'Organik arama',
      'Arama reklamı',
      'Sosyal reklam',
      'Yayın takvimi',
      'İçerik planı',
      'Ziyaret → Sepet → Satış',
      'Kanal raporu',
      'Sepet → Hatırlatma → Sipariş',
    ],
    audience: ['İstanbul · Yeni ziyaretçiler', 'Ankara · Geri dönenler'],
    search: ['El yapımı ürünler', 'Seramik fincan koleksiyonu'],
    more: 'Örneği değiştir',
    sales: 'Satış',
    visits: 'Ziyaret',
    theme: 'Seramik atölyesi',
  },
  en: {
    title: 'Get seen. Measure growth.',
    description:
      'We track where customers find you and which visits lead to sales, then use those insights to improve your campaigns.',
    contact: 'Discuss your strategy',
    explore: 'Explore services',
    solutions: 'The right channels for your brand.',
    strategy: 'Choose your growth goal.',
    hint: 'Tell us about your business to explore which channels to prioritise.',
    fields: ['Business type', 'Growth goal', 'Target market', 'Monthly ad budget', 'Current channels'],
    options: [
      ['E-commerce', 'Service business', 'B2B', 'Local business'],
      ['Increase sales', 'Brand awareness', 'Generate leads', 'Organic traffic', 'Local visibility'],
      ['Türkiye', 'Local', 'International'],
      ['Undecided', 'No paid advertising', 'Test budget', 'Ongoing ad budget'],
    ],
    channels: ['SEO', 'Google Ads', 'Meta Ads', 'Content', 'Email'],
    recommend: 'Suggested starting point',
    effort: 'Sample allocation of effort',
    note: 'These shares illustrate work priorities. They do not predict sales or commit you to a budget.',
    cta: 'Discuss my strategy',
    none: 'None yet',
    analytics: 'Which channels deliver results?',
    demo: 'Sample data',
    days: 'days',
    day: 'Day',
    sources: ['All', 'Organic', 'Paid', 'Social'],
    metrics: ['Visits', 'Conversion rate', 'Revenue', 'Return on ad spend'],
    chart: 'Daily visits',
    platforms: 'From tracking to campaigns.',
    platformHint: 'Tools we can evaluate together based on your goals.',
    cycle: 'Each insight guides the next step.',
    steps: [
      'Review traffic and sales.',
      'Choose channels and success metrics.',
      'Launch content and campaigns.',
      'Measure which channels bring leads.',
      'Refine campaigns and revisit goals.',
    ],
    samples: [
      'Organic search',
      'Search ad',
      'Social ad',
      'Publishing calendar',
      'Content plan',
      'Visit → Cart → Sale',
      'Channel report',
      'Cart → Reminder → Order',
    ],
    audience: ['Istanbul · New visitors', 'Ankara · Returning visitors'],
    search: ['Handmade goods', 'Ceramic mug collection'],
    more: 'Change example',
    sales: 'Sales',
    visits: 'Visits',
    theme: 'Ceramics studio',
  },
}
export const toolsList = [
  ['Google Ads', 'fa6-brands:google'],
  ['Google Analytics', 'solar:chart-square-bold'],
  ['Search Console', 'fa6-brands:google'],
  ['Tag Manager', 'solar:code-square-bold'],
  ['Meta', 'fa6-brands:meta'],
  ['Instagram', 'fa6-brands:instagram'],
  ['LinkedIn', 'fa6-brands:linkedin'],
  ['Merchant Center', 'solar:shop-bold'],
  ['Microsoft Clarity', 'fa6-brands:microsoft'],
] as const
export function priorities(inputs: number[], existing: number[]) {
  const [business, goal, market, budget] = inputs
  const weights = [
    ...[
      [15, 35, 25, 10, 15],
      [15, 10, 35, 35, 5],
      [20, 40, 20, 10, 10],
      [50, 5, 0, 40, 5],
      [35, 30, 15, 20, 0],
    ][goal ?? 0]!,
  ]
  const scores = weights.map((value, i) => {
    if (budget === 1 && (i === 1 || i === 2)) return 0
    const paid = i === 1 || i === 2
    const bonus =
      (i === [2, 1, 4, 0][business ?? 0] ? 12 : 0) +
      (i === [1, 0, 3][market ?? 0] ? 8 : 0) +
      (existing.includes(i) ? 7 : 0)
    return (value + bonus) * (paid ? (budget === 2 ? 0.7 : budget === 3 ? 1.25 : 1) : 1)
  })
  const total = scores.reduce((a, b) => a + b, 0)
  const ranked = scores
    .map((score, i) => ({ i, share: Math.round((100 * score) / total) }))
    .filter((row) => row.share)
    .sort((a, b) => b.share - a.share)
  ranked[0]!.share += 100 - ranked.reduce((sum, item) => sum + item.share, 0)
  return ranked
}
export function strategyNote(code: unknown, locale: 'tr' | 'en') {
  if (typeof code !== 'string' || !/^\d{4}-[0-4]{0,5}$/.test(code)) return ''
  const t = marketingCopy[locale]
  const inputs = code.slice(0, 4).split('').map(Number)
  if (inputs.some((n, i) => !t.options[i]?.[n])) return ''
  const existing = [...new Set(code.slice(5).split('').map(Number))]
  const labels = inputs.map((n, i) => t.options[i]?.[n])
  labels.push(existing.map((i) => t.channels[i]).join(', ') || t.none)
  return (
    labels.map((label, i) => t.fields[i] + ' — ' + label).join('\n') +
    '\n' +
    t.recommend +
    ' — ' +
    priorities(inputs, existing)
      .slice(0, 2)
      .map((row) => t.channels[row.i])
      .join(', ')
  )
}
