# Navigasyon kabul kontrolü (NAV-12) · 27.12.2026

Header ve menü dosyaları değiştirilmedi; yalnız test edildi.

## Test sonuçları
- 375, 1100, 1280 ve 1440 px, Türkçe ve İngilizce: menü adresleri, alt menüler, klavye (Enter, Escape, odağın dönmesi), dışarı tıklama, geri tuşu, footer ve yedi örnek sayfanın sayfa yolu sorunsuz.
- "Büyüme Analizi Al" (header), iletişim ve teklif formları 375 ve 1280 px'te sahte sunucu yanıtıyla denendi. `growth_analysis_open` ve `generate_lead` olayları tetiklendi. Gerçek e-posta gönderimi ve GA4'e ulaşma denenmedi.
- Düzeltme: Kaan Karakaş profil sayfalarına sayfa yolu ve iki dil arasında bağlantı eklendi.

## Önce ve sonra
| Ölçüm | İlk tarama (TECH-10) | 27.12.2026 |
| --- | --- | --- |
| Site haritasındaki sayfa | 193 | 186 |
| Ham HTML'de ana sayfadan ulaşılamayan | 106 | 0 |
| En derin sayfa | 9 tık | 3 tık |
| Kırık veya yönlenen iç bağlantı hedefi | Bu dosyada karşılaştırılmadı | 0 |

İlk haritadaki 193 adresin 158'i aynı, 22'si kalıcı yönlendirmeyle yeni sayfada. Kalan 13 adres açılıyor ama site haritasında değil: dokuzu canonical ile güncel sayfayı gösteriyor, dördü `noindex` yasal metin. 186 sayfanın canonical adresi kendisi.

## Search Console izleme listesi
Ön koşul: hizmet hesabına mülk izni verilmesi.

| Grup | Adresler |
| --- | --- |
| Ajans | `/`, `/saglik-turizmi-dijital-pazarlama`, `/saglik-reklam-ajansi`, `/istanbul-saglik-turizmi-reklam-ajansi`, `/antalya-saglik-turizmi-reklam-ajansi` |
| Hizmet merkezleri | `/hizmetler` ve altı hizmet ailesi |
| Hizmetler | `/saglik-turizmi-google-ads`, `/saglik-turizmi-meta-reklamlari`, `/saglik-turizmi-seo`, `/saglik-turizmi-geo` |
| Merkezler | `/sektorler`, `/ulkeler`, `/blog` |
| Müşteri türü | `/klinik-reklam-ajansi`, `/hastane-reklam-ajansi`, `/doktor-reklam-ajansi`, `/doktor-marka-yonetimi` |
| Birleşen sayfalar | `/doktor-reklam-yasagi`, `/doktor-reklam-yonetmeligi`, `/antalya-saglik-turizmi-reklam-ajansi` ve `vercel.json` içindeki eski adresleri |

Değerlendirme:
1. İzin gelince ilk ölçüm: dizin durumu, Google'ın seçtiği canonical, sorgu, gösterim, tıklama ve ortalama konum.
2. Sonraki ölçümler 20.01.2027 ve 18.02.2027. Aynı uzunlukta dönemler karşılaştırılır; son üç gün alınmaz.
3. Müdahale: listedeki sayfa dizinde değilse, Google başka canonical seçtiyse, eski adres hâlâ gösterim alıyorsa veya aynı sorguda iki sayfa yarışıyorsa.
4. Veri birikmeden sıralama yorumu yapılmaz.
