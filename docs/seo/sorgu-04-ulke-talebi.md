# SORGU-04 · Yabancı klinikler için ülke talebi

Tarih: 26.12.2026. Liste: [sorgu-04-ulke-talebi-2026-12-26.csv](sorgu-04-ulke-talebi-2026-12-26.csv).

## Yöntem ve sınır

- Google'da 15 sorgu birer kez okundu. Ülke ve dil adres parametresiyle seçildi (`gl`, `hl`, `pws=0`), bağlantı İstanbul'dandı. O ülkeden yapılan aramayla fark olabilir.
- Talep için Google arama önerilerine bakıldı. Öneri çıkması aranmaya işaret eder, aylık arama sayısı vermez. Hacim verisi yok.
- Reklam alanı kaydedilmedi. Harita işareti otomatik okundu.

## Search Console

`sc-domain:overseas.marketing` yalnız 22–24.12.2026 verisini gösteriyor: 4 tıklama, 344 gösterim. Türkiye 317, İngiltere 10, ABD 8, Meksika 1 gösterim. İngiltere ve ABD'de "international healthcare marketing" sorgusu göründü; bu ajans aramasıdır. Üç günlük veriyle ülke seçilemez.

## Ülke kararları

| Ülke | Bulgu | Karar |
|---|---|---|
| Ülkeden bağımsız (İngilizce) | "medical tourism marketing agency" ve "international patient marketing agency" sonuçlarında Türk ajansları ilk sayfada (sosyalzeplin.com, ftc.marketing, avangardreklam.com). Tam ifade için öneri çıkmadı, "medical tourism marketing" için çıktı. | **İlk sayfa** |
| Meksika | İngilizce sağlık turizmi ajansı sorgusunda ilk sayfa ağırlıkla bu işi satan ajanslar. | **İlk ülke** |
| Tayland | İngilizce sorguda ajanslar var; araya hasta aracıları karışıyor. Tayca sorguda sonuçlar hasta içindir. | **İkinci ülke**, yalnız İngilizce |
| İngiltere | Klinik ajansı aramaları var, saç ekimi ve tüp bebekte yabancı ajanslar da çıkıyor. Rekabet yüksek. | Beklemede, sıradaki aday |
| Polonya | Lehçe sorguda yalnız yerel ajanslar; İngilizcede klinikler karışıyor. | Beklemede |
| Almanya, İsviçre | Sonuçlar Almanca ve yerel ajans ağırlıklı. Almanca sayfa ve destek gerekir. | Beklemede |
| Panama | Yerel ve İspanyolca. Tıbbi ajans için öneri çıkmadı. | Beklemede |
| Çin | Google önerisi çıkmadı; Google Çin'de kullanılmıyor, Baidu ölçülmedi. | SEO sayfası açılmaz |

## Branş

İlk iki branş önerisi: saç ekimi ve tüp bebek. İngiltere'de ikisinin de ajans araması var ve ilk sayfaya yabancı ajanslar girebiliyor. Diş aramasında sonuçlar İngiliz ajanslarına ait.

## Adres yapısı

Site İngilizceyi `?lang=en` ile gösteriyor. Yabancı klinik sayfası Türkçe sayfanın çevirisi değil, ayrı niyettir. Bu yüzden kendi adresi olur: `/en/medical-tourism-marketing-agency`. Header'a bağlantı eklenmez.

## Sonraki adım

Önce tek genel İngilizce sayfa, sonra Meksika, sonra Tayland. Ülke sayfasından önce o ülkenin sağlık reklamı kuralı resmî kaynaktan okunur.
