# TECH-11 · Google Analytics ilk okuma

Tarih: 28.12.2026. Kaynak: GA4 Data API, salt okunur hizmet hesabı. Dönem aksi yazmadıkça 1–28 Aralık 2026.

## Başvuru

- Yıl başından beri canlı sitede kayıtlı ilk form başvurusu 28.12.2026'da geldi. Kaynak Google araması; oturumun ilk kaydı `/almanya-saglik-turizmi-reklamlari` sayfasında, ziyaretçi `/referanslar` sayfasından geçti, form `/hizmetler` sayfasında gönderildi. Analytics'in giriş sayfası alanı ise `/referanslar` diyor; günün verisi kesinleşince yeniden bakılmalı. Kullanıcı başvurunun hedef müşteri türüne uygun olduğunu bildirdi: kayıtlı ilk nitelikli başvuru.
- Ziyaretçinin gezdiği üç sayfa dizinde ve hepsinde telefon ile masaüstünde başvuru düğmesi, telefon ve WhatsApp bağlantısı görünüyor. Tek başvuru desen sayılmaz; sayfalarda değişiklik yapılmadı.
- E-postanın ulaştığını kullanıcı doğruladı: form, e-posta ve ölçüm zinciri gerçek bir başvuruyla çalıştı.
- Haftalık rapor artık başvuruyu, WhatsApp tıklamasını, giriş sayfasını, kaynağı ve 404 adreslerini de yazıyor (`scripts/weeklySearchCheck.mjs`).
- WhatsApp tıklaması: 5 (Kasım 3, Aralık 2).
- Sınır: form ölçümü site sürümleri arasında değişti; eski dönemdeki sıfır, başvuru olmadığını kanıtlamaz.

## 404 sayfaları

- Analytics'teki son 404 kaydı 16.12.2026. Sonrasında kayıt yok.
- 1 Ağustos'tan beri 404 görülen 132 adresin 117'si bugün de 404. Bunlar eski sitenin kalıntısı: 71 RSS adresi, 25 etiket veya kategori, 14 tarih arşivi, 1 bot denemesi, 6 diğer. Çoğu 5–7 Aralık'ta tek seferlik taramadan geliyor.
- Kalan altı adresin en çok görüleni 3 görüntüleme aldı. Yeni yönlendirme önerilmiyor; karar KARAR-01'de.

## Trafiğin okunması

- Canlı sitede 532 oturum var; 193'ü Singapur'dan ve hiçbiri etkileşimli değil, büyük olasılıkla bot. Türkiye: 132 oturum, 44'ü etkileşimli.
- Google aramasından 50 oturum geldi, 23'ü etkileşimli.
- 843 görüntüleme yerel testlerimizdi (`localhost`, `127.0.0.1`). Rapor okurken alan adı `www.overseas.marketing` ile süzülmeli. Bundan sonrası için sayım yalnız canlı alan adında çalışıyor (`index.html`).
- Etkileşimli Google girişleri daha çok hekim reklamı ve ülke rehberlerinden geliyor; sayılar tek haneli, sıralama çıkarılamaz.

## Açık

- `generate_lead` Analytics'te "önemli etkinlik" olarak işaretli değil; bunu yalnız düzenleme yetkisi olan kullanıcı yapabilir.
- CRM bağlantısı yok; başvurunun müşteriye dönüşüp dönüşmediği ölçülemiyor.
