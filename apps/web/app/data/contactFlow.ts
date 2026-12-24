export const contactFlow = {
  tr: {
    label: 'Örnek proje akışı',
    title: ['Mesajınızdan sonrasını', 'bize bırakın.'],
    description:
      'İlk mesajdan teklife kadar hangi adımda olduğunuzu ve sırada ne olduğunu sizinle paylaşırız.',
    steps: [
      [
        'Mesajınız bize ulaştı',
        'Paylaştığınız proje notlarını aldık. İlk olarak hedeflerinizi gözden geçireceğiz.',
      ],
      ['Projenizi inceliyoruz', 'Görüşmede birlikte netleştireceğimiz soruları hazırlıyoruz.'],
      [
        'Tanışma görüşmesi planlandı',
        'Görüşmede önceliklerinizi konuşup ilk sürümün kapsamını belirleyeceğiz.',
      ],
      ['Teklifiniz hazır', 'Proje kapsamını, teslim takvimini ve maliyeti tek bir belgede topladık.'],
    ],
  },
  en: {
    label: 'Example project timeline',
    title: ['You’ve reached out.', 'We’ll take it from here.'],
    description:
      'From your first message to our proposal, we’ll keep you informed about where things stand and what comes next.',
    steps: [
      ['Message received', 'We’ve received your project notes. We’ll start by reviewing your goals.'],
      ['Review in progress', 'We’re preparing questions to explore together on our call.'],
      [
        'Introductory call scheduled',
        'We’ll discuss your priorities and agree on the scope of the first release.',
      ],
      ['Your proposal is ready', 'We’ve put the scope, timeline and costs together in one document.'],
    ],
  },
} as const
