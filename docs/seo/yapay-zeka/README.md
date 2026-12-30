# Yapay zekâ görünürlüğü · aylık izleme (GEO-10)

Bu sayfayı `node scripts/monthlyAiReport.mjs [YYYY-AA]` yazar; elle değiştirilmez.

## Yanıtlarda Overseas

| Tarih | Araç | Oturum | Adımız sorulmadan anılma | Adımız sorulmadan kaynak | Adımız sorulunca tanınma | Adımız sorulunca kaynak |
|---|---|---|--:|--:|--:|--:|
| 26.12.2026 | ChatGPT | kapalı | 0/15 | 0/15 | 4/5 | 3/5 |
| 26.12.2026 | Gemini | açık | 1/15 | 0/15 | 5/5 | 5/5 |
| 26.12.2026 | Perplexity | kapalı | 0/1 | 0/1 | ölçülmedi | ölçülmedi |
| 30.12.2026 | ChatGPT | kapalı | 0/1 | 0/1 | 4/5 | 3/5 (1 belirsiz) |
| 30.12.2026 | Gemini | kapalı | 0/1 | 0/1 (1 belirsiz) | 5/5 | 0/5 (5 belirsiz) |

## Ziyaret ve başvuru

| Ay | Google verisi | Google yapay zekâ gösterimi | Google yapay zekâ tıklaması | Tüm Google tıklaması | Yapay zekâ araçlarından oturum | Yapay zekâ kaynaklı başvuru |
|---|---|--:|--:|--:|--:|--:|
| 2026-12 (ay bitmedi) | 22.12.2026 – 28.12.2026 | 36 | 3 | 8 | 0 | 1 (nitelikli 1) |

## Son ay: Google yapay zekâ yanıtlarında görünen sayfalar

- `/blog/doktor-google-ads-verebilir-mi`: 2 gösterim, 1 tıklama
- `/almanya-saglik-turizmi-reklamlari`: 1 gösterim, 1 tıklama
- `/almanya-saglik-turizmi-reklamlari?lang=en`: 1 gösterim, 1 tıklama
- `/`: 4 gösterim, 0 tıklama
- `/blog/saglik-turizmi-yetki-belgesi-basvuru-formlari`: 4 gösterim, 0 tıklama
- `/blog/geo-ile-seo-arasindaki-fark`: 3 gösterim, 0 tıklama
- `/sozluk`: 3 gösterim, 0 tıklama
- `/blog/doktor-instagram-reklami-verebilir-mi`: 2 gösterim, 0 tıklama
- `/blog/doktor-oncesi-sonrasi-fotograf`: 2 gösterim, 0 tıklama
- `/blog/saglik-turizminde-lead-kalitesi`: 2 gösterim, 0 tıklama

## Nasıl okunur?

- Satırlar yalnız aynı sorular, aynı araç ve aynı oturum durumuyla karşılaştırılır. Soru sayısı farklıysa oranlar yan yana konmaz.
- "Tanınma", yanıtın şirketi bulduğunu gösterir; bütün bilginin doğru olduğunu göstermez. Hatalar `yanit-kaydi.csv` dosyasının `not` sütunundadır.
- "Belirsiz", kaynak adresinin ekrandan okunamadığını anlatır; sıfır sayılmaz.
- Google yapay zekâ tıklamaları "Tüm Google tıklaması" sayısının içindedir. Google bu veride arama metnini vermez.
- Yapay zekâ araçlarının bir bölümü kaynağını bildirmez; oturum sayısı alt sınırdır.
- Başvuru kaynağı `docs/seo/basvuru-kaydi.md` dosyasından gelir ve kesin değil, olasılıktır.

## Her ay yapılacaklar

1. `yanit-kaydi.csv` içindeki 20 soruyu aynı metinle, yeni sohbette ve oturum kapalı sor; yeni tarihle satır ekle.
2. Betiği biten ay için çalıştır; Google verisi 2–3 gün geriden gelir.
3. Değişen ve değişmeyen sonucu ilgili göreve yaz: yanlış bilgi GEO-04, anılmama GROWTH-02, dış kaynak eksikliği PR-10 (kullanıcı söylemeden başlanmaz), başvuru GEO-11.
