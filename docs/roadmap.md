# Erviox geliştirme planı

İngilizce varsayılan dildir. Aynı Strapi belgesinin dil sürümleri documentId ile eşleşir. Dil değiştirirken hedef dilin slug değeri kullanılır. Yayınlanmamış karşılıklar hreflang listesine eklenmez.

| Bölüm | Türkçe | İngilizce | Strapi |
|---|---|---|---|
| Ana sayfa | /tr | /en | homepage |
| Hizmetler | /tr/hizmetler | /en/services | service |
| Projeler | /tr/projeler | /en/work | project |
| Ürünler | /tr/urunler | /en/products | product |
| Blog | /tr/blog | /en/blog | post |
| Hakkımızda | /tr/hakkimizda | /en/about | page |
| İletişim | /tr/iletisim | /en/contact | page |
| Yasal | /tr/yasal | /en/legal | page |

## Aşamalar

1. Nuxt ve Strapi derlemelerini doğrula. İki dilde farklı ana sayfa içeriği yayımlayıp SSR çıktısını karşılaştır.
2. Site ayarları, navigasyon, CTA, SEO ve medya bileşenlerini tanımla. Strapi Dynamic Zones ile izinli bölüm sırasını yönet. Her dil için slug çakışmalarını engelle.
3. Hizmet kartlarını CMS'e bağla. Proje detaylarını, blogu ve iletişim formunu oluştur. İçerik yoksa ürünler menüsünü gizle.
4. SVG önizlemeyi mobil alternatif olarak koru. Masaüstü için Three.js, GSAP ScrollTrigger ve işaretçi efektlerini performans ölçümüyle ekle.
5. Sitemap, yayın webhook'u ve dil bazlı cache temizleme ekle. Playwright ile mobil gezinme, klavye, reduced motion ve dil geçişini test et.
6. Coolify üzerinde önizleme ortamını kur. PostgreSQL ve medya geri yükleme testi yap. Core Web Vitals ölçümlerini al.
