# Haftalık rapora göre güçlendirme planı

Tarih: 30.12.2026. Veri: `haftalik/2026-12-30.md` (22–28.12), Search Console adres incelemesi, yerel `dist` iç bağlantı sayımı.

Okunan kaynaklar (seogeo klasörü): SGOS kuralları, SGOS araştırma ve araç kütüphanesi (V3), Aleyda Solis'in yapay zekâ arama kontrol listesi (V4). 123 kayıtlık kaynak veritabanının yalnız listesine bakıldı; içindeki makaleler tek tek açılmadı.

## Zayıf yerler ve yapılacaklar

| Sıra | Zayıf yer | Veri | Kaynaktaki dayanak | İş | Durum |
|--:|---|---|---|---|---|
| 1 | Sağlık turizmi SEO sayfası Google'da yok | `/saglik-turizmi-seo` son okuma 11.12; Google eski canonical'ı (`/hizmetler/uluslararasi-seo-hizmeti`) kullanıyor. Sitede 23.12'de düzeldi. `/saglik-reklam-ajansi` aynı durumda, son okuma 23.12, düzeltmeden önceki hâl | Liste 2: doğru canonical ve dizine açıklık | Search Console'da yeniden okuma iste | İstendi (30.12); Google'ın okuması bekleniyor |
| 2 | Ajans sayfalarına içeriden az bağlantı | Gövdeden bağlantı veren sayfa: İstanbul 9, klinik 6, ajans seçimi 7, web sitesi 7; reklam yönetimi 41, CRM 38 | DOC-03; liste 2 ve 3: açıklayıcı bağlantı, konu kümesi | İlgili yazılardan İstanbul ve klinik ajans sayfalarına 5–8'er doğal bağlantı; deney defterine yazılır | Yapıldı (30.12): İstanbul 9 → 14, klinik 6 → 10 (D7) |
| 3 | GEO hizmeti 78. sırada | 54 gösterim, 0 tıklama; 18 sayfadan bağlantı alıyor | Liste 7: özgün araştırma; SGOS 14: özgün veri | 26 ve 30 Aralık ölçümlerini kısa, tarihli bir örnek olarak sayfaya koy | Yapıldı (30.12), Türkçe ve İngilizce (D8) |
| 4 | Dizinde olmayan 17 sayfa daha | 10'unu Google bilmiyor, 7'sini keşfetti ama okumadı; hepsi 1–11 sayfadan bağlantı alıyor | Liste 2: iç bağlantı ile keşif | Önce ticari olanlar: `/doktor-web-sitesi-tasarimi`, `/blog/saglik-turizmi-reklam-ajansi-fiyatlari` | İkisine 1'er bağlantı eklendi (7 → 8); ikisi için de dizine ekleme istendi (30.12). Öbür 15 sayfa için istek gönderilmedi |
| 5 | Ajans önerilerinde anılmıyoruz | "İstanbul'da hangi ajanslar" sorusunda ChatGPT 0/1, Gemini 0/1; rakiplerin harita kaydı ve liste sitelerinde adı var | Liste 7; RES-03: bağımsız kaynakların rolü | Site dışı çalışma | Kullanıcı söylemeden başlanmaz |

## Bağlantı tek başına yetmiyor

CRM sayfası 38 sayfadan bağlantı aldığı hâlde 64. sırada. 2. iş bu yüzden kesin çözüm değil, ölçülecek bir denemedir.

## Şimdi yapılmayacaklar

- Hizmet sayfalarını uzatmak: kaynaklar uzunluğu ölçüt saymıyor; `/hizmetler/performans-pazarlama` 2.301 kelimeyle 91. sırada.
- Google Ads, CRM, GEO yazıları ve branş sayfalarında büyük değişiklik: D3 ve D6 ölçümü 28.01.2027'ye kadar sürüyor. 3. iş yapıldığı için GEO sayfası D6 kararına girmez.
- Yalnız yapay zekâ için metin bölme veya llms.txt'yi büyütme: Google bunları şart koşmuyor (DOC-08).
