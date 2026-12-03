# TECH-10 · İç bağlantılar ve tarama derinliği

3 Aralık 2026 · [E4N-181](https://linear.app/e4n/issue/E4N-181/tech-10-ic-linkleme-ve-yetim-sayfa-analizi) · Başlangıç: main 8ff3c3b.

## Kırık bağlantılar

Önce 225 adet üretim tipi statik belge tarandı. Aşağıdaki 11 hedefin her biri canlı sitede doğrudan HTTP 404 verdi. Var olan ikameler canlıda HTTP 200, ilgili bir H1 ve kendi URL'sine işaret eden statik canonical ile doğrulandı. Yalnız gövde bağlantı hedefleri ve gerekiyorsa ilgili link yazısı güncellendi; yeni sayfa, 301, header, rota ve kampanya formu değişikliği yok. Sitemap önce/sonra SHA-256 olarak aynı.

| Eski hedef (canlı 404) | Mevcut hedef (canlı 200) |
| --- | --- |
| `/hizmetler/saglik-turizmi-google-ads` | `/saglik-turizmi-google-ads` |
| `/hizmetler/saglik-turizmi-meta-reklamlari` | `/saglik-turizmi-meta-reklamlari` |
| `/hizmetler/klinik-web-tasarim` | `/saglik-turizmi-web-tasarim` |
| `/hizmetler/saglik-turizmi-landing-page` | `/saglik-turizmi-landing-page` |
| `/blog/saglik-turizmi-landing-page-rehberi` | `/blog/saglik-turizmi-landing-page-nasil-olmali` |
| `/blog/saglik-turizmi-seo-ve-geo-entegrasyonu` | `/saglik-turizmi/seo-geo-stratejisi` |
| `/blog/saglik-turizmi-geo-nedir` | `/blog/geo-ile-seo-arasindaki-fark` |
| `/blog/saglik-turizmi-crm-secimi` | `/blog/saglik-turizminde-lead-kalitesi` |
| `/blog/saglik-turizmi-sosyal-medya-yonetimi` | `/blog/saglik-turizmi-icin-instagram-reklamlari-nasil-verilir` |
| `/blog/saglik-turizmi-video-produksiyon` | `/doktorlar-icin-youtube-instagram-icerik-pazarlamasi` |
| `/blog/saglik-turizminde-yapay-zeka-kullanimi` | `/blog/ai-sistemleri-klinik-bilgilerini-nereden-alir` |

## Tarama sonucu

| Ölçüm | Önce | Sonra |
| --- | ---: | ---: |
| Statik HTML sayfası | 225 | 225 |
| Sitemap'te, yönlendirmesiz ve self-canonical statik sayfa | 193 | 193 |
| Statik taramada çözülemeyen aynı-site hedefleri | 11 | 0 |
| Gelen bağlantısı olmayan aday sayfalar | 72 | 69 |
| Ana sayfadan takip edilemeyen aday sayfalar | 130 | 106 |
| Ana sayfadan en fazla iki bağlantı uzakta | 40 | 51 |

Teknik yöntem: `npm run build` ardından `node scripts/auditInternalLinks.mjs --verify`. Her iki derleme, güncellenen NAV-07 regresyon testi ve diff kontrolü geçti. Yerel temiz URL HTTP sunucusu üzerinden Chromium JavaScript kapalıyken 11 bağlantıya tıklandı; her biri HTTP 200, ilgili H1 ve statik self-canonical verdi. JavaScript açık 390 px mobilde üç hizmet kartına tıklandı; Google Ads, Meta ve Landing Page gerçek React içeriğine ulaşıldı. Statik tarama Google'ın dizin durumunu, tarama davranışını veya React/harici bağlantıların tamamını göstermez.

Takip için bağlamsal iç link adayları: performans pazarlama merkezi → reklam bütçesi rehberi; GEO merkezi → Google AI Overviews ve Perplexity rehberleri; dijital pazarlama rehberi → ilgili mevcut ticari hizmetler. Son yayında kontrol edilmesi gereken sayfalar için bu adaylar ayrı kaydedildi; bu PR'da genel navigasyon değiştirilmedi.

Açık ve bağımsız TECH-03 bulgusu: Google Ads, Meta Reklamları ve Landing Page sayfalarında statik canonical doğruyken React yüklenince canonical tekrar üç HTTP 404 veren /hizmetler/ hedefine dönüyor. Bu PR canonical veya 301 politikası değiştirmez. Taslak PR üretime alınmadan ve canlı son kontrol yapılmadan görev açık kalır.

## 3 Aralık · Güncel üretim kaynak ağacında statik ve React grafiği

d695d27 derlemesinde 225 HTML belgesi tarandı. 193 sitemap/self-canonical/yönlendirmesiz hedef içinde ham HTML’de 69 gelen linksiz aday ve ana sayfadan ulaşılamayan 106 sayfa var. Derinlik 0–9 dağılımı 1, 35, 15, 18, 4, 5, 6, 1, 1, 1. React modunda tüm 225 sayfada H1 oluştu; DOM bağlantı grafiğinde 7 gelen linksiz ve 8 erişilemeyen hedef var. 1 ana sayfa, 82 bir tık ve 102 iki tık uzakta. İki modda da gelen bağlantısı olmayan yedi adres: /b2b-linkedin-outreach, /kaynaklar, /saglik-reklam-ajansi, /saglik-turizmi-icerik-pazarlamasi, /saglik-turizmi-otomasyon, /saglik-turizmi-sosyal-medya-yonetimi ve /saglik-turizminde-yapay-zeka. Alternatif hizmet adresleri için yeni bağlantı önermeden önce canonical kararına bakılmalı. /aydinlatma-metni React’te başka bir kaynaktan link alıyor, ana sayfadan erişilemiyor.

Tam tablo: tech-10-sayfa-haritasi.csv. 32 sitemap dışı belge ve 9 noindex belge ayrı sütunlarda. Gelen link sayısı farklı kaynak sayfaları sayar. React DOM grafiği menü ve gizli DOM anchor’larını içerir; kullanıcı tıklanabilirliği ve Google indekslenmesi ölçülmedi. Yerel build, ardından node scripts/auditInternalLinks.mjs --verify --page-map ve loopback Vite preview üzerinde scripts/auditRenderedLinks.mjs çalıştırıldı. Sitemap SHA-256: 55e3f20b6542546d5280a52f8c63feced3ea101db36d8cd6fa57696463d2d3af.

Öncelik 1: performans pazarlama merkezinden reklam bütçesi rehberine bağlanmak, statik gelen linki olmayan rehberi erişilebilir yapar. Öncelik 2: reklam bütçesi ve hasta kazanma maliyeti rehberlerinden /saglik-turizmi-google-ads hizmetine bağlanmak. Üç kenarın da her iki grafikte eksik, kaynak ve hedeflerin sitemap’te ve derlenmiş olduğu doğrulandı. Önerilen metinler link-01-icerik-haritasi.csv içinde. Üretim www üzerinde tüm grafiğin bire bir doğrulaması açık.
