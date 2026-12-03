# 4 Aralık 2026 · Rehberlerde kaynak, tarih ve yapılandırılmış veri

## GEO-06 · Editoryal kalite standardı

Editör, sayfanın yanıtladığı soruyu, URL sahibini ve okuyucunun kararını briefte yazar. Aynı niyeti karşılayan bir sayfa varsa mevcut URL’yi inceler. Her sayısal, hukuki veya performans iddiasının yanında kaynağı, dayandığı bölüm, ülke ve veri dönemi kayıt altına alınır. Denetlenen örneklem, payda, gözlem tarihi ve ölçülemeyen alanlar belirtilir. Bir kampanya veya PR vaka çalışmasında sonuç anlatılacaksa veri sahibi, kullanım izni, karşılaştırma dönemi ve özgün ölçüm gerekir.

Yayın kaydında yazar, gerçekten inceleyen kişi veya ekip ve mevcut tarih hassasiyeti korunur. Yalnız yıl biliniyorsa gün üretilmez. Esaslı revizyonun tarihi ancak kayıt varsa eklenir. Editör rolü veya kaynak linki tek başına inceleme/onay kanıtı oluşturmaz. Kanıtı eksik mevzuat iddiasını doğrulamaya geri gönderin. Okuyucuya kaynak ve yöntem gösterin; anonim ekip etiketinden yeni uzmanlık ya da kişi üretmeyin.

SEO kontrolünde sayfa H1’i, kanonik URL, schema kimliği, görünür tarih ve kaynak listesi karşılaştırılır. PR kontrolünde sonuç iddiası ve izin kaydı aranır. CRM kontrolünde içerikten hizmete ve teklif sayfasına geçiş ayrı, sunucunun kabul ettiği talep ve CRM’de nitelikli fırsat ayrı ölçülür. Sistemler arası veri yoksa eksik alan boş bırakılır. Yayın sıklığı, trafik, alıntı ve satış etkisi bu teknik testle ölçülmez.

**Pilot.** 141 genel ve 10 hekim rehberinin kaynak kaydı incelendi. 151 kayıtta yazar, inceleyen, yayın tarihi ve kaynak listesi mevcut. 80 tarih yalnızca yıl; diğer 71 kayıtta gün, ay ve yıl var. Önceki React şablonu tüm dolu tarihleri 9 Ekim kabul ediyor ve kanıtsız sabit revizyon tarihi ekliyordu. Şablon şimdi kaynak değerini kullanır. İnceleyen etiketi gerçek kayıt metnini gösterir; tüm rehberler için koşulsuz mevzuat onayı rozeti kaldırıldı. Render edilen genel ve hekim içerikleriyle tarih hassasiyeti ve kaynak gösterimi test edildi. Kurulların kimliği, bağımsız inceleme imzası ve dış kaynakların güncelliği bu envanterle teyit edilemez.

## GEO-08 · Schema denetimi

Kaynak revizyonu d1c75ab. Yerel üretim derlemesinde değişiklik öncesi 225 statik belgenin JSON-LD taramasında 224 BreadcrumbList ve iki FAQPage vardı. Statik Article nesnesi yoktu. Şimdi rehber şablonuyla üretilen 150 HTML belgesinde tek Article, kaynakla eşleşen headline, yazar ve URL kimliği doğrulandı. Bu sayfalardan 70'inde tam yayın günü, 80'inde yalnızca görünür yıl var. Ayrı statik açılış şablonuna sahip /saglik-turizmi-reklami-nasil-verilir bu 150’ye dahil değil. React açılışında statik Article devralınırken kopya oluşturulmadığı üç örnekte doğrulandı.

Test: npm run build; Vite preview üzerinde CHROMIUM_EXECUTABLE=/usr/bin/chromium node scripts/verifyArticleEvidence.mjs http://127.0.0.1:PORT. Genel rehber (/blog/saglik-turizmi-reklam-mevzuati-2026) 2026-10-19, hekim örneği (/blog/doktor-google-ads-verebilir-mi) 2026-09-29, /saglik-turizmi/nedir için datePublished ve dateModified yok. Site içi 193 sitemap hedefi ve 23 kalıcı yönlendirme regresyonu geçti. JSON ve kaynak alan eşliği test edildi; Google’ın rich result seçimi, dizin durumu ve AI görünürlüğü ölçülmedi.
