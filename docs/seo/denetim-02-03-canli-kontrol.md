# DENETIM-02 ve DENETIM-03 · Canlı site ve ticari sayfa kontrolü

Tarih: 27.12.2026. Canlı sürüm: `1b09eed`; düzeltmeler bir sonraki yayında.

## DENETIM-02 · Teknik

| Kontrol | Sonuç |
| --- | --- |
| Site haritası, 204 adres | Hepsi 200, dizine açık, kendi canonical adresini gösteriyor |
| Başlık ve açıklama tekrarı | Yok |
| JavaScript kapalı ve açık başlık, H1, açıklama | 204 sayfada aynı |
| JavaScript öncesi metin | Var. En kısa: /teklif-al 39, /iletisim 101, /referanslar 123 kelime (form ve iletişim sayfaları) |
| www ve https | `https://overseas.marketing` tek adım; `http://overseas.marketing` iki adım (önce https, sonra www). Barındırma katmanında, kodla değişmiyor |
| Sondaki eğik çizgi | `https://www` üzerinde tek adım |
| Yapılandırılmış veri | İngiltere sayfasındaki bir soru sayfada görünmüyordu; başlığı eklendi |
| Dil eşleri | İngilizce `?lang=en` ile açılıyor; ayrı hreflang yalnız profil sayfalarında (TECH-14) |
| Hız | Google Ads sayfasının boyutu 589 KB (26.12: 636 KB). Puan ölçülemedi; bilgisayar yük altındaydı. Açık |
| Header | Değişmedi |

## DENETIM-02 · İkinci kontrol (28.12.2026)

Canlı sürüm: `a7f4f05`.

| Kontrol | Sonuç |
| --- | --- |
| Site haritası, 186 adres | Hepsi 200, dizine açık, kendi canonical adresinde |
| Eski adresler | 97 yönlendirme çalışıyor; olmayan sayfa 404 veriyor |
| www, https, eğik çizgi | Tek fark tek adım. `http://overseas.marketing/…` iki, sonunda eğik çizgi de varsa üç adım (barındırma katmanı) |
| JavaScript öncesi metin | 186 sayfada başlık, tek H1 ve metin var. En kısa: /teklif-al (form sayfası) |
| Dil eşleri | 182 İngilizce sayfada canonical ve hreflang karşılıklı. İki sayfa yalnız Türkçe, iki profil sayfası ayrı kontrol edildi |
| Yapılandırılmış veri | 124 rehberde yazar ve iki tarih sayfada görünüyor |
| Ülkeye göre dil | Ülke yanıtı taklit edilerek denendi: TR Türkçe; DE ve GB İngilizce |
| Menü ve ana sayfa | 375 px menüde sorun 0; ana sayfada taşma yok. Onaylı sürümden (`0d4dfed`) beri menü, header ve ana sayfa dosyaları değişmedi |

### Mobil hız

Lighthouse 13.9.1, mobil, `--throttling-method=devtools`, canlı site, üç turun ortancası.

| Sayfa | Puan (üç tur) | LCP (sn) | CLS | TBT (ms) | Aktarılan (KB) |
| --- | --- | --- | --- | --- | --- |
| / | 65 (57–66) | 2,3 | 0,000 | 1632 | 706 |
| /saglik-turizmi-google-ads | 64 (60–66) | 2,7 | 0,002 | 1353 | 595 |
| /ingiltere-saglik-turizmi-reklamlari | 65 (64–66) | 2,6 | 0,000 | 1266 | 537 |
| /blog/ingiltere-sac-ekimi-reklam-stratejisi | 52 (49–59) | 4,7 | 0,015 | 1553 | 484 |

- 26.12 başlangıcı: aynı sırayla puan 31, 27, 52, 55; LCP 13,9, 8,5, 7,8, 8,0 sn. Yöntem farklı (simulate, yerel sunucu); yön gösterir, birebir fark sayılmaz.
- 27.12 yerel ölçümüne (67, 75, 75, 70) göre puanlar daha düşük. Bu ölçüm gerçek ağ üzerinden yapıldı; farkın nedeni ayrılmadı. En yavaş sayfa ve yüksek TBT, TECH-09 işidir.

## DENETIM-03 · Ticari sayfalar

57 sayfa: 46 geçti, 11 kaldı. Liste: [denetim-03-ticari-sayfalar.csv](denetim-03-ticari-sayfalar.csv).

- `/basari-hikayeleri`: sekiz isimli klinik, kesin rakamlarla anlatılıyor (örnek: "aylık 2.000+ lead", "+%48"). Depoda kanıt yok. 17.09.2026 tarihli kayıt bunları "gerçek vaka" olarak ekliyor. Kullanıcı 27.12.2026 tarihinde sekiz kliniğin ve rakamların gerçek olduğunu doğruladı. Aynı gün yayın izninin henüz olmadığını söyledi; bu yüzden diğer sayfalara klinik adı ve rakam taşınmadı, yalnız bağlantı verildi.
- Ana sayfanın İngilizcesinde "68% Consultation Acceptance" ifadesinin kaynağı yok. Ana sayfa değişikliği açık onay ister.
- Blog listesi, yeniden yazılan sayfaların eski özetini gösteriyordu; düzeltildi (`scripts/contentChunks.mjs`).
- Form gerçek gönderimle denenmedi; SMTP parolası bekleniyor.
- SORGU-01 tekrarı yapılmadı; ilk ölçümden bir gün geçti, ikinci ölçüm 20.01.2027'de.
