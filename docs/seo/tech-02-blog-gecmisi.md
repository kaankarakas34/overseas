# TECH-02 · Eski blog ve güncel rehber eşleştirmesi

3 Aralık 2026, Overseas Cloud. İncelenen main: 9d28ee9. Git geçmişindeki en eski commit 1 Eylül 2026 tarihli. HEAD geçmişindeki public/sitemap.xml sürümlerinde görülen 55 farklı /blog/ adresinin tamamı mevcut rehberlerle aynı URL üzerinde eşleşti. Satır bazında konu, ilk sitemap commit’i, karar ve yönlendirme gerekçesi tech-02-blog-gecmisi.csv dosyasında. Bu 55 URL korunmalı. Bunlar için taşıma, birleştirme veya kaldırma yönünde kanıt yok.

Tekrar üretim: repo kökünde `python scripts/auditHistoricalBlog.py | diff - docs/seo/tech-02-blog-gecmisi.csv`. Güncel envanter için derlemeden sonra `node scripts/technicalUrlInventory.mjs`: 151 rehber, koleksiyon dışı eski blog adayı 0. Reponun tarihi 2025’e ulaşmıyor. Eski CMS URL/içerik dışa aktarımı veya 2025’e ait sitemap ve içerik arşivi olmadan dönemler arası konu/niyet eşleşmesi doğrulanamadı. Kabul açık.

## 26 Aralık 2026 eki: 2025 sitesinin adresleri

Eski sitenin adres listesi Search Console'dan geldi (alan adı, son 16 ay, 82 satır, 74 tekil adres). Eski yazıların metni hâlâ yok; karşılaştırma adres adı, gösterim ve bugünkü sayfanın konusu üzerinden yapıldı.

- 22 adres bugün açılıyor veya doğru sayfaya gidiyor: koru.
- 52 adres 404. Eski içerik sitede bulunmadığı için bugünkü rehberlerle aynı anda yarışan eski yazı yok. Konusu örtüşenler için birleştirme (yönlendirme), diğerleri için kaldırma kararı `karar-01-eski-adresler.csv` dosyasında.
- Kullanıcı 20 yönlendirmeyi 26.12.2026 tarihinde onayladı; `vercel.json` dosyasına eklendi.
