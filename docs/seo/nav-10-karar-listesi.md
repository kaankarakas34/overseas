# NAV-10 · Benzeyen hizmet sayfaları için karar önerisi

Tarih: 24.12.2026. **1. satır kullanıcı tarafından 24.12.2026'da onaylandı ve aynı gün canlıya alındı (`2e16853`).** 3. satır da aynı gün uygulandı ve canlıda (`c9be826`). 4. satırın hizmet metni de canlıda (`c35c5b3`). 5. satırın hizmet sayfası canlıda (`7b15548`), rehber `/saglik-turizmi-reklami-nasil-verilir` adresinde yenilendi (`34fa98a`); `/saglik-turizmi-reklam` kullanıcı onayıyla bu rehbere birleştirildi (`a24a345`). 6. satır da canlıda (`b7e8128`). 7 ve 8. satırlar www arama verisini bekliyor.

## Kanıtın sınırı

- Karşılaştırma, sayfaların statik ve tarayıcıdaki metni, başlıkları ve iç bağlantıları üzerinden yapıldı.
- Gösterimler `nav-01-gsc-esleme.md` kaydındandır ve büyük ölçüde eski siteyi anlatır. Bugünkü www adreslerinin arama verisi yok; backlink verisi de yok.
- Hizmet şablonundaki sayfalar arasında %15–32 ortak metin ölçüldü. Bunun önemli bölümü ortak form ve bağlantı bloklarıdır; tek başına birleştirme gerekçesi sayılmadı.

## Kararlar

| # | Sayfalar | Gözlem | Öneri |
|---|---|---|---|
| 1 | `/` ve `/saglik-turizmi-reklam-ajansi` | Tarayıcıdaki H1 aynı: "Sağlık Turizmi Reklam Ajansı". Title aynı ifadeyle başlıyor. İkinci sayfa kısa ve genel. | **BİRLEŞTİR:** sahip ana sayfa, diğer adres 301 ile `/` |
| 2 | `/saglik-reklam-ajansi` | Özgün metni var; hangi kurumun hangi iletişimi yapabileceğini anlatıyor. | **KORU** (kullanıcı 23.12.2026'da onayladı, canlıda) |
| 3 | `/saglik-turizmi-ajansi` | "Ne iş yapar" rehberi. Statik metninin %87'si `/saglik-turizmi/google-ads` rehberiyle aynı. | **KORU + FARKLILAŞTIR:** ajans seçme rehberi olarak yeniden yazılır (CNT-01) |
| 4 | `/saglik-turizmi-dijital-pazarlama` ve `/blog/saglik-turizminde-dijital-pazarlama-rehberi` | Biri hizmet, diğeri rehber. Hizmet metni kısa ve genel. | **KORU + FARKLILAŞTIR:** hizmet sayfası strateji ve danışmanlık işini anlatır (MONEY-07) |
| 5 | "sağlık turizmi reklam" sorgusu | Reklam hizmetinin en dolu sayfası `/hizmetler/performans-pazarlama`. | **SAHİP DEĞİŞİR:** sorgu hizmet sayfasına, `/saglik-turizmi-reklam` rehberi "nasıl yapılır" niyetine (MONEY-06) |
| 6 | `/saglik-turizmi-seo` ve `/hizmetler/uluslararasi-seo-hizmeti` | İlkinin özgün metni var. İkincisi ülke ve dil hedeflemesini anlatıyor. | **KORU + FARKLILAŞTIR:** ikincisi yalnız çok ülkeli ve çok dilli SEO (MONEY-02) |
| 7 | `/uluslararasi-hasta-kazanimi` | Konusu 4. satırdaki hizmete yakın, niyeti kesin değil. | **ŞİMDİLİK KORU:** www arama verisi gelince yeniden bak |
| 8 | `/saglik-turizmi-landing-page` ve `/hizmetler/web-sitesi-landing-page` | Konular yakın, landing page aramasının ayrı olup olmadığı bilinmiyor. | **ŞİMDİLİK KORU:** www arama verisi gelince yeniden bak |

Aynı sayfayı açan yedi kısa adres 23.12.2026'da asıl adrese bağlandı (`src/data/serviceAliases.mjs`).

## 1. satırın uygulanışı

1. Ana sayfa "Sağlık turizmi reklam ajansı ne yapar?" sorusunu zaten yanıtlıyor; metin taşınmadı. Kaynaksız "90 saniye" ve "2 saniye" sözleri sayfayla birlikte kalktı.
2. `/saglik-turizmi-reklam-ajansi` 301 ile `/` adresine gider. Bu adrese giden `/saglik-turizmi-icin-reklam-ajansi` ve `/hizmetler/saglik-turizmi-reklam-ajansi` de doğrudan `/` adresine bağlanır; zincir oluşmaz.
3. Yurt dışı reklam hizmetini anlatan iç bağlantılar `/hizmetler/performans-pazarlama` adresine, ajansı anlatanlar `/` adresine çevrilir.
4. Sayfa site haritasından çıkar. Üst menüde bu adres yok (`headerNavigation.json`), menü değişmez. Footer hizmet listesindeki bağlantı çıkar.
5. İngilizce sürüm için de aynı hedef uygulanır.

**Geri alma:** yönlendirme kaldırılır, rota ve kayıt önceki commit'ten geri getirilir. Uzun süre sonra geri dönmek arama kaybına yol açabilir.
