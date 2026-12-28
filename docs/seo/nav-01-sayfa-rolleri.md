# NAV-01 · Sayfa rolleri

Tarih: 28.12.2026. Liste: [nav-01-sayfa-rolleri.csv](nav-01-sayfa-rolleri.csv). 11 Ekim tarihli `nav-01-classification.md` ve `nav-01-inventory.json` dosyalarının yerine geçer; onlar geçmiş kayıttır.

Kapsam: site haritasındaki 186 sayfanın tamamı. Her satırda rol, üst sayfa, ana kelime, niyet, Search Console'da en çok göründüğü arama ve Google dizin durumu var.

## Dağılım

| Rol | Sayfa | Gösterim | Tıklama |
|---|--:|--:|--:|
| Ana sayfa | 1 | 13 | 0 |
| Ana hizmet | 10 | 38 | 0 |
| Alt hizmet | 15 | 16 | 0 |
| Branş / kurum türü | 10 | 39 | 0 |
| Ülke | 4 | 2 | 1 |
| Şehir | 4 | 9 | 1 |
| Rehber | 127 | 235 | 3 |
| Merkez (hizmet, branş, ülke, rehber) | 4 | 18 | 0 |
| Kurumsal | 11 | 11 | 0 |

Search Console verisi 22–26.12.2026 arasıdır (5 gün). 186 sayfanın 72'sinde gösterim var. Yönlenen eski adresler tabloya girmez.

## Karar

- İki sayfa aynı ana kelimeye atanmadı.
- Yazılışı yakın iki çift ayrı tutuldu: `/doktor-reklam-yasagi` kısa cevap ("doktor reklamı yasak mı"), `/blog/doktor-reklam-yasagi-2026` ayrıntılı rehber; `/saglik-turizmi/dis-fiyatlari` fiyat karşılaştırma, `/saglik-turizmi/dis-saglik-turizmi` hasta yolculuğu.
- "Sağlık turizmi web sitesi tasarımı" araması rehberde görünüyor (2 gösterim, 70,5. sıra). Sahibi hizmet sayfası; rehber ona bağlı.
- Hizmet sayfaları dizinde ama az gösterim alıyor. Gösterimin çoğu rehberlerde. Beş günlük veriyle sahip değiştirilmedi.

## Düzeltilen

`/doktor-reklam-yonetmeligi` ve `/doktor-reklam-cezasi` rehber oldukları halde arama motorlarına hizmet olarak tanıtılıyor ve sayfa yolunda "Hizmetler" altında duruyordu. İkisi de diğer rehberler gibi "Bilgi Merkezi" altına alındı; yayın ve güncelleme tarihi eklendi (Türkçe ve İngilizce). `verifyBreadcrumbHierarchy.mjs` bunu artık denetler.

Header, menü, adres ve yönlendirme değişmedi.

## Yöntem ve sınır

- Rol, sayfanın kendi sayfa yolu ve yapılandırılmış verisinden; hizmet ayrımı NAV-02 ağacından alındı. Ana kelime kelime haritası ve rehber verisinden geldi, hizmet sayfalarında elle yazıldı. Arama hacmi değildir.
- Ocak sonunda en az 28 günlük veriyle (TECH-06) sahiplik yeniden kontrol edilir.
