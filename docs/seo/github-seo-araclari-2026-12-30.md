# GitHub'daki ücretsiz SEO/GEO araçları (30.12.2026)

Yıldız sayısına göre 17 depo ve iki derleme listesi tarandı. Lisans, son güncelleme, ücretli bağlantı isteyip istemediği ve kodun dışarı veri gönderip göndermediği kontrol edildi. Yıldız sayıları o günkü değerdir.

## Kurulanlar

| Araç | Yıldız / lisans | Ne için kullanılır | Not |
|---|---|---|---|
| [claude-seo](https://github.com/AgriciDaniel/claude-seo) (`63e1a59`) | 37 bin / MIT | 30 beceriden 13'ü: teknik denetim, içerik, içerik özeti, GEO, sayfa, şema, dil etiketi, arama niyeti, kelime kümesi, rakip sayfası, Google verisi, değişiklik takibi | Her dosya işlemine karışan kancaları ve ücretli ekleri kurulmadı. Hizmet hesabı anahtarı verilmedi |
| [geo-optimizer-skill](https://github.com/Auriti-Labs/geo-optimizer-skill) | 1,5 bin / MIT | Yapay zekâ aramalarına hazırlık puanı, kaynaksız sayı ve abartılı söz taraması | Anahtarsız çalışır; komut: `geo audit --url …` |
| [siteone-crawler](https://github.com/janreges/siteone-crawler) 2.5.1 | 1 bin / MIT | Bütün siteyi yerelde tarar: kırık bağlantı, başlık, kimlik, erişilebilirlik | İndirilen dosyanın özeti yayımlananla aynı. Canlı siteye değil yerel kopyaya çalıştırılır |

## Kurulmayanlar

| Araç | Neden |
|---|---|
| [OpenSEO](https://github.com/every-app/open-seo) (32 bin, MIT) | Kodu ücretsiz, verisi değil: DataForSEO anahtarı ister ve sorgu başına ücret alınır. Bütçe onayı olursa kurulur |
| [seo-party-skills](https://github.com/every-app/seo-party-skills) (138, MIT) | On bir becerinin tamamı OpenSEO verisiyle çalışır |
| [geo-seo-claude](https://github.com/zubair-trabzada/geo-seo-claude) (12,6 bin, MIT) | claude-seo ve geo-optimizer ile aynı işi yapar; bir kısmı müşteri teklifi ve rapor üretimi |
| [marketingskills](https://github.com/coreyhaines31/marketingskills) (69 bin, MIT) | Genel pazarlama; SEO kısmı kurulu becerilerle örtüşür |
| [ultimate-seo-geo](https://github.com/mykpono/ultimate-seo-geo), [seo-skills](https://github.com/Illyism/seo-skills), [Seo-Promt-Master](https://github.com/umutxyp/Seo-Promt-Master), [gtm-engineer-skills](https://github.com/onvoyage-ai/gtm-engineer-skills) | Kurulu olanlarla aynı iş |
| [search-console-mcp](https://github.com/saurabhsharma2u/search-console-mcp), [crawlseo](https://github.com/crawlseo/crawlseo) | Search Console bağlantımız ve haftalık raporumuz zaten var |
| [geo-aeo-tracker](https://github.com/danishashko/geo-aeo-tracker) | Yapay zekâ yanıtlarını izler, ücretli anahtar ister |
| [squirrelscan](https://github.com/squirrelscan/squirrelscan), [open-seo-crawler](https://github.com/puneetindersingh/open-seo-crawler) | siteone-crawler aynı taramayı yapıyor |

"Kurulu olanlarla aynı iş" kararı depo açıklaması ve dosya listesine dayanır; bu araçlar çalıştırılıp karşılaştırılmadı.

## Bu sitede ilk sonuçlar

SiteOne yerel kopyada 193 sayfayı 14 saniyede taradı.

- Temiz: kırık sayfa yok; her sayfada tek ana başlık, açıklama, dil etiketi ve kanonik adres var; başlık ve açıklamalar tekrarlanmıyor.
- Düzeltildi: iki rehberde aynı kimlik iki bölümde kullanılıyordu, içindekiler bağlantısı yanlış yere gidiyordu. Ekip ve referans sayfalarında başlık sırası atlıyordu.
- Dokunulmadı: aracı kuruluş sayfasındaki sıra atlaması ortak form kutusundan geliyor, sıralamaya etkisi beklenmiyor.
- Güvenlik ve sıkıştırma uyarıları yerel sunucuya ait, canlı site için geçerli değil.

geo-optimizer canlıda üç sayfaya baktı: ana sayfa 78, İstanbul ajans 80, SEO hizmeti 81 (100 üzerinden). Aracın kendi puanıdır, sıralama ölçüsü değildir. İstanbul sayfasında kaynaksız sayı veya abartılı söz bulmadı.

| Öneri | Karar |
|---|---|
| Hizmet sayfalarında yazar ve güncelleme tarihi yok | Gerçek yazar adı bekleniyor; uydurma ad yazılmaz |
| Ana sayfada `WebSite` işaretlemesi yok | Google site adı için kullanır. Ana sayfa kilitli olduğundan onay bekliyor |
| Marka profilleri az (LinkedIn dışında) | Site dışı iş, onay bekliyor |
| `ai.txt`, `/ai/summary.json`, `/ai/faq.json` | Yapılmaz: Google bu dosyaları istemiyor, okunduğuna dair kanıt yok |

claude-seo'nun değişiklik takibiyle yedi sayfanın bugünkü başlık, açıklama ve işaretleme hâli kaydedildi: İstanbul ajans, klinik reklam ajansı, saç ekimi, Google Ads, CRM, GEO ve sosyal medya. 28.01.2027 kararında sayfanın arada değişip değişmediği bununla görülür. Komut: `~/.claude/skills/seo/scripts/claude-seo run drift_compare.py <adres> --skip-cwv`. Kayıt bu bilgisayarda durur.

Araç bu bilgisayara hafif kuruldu: PDF raporu, Google Ads ve tarayıcıyla sayfa çizme kısımları yok.
