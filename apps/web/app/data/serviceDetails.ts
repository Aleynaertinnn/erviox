import type { services } from './services'
export type ServiceKey = (typeof services)[number]['en']['slug']
export type Pair = [string, string]
export interface Detail {
  headline: string
  benefits: Pair[]
  solutions: Pair[]
  included: string[]
  process: string[]
  pricing?: { reason: string; extras: string; startingPrice?: string; duration?: string }
  faq: Pair[]
}
export const headings = {
  tr: {
    solutions: 'Neler geliştiriyoruz?',
    scope: 'Teslimde neler hazır olacak?',
    process: 'Nasıl ilerliyoruz?',
    pricing: 'Fiyatlandırma',
    quote: 'Projenize özel teklif',
    from: 'Başlangıç fiyatı',
    duration: 'Tahmini süre',
    extra: 'Ek seçenekler',
    faq: 'Sık sorulan sorular',
    related: 'Diğer hizmetler',
    example: 'Örnek görünüm',
    preview: 'Önizleme',
    try: 'Örneği değiştir',
    back: 'Tüm hizmetler',
  },
  en: {
    solutions: 'What can we build?',
    scope: 'What’s included?',
    process: 'How we work',
    pricing: 'Pricing',
    quote: 'A quote for your project',
    from: 'Starting price',
    duration: 'Estimated timeline',
    extra: 'Optional extras',
    faq: 'Frequently asked questions',
    related: 'Other services',
    example: 'Sample view',
    preview: 'Preview',
    try: 'Change example',
    back: 'All services',
  },
}
export const details: Record<ServiceKey, Record<'tr' | 'en', Detail>> = {
  'web-design': {
    tr: {
      headline: 'İyi bir site nasıl çalışır?',
      benefits: [
        ['Her ekrana uyum sağlar', 'Menüler ve içerikler telefonunuzda da rahatça kullanılır.'],
        ['Hızlı açılır', 'Görselleri ekran boyutuna göre yükleriz.'],
        ['Aramada anlaşılır', 'Her sayfanın başlığını ve açıklamasını ayrı düzenleyin.'],
        ['Kontrol sizde', 'CMS ile yeni bir duyuru ekleyin, önizleyin ve yayınlayın.'],
      ],
      solutions: [
        [
          'Kurumsal web sitesi',
          'Hizmetlerinizi ve ekibinizi tanıtın, ziyaretçileri doğru kişiye yönlendirin.',
        ],
        ['Kampanya sayfası', 'Tek bir teklife odaklanın ve başvuruları kısa bir formla alın.'],
        ['Portfolyo', 'Seçili işlerinizi filtrelenebilir bir galeride gösterin.'],
        ['Ürün tanıtımı', 'Ürünün özelliklerini karşılaştırın ve demo taleplerini toplayın.'],
        ['Site yenileme', 'İçerikleri yeni tasarıma taşıyın ve eski bağlantıları yönlendirin.'],
      ],
      included: ['Teknik SEO ayarları', 'Hız ve tarayıcı testleri', 'Yayına alma'],
      process: ['Keşif', 'Tasarım', 'Geliştirme', 'Test', 'Yayın'],
      pricing: {
        reason:
          'Sayfa şablonlarının sayısına, içerik taşıma ihtiyacına ve bağlantı kurulacak sistemlere göre bütçe ve takvimi birlikte belirleriz.',
        extras: 'Ek dil, rezervasyon sistemi, bakım',
      },
      faq: [
        [
          'Sitem ne zaman yayına girer?',
          'Sayfa planı ve içeriklerin hazır olacağı tarih netleşince yayın takvimini teklifimize ekleriz.',
        ],
        [
          'Alan adı ve sunucu dahil mi?',
          'Mevcut hesabınızı kullanabiliriz. Yeni bir hizmet gerekiyorsa kurulum ve yenileme bedellerini teklifte ayrıca belirtiriz.',
        ],
        [
          'Metinleri kendim değiştirebilir miyim?',
          'CMS ile evet. Yönetim paneli Signature paketine dahil, Business paketinde opsiyoneldir. Essential paketinde panel bulunmaz.',
        ],
        [
          'Mevcut sitemi taşıyabilir misiniz?',
          'Önce içerikleri ve bağlantıları inceleriz. Taşınacak sayfalarla yönlendirmeleri birlikte belirleriz.',
        ],
        [
          'Yayın sonrası destek nasıl ilerliyor?',
          'Güncelleme ve bakım ihtiyaçlarınıza göre destek kapsamını ve süresini teklif aşamasında belirleriz.',
        ],
      ],
    },
    en: {
      headline: 'What makes a website work?',
      benefits: [
        ['Fits every screen', 'Navigation and content adapt to your phone.'],
        ['Loads quickly', 'We size images for the screen that displays them.'],
        ['Clear search results', 'Edit titles and descriptions for individual pages.'],
        ['You’re in control', 'Use the CMS to create, preview and publish updates.'],
      ],
      solutions: [
        ['Company website', 'Introduce your team and direct visitors to the right service.'],
        ['Landing page', 'Focus on one offer and collect enquiries with a short form.'],
        ['Portfolio', 'Show selected projects in a filterable gallery.'],
        ['Product site', 'Compare features and invite visitors to request a demo.'],
        ['Website redesign', 'Move existing content and redirect old links.'],
      ],
      included: ['Technical SEO setup', 'Speed and browser tests', 'Deployment'],
      process: ['Discovery', 'Design', 'Development', 'Testing', 'Launch'],
      pricing: {
        reason:
          'We plan the budget and timeline around page templates, content migration and the systems you need to connect.',
        extras: 'Additional languages, booking system, maintenance',
      },
      faq: [
        [
          'When will my site go live?',
          'We include a launch schedule once we know the page structure and when content will be ready.',
        ],
        [
          'Are domain and hosting included?',
          'We can use your existing accounts. We list new setup and renewal fees separately.',
        ],
        [
          'Can I edit the content?',
          'Yes, with a CMS. It’s included in Signature, optional with Business and unavailable with Essential.',
        ],
        [
          'Can you migrate my site?',
          'We review existing pages and links, then agree on content and redirects.',
        ],
        [
          'Do you offer ongoing support?',
          'We agree on the scope and duration of maintenance when preparing your proposal.',
        ],
      ],
    },
  },
  'e-commerce': {
    tr: {
      headline: 'Sepetten teslimata kadar.',
      benefits: [
        ['Kolay alışveriş', 'Müşterileriniz sepeti terk etmeden ürün adedini değiştirsin.'],
        ['Ödeme seçenekleri', 'Seçtiğiniz ödeme altyapısını mağazanıza bağlarız.'],
        ['Güncel stok', 'Ürün azaldığında ekibiniz haberdar olsun.'],
        ['Sipariş takibi', 'Hazırlık ve kargo durumlarını tek ekrandan izleyin.'],
      ],
      solutions: [
        ['Marka mağazası', 'Koleksiyonları öne çıkarın, ürünleri renk ve bedene göre filtreleyin.'],
        ['Bayi portalı', 'Bayilere özel fiyat ve ürün grupları gösterin.'],
        ['Dijital ürünler', 'Ödeme sonrasında indirme bağlantısını paylaşın.'],
        ['Mağaza taşıma', 'Ürünlerinizi ve varyantları yeni mağazanıza aktarın.'],
      ],
      included: ['Mobil sepet tasarımı', 'Test siparişi', 'Mağaza yönetimi eğitimi'],
      process: ['Katalog', 'Mağaza tasarımı', 'Bağlantılar', 'Test siparişi', 'Açılış'],
      pricing: {
        reason: 'Ürün çeşitliliği, ödeme sağlayıcıları ve stok bağlantıları kurulum kapsamını belirler.',
        extras: 'Pazaryeri bağlantısı, bayi fiyatları',
      },
      faq: [
        [
          'Mevcut ürünleri taşıyabilir miyiz?',
          'Katalog dosyanızı inceleyip örnek ürünlerle aktarım testi yaparız.',
        ],
        [
          'Hangi ödeme sistemlerini kullanabilirim?',
          'Satış ülkenize ve mağaza altyapınıza uygun sağlayıcıları birlikte değerlendiririz.',
        ],
        [
          'Kargoyu nasıl takip ederim?',
          'Kargo firmanızın sunduğu bağlantıya göre takip numarası ve teslimat durumlarını panele alabiliriz.',
        ],
      ],
    },
    en: {
      headline: 'From cart to delivery.',
      benefits: [
        ['Simple shopping', 'Let shoppers adjust quantities in the cart.'],
        ['Payment options', 'Connect your chosen payment provider.'],
        ['Live inventory', 'Alert your team when stock runs low.'],
        ['Order tracking', 'Follow packing and shipping in one place.'],
      ],
      solutions: [
        ['Brand store', 'Feature collections with size and colour filters.'],
        ['Wholesale portal', 'Display customer-specific pricing and product groups.'],
        ['Digital products', 'Share a download link after payment.'],
        ['Store migration', 'Transfer your products and variants to a new store.'],
      ],
      included: ['Mobile cart design', 'Test order', 'Store training'],
      process: ['Catalogue', 'Store design', 'Connections', 'Test order', 'Launch'],
      pricing: {
        reason: 'Product variants, payment providers and stock integrations determine the setup effort.',
        extras: 'Marketplace integrations, wholesale pricing',
      },
      faq: [
        ['Can we migrate products?', 'We inspect your catalogue and test importing a small sample.'],
        [
          'Which payment options can I offer?',
          'We review providers that support your market and store platform.',
        ],
        [
          'Can I track deliveries?',
          'Depending on the carrier integration, we can display tracking numbers and delivery status in your dashboard.',
        ],
      ],
    },
  },
  'custom-software': {
    tr: {
      headline: 'Günlük işleri kolaylaştıralım.',
      benefits: [
        ['Tek bir güncel kayıt', 'Farklı Excel dosyalarındaki müşteri bilgilerini tek panelde toplayın.'],
        ['İşler otomatik ilerlesin', 'Yeni bir talep geldiğinde ilgili ekibe otomatik atayın.'],
        ['Araçlarınız birlikte çalışsın', 'Onaylanan siparişi muhasebeye tekrar yazmadan aktarın.'],
        ['İş yükünü görün', 'Bekleyen ve tamamlanan işleri bir bakışta karşılaştırın.'],
      ],
      solutions: [
        ['Müşteri yönetimi · CRM', 'İlk görüşmeden satışa kadar tüm müşteri geçmişini aynı kayıtta tutun.'],
        ['Kaynak planlama · ERP', 'Satın alma, stok ve finans kayıtlarını birbirine bağlayın.'],
        ['Yönetim panelleri', 'Siparişleri ve ekiplerin sorumluluklarını tek ekrandan izleyin.'],
        ['Müşteri portalları', 'Müşterileriniz belgelerine ve taleplerine kendi hesaplarından ulaşsın.'],
        ['Randevu sistemleri', 'Uygun saatleri paylaşın ve çakışan rezervasyonları önleyin.'],
        ['Stok ve depo yönetimi', 'Ürünlerin depolar ve şubeler arasındaki hareketini takip edin.'],
        ['B2B ve bayi sistemleri', 'Her bayiye özel fiyat ve sipariş onay kuralları belirleyin.'],
        ['İş otomasyonları', 'Tekrarlanan görevleri kurallara bağlayın.'],
        ['API entegrasyonları', 'Farklı uygulamalar arasında veri aktarın.'],
        ['SaaS ürün geliştirme', 'Abonelikle çalışan bir dijital ürün geliştirin.'],
      ],
      included: [],
      process: ['Analiz', 'Planlama', 'Prototip', 'Geliştirme', 'Test', 'Teslim', 'Destek'],
      faq: [
        [
          'Geliştirme ne kadar sürer?',
          'Önce ilk sürümde hangi işlerin tamamlanacağını belirler, her aşamanın takvimini teklifimizde paylaşırız.',
        ],
        [
          'Özel yazılım maliyeti nasıl belirlenir?',
          'Modüllerin kapsamını, kullanıcı rollerini, veri aktarımını ve entegrasyonları değerlendirerek teklif hazırlarız.',
        ],
        [
          'Mevcut yazılımımı geliştirebilir misiniz?',
          'Kod yapısını, erişim izinlerini ve bağlantı seçeneklerini inceleyerek hangi bölümleri geliştirebileceğimizi belirleriz.',
        ],
        [
          'Küçük bir sürümle başlayabilir miyiz?',
          'Evet. En sık kullandığınız iş akışını seçip ilk sürümü ekibinizle deneyebiliriz.',
        ],
        [
          'Telefon ve tablette çalışır mı?',
          'Sahada kullanacağınız ekranları telefon ve tablet için tasarlayıp hedef cihazlarda test edebiliriz.',
        ],
        [
          'Kaynak kodlar bana mı ait olacak?',
          'Kaynak kod teslimini, kullanım haklarını ve varsa üçüncü taraf lisanslarını sözleşmede netleştiririz.',
        ],
        [
          'Verilerim nerede saklanacak?',
          'Sunucu konumunu, erişim yetkilerini ve yedekleme ihtiyaçlarını kurulum öncesinde birlikte belirleriz.',
        ],
        [
          'Yeni özellikler ekleyebilir miyiz?',
          'Evet. Geri bildirimleri önceliklendirip sonraki sürümü planlarız.',
        ],
        [
          'Bakım ve destek nasıl ilerler?',
          'Güncelleme, bakım ve destek sürelerini ihtiyacınıza göre ayrıca planlarız.',
        ],
      ],
    },
    en: {
      headline: 'Make everyday work easier.',
      benefits: [
        ['One up-to-date record', 'Bring customer data from separate spreadsheets into one dashboard.'],
        ['Automate routine work', 'Route new requests to the right team automatically.'],
        ['Connect your tools', 'Send approved orders to accounting without retyping them.'],
        ['See the workload', 'Compare pending and completed tasks at a glance.'],
      ],
      solutions: [
        ['Customer management · CRM', 'Keep a single customer history from first contact to sale.'],
        ['Resource planning · ERP', 'Connect purchasing, stock and finance records.'],
        ['Dashboards', 'Track orders and team responsibilities in one view.'],
        ['Client portals', 'Let clients access documents and requests in their own accounts.'],
        ['Scheduling', 'Share available times and prevent double bookings.'],
        ['Inventory management', 'Track goods between warehouses and branches.'],
        ['B2B and dealer portals', 'Set prices and approval rules for each dealer.'],
        ['Workflow automation', 'Automate recurring tasks with rules.'],
        ['API integrations', 'Exchange data between applications.'],
        ['SaaS development', 'Build a subscription-based product.'],
      ],
      included: [],
      process: ['Analysis', 'Planning', 'Prototype', 'Development', 'Testing', 'Launch', 'Support'],
      faq: [
        [
          'How long does development take?',
          'We agree on the first release and include a timeline for each phase in our proposal.',
        ],
        [
          'How is the cost calculated?',
          'We consider module complexity, user roles, data migration and integrations.',
        ],
        [
          'Can you improve existing software?',
          'We review code, access and integration options to identify feasible changes.',
        ],
        ['Can we start small?', 'Yes. We can test one frequent workflow with your team first.'],
        [
          'Will it work on phones and tablets?',
          'We can design mobile workflows and test them on your target devices.',
        ],
        [
          'Will I own the source code?',
          'We specify source delivery, usage rights and third-party licences in the agreement.',
        ],
        ['Where will my data be stored?', 'We agree on server location, access and backups before setup.'],
        ['Can we add features later?', 'Yes. We prioritise feedback and plan the next release.'],
        ['How does support work?', 'We agree on updates, maintenance and support periods separately.'],
      ],
    },
  },
  'digital-marketing': {
    tr: {
      headline: 'Dijitalde büyümenin dört adımı.',
      benefits: [
        ['Doğru müşterilere ulaşın', 'Konum ve ziyaret geçmişine göre hedef kitlenizi belirleyin.'],
        ['Aramalarda öne çıkın', 'Sayfa başlığınızın arama sonucunda nasıl göründüğünü inceleyin.'],
        ['Reklam bütçenizi yönetin', 'Arama ve sosyal medya reklamları arasındaki dağılımı değiştirin.'],
        ['Sonuçları takip edin', 'Ziyaret ve satış eğilimlerini karşılaştırın.'],
      ],
      solutions: [
        ['SEO', 'Müşterilerinizin aradığı konuları belirler, sayfa yapısını ve içeriği düzenleriz.'],
        ['Google Ads', 'Arama ve alışveriş kampanyalarını ürünlerinize göre planlarız.'],
        ['Meta Ads', 'Instagram ve Facebook reklamlarında farklı kitleleri ve mesajları test ederiz.'],
        ['Sosyal medya yönetimi', 'Markanız için içerik takvimi ve yayın düzeni oluştururuz.'],
        ['İçerik pazarlaması', 'Müşterilerinizin sorularını yanıtlayan rehber ve blog içerikleri planlarız.'],
        [
          'Dönüşüm optimizasyonu',
          'Ziyaretçilerin alışverişi bıraktığı adımları bulup iyileştirmeleri test ederiz.',
        ],
        ['Analiz ve raporlama', 'Ziyaretleri, form taleplerini ve satışları kanal bazında inceleriz.'],
        ['Pazarlama otomasyonları', 'Müşteri davranışına göre e-posta ve hatırlatma akışları tasarlarız.'],
      ],
      included: [],
      process: ['Analiz', 'Strateji', 'Uygulama', 'Ölçüm', 'Optimizasyon'],
      faq: [
        [
          'Nereden başlamalıyım?',
          'Hedefinizi ve bugün kullandığınız kanalları paylaşın. İlk görüşmede hangi sonucu takip edeceğimizi birlikte belirleyelim.',
        ],
        [
          'Reklam vermeden başlayabilir miyim?',
          'Evet. Teknik SEO, içerik ve mevcut ziyaretçilerinizin deneyimine odaklanabiliriz.',
        ],
        [
          'Reklam bütçesini nasıl planlarız?',
          'Hedef kitlenizi ve kanalları belirleyip küçük bir denemeyle sonuçları ölçeriz.',
        ],
        [
          'SEO ne zaman sonuç verir?',
          'Rekabet ve sitenin mevcut durumu süreyi etkiler. Arama görünürlüğünü ve gelen talepleri birlikte izleriz.',
        ],
        [
          'Reklam hesabını kim yönetecek?',
          'Önce hesabın sahipliğini ve ekibin hangi yetkilere ihtiyaç duyduğunu netleştiririz. Şifrelerinizi paylaşmanız gerekmez.',
        ],
        [
          'Mevcut ajansımdan geçebilir miyim?',
          'Hesap erişimlerinizi, kampanya geçmişini ve ölçüm ayarlarını inceleyerek geçiş planlarız.',
        ],
        [
          'Sonuçları nasıl takip edeceğim?',
          'Hedefinize göre form talepleri, satış veya trafik gibi ölçümleri kanal bazında raporlarız.',
        ],
        [
          'Satış veya sıralama garantisi veriyor musunuz?',
          'Hayır. Hedefleri birlikte belirler, sonuçları ölçer ve değişikliklerin etkisini paylaşırız.',
        ],
      ],
    },
    en: {
      headline: 'Four steps to digital growth.',
      benefits: [
        ['Reach the right people', 'Define your audience by location and visit history.'],
        ['Stand out in search', 'Preview how a page title appears in search.'],
        ['Manage ad spend', 'Adjust the split between search and social ads.'],
        ['Track outcomes', 'Compare traffic and sales trends.'],
      ],
      solutions: [
        ['SEO', 'We research customer searches and refine site structure and content.'],
        ['Google Ads', 'We plan search and shopping campaigns around your products.'],
        ['Meta Ads', 'We test audiences and messages on Instagram and Facebook.'],
        ['Social media management', 'We plan a publishing calendar for your brand.'],
        ['Content marketing', 'We plan guides and articles around customer questions.'],
        ['Conversion optimisation', 'We identify checkout friction and test improvements.'],
        ['Analytics and reporting', 'We track visits, enquiries and sales by channel.'],
        ['Marketing automation', 'We design email and reminder flows around customer actions.'],
      ],
      included: [],
      process: ['Analysis', 'Strategy', 'Launch', 'Measurement', 'Optimisation'],
      faq: [
        [
          'Where do we start?',
          'Share your goals and current channels. We’ll choose a measurable outcome together.',
        ],
        [
          'Can I start without ads?',
          'Yes. We can focus on technical SEO, content and your existing visitors.',
        ],
        ['How do we plan ad spend?', 'We choose audiences and channels and start with a small test.'],
        [
          'When will SEO show results?',
          'Timing depends on competition and your starting point. We track visibility and enquiries together.',
        ],
        [
          'Who manages the ad account?',
          'We confirm account ownership and agree on permissions. You don’t need to share passwords.',
        ],
        [
          'Can I switch agencies?',
          'We review account access, campaign history and tracking before planning the transition.',
        ],
        [
          'How can I follow results?',
          'We report on the metrics that matter to you, such as enquiries, sales or traffic by channel.',
        ],
        [
          'Do you guarantee sales or rankings?',
          'No. We agree on goals, measure results and share the impact of changes.',
        ],
      ],
    },
  },
}

export function benefitExamples(kind: ServiceKey, tr: boolean) {
  return {
    'web-design': [
      ['1440 px', '390 px'],
      ['PNG', 'WebP'],
      ['erviox.com', 'erviox.com / blog'],
      tr ? ['Taslak', 'Yayında'] : ['Draft', 'Published'],
    ],
    'e-commerce': [
      ['1 ×', '2 ×'],
      tr ? ['Kart', 'Havale'] : ['Card', 'Transfer'],
      tr ? ['Stokta', 'Az kaldı'] : ['In stock', 'Low stock'],
      tr ? ['Hazırlanıyor', 'Kargoda'] : ['Packing', 'Shipped'],
    ],
    'custom-software': [
      tr ? ['Excel', 'Tek panel'] : ['Excel', 'Dashboard'],
      tr ? ['Yeni talep', 'Atandı'] : ['Request', 'Assigned'],
      ['API', 'API ✓'],
      tr ? ['Bekleyen', 'Tamamlanan'] : ['Pending', 'Complete'],
    ],
    'digital-marketing': [
      tr ? ['Yeni ziyaretçi', 'Geri dönen'] : ['New visitor', 'Returning'],
      ['40%', '70%'],
      tr ? ['Arama', 'Sosyal'] : ['Search', 'Social'],
      tr ? ['Form', 'Satış'] : ['Enquiry', 'Sale'],
    ],
  }[kind]
}
