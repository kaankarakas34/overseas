# TECH-03 · Hizmet canonical eşliği

3 Aralık 2026 · [E4N-174](https://linear.app/e4n/issue/E4N-174/tech-03-canonical-wwwnon-www-httphttps-301-ve-trailing-slash-kontrolu) · taban: 8ff3c3b.

## Mevcut durum

Canlı sitede /saglik-turizmi-reklam-ajansi, /saglik-turizmi-dijital-pazarlama, /uluslararasi-hasta-kazanimi, /saglik-turizmi-google-ads, /saglik-turizmi-meta-reklamlari ve /saglik-turizmi-landing-page HTTP 200 döndü. Aynı altı slug'ın /hizmetler/ sürümleri doğrudan 404. Statik HTML doğru kök adresleri bildirdiği halde React hizmet şablonu canonical için tüm hizmetlere /hizmetler/ öneki ekliyordu. İlk tarayıcı tekrarında Google Ads, Meta ve Landing Page örneklerinde 404 canonical görüldü; aynı kaynak kuralı diğer üç hizmeti de kapsıyordu.

Google Ads örneğinde HTTP non-www → HTTPS non-www → HTTPS www iki 308 adımı; HTTPS non-www, HTTP www ve sondaki slash varyantları birer 308 adımı ile var olan www HTTPS temiz URL'ye ulaştı. Kurallar değiştirilmedi. Bu bir örneklem; tüm 301/308 matrisi ve Google'ın seçtiği canonical henüz doğrulanmış değil.

## Taslak düzeltme ve kabul

Yalnız mevcut altı kök hizmetin React canonical, Open Graph, hreflang yolu ve Service/Breadcrumb JSON-LD kimliği var olan statik adresle eşleşir. İngilizce canonical mevcut ?lang=en davranışını sürdürür; JSON-LD hizmet kimliği aynı kök adrestir. /hizmetler/performans-pazarlama kontrol sayfası aynı kalır. Route tanımı, URL taşıma, redirect, sitemap kaynağı, header ve kampanya değişikliği yoktur.

`npm run build` ve `node scripts/verifyServiceCanonicals.cjs`: PASS. Chromium, gerçek tarayıcıda toplam yedi JS kapalı mevcut adresin canonical/OG, altı eski hedefin HTTP 404 ve yedi JS açık sayfanın TR/EN olmak üzere 14 canonical, OG, Service, Breadcrumb ve hreflang senaryosunu doğruladı. Playwright Chromium dışında bir tarayıcı kullanmak için CHROMIUM_EXECUTABLE tanımlanabilir.

Açık: taslak üretime alınmadı; geniş host/redirect/canonical örneklemi ve www/domain Search Console ile Google'ın seçtiği canonical bu kanıttan ayrı. Görev tamamı açık.
