# DENETIM-07 · Aylık öz denetim, Aralık 2026

Tarih: 28.12.2026. Kaynak: Notion görev listesi (128 kayıt), Git geçmişi, ilk haftalık Search Console raporu, canlı site, Google Search Status Dashboard, Resmî Gazete günlük listeleri.

## Kısa sonuç

Teknik temel ve kayıtlar sağlam. İşlerin müşteri getirip getirmediği **bilinmiyor**, çünkü başvuru verisi yok. Ana ajans aramalarında görünürlük henüz yok. Bundan sonraki en büyük kazanç yeni metin değil; ölçüm ve gerçek kanıt.

## Sonuçlar

**Olumlu**
- Google'ın dizinindeki sayfa: 163 / 186. Okuma hatası ve Google'da görünen kırık adres yok.
- Repo, `main` ve canlı site aynı sürümde; site haritası 186 adres.
- Notion'da kanıtsız kapatılmış görev bulunmadı (aşağıda sınırıyla).
- Blog listesinde mobil takılma, yerel ölçümde 1279'dan 681 ms'ye indi.

**Olumsuz**
- 22–26 Aralık: 460 gösterim, 6 tıklama, ortalama sıra 43,1. Sekiz ana ajans aramasının toplam gösterimi 2.
- SORGU-01'de (26.12.2026) 14 aramanın hiçbirinde ilk sayfada değildik.
- Mobil gösterim 24 Aralık'tan beri günde 76–85'ten 19–23'e indi.

**Belirsiz**
- İşler nitelikli talep getiriyor mu? GA4 ve CRM verisi yok, söylenemez.
- Mobil düşüşün nedeni. Google'ın aralık çekirdek güncellemesi 18 Aralık'ta, spam güncellemesi 9 Aralık'ta bitti; ikisi de düşüşten önce. Yeni tasarım 23 Aralık akşamı canlıya çıktı. Veri yalnız 5 günlük.
- 7, 28 ve 56 günlük etkiler: 22–28 Aralık'taki değişikliklerin hiçbirinin 7 günlük eşit dönem karşılaştırması henüz yok.

## Yanlış çıkan varsayımlar ve bırakılanlar

| Varsayım | Sonuç | Karar |
|---|---|---|
| Hizmetler sayfası uzun metinle güçlenir | 3 gösterim; veri desteklemedi | Eklenmedi |
| Bütün bölümlerin yerleşimi ertelenebilir | İçindekiler bağlantıları yanlış yerde durdu | Yalnız kart listesi ve sayfa altında kullanılıyor |
| Eski mülkün verisi bugünkü siteyi gösterir | Göstermiyordu | Yalnız alan adı mülkü kullanılıyor |
| Çok sayıda küçük yayın sonucu hızlandırır | Ölçülemedi: bir haftada 149 kayıt var, tek tek etkileri ayrılamaz | Ocak ölçümüne kadar büyük toplu değişiklik önerilmiyor |

## Dışarıdaki değişiklikler

- **Google, Ocak 2027 çekirdek güncellemesi:** 16.12.2026'da önceden duyuruldu, gün verilmedi. Odağı içerik değerlendirmesi ve güncellik. Ocak ölçümlerinde güncelleme tarihi ayrıca not edilmeli; yoksa sonuç bizim işimiz sanılabilir. Kaynak: status.search.google.com
- **Sağlıkta tanıtım mevzuatı:** 1 Ekim – 28 Aralık 2026 arasındaki 89 günlük listenin 88'i okundu (29 Ekim listesi açılmadı). Sağlıkta tanıtım, sağlık turizmi veya ticari reklam yönetmeliğinde değişiklik başlığı yok. Sınır: yalnız başlıklar tarandı, mükerrer sayılar dahil değil. Yürürlükteki metin 12.11.2025 tarihli yönetmelik.
- **Yapay zekâ ürünleri:** bu denetimde ayrıca araştırılmadı; GEO-10'da bakılacak.

## Done görevlerin kanıtı

38 Done görevin 18'i geçmişten aktarılan "Tarihsel kapanış" kaydıdır, yeniden incelenmedi. Kalan 20'nin 4'ü DENETIM-01'de incelenmişti, DENETIM-01 ile VERI-01 bugün kapandı. Diğer 14'ü tek tek okundu:

- 8'i tam: TECH-07, TECH-10, TECH-12, NAV-08, SORGU-02, SORGU-04, SORGU-07, YEREL-01.
- 5'inde iş ve kanıt var, kutular boş kalmıştı; işaretlendi: TECH-03, TECH-05, TECH-08, NAV-09, CNT-32.
- NAV-04: kabul kaydı altı menü başlığından söz ediyor. Header sonradan kullanıcı kararıyla değişti ve kilitli. Kapalı kaldı, geçerli durum notu eklendi.

TECH-12'de Bing site haritasındaki adres sayısı 30.12.2026 sonrasında ayrıca okunacak.

## Açık iş yükü

Durumlar: 38 In Progress, 21 Review, 24 Backlog, 7 Blocked, 38 Done. Aynı anda 38 açık görev fazla. In Progress görevlerin kalan ölçütleri bu denetimde tek tek okunmadı.

Örtüşen görevler (silinmedi, birlikte ele alınmalı):
- GEO-02, GEO-10 ve DENETIM-04: yapay zekâ görünürlüğü tek ölçümden beslenmeli.
- SORGU-06, TECH-16 ve GROWTH-02: haftalık rapor var; ayrı pano ancak GA4 bağlanınca gerekli.
- GEO-11 ve TECH-11: ikisi de GA4'e bağlı.

## Güncellenen sıra

1. **Ölçüm (4 Ocak):** haftalık rapor ve mobil gösterim. Sonuç gelmeden yeni tasarım veya hız işi seçilemez.
2. **TECH-11 · GA4 erişimi:** başvuru getiren sayfayı bilmeden öncelik verilemiyor.
3. **GEO-12 · gerçek örnek ve vaka:** Medium → High. Rakiplerden asıl fark isimli müşteri kanıtı (SORGU-07).
4. **TECH-15 · gerçek yazar ve inceleyen.**
5. **TECH-06, SORGU-03, NAV-01 (Ocak sonu):** 28 günlük veri ister.
6. **CORE-17 · programatik genişleme:** Medium → Low. Yurt dışı kullanıcı kararıyla en sona alındı; bugünkü veri yeni sayfa açmayı desteklemiyor.

## Kullanıcıdan beklenenler

- GA4 erişimi veya 404 raporu görüntüsü (TECH-11)
- Sekiz klinik çalışmasının yayın izni (GEO-12)
- Gerçek yazar ve inceleyen adı (TECH-15)
- Google İşletme Profili kararı: beş ajans aramasının dördünde harita kutusu var ve biz yokuz. Site dışı iş olduğu için kullanıcı söylemeden başlamaz.

Güvenlik ve onay kuralları değiştirilmedi. Yeni kanıtlı görev yok. Sonraki öz denetim: Ocak 2027 sonu.
