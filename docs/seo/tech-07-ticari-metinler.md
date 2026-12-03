# TECH-07 · Ticari arama niyeti ve sayfa metinleri

3 Aralık 2026. Ekteki CSV, güncel derlemenin sitemap’inde bulunan, NAV-01 envanterinde hizmet, ticari giriş, branş, şehir veya pazar rolü atanmış sayfaların niyetini, kelime kümesini, title, H1 ve açıklamasını bir araya getiriyor. Kaynaklar: docs/seo/nav-01-inventory.json ve npm run build sonrasında node scripts/technicalUrlInventory.mjs çıktısı.

Ana sayfanın ana niyeti klinik ve hastanelerin ajans seçimi. Türkçe title, H1 ve açıklama bu kullanıcıyı ve sunulan hizmeti adlandıracak biçimde güncellendi. Yerel Chromium testinde JavaScript kapalı/açık HTTP 200, tek H1, aynı beklenen title ve açıklama başlangıcı doğrulandı.

İçerik prodüksiyonu, performans pazarlama, sosyal medya ve CRM hizmetlerinin /hizmetler/ ile /saglik-turizmi- önekli eşleri aynı meta açıklamayı taşıyor. İki URL de aynı React hizmet bileşenini kullanıyor. Bu çiftlerin niyet ve içerik ayrımı netleşmeden yalnız meta açıklamayı farklılaştırmak yanıltıcı olur. Ticari kapsam dışındaki /ekip ve /ekibimiz ikilisinde de title, H1 ve açıklama aynı. Üretim kabulü ve hizmet çiftleri açık.
