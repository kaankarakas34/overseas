# Yayın denetimi · 27.12.2026

NAV-11, TECH-14, GEO-08, GEO-03 ve DENETIM-06 görevlerinin ortak kanıtı. Site haritasındaki 195 adres, tarayıcıda Türkçe ve İngilizce açılarak (390 yükleme) ölçüldü.

## NAV-11 · Yayındaki sayfalar

- Her adreste tek H1, tek canonical ve kendi adresini gösteren Türkçe canonical var; `noindex` yok.
- Ham HTML'deki H1 ekrandakiyle aynı; ham metin ekrandaki metnin en az %60'ı.
- `verifyServicesDirectory.mjs` hatası sayfada değil testteydi: başlıktaki `&` işareti `&amp;` olarak yazılıyor, statik gövdede `data-*` işareti kalmıyor. Test düzeltildi ve geçti.
- Search Console URL denetimi yapılamadı: bağlantı çalışıyor, ancak hizmet hesabına henüz mülk izni verilmemiş ("No Search Console properties found").

## TECH-14 · Dil bağlantıları

- Bulgu: `hreflang` yalnız sayfa çizilince ekleniyordu; 193 adresin ham HTML'inde yoktu. `prerender.js` artık aynı bağlantıları ham HTML'e yazıyor ve ekranla birebir aynı.
- 172 adresin İngilizcesi var, 23 adres yalnız Türkçe. Yalnız Türkçe olanlar `en` göstermiyor.
- `/saglik-reklam-ajansi`, `/saglik-turizmi-seo` ve `/saglik-turizmi-geo` adreslerinin İngilizcesi ilgili hizmet sayfasının İngilizcesidir; canonical oraya gider. Bu bilinçli bir ayrımdır.
- Kaan Karakaş profilinin İngilizcesi ayrı adrestedir (`/en/kaan-karakas`), karşılıklı bağlantı doğru.
- İngilizce blog listesi ve ana sayfadaki liste Türkçe başlık gösteriyordu; artık yalnız İngilizcesi olan rehberleri İngilizce gösterir. Ana sayfa tablosu, referans başlığı, iletişim ve teklif formundaki Türkçe kalıntılar çevrildi.
- Açık: `?lang=en` adresinin ham HTML'i Türkçedir, İngilizce metin sayfa çizilince gelir. Ayrı İngilizce adres yapısı gerektirir. `/basari-hikayeleri?lang=en` içindeki vaka metinleri Türkçedir; yayın izni netleşince çevrilecek.

## GEO-08 · Yapılandırılmış veri

- 127 Article, 193 BreadcrumbList, 69 FAQPage, 66 ProfessionalService, 40 Service okundu; zorunlu alan eksiği, kopya tür, puan veya fiyat iddiası yok. FAQ sorularının tamamı ekranda görünür.
- 109 rehberde ilk yayın tarihi yoktu. `scripts/buildFirstPublished.mjs`, adresin `sitemap.xml` dosyasında ilk göründüğü günü Git geçmişinden alır; tarih uydurulmaz.
- Açık: rehberlerin kendine ait görseli olmadığı için `image` alanı boş. Google Zengin Sonuç testi çalıştırılmadı.

## GEO-03 · Tarama engelleri

- `robots.txt` herkese açık. 13 tarayıcı kimliği (Googlebot, bingbot, OAI-SearchBot, GPTBot, ChatGPT-User, PerplexityBot, ClaudeBot, Claude-SearchBot, CCBot, Applebot, meta-externalagent, Bytespider ve normal tarayıcı) 8 adreste 200 ve aynı boyutta içerik aldı.
- Vercel: özel güvenlik duvarı kuralı yok, varsayılan koruma geçerli; son bir günde saldırı kaydı yok.
- Sınır: istekler bu bilgisayardan kimlik taklidiyle yapıldı. Botların kendi IP adreslerinden gelen isteklerin kaydı görülmedi.

## DENETIM-06 · Benzerlik ve birleştirme önerisi

Ölçü: altı kelimelik dizilerin ortaklığı; 40'tan çok sayfada geçen menü ve altbilgi metni hariç.

| Grup | Özgün metin | En yakın sayfayla ortak |
| --- | --- | --- |
| Ülke sayfaları | %77–95 | %4–8 |
| Şehir sayfaları | %83–94 | %5–9 |
| Yeniden yazılmamış Antalya sayfaları (4) | %67–71 | %16–19 |
| Odak branşlar (6) | %78–82 | %24–27 |
| Diğer branşlar (6) | %31–33 | %67 (İngilizce %69–85) |

Kendi değeri zayıf olan yalnız son gruptur. Öneri (kullanıcı onayı bekler):

| Sayfa | Öneri |
| --- | --- |
| `/estetik-klinigi-reklam-ajansi`, `/medikal-estetik-reklam-ajansi` | `/plastik-cerrahi-reklam-ajansi` içine birleştir; kelimeleri başlık veya soru olarak taşı |
| `/dermatoloji-reklam-ajansi`, `/fizik-tedavi-reklam-ajansi`, `/obezite-cerrahisi-reklam-ajansi`, `/ortopedi-reklam-ajansi` | `/sektorler` sayfasına yönlendir; branş adları orada geçsin, yeni metin yazma |
| `/doktor-reklami-yasak-mi` | `/doktor-reklam-yasagi` ile birleştir (%23 ortak, aynı soru) |
| `/blog/antalya-saglik-turizmi-danismanligi`, `/blog/antalya-saglik-turizmi-web-sitesi` | Antalya ajans sayfasıyla kapsamını ayır veya birleştir |

### Uygulanan birleştirme (27.12.2026, kullanıcı onayladı)

- `/estetik-klinigi-reklam-ajansi` ve `/medikal-estetik-reklam-ajansi` → `/plastik-cerrahi-reklam-ajansi` (yeni "Estetik kliniği ve medikal estetik" bölümü).
- `/dermatoloji-reklam-ajansi`, `/fizik-tedavi-reklam-ajansi`, `/obezite-cerrahisi-reklam-ajansi`, `/ortopedi-reklam-ajansi` → `/sektorler` ("Ayrı sayfası olmayan branşlar" tablosu). `/tup-mide-reklam-ajansi` de doğrudan oraya gider.
- Kapanan sayfaların hedef kelimeleri kalan iki sayfada tek tek arandı; `keyword-task-map.csv` yeni sahipleriyle güncellendi.
- `/doktor-reklami-yasak-mi` → `/doktor-reklam-yasagi`: kısa cevap, yapılabilir/yapılamaz listesi, iki soru ve arama ifadeleri taşındı (kullanıcı ayrıca onayladı).
- Antalya danışmanlık ve web sitesi yazıları → `/antalya-saglik-turizmi-reklam-ajansi`: web sitesi bölümü, danışmanlık tablosu ve üç soru eklendi. Kaynaksız hız ve üstünlük cümleleri taşınmadı (kullanıcı birleştirmeyi onayladı).
