# Overseas çalışma kuralları

## Header ve yeni sayfalar
- Yeni sayfalar oluşturulabilir.
- Header'a yeni bir hizmet eklemeden önce kullanıcıdan açık onay alınmalıdır.
- Bu kural doğrudan menü düzenlemelerini ve header'ın kullandığı veri listelerine eklemeleri de kapsar. `Navbar.tsx`, `MASTER_SERVICES` listesinin tamamını masaüstü ve mobil menüde gösterir; bu listeye yeni kayıt eklemek dolaylı header değişikliğidir.
- Mevcut kullanıcı talimatı: Header'a şu anda hiçbir şey ekleme.
- Onay öncesinde öneriyi somutlaştır; sayfa oluşturma iznini header izni olarak yorumlama.

## Dil sürümleri
- Hiçbir sayfa çeviri gibi olmaz. Her dildeki sayfa doğrudan o dilde üretilmiş, ayrı ve bağımsız bir sayfadır.
- İngilizce metin Türkçenin cümle cümle çevirisi olarak yazılmaz; İngiltere’deki kliniğin arama diline, sorularına ve oradaki reklam kurallarına göre baştan yazılır.
- Her dil sürümünün kendi hazır HTML'i, başlığı, açıklaması ve standart adresi olur.

## Butonlar
- İçi beyaz olan tüm butonlar sheen pill olmalıdır: işlem için `SheenPillButton`, sayfa bağlantısı için `SheenPillLink` (`src/components/ui/sheen-pill-button.tsx`). Lacivert zeminde `tone="dark"` kullanılır.
- Düz beyaz dolgulu buton (`bg-white` buton, eski `.om-btn-secondary`) yeniden eklenmez.
- Ana sayfa hero'sundaki "Büyüme Analizi Al" yalnızca orada `GlowButton` (`src/components/ui/glow-button.tsx`) kullanır; diğer mavi butonlar `.om-btn-primary` olarak kalır.

## Köşe yuvarlaklığı
- Sitenin tek köşe yarıçapı `--om-radius` (24px, `src/index.css`). Tailwind'in `rounded-sm` … `rounded-4xl` sınıflarının hepsi bu değere bağlıdır; hangisi yazılırsa yazılsın sonuç aynıdır.
- Yeni CSS'te `border-radius: var(--om-radius)` kullanılır; sabit px/rem değeri veya `rounded-[..px]` yazılmaz. Çıplak `rounded` sınıfı (Tailwind'de sabit 4px) kullanılmaz.
- İstisnalar: daire ve hap biçimleri `rounded-full` (avatar, nokta, hap buton), küre üzerindeki bayraklar.

## S11 çalışma sırası
- Görevleri tek tek ele al. NAV-01 ile başla.
- Kullanıcı “devam” demeden sonraki göreve başlama.
- Overseas SEO / GEO görevlerinin güncel kaydı Notion’dur. Tamamlanan işi, doğrulamayı ve eksik veriyi görev sayfasına işle. Eksik kabul kriteri bulunan görevi Done yapma. Linear bağlantılarını kaynak olarak kullan.
- Yalnızca Overseas SEO projesindeki görevleri kullan; Event4Network işleriyle karıştırma.

## Kısa devir
- Token bütçesi azalırken veya oturum/model değişirken, devretmeden önce `../seogeo/Overseas_Project/DEVIR.md` dosyasını baştan yaz. En fazla 8 satırda son işin sonucu, aktif Notion görev bağlantısı, ilk yetkili adım ve varsa engel yer alsın. Eski metni sil. Bir önceki konu ancak gerekli olduğunda tek kısa satırda kalabilir.
- Devralan önce `DEVIR.md` dosyasını, ardından yalnız ilgili Notion görevini ve gereken kanıtı okur. Göreve Notion’daki güncel durumdan ve mevcut kullanıcı yetkisinden devam eder.

## Git
- `GEMINI.md` içindeki proje Git senkronizasyonu kuralını uygula: tamamlanan dosya değişikliklerini anlamlı Türkçe commit mesajıyla commit et ve push et.
