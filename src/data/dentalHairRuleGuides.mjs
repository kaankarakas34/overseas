// Diş ve saç ekimi için iki kural rehberi (CNT-16, CNT-17); healthTourismGuides.mjs listesi üzerinden yayınlanır.
// Yalnız Türkçedir: konu Türkiye'deki kliniğin mevzuatıdır. İngilizce adreste de Türkçe metin ve Türkçe canonical çıkar.
// Konu ayrımı: hekimin genel yasağı /blog/doktor-reklam-yasagi-2026, tutarlar /doktor-reklam-cezasi, ajans hizmeti branş sayfalarındadır.
// Dayanaklar 31.12.2026'da okundu: 1219 sayılı Kanun (madde 40 ve 44), 3224 sayılı Kanun, RG 33075 (madde 5, 7, 8, 12),
// RG 31975 (madde 24 ve 25) ile RG 32480 değişikliği, RG 32182 ile RG 32358 ve RG 33015 değişiklikleri (Ek-3 dahil).

const G = 'https://www.resmigazete.gov.tr/eskiler';
const PROMOTION = `${G}/2025/11/20251112-2.htm`;
const PROMOTION_SOURCE = ['Resmî Gazete 33075, 12 Kasım 2025: Sağlık Hizmetlerinde Tanıtım ve Bilgilendirme Yönetmeliği', PROMOTION];

const tr = { guide: true, lang: 'tr', serviceCategory: 'Rehber', updated: '2026-12-31', faqTitle: 'Sık sorulan sorular', sourcesTitle: 'Kaynaklar' };

const DENTAL = {
  path: '/dis-hekimi-reklam-yasagi',
  nameEn: 'Dentist advertising ban in Turkey (in Turkish)',
  tr: {
    ...tr,
    serviceName: 'Diş Hekimi Reklam Yasağı',
    title: 'Diş Hekimi Reklam Yasağı: Sosyal Medya, Tabela, Ceza',
    description: 'Diş hekimi reklam verebilir mi, diş kliniği sosyal medyada ne paylaşabilir, tabelada ne yazar, ceza kime kesilir? Kanun ve yönetmelik maddeleriyle.',
    h1: 'Diş hekimi reklam yasağı: klinik neyi paylaşabilir?',
    lede: 'Diş hekimliğinde yasağın iki ayrı kaynağı var: 1928 tarihli kanun ve 2025 tarihli tanıtım yönetmeliği. İkisini diş kliniğinin günlük işine göre ayırdık.',
    answer: {
      title: 'Diş hekimi reklam verebilir mi?',
      text: 'Hayır. Diş hekimi ve diş kliniği Türkiye’deki hastaya reklam yapamaz. Klinik adını, adresini, çalışma saatlerini, sunduğu tedavileri ve ağız sağlığı bilgisini ücretsiz olarak paylaşabilir. Fiyat, indirim, çekiliş, hasta teşekkürü ve öne çıkarılmış gönderi yasaktır.',
    },
    sections: [
      {
        id: 'kaynak',
        title: 'Diş hekimi reklam yasağı hangi kuralda yazıyor?',
        table: {
          head: ['Kural', 'Diş hekimi için ne diyor?'],
          rows: [
            ['1219 sayılı Kanun, madde 40', 'Diş hekimi hasta kabul ettiği yeri ve muayene saatlerini ilan edebilir; başka yolla reklam yapamaz'],
            ['Tanıtım yönetmeliği, madde 5', 'Açık veya örtülü reklam yapmak ve yaptırmak yasaktır; tanıtım ve bilgilendirme şartlara bağlıdır'],
            ['Ağız ve diş sağlığı kuruluşları yönetmeliği, madde 24', 'Mart 2024’ten beri ayrı kural koymaz; tanıtım yönetmeliğine gönderir'],
            ['3224 sayılı Kanun', 'Diş hekimleri odasına reklamı ve örneğe uymayan tabelayı önleme görevi verir'],
          ],
        },
        outro: 'İnternette hâlâ madde 24’ün 2022’deki eski metni dolaşıyor. Güncel ölçü 12 Kasım 2025 tarihli tanıtım yönetmeliğidir.',
      },
      {
        id: 'sosyal-medya',
        title: 'Diş kliniği sosyal medyada ne paylaşabilir?',
        table: {
          head: ['Paylaşım', 'Olur mu?', 'Neden'],
          rows: [
            ['“Diş ipi nasıl kullanılır?” videosu', 'Evet', 'Koruyucu sağlık bilgisidir; diş hekimi anlatmalıdır'],
            ['“Kliniğimizde kanal tedavisi yapılır”', 'Evet', 'Sunulan hizmet bilgisidir'],
            ['“İmplantta yılbaşı indirimi”', 'Hayır', 'Ücret, indirim ve kampanya yazılamaz'],
            ['“Takip et, diş beyazlatma kazan”', 'Hayır', 'Çekiliş ve hediye yasaktır'],
            ['“Dişlerime kavuştum, teşekkürler” videosu', 'Hayır', 'Hasta memnuniyeti reklam olarak kullanılamaz'],
            ['Gülüş tasarımı öncesi ve sonrası', 'Şartlı', 'Onam formu, aynı çekim koşulu, iki tarih ve uyarı cümlesi gerekir'],
            ['Kullanılan implant markasını övmek', 'Hayır', 'Ürün ve marka tanıtımı yapılamaz'],
            ['Gönderiye para verip öne çıkarmak', 'Hayır', 'Sponsorlu paylaşım yasaktır'],
          ],
        },
        outro: 'Öncesi ve sonrası görselinde yorum ve beğeni de kapalı olmalıdır; tam liste [fotoğraf kuralları](/blog/doktor-oncesi-sonrasi-fotograf) yazısında. Hesabı ajans yönetse de kurala aykırı içeriği paylaşan ile yaptıran aynı derecede sorumludur.',
      },
      {
        id: 'istisna',
        title: 'Diş kliniği hangi durumda ücretli tanıtım yapabilir?',
        items: [
          ['Yeni açılan klinik', 'Sağlık tesisi, açılışını izleyen ilk bir ay sponsorlu tanıtım yapabilir. Fiyat ve kampanya yasağı bu ayda da sürer.'],
          ['Yurt dışındaki hasta', 'Sağlık turizmi yetki belgesi olan klinik; ayrı bir site veya hesapta, Türkçe dışındaki bir dilde, hedef kitlesi yalnız yurt dışı olan sponsorlu tanıtım yapabilir.'],
        ],
        outro: 'Yurt dışı için ayrıntı [sağlık turizmi reklam mevzuatı](/blog/saglik-turizmi-reklam-mevzuati-2026) rehberinde.',
      },
      {
        id: 'tabela',
        title: 'Diş kliniği tabelasında ne yazar, ölçüsü ne olur?',
        bullets: [
          'Tabelada faaliyet izin belgesindeki ad ve unvan ya da tescilli isim yazar. Aynı kural basılı evrak ve web sitesi için de geçerlidir.',
          'Çalışma belgesinde olmayan uzmanlık dalı yazılamaz. Sertifika veya yüksek lisans, uzmanlık unvanı vermez.',
          'Kamu hastanesini veya kurumunu çağrıştıran isim kullanılamaz.',
          'Ölçü ve adet Türk Diş Hekimleri Birliği’nin belirlediği standarda göredir.',
        ],
        outro: 'Birliğin güncel ölçü belgesine açık bir kaynaktan ulaşamadık, bu yüzden santimetre yazmıyoruz. Tabelayı yaptırmadan önce ilinizdeki diş hekimleri odasından ölçüyü, belediyeden de ilan iznini sorun.',
      },
      {
        id: 'ceza',
        title: 'Diş hekimi reklam cezası kime uygulanır?',
        table: {
          head: ['Kim?', 'Ne uygulanır?'],
          rows: [
            ['Sağlık tesisi', 'Tanıtım yönetmeliğinin yaptırım formu: ilk tespitte önceki ayın gelirine oranlı ceza, tekrarında artış ve faaliyet durdurma'],
            ['Kendi adına çalışmayan diş hekimi', '1219 sayılı Kanun’un 44. maddesindeki idari para cezası; ayrıca meslek kuruluşuna bildirim'],
            ['Yetkisiz veya ruhsatsız kişi', 'Reklam Kurulu’na bildirim ve savcılığa suç duyurusu'],
          ],
        },
        outro: 'Oranlar, alt sınır ve örnek hesap [doktor reklam cezası](/doktor-reklam-cezasi) sayfasında. Muayenehanenizin hangi satıra girdiğini avukatınızla netleştirin.',
      },
      {
        id: 'kontrol',
        title: 'Klinik hesabı bugün nasıl kontrol edilir?',
        steps: [
          ['Ücretli gönderileri durdurun', 'Yurt içini hedefleyen öne çıkarmaları kapatın, reklam hesabının kaydını saklayın.'],
          ['Fiyat ve kampanyayı arayın', 'Sabit hikâyeler ve eski gönderiler dahil. En sık orada unutulur.'],
          ['Unvanları karşılaştırın', 'Biyografideki uzmanlık diplomayla aynı mı? “İmplant uzmanı” gibi diplomada yazmayan unvanı silin.'],
          ['Hasta görsellerini ayırın', 'Onam formu bulunmayan her görseli kaldırın.'],
          ['Siteye tarih ve iletişim koyun', 'Son güncelleme tarihi ve site editörünün iletişim bilgisi görünmelidir.'],
        ],
      },
    ],
    faq: [
      ['Diş hekimi Google’da çıkabilir mi?', 'Evet. Ücretsiz işletme kaydı ve arama sonucunda çıkmak serbesttir. Sayfadaki bilgi yine kurala uymalıdır. Nasıl yapılacağını [diş kliniği SEO](/blog/dis-klinigi-seo-ve-geo-stratejisi) rehberinde anlattık.'],
      ['Diş hekimi broşür dağıtabilir mi?', 'Yönetmelik mecra ayırmaz. Broşürde fiyat, indirim, üstünlük veya hastayı kliniğe çağıran ifade varsa reklam sayılabilir. Bastırmadan önce odanıza danışın.'],
      ['Hastaya toplu mesaj atılır mı?', 'Kişinin bilgisi ve rızası olmadan arama yapılamaz, mesaj veya e-posta ile tanıtım gönderilemez.'],
      ['Reklam yasakken ajans ne yapar?', 'Site, hekim sayfası, bilgilendirici içerik ve yurt dışı tanıtımını kurala göre hazırlar. Kapsam [diş kliniği reklam ajansı](/dis-klinigi-reklam-ajansi) sayfasında.'],
    ],
    sources: [
      PROMOTION_SOURCE,
      ['1219 sayılı Kanun, madde 40 ve 44', 'https://www.mevzuat.gov.tr/mevzuatmetin/1.3.1219.pdf'],
      ['3224 sayılı Türk Diş Hekimleri Birliği Kanunu', 'https://www.mevzuat.gov.tr/mevzuatmetin/1.5.3224.pdf'],
      ['Resmî Gazete 31975, 6 Ekim 2022: ağız ve diş sağlığı kuruluşları yönetmeliği', `${G}/2022/10/20221006-1.htm`],
      ['Aynı yönetmeliğin değişiklikler işlenmiş metni (Lexpera)', 'https://www.lexpera.com.tr/mevzuat/yonetmelikler/agiz-ve-dis-sagligi-hizmeti-sunulan-ozel-saglik-kuruluslari-hakkinda-yonetmelik-1'],
    ],
    related: { title: 'İlgili sayfalar', text: 'Bu yazı hukuki görüş değildir; karar vermeden önce avukatınıza veya diş hekimleri odasına danışın. Hekimlerin tamamı için [doktor reklam yasağı](/blog/doktor-reklam-yasagi-2026) sayfasına bakın.' },
    cta: { title: 'Klinik hesabınıza birlikte bakalım', text: 'Site ve hesap adresinizi yazın. Kurala aykırı görünebilecek yerleri listeleyelim.', button: 'Ön Görüşme Al' },
  },
};

const HAIR = {
  path: '/sac-ekimi-yonetmeligi',
  nameEn: 'Hair transplant regulation in Turkey (in Turkish)',
  tr: {
    ...tr,
    serviceName: 'Saç Ekimi Yönetmeliği ve Reklam Yasağı',
    title: 'Saç Ekimi Yönetmeliği 2026: Kim Yapabilir, Reklam Yasağı',
    description: 'Saç ekimini kim yapabilir, birim nerede açılır, sertifika süresi ne zaman bitiyor, saç ekimi reklamı yasak mı? Son değişiklikler ve ceza tablosu.',
    h1: 'Saç ekimi yönetmeliği: kim yapabilir, ne tanıtılabilir?',
    lede: 'Saç ekiminde iki kural birlikte okunur: birimi ve ekibi düzenleyen yönetmelik ile tanıtımı düzenleyen yönetmelik. Klinik sahibi için ikisini tek sayfada topladık.',
    answer: {
      title: 'Saç ekimini kim yapabilir?',
      text: 'Kanalları yalnız yetkili hekim açar. Köklerin alınması ve yerleştirilmesini hekim veya onun gözetiminde çalışan sertifikalı sağlık personeli yapabilir. Birim yalnız hastane, tıp merkezi veya poliklinik içinde, izin belgesiyle açılır. Yardımcı personel için sertifikasız çalışma süresi 31 Aralık 2026’da biter.',
    },
    sections: [
      {
        id: 'sure',
        title: 'Saç ekimi sertifikasında süre ne zaman bitiyor?',
        intro: 'Yönetmelik, yardımcı sağlık personelinin sertifikasız fakat hekim gözetiminde çalışmasına geçici olarak izin veriyordu. Bu tarih önce 6 Mayıs 2026’ydı; 12 Eylül 2025 değişikliği 31 Aralık 2026 yaptı.',
        bullets: [
          'Bu tarihten sonra çalışmaya devam etmek için saç ekimi yardımcı uygulayıcı sertifikası gerekir.',
          'Sayfayı yazdığımız 31 Aralık 2026’da Resmî Gazete’de yeni bir uzatma görmedik.',
          'Eğitimi yalnız Sağlık Bakanlığı’nın yetkilendirdiği merkezler verir.',
        ],
        outro: 'Ekip listenizi ve sertifika tescillerini bugün karşılaştırın. Eksik varsa il sağlık müdürlüğüne yazılı sorun.',
      },
      {
        id: 'kim',
        title: 'Saç ekiminin hangi aşamasını kim yapar?',
        table: {
          head: ['Aşama', 'Kim yapabilir?'],
          rows: [
            ['Kanal açma', 'Yalnız yetkili hekim'],
            ['Köklerin alınması', 'Yetkili hekim veya sertifikalı yardımcı uygulayıcı (Eylül 2025’ten beri)'],
            ['Köklerin yerleştirilmesi', 'Yetkili hekim veya sertifikalı yardımcı uygulayıcı'],
            ['Sedasyon veya genel anestezi', 'Anestezi ve reanimasyon uzmanı bulunmalıdır'],
          ],
        },
        outro: 'Yetkili hekim; saç ekimi uygulayıcı sertifikası olan hekim, plastik cerrahi uzmanı, deri hastalıkları uzmanı veya tescilli medikal estetik sertifikası olan hekimdir. Yardımcı uygulayıcı hemşire, sağlık memuru, acil tıp veya anestezi teknisyeni gibi bir sağlık çalışanıdır. Yönetmelikte “saç ekim uzmanı” diye bir unvan yoktur.',
      },
      {
        id: 'birim',
        title: 'Saç ekim merkezi açmak için ne gerekir?',
        table: {
          head: ['Konu', 'Yönetmeliğin istediği'],
          rows: [
            ['Yer', 'Hastane, tıp merkezi veya poliklinik; yeni birim için muayenehane ve güzellik merkezi listede yoktur'],
            ['İzin', 'İl sağlık müdürlüğüne başvuru, yerinde inceleme, faaliyet izin belgesi'],
            ['Uygulama odası', 'En az 16 metrekare; odada aynı anda tek hasta'],
            ['Ekip', 'Bir hekim en fazla beş odadan sorumlu; her odada en az iki sertifikalı yardımcı'],
            ['Diğer alanlar', 'Oda dışında fotoğraf çekme alanı; bekleme alanı ortak kullanılabilir'],
            ['Kayıt', 'İmzalı rıza formu, işlem öncesi ve ilk 72 saat fotoğrafları, ekilen kök sayısı, ekibin adları'],
          ],
        },
        outro: '6 Mayıs 2023’ten önce izni olan kuruluşlar mevcut hâlleriyle çalışmaya devam edebilir. Bakanlık, birimi olan kuruluşları açık bir listede yayımlar; hasta kliniğinizi oradan kontrol edebilir.',
      },
      {
        id: 'reklam',
        title: 'Saç ekimi reklamı yasak mı?',
        intro: 'Türkiye’deki hastaya dönük reklam yasaktır. Yetki belgesi olan tesis yurt dışındaki hastaya şartlı tanıtım yapabilir.',
        table: {
          head: ['İçerik', 'Türkiye’deki hastaya', 'Yetki belgesiyle yurt dışına'],
          rows: [
            ['Ücretli gönderi veya arama reklamı', 'Yasak; açılıştan sonraki ilk ay istisnadır', 'Olur: ayrı hesap veya site, Türkçe dışı dil, yalnız yurt dışı hedef'],
            ['Öncesi ve sonrası fotoğrafı', 'Onam formu, aynı çekim koşulu, tarihler ve uyarı cümlesiyle; ücretli yayınlanamaz', 'Belgeli açık rızayla; ücretli de yayınlanabilir'],
            ['Hasta yorumu ve hikâyesi', 'Reklam olarak kullanılamaz', 'Belgeli açık rızayla olur'],
            ['“Garantili sonuç”, “en iyi merkez”', 'Yazmayın', 'Yazmayın'],
          ],
        },
        outro: 'Yurt dışı hesabında yetki belgesi ve HealthTürkiye logosu görünmelidir. Bütün şartlar [sağlık turizmi reklam mevzuatı](/blog/saglik-turizmi-reklam-mevzuati-2026) rehberinde.',
      },
      {
        id: 'ceza',
        title: 'Yönetmeliğe uymayan saç ekim merkezine ne ceza verilir?',
        table: {
          head: ['Aykırılık', 'İlk tespit', 'Üçüncü tespit'],
          rows: [
            ['İzin belgesi yok', 'Hizmet durdurulur; gelirin %1’i, en az 250.000 TL; suç duyurusu', 'Tesisin poliklinik faaliyeti 5 gün durur; suç duyurusu'],
            ['Hekimin sertifikası yok', 'Gelirin %1’i, en az 100.000 TL; eksik giderilene kadar durdurma', 'İzin belgesi iptal; 3 yıl yeni birim yok'],
            ['Kanalı hekim dışında biri açıyor', 'Gelirin %1’i, en az 100.000 TL; eksik giderilene kadar durdurma', 'İzin belgesi iptal; 3 yıl yeni birim yok'],
            ['Yardımcı, hekim gözetimi olmadan çalışıyor', 'Gelirin %2’si, en az 100.000 TL', 'İzin belgesi iptal; 3 yıl yeni birim yok'],
            ['Rıza formu veya hasta kaydı eksik', 'Gelirin %2’si, en az 50.000 TL; 15 gün süre', 'Birim, eksik giderilene kadar durur'],
          ],
        },
        outro: 'Gelir, bir önceki ayın brüt hizmet geliridir. İkinci tespitte para cezası bir kat artar. Tutarlar Eylül 2025 tarihli formdandır ve her yıl yeniden değerleme oranında yükselir. Reklam ihlalinin cezası ayrı forma bağlıdır: [doktor reklam cezası](/doktor-reklam-cezasi).',
      },
      {
        id: 'site',
        title: 'Klinik sitesinde bu bilgiler nasıl yazılır?',
        steps: [
          ['Tesisin adını yazın', 'Ekimin hangi hastane, tıp merkezi veya poliklinikte yapıldığı açıkça görünsün.'],
          ['Hekimi tanıtın', 'Adı, uzmanlığı ve yetkisinin dayanağı. Kanalı kimin açtığını saklamayın.'],
          ['Ekibi doğru adlandırın', 'Yardımcı uygulayıcıyı “uzman” diye sunmayın.'],
          ['Yetki belgesini gösterin', 'Yurt dışı hastasına dönük sitede sağlık turizmi yetki belgesi yayınlanır.'],
        ],
        outro: 'Bu bilgiler hastanın sorduğu ilk soruların da cevabıdır. Sayfa düzeni için [saç ekimi SEO](/blog/sac-ekimi-seo-ve-geo-stratejisi) rehberine bakın.',
      },
    ],
    faq: [
      ['Hemşire saç ekimi yapabilir mi?', 'Saç ekimi yardımcı uygulayıcı sertifikasıyla ve yetkili hekimin gözetiminde kök alabilir, kök yerleştirebilir. Kanal açamaz.'],
      ['Güzellik merkezinde saç ekimi yapılır mı?', 'Yönetmelikteki sağlık kuruluşu tanımı hastane, tıp merkezi ve polikliniği sayar. Güzellik merkezi bu tanımda yoktur.'],
      ['Saç ekimi için sertifikayı kim verir?', 'Sağlık Bakanlığı veya Bakanlığın yetkilendirdiği kurumlar. Çalışmak için sertifikanın Bakanlıkça tescil edilmiş olması gerekir.'],
      ['Yönetmelik en son ne zaman değişti?', 'Bulabildiğimiz son değişiklik 12 Eylül 2025 tarihlidir. Kök alma yetkisi, bekleme alanı, sertifika süresi ve ceza formu o gün değişti.'],
    ],
    sources: [
      ['Resmî Gazete 32182, 6 Mayıs 2023: Saç Ekimi Birimleri Hakkında Yönetmelik', `${G}/2023/05/20230506-11.htm`],
      ['Resmî Gazete 32358, 3 Kasım 2023: değişiklik', `${G}/2023/11/20231103-3.htm`],
      ['Resmî Gazete 33015, 12 Eylül 2025: değişiklik', `${G}/2025/09/20250912-2.htm`],
      ['Eylül 2025 değişikliğinin eki: denetim ve yaptırım formu (PDF)', `${G}/2025/09/20250912-2-1.pdf`],
      PROMOTION_SOURCE,
    ],
    related: { title: 'İlgili sayfalar', text: 'Bu yazı hukuki görüş değildir; karar vermeden önce avukatınıza veya il sağlık müdürlüğüne danışın. Yurt dışı tanıtımını birlikte yürütmek isterseniz [saç ekimi reklam ajansı](/sac-ekimi-reklam-ajansi) sayfasına bakın.' },
    cta: { title: 'Sitenizi bu kurallarla karşılaştıralım', text: 'Site ve hesap adresinizi yazın. Hekim, tesis ve tanıtım bilgilerindeki eksikleri çıkaralım.', button: 'Ön Görüşme Al' },
  },
};

export const DENTAL_HAIR_RULE_GUIDES = [DENTAL, HAIR];
