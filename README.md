# Erviox

Nuxt 4 ve Strapi 5 bağımsız çalışır. Yerel geliştirme için Node 24, pnpm 10.30 ve Docker Compose kullanılır.

1. Kök dizinde `pnpm install` çalıştırın.
2. Yerel olarak oluşturulan `apps/cms/.env` dosyası yoksa `.env.example` üzerinden oluşturun. Her değer için ayrı bir `openssl rand -hex 32` çıktısı kullanın. APP_KEYS için virgülle ayrılmış iki değer girin.
3. `docker compose --env-file apps/cms/.env up -d db` ile yerel PostgreSQL'i başlatın.
4. `npm run cms` ile Strapi'yi açın. localhost:1337/admin üzerinden yönetici oluşturup İngilizceye Türkçeyi (tr) ekleyin. Homepage içeriğini iki dilde yayınlayın.
5. Homepage find izniyle özel bir API token oluşturun. apps/web/.env.example dosyasını apps/web/.env olarak kopyalayın ve NUXT_STRAPI_TOKEN değerini girin. Token boşken örnek metinler gösterilir.
6. Ayrı terminalde `npm run dev` çalıştırın. /en ve /tr sayfalarını kontrol edin.

## Yayın öncesi

Compose yalnızca yerel veritabanını kapsar. Coolify için iki uygulama imajı, kalıcı medya depolaması, yedekleme ve üretim ortam değişkenleri hazırlanacak. NUXT_PUBLIC_SITE_URL değerini son eğik çizgi olmadan girin. CMS gizli anahtarlarını üretimde ayrı oluşturun.
