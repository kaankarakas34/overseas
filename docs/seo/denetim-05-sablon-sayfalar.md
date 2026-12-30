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
| 4 | 27.12.2026 | Gelen turist sayısı, istatistikler, dünyada, acenta ile aracı kuruluş farkı, seyahat acentaları, hukuk | `src/data/marketGuides.mjs` |

Kalan şablon sayfa: 0. Yazılan sayfaların adresi değişmedi.

## Birleştirmeler (27.12.2026, kullanıcı onayladı)

| Kapanan adres | Yönlendiği sayfa |
| --- | --- |
| `/saglik-turizmi-yonetmeligi` | `/uluslararasi-saglik-turizmi-yonetmeligi` (`src/data/regulationGuides.mjs` ile baştan yazıldı) |
| `/saglik-turizmi/google-ads` | `/blog/saglik-turizmi-icin-google-ads-nasil-yapilir` |
| `/saglik-turizmi-isletmeciligi/nedir`, `/saglik-turizmi-isletmeciligi/ne-is-yapar` | `/saglik-turizmi-isletmeciligi` (`src/data/careerGuide.mjs` ile baştan yazıldı) |
| `/saglik-turizmi/baslangic-rehberi`, `/saglik-turizmi/a-dan-zye-rehber` | `/saglik-turizmi/nasil-yapilir` (iki yeni bölüm eklendi) |
| `/saglik-turizmi/dis-hekimligi` | `/saglik-turizmi/dental` (diş hekimliği hizmetleri bölümü eklendi) |
| `/antalya-saglik-turizmi-fuari` | `/saglik-turizmi-fuari` (Antalya bölümü var) |
| `/bursa-saglik-turizmi-dernegi` | `/bursa-saglik-turizmi` (dernek bölümü eklendi) |

Kullanıcı kuralı: birleştirirken kapanan sayfanın hedef kelimeleri kaybolmaz; kalan sayfada başlık, alt başlık veya soru olarak geçer. Kapanan altı sayfanın ana ve ikincil kelimeleri 27.12.2026'da tek tek kontrol edildi ve `keyword-task-map.csv` dosyasına yeni sahipleriyle işlendi.

Yönetmelik sayfası Resmî Gazete metnine ve Lexpera'daki güncel metne dayanır. Güncel metinde Danıştay 10. Dairesinin 6/3'teki "komplikasyon ve" ibaresi için yürütmeyi durdurma notu var (25.12.2025, E. 2025/3198). 31.12.2026 akreditasyon ve sertifika tarihinin uzatıldığına dair kayıt bulunmadı; yılbaşından sonra yeniden bakılacak.

## Yetkili tesis sayıları

Bakanlık listeleri 25.12.2026'da yenilendi. 27.12.2026'da sıra numaralarından yeniden sayıldı; numaralarda boşluk yok. Sitedeki eski sayılar değiştirildi.

| Şehir | Hastane | Tıp merkezi | Muayenehane | Diğer | Toplam | Eski toplam |
| --- | --- | --- | --- | --- | --- | --- |
| İstanbul | 151 | 73 | 1.257 | 717 | 2.198 | 2.252 |
| Antalya | 33 | 10 | 212 | 303 | 558 | 565 |
| İzmir | 46 | 12 | 156 | 124 | 338 | 343 |
| Ankara | 52 | 15 | 179 | 88 | 334 | 367 |
| Bursa | 15 | 5 | 33 | 24 | 77 | yeni |
| Konya | 14 | 0 | 20 | 6 | 40 | yeni |

## Türkiye rakamının kaynağı

2025 toplamı (1.398.580 kişi, 3.022.452 bin dolar) USHAŞ sayfasında henüz yok; USHAŞ verisini aktaran Ajans Bizim haberinden (08.02.2026) alındı ve sayfada böyle yazıldı. USHAŞ sayfası yenilenince `marketGuides.mjs` ve `sourcedTables.mjs` birlikte güncellenir. 2026 için güvenilir dönem verisi bulunmadı.

## Fuar sayfasının bakımı

`src/data/fairGuides.mjs` 27.12.2026'da yazıldı (fuar, Konya, sorular, diş klinikleri). Fuar tarihleri Nisan 2027'de yeniden kontrol edilir; tarihi geçen satır silinir. HESTOUREX, BUSAT ve Antalya Turizm Fuarı siteleri 27.12.2026'da açılmadı; bu yüzden Antalya için 2027 tarihi yazılmadı.

## Son parti: Amerika ve Hollanda (27.12.2026)

`src/data/countryGuides.mjs` iki rehberi Türkçe ve İngilizce taşır. Rehberler pazarı anlatır; Hollanda'da reklam kurulumu `/hollanda-saglik-turizmi-reklamlari` sayfasındadır. Kaynaklar: CDC, Medicare, Google Ads, Rijksoverheid, Nederland Wereldwijd, Your Europe. Türkiye'ye gelen Amerikalı ve Hollandalı hasta sayısı için güvenilir kaynak bulunmadı; sayı yazılmadı.

## Kapanış denetimi (30.12.2026)

Karar tablosu: `denetim-05-kararlar.csv` (123 rehber). Gösterimler 22–30.12.2026; son günler henüz kesinleşmedi.

| Karar | Rehber | Gerekçe |
| --- | --: | --- |
| Koru | 84 | Sorun bulunmadı veya metin yeni, karar için erken |
| Güncelle (28.01 sonrası) | 28 | Metninde hizmet sayfasına bağlantı yok |
| İzle (28.01) | 11 | Süren deneyde veya hizmet sayfasıyla aynı aramada görünüyor |

- Birleştirme veya kaldırma önerisi yok: dokuz günlük veriyle bu karar verilemez. 62 rehber henüz hiç gösterim almadı.
- Hizmet sayfasıyla çakışma: 157 aramanın 13'ünde bir hizmet sayfası başka bir sayfamızla birlikte görünüyor. En belirgini CRM (rehber 21,8, hizmet 66) ve Google Ads (rehber 15,3, hizmet 56). Bu ikisi D6 deneyinde.
- Kaynaklar: `node scripts/checkSources.mjs` (yaklaşık 25 saniye). 162 adresin 152'si açık, kırık yok. Otomatik okunamayan 8 KVKK sayfası ayrıca açılıp doğrulandı. GMC sayfası otomatik isteği engelliyor, fuarvakti.com (Ethexpo) yanıt vermedi; ikisi doğrulanamadı.
- Yazar gerçek (Kaan Karakaş). İnceleyen adı yalnız hukukçunun okuduğu KVKK rehberinde var.
