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

## DENETIM-03 · Ticari sayfalar

57 sayfa: 46 geçti, 11 kaldı. Liste: [denetim-03-ticari-sayfalar.csv](denetim-03-ticari-sayfalar.csv).

- `/basari-hikayeleri`: sekiz isimli klinik, kesin rakamlarla anlatılıyor (örnek: "aylık 2.000+ lead", "+%48"). Depoda kanıt yok. 17.09.2026 tarihli kayıt bunları "gerçek vaka" olarak ekliyor. Kullanıcı 27.12.2026 tarihinde sekiz kliniğin ve rakamların gerçek olduğunu doğruladı. Aynı gün yayın izninin henüz olmadığını söyledi; bu yüzden diğer sayfalara klinik adı ve rakam taşınmadı, yalnız bağlantı verildi.
- Ana sayfanın İngilizcesinde "68% Consultation Acceptance" ifadesinin kaynağı yok. Ana sayfa değişikliği açık onay ister.
- Blog listesi, yeniden yazılan sayfaların eski özetini gösteriyordu; düzeltildi (`scripts/contentChunks.mjs`).
- Form gerçek gönderimle denenmedi; SMTP parolası bekleniyor.
- SORGU-01 tekrarı yapılmadı; ilk ölçümden bir gün geçti, ikinci ölçüm 20.01.2027'de.
