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
