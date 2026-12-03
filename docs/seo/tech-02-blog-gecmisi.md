# TECH-02 · Eski blog ve güncel rehber eşleştirmesi

3 Aralık 2026, Overseas Cloud. İncelenen main: 9d28ee9. Git geçmişindeki en eski commit 1 Eylül 2026 tarihli. HEAD geçmişindeki public/sitemap.xml sürümlerinde görülen 55 farklı /blog/ adresinin tamamı mevcut rehberlerle aynı URL üzerinde eşleşti. Satır bazında konu, ilk sitemap commit’i, karar ve yönlendirme gerekçesi tech-02-blog-gecmisi.csv dosyasında. Bu 55 URL korunmalı. Bunlar için taşıma, birleştirme veya kaldırma yönünde kanıt yok.

Tekrar üretim: repo kökünde `python scripts/auditHistoricalBlog.py | diff - docs/seo/tech-02-blog-gecmisi.csv`. Güncel envanter için derlemeden sonra `node scripts/technicalUrlInventory.mjs`: 151 rehber, koleksiyon dışı eski blog adayı 0. Reponun tarihi 2025’e ulaşmıyor. Eski CMS URL/içerik dışa aktarımı veya 2025’e ait sitemap ve içerik arşivi olmadan dönemler arası konu/niyet eşleşmesi doğrulanamadı. Kabul açık.
