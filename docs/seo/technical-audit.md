# Teknik denetim kaydı

Kapsam: TECH-09 (hız), TECH-05 (ham ve işlenmiş HTML), GEO-08 (yapılandırılmış veri). Tarih: 26.12.2026.

## TECH-09 · Hız

Yöntem: Lighthouse 13.9.1, mobil laboratuvar profili, yerel sunucu, headless Chromium. Reklam ve ölçüm betikleri kapalı. Her sayfa eski ve yeni sürümde dönüşümlü üçer kez ölçüldü; değerler ortanca.

| Sayfa | Puan (önce → sonra) | LCP (sn) | CLS | TBT (ms) | Aktarılan (KB) |
|---|---|---|---|---|---|
| / | 31 → 68 | 13,9 → 1,6 | 0 → 0 | 3639 → 4901 | 2866 → 1510 |
| /saglik-turizmi-google-ads | 27 → 70 | 8,5 → 4,3 | 0,40 → 0 | 1929 → 538 | 1138 → 636 |
| /blog/ingiltere-sac-ekimi-reklam-stratejisi | 55 → 74 | 8,0 → 3,7 | 0 → 0,02 | 810 → 586 | 1029 → 522 |
| /ingiltere-saglik-turizmi-reklamlari | 52 → 69 | 7,8 → 4,5 | 0 → 0 | 823 → 568 | 1002 → 522 |
| /sac-ekimi-reklam-ajansi | 50 → 88 | 8,0 → 1,5 | 0 → 0 | 1128 → 457 | 1074 → 593 |

- Yapılan: rehber ve makale metinleri adres başına dosyaya bölündü; statik sayfa, React hazır olana kadar ekranda kalıyor.
- Kötüleşen: ana sayfada TBT arttı. Üç boyutlu küre bu ölçümde ekran kartı olmadan çiziliyor; gerçek cihazdaki etkisi ölçülmedi.
- Eksik: gerçek kullanıcı verisi (CrUX) ve INP yok; PageSpeed API kota hatası (429) verdi.
- Geri alma: `33b888d` ve `9e225f2` birlikte geri alınır.

### İkinci hız turu (27 Aralık 2026)

Yöntem: Lighthouse 13.9.1, mobil, `--throttling-method=devtools` (yavaş ağ ve işlemci gerçekten uygulanır), yerel sunucu, headless Chromium, reklam ve ölçüm betikleri kapalı. Eski ve yeni sürüm dönüşümlü üçer kez; değerler ortanca. Yöntem farklı olduğu için yukarıdaki tabloyla karşılaştırılmaz.

| Sayfa | Puan (önce → sonra) | LCP (sn) | CLS | TBT (ms) | Aktarılan (KB) |
|---|---|---|---|---|---|
| / | 60 → 67 | 2,4 → 2,0 | 0,000 → 0,000 | 3981 → 1634 | 717 → 691 |
| /saglik-turizmi-google-ads | 54 → 75 | 5,2 → 2,1 | 0,002 → 0,014 | 1067 → 796 | 573 → 572 |
| /ingiltere-saglik-turizmi-reklamlari | 59 → 75 | 6,0 → 2,3 | 0,017 → 0,001 | 580 → 670 | 509 → 509 |
| /blog/ingiltere-sac-ekimi-reklam-stratejisi (*) | 57–62 → 70 | 4,3–4,6 → 2,2 | 0,015 → 0,015 | 891–1128 → 1228 | 501 → 471 |

(*) Eski sürümün üç turundan biri tamamlanmadı; kalan iki turun değerleri yazıldı.

- Yapılan: Google yazı tipi listesi ilk çizimi bekletmiyor; branş, pazar ve şehir metinleri ana dosyadan çıktı (gzip 154 → 113 KB); küre ekrana yaklaşınca yükleniyor ve kendi kendine dönerken saniyede en çok yaklaşık 30 kare çiziyor; ana sayfadaki iki vaka görselinin küçük WebP sürümü kullanılıyor; statik metnin puntosu asıl sayfayla eşitlendi.
- Varsayılan (simulate) modda FCP dört sayfada 1,5 → 0,9 sn, ama LCP belirgin değişmedi ve bir sayfada ölçüm 1,7 ile 4,7 sn arasında oynadı. Bu modda dosyalar gecikmesiz indiği için statik metin sayılmadan yerini asıl sayfaya bırakıyor.
- Sınır: ölçüm ekran kartı olmadan yapıldı; cam efektleri ve küre TBT'yi yükseltir. Header ve menü değiştirilmedi. Gerçek kullanıcı verisi (CrUX) ve INP hâlâ yok.
- Geri alma: "perf: mobil açılışı hızlandır" commit'i tek başına geri alınabilir.

### Üçüncü hız turu (28 Aralık 2026, `18d5c26`)

- Bulgu: statik sayfada giriş paragrafı, açıklama ve yazar satırının altındaydı; asıl sayfada başlığın hemen altında. Metin yer değiştirince en büyük içerik (LCP) ikinci kez, geç sayılıyordu.
- Yapılan: rehber ve doktor sayfalarının statik metni asıl sayfayla aynı sıraya ve ölçüye getirildi; ekranın altındaki statik bölümlerin yerleşimi erteleniyor. Kelime kaybı yok (231 HTML dosyasında kelime listesi aynı).
- Yerel karşılaştırma (aynı koşul, dönüşümlü üç tur, ortanca LCP): `/blog/ingiltere-sac-ekimi-reklam-stratejisi` 3,7 → 2,1 sn; `/doktor-marka-yonetimi` 3,5 → 2,1; `/saglik-turizmi/acentalari` 3,7 → 2,1. Bu son deneme yarım punto büyük yazıyla yapıldı; yayımlanan sürüm bir önceki punto, saç ekimi yazısında LCP ilk çizimle aynı anda.
- Tarama (186 sayfa, kısıtsız): LCP'si ikinci çizimde sayılan sayfa 37 → 8. Eski taramada 9 sayfa hata verdi; o yüzden 37 eksik sayım olabilir. Kalan yedi rehberde fark yüzde 1–4; sekizinci `/ulkeler`.
- Canlı Lighthouse, saç ekimi yazısı (devtools modu, beş tur): puan 52–77, ortanca 62; LCP 2,4–4,1, ortanca 3,3 sn; TBT ortanca 872 ms. Aynı günün önceki ölçümü 52 / 4,7 / 1553 (üç tur). Ağ ikinci ölçümde daha yavaştı; sayılar oynak. Her turda LCP ilk çizimle aynı anda.
- Açık: TBT. Sürenin çoğu JavaScript değil, stil ve yerleşim hesabı; bu tur onu belirgin değiştirmedi (yerel fark ölçüm oynaması içinde). CrUX ve INP verisi yok.
- Geri alma: `18d5c26` tek başına geri alınabilir.

### Dördüncü hız turu (28 Aralık 2026, `7207bc6`)

- Bulgu: telefonda uzun süren işlerin ana nedeni JavaScript değil, bütün sayfanın tek seferde yerleştirilmesi.
- Yapılan: telefonda (767 px ve altı), yalnız sitenin ilk açılan sayfasında, uzun kart listeleri ve sayfa altı ekrana yaklaşınca yerleşiyor (`content-visibility`). Metin HTML'de durur.
- Yerel ölçüm (4 kat yavaş işlemci, dönüşümlü beşer tur, ortanca, eski → yeni):

| Sayfa | Uzun iş (ms) | Stil + yerleşim (ms) |
|---|---|---|
| /blog | 1279 → 681 | 2712 → 1615 |
| /sac-ekimi-reklam-ajansi | 450 → 308 | 1617 → 1303 |
| /saglik-turizmi-yetki-belgesi | 465 → 465 | 1787 → 1472 |

- LCP'de belirgin değişim yok. Ana sayfada kazanç ölçülmedi.
- Vazgeçilen: aynı kuralı metin bölümlerine de vermek. Yerleşim süresini azaltıyordu, ama içindekiler bağlantısı yetki belgesi sayfasında 398 piksel yanlış yerde duruyordu.
- Kontrol: dokuz görünümde sayfa boyu aynı, farklar yazı kenarı yuvarlaması; içindekiler bağlantıları ve blogdan geri dönüş eski sürümle aynı yerde.
- Açık: canlı Lighthouse yinelenmedi, CrUX ve INP verisi yok. Mobil gösterim düşüşünün (SORGU-06) hızdan kaynaklandığı kanıtlanmadı.
- Geri alma: `7207bc6` tek başına geri alınabilir.

### Beşinci hız turu (31 Aralık 2026): değişiklik yapılmadı

- Yöntem: yerel sunucu, 390 px, 4 kat yavaş işlemci, dış betikler kapalı. Hizmet, doktor ve SEO sayfaları.
- Bulgu: yedi sayfada LCP ortancası 0,3–1,2 sn (yerel, ağ yavaşlatılmadı). Yük, bütün sayfanın yerleştirilmesi: `/hizmetler/performans-pazarlama` sayfasında yerleşim 850 ms, stil 209 ms.
- Denenen: soru listesini sırası gelince yerleştirmek. İki turda da fark ölçüm oynaması içinde kaldı; geri alındı.
- Tek tek kapatılan (beşer tur, yerleşim ortancası): başlık dengeleme 844 ms, cam efekti 833, harf aralığı 823, sistem yazı tipi 756. Tek başına büyük bir neden yok.
- Alt bölümleri ertelemek 850 → 698 ms yapıyor, ama dördüncü turda içindekiler bağlantısını kaydırdığı için kullanılmıyor.
- Açık: CrUX ve INP verisi. Site yeterli ziyaret almadan bu veri oluşmaz. Yeni tur, gerçek kullanıcı verisi veya belirgin bir yavaşlama görülünce açılır.

## TECH-05 · Ham ve işlenmiş HTML

Yöntem: `scripts/auditRenderParity.mjs`. Sitemap'teki her adres bir kez JavaScript kapalı, bir kez açık okunur. Googlebot mobil kullanıcı adı kullanılır, Türkçe sürüm denetlenir.

| Denetim | Önce (207 adres) | Sonra (201 adres) |
|---|---|---|
| Farklı başlık (title) | 21 | 0 |
| Farklı H1 | 24 | 0 |
| Farklı açıklama | 13 | 0 |
| Ham HTML'de sayfa kelimelerinin %80'inden azı olan sayfa | 40 | 2 |
| Ham HTML'de indekslenebilir, ekranda noindex | 4 | 0 |
| Başka adresi canonical gösteren sitemap adresi | 2 | 0 |

- Neden: statik sayfaların başlığı ve metni ekrandaki sayfadan ayrı bir listede elle tutuluyordu.
- Düzeltme: `src/entry-static.tsx` derleme sırasında her sayfayı ekrandaki bileşenlerle üretir; `scripts/prerender.js` başlığı, açıklamayı, robots etiketini, schema'yı ve gerektiğinde gövdeyi buradan alır.
- Kalan iki sayfa (`/antalya-saglik-turizmi/acentalari`, `/blog/turkiyede-saglik-turizmi-merkezleri`) kısa metinlerdir. Eksik görünen kelimeler düğme, menü ve çağrı kutusu yazılarıdır; bütün ara başlıklar ham HTML'de vardır.
- Zararsız iki yazım farkı kaldı: ana sayfa canonical'ında sondaki `/` ve `/b2b-linkedin-outreach` robots etiketinin kısa yazımı.
- Sitemap 207 → 201: dört yasal sayfa zaten noindex, `/kaynaklar` ve `/ekip` ise `/blog` ve `/ekibimiz` adreslerini canonical gösteriyor. Altı sayfa da açık kalır.

### Search Console kontrolü (26 Aralık 2026)

| Sayfa | Dizinde | Son tarama | Google'ın seçtiği adres |
|---|---|---|---|
| / | evet | 25.12.2026 | okunmadı |
| /istanbul-saglik-turizmi-reklam-ajansi | evet | 23.12.2026 | sayfanın kendisi |
| /saglik-turizmi-google-ads | evet | 22.12.2026 | sayfanın kendisi |
| /sac-ekimi-reklam-ajansi | evet | 22.12.2026 | sayfanın kendisi |
| /saglik-turizmi-yetki-belgesi | evet | 24.12.2026 | sayfanın kendisi |
| /blog/ingiltere-sac-ekimi-reklam-stratejisi | hayır, Google adresi henüz bilmiyor | – | – |

- Toplu dizin raporu henüz hazır değil ("Veri işleniyor"). Core Web Vitals için yeterli kullanıcı verisi yok.
- Site haritası en son 22 Aralık'ta okundu (193 adres). Bugünkü sürümde 201 adres var.
- 22–24 Aralık: 344 gösterim, 4 tıklama, ortalama konum 43,9.
- İncelenen kayıtlar bu düzeltmeden önceki taramalara aittir; yeni HTML'in etkisi sonraki taramada görülür.

## GEO-08 · Yapılandırılmış veri

Yöntem: aynı betiğin topladığı JSON-LD blokları; sözdizimi, tür, zorunlu alan, sıra numarası, adres ve tekrar kontrolü. Google Rich Results testi çalıştırılmadı.

- Bozuk JSON: 0. Ekmek kırıntılarındaki bütün adresler sitemap'te var, sıra numaraları doğru.
- Düzeltilen: sayfa açıldıktan sonra kalan ikinci BreadcrumbList ve Article kayıtları; 59 makalede adres olmayan `/#rehber` kırıntısı; `/sektorler` ve `/ulkeler` sayfalarında çift FAQPage.
- Düzeltilen: ham HTML'de bulunmayan Service, FAQPage ve ProfessionalService kayıtları artık ilk yanıtta var. Hizmet ve rehber kayıtları kuruluşa `#organization` kimliğiyle bağlanıyor.
- Kaldırılan: dayanağı olmayan `priceRange` ve kuruluş profili olmayan kod deposu bağlantısı.
- Eksik: rehberlerin ilk yayın tarihi (`datePublished`) ve yapılandırılmış veride görsel yok. Tarih uydurulmadı; `dateModified` var.
- Sınır: yapılandırılmış veri sıralama veya yapay zekâ yanıtında yer alma garantisi vermez.

## TECH-08: yapısal veri ve görünen içerik (27.12.2026)

Yöntem: site haritasındaki 186 sayfanın statik HTML'inde JSON-LD kayıtları görünen metinle karşılaştırıldı (`node scripts/verifySchemaVisible.mjs`, derlemeden sonra çalışır).

| Bulgu | Önce | Sonra |
|---|---|---|
| FAQPage cevabı sayfa HTML'inde yok | 85 | 0 |
| BreadcrumbList olmayan sayfa (ana sayfa hariç) | 1 (`/b2b-linkedin-outreach`) | 0 |
| Yol adı görünen başlıktan farklı | 4 | 1 (`/hizmetler/geo-generative-engine-optimization`, menüdeki kısa ad; bilinçli) |
| İngilizce sayfada Türkçe yol basamağı | hizmet, branş, pazar, şehir ve kurumsal sayfalar | yalnız İngilizcesi olmayan makaleler |

Neden: kapalı soru kutuları cevabı DOM'a hiç yazmıyordu. Artık cevap `hidden` ile sayfada durur, ekrandaki görünüm aynıdır. Testte iki istisna var: ilk basamak ("Ana Sayfa") logonun bağlantısıdır, son basamak sayfanın kısa adı olabilir.

Canlı kontrol: 10 sayfa, iki dil, 375 ve 1280 px; soru kutuları açılıp kapanıyor, taşma ve hata yok (`22af082`). Açık: Google Zengin Sonuç testi çalıştırılmadı.

## Google kanıtları (27.12.2026): TECH-01, TECH-03, TECH-05, TECH-08

Kaynak: Search Console URL Denetimi, site haritasındaki 186 adres. Satır satır liste: `tech-01-google-dizin.csv`.

- **Dizin:** 161 sayfa dizinde, 6 sayfa keşfedildi ama dizinde değil, 18 sayfayı Google bilmiyor, 1 sayfa başka adrese bağlı sayılıyor. Aynı gün sabah dizindeki sayfa 158'di. Beş sayfa için dizine ekleme istendi; üçü akşam dizindeydi.
- **Canonical:** Google'ın adres seçtiği sayfalarda seçim bizimkiyle aynı. Tek fark `/saglik-turizmi-seo`; Google bu sayfayı en son 11.12.2026'da, canonical düzeltilmeden önce okumuş.
- **Adres biçimleri:** 10 sayfa, http/https, www'lu/www'suz, sonda eğik çizgili/çizgisiz 76 deneme. Hepsi tek doğru adreste 200 ile bitiyor; en fazla 3 yönlendirme.
- **Googlebot'un gördüğü HTML:** `/sac-ekimi-reklam-ajansi` ve `/uluslararasi-hasta-kazanimi` için "Taranan sayfa" açıldı. Başlık, H1, canonical ve ana metin (591 ve 765 kelime) var.
- **Yapısal veri:** 160 sayfada sayfa yolu (breadcrumb) geçerli, uyarı veya hata yok. Google 30 sayfada eski taramadan kalan "veri kümesi" kaydı görüyor; bu kayıt güncel sitede yok. Bu rapor Article türünü ayrı göstermez.
- **Zayıf bağlantılı sayfalar:** dokuz rehbere, az bağlantı alan ve çoğu dizinde olmayan sayfalara giden metin içi bağlantı eklendi (Türkçe ve İngilizce).

## SORGU-03: yeni aramalar (27.12.2026)

- Dönem 22–25.12.2026, 4 gün. En az 28 günlük veri yok; bu yüzden hiçbir sayfanın sırası veya hedefi değiştirilmedi.
- 112 aramanın 55'i kelime evreninde var, 57'si yok. 57 aramanın 37'si öneri, 20'si marka, ilgisiz veya hizmet dışı: `sorgu-03-yeni-aramalar.csv`. Öneriler onay bekliyor.
- Kelime evreninde onay bekleyen 833 aday ve 63 çakışma ayrı işaretli; bu çalışmada kullanılmadı.
