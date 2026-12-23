# NAV-01 · Search Console ve sayfa sahipliği eşlemesi

Tarih: 23.12.2026. Kararlar **geçicidir**; hiçbir yönlendirme, canonical veya menü değişikliği uygulanmadı.
`nav-01-classification.md` betikle üretilir. Bu dosya elle tutulur ve o çıktının üzerine yazılmaz.

## Verinin sınırı

- Okunan Search Console mülkü `https://overseas.marketing/`. Canlı site `https://www.overseas.marketing` adresinde ve bu mülkte **görünmüyor**.
- Dönem 22.08.2025–21.12.2026: 85 tıklama, yaklaşık 13,8 bin gösterim, ortalama konum 56,1. Son üç ay: 0 tıklama, 152 gösterim.
- Bu sayılar büyük ölçüde eski siteyi anlatır. Bugünkü sayfaların performansı olarak kullanılamaz.
- Google sonuç niyeti 23.12.2026'da bir kez, oturum açık tarayıcıda okundu. Sıra takip verisi değildir.

## Ana odak

Overseas İstanbul'da, sağlık turizmi alanında çalışan bir dijital pazarlama ve reklam ajansıdır (kullanıcı kararı, 23.12.2026). Birinci öncelik ajans sorguları, ikinci öncelik reklam ve SEO hizmet sorgularıdır. Antalya ana hedef değildir.

## Sorgu → sayfa

Makine tarafından okunur hali: [keyword-url-map.csv](keyword-url-map.csv). Hedef kelime listesi genişletilmedi; "sağlık turizmi ajansları" gibi gözlenen yazımlar evrende doğrulanmayı bekler.

| Sorgu | Gösterim | Konum | Önerilen sahip | Karar |
|---|--:|--:|---|---|
| sağlık turizmi reklam ajansı | 71 | 90,2 | `/` | KORU + çakışmayı çöz |
| sağlık turizmi ajansı | 362 | 76,2 | `/` | KORU + çakışmayı çöz |
| sağlık turizmi ajansları | 129 | 88,2 | `/saglik-turizmi-ajansi` | GÜNCELLE (öneri) |
| sağlık turizmi dijital pazarlama ajansı | 20 | 79,6 | `/saglik-turizmi-dijital-pazarlama` | GÜNCELLE |
| sağlık turizmi pazarlama ajansı | 121 | 84,5 | `/saglik-turizmi-dijital-pazarlama` | GÜNCELLE |
| istanbul sağlık turizmi reklam ajansı | veri yok | – | `/istanbul-saglik-turizmi-reklam-ajansi` | GÜNCELLE + ÖNCELİK YÜKSELT |
| sağlık turizmi seo | 816 | 76,0 | `/saglik-turizmi-seo` | FARKLILAŞTIR |
| sağlık turizmi seo ajansı | 335 | 60,0 | `/saglik-turizmi-seo` | KORU |
| yurtdışı seo | 124 | 90,7 | `/hizmetler/uluslararasi-seo-hizmeti` | KORU |
| sağlık turizmi reklam | 66 | 78,0 | `/hizmetler/performans-pazarlama` | SAHİP DEĞİŞİKLİĞİ ÖNERİSİ |
| sağlık turizmi reklamları | 143 | 85,5 | `/hizmetler/performans-pazarlama` | KORU |
| sağlık turizmi reklam yönetimi | 86 | 74,5 | `/hizmetler/performans-pazarlama` | KORU |
| sağlık turizminde dijital pazarlama | 270 | 77,6 | `/blog/saglik-turizminde-dijital-pazarlama-rehberi` | KORU |
| sağlık turizmi pazarlaması | 174 | 70,0 | `/blog/saglik-turizmi-pazarlamasi-nasil-yapilir` | KORU |
| sağlık turizmi nasıl yapılır | 337 | 52,9 | `/saglik-turizmi/nasil-yapilir` | KORU |

## Onay bekleyen sahiplik kararları

1. **Reklam ajansı niyeti:** `/` ve `/saglik-turizmi-reklam-ajansi` neredeyse aynı H1'i kullanıyor. Öneri: sahip ana sayfa kalsın. Diğer sayfa ya ana sayfaya yönlensin ya da farklı bir niyet alsın. `/saglik-reklam-ajansi` aynı hizmet kaydını kullanıyor ama başlığı farklı; sınırı ayrıca yazılmalı.
2. **Ajans seçimi niyeti:** `/saglik-turizmi-ajansi` "ne iş yapar, nasıl seçilir" rehberi olarak kalsın, ana sayfayla yarışmasın.
3. **"Sağlık turizmi reklam":** V2 planı sahibi rehber sayfası gösteriyor, Google sonuçları hizmet sayfası ağırlıklı. Öneri: `/hizmetler/performans-pazarlama`.
4. **SEO hizmeti:** `/saglik-turizmi-seo` sektörel, `/hizmetler/uluslararasi-seo-hizmeti` ülke ve dil hedefli SEO için ayrışsın.

## Eski adresler

Raporda 82 adres var: 23 tanesi bugün açılıyor (73 tıklama, 5862 gösterim), 59 tanesi 404 veriyor (16 tıklama, 10063 gösterim). 404 satırlarının 7 tanesi aynı sayfanın # bağlantısıdır; tekil 404 adresi 52.

404 kendi başına hata değildir. Yönlendirme yalnız konu gerçekten örtüşüyorsa ve onay varsa yapılır. Aday sütunu incelenecek öneridir.

| Eski adres (en az 30 gösterim) | Tıklama | Gösterim | Konum | İncelenecek aday |
|---|--:|--:|--:|---|
| `/saglik-turizmi-seo-ajansi-ile-dijital-pazarlamada-fark-yaratin/` | 1 | 2236 | 69,8 | `/saglik-turizmi-seo` |
| `/saglik-turizminde-hedef-kitle/` | 3 | 883 | 57,4 | karar yok |
| `/saglik-sektorunde-seo/` | 0 | 829 | 77,7 | `/saglik-turizmi-seo` |
| `/saglik-turizmi-nedir-avantajlari-nelerdir/` | 1 | 814 | 75,3 | karar yok |
| `/saglik-sektorunde-marka-yonetimi/` | 3 | 633 | 41,6 | karar yok |
| `/tag/yurtdisindan-hasta-getiren-acenteler/` | 3 | 538 | 19,7 | `/blog/yurt-disindan-hasta-nasil-bulunur` |
| `/saglik-turizmi-crm-kullanimi/` | 0 | 446 | 41,4 | `/hizmetler/saglik-turizmi-crm-yazilimi` |
| `/tag/yabanci-hasta-bulma/` | 0 | 445 | 25,5 | `/blog/yurt-disindan-hasta-nasil-bulunur` |
| `/kliniklerde-dijital-pazarlama/` | 0 | 375 | 77,2 | `/klinik-reklam-ajansi` |
| `/seo/` | 0 | 307 | 83,7 | `/hizmetler/uluslararasi-seo-hizmeti` |
| `/instagram-2024-algoritmasi/` | 0 | 289 | 8,8 | karar yok |
| `/2025-instagram-istatistikleri/` | 2 | 244 | 10,6 | karar yok |
| `/saglik-turizmi-google-ads-yonetimi/` | 0 | 210 | 36,7 | `/saglik-turizmi-google-ads` |
| `/saglik-turizmi-chatbot-musteri-deneyimini-nasil-gelistirir/` | 0 | 206 | 16,8 | `/hizmetler/yapay-zeka-otomasyon` |
| `/tag/facebook-sayfa-takipci-nasil-arttirilir/` | 0 | 187 | 48,6 | karar yok |
| `/saglik-turizmi-pazarlama-stratejileri/` | 0 | 156 | 53,2 | `/blog/saglik-turizmi-pazarlamasi-nasil-yapilir` |
| `/instagram-hesap-buyutme/` | 0 | 134 | 24,3 | karar yok |
| `/turkiyede-saglik-turizmi-yapilan-yerler/` | 0 | 105 | 55,9 | karar yok |
| `/meta-nedir-meta-reklam-strtejileri/` | 0 | 86 | 19,5 | karar yok |
| `/turkiye-saglik-turizmi-verileri/` | 0 | 75 | 9,1 | karar yok |
| `/dijital-reklamlar/` | 1 | 71 | 36,4 | karar yok |
| `/saglik-sektoru-chatbot-musteri-memnuniyetini-artirmanin-yolu/` | 0 | 67 | 16,1 | karar yok |
| `/google-ads-hedef-ebm-ile-dijital-pazarlama-nasil-gelistirilir/` | 1 | 65 | 25,9 | karar yok |
| `/facebook-takipci-sayinizi-nasil-arttirabilirsiniz/` | 0 | 61 | 10,0 | karar yok |
| `/web-sitesi/` | 0 | 44 | 23,8 | `/hizmetler/web-sitesi-landing-page` |
| `/dijital-pazarlama-stratejileri-ile-isinizi-buyutun/` | 0 | 44 | 63,0 | karar yok |
| `/facebook-hedef-kitle-istatistikleri/` | 0 | 42 | 53,0 | karar yok |
| `/tag/saglik-turizmi-whatsapp-chatbot/` | 0 | 41 | 34,9 | karar yok |
| `/diger-hizmetler/` | 0 | 40 | 9,2 | karar yok |
| `/instagram-dijital-pazarlama-sosyal-medya-basarisi/` | 0 | 39 | 25,8 | karar yok |
| `/tag/saglik-turizmi-hasta-bulma/` | 0 | 37 | 33,5 | `/blog/yurt-disindan-hasta-nasil-bulunur` |
| `/saglik-turizmi-pazarlamasi-rekabet-avantaji-saglamak-icin-neler-yapmalisiniz/` | 0 | 36 | 51,6 | `/blog/saglik-turizmi-pazarlamasi-nasil-yapilir` |
| `/yapay-zeka-arama-botu-nedir/` | 1 | 33 | 21,6 | karar yok |
| `/2024-facebook-istatistikleri-sosyal-medya-devinin-gelecegi-hakkinda-bilmeniz-gerekenler/` | 0 | 31 | 8,9 | karar yok |

## Sayfa rolleri

11.10.2026 envanterindeki roller, canlı site haritasındaki 193 adresin tamamını kapsıyor. İki satır eskidi: `/hizmetler/saglik-turizmi-reklam-ajansi` ve `/hizmetler/saglik-turizmi-dijital-pazarlama` artık kök adreslerine yönleniyor.

## NAV-01 neden kapanmadı

Canlı www sayfalarının sorgu verisi yok. Domain veya www mülkü eklenip veri biriktiğinde bu eşleme yeniden kontrol edilecek.
