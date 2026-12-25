type Language = 'tr' | 'en'
type Article = {
  slug: string
  category: string
  title: string
  summary: string
  sections: [heading: string, body: string][]
}
export type BlogPost = Record<Language, Article> & {
  art: 'brief' | 'store' | 'flow' | 'speed' | 'language' | 'handover' | 'integration'
  image: string
}
export const blogIndexPath = (lang: Language) => '/' + lang + '/blog'
export const blogCopy = {
  tr: {
    title: 'Erviox Blog',
    description: 'Web, tasarım ve yazılım kararlarınıza yardımcı olacak kısa rehberler.',
    featured: 'Öne çıkan yazı',
    search: 'Yazılarda ara',
    empty: 'Aramanızla eşleşen yazı bulunamadı.',
    clear: 'Aramayı temizle',
    read: 'Yazıyı oku',
    back: 'Tüm yazılar',
    more: 'Diğer yazılar',
    play: 'Otomatik kaydırmayı başlat',
    pause: 'Otomatik kaydırmayı duraklat',
    previous: 'Önceki yazı',
    next: 'Sonraki yazı',
  },
  en: {
    title: 'Erviox Blog',
    description: 'Short guides to help you make decisions about websites, design and software.',
    featured: 'Featured article',
    search: 'Search articles',
    empty: 'No articles match your search.',
    clear: 'Clear search',
    read: 'Read article',
    back: 'All articles',
    more: 'More articles',
    play: 'Start autoplay',
    pause: 'Pause autoplay',
    previous: 'Previous article',
    next: 'Next article',
  },
}
function pexels(id: number, file = 'pexels-photo-' + id) {
  return 'https://images.pexels.com/photos/' + id + '/' + file + '.jpeg?auto=compress&cs=tinysrgb&w=800'
}
export const posts: BlogPost[] = [
  {
    art: 'brief',
    image: pexels(196644),
    tr: {
      slug: 'web-sitesi-proje-ozeti',
      category: 'Web tasarımı',
      title: 'Yeni bir web sitesi için ilk görüşmeye nasıl hazırlanılır?',
      summary: 'Sayfa listesi hazırlamadan önce yanıtlayabileceğiniz üç soru var.',
      sections: [
        [
          'Siteyi kim kullanacak?',
          'Herkese hitap etmek yerine son müşterinizin size nasıl ulaştığını anlatın. Örneğin bir mimar, projesine uygun aydınlatma ürünlerini ararken ölçüleri ve montaj detaylarını görmek isteyebilir. Evine lamba alan biri içinse ürünün odada nasıl göründüğü daha önemlidir.',
        ],
        [
          'Ziyaretçi ne yapabilmeli?',
          '“Ürünlerimizi tanıtalım” hedefini somut bir işleme çevirin. Mimar ürünleri karşılaştırıp teknik çizimi indirebilmeli ve seçtiği ürünün koduyla fiyat isteyebilmeli. Bu cümle, tasarım ekibine hem sayfaları hem de aralarındaki bağlantıları tarif eder.',
        ],
        [
          'Elinizde neler var?',
          'Bir ürünün fotoğrafını, teknik belgesini ve örnek teklif talebini görüşmeye getirin. Tek bir gerçek örnek üzerinden hangi içeriklerin eksik olduğunu ve ilk sürümde neye öncelik verileceğini belirlemek kolaylaşır.',
        ],
      ],
    },
    en: {
      slug: 'website-project-brief',
      category: 'Web design',
      title: 'How do you prepare for your first website meeting?',
      summary: 'Three questions to answer before you start listing pages.',
      sections: [
        [
          'Who will use the site?',
          'Describe how your last customer found you. An architect choosing lighting needs dimensions and installation details. Someone shopping for a lamp at home may care more about how it looks in a room.',
        ],
        [
          'What should visitors be able to do?',
          'Turn “showcase our products” into a task. An architect should be able to compare products, download a drawing and request a quote with the product code attached. That sentence describes both the pages and the connections between them.',
        ],
        [
          'What do you have already?',
          'Bring a photo, a technical sheet and a sample quote request for one product. A real example makes it easier to spot missing content and agree on what the first release needs.',
        ],
      ],
    },
  },
  {
    art: 'store',
    image: pexels(112811),
    tr: {
      slug: 'urun-sayfasi',
      category: 'E-ticaret',
      title: 'Ürün sayfanız müşterinin hangi sorularını yanıtlıyor?',
      summary: 'Bir masa lambası üzerinden fotoğraftan teslimata kadar satın alma kararını inceleyelim.',
      sections: [
        [
          'Masama sığar mı?',
          'Yakın plan fotoğraf malzemeyi gösterir ama ürünün boyutunu anlatmakta zorlanır. Lambayı bir çalışma masasında gösteren ikinci bir kare ekleyin. Yükseklik ve taban çapını da görselin yanında belirtin.',
        ],
        [
          'Seçtiğim model hangisi?',
          'Müşteri siyah gövdeyi seçtiğinde fotoğraf, stok bilgisi ve fiyat aynı modele ait olmalı. Sepette yalnızca ürün adı görünüyorsa alıcı rengini kontrol etmek için geri dönmek zorunda kalır.',
        ],
        [
          'Ne zaman elime geçer?',
          'Üretim süresi ile kargoda geçen süreyi ayırın. Sipariş üzerine üretilen bir ürün için tahmini çıkış tarihini satın alma düğmesinin yanında gösterin. Son olarak sayfayı telefonda açıp bu üç soruyu yanıtlamayı deneyin.',
        ],
      ],
    },
    en: {
      slug: 'product-page',
      category: 'E-commerce',
      title: 'Which questions does your product page answer?',
      summary: 'Follow a shopper choosing a desk lamp, from the first photo to delivery.',
      sections: [
        [
          'Will it fit?',
          'A close-up shows the finish but gives little sense of scale. Add a second photo of the lamp on a desk. Place its height and base diameter beside the image.',
        ],
        [
          'Which version am I buying?',
          'When a shopper selects a black finish, the photo, price and stock should all match. Show the finish in the cart too so they can confirm their choice without leaving checkout.',
        ],
        [
          'When will it arrive?',
          'Separate production time from shipping time. For a made-to-order lamp, show the expected dispatch date near the purchase button. Open the page on your phone and see if you can answer all three questions.',
        ],
      ],
    },
  },
  {
    art: 'flow',
    image: pexels(3861969),
    tr: {
      slug: 'ilk-otomasyon',
      category: 'Otomasyon',
      title: 'İlk hangi işi otomatikleştirmeli?',
      summary: 'Teklif taleplerinin izini sürerek doğru başlangıç noktasını bulun.',
      sections: [
        [
          'Bir talebi takip edin',
          'Son gelen teklif formunu açın. Kim okudu, hangi alanları tabloya kopyaladı, kime haber verdi? Her adımın yanına geçen süreyi ve haftalık tekrar sayısını yazın.',
        ],
        [
          'Kurallı adımları ayırın',
          'Formdaki şirket adını ve e-postayı müşteri kaydına taşımak net bir kuraldır. İndirim oranını belirlemek ise deneyim gerektirebilir. Önce kayıt oluşturmayı ve sorumlu kişiye bildirim göndermeyi deneyin.',
        ],
        [
          'Eksik bilgiyi hesaba katın',
          'Aynı form iki kez gelirse veya telefon alanı boşsa ne olacağını belirleyin. İlk hafta otomatik kayıtları gelen formlarla karşılaştırın. Kazanılan süreyle birlikte düzeltilmesi gereken kayıtları da sayın.',
        ],
      ],
    },
    en: {
      slug: 'first-automation',
      category: 'Automation',
      title: 'Which task should you automate first?',
      summary: 'Trace a quote request to find a useful starting point.',
      sections: [
        [
          'Follow one request',
          'Open the latest quote form. Who read it, what did they copy into a spreadsheet and whom did they notify? Note how long each step takes and how often it happens.',
        ],
        [
          'Isolate predictable steps',
          'Copying a company name and email into a customer record follows a clear rule. Setting a discount may take judgment. Start with creating the record and notifying its owner.',
        ],
        [
          'Plan for exceptions',
          'Decide how to handle duplicates or a missing phone number. During the first week compare incoming forms with the records created. Count corrections as well as time saved.',
        ],
      ],
    },
  },
  {
    art: 'speed',
    image: pexels(1092644),
    tr: {
      slug: 'mobil-site-hizi',
      category: 'Performans',
      title: 'Mobilde yavaş açılan bir siteyi nasıl inceleriz?',
      summary: 'İlk ekranın yüklenmesini üç ayrı aşamada değerlendirin.',
      sections: [
        [
          'Önce bekleme anını bulun',
          'Sayfayı telefonunuzda yeni bir sekmede açın. Uzun süre boş ekran mı görüyorsunuz, yoksa metin hemen gelip görsel mi gecikiyor? Bu iki durum farklı incelemeler gerektirir.',
        ],
        [
          'İlk görseli kontrol edin',
          'Telefona da masaüstündeki büyük fotoğraf gönderiliyorsa ekran genişliğine uygun bir sürüm deneyin. İlk ekranda görünen ana görseli yüklemek için kullanıcının kaydırmasını beklemeyin.',
        ],
        [
          'Etkileşimi de deneyin',
          'Menüyü görünür olur olmaz açın. Tepki gecikiyorsa ilk anda çalışan betikleri inceleyin. Değişiklikleri aynı cihaz ve bağlantıda birkaç kez deneyerek karşılaştırın.',
        ],
      ],
    },
    en: {
      slug: 'mobile-site-speed',
      category: 'Performance',
      title: 'Why does your site feel slow on mobile?',
      summary: 'Examine three moments in the first visit.',
      sections: [
        [
          'Locate the wait',
          'Open the page in a new tab on your phone. Is the screen blank, or does the text appear while you wait for a photo? Those symptoms call for different checks.',
        ],
        [
          'Check the first image',
          'If a phone receives the same large photograph as a desktop, try an image sized for the smaller screen. Avoid waiting for a scroll to load the main image that visitors see immediately.',
        ],
        [
          'Try the controls',
          'Open the menu as soon as it appears. If it takes time to respond, inspect the scripts running at startup. Repeat the test on the same device and connection after each change.',
        ],
      ],
    },
  },
  {
    art: 'language',
    image: pexels(87651, 'earth-blue-planet-globe-planet-87651'),
    tr: {
      slug: 'iki-dilli-site',
      category: 'İçerik',
      title: 'İki dilli bir sitede çevirinin ötesinde neler var?',
      summary: 'Dil değiştirirken ziyaretçinin kaldığı yeri koruyun.',
      sections: [
        [
          'Eşleşen sayfaları bağlayın',
          'Bir ürünün Türkçe sayfasında İngilizceyi seçen ziyaretçi aynı ürünün İngilizce karşılığına gitmeli. İki dilin adresleri farklı olsa bile içerik yönetiminde bu sayfaları eşleştirin.',
        ],
        [
          'Küçük metinleri izleyin',
          'Formu eksik bilgiyle gönderin. Hata mesajları, teşekkür ekranı ve otomatik e-posta hangi dilde? Bunları da çeviri listenize ekleyin.',
        ],
        [
          'İki dilde de gerçek içerikle deneyin',
          'En uzun menü başlığını ve en kısa düğme metnini telefonda kontrol edin. Yayından önce her iki dilde birer ziyaretçi gibi teklif talebi oluşturun.',
        ],
      ],
    },
    en: {
      slug: 'bilingual-website',
      category: 'Content',
      title: 'What else does a bilingual site need?',
      summary: 'Keep visitors on the right page when they switch languages.',
      sections: [
        [
          'Connect matching pages',
          'Switching to English on a Turkish product page should lead to that same product in English. Link the records in your content system even if their addresses differ.',
        ],
        [
          'Follow the small print',
          'Submit an incomplete form. Which language appears in the errors, confirmation screen and automated email? Add those messages to your translation list.',
        ],
        [
          'Test real content',
          'Check the longest navigation label and shortest button on a phone. Before launch, walk through a quote request in each language from start to finish.',
        ],
      ],
    },
  },
  {
    art: 'handover',
    image: pexels(3183150),
    tr: {
      slug: 'site-teslimi',
      category: 'Proje yönetimi',
      title: 'Web sitenizi teslim alırken neleri kontrol etmelisiniz?',
      summary: 'Son görüşmede ekibinizle birlikte deneyebileceğiniz üç günlük işlem.',
      sections: [
        [
          'Bir duyuru yayımlayın',
          'Yönetim paneline kendi hesabınızla girin. Bir duyuru oluşturun, kapak görselini değiştirin ve önizlemeyi telefonunuzda açın. Yardıma ihtiyaç duyduğunuz adımları kullanım rehberine ekletin.',
        ],
        [
          'Bir müşteri gibi formu doldurun',
          'İletişim formundan deneme mesajı gönderin. Mesajın doğru kişiye ulaştığını ve yanıtın gönderene döndüğünü kontrol edin. Bir çalışan izne çıktığında talepleri kimin takip edeceğini belirleyin.',
        ],
        [
          'Yenileme tarihlerini bulun',
          'Alan adı ve barındırma hizmetlerinin hangi hesaplardan yönetildiğini kontrol edin. Yenileme tarihlerini ekip takvimine ekleyin ve her kayıt için bir sorumlu belirleyin.',
        ],
      ],
    },
    en: {
      slug: 'website-handover',
      category: 'Project management',
      title: 'What should you check at website handover?',
      summary: 'Three everyday tasks to try during the final walkthrough.',
      sections: [
        [
          'Publish an announcement',
          'Sign in with your own account. Create a news item, change the cover photo and open the preview on your phone. Ask for any steps that needed help to be included in the guide.',
        ],
        [
          'Send a test enquiry',
          'Use the public contact form. Confirm that the message reaches the right person and that a reply goes back to the sender. Agree on who will cover incoming requests during holidays.',
        ],
        [
          'Locate renewal dates',
          'Check which accounts manage your domain and hosting. Put renewal dates on the team calendar and assign an owner to each entry.',
        ],
      ],
    },
  },
  {
    art: 'integration',
    image: pexels(270348),
    tr: {
      slug: 'stok-entegrasyonu',
      category: 'Yazılım',
      title: 'Mağaza ve depo aynı stok sayısını nasıl gösterir?',
      summary: 'Tek bir sipariş üzerinden iki sistemin nasıl birlikte çalıştığını inceleyin.',
      sections: [
        [
          'Ortak bir ürün kodu seçin',
          'Depoda “siyah masa lambası” diye geçen bir ürün sitede farklı bir adla listelenebilir. İki tarafta da aynı ürün kodunu kullanın. Farklı renklerin ve boyutların ayrı kodları olduğundan emin olun.',
        ],
        [
          'Satılabilir adedi tanımlayın',
          'Rafta beş lamba varsa ve ikisi bir sipariş için ayrıldıysa müşteriye üç adet gösterilmelidir. Hangi sistemin bu hesabı yapacağını ve iptal halinde ayrılan ürünlerin ne zaman satışa döneceğini belirleyin.',
        ],
        [
          'Bir siparişi baştan sona deneyin',
          'Deneme siparişi oluşturun, ardından iptal edin. Her adımda depodaki ve mağazadaki adetleri karşılaştırın. Bağlantı kesilirse ekibin hangi siparişleri kontrol etmesi gerektiğini gösteren bir liste hazırlayın.',
        ],
      ],
    },
    en: {
      slug: 'inventory-sync',
      category: 'Software',
      title: 'How can your store and warehouse agree on stock?',
      summary: 'Follow one order to see how two systems share inventory.',
      sections: [
        [
          'Match product codes',
          'The warehouse might use a different name for a black desk lamp than your store does. Give the same product a common code in both systems. Give each color and size its own code.',
        ],
        [
          'Define what is available',
          'If five lamps are on the shelf and two are reserved, shoppers should see three available. Decide which system calculates that number and when a cancellation releases reserved items.',
        ],
        [
          'Test a complete order',
          'Place a test order and cancel it. Compare stock counts at each step. Prepare a list showing your team which orders need attention if the connection drops.',
        ],
      ],
    },
  },
]
export const blogPath = (post: BlogPost, lang: Language) => '/' + lang + '/blog/' + post[lang].slug
