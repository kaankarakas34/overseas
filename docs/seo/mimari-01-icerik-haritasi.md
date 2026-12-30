# MİMARİ-01 · İçerik mimarisi haritası ve görev sırası

Tarih: 30.12.2026. Sayfa listesi: [mimari-01-icerik-haritasi.csv](mimari-01-icerik-haritasi.csv) (186 yayındaki sayfa).

Kaynak: Google adres incelemesi (186 sayfa), Search Console 22–30.12.2026, yerel derlemedeki bağlantılar. Header ve footer bağlantıları sayılmadı. **Veri yalnız 9 günlük:** 780 gösterim, 11 tıklama. Gösterim almamış olmak bir sayfayı kaldırmak için yeterli kanıt değildir.

## Mimari bugün

Her küme bir hizmet sayfasına (merkez) bağlanan rehberlerden oluşur. Küme listesi `src/data/guideTopics.mjs` dosyasındadır.

| Küme | Rehber | Dizinde | Gösterim | Merkez hizmet sayfası | Merkez kaç rehberine bağlantı veriyor |
|---|--:|--:|--:|---|---|
| Kavram ve başlangıç | 12 | 12 | 23 | Dağınık: dijital pazarlama, hasta kazanımı, sözlük | Zayıf |
| Belge, mevzuat, destek | 8 | 8 | 89 | Dağınık: dijital pazarlama, sağlık reklam ajansı | Zayıf |
| Aracı kuruluş, acenta, danışmanlık | 13 | 12 | 69 | `/saglik-turizmi-araci-kurulus-pazarlama` | 5/8 |
| Şehirler | 11 | 6 | 14 | Şehir ajans sayfaları | İstanbul 1/4, Ankara 0/2, Antalya 1/2, İzmir 2/2 |
| Diş | 6 | 6 | 3 | `/dis-klinigi-reklam-ajansi` | 2/6 |
| Saç ekimi, estetik, tüp bebek | 4 | 4 | 15 | Branş sayfaları | Saç 2/2, plastik 1/1, tüp bebek 1/1, yüz 0/2 |
| Reklam | 8 | 8 | 32 | `/saglik-turizmi-google-ads`, `/saglik-turizmi-meta-reklamlari` | 3/4, 2/2 |
| Hedef ülkeler | 13 | 10 | 43 | Ülke reklam sayfaları | Almanya 2/4, İngiltere 3/3 |
| SEO ve web sitesi | 6 | 6 | 27 | `/saglik-turizmi-seo`, `/hizmetler/web-sitesi-landing-page` | 3/3, 1/2 |
| GEO ve yapay zekâ | 13 | 12 | 41 | `/saglik-turizmi-geo` | 8/15 → 15/15 (30.12) |
| Doktor: tanıtım kuralları | 9 | 9 | 46 | `/doktor-reklam-ajansi` | 6/6 |
| Doktor: görünürlük | 7 | 7 | 5 | `/doktor-marka-yonetimi` | 5/9 |
| Başvuru takibi | 8 | 8 | 40 | `/hizmetler/saglik-turizmi-crm-yazilimi` | 3/3 |
| Sosyal medya ve marka | 4 | 4 | 10 | `/hizmetler/sosyal-medya-yonetimi` | 2/2 |
| Hizmet, ajans, kurumsal sayfalar | 64 | 60 | 296 | – | – |

## Ne işliyor

- 186 sayfanın 172'si dizinde.
- Her rehber hizmet sayfasına ve kümesindeki üç rehbere bağlı; bağlantısız rehber yok.
- Metin karşılaştırmasında kopya sayfa çıkmadı. En benzer çift Almanya ve İngiltere Google Ads rehberleri (0,36; 1 aynı metin demek).
- 156 aramanın 38'inde ilk 20'deyiz (19'u ilk 10'da).

## Ne işlemiyor

1. **Merkez sayfalar altlarındaki yazılara az bağlantı veriyor.** Rehber merkeze bağlı, ama dönüş yolu eksik. En zayıfları: dijital pazarlama 1/8, hasta kazanımı 2/8, diş 2/6, sağlık reklam ajansı 1/4, içerik-marka 0/2, CRM ve otomasyon 0/2, prodüksiyon 0/2.
2. **Bazı aramalarda yanlış sayfa çıkıyor.**
   - "sağlık turizmi acentaları": dört sayfa görünüyor, asıl sayfa `/saglik-turizmi/acentalari` hiç görünmüyor.
   - "sağlık turizmi nasıl yapılır": `/blog` 55, acenta kurma yazısı 85; asıl rehber `/saglik-turizmi/nasil-yapilir` görünmüyor.
   - "sağlık turizmi yetki belgesi": form yazısı 13, asıl sayfa 38.
   - Google Ads ve CRM: rehber 15 ve 22, hizmet sayfası 56 ve 66 (D6 bunu ölçüyor).
3. **İki GEO hizmet sayfası var.** `/hizmetler/geo-generative-engine-optimization` genel GEO ajansı aramalarının sayfası (66 gösterim, 77,7); `/saglik-turizmi-geo` sağlık turizmi GEO kümesinin merkezi (7 gösterim, 9,6). Metin benzerliği düşük (0,23), bu yüzden ikisi de kalıyor. D8 ölçümü birincisine aittir.
4. **İstanbul kümesi odağa göre küçük.** Yalnız iki İstanbul rehberi var, ikisi de gösterim almamış.
5. **14 sayfa dizinde değil.** Beşi İstanbul dışı şehir sayfası (Ankara, Bursa, Konya, iki İzmir).

## Ne eksik

| Eksik | Kanıt | Karar |
|---|---|---|
| Göz kliniği için pazarlama rehberi | Odak branş; kendi rehberi yok, hizmet sayfası 0 gösterim | CNT-20 ile birlikte konuya bakılacak; önce arama önerisi kontrol edilecek |
| Yüz cerrahisi için ayrı rehber | Odak branş; yalnız estetik sayfa rehberini paylaşıyor | CNT-18'de karar |
| İstanbul klinikleri için üçüncü rehber | Ana odak; D7 ölçümü sürüyor | 28.01 kararından sonra |
| "Sağlık turizmi SEO nasıl yapılır" rehberi | Listede 7 ifade; "sağlık turizmi seo" 5 gösterim, kapanmış adresle | Hizmet sayfası dizine yeni girdi. Rehber onun önüne geçmesin diye 28.01'den sonra |
| İsimli müşteri örneği | Rakiplerin asıl farkı (SORGU-07) | Klinik izni olmadan yazılmaz |
| `/saglik-turizmi-geo` İngilizce metni | İngilizce ziyaretçi genel GEO hizmetini görüyor | Türkiye işlerinden sonra |

## Yazılmayacaklar

- ChatGPT reklam fiyatı, ChatGPT reklam yönetimi, sponsorlu ajanlar: bu hizmet verilmiyor.
- Maaş, hastaya "en iyi klinik" önerisi: müşterimiz klinik; ticari karşılığı yok.
- Odak dışı branşlar.
- Ayrı "kategori sayfaları": hizmet sayfası bu işi görüyor. Yeni kategori adresi aynı aramada kendi hizmet sayfamızla yarışır.

## Gereksiz veya birleşebilecek sayfalar

Şimdi hiçbiri kaldırılmıyor. 28.01.2027'de bir aylık veriyle bakılacak; birleştirme için kullanıcıya sorulacak ve kelimeler korunacak.

- Şehir: Konya derneği, Bursa, İzmir acentaları, İzmir pazarlama, Ankara. Dizinde değiller.
- Diş: `/saglik-turizmi/dental`, `/dis-saglik-turizmi`, `/dis-klinikleri`, `/dis-fiyatlari`. Dördü de gösterim almamış (D3 sürüyor).
- Danışmanlık: `/saglik-turizmi-danismanlik` ve `/saglik-turizmi/danismanlik-sirketleri`.
- Acenta: dört ayrı acenta sayfası aynı aramada görünüyor.
- İnce sayfa: `/b2b-linkedin-outreach` (268 kelime). `/hizmetler/crm-otomasyon` ve `/hizmetler/icerik-marka-yonetimi` 30.12'de “hangisi gerekli?” sayfası olarak güçlendirildi (D12).

## Yeni görev sırası

| Sıra | Görev | Neden |
|--:|---|---|
| 1 | MİMARİ-01: merkez sayfalardan rehberlere eksik bağlantılar | Yeni metin gerektirmez, bütün kümeleri etkiler |
| 2 | Dizinde olmayan ticari ve doktor sayfaları için istek | Dizine girmeyen sayfa çıkamaz; günlük kota nedeniyle güne yayılır |
| 3 | CNT-28 markalaşma | 8 gösterim, 12. sıra; ilk sayfaya en yakın konu |
| 4 | CNT-11 sağlık turizmi nasıl yapılır | Asıl rehber görünmüyor, yerine yanlış sayfalar çıkıyor |
| 5 | CNT-13 teşvik | 17 gösterim, 70. sıra |
| 6 | CNT-20 tüp bebek (ve göz) | Odak branş, 0 gösterim, az rehber |
| 7 | 28.01 kararları: CNT-21, 22, 16, 17, 18 | Ölçümdeki ülke ve branş sayfaları; önce D1 ve D3 sonucu |
| 8 | CNT-27 B2B | Arama verisi yok |

Ölçümdeki sayfalara (Google Ads, CRM, genel GEO, İstanbul, klinik, diş, saç, plastik, Almanya) 28.01.2027'den önce bağlantı eklenmez.

## Uygulama · 30.12.2026

Yukarıdaki tablo ilk durumu gösterir. Ölçümde olmayan merkez sayfalar, altlarındaki rehberlere metin içinden bağlandı (İngilizce metni olanlarda iki dilde):

- Tamamlanan: dijital pazarlama 8/8, hasta kazanımı 8/8, doktor marka 9/9, aracı kuruluş 8/8, sağlık reklam ajansı 4/4, reklam yönetimi 4/4, ajans seçimi 3/3, sözlük 3/3, hastane 2/2, göz 2/2, yüz 2/2, Antalya 2/2, Ankara 2/2, uluslararası SEO 2/2, web sitesi 2/2, içerik-marka 2/2, CRM ve otomasyon 2/2, prodüksiyon 2/2.
- 28.01.2027'yi bekleyen: diş 2/6, İstanbul 1/4, Almanya 2/4, klinik 0/2, sağlık turizmi Google Ads 3/4. Bu sayfalar D1, D3, D6 ve D7 ölçümünde.
- B2B LinkedIn 0/3: sayfa CNT-27'de yeniden ele alınacak; şu an sağlık dışındaki şirketlere sesleniyor.

Bakma tarihi: 28.01.2027. Ölçü: bu merkezlerin ve bağlandıkları rehberlerin sırası ve gösterimi, dizinde olmayan sayfaların durumu. Aynı gün çok sayfaya bağlantı eklendiği için etki tek bir bağlantıya yazılamaz.

## Üç öncelikli konu: GEO, Meta reklamları, sağlık turizmi reklam ajansı · 30.12.2026

Search Console, 22–30.12.2026 (gösterim / tıklama / ortalama sıra). Dokuz günlük az veridir; yön gösterir, kesin sonuç değildir.

| Konu | Hedef sayfa | Durum | Gereken | Gerekmeyen |
|---|---|---|---|---|
| Genel GEO | `/hizmetler/geo-generative-engine-optimization` | “geo hizmeti” 46 / 0 / 86; “geo danışmanlığı” 6 / 0 / 8 | 28.01'e kadar beklemek (D8), site dışı kaynak | Yeni GEO sayfası |
| Sağlık turizmi GEO | `/saglik-turizmi-geo` | 7 / 0 / 9,6; 40 sayfadan bağlantı alıyor | İzlemek | Yeni metin veya bağlantı |
| Meta reklamları | `/saglik-turizmi-meta-reklamlari` | Dizinde ama 0 gösterim; 775 kelime, 12 sayfadan bağlantı | Rakiplerin cevapladığı sorular ve metin içi bağlantı (yapıldı, D9) | İkinci Meta veya Instagram hizmet sayfası |
| Sağlık turizmi reklam ajansı | `/` | Tam ifade sorgu listesinde yok; “medikal turizm reklam ajansı” 27. sıra | Ana sayfaya bu ifadeyle iç bağlantı (yapıldı, D10), site dışı kaynak | Aynı ifadeye ikinci sayfa; eski `/saglik-turizmi-reklam-ajansi` ana sayfaya yönleniyor |

Ana sayfa bu ifadeyle yalnız dört metin içi bağlantı alıyordu; menü ve sayfa yolu bağlantıları sayılmadı. İncelenen dört ajans sayfası (Projemed, Dakika Reklam, One Click Works, Prismind) hedef ifadeyi başlıkta kullanıyor; biz de kullanıyoruz. Fark metin uzunluğundan ve sitemiz dışındaki kaynaklardan gelebilir; kesin nedeni bu veri göstermez. Site dışı çalışma kullanıcı onayı olmadan başlamaz.
