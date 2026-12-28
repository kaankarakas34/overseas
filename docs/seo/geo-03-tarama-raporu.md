# GEO-03 · Tarama engelleri raporu

Tarih: 28.12.2026. Önceki kayıtlar: 03.12 (Notion), 27.12 (`yayin-denetimi-2026-12-27.md`).

## Sonuç

Sitede arama veya yapay zekâ botlarını kapatan bir kural bulunmadı. Googlebot ve Bing'in siteyi okuduğu kendi araçlarından doğrulandı. OpenAI, Perplexity ve Anthropic botlarının gerçek ziyaret kaydı görülemedi.

| Kaynak | Ne ölçüldü | Sonuç |
|---|---|---|
| Google, URL denetimi API'si | Site haritasındaki 186 adres | 166 adres Googlebot tarafından başarıyla okunmuş, `robots.txt` izinli; 164'ü dizinde. 18 adres Google'da bilinmiyor, 2'si keşfedilmiş ama okunmamış. Okuma hatası yok |
| Bing Webmaster, canlı test | `/`, `/hizmetler`, `/blog/ingiltere-sac-ekimi-reklam-stratejisi` | Üçü de "can be indexed". Ana sayfa Bing dizininde |
| Kimlik taklidi (bu bilgisayardan) | 186 adres + `robots.txt`, `sitemap.xml`, `llms.txt`; tarayıcı ve 6 bot kimliği, 1323 istek | Hepsi 200, içerik normal tarayıcıyla birebir aynı, `noindex` ve `X-Robots-Tag` yok |
| Vercel | Güvenlik duvarı ayarı ve saldırı kaydı | Özel kural yok, varsayılan koruma; saldırı kaydı yok |

Kimlikler: Googlebot, bingbot, OAI-SearchBot, ChatGPT-User, PerplexityBot, ClaudeBot.

## Vercel'in otomatik koruması

- Yoğun testten sonra bu bağlantıdan gelen istekler 403 ve "Vercel Security Checkpoint" ekranı almaya başladı (`X-Vercel-Mitigated: challenge`). En olası neden kısa sürede gönderilen istek sayısı; Vercel nedeni bildirmiyor.
- Ekran sürerken Bing'in canlı testi 13.16'da `/hizmetler`, 13.21'de `/` sayfasını okudu. Yani engel herkese açık değildi. Başka bağlantılardaki ziyaretçiler ayrıca ölçülmedi.
- Çıkarım: siteyi hızlı tarayan bilinmeyen bir araç aynı ekranı görebilir. Kural değiştirilmedi, istisna eklenmedi. Yalnız kullanıcı adına bakarak bota izin verilmemeli.
- Sonraki canlı taramalarda istekler seyrek gönderilmeli; toplu kontrol yerel `dist` üzerinde yapılmalı.

## Bulunan ve düzeltilen

- Bing canlı testi ana sayfada iki `<title>` bildirdi. Statik sayfanın başlığı, asıl sayfa gelince silinmiyordu; İngilizce görünümde ikinci başlık Türkçe kalıyordu. `bcc7e53` ile düzeltildi. Yerelde 49 görünümde tek başlık; Bing testinde hata kalktı.
- Bing ana sayfada 17 görselde "alt yok" notu veriyor. Görsellerin hepsinde `alt` alanı var, 17'sinde bilerek boş (süs). Ana sayfa kilitli olduğu için değiştirilmedi.

## Kararlar ve eşleme

- `robots.txt` herkese açık; GPTBot dahil hiçbir bot kapatılmadı. Eğitim botlarını kapatmak ayrı bir iş kararıdır.
- SEO: TECH-01 (dizin durumu), TECH-12 (Bing). Google'ın bilmediği 18 adres 03.01.2027 ölçümünde yeniden bakılacak.
- PR: kaynak gösterilme GEO-02 ölçümünde izlenir; off-page işleri başlamadı.
- CRM: yapay zekâdan gelen başvuru takibi GEO-11 kapsamında, bu raporda ölçülmedi.

## Sınır

- Kimlik taklidi, botun kendi IP adresinden gelen isteğin yerini tutmaz.
- Vercel gerçek bot kayıtlarını yalnız ücretli Observability Plus ile veriyor (402); alınmadı.
- Erişimin açık olması yapay zekâ cevaplarında görünmeyi garanti etmez.
