# Dizin raporu · 31.12.2026

Kaynak: Search Console "Sayfayı dizine ekleme" raporu ve URL denetimi. Dizine eklenen 292, eklenmeyen 395. Her satırın adres listesi tek tek okundu.

| Neden | Sayı | Ne olduğu | İş |
|---|---|---|---|
| Tarandı, eklenmedi | 235 | 228'i eski sitenin `www`'suz adresi (etiket, kategori, eski yazı). 7'si `www`: 4'ü denetimde artık dizinde, 2'si eski etiket, 1'i eski obezite sayfası | Yok |
| Bulunamadı (404) | 70 | Eski site ve kapatılan adresler. Etiket, kategori, arşiv ve RSS dışındaki 39 yolun 30'u bugün yönlendirilmiş, 9'u hâlâ 404 | Yok; dokuz adres eski Instagram, istatistik ve genel hizmet yazıları, karşılığı olan sayfa yok |
| Yönlendirmeli sayfa | 37 | Bizim yönlendirdiğimiz eski adresler, `http`, `www`'suz ve sonu `/` olan yazımlar | Yok |
| Keşfedildi, eklenmedi | 20 | Google adresi biliyor, henüz okumamış | Aşağıda |
| Alternatif sayfa | 17 | 13'ü İngilizce sayfa, 2'si takma ad (`/ekip`, `/saglik-turizmi-crm`), 2'si denetimde artık dizinde | İngilizce bölümü |
| noindex | 15 | 11'i bilerek (gizlilik, KVKK, çerez, aydınlatma, iş ilanı, maaş, test formu), 4'ü eski RSS ve arşiv | Yok |
| Kopya, Google başka sayfa seçti | 1 | `/doktor-reklam-ajansi?lang=en`; Google Türkçesini asıl saydı | İngilizce bölümü |

## İngilizce sayfalar

Kopya ve 13 alternatif aynı nedene bağlı: `?lang=en` adresine sunucudan gelen ilk HTML Türkçe; başlık, dil ve standart adres etiketi Türkçe sayfayı gösteriyor. İngilizce metin tarayıcıda sonradan yükleniyor. Google bazı sayfalarda ilk HTML'e, bazılarında sonraki hâline göre karar veriyor; bir kısmı bu yüzden dizinde. Türkçe sayfalar etkilenmiyor. Kalıcı çözüm, İngilizce için ayrı hazır HTML üretmek. Bu bütün siteyi etkiler; kullanıcı kararı bekliyor.

## Keşfedilmiş 20 adres

Dördü yönlendirildi, biri takma ad (`/saglik-turizmi-otomasyon`), biri dizine girdi (`/blog/chatgpt-klinik-onerilerini-nasil-olusturur`). Kalan 14 canlı sayfa sırada: `/amerika-saglik-turizmi`, `/ankara-saglik-turizmi`, `/bursa-saglik-turizmi`, `/konya-saglik-turizmi-dernegi`, `/izmir-saglik-turizmi/acentalari`, `/izmir-saglik-turizmi/pazarlama`, `/blog/almanya-saglik-turizmi-seo-stratejisi`, `/blog/ingiltere-saglik-turizmi-google-ads-rehberi`, `/doktor-pr-medya-tanitimi`, `/doktor-reklam-cezasi`, `/doktorlar-icin-linkedin-pazarlamasi`, `/doktorlar-icin-youtube-instagram-icerik-pazarlamasi`, `/saglik-turizmi-performans-pazarlama`, `/saglik-turizmi/firmalari`.
