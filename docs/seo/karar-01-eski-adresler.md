# KARAR-01 · Eski sitenin 404 veren adresleri

Tarih: 26.12.2026. Liste: [karar-01-eski-adresler.csv](karar-01-eski-adresler.csv).

- Kaynak: Search Console, `https://overseas.marketing/` mülkü, son 16 ay. 74 tekil adres canlıda denendi: 22'si açılıyor veya doğru sayfaya gidiyor, 52'si 404.
- Dış bağlantı: Search Console alan adı raporunda 101 bağlantı var ve hepsi ana sayfaya gidiyor. Eski adreslere bağlantı görünmüyor. Bu rapor örneklemdir, başka bir backlink aracıyla kontrol edilmedi.
- **20 adres için kalıcı yönlendirme eklendi** (8 tıklama, 7244 gösterim). Kalan 32 adres 404 kalır.
- Karar adres adına ve arama kaydına dayanır; eski sayfaların metni elde yok.
- Kullanıcı 26.12.2026 tarihinde 20 yönlendirmeyi onayladı; `vercel.json` buna göre değişti.

Geri alma: `vercel.json` içindeki ilgili satırlar silinir ve site yeniden yayımlanır.

## 28.12.2026 · Yeniden kontrol

- Search Console, eski listeler ve site haritasının Git geçmişinden 337 adres canlıda denendi; 50'si 200 dönmedi. Bunların 17'si hiç yayımlanmamış plan adresi.
- 404 veren adreslerden Google dizininde olan yok.
- 186 sayfa Türkçe ve İngilizce tarayıcıda açıldı, site içinde 187 bağlantıya tıklandı; hiçbirinde 404 ekranı çıkmadı.
- Eski site haritamızda bulunan `/saglik-turizmi/devlet-destekleri-nasil-alinir` 404 veriyordu; `/saglik-turizmi-tesvikleri` sayfasına yönlendirildi.
- Analytics'teki 404 ziyaretlerinin adresi okunamadı: GA4 erişimi yok, Vercel istek kaydı ücretli pakette.

## 30.12.2026 · Dizine eklenmeyen sayfalar

- Search Console sayfa raporu (25.12.2026 verisi, `overseas.marketing` alan adı mülkü): 417 adres dizinde değil, 198 adres dizinde.
- "Tarandı, eklenmedi" 252: 241'i eski WordPress adresi (208 etiket), 11'i yeni site. "Keşfedildi" 40: hepsi yeni site alan adında, birkaçı artık yönleniyor. 404: 70. Yönlendirmeli: 37 (tek tek açılmadı). noindex: 13 (10'u okundu). Alternatif: 5.
- 30.12.2026 kontrolünde canlıdaki 186 sayfanın 167'si dizindeydi. Kalan 19 sayfa 04.01.2027'de yeniden bakılacak.
- Kullanıcının onayıyla konusu örtüşen 6 eski adres yönlendirildi; toplam 103 yönlendirme.
- `/saglik-turizminde-hedef-kitle` (16 ayda 817 gösterim) için tam karşılık yok; yönlendirilmedi, içerik adayı.
- Esas mülk `overseas.marketing` (alan adı). `https://overseas.marketing/` yalnız www'siz eski adresleri sayar.
