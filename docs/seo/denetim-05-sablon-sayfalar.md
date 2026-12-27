# DENETIM-05 · Şablonla yazılmış destek sayfaları

Tarih: 27.12.2026.

## Yapılan

- "Bu alanda ajans desteği veya danışmanlık ne sağlar?" sorusu ve birebir aynı cevabı 71 kayıttan çıktı.
- Site haritasındaki 41 sayfada yerine sayfanın konusuna özel bir soru yazıldı. Harita dışındaki 30 kayıtta soru yalnız kaldırıldı.
- Soruyu üreten satır `scripts/buildAllSeoArticles.js` dosyasından da çıkarıldı.

## Kalan sorun

Aynı 41 sayfanın geri kalanı da büyük ölçüde şablondur:

- İki soru daha kalıp: "… konusunda dikkat edilmesi gereken en önemli husus nedir?" ve "… ile ilgili resmi bilgilere nereden ulaşılabilir?". Cevapları bütün sayfalarda aynı.
- 38 sayfada giriş cümlesi ve "Süreç ve Uygulama Kriterleri" bölümü aynı kalıptan geliyor.
- `/saglik-turizmi/dis-fiyatlari` sayfasındaki avro fiyat aralıklarının kaynağı yazılı değil.

Öneri: sayfaları 5–8 adreslik partilerle denetlemek. Her biri için koru, yeniden yaz, birleştir veya kapat kararı kullanıcı onayına sunulur.

## Partiler

| Parti | Tarih | Sayfalar | Kaynak dosya |
| --- | --- | --- | --- |
| 1 | 27.12.2026 | Danışmanlık, danışmanlık şirketleri, firmalar, İstanbul rehberi, İstanbul firmaları, diş fiyatları | `src/data/supportGuides.mjs` |
| 2 | 27.12.2026 | Ankara, Bursa, İzmir acentaları, İzmir pazarlama, fiyat listesi, Antalya klinik-acenta | `src/data/cityGuides.mjs` |
| 3 | 27.12.2026 | Sağlık turizmi nedir, çeşitleri, medikal, dental, diş hastasının yolculuğu, termal | `src/data/basicsGuides.mjs` |

Kalan şablon sayfa: 23. Adresler değişmedi, birleştirme yapılmadı.

## Yetkili tesis sayıları

Bakanlık listeleri 25.12.2026'da yenilendi. 27.12.2026'da sıra numaralarından yeniden sayıldı; numaralarda boşluk yok. Sitedeki eski sayılar değiştirildi.

| Şehir | Hastane | Tıp merkezi | Muayenehane | Diğer | Toplam | Eski toplam |
| --- | --- | --- | --- | --- | --- | --- |
| İstanbul | 151 | 73 | 1.257 | 717 | 2.198 | 2.252 |
| Antalya | 33 | 10 | 212 | 303 | 558 | 565 |
| İzmir | 46 | 12 | 156 | 124 | 338 | 343 |
| Ankara | 52 | 15 | 179 | 88 | 334 | 367 |
| Bursa | 15 | 5 | 33 | 24 | 77 | yeni |
