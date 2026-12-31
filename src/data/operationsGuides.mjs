// Klinik işletmesinin dört aranan konusu: KDV ve vergi (CNT-13), sözleşme örneği (CNT-15), hasta kaydı (CNT-09), komplikasyon sigortası.
// Yalnız Türkçedir: konu Türkiye'deki kliniğin mevzuatıdır. healthTourismGuides.mjs listesi üzerinden yayınlanır.
// Konu ayrımı: devlet destekleri /saglik-turizmi-tesvikleri, aracıyla görev paylaşımı /saglik-turizmi/araci-kurumlar,
// CRM kurulumu /blog/saglik-turizmi-crm-nasil-kurulur, yönetmeliğin tamamı /uluslararasi-saglik-turizmi-yonetmeligi sayfasınındır.
// Dayanaklar 31.12.2026'da okundu: KDV Kanunu 13/l ve Uygulama Tebliği II/B-16, GVK 89/13, KVK 10/1-ğ ve 32/C, Karar 11257 (RG 33239),
// RG 32882 ile RG 33475 değişikliği ve yeni EK-4, Danıştay İDDK 21.05.2026 YD İtiraz 2026/286.

const REGULATION = 'https://www.resmigazete.gov.tr/eskiler/2025/04/20250426-2.htm';
const AMENDMENT = 'https://www.resmigazete.gov.tr/eskiler/2026/12/20261229-3.htm';
const FORMS = 'https://www.resmigazete.gov.tr/eskiler/2026/12/20261229-3-1.pdf';
const COURT = 'https://ozelhastaneler.org.tr/wp-content/uploads/2026/09/2YDItiraz_6624365485770459499.pdf';
const REGULATION_SOURCE = ['Resmî Gazete 32882, 26 Nisan 2025: Uluslararası Sağlık Turizmi Yönetmeliği', REGULATION];
const AMENDMENT_SOURCE = ['Resmî Gazete 33475, 29 Aralık 2026: yönetmelik değişikliği', AMENDMENT];
const FORMS_SOURCE = ['Aynı değişikliğin ekleri: yenilenen EK-4 ve EK-5 denetim formları', FORMS];

const TAX = '/blog/saglik-turizmi-kdv-istisnasi';
const CONTRACT = '/blog/saglik-turizmi-sozlesme-ornegi';
const RECORDS = '/blog/saglik-turizmi-hasta-kayit-ve-takip-sistemi';
const INSURANCE = '/blog/saglik-turizmi-komplikasyon-sigortasi';

const tr = { guide: true, lang: 'tr', serviceCategory: 'Rehber', updated: '2026-12-31', faqTitle: 'Sık sorulan sorular', sourcesTitle: 'Kaynaklar' };

const TAX_GUIDE = {
  path: TAX,
  nameEn: 'VAT and tax exemption in Turkish health tourism (in Turkish)',
  tr: {
    ...tr,
    serviceName: 'Sağlık Turizmi KDV İstisnası ve Vergi İndirimi',
    title: 'Sağlık Turizmi KDV İstisnası, Kodu ve Vergi İndirimi',
    description: 'Yabancı hastaya kesilen faturada KDV ne zaman yok, istisna kodu kaç, saç ekimi girer mi? 2026’da yüzde 100 olan gelir ve kurumlar vergisi indirimi.',
    h1: 'Sağlık turizminde KDV istisnası ve vergi indirimi',
    lede: 'Yabancı hastanın tedavisinde iki ayrı vergi avantajı var. Şartları aynı değil; birini almak diğerini kendiliğinden getirmez.',
    answer: {
      title: 'Kısa cevap',
      text: 'Türkiye’de yerleşik olmayan yabancı hastaya sağlık kuruluşunda verilen teşhis ve tedavide KDV hesaplanmaz; beyannamedeki kod 334’tür. Saç ekimi ve dolgu gibi estetik işlemler bu istisnaya girmez. Ayrıca şartları sağlayan kazançta gelir ve kurumlar vergisi indirimi 2026’dan itibaren yüzde 100’dür.',
    },
    sections: [
      {
        id: 'kapsam',
        title: 'Sağlık turizminde hangi hizmet KDV’den istisna?',
        table: {
          head: ['Hizmet', 'KDV istisnası', 'Neden'],
          rows: [
            ['Teşhis, tedavi, rehabilitasyon, koruyucu hekimlik', 'Var', 'Sağlık Bakanlığı izinli kuruluşun içinde verilirse'],
            ['Saç ekimi, cilt bakımı, kırışıklık tedavisi, dolgu', 'Yok', 'Tebliğ, estetik amaçlı hizmetleri açıkça dışarıda bırakır'],
            ['Konaklama, ulaşım, yemek', 'Yok', 'Tedaviyle birlikte verilse de istisnaya girmez'],
            ['Aracı kuruluşun danışmanlık bedeli', 'Yok', 'Bu istisna sağlık kuruluşunun tıbbi hizmeti içindir'],
          ],
        },
        outro: 'Tedavi ile estetik arasında kalan işlemde kararı ürün adına bakarak vermeyin. Burun ameliyatı gibi iki amaçla da yapılabilen işlemler için tıbbi kaydı mali müşavirinize gösterin, gerekirse vergi dairesinden yazılı görüş (özelge) isteyin.',
      },
      {
        id: 'hasta',
        title: 'Hangi hasta için KDV’siz fatura kesilir?',
        table: {
          head: ['Hasta', 'İstisna'],
          rows: [
            ['Yurt dışında yaşayan yabancı', 'Var'],
            ['Yurt dışında yaşayan mavi kart sahibi', 'Var'],
            ['Yurt dışında yaşayan Türk vatandaşı', 'Yok; hüküm yabancı uyruklu kişiler içindir'],
            ['Türkiye’de yerleşik yabancı', 'Yok'],
          ],
        },
        outro: 'Buradaki tuzak şudur: yurt dışında yaşayan Türk vatandaşı sağlık turizmi yönetmeliğine göre sağlık turisti sayılır, ama KDV istisnasından yararlanmaz.',
      },
      {
        id: 'fatura',
        title: 'Sağlık turizmi faturası nasıl düzenlenir?',
        steps: [
          ['Pasaportu tedaviden önce alın', 'Türkiye’ye son giriş tarihinin altı aydan eski olmadığını kontrol edin ve pasaportun fotokopisini saklayın. Mavi kartlı hastada kartın fotokopisi alınır.'],
          ['Tedaviyi ayrı satıra yazın', 'Otel, transfer ve estetik işlem istisnalı satıra karışmasın.'],
          ['Zorunlu bilgileri ekleyin', 'Hastanın adı, soyadı, uyruğu, pasaport veya mavi kart numarası, hizmetin niteliği, verildiği yer ve bedeli.'],
          ['KDV satırında dayanağı belirtin', 'Örnek açıklama: “KDV Kanunu madde 13/1-l, yabancılara verilen sağlık hizmeti istisnası.”'],
        ],
        outro: 'Fatura hasta yerine yetkili acenteye veya sigorta kuruluşuna da kesilebilir. O zaman hastanın Türkiye’ye son giriş tarihi de faturada yazmalıdır. Aşağıdaki gelir vergisi şartına dikkat edin; orada faturanın kime kesildiği ayrıca önemlidir.',
      },
      {
        id: 'beyan',
        title: 'KDV istisna kodu kaç, iade alınabilir mi?',
        intro: 'Kod 334’tür: “Yabancılara Verilen Sağlık Hizmetlerinde İstisna”. Beyannamede “Tam İstisna Kapsamına Giren İşlemler” tablosunda yer alır.',
        table: {
          head: ['Durum', 'Ne yapılır?'],
          rows: [
            ['İade istemiyorsunuz', '“Yüklenilen KDV” sütununa 0 yazılır'],
            ['Vergi borcuna saydırmak istiyorsunuz', 'Belgeler tamamsa tutara bakılmaz; inceleme raporu ve teminat aranmaz'],
            ['50.000 TL’ye kadar nakit iade', 'Rapor ve teminat aranmaz'],
            ['50.000 TL’nin üstünde nakit iade', 'Aşan kısım vergi inceleme raporu veya YMM raporuyla ödenir'],
          ],
        },
        outro: 'İade dosyasında talep dilekçesi, indirilecek ve yüklenilen KDV listeleri, hesaplama tablosu, satış faturaları listesi ve pasaport fotokopileri bulunur.',
      },
      {
        id: 'gelir-kurumlar',
        title: 'Gelir ve kurumlar vergisi indirimi 2026’da ne oldu?',
        intro: 'İndirim oranı yüzde 80’di. 30 Nisan 2026’da yayımlanan 11257 sayılı Karar, 1 Ocak 2026’dan itibaren başlayan dönemler için oranı yüzde 100’e çıkardı.',
        bullets: [
          'İşletme ilgili bakanlığın izni ve denetimi altında sağlık alanında çalışmalıdır.',
          'Hizmet, Türkiye’de yerleşik olmayan kişiye verilmelidir. Burada uyruk değil, yerleşiklik aranır.',
          'Fatura yurt dışındaki müşteri adına düzenlenmelidir.',
          'Bu işten doğan kazancın tamamı, yıllık beyannamenin son gününe kadar Türkiye’ye getirilmelidir.',
          'İndirim ciroya değil kazanca uygulanır. Yurt içi hastanın geliri ve gideri ayrı izlenmelidir.',
        ],
        outro: 'Fatura Türkiye’deki bir acenteye kesiliyorsa üçüncü şart tartışmalı hâle gelir. KDV tarafında kabul edilen düzenin burada da yeteceğini varsaymayın; önce mali müşavirinize sorun.',
      },
      {
        id: 'asgari-vergi',
        title: 'Yüzde 100 indirim, hiç vergi çıkmaz demek mi?',
        intro: 'Şirketler için her zaman değil. 2025’ten beri kurumlar vergisi, indirimler düşülmeden önceki kazancın yüzde 10’undan az olamıyor.',
        bullets: [
          'Kanun bu hesapta düşülebilecek indirimleri tek tek sayar. Sağlık hizmeti indirimi bu listede yok.',
          'Basit örnek: kazancın tamamı yabancı hastadan gelen 1.000.000 TL ise indirim sonrası vergi sıfır görünür, asgari vergi hesabı ise 100.000 TL verir.',
          'İlk kez faaliyete başlayan şirkete üç hesap dönemi boyunca asgari vergi uygulanmaz.',
          'Kural kurumlar vergisi mükelleflerini bağlar; muayenehane sahibi hekim gelir vergisi öder.',
        ],
        outro: 'Hazırladığımız örnek yalnız mantığı gösterir. Kendi rakamınızı geçici vergi döneminden önce hesaplatın.',
      },
      {
        id: 'hatalar',
        title: 'En sık yapılan beş hata',
        bullets: [
          'Bütün yabancı hastalara, işlemin türüne bakmadan KDV’siz fatura kesmek.',
          'Paket fiyatı tek satır yazmak: tedavi, otel ve transfer ayrılamaz.',
          'Pasaport fotokopisini tedaviden sonra istemek.',
          'Türk vatandaşı gurbetçi hastaya istisna uygulamak.',
          'Reklamda “vergisiz tedavi” diye kampanya yapmak. Vergi avantajı fiyat vaadi değildir.',
        ],
      },
    ],
    faq: [
      ['Sağlık turizminde KDV oranı kaç?', 'İstisnaya giren tedavide KDV hesaplanmaz. İstisna dışındaki estetik işlem, konaklama ve transfer kendi oranına tabidir; güncel oranı fatura kesmeden önce mali müşavirinizden alın.'],
      ['KDV istisnası için yetki belgesi gerekir mi?', 'KDV Kanunu “Sağlık Bakanlığınca izin verilen” kişilerden söz eder. Yabancı hastaya sağlık turizmi hizmeti vermek içinse [yetki belgesi](/saglik-turizmi-yetki-belgesi) ayrıca zorunludur.'],
      ['Saç ekimi yapan klinik vergi indiriminden yararlanır mı?', 'KDV istisnasından yararlanmaz. Gelir ve kurumlar vergisi hükmünde ise saç ekimi adıyla bir hariç tutma yoktur; kendi durumunuz için özelge istemek en güvenli yoldur.'],
      ['Aracı kuruluş KDV istisnası kullanabilir mi?', 'Bu maddedeki istisnayı kullanamaz. Hizmet ihracatı gibi başka hükümlerin uygulanıp uygulanmayacağı işin kime verildiğine göre değişir.'],
    ],
    sources: [
      ['KDV Kanunu, madde 13/1-l (Lexpera, güncel metin)', 'https://www.lexpera.com.tr/mevzuat/kanunlar/katma-deger-vergisi-kanunu-3065'],
      ['KDV Genel Uygulama Tebliği, bölüm II/B-16 (Lexpera, güncel metin)', 'https://www.lexpera.com.tr/mevzuat/tebligler/katma-deger-vergisi-genel-uygulama-tebligi'],
      ['Resmî Gazete 33239, 30 Nisan 2026: 11257 sayılı Karar', 'https://www.resmigazete.gov.tr/eskiler/2026/04/20260430-1.pdf'],
      ['Gelir Vergisi Kanunu, madde 89/13', 'https://www.mevzuat.gov.tr/mevzuatmetin/1.4.193.pdf'],
      ['Kurumlar Vergisi Kanunu, madde 10/1-ğ ve 32/C', 'https://www.mevzuat.gov.tr/mevzuatmetin/1.5.5520.pdf'],
    ],
    related: { title: 'Vergi dışındaki destekler', text: 'Reklam, bilet ve belge giderlerinin geri alınması ayrı bir konudur: [sağlık turizmi teşvikleri](/saglik-turizmi-tesvikleri). Bu yazı genel bilgidir, mali müşavirlik yerine geçmez.' },
    cta: { title: 'Yurt dışı reklam planınızı konuşalım', text: 'Vergi hesabı mali müşavirinizde kalsın. Hangi ülkeye, hangi bütçeyle çıkacağınızı birlikte planlayalım.', button: 'Ön Görüşme Al' },
  },
};

const CONTRACT_GUIDE = {
  path: CONTRACT,
  nameEn: 'Sample clauses for a hospital and facilitator contract (in Turkish)',
  tr: {
    ...tr,
    serviceName: 'Sağlık Turizmi Sözleşme Örneği',
    title: 'Sağlık Turizmi Sözleşme Örneği: Klinik ve Acenta',
    description: 'Klinik ile acenta arasındaki sağlık turizmi sözleşmesi için örnek madde metinleri: yetki belgesi, görev, ücret, hasta verisi, reklam, iptal ve fesih.',
    h1: 'Sağlık turizmi sözleşme örneği: klinik ve acenta',
    lede: 'Resmî bir sözleşme şablonu yok. Aşağıdaki cümleler, avukatınızla görüşmeye elinizde bir taslakla gitmeniz için yazıldı.',
    answer: {
      title: 'Kısa cevap',
      text: 'Klinik ile acenta sözleşmesinde en az dokuz konu bulunmalı: yetki belgeleri, işin kapsamı, görev dağılımı, ücret, hasta bilgisi, reklam, iptal, sorumluluk ve fesih. İki tarafın da yetki belgesi yoksa sözleşme sizi korumaz; belgesiz tarafla çalışmak iki taraf için de yaptırım sebebidir.',
    },
    sections: [
      {
        id: 'once',
        title: 'İmzadan önce neler kontrol edilir?',
        bullets: [
          'Acentanın USHAŞ’tan aldığı aracı kuruluş yetki belgesi ve geçerlilik tarihi. Yalnız seyahat acentası belgesi yetmez.',
          'Kliniğin Sağlık Bakanlığı yetki belgesi. Acenta 29 Aralık 2026’dan beri belgesiz tesise hasta aracılığı yapamaz.',
          'Belgelerdeki ticaret unvanının sözleşmedeki unvanla aynı olması ve imza yetkisi.',
          'Konaklama ve transferi hangi yetkili seyahat acentasının yapacağı.',
          'Kliniğin ameliyathanede yapılan işlemler için [komplikasyon sigortası](/blog/saglik-turizmi-komplikasyon-sigortasi).',
        ],
        outro: 'Belgenin nasıl doğrulanacağını [aracı kurumlar](/saglik-turizmi/araci-kurumlar) rehberinde anlattık.',
      },
      {
        id: 'maddeler',
        title: 'Acenta sözleşmesi için örnek maddeler',
        intro: 'Köşeli parantezleri kendi bilgilerinizle doldurun. Süreler örnektir, yönetmelikten alınmamıştır.',
        items: [
          ['1. Yetki belgeleri', '“Taraflar yetki belgelerinin geçerli olduğunu beyan eder. Belgesi askıya alınan veya iptal edilen taraf bunu aynı gün yazılı bildirir. Bildirimden sonra yeni hasta yönlendirilmez.”'],
          ['2. Kapsam', '“Acenta; [ülkeler] için [branşlar] alanında başvuru iletir, konaklama ve transfer organizasyonunu yetkili seyahat acentası üzerinden yürütür. Tıbbi değerlendirme yapmaz.”'],
          ['3. Tıbbi karar', '“Tedaviye uygunluğa, yönteme ve tedavinin ertelenmesine yalnız Klinik hekimi karar verir. Acenta hastaya sonuç, süre veya başarı sözü vermez.”'],
          ['4. Ücret ve belge', '“Klinik tedavi bedelini, Acenta kendi hizmet bedelini ayrı belgeler. Acentanın ücreti [tutar veya yöntem] olarak ödenir. Hasta, iki tutarı ayrı ayrı görür.”'],
          ['5. Hasta bilgisi', '“Sağlık belgeleri yalnız [güvenli kanal] üzerinden ve değerlendirme için gereken kadar paylaşılır. İş bitince saklama süresi dolan kopyalar silinir ve silme yazılı bildirilir.”'],
          ['6. Reklam', '“Klinik adı, hekim adı ve hasta görseli yalnız Kliniğin yazılı onayıyla kullanılır. Acenta tanıtımında aracı kuruluş olduğunu açıkça yazar.”'],
          ['7. Kayıt önceliği', '“Aynı hasta iki kanaldan gelirse ilk yazılı ve hastanın adını taşıyan başvuru esas alınır. Kayıt [90] gün geçerlidir.”'],
          ['8. İptal ve erteleme', '“Tıbbi nedenle erteleme hastanın kusuru sayılmaz. Otel ve uçuş değişikliğinden doğan gideri [taraf] karşılar; hastaya seyahatten önce yazılı bildirilir.”'],
          ['9. Şikâyet ve sorumluluk', '“Her taraf kendi verdiği hizmetten sorumludur. Gelen şikâyet [2] iş günü içinde ilgili tarafa iletilir ve yapılan işlem yazılı kaydedilir.”'],
          ['10. Fesih', '“Taraflar [30] gün önceden yazılı bildirimle sözleşmeyi bitirebilir. Tedavisi başlamış veya bileti alınmış hastaların işlemleri aynı koşullarla tamamlanır.”'],
        ],
      },
      {
        id: 'ucret',
        title: 'Acentaya ücret nasıl yazılmalı?',
        table: {
          head: ['Yöntem', 'Kolay yanı', 'Dikkat'],
          rows: [
            ['Hasta başına sabit bedel', 'Hesabı ve faturası açıktır', 'Gelmeyen hastada ne olacağını yazın'],
            ['Tedavi bedelinden pay', 'Gelir arttıkça iki taraf kazanır', 'Pahalı işleme yönlendirme baskısı doğurur; avukatla görüşün'],
            ['Aylık hizmet bedeli', 'Bütçe önceden bellidir', 'Yapılacak işi ve raporu maddeler hâlinde yazın'],
          ],
        },
        outro: 'Hekime kişisel ödeme hiçbir modelde yer almamalı. Yurt dışındaki bir hekime hasta başına para önermek bazı ülkelerde suçtur; ayrıntı [iş ortağı bulma](/blog/saglik-turizminde-is-ortakligi) rehberinde.',
      },
      {
        id: 'hasta-sozlesmesi',
        title: 'Hastayla da ayrı sözleşme yapılır mı?',
        intro: 'Evet, klinik ile acenta arasındaki sözleşme hastayı bağlamaz. Hastaya kendi dilinde üç ayrı belge verin.',
        items: [
          ['Teklif ve ödeme koşulları', 'Tedavi, konaklama ve danışmanlık bedeli ayrı satırda; depozito, iade ve erteleme koşulu.'],
          ['Tıbbi onam', 'Hekimin anlattığı işlem, riskler ve seçenekler. Bu belgeyi acenta değil klinik hazırlar ve alır.'],
          ['Kişisel veri metinleri', 'Aydınlatma metni ile gereken açık rızalar. Hazırlığı [KVKK ve GDPR rehberinde](/blog/saglik-turizminde-kvkk-gdpr) bulabilirsiniz.'],
        ],
      },
      {
        id: 'gozden-gecirme',
        title: 'Eski sözleşmede bugün neye bakılmalı?',
        steps: [
          ['Belge süresi', 'Yeni aracı kuruluş belgesi beş yıl geçerli; 29 Aralık 2026’da faaliyette olanların belgesi 1 Ocak 2032’ye kadar geçerli. Bitiş tarihini sözleşmeye not edin.'],
          ['Şube', 'Acentanın belgesi şubelerinde de geçerli. Şube için ayrı belge isteyen eski maddeyi güncelleyin.'],
          ['Bildirim', 'Acenta adres, personel ve ortaklık değişikliğini 15 iş günü içinde portalda günceller. Aynı bildirimi size de yapsın.'],
          ['Komplikasyon maddesi', 'Bütün riski tek tarafa yükleyen cümleyi avukatınıza okutun; yönetmeliğin bu konudaki ibaresinin yürütmesi durdurulmuş durumda.'],
        ],
      },
    ],
    faq: [
      ['Resmî sağlık turizmi sözleşme örneği var mı?', 'Yönetmeliğin eklerinde klinik ile acenta arasında imzalanacak hazır bir metin yok. İnternetteki örnekler, buradaki dahil, taslaktır.'],
      ['Sözleşme noterden yapılmalı mı?', 'Yönetmelik klinik ile acenta sözleşmesi için noter şartı yazmaz. Başvuru dosyasına girecek seyahat acentası sözleşmesinin biçimini ise USHAŞ’a sorun.'],
      ['Yurt dışındaki acentayla aynı metin kullanılır mı?', 'Olduğu gibi kullanmayın. Türkiye’de aracılık için yetki belgesi aranır; ayrıca uygulanacak hukuk, dil ve yetkili mahkeme değişir.'],
      ['Tek acentaya özel yetki verilmeli mi?', 'Önce süresi ve hedefi belli bir deneme dönemi yapın. Özel yetki verecekseniz ülkeyi, branşı ve bitiş tarihini yazın.'],
    ],
    sources: [REGULATION_SOURCE, AMENDMENT_SOURCE, FORMS_SOURCE, ['Danıştay İdari Dava Daireleri Kurulu, 21 Mayıs 2026, YD İtiraz No 2026/286 (Özel Hastaneler Platformu yayını)', COURT]],
    related: { title: 'İmzadan sonra', text: 'Gelen hastaların nasıl kaydedileceğini [hasta kayıt ve takip sistemi](/blog/saglik-turizmi-hasta-kayit-ve-takip-sistemi) yazısında okuyun. Buradaki maddeler hukuki görüş değildir; imzadan önce avukatınıza kontrol ettirin.' },
    cta: { title: 'Doğrudan başvuru kanalınızı da kuralım', text: 'Bütün hastaların tek acentadan gelmesi risktir. Kendi reklam ve site kanalınızı birlikte planlayalım.', button: 'Ön Görüşme Al' },
  },
};

const RECORDS_GUIDE = {
  path: RECORDS,
  nameEn: 'Patient registration systems in Turkish health tourism (in Turkish)',
  tr: {
    ...tr,
    serviceName: 'Sağlık Turizmi Hasta Kayıt ve Takip Sistemi',
    title: 'Sağlık Turizmi Hasta Kayıt ve Takip Sistemi Rehberi',
    description: 'Yabancı hasta hangi sisteme kaydedilir? HealthTürkiye Portalı, EKİP, hastane bilgi sistemi ve CRM farkı, kimin neyi girdiği ve eksik kaydın cezası.',
    h1: 'Sağlık turizmi hasta kayıt ve takip sistemi nasıl kurulur?',
    lede: '“Hasta kayıt sistemi” denince dört ayrı sistem akla geliyor. Üçü kuralın istediği, biri satış ekibinin kullandığı sistemdir.',
    answer: {
      title: 'Kısa cevap',
      text: 'Tedavi kaydı, Bakanlığa kayıtlı sağlık bilgi yönetim sisteminde tutulur. Sağlık turizmi verisi HealthTürkiye Portalı’na girilir. Birim personeli EKİP üzerinden bildirilir. İlk mesajdan randevuya kadarki takip ise CRM’de yapılır. CRM, resmî kaydın yerine geçmez.',
    },
    sections: [
      {
        id: 'sistemler',
        title: 'Hangi bilgi hangi sisteme girilir?',
        table: {
          head: ['Sistem', 'Ne kaydedilir?', 'Kim kullanır?', 'Zorunlu mu?'],
          rows: [
            ['Sağlık bilgi yönetim sistemi (HBYS)', 'Muayene, tetkik, tedavi, taburculuk', 'Sağlık tesisi', 'Evet; Bakanlığın kayıt tescil sisteminde yer almalı'],
            ['HealthTürkiye Portalı', 'Bakanlığın duyurduğu sağlık turizmi verileri, sorumlu personel, hizmet birimleri, KEP adresi', 'Tesis ve aracı kuruluş', 'Evet'],
            ['EKİP', 'Yetki belgesi başvurusu, birim personeli, hastanın sorumlu personeli', 'Sağlık tesisi', 'Evet'],
            ['CRM', 'Başvuru, dil, yazışma, teklif, görev', 'Koordinatör ve satış ekibi', 'Hayır; işin takibi içindir'],
          ],
        },
        outro: 'Hastanın sorumlu personeli 29 Aralık 2026’dan beri hem EKİP hem Portal üzerinden kaydediliyor. Eski iş akışınız yalnız Portal’ı gösteriyorsa güncelleyin.',
      },
      {
        id: 'portal',
        title: 'HealthTürkiye Portalı üyeliği ne işe yarar?',
        bullets: [
          'Tesisin ve aracı kuruluşun Portal’a üye olması zorunludur. Üyelik başvurusunun belgesi yetki belgesi dosyasına da girer.',
          'Girilecek verinin türü ve yöntemi Portal’daki duyurularla açıklanır. Duyuruları takip edecek tek bir kişi belirleyin.',
          'Veri tam, doğru ve güncel girilmelidir.',
          'Yurt içinde ve yurt dışında açılan sağlık turizmi birimleri buradan bildirilir.',
          'Kayıtlı elektronik posta (KEP) adresi de Portal’dan bildirilir. Bugün yetki belgesi olanların süresi 1 Temmuz 2027’dir.',
        ],
        outro: 'Üyelik koşullarını ve bedelini doğrudan USHAŞ’tan öğrenin; yönetmelikte bir tutar yazmıyor.',
      },
      {
        id: 'akis',
        title: 'Yabancı hasta adım adım nasıl kaydedilir?',
        steps: [
          ['İlk mesaj: CRM', 'Ad, ülke, dil, iletişim izni ve ilgilendiği tedavi. Rapor ve fotoğraf istemeden önce aydınlatma metnini gönderin.'],
          ['Ön değerlendirme: hekim', 'Tıbbi belge hekime güvenli kanaldan gider. Karar CRM’e yalnız “uygun”, “ek belge gerekli” veya “uygun değil” diye yazılır.'],
          ['Geliş kesinleşince: sorumlu personel', 'Hastaya birimden bir kişi atanır; EKİP ve Portal kaydı yapılır.'],
          ['Klinik girişi: HBYS', 'Pasaport bilgisi ve tedavi kaydı burada açılır. [KDV istisnası](/blog/saglik-turizmi-kdv-istisnasi) için pasaport fotokopisi de tedaviden önce alınır.'],
          ['Taburculuk: belge ve fatura', 'Hastaya verilen hizmetin ayrıntılı dökümü hazırlanır.'],
          ['Dönüşten sonra: takip görevi', 'Kontrol tarihi CRM’de hatırlatma olur; tıbbi cevap yine hekim kaydına girer.'],
        ],
      },
      {
        id: 'alanlar',
        title: 'Hasta takip tablosunda hangi alanlar bulunmalı?',
        intro: 'CRM’e henüz geçmediyseniz aynı alanlarla bir tablo kurabilirsiniz. Tıbbi ayrıntı bu tabloya girmez.',
        table: {
          head: ['Alan', 'Örnek değer', 'Neden gerekir?'],
          rows: [
            ['Başvuru no', '2027-014', 'İsim yazmadan konuşabilmek için'],
            ['Kaynak', 'Google reklamı, Almanya', 'Bütçeyi doğru kanala ayırmak için'],
            ['Dil ve ülke', 'Almanca, Avusturya', 'Doğru koordinatöre vermek için'],
            ['Aşama', 'Hekim değerlendirmesinde', 'Bekleyen işi görmek için'],
            ['Sorumlu', 'Koordinatörün adı', 'Sahipsiz başvuru kalmaması için'],
            ['Sonraki adım ve tarih', '12 Ocak, teklif araması', 'Unutmamak için'],
            ['Kapanış nedeni', 'Tarih uymadı', 'Gelecek ay neyi düzelteceğinizi görmek için'],
          ],
        },
        outro: 'Aşama adlarını ve otomatik hatırlatmaları [CRM kurulum rehberinde](/blog/saglik-turizmi-crm-nasil-kurulur) ayrıntılı anlattık.',
      },
      {
        id: 'ceza',
        title: 'Kayıt eksikse ne ceza uygulanır?',
        table: {
          head: ['Sağlık tesisindeki eksik', 'İlk tespit', 'Üçüncü tespit'],
          rows: [
            ['Bakanlığa kayıtlı bilgi sistemi kullanılmıyor', 'Önceki ayın brüt hizmet gelirinin %2’si, en az 90.308 TL; 15 gün süre', 'Yetki belgesi iptali'],
            ['Portal verisi eksik veya yanlış', 'Aynı oran, alt sınır ve süre', 'Yetki belgesi iptali'],
            ['Sorumlu personel EKİP ve Portal’a kaydedilmemiş', 'Aynı oran, alt sınır ve süre', 'Yetki belgesi iptali'],
          ],
        },
        outro: 'İkinci tespitte ceza bir kat artar. Ayrıca kayıtların uygunsuz tutulduğu görülürse belge altı ay askıya alınır, bir yıl içinde tekrarlanırsa iptal edilir. Tutarlar 29 Aralık 2026 tarihli formdandır ve her yıl yeniden değerleme oranında artar.',
      },
      {
        id: 'secim',
        title: 'Hasta takip yazılımı seçerken ne sorulur?',
        bullets: [
          'HBYS satıcısına: Yazılımınız Bakanlığın kayıt tescil listesinde hangi adla ve sürümle yer alıyor?',
          'CRM satıcısına: Sunucu hangi ülkede, hasta mesajlarını kim görebiliyor?',
          'İkisine de: Kayıtlarımızı ayrılırken hangi biçimde geri alacağız?',
          'Kendinize: Aynı bilgiyi iki kez elle giren var mı? Varsa hangi alan aktarılabilir?',
        ],
        outro: 'Başvuru takibi tarafını kurmamızı isterseniz neleri yaptığımız [sağlık turizmi CRM yazılımı](/hizmetler/saglik-turizmi-crm-yazilimi) sayfasında. HBYS satmıyoruz ve Portal girişini klinik adına yapmıyoruz.',
      },
    ],
    faq: [
      ['CRM kullanmak zorunlu mu?', 'Hayır. Zorunlu olan Bakanlığa kayıtlı sağlık bilgi sistemi ve Portal kaydıdır. CRM, tedavi öncesindeki başvuruları kaçırmamak için kullanılır.'],
      ['HealthTürkiye Portalı’na nereden girilir?', 'Adres healthturkiye.gov.tr’dir. Giriş bilgisi üyelikle verilir; benzer adlı sitelere şifre yazmayın.'],
      ['Aracı kuruluş hasta kaydı tutar mı?', 'Portal’a üye olur, istenen veriyi ve görevli bütün personelini kaydeder. Hastanın tıbbi dosyası ise sağlık tesisinde kalır.'],
      ['Hasta bilgisi WhatsApp’ta tutulabilir mi?', 'WhatsApp yazışma kanalıdır, kayıt sistemi değildir. Gelen belgeyi yetkili sisteme aktarın ve telefonda kopya bırakmayın.'],
    ],
    sources: [REGULATION_SOURCE, AMENDMENT_SOURCE, FORMS_SOURCE, ['Sağlık Bakanlığı Kayıt ve Tescil Birimi: kayıtlı yazılımlar ve belge doğrulama', 'https://kayittescil.saglik.gov.tr/'], ['HealthTürkiye Portalı', 'https://www.healthturkiye.gov.tr/']],
    related: { title: 'Veri güvenliği', text: 'Sağlık bilgisinin hangi izinle işleneceğini ve yurt dışına aktarımı [KVKK ve GDPR rehberinde](/blog/saglik-turizminde-kvkk-gdpr) okuyun. Birim ve ekip kurulumu [uluslararası hasta departmanı](/blog/uluslararasi-hasta-departmani-nasil-kurulur) yazısında.' },
    cta: { title: 'Başvuru takibinizi birlikte düzenleyelim', text: 'Bugün başvuruların geldiği kanalları ve kullandığınız sistemi yazın. Kaybolan adımı birlikte bulalım.', button: 'Ön Görüşme Al' },
  },
};

const INSURANCE_GUIDE = {
  path: INSURANCE,
  nameEn: 'Complication insurance in Turkish health tourism (in Turkish)',
  tr: {
    ...tr,
    serviceName: 'Sağlık Turizmi Komplikasyon Sigortası',
    title: 'Sağlık Turizmi Komplikasyon Sigortası Zorunlu mu?',
    description: 'Komplikasyon sigortası nedir, hangi işlemde zorunlu, Danıştay ne karar verdi, yaptırmayan kliniğe ne ceza var? Poliçede sorulacak on soru.',
    h1: 'Sağlık turizminde komplikasyon sigortası zorunlu mu?',
    lede: 'İnternette hem “zorunlu” hem “durduruldu” yazan sayfalar var. İkisi de bir dönem doğruydu; son kararı tarihiyle yazdık.',
    answer: {
      title: 'Kısa cevap',
      text: 'Evet. Sağlık turizmi kapsamında ameliyathane ortamında yapılan cerrahi ve girişimsel işlemler için sigortayı sağlık tesisi yaptırmak zorunda. Danıştay bu kuralı Aralık 2025’te durdurmuştu; üst kurul 21 Mayıs 2026’da durdurmayı kaldırdı. Dava sürdüğü için işlemden önce son durumu kontrol edin.',
    },
    sections: [
      {
        id: 'karar',
        title: 'Danıştay komplikasyon sigortası için ne dedi?',
        table: {
          head: ['Tarih', 'Ne oldu?'],
          rows: [
            ['26 Nisan 2025', 'Yönetmelik sigortayı zorunlu tuttu, mevcut tesislere 31 Aralık 2025’e kadar süre verdi'],
            ['25 Aralık 2025', 'Danıştay Onuncu Dairesi zorunluluğun yürütmesini durdurdu'],
            ['21 Mayıs 2026', 'İdari Dava Daireleri Kurulu durdurmayı kaldırdı; zorunluluk yeniden uygulanır oldu'],
            ['29 Aralık 2026', 'Yenilenen denetim formu sigortayı ayrı bir soru olarak yazdı'],
          ],
        },
        outro: 'Aynı Kurul, tesisin her komplikasyondan sorumlu tutulmasına yol açan “komplikasyon ve” ibaresini durdurulmuş hâlde bıraktı. Yani sigorta zorunlu, ama yönetmelik kliniği her komplikasyondan kendiliğinden sorumlu saymıyor. Bunlar ara kararlardır; davanın son hükmü değildir.',
      },
      {
        id: 'nedir',
        title: 'Komplikasyon sigortası nedir, meslek sigortasından farkı ne?',
        table: {
          head: ['Sigorta', 'Hangi durum için?', 'Örnek'],
          rows: [
            ['Komplikasyon sigortası', 'Özen gösterilse de ortaya çıkabilen istenmeyen tıbbi sonuç', 'Ameliyat sonrası enfeksiyon'],
            ['Hekim mesleki sorumluluk sigortası', 'Hekimin tıbbi kötü uygulama iddiası', 'Yanlış uygulama nedeniyle tazminat talebi'],
            ['Seyahat sağlık sigortası', 'Yolculukta beklenmedik hastalık veya kaza', 'Tatilde ayak kırılması'],
          ],
        },
        outro: 'Biri diğerinin yerine geçmez. Hastanın kendi seyahat sigortası, planlı ameliyatın komplikasyonunu çoğu zaman ayrıca ele alır; poliçesini okumadan “sigortanız öder” demeyin.',
      },
      {
        id: 'kapsam',
        title: 'Hangi işlemde sigorta gerekir?',
        bullets: [
          'Hasta sağlık turizmi kapsamında gelmişse. Yurt dışında yaşayan Türk vatandaşı da bu kapsama girebilir.',
          'İşlem ameliyathane ortamında yapılıyorsa ve cerrahi ya da girişimselse.',
          'Yükümlü olan sağlık tesisidir; aracı kuruluş veya hasta değildir.',
        ],
        outro: 'Ameliyathane dışında yapılan muayene ve işlemler maddede geçmiyor. Diş, saç ekimi veya göz işleminizin hangi tarafta kaldığından emin değilseniz İl Sağlık Müdürlüğü’ne yazılı sorun ve cevabı dosyada saklayın.',
      },
      {
        id: 'ceza',
        title: 'Komplikasyon sigortası yaptırmayan kliniğe ne olur?',
        table: {
          head: ['Tespit', 'Yaptırım'],
          rows: [
            ['İlk', 'Önceki ayın brüt hizmet gelirinin %1’i, en az 180.617 TL; 30 gün süre'],
            ['İkinci', 'Ceza bir kat artar; 15 gün süre'],
            ['Üçüncü', 'Sağlık turizmi yetki belgesi iptal edilir'],
          ],
        },
        outro: 'Kaynak, 29 Aralık 2026’da yenilenen EK-4 formunun üçüncü sorusudur. Tutar her yıl yeniden değerleme oranında artar.',
      },
      {
        id: 'police',
        title: 'Poliçe almadan önce sorulacak on soru',
        intro: 'Ürünler birbirine benzemiyor. İncelediğimiz bir ürün sayfasında teminat altı ayla sınırlı, yalnız hasta ülkesine döndükten sonra başlıyor ve ortodontiyi dışarıda bırakıyordu.',
        steps: [
          ['Hangi işlemler yazılı?', 'Yaptığınız işlemlerin adını tek tek listede görün.'],
          ['Teminat hangi gün başlıyor?', 'Türkiye’deyken çıkan komplikasyon kapsamda mı?'],
          ['Ne zaman bitiyor?', 'Süre ameliyattan mı, dönüşten mi sayılıyor?'],
          ['Üst limit ne kadar?', 'Olay başına ve toplam tutarı ayrı sorun.'],
          ['Klinik ne öder?', 'Muafiyet tutarını veya bekleme gününü öğrenin.'],
          ['Tedavi nerede yapılır?', 'Hastanın kendi ülkesinde mi, yalnız sizin kliniğinizde mi?'],
          ['Yol ve otel dahil mi?', 'Refakatçi ayrıca yazıyor mu?'],
          ['Ne kapsam dışı?', 'Estetik sonuçtan memnuniyetsizlik ve önceki hastalıklar genellikle dışarıdadır.'],
          ['Hasar nasıl bildirilir?', 'Kaç gün içinde, hangi belgeyle, hangi dilde?'],
          ['Poliçe hasta başına mı, yıllık mı?', 'Yıllık olanda hastanın nasıl bildirileceğini sorun.'],
        ],
      },
      {
        id: 'hastaya-anlatim',
        title: 'Sigortayı hastaya ve reklama nasıl yazmalı?',
        table: {
          head: ['Yazmayın', 'Bunun yerine'],
          rows: [
            ['“Risksiz ameliyat, sigortalı”', '“Bu işlem için komplikasyon sigortası yapılır. Kapsamı ve süresi poliçede yazar.”'],
            ['“Her şeyi sigorta karşılar”', '“Kapsam dışındaki durumları size önceden yazılı veririz.”'],
            ['“Sonuç garantili”', 'Hiç yazmayın; sigorta sonuç garantisi değildir'],
          ],
        },
        outro: 'Bu cümleler tedavi sayfanızdaki güven bölümünde işe yarar. Yurt dışı reklamının diğer şartları [sağlık turizmi reklam mevzuatı](/blog/saglik-turizmi-reklam-mevzuati-2026) rehberinde.',
      },
      {
        id: 'destek',
        title: 'Sigorta primi devlet desteğine girer mi?',
        intro: 'Ticaret Bakanlığı’nın 2026 listesinde komplikasyon sigortası primi için yıllık 8.000.000 TL üst limit yazıyor. Ancak aynı düzenleme, yurt içinde yasal zorunluluk nedeniyle yaptırılan sigortayı desteklemiyor.',
        outro: 'Zorunluluk yeniden uygulandığı için primin destekleneceğini varsaymayın. Hizmet İhracatçıları Birliği’ne yazılı sorun. Diğer kalemler [sağlık turizmi teşvikleri](/saglik-turizmi-tesvikleri) sayfasında.',
      },
    ],
    faq: [
      ['Komplikasyon sigortasını kim yaptırır?', 'Yönetmeliğe göre sağlık tesisi. Acenta poliçeyi bulmaya yardım edebilir, ama denetimde soru tesise sorulur.'],
      ['Komplikasyon sigortası fiyatı ne kadar?', 'Tek bir tarife yok. İşlem, limit, süre ve hasta sayısı fiyatı değiştirir. En az iki teklifi yukarıdaki sorularla karşılaştırın.'],
      ['Ameliyattan sonra sigorta yapılır mı?', 'Buna güvenmeyin. Poliçenin işlemden önce düzenlendiğini ve başlangıç tarihini kontrol edin.'],
      ['Sigorta varsa klinik sorumluluktan kurtulur mu?', 'Hayır. Tıbbi kötü uygulama ve bilgilendirme sorumluluğu ayrıca devam eder.'],
    ],
    sources: [
      REGULATION_SOURCE,
      ['Danıştay İdari Dava Daireleri Kurulu, 21 Mayıs 2026, YD İtiraz No 2026/286 (Özel Hastaneler Platformu yayını)', COURT],
      FORMS_SOURCE,
      ['Magdeburger Sigorta: örnek ürün sayfası (tavsiye değildir)', 'https://www.magdeburger.com.tr/saglik-turizmi-komplikasyon-sigortasi'],
    ],
    related: { title: 'Diğer yükümlülükler', text: 'Kliniğin bütün yükümlülükleri [sağlık turizmi yönetmeliği](/uluslararasi-saglik-turizmi-yonetmeligi) rehberinde. Sigorta satmıyoruz ve bu yazı hukuki görüş değildir.' },
    cta: { title: 'Tedavi sayfanızdaki güven bölümünü yazalım', text: 'Sigorta, kontrol ve dönüş sonrası desteği hastanın anlayacağı dille anlatalım.', button: 'Ön Görüşme Al' },
  },
};

export const OPERATIONS_GUIDES = [TAX_GUIDE, CONTRACT_GUIDE, RECORDS_GUIDE, INSURANCE_GUIDE];
