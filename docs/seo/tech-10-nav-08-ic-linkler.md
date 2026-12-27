# TECH-10 ve NAV-08 · İç bağlantı ve sayfa yolu

Tarih: 27.12.2026. Yöntem: site haritasındaki 204 sayfanın ham HTML'i ve Chromium'da çalışmış hali.

## TECH-10

| Ölçü | Önce | Sonra |
| --- | --- | --- |
| Metin içinden bağlantı almayan sayfa | 8 | 4 |
| Ham HTML'de ana sayfadan ulaşılamayan | 7 | 3 |
| En derin sayfa | 3 tıklama | 3 tıklama |
| İstanbul ajans sayfasına metinden bağlantı | 3 | 9 |

Kalan üç adres: `/yazarlar` (yalnız footer'da), `/en/kaan-karakas` (Türkçe profilin İngilizcesi), `/doktor-reklam-yasagi` (birleştirme kararı bekliyor).

## NAV-08

- Rehber, hekim, sağlık SEO/GEO ve şehir sayfalarına görünen sayfa yolu eklendi. Makalelerde tıklanamayan orta basamak bağlantı oldu.
- Üst basamağı olan 185 sayfada görünen yol, BreadcrumbList verisiyle aynı; uyuşmayan yok. 375 piksel genişlikte taşma yok.
- "Hedef Pazarlar" ve "Hedef Ülkeler" adları tek ada indirildi. Adresler değişmedi, header'a dokunulmadı.
