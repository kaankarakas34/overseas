# GEO-11 · Yapay zekâdan gelen ziyaret ve başvuru

Tarih: 30.12.2026. Kaynak: Search Console yapay zekâ raporu (`scope: generativeAi`), Google Analytics Data API. Her ikisi salt okunur.

## İlk yapay zekâ kaynaklı nitelikli başvuru

28.12.2026'da gelen ilk form başvurusunun kaynağı, büyük olasılıkla Google'ın yapay zekâ yanıtıdır.

| Bilgi | Search Console, yapay zekâ raporu | Google Analytics |
|---|---|---|
| Sayfa | `/almanya-saglik-turizmi-reklamlari?lang=en` | aynı, `?lang=en` ile |
| Cihaz | Masaüstü | Masaüstü |
| Ülke | Türkiye | Türkiye |
| Kaynak | Google yapay zekâ yanıtı, 1 tıklama | google, organik |
| Zaman | 27.12 (Pasifik saati) | 28.12, 10.57 (İstanbul) = 27.12, 23.57 (Pasifik) |

Sayfanın bütün dönemde aldığı tek Google tıklaması budur. İki araç kişi düzeyinde birleştirilemez; bu yüzden kesin kanıt değil, güçlü eşleşmedir. Sayfanın iki dildeki metni 24.12.2026'da yazıldı (`da9ba31`). Kullanıcı başvurunun uygun olduğunu bildirdi.

Aynı gün 18.40'ta ikinci bir form `/basari-hikayeleri` sayfasından gönderildi. Kaynağı bilinmiyor (doğrudan giriş). Kullanıcı bunun da uygun olduğunu bildirdi. Bundan sonraki başvurular `docs/seo/basvuru-kaydi.md` dosyasında.

## Başlangıç ölçümü (22–28.12.2026)

- Google yapay zekâ yanıtları: 36 gösterim, 3 tıklama. Genel arama: 649 gösterim, 8 tıklama.
- Gösterimin yaklaşık yüzde 6'sı, tıklamanın 8'de 3'ü yapay zekâ yanıtlarından. Sayılar çok küçük; oran olarak genellenemez.
- ChatGPT, Gemini, Perplexity ve Copilot'tan kaynağını bildiren ziyaret bu dönemde yok. Bütün geçmişte iki oturum var (Ekim 2026: Gemini ve OpenAI).

## Yöntem ve sınırlar

- Haftalık rapor artık "Yapay zekâ görünürlüğü" bölümü içeriyor (`scripts/weeklySearchCheck.mjs`).
- Google, yapay zekâ raporunda arama metnini ve sırayı vermiyor. Tıklamalar Analytics'te sıradan Google araması olarak görünür.
- Yapay zekâ araçlarının bir bölümü kaynağını bildirmez; bu ziyaretler doğrudan giriş sayılır. Rakamlar alt sınırdır.
- CRM bağlantısı yok: nitelik bilgisi yalnız kullanıcının bildirimiyle işlenebiliyor.

## Yapılan işler ne kazandırdı? (30.12.2026)

**Kanıtlı**
- Dizindeki sayfa iki günde 163'ten 167'ye çıktı (28–30.12).
- İki form başvurusu geldi. Yıl başından 28.12'ye kadar kayıtlı form başvurusu yoktu; eski dönemde form ölçümü eksik olabilir.
- İlk başvurunun giriş sayfası, 24.12'de yeniden yazılan sayfa.

**Olumlu işaret, henüz kanıt değil**
- Günlük ortalama sıra 44,2'den (22.12) 32,5'e (28.12) geldi. Görünen aramalar değiştiği için bu, aynı aramada yükseliş anlamına gelmez.
- Günlük gösterim 26.12'deki 55'ten 28.12'de 100'e çıktı; 22.12'deki 133'ün hâlâ altında. Mobil 19'dan 32'ye toparlandı, 22.12'de 85'ti.

**Henüz fayda görülmeyen**
- Google'dan gelen haftalık oturum değişmedi: önceki on iki tam haftada 3–20 arası, 21–27.12 haftasında 7.
- Sekiz ana ajans aramasının toplam gösterimi bir haftada 5; ilk sayfada değiliz.
