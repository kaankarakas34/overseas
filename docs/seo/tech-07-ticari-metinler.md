# TECH-07 · Ticari arama niyeti ve sayfa metinleri

3 Aralık 2026. Ekteki CSV, güncel derlemenin sitemap’inde bulunan, NAV-01 envanterinde hizmet, ticari giriş, branş, şehir veya pazar rolü atanmış sayfaların niyetini, kelime kümesini, title, H1 ve açıklamasını bir araya getiriyor. Kaynaklar: docs/seo/nav-01-inventory.json ve npm run build sonrasında node scripts/technicalUrlInventory.mjs çıktısı.

Ana sayfanın ana niyeti klinik ve hastanelerin ajans seçimi. Türkçe title, H1 ve açıklama bu kullanıcıyı ve sunulan hizmeti adlandıracak biçimde güncellendi. Yerel Chromium testinde JavaScript kapalı/açık HTTP 200, tek H1, aynı beklenen title ve açıklama başlangıcı doğrulandı.

İçerik prodüksiyonu, performans pazarlama, sosyal medya ve CRM hizmetlerinin /hizmetler/ ile /saglik-turizmi- önekli eşleri aynı meta açıklamayı taşıyor. İki URL de aynı React hizmet bileşenini kullanıyor. Bu çiftlerin niyet ve içerik ayrımı netleşmeden yalnız meta açıklamayı farklılaştırmak yanıltıcı olur. Ticari kapsam dışındaki /ekip ve /ekibimiz ikilisinde de title, H1 ve açıklama aynı. Üretim kabulü ve hizmet çiftleri açık.

## Dört hizmet çiftinin kararı

NAV-01’de performans reklam yönetimi, video/prodüksiyon, sosyal medya yönetimi ve CRM/lead takibi için her çiftte rol, niyet ve kelime kümesi aynı. NAV-02 alternatif adresi aynı hizmete eşliyor. Sekiz URL × iki Chromium modu test edildi. Statik belgelerde alternatif adresler kendilerini canonical gösteriyor; React yüklenince her çift aynı hizmet H1’ini, açıklamayı ve /hizmetler/ canonical adresini veriyor. Dört çift için ayrı ticari niyet kanıtı yok. İçerik kararı mevcut metni korumak. Canonical tutarsızlığı TECH-03 bulgusudur.

Tam beklenen title, H1, description ve canonical değerleri tech-07-hizmet-ciftleri.json içinde. Tekrar: npm run build, yerelde Vite preview başlat, CHROMIUM_EXECUTABLE=/usr/bin/chromium node scripts/auditCommercialPairs.mjs http://127.0.0.1:PORT çıktısını bu JSON ile karşılaştır. Test statik dosya için dizin adresini açar. Üretim HTTP yönlendirmesi ayrıca ölçülmelidir.

## 26 Aralık 2026 güncellemesi

CSV güncel derlemeden yenilendi: 44 ticari sayfa. Kısa adresler asıl sayfaya bağlı olduğu için, `/saglik-turizmi-reklam-ajansi` ise ana sayfaya birleştiği için listeden çıktı. Yukarıdaki dört hizmet çifti böylece kapandı.

- 201 sayfanın tamamında title, H1 ve açıklama tekil; tekrar yok.
- 15 başlık kısaltıldı. Türkçe başlıklardaki İngilizce ekler (Dental Marketing Turkey, IVF Marketing Turkey, UK Patient Acquisition) kalktı.
- LinkedIn sayfasının açıklamasındaki sonuç vaadi kalktı.
- Kullanıcının odak dışı bıraktığı dermatoloji, medikal estetik ve fizik tedavi başlıklarına dokunulmadı.
- Rehber sayfalarındaki uzun başlıklar marka ekinden geliyor; soru kısmı başta olduğu için bırakıldı.

## SORGU-02 sonrası kontrol (27.12.2026)

Onaylanan 19 ifadenin 13'ü 11 ticari sayfaya bağlı. Bu sayfaların title, H1 ve açıklamaları okundu; ifadelerdeki bütün kelimeler sayfa metninde geçiyor. Başlık değişikliği gerekmedi.
