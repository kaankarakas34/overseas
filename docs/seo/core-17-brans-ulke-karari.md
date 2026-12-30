# CORE-17 · Branş × ülke sayfası kararı

Tarih: 30.12.2026. Tablo: [core-17-brans-ulke-karari.csv](core-17-brans-ulke-karari.csv).

## Karar

**Yeni branş × ülke sayfası açılmaz.** 28 adayın 5'i bugünkü sayfalarla karşılanıyor, 19'u ertelendi, 4'ü (obezite cerrahisi) kullanıcı kararıyla kapsam dışı.

| | İngiltere | Almanya | Fransa | Körfez |
|---|---|---|---|---|
| Diş | mevcut | mevcut | ertele | ertele |
| Saç ekimi | mevcut | ertele | ertele | ertele |
| Estetik cerrahi | ertele | ertele | ertele | ertele |
| Yüz cerrahisi | ertele | ertele | ertele | ertele |
| Tüp bebek | mevcut | mevcut | ertele | ertele |
| Göz | ertele | ertele | ertele | ertele |
| Obezite | kapsam dışı | kapsam dışı | kapsam dışı | kapsam dışı |

Görevdeki ilk liste beş branştı. Kullanıcının branş kararına göre yüz cerrahisi ve göz eklendi.

## Neden?

1. **Klinik yöneticisi böyle aramıyor.** 21 Türkçe "branş + ülke" ve "ülke + sağlık turizmi" ifadesinin 18'inde Google önerisi çıkmadı. "fransa saç ekimi" ve "dubai sağlık turizmi" önerildi; "arap hasta" önerileri ise başka konulardı.
2. **Hasta arıyor, ama hasta bizim müşterimiz değil.** İngilizce, Almanca, Fransızca ve Arapça 24 hasta aramasının hepsinde öneri çıktı. Bu aramaların sahibi kliniğin kendi sitesidir. Overseas'ta hasta sayfası açmak yanlış başvuru getirir.
3. **Search Console'da iz yok.** 22–28.12.2026 sorgularında branş ile bu dört ülkeyi birlikte içeren arama görünmedi. Google az aranan sorguları gizler; mülkte yalnız yedi günlük veri var.
4. **Kopya riski.** Google, sıralama için çok sayıda değersiz sayfa üretmeyi ve benzer aramalar için ara sayfa açmayı spam sayar ([spam politikaları](https://developers.google.com/search/docs/essentials/spam-policies)). Yalnız ülke ve branş adı değişen 24 sayfa bu riski taşır.

## Bir aday ne zaman açılır?

Dört koşulun hepsi gerekir:

- Haftalık raporda aynı niyetle en az iki ayrı hafta görünen arama (iç eşik; Google'ın kuralı değil)
- O ülkenin o branşa özgü reklam veya hasta kuralı, resmî kaynaktan okunmuş
- Mevcut ülke ve branş sayfasında bir bölümle çözülemeyen ayrı bir soru
- Kullanıcı onayı

İlk seçenek her zaman mevcut sayfaya bölüm eklemektir. Ülke ve branş sayfaları deney altında (D1, D3); 28.01.2027 kararından önce değiştirilmez.

## Dil

Almanca, Fransızca ve Arapça sayfa şimdi açılmaz. Önce o dilde metni kontrol edecek ve başvuruya cevap verecek kişi gerekir. Açılırsa:

- Her dil kendi adresinde olur ve kendini canonical gösterir.
- Dil sürümleri `hreflang` ile karşılıklı birbirini gösterir ([Google kılavuzu](https://developers.google.com/search/docs/specialty/international/localized-versions)).
- Yabancı kliniklere yönelik sayfalar ayrı niyettir ve PAZAR-01'de kalır; Türkiye işlerinden sonra ele alınır.

## Yöntem ve sınır

Google arama önerileri 30.12.2026'da birer kez, İstanbul'dan okundu; Körfez için yalnız BAE ayarı kullanıldı. Her branş tek temsilî ifadeyle bakıldı (estetik için burun estetiği gibi). Öneri sayısı arama hacmi değildir, hacim verisi yok. Mevcut sayfa kararı sayfa metni ve kaynakları okunarak verildi.
Ertelenen 19 adayın ülke kuralları ve pazar verisi tek tek araştırılmadı; talep koşulu geçilmediği için gerek görülmedi. Aday yeniden açılırsa önce bu yapılır.
Yeniden bakış: Ocak sonu, SORGU-03 ile birlikte.
