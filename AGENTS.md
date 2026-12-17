# Overseas çalışma kuralları

## Header ve yeni sayfalar
- Yeni sayfalar oluşturulabilir.
- Header'a yeni bir hizmet eklemeden önce kullanıcıdan açık onay alınmalıdır.
- Bu kural doğrudan menü düzenlemelerini ve header'ın kullandığı veri listelerine eklemeleri de kapsar. `Navbar.tsx`, `MASTER_SERVICES` listesinin tamamını masaüstü ve mobil menüde gösterir; bu listeye yeni kayıt eklemek dolaylı header değişikliğidir.
- Mevcut kullanıcı talimatı: Header'a şu anda hiçbir şey ekleme.
- Onay öncesinde öneriyi somutlaştır; sayfa oluşturma iznini header izni olarak yorumlama.

## Butonlar
- İçi beyaz olan tüm butonlar sheen pill olmalıdır: işlem için `SheenPillButton`, sayfa bağlantısı için `SheenPillLink` (`src/components/ui/sheen-pill-button.tsx`). Lacivert zeminde `tone="dark"` kullanılır.
- Düz beyaz dolgulu buton (`bg-white` buton, eski `.om-btn-secondary`) yeniden eklenmez.
- Ana sayfa hero'sundaki "Büyüme Analizi Al" yalnızca orada `GlowButton` (`src/components/ui/glow-button.tsx`) kullanır; diğer mavi butonlar `.om-btn-primary` olarak kalır.

## S11 çalışma sırası
- Görevleri tek tek ele al. NAV-01 ile başla.
- Kullanıcı “devam” demeden sonraki göreve başlama.
- Tamamlanan işi, doğrulamayı ve eksik veriyi Linear'a kaydet. Eksik kabul kriteri bulunan görevi Done yapma.
- Yalnızca Overseas SEO projesindeki görevleri kullan; Event4Network işleriyle karıştırma.

## Git
- `GEMINI.md` içindeki proje Git senkronizasyonu kuralını uygula: tamamlanan dosya değişikliklerini anlamlı Türkçe commit mesajıyla commit et ve push et.
