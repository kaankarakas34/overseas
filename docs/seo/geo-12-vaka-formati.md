# GEO-12 · GEO vaka formatı ve ilk örnek

Tarih: 30.12.2026. Bir müşteri vakası da bu formatla yazılır.

## Format

| Satır | Ne yazılır | Kanıt |
|---|---|---|
| 1. Başlangıç | Tarih, araç, soru, yanıtın durumu | Ham kayıt satırı |
| 2. Neden | Yanlış veya eksik bilginin bulunduğu sayfa | Sayfa adresi |
| 3. Yapılan iş | Değişen sayfa ve tarih | Commit veya ekran görüntüsü |
| 4. Yeniden ölçüm | Aynı soru, aynı araç, yeni tarih | Ham kayıt satırı |
| 5. Değişmeyen | İyileşmeyen veya kötüleşen sonuç | Ham kayıt satırı |
| 6. Sınır | Yöntem farkı, deneme sayısı, başka olası nedenler | — |

Müşteri vakasında ek olarak: yazılı yayın izni, hangi adın ve rakamın yayımlanacağı, başvuru ve ziyaret verisinin kaynağı. İzin yoksa vaka yayımlanmaz. Sonuç garanti gibi yazılmaz.

## İlk örnek: Overseas

- Ham kayıt: `geo-02-pilot-2026-12-26.csv`, `denetim-04-yapay-zeka-bilgi-dogrulugu.md`
- Yayında: `/blog/yapay-zeka-gorunurluk-analizi-nasil-yapilir` (`#kaynak-ornegi`, `#vaka-kaydi`) ve `/hizmetler/geo-generative-engine-optimization` (`#kendi-olcumumuz`)

## Kaynak sayımı

ChatGPT, 26.12.2026, ajans arayan altı soru: K1, K2, K3, K4, H2, R4. 39 bağlantı, 23 farklı alan adı, 17 ana sayfa, 22 iç sayfa. Overseas yok. Sayfa türü adresten okundu; sayfalar açılıp incelenmedi. Gemini kaynakları çoğunlukla yalnız ad olarak göründüğü için sayıma katılmadı.

## Eşleşen işler

| Sonuç | İlgili görev |
|---|---|
| Eski adres, şirket tanımı | GEO-04 (site düzeltildi), YEREL-01 |
| Ajans sorularında kaynak gösterilmemek | GROWTH-02 D7 (ajans sayfalarına bağlantı), MONEY-01 |
| Bağımsız kaynak eksikliği | PR-10 (kullanıcı söylemeden başlanmaz) |
| Yapay zekâdan gelen başvuru | GEO-11, `basvuru-kaydi.md` |

## Açık

İzinli müşteri örneği yok. Klinik yayın izni kullanıcıda.
