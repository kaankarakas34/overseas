# DENETIM-01 · Ölçüm ve karar fazının denetimi

Tarih: 28.12.2026. Kaynak: Git geçmişi, `docs/seo` kayıtları, Notion görevleri, canlı site denetimi ve kullanıcı onay kayıtları.

| Soru | Yanıt | Kanıt |
|---|---|---|
| Eski mülkün verisini bugünkü sitenin performansı gibi kullandık mı? | Hayır, ama bir etiket yanıltıcıydı. `keyword-url-map.csv` eski mülkün gösterimini "mevcut gösterim" diye yazıyordu; sütun adı düzeltildi. | `nav-01-gsc-esleme.md`, `nav-10-karar-listesi.md`, `tech-06-sorgu-url.md` |
| Her ana sorgunun tek sahibi var mı? | Evet, 15 ana sorgunun her birinde tek hedef sayfa var ve hepsi açık. Kelime listesindeki 1.302 ifadenin hiçbirinde iki hedef yok. | `keyword-url-map.csv`, `keyword-task-map.csv` |
| İki sayfa aynı niyete mi oynuyor? | Test edilmedi. Google 25 aramada birden çok açık sayfa gösteriyor, ama veri 5 günlük. En belirgin iki küme yetki belgesi ve Google Ads. | `tech-06-sorgu-url.csv` |
| Ana odak hâlâ İstanbul'daki sağlık turizmi reklam ve dijital pazarlama ajansı mı? | Evet. Ana sayfanın başlığı ve H1'i "Sağlık Turizmi Reklam Ajansı"; İstanbul sayfası ayrı duruyor. | Canlı ana sayfa, `/istanbul-saglik-turizmi-reklam-ajansi` |
| Hangi varsayım yanlış çıktı? | Üçü aşağıda. | |
| Test edilmeyen bir şey geçti diye işaretlendi mi? | Bu fazda Done olan dört görevde (TECH-01, SORGU-01, TECH-02, KARAR-02) hayır. Ölçütlerin kanıtı var; TECH-01'in kutuları işaretlenmemişti. Diğer fazlar bu denetimin dışında. | Notion görev sayfaları, `tech-01-url-inventory.csv` |
| Onaysız kelime eklendi mi? | Hayır. 250 + 25 + 19 ifadenin hepsinde ve Search Console'dan alınan 37 aramada onay tarihi var. | `karar-02-…csv`, `sorgu-07-…csv`, `sorgu-02-…csv`, `sorgu-03-…csv` |
| Onaysız yönlendirme eklendi mi? | **Evet, bir tane.** `/saglik-turizmi/devlet-destekleri-nasil-alinir` → `/saglik-turizmi-tesvikleri` 28.12.2026'da onay sorulmadan canlıya alındı (`bc09b73`). KARAR-01 onay istiyordu. 23.12.2026 sonrasındaki diğer yönlendirmelerin onayı var; daha eskileri incelenmedi. | `git log -- vercel.json` |

## Yanlış çıkan varsayımlar

1. **Eski mülkün verisi www sitesini gösterir.** Göstermiyordu. Alan adı mülkü 27.12.2026'da okunabildi ve yalnız 22 Aralık'tan sonrasını içeriyor.
2. **Hizmetler sayfası uzun metinle güçlenir.** Veri desteklemedi (3 gösterim); metin eklenmedi.
3. **Google İngilizce sayfaları biliyor.** 186 İngilizce adresin 130'unu tanımıyordu; site haritasına dil bağlantıları eklendi.

## Düzeltilenler

- `keyword-url-map.csv`: yanıltıcı sütun adları ve çözülmüş çakışma kayıtları.
- `keyword-task-map.csv`: yönlendirilen `/saglik-turizmi/seo-geo-stratejisi` adresine bağlı dört ifade, açık olan hedefe taşındı.

## Açık

- 174 ifade henüz yazılmamış 18 sayfaya bağlı. Yeni sayfa kararı kullanıcıda (KARAR-02'de kayıtlı).
- "Sağlık turizmi reklam" için hizmet sayfası sahip olarak öneriliyor; www verisiyle Ocak 2027 sonunda doğrulanacak.
- GA4 ve CRM verisi yok; hangi sayfanın başvuru getirdiği ölçülemiyor (TECH-11).

Yeni kanıtlı görev yok. Eksiklerin hepsi var olan görevlerde kayıtlı: TECH-06, TECH-11, KARAR-01, KARAR-02.

## Önerilen sıra (faz 2)

1. DENETIM-02 · canlı teknik kontrolün tamamlanması
2. GEO-08 · schema denetiminin açık kalan rehber görseli
3. TECH-15 · yazar ve inceleyen bilgileri (gerçek inceleyen adı gerekir)
4. TECH-12 · Bing kaydı (kullanıcı kararı gerekir)
