type FaqContent = {
  label: string
  title: [string, string]
  description: string
  contact: string
  team: string
  prompt: string
  items: { question: string; answer: string }[]
}

export const faq: Record<'tr' | 'en', FaqContent> = {
  tr: {
    label: 'Sıkça sorulan sorular',
    title: ['Aklınızda', 'soru kalmasın.'],
    description: 'İlk tekliften teslim sonrası desteğe kadar en çok merak edilen soruları yanıtladık.',
    team: 'Erviox Destek',
    contact: 'Bize yazın',
    prompt: 'Merhaba! Size nasıl yardımcı olabiliriz?',
    items: [
      {
        question: 'Projem için nasıl teklif alabilirim?',
        answer:
          'Ne yapmak istediğinizi, kimlerin kullanacağını ve varsa hedef tarihinizi bize yazın. Hazır bir proje dosyanız olmasına gerek yok. Detayları birlikte netleştirip size kapsamı, takvimi ve ücreti içeren bir teklif hazırlayalım.',
      },
      {
        question: 'Projemin maliyeti nasıl belirleniyor?',
        answer:
          'Fiyatı tasarlanacak ekranlar, geliştirilecek özellikler ve bağlanacak sistemler belirler. Örneğin bir ürün kataloğuna online ödeme ve stok takibi eklendiğinde işin kapsamı genişler. Bütçenize göre hangi özelliklerle başlayacağımıza birlikte karar verebiliriz.',
      },
      {
        question: 'Projem ne kadar sürede tamamlanır?',
        answer:
          'Süre, projenin kapsamına ve içeriklerin ne kadarının hazır olduğuna bağlı. İlk görüşmeden sonra tasarım, geliştirme ve test aşamaları için bir takvim çıkarıyoruz. Sizden ne zaman içerik veya onay beklediğimizi de bu planda gösteriyoruz.',
      },
      {
        question: 'Mevcut sitemi veya yazılımımı yenileyebilir misiniz?',
        answer:
          'Evet. Önce mevcut sistemi ve yaşadığınız sorunları inceliyoruz. Hangi bölümleri koruyabileceğimizi, neleri yenilememiz gerektiğini ve varsa verileri nasıl taşıyacağımızı birlikte planlıyoruz.',
      },
      {
        question: 'Proje devam ederken değişiklik isteyebilir miyim?',
        answer:
          'Evet. Taslakları ve çalışan sürümleri incelerken geri bildirim verebilirsiniz. Bir değişiklik teslim tarihini veya bütçeyi etkiliyorsa işe başlamadan önce etkisini açıklayıp onayınızı alıyoruz.',
      },
      {
        question: 'Sitemin içeriklerini kendim güncelleyebilir miyim?',
        answer:
          'Evet. Yönetim panelinden hangi alanları değiştirmek istediğinizi başta belirliyoruz. Örneğin ürün ekleyebilir, görselleri yenileyebilir veya blog yazısı yayımlayabilirsiniz. Teslimde bu işlemleri birlikte deniyoruz.',
      },
      {
        question: 'Alan adı ve sunucu konusunda yardımcı oluyor musunuz?',
        answer:
          'Mevcut alan adınızı kullanabiliriz. Yeni bir alan adına veya sunucuya ihtiyacınız varsa seçenekleri birlikte değerlendiriyoruz. Kurulum, hesap erişimleri ve yenileme ücretlerinden kimin sorumlu olacağını teklif aşamasında netleştiriyoruz.',
      },
      {
        question: 'Teslimden sonra nasıl destek alabilirim?',
        answer:
          'Bir sorunla karşılaştığınızda veya yeni bir özelliğe ihtiyaç duyduğunuzda bize yazabilirsiniz. Teslim sonrası desteğin süresini, hangi işlemleri kapsadığını ve varsa bakım ücretini proje başlamadan önce birlikte belirliyoruz.',
      },
    ],
  },
  en: {
    label: 'Frequently asked questions',
    title: ['Your questions,', 'answered.'],
    description: 'From your first quote to support after launch, here’s what clients often ask us.',
    team: 'Erviox Support',
    contact: 'Write to us',
    prompt: 'Hi! How can we help?',
    items: [
      {
        question: 'How do I get a quote?',
        answer:
          'Tell us what you want to build, who will use it and whether you have a deadline. You don’t need a formal brief. We’ll work through the details together and send a proposal covering scope, timing and cost.',
      },
      {
        question: 'How do you price a project?',
        answer:
          'Pricing depends on the screens, features and integrations you need. For example, adding payments and inventory tracking to a product catalog increases the scope. We can help you choose which features to launch first based on your budget.',
      },
      {
        question: 'How long will my project take?',
        answer:
          'Timing depends on the scope and how much content is ready. After our first conversation, we’ll map out design, development and testing, including when we’ll need content or feedback from you.',
      },
      {
        question: 'Can you update my existing website or software?',
        answer:
          'Yes. We’ll review your current system and the issues you’re facing. Together we’ll decide what to keep, what to rebuild and how to move any existing data.',
      },
      {
        question: 'Can I request changes during the project?',
        answer:
          'Yes. You can share feedback as you review designs and working versions. If a change affects the schedule or budget, we’ll explain the impact and ask for your approval before proceeding.',
      },
      {
        question: 'Can I update my website content myself?',
        answer:
          'Yes. We’ll agree on what you want to edit from your dashboard. For example, you could add products, replace images or publish articles. We’ll walk you through those tasks at handover.',
      },
      {
        question: 'Can you help with domains and hosting?',
        answer:
          'We can use your existing domain or help you choose a new domain and hosting plan. We’ll clarify who handles setup, account access and renewal costs in the proposal.',
      },
      {
        question: 'How do I get support after launch?',
        answer:
          'Contact us if you run into an issue or need a new feature. Before the project starts, we’ll agree on the support period, what it covers and any maintenance fees.',
      },
    ],
  },
}
