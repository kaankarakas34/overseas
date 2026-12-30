# MERKEZ-01 · Soru merkezi ve veri merkezi

Tarih: 30.12.2026. Durum: **veri merkezi kullanıcı kararıyla ertelendi (30.12.2026); kullanıcı veri verecek.** Soru merkezi önerisi için ayrıca onay gelmedi.

Veri gelince önce kaynağı, tarihi, neyi saydığı ve yayımlama izni kontrol edilir; sonra merkez kararı yeniden ele alınır.

| Merkez | Öneri | Bugün bu işi yapan sayfa |
|---|---|---|
| Soru merkezi | **Kurma** | `/saglik-turizmi/sorular` |
| Veri merkezi | **Ertele** | `/saglik-turizmi/istatistikler`, `/saglik-turizmi/gelen-turist-sayisi` |

## Soru merkezi: neden kurulmasın?

- Yapılandırılmış veride 43 sayfada 253 tekil soru var. Bütün sitede yalnız bir soru iki sayfada geçiyor. Yani her sorunun zaten bir sahibi var; ayrı merkez bunları tekrar ederdi.
- SORGU-02'deki 28 yönetici sorusunun çoğu mevcut sayfalarda karşılandı; kalan eksikler soru sayfası değil, kullanıcı bilgisi istiyor.
- `/saglik-turizmi/sorular` 17'den fazla kısa cevabı konu başlıklarıyla topluyor, dizinde ve ilgili sayfalara bağlantı veriyor.
- "Sağlık turizmi soruları" önerileri sınav, vize ve ders soruları: arayan öğrenci, klinik yöneticisi değil.

## Veri merkezi: neden ertelensin?

- Arama var: "sağlık turizmi verileri" için 9, "istatistikleri" için 4, "geliri" için 3 öneri çıktı. Bu aramaları iki mevcut sayfa karşılıyor.
- Elimizdeki veri iki sayfaya yetiyor. Yerel arşivdeki 270 veri araştırması adayının hiçbirinde kaynak henüz toplanmadı.
- Kendi özgün verimiz tek ölçüm: yapay zekâ görünürlüğü (GEO-02, GEO-10). İkinci ay yok.
- 22–28.12.2026'da gelen turist sayısı sayfası 5 gösterim aldı (sıra 8); istatistik sayfası hiç görünmedi. Yedi günlük veriyle güç ölçülemez.

## Veri merkezi ne zaman açılır?

Üçü birlikte gerekir:

1. En az beş ayrı, kaynaklı ve düzenli güncellenen veri konusu; bunlardan en az biri kendi ölçümümüz ve en az üç dönemlik (iç eşik).
2. İki mevcut veri sayfasının Google'da düzenli görünmesi.
3. Kullanıcı onayı.

O gün yeni adres yerine önce `/saglik-turizmi/istatistikler` genişletilir. Header'a bağlantı eklenmez.

## İlk içerik listesi (merkez kurulmadan da yapılır)

| Veri | Yer | Zamanı |
|---|---|---|
| 2026 sağlık turisti sayısı ve gelir | `/saglik-turizmi/gelen-turist-sayisi` | USHAŞ veya TÜİK açıklayınca |
| Ülkelerin 2026 rakamları | `/saglik-turizmi/istatistikler` | Resmî kurumlar açıklayınca |
| Yapay zekâ yanıtlarında kaynak dağılımı | `/blog/yapay-zeka-gorunurluk-analizi-nasil-yapilir` | Üç aylık ölçüm birikince |
| Yetkili tesis sayıları | Şehir sayfaları | Resmî liste değişince |

## Yöntem ve sınır

Sorular, site haritasındaki 186 sayfanın yapılandırılmış verisinden sayıldı; bu veriyi taşımayan rehberlerin soruları sayıya girmez, gerçek toplam daha yüksektir. Google önerileri birer kez, İstanbul'dan okundu; öneri sayısı arama hacmi değildir.
