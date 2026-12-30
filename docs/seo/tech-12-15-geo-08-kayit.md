# TECH-15, GEO-08 ve TECH-12 kaydı

Tarih: 28.12.2026. Canlı sürüm: `a7f4f05`.

## TECH-15 · Yazar, kaynak ve tarih

- Bulgu: 124 rehberin yazar ve tarihleri yalnız arama motoruna bildiriliyordu, okura görünmüyordu.
- Yapılan: başlığın altına "Hazırlayan · Yayın · Son güncelleme" satırı eklendi. Değerler sayfanın kendi Article verisiyle aynı. Satır JavaScript kapalıyken de var.
- Denetim: 124 rehberin canlı ham HTML'inde satır ve iki tarih doğrulandı. Üç rehber, üç genişlik ve iki dilde açıldı; taşma veya hata yok.
- Eski makale şablonunda "kamu kurumlarından doğrulanmıştır" cümlesi "yararlanılan kaynaklar" oldu; her kaynağın resmî kurum olduğu kanıtlı değildi.
- Kaynağı olmayan rehber: `/blog/saglik-turizmi-reklam-ajansi-fiyatlari`. Dış kaynağa dayanan bir iddia taşımıyorsa eklenmesi gerekmez; ayrıca incelenmedi.
- 30.12.2026: yazar Kaan Karakaş oldu (kullanıcı belirledi). KVKK ve GDPR rehberine "Hukuki inceleme: Irmak Gürer Aksöz, IGA Law Firm" satırı eklendi (kullanıcı onayladığını bildirdi). Satır, rehber verisindeki `legalReview` alanından gelir; onay olmayan sayfaya yazılmaz.
- 30.12.2026 ölçümü (yerel derleme): 127 rehberin 127'sinde yazar ve tarih, 126'sında kaynak listesi var. Fiyat rehberi okundu: dış kaynağa dayanan iddia yok, kaynak gerekmiyor.
- Yayın ilkeleri sayfasındaki kanıtsız cümleler ("kıdemli stratejistler satır satır denetler", "altı ayda bir gözden geçirilir") gerçek uygulamaya göre yazıldı.

## GEO-08 · Article görseli

- 124 rehberin birinde sayfada görünen görsel var: `/saglik-turizmi-reklami-nasil-verilir`. Şemaya o görsel yazıldı.
- Diğer 123 rehberde görsel yok; şemada alan boş bırakıldı. Sayfada olmayan genel görsel bildirilmez.
- Rehbere görsel eklendiğinde şema kendiliğinden dolar.

## TECH-12 · Bing ve IndexNow

- Anahtar dosyası canlıda. 186 adres gönderildi: yanıt 202 (kabul, anahtar doğrulaması bekliyor). Kısa süre sonra tek adresle tekrar: 200. Kabul, dizine eklenme anlamına gelmez.
- Yeni veya değişen sayfa yayımlanınca: `node scripts/indexNow.mjs /yol`. Bütün adresler için `--hepsi`.
- Bing Webmaster Tools: `https://www.overseas.marketing/` 28.12.2026'da eklendi ve XML dosyasıyla doğrulandı (`a22fe5f`). `public/BingSiteAuth.xml` silinmemeli; silinirse doğrulama düşebilir.
- Site haritası aynı gün gönderildi. Bing 1 harita, 0 hata, 0 uyarı gösteriyor; durum "Processing", bulunan adres sayısı henüz 0. Bing verilerin 48 saate kadar gelebileceğini yazıyor.
- Sonraki bakış: 30.12.2026 sonrası harita durumu ve bulunan adres sayısı (beklenen 186).
