# GROWTH-01 · Sorgu fırsatı puanlama

4 Aralık 2026. Repo kökünde `python scripts/scoreSeoOpportunities.py QUERY_MAP.csv` mevcut sorgu, canonical hedef, 100 üzerinden puan ve eksik kanıtları CSV olarak üretir. Gerçek sorgu haritası güncel GSC/CRM/rakip SERP verisi içermediği için bu çalıştırmada puan yayımlanmadı.

Sorgu haritasının bir kopyasına aşağıdaki beş ölçüt ve her biri için aynı adın sonuna _source eklenmiş kaynak sütunu eklenir. Kaynak kaydı tarih, dönem, ülke, cihaz, rapor/URL ve değerlendirilen bulguyu içermelidir. Kişisel veri veya CRM müşteri kaydı kullanılmaz. Ağırlıklı toplam / 5 sonucu 100 üzerinden ölçülür. Puan eksikse veya herhangi bir puanın kanıtı yoksa toplam boş kalır; eksik kanıt ayrıca gösterilir.

| Sütun | Ağırlık | 1 / 3 / 5 için karar dayanağı |
|---|---:|---|
| commercial_intent | 30 | Bilgi arama / hizmet değerlendirme / açık teklif veya ajans seçimi. CRM’de gerçek nitelikli fırsatla destekleniyorsa rapor dönemini yaz. |
| gsc_opportunity | 25 | Doğrulanmış zayıf fırsat / görünürlük olup düşük pay / yüksek ticari değerle desteklenen 4–15 konum aralığı. 3 ve 16 aylık GSC mülkü ve kırılımı gerekir. |
| demand_serp_fit | 20 | Talep veya sonuç türü uyumsuz / karışık / doğrulanmış talep ile ilk 10 sonuçta hedef sayfa türü örtüşüyor. |
| content_gap | 15 | Güncel içerik yeterli / bölüm eksiği / yanıtlanmamış ve üretilebilir özgül ihtiyaç. |
| original_evidence | 10 | Kanıt üretimi zayıf / kaynak ve yöntem belirli / sahipliği ve dönemi doğrulanmış özgün veri mevcut. |

2 ve 4 ara değerlendirmelerdir. Semrush verisi eksikse hacim N/A olarak tutulur. Hazır veri ve doğrulanmış puan olmadığında öğretici test örnekleri yayın sırasını değiştirmez. Testte tüm 1’ler 20, tüm 5’ler 100, diğerleri 5 iken ticari niyet 1 olunca 76; kaynaksız puan boş, aralık dışı puan reddedildi. Mevcut sorgu haritasındaki kayıtların tamamı eksik veri durumunu verdi. Tam kabul için güncel GSC, talep/ilk 10 SERP, CRM ve içerik karşılaştırmasının gerçek verileri gerekir.

## 30.12.2026 · İlk aday listesi (puan değil)

100 üzerinden puan yayımlanmadı: 3 ve 16 aylık veri yok, mülk 22.12.2026'da başlıyor. Aşağıdaki liste 22–29.12 arası Search Console verisidir (29.12 kesinleşmemiş olabilir). Gösterimler, Google'ın metnini gizlemediği aramalardan ve ilgili sayfalardan gelir.

| Sıra | Konu | Ticari niyet | Önde görünen sayfa (gösterim, sıra) | Hizmet sayfası (gösterim, sıra) | Ne yapıldı / yapılacak |
|--:|---|---|---|---|---|
| 1 | Google Ads | Yüksek ("ads ajansı", "yönetimi") | Kurulum yazısı: 16, 17. sıra | `/saglik-turizmi-google-ads`: 4, 37. sıra | Yazının başına hizmet bağlantısı eklendi |
| 2 | Saç ekimi | Yüksek | `/sac-ekimi-reklam-ajansi`: 9, 31. sıra | aynı sayfa | D3 deneyi sürüyor, dokunulmadı |
| 3 | CRM | Orta | Kurulum yazısı: 14, 22. sıra | CRM yazılımı: 21, 67. sıra | Yazının başına hizmet bağlantısı eklendi |
| 4 | GEO ve ChatGPT | Yüksek ("geo hizmeti", "geo danışmanlığı") | ChatGPT SEO yazısı: 6, 27. sıra | GEO hizmeti: 56, 78. sıra | İki yazının başına hizmet bağlantısı eklendi |
| 5 | Antalya | Yüksek | Eski web sitesi yazısı: 7, 16. sıra | Ajans sayfası: 5, 55. sıra | Yazı ajans sayfasıyla birleşti; Google'ın yeni adrese geçmesi bekleniyor |
| 6 | Web sitesi | Yüksek | — | `/saglik-turizmi-web-sitesi`: 5, 66. sıra | Ocak sonu verisiyle incelenecek |

Ortak bulgu: ticari aramalarda yazılar, hizmet sayfalarının önünde. Bu yazılarda hizmet bağlantısı sayfanın sonundaydı. Yeni bağlantılar telefonda sayfanın yüzde 16–25'inde. Tam puanlama Ocak sonunda, 28 günlük veriyle yapılacak.
