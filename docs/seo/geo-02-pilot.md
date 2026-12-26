# GEO-02 · Yapay zekâ görünürlüğü pilotu (26 Aralık 2026)

Ham kayıt: `geo-02-pilot-2026-12-26.csv` (41 satır: soru, anılma, görünen kaynak, yanıtın baş kısmı).

## Yöntem

- 20 soru, beş grup, grup başına 4 soru. 15 soruda marka adı yok, 5 soruda var. Oranlar ayrı verilir.
- Her soru yeni sohbette bir kez, Türkiye'den ve masaüstünden soruldu. 19 soru Türkçe, biri İngilizce.
- ChatGPT oturumsuz kullanıldı. Gemini oturum açık, geçici sohbet ve varsayılan modelle kullanıldı.
- Anılma, yanıtın o anda ekrandaki bütün metninde arandı. Kaynak, ekranda görünen bağlantı veya kaynak etiketidir.

## Sonuç

| Ölçü | ChatGPT | Gemini | Perplexity | Copilot |
|---|---|---|---|---|
| Sorulan soru | 20 | 20 | 1 | 0 |
| Marka adı geçmeyen soruda anılma | 0/15 | 1/15 | 0/1 | ölçülmedi |
| Marka adı geçmeyen soruda kaynak gösterilme | 0/15 | 0/15 | 0/1 | ölçülmedi |
| Markalı soruda doğru tanınma | 4/5 | 5/5 | ölçülmedi | ölçülmedi |
| Markalı soruda site kaynak gösterildi | 3/5 | 5/5 | ölçülmedi | ölçülmedi |

- ChatGPT "Overseas Marketing nedir" sorusunda markayı değil, "yurt dışı pazarlama" terimini anlattı.
- Marka adı geçmeyen 15 soruda en az şu kadar yanıtta görülen ajanslar (ChatGPT / Gemini): ProjeMED 3/5, Acarnet 4/3, uHealth 5/3, PEGANOM 4/3, Dijital Sağlık Turizmi 3/3, Crow Dijital 1/5, New Health Media 4/1, omerb 0/4. Overseas 0/1. Bu sayım yanıtın kaydedilen kısmına dayanır; kesin ses payı değildir.
- Google Arama'nın yapay zekâ raporu (22–24 Aralık): 15 gösterim, 2 tıklama, 13 sayfa.
- Yapay zekâdan gelen ziyaret ve başvuru ölçülemedi: Analytics hesabına erişim yok, CRM verisi yok.

## Bulgudan işe

| Bulgu | İş |
|---|---|
| Schema'daki LinkedIn adresi 404, Instagram hesabı boş, X hesabı başka bir firmaya ait | Düzeltildi: doğrulanan LinkedIn ve Instagram hesapları yazıldı, X kaldırıldı (GEO-04, PR-10) |
| İki platform da şirketin resmî unvanını sitede bulamadı | Unvan kullanıcıdan gelecek (GEO-04) |
| Site Maslak, LinkedIn Kağıthane adresini gösteriyor | Düzeltildi: kullanıcı Kağıthane adresini doğruladı, site ve schema güncellendi (GEO-04, YEREL-01) |
| Bağımsız yorum ve referans bulunamıyor | İzinli müşteri örneği (GEO-12, PR-08); dış çalışma kullanıcı onayı bekler |
| Ajans keşfi sorularında rakipler anılıyor | Marka adı ile "sağlık turizmi reklam ajansı" ifadesini birlikte kullanan sayfalar (MONEY-03, CNT-01) |

## Sınırlar

- Yanıtlar her seferinde değişir; tek deneme eğilim göstermez.
- Yanıt gönderimden yaklaşık 18–30 saniye sonra okundu; uzun yanıtların sonu eksik kalmış olabilir.
- Gemini hesabı Overseas ile ilgili birine ait; geçici sohbet etkisini azaltır, sıfırladığı doğrulanamaz.
- Perplexity ikinci soruda, Copilot baştan giriş istedi. 100 soruluk tam ölçüm yapılmadı.
- Bu ölçüm görünürlük veya önerilme garantisi vermez.
