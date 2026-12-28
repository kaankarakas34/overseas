# TECH-14 · Dil etiketleri ve canonical denetimi

Tarih: 28.12.2026. Canlı site, tarayıcı ve Search Console adres denetimiyle ölçüldü.

## Ölçüm

- Site haritasındaki 186 sayfa Türkçe ve İngilizce açıldı. 184 sayfanın İngilizcesi var.
- Sayfa çizildikten sonra canonical, `lang` ve hreflang doğru ve karşılıklı. Kodlar: `tr`, `en`, `x-default`.
- `/saglik-turizmi-seo` ve `/saglik-turizmi-geo` yalnız Türkçe. `?lang=en` ile açılırlarsa İngilizce hizmet sayfasını gösterir ve canonical o sayfaya gider.
- Kaan Karakaş profili ayrı adres çifti kullanır: `/ekip/kaan-karakas` ve `/en/kaan-karakas`.
- `?lang=en` adreslerinin ham HTML'i Türkçedir ve canonical'ı Türkçe sayfayı gösterir; doğru değer sayfa çizilince gelir.

## Google'daki durum (186 `?lang=en` adresi)

| Durum | Adres |
|---|---|
| Dizinde, Google'ın seçtiği adres İngilizce | 52 |
| Google bilmiyor | 130 |
| Türkçe sayfanın alternatifi sayılmış (`/`, `/sozluk`) | 2 |
| Tarandı, dizinde değil (`/blog`, `/saglik-turizmi/cok-dilli-web-sitesi`) | 2 |

## Düzeltilenler

- Site haritasında dil bağlantısı yoktu. İngilizcesi olan 184 sayfaya `xhtml:link` ile `tr`, `en`, `x-default` eklendi. Sayfa sayısı 186 kaldı.
- Ana sayfanın ham HTML'inde canonical sonda eğik çizgi taşımıyordu, hreflang taşıyordu. İkisi aynı oldu.

## Açık

- `?lang=en` ham HTML'inin İngilizce verilmesi. Bunun için her sayfa isteğinde çalışan bir sunucu kodu gerekir; Türkçe sayfaların açılışını yavaşlatabilir. Etkisi bugün iki adreste görüldüğü için eklenmedi.
- Site haritası değişikliğinin Google'daki sonucu. Aynı ölçüm Ocak 2027 sonunda yinelenir.
