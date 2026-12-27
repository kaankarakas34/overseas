# TECH-01 · URL envanteri ve sitemap

Tarih: 3 Aralık 2026. Linear: E4N-172. Başlangıç: GitHub main 8ff3c3b. Kapsam: Overseas Marketing.

- Envanter: 234 tekil adres. 225 adres için derlenmiş statik index.html var; geri kalan dokuz adres kod/önceki NAV-01 kayıtlarından oluşan ve ayrı canlı HTTP kontrolü isteyen adaylardır. 404 hata şablonu sayfa adresi olarak sayılmadı.
- Sitemap: Canlı başlangıçta 217 giriş, 216 farklı URL. /doktor-reklam-ajansi canlıda HTTP 200 döndü; sitemap'te aynı URL iki kez vardı. Üretim derlemesi de bu tekrarı yeniden oluşturuyordu.
- Düzeltme: Sitemap üreticisi path başına tek kayıt tutar; son tanım, mevcut statik HTML yazma davranışıyla uyumlu olarak korunur. Site adresleri, içerikleri ve canonical hedefleri değişmedi. Oluşturulan public ve dist sitemap'leri aynı, 216 benzersiz kayıt; önce/sonra benzersiz URL kümesi aynı. Sitemap'teki her URL'nin yerel statik karşılığı var. Formda veya kampanya sayfasında değişiklik yok; noindex kampanya URL'si sitemap dışında kalır.
- İçerik: JSON kaynaklarında 141 genel rehber + 10 hekim rehberi, toplam 151 farklı adres. Bu iki koleksiyonda 55 farklı kaynak URL'si kaydedilmiş; bu sayı kaynakların güncelliği, erişilebilirliği veya birincil kaynak niteliği hakkında hüküm değildir. “128 rehber / 86 kaynak” ifadeleri güncel envanterle doğrulanmadı. Eski blog için mevcut sitemap + derleme + içerik kaynaklarında koleksiyon dışı ayrı bir /blog/ detay adayı çıkmadı; Google'da kalan tarihsel URL'ler bu gözleme dahil değil.
- Teknik kanıt: npm run build PASS (TypeScript, Vite ve prerender), git diff --check PASS, 234 tekil CSV satırı, URL kümesi eşitliği, sitemap/HTML kapsamı ve /doktor-reklam-ajansi canonical + mevcut başlık PASS. Kütüphane denetimi artık 86/86 yerine veri setinden 141/141 sonucunu yazıyor. Var olan büyük JS chunk uyarısı sürüyor.
- Açık kapılar: Doğru www/domain Search Console mülkünde Google dizin durumu ve seçilen canonical doğrulaması yapılmadı. CSV'deki UNVERIFIED_GSC “indekste yok” anlamına gelmez; noindex yalnızca üretilen HTML'nin talimatıdır. Canlı başlangıç kontrolü yeni dalın üretime çıktığını göstermez. Yayın/Google indeks doğrulaması tamamlanana kadar bu kabul kriterleri açık kalır.

Yeniden üretmek için: npm ci, npm run build, ardından node scripts/technicalUrlInventory.mjs > docs/seo/tech-01-url-inventory.csv. CSV stdout, özet stderr üzerinden çıkar. Rapor, önceki NAV-01 rol etiketlerini yeniden kullanır; sitemap, statik metadata ve rehber gövde kayıtlarını güncel dosyalardan okuyarak birleştirir.

## 27.12.2026 güncellemesi

Envanter yeniden üretildi: 262 adres, 186'sı site haritasında. `google_index_status` sütunu artık `tech-01-google-dizin.csv` dosyasındaki Search Console sonucunu taşıyor. `UNVERIFIED_GSC` yalnız site haritasında olmayan 76 adreste kaldı (yönlendirilen eski adresler, yasal sayfalar, noindex sayfalar). Denetimi yenilemek için önce o CSV güncellenir.
