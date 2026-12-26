# DENETIM-05 · Şablonla yazılmış destek sayfaları

Tarih: 27.12.2026.

## Yapılan

- "Bu alanda ajans desteği veya danışmanlık ne sağlar?" sorusu ve birebir aynı cevabı 71 kayıttan çıktı.
- Site haritasındaki 41 sayfada yerine sayfanın konusuna özel bir soru yazıldı. Harita dışındaki 30 kayıtta soru yalnız kaldırıldı.
- Soruyu üreten satır `scripts/buildAllSeoArticles.js` dosyasından da çıkarıldı.

## Kalan sorun

Aynı 41 sayfanın geri kalanı da büyük ölçüde şablondur:

- İki soru daha kalıp: "… konusunda dikkat edilmesi gereken en önemli husus nedir?" ve "… ile ilgili resmi bilgilere nereden ulaşılabilir?". Cevapları bütün sayfalarda aynı.
- 38 sayfada giriş cümlesi ve "Süreç ve Uygulama Kriterleri" bölümü aynı kalıptan geliyor.
- `/saglik-turizmi/dis-fiyatlari` sayfasındaki avro fiyat aralıklarının kaynağı yazılı değil.

Öneri: sayfaları 5–8 adreslik partilerle denetlemek. Her biri için koru, yeniden yaz, birleştir veya kapat kararı kullanıcı onayına sunulur.
