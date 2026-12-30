// Türkiye ve Antalya genel rehberlerinin (CNT-11, YEREL-02) iki dildeki tek kaynağı; healthTourismGuides.mjs listesi üzerinden yayınlanır.
// Konu ayrımı: şehirlerin tesis sayıları /blog/turkiyede-saglik-turizmi-merkezleri, yıllık rakamlar /saglik-turizmi/gelen-turist-sayisi,
// resmî acenta listesi /blog/turkiyede-saglik-turizmi-yapan-acentalar, klinik mi acenta mı kararı /antalya-saglik-turizmi/acenta-klinik,
// ajans hizmeti /antalya-saglik-turizmi-reklam-ajansi sayfasındadır.
// Antalya tesis sayıları ve havalimanı verisi placePagesCities.mjs ile aynıdır (Bakanlık listesi 27.12.2026 sayımı, DHMİ Ocak–Kasım 2026).

const HEALTH_RULE = 'https://www.resmigazete.gov.tr/eskiler/2025/04/20250426-2.htm';
const HEALTH_ANNEX = 'https://www.resmigazete.gov.tr/eskiler/2025/04/20250426-2-1.pdf';
const AD_RULE = 'https://www.resmigazete.gov.tr/eskiler/2025/11/20251112-2.htm';
const LIST = 'https://shgmturizmdb.saglik.gov.tr/TR-76664/yetkili-saglik-tesisleri.html';
const AGENTS = 'https://healthturkiye.gov.tr/tr/agency';
const USHAS = 'https://www.ushas.gov.tr/saglik-turizmi-verileri/';
const NEWS = 'https://www.ajansbizim.com.tr/saglik-turizminde-durum-0802261250.html';
const DHMI = 'https://www.dhmi.gov.tr/Sayfalar/Istatistikler.aspx';
const ONS = 'https://www.ons.gov.uk/peoplepopulationandcommunity/leisureandtourism/adhocs/3714numberofvisitsabroadbygreatbritainresidentsformedicaltreatmentbycountry2025';

const TR = { guide: true, hasEnglish: true, lang: 'tr', serviceCategory: 'Rehber', updated: '2026-12-27', faqTitle: 'Sık sorulan sorular', sourcesTitle: 'Kaynaklar' };
const EN = { guide: true, hasEnglish: true, lang: 'en', serviceCategory: 'Guide', updated: '2026-12-27', faqTitle: 'Frequently asked questions', sourcesTitle: 'Sources' };

const TURKEY = {
  path: '/blog/turkiyede-saglik-turizmi',
  tr: {
    ...TR,
    serviceName: 'Türkiye’de sağlık turizmi',
    title: 'Türkiye’de Sağlık Turizmi: Kurumlar, Alanlar, Rakamlar',
    description: 'Türkiye’de sağlık turizmi nasıl işliyor? Sağlık Bakanlığı, USHAŞ, klinik ve acentanın görevi, tedavi alanları, 2025 rakamları ve şehirlerin farkı.',
    h1: 'Türkiye’de sağlık turizmi nasıl işliyor?',
    lede: 'Sektörde kim ne iş yapar, hangi belge kime aittir, rakamlar ne söyler? Yeni başlayan bir klinik için kısa bir harita.',
    answer: {
      title: 'Kısa cevap',
      text: 'Türkiye’de sağlık turizmi, yurt dışından tedavi için planlı gelen kişilere yetki belgeli sağlık tesislerinin verdiği hizmettir. Tesisin belgesini Sağlık Bakanlığı, aracı kuruluşun belgesini USHAŞ verir. USHAŞ verilerine göre 2025’te 1.398.580 kişi geldi ve yaklaşık 3,02 milyar dolar gelir elde edildi.',
    },
    sections: [
      {
        id: 'kurumlar',
        title: 'Türkiye sağlık turizmi pazarında kim ne yapar?',
        table: {
          head: ['Taraf', 'Görevi', 'Belgesi'],
          rows: [
            ['Sağlık Bakanlığı', 'Kuralları koyar, tesisi yetkilendirir ve denetler', '—'],
            ['USHAŞ', 'Aracı kuruluşları yetkilendirir, sektör verisini yayımlar', '—'],
            ['HealthTürkiye', 'Yetkili tesis ve aracıların yer aldığı resmî portal', '—'],
            ['Hastane, klinik, muayenehane', 'Muayene ve tedaviyi yapar', '[Sağlık turizmi yetki belgesi](/saglik-turizmi-yetki-belgesi)'],
            ['Aracı kuruluş', 'Tedavi organizasyonu, konaklama ve ulaşımı yürütür', 'USHAŞ yetki belgesi'],
            ['Seyahat acentası', 'Uçak, otel ve transfer satar', 'TÜRSAB belgesi; sağlık turizmi yetkisi yerine geçmez'],
            ['Reklam ajansı', 'Site, reklam ve ölçümü yönetir; hasta yönlendirmez', 'Sağlık turizmi yetkisi aranmaz'],
          ],
        },
        outro: 'Overseas son satırdadır. [İstanbul’da çalışan bir sağlık turizmi reklam ajansıyız](/istanbul-saglik-turizmi-reklam-ajansi); tedavi veya seyahat satmayız.',
      },
      {
        id: 'turistin-sagligi',
        title: 'Sağlık turizmi ile turistin sağlığı neden ayrılır?',
        intro: 'Kişi Türkiye’ye tedavi olmak için geliyorsa sağlık turizmidir. Tatildeyken hastalanıp hekime gidiyorsa turistin sağlığıdır. İkisi aynı yönetmelikte düzenlenir, ama birinde plan aylar önce başlar, ötekinde acil ihtiyaç vardır.',
        outro: 'Kimin hangi gruba girdiğini [sağlık turizmi nedir](/saglik-turizmi/nedir) rehberinde örneklerle anlattık.',
      },
      {
        id: 'alanlar',
        title: 'Hangi tedaviler için geliniyor?',
        intro: 'Branşlara göre kişi sayısını gösteren güncel bir resmî tablo bulamadık. Bu yüzden sıralama yapmıyoruz. Bizim çalıştığımız altı alanda hastanın sorusu şöyle değişir:',
        table: {
          head: ['Alan', 'Hastanın ilk sorusu', 'Planı belirleyen'],
          rows: [
            ['[Diş tedavisi](/dis-klinigi-reklam-ajansi)', 'Kaç kez gelmem gerekir?', 'İki ziyaret arasındaki iyileşme'],
            ['[Saç ekimi](/sac-ekimi-reklam-ajansi)', 'İşlemi kim yapıyor?', 'Uygunluk ve ilk yıkama'],
            ['[Estetik cerrahi](/plastik-cerrahi-reklam-ajansi)', 'Ne zaman uçabilirim?', 'Kontrol günleri'],
            ['[Yüz cerrahisi](/yuz-cerrahisi-reklam-ajansi)', 'İyileşme nasıl görünür?', 'Şişlik ve takip'],
            ['[Göz tedavisi](/goz-klinigi-reklam-ajansi)', 'Bana uygun mu?', 'Ön muayene sonucu'],
            ['[Tüp bebek](/tup-bebek-reklam-ajansi)', 'Hangi kurallar geçerli?', 'Tedavi takvimi ve mevzuat'],
          ],
        },
        outro: 'Termal turizm ile yaşlı ve engelli bakımı da sağlık turizminin parçasıdır. Farkları [sağlık turizmi çeşitleri](/saglik-turizmi/cesitleri) yazısında.',
      },
      {
        id: 'yerler',
        title: 'Türkiye’de sağlık turizmi yapılan yerler nasıl farklılaşır?',
        items: [
          ['İstanbul', 'Yetkili tesis sayısı en yüksek şehir. Rekabet de öyle; genel anlatım yerine tek tedaviyle öne çıkılır.'],
          ['Antalya', 'Diş poliklinikleri ağırlıktadır, tatil sezonu takvimi etkiler. [Antalya rehberi](/antalya-saglik-turizmi)'],
          ['İzmir', 'Göz merkezleri ve küçük kliniklerin de bulunduğu bir şehir. Farkı ulaşım ve takip düzeni belirler. [İzmir’de sağlık turizmi pazarlaması](/izmir-saglik-turizmi/pazarlama)'],
          ['Ankara', 'Büyük hastaneler öne çıkar; aktarmalı gelen hasta için ek plan gerekir. [Ankara sağlık turizmi](/ankara-saglik-turizmi)'],
          ['Bursa ve Konya', 'İki şehrin de ayrı rehberi var: [Bursa sağlık turizmi](/bursa-saglik-turizmi) ve [Konya sağlık turizmi derneği](/konya-saglik-turizmi-dernegi).'],
        ],
        outro: 'Şehirlerin tesis sayılarını ve nasıl saydığımızı [sağlık turizmi merkezleri](/blog/turkiyede-saglik-turizmi-merkezleri) rehberinde bulabilirsiniz.',
      },
      {
        id: 'rakamlar',
        title: 'Rakamlar ne söylüyor?',
        bullets: [
          '2025’te gelen kişi sayısı 2024’e göre yaklaşık %7 azaldı, gelir ise neredeyse aynı kaldı.',
          'Britanya istatistik kurumu ONS, 2025’te tedavi için Türkiye’ye yaklaşık 203.000 seyahat saydı. Bu, Britanya’dan yapılan tedavi seyahatlerinin %43,8’idir.',
          'Resmî rakamlar şehir ve branş payını göstermez. “Pazarın yarısı bizde” gibi iddiaların kaynağını sorun.',
        ],
        outro: 'On bir yılın tablosu [gelen sağlık turisti sayısı](/saglik-turizmi/gelen-turist-sayisi) sayfasında.',
      },
      {
        id: 'dijital',
        title: 'Yurt dışındaki hasta kliniği nasıl bulur?',
        steps: [
          ['Kendi dilinde arar', 'Google’a, yapay zekâ aracına veya sosyal medyaya sorar. Çevrilmiş bir ana sayfa bu soruya yetmez.'],
          ['Karşılaştırır', 'Hekimi, yetkiyi, kalış süresini ve bedelin neyi kapsadığını yan yana koyar.'],
          ['Yazar', 'WhatsApp veya form doldurur. Kendi dilinde ve saatinde cevap bekler.'],
          ['Karar verir', 'Yazılı planı ve dönüşten sonra kimi arayacağını görmek ister.'],
        ],
        outro: 'Bu dört adımı kuran çalışmayı [sağlık turizmi dijital pazarlama](/saglik-turizmi-dijital-pazarlama) sayfasında anlattık. Yurt dışına reklam vermeden önce [reklam mevzuatını](/blog/saglik-turizmi-reklam-mevzuati-2026) okuyun.',
      },
    ],
    faq: [
      ['Yabancı hastalar neden Türkiye’yi tercih ediyor?', 'Fiyat farkı, bekleme süresi, hekim deneyimi ve ulaşım en çok konuşulan nedenlerdir. Ne kadar tasarruf edileceği tedaviye ve ülkeye göre değişir; genel bir yüzde vermiyoruz.'],
      ['Her klinik yabancı hasta kabul edebilir mi?', 'Sağlık turizmi kapsamında kabul için yetki belgesi gerekir. Belge yoksa önce onu tamamlayın.'],
      ['Türkiyede sağlık turizmi hangi kanuna bağlı?', 'Ana metin 26 Nisan 2025 tarihli Uluslararası Sağlık Turizmi ve Turistin Sağlığı Hakkında Yönetmelik’tir. Tanıtım için 12 Kasım 2025 tarihli yönetmelik de uygulanır.'],
      ['Sağlık turizmine nereden başlanır?', 'Tek tedavi, tek ülke ve yetki belgesiyle. Sırası [sağlık turizmi nasıl yapılır](/saglik-turizmi/nasil-yapilir) rehberinde.'],
    ],
    sources: [
      ['Resmî Gazete 32882: Uluslararası Sağlık Turizmi ve Turistin Sağlığı Hakkında Yönetmelik', HEALTH_RULE],
      ['Resmî Gazete 33075: Sağlık Hizmetlerinde Tanıtım ve Bilgilendirme Yönetmeliği', AD_RULE],
      ['USHAŞ: sağlık turizmi verileri, 2019–2024', USHAS],
      ['Ajans Bizim, 8 Şubat 2026: USHAŞ verisiyle 2015–2025 tablosu', NEWS],
      ['ONS: ülkelere göre tedavi amaçlı seyahatler, 2025 (İngilizce)', ONS],
    ],
    related: { title: 'Devam edin', text: 'Kurumunuz için adım adım yol [sağlık turizmi nasıl yapılır](/saglik-turizmi/nasil-yapilir), en sık sorulanların kısa cevabı [sağlık turizmi soruları](/saglik-turizmi/sorular) sayfasında.' },
    cta: { title: 'Kliniğinizin bu haritadaki yerini bulalım', text: 'Şehrinizi, belgenizin durumunu ve öne çıkarmak istediğiniz tedaviyi getirin; ilk ülkeyi ve ilk sayfayı birlikte seçelim.', button: 'Strateji görüşmesi planla' },
  },
  en: {
    ...EN,
    serviceName: 'Health tourism in Turkey',
    title: 'Health Tourism in Turkey: Who Does What, and Figures',
    description: 'How does health tourism in Turkey work? The roles of the Ministry, USHAŞ, clinics and facilitators, main treatments, 2025 figures and city differences.',
    h1: 'How does health tourism in Turkey work?',
    lede: 'Who does which job, which certificate belongs to whom, and what do the figures say? A short map for clinics that are starting out.',
    answer: {
      title: 'Short answer',
      text: 'Health tourism in Turkey is care given by authorised health facilities to people who plan a trip from abroad for treatment. The Ministry of Health authorises facilities; USHAŞ authorises facilitators. According to USHAŞ data, 1,398,580 people came in 2025, bringing revenue of about 3.02 billion US dollars.',
    },
    sections: [
      {
        id: 'kurumlar',
        title: 'Who does what in Turkey’s health tourism market?',
        table: {
          head: ['Party', 'Role', 'Certificate'],
          rows: [
            ['Ministry of Health', 'Sets the rules, authorises and inspects facilities', '—'],
            ['USHAŞ', 'Authorises facilitators and publishes sector data', '—'],
            ['HealthTürkiye', 'Official portal of authorised facilities and facilitators', '—'],
            ['Hospital, clinic, private practice', 'Examines and treats patients', '[Health tourism authorisation](/saglik-turizmi-yetki-belgesi)'],
            ['Facilitator', 'Organises treatment, accommodation and transport', 'USHAŞ authorisation'],
            ['Travel agency', 'Sells flights, hotels and transfers', 'TÜRSAB certificate; it does not replace health tourism authorisation'],
            ['Advertising agency', 'Runs the website, ads and measurement; does not refer patients', 'No health tourism authorisation required'],
          ],
        },
        outro: 'Overseas belongs in the last row. We are a [health tourism advertising agency in Istanbul](/istanbul-saglik-turizmi-reklam-ajansi) working for clinics and authorised organisations. We do not sell treatment or travel.',
      },
      {
        id: 'turistin-sagligi',
        title: 'Why is health tourism separate from tourist health?',
        intro: 'If a person comes to Turkey to be treated, it is health tourism. If they fall ill on holiday and see a doctor, it is tourist health. One regulation covers both, but one is planned months ahead while the other is an urgent need.',
        outro: 'Our guide [what is health tourism](/saglik-turizmi/nedir) gives examples of who belongs in which group.',
      },
      {
        id: 'alanlar',
        title: 'Which treatments do people come for?',
        intro: 'We found no current official table of patients by specialty, so we do not rank them. In the six fields we work in, the patient’s question changes like this:',
        table: {
          head: ['Field', 'The patient’s first question', 'What shapes the plan'],
          rows: [
            ['[Dental treatment](/dis-klinigi-reklam-ajansi)', 'How many visits will I need?', 'Healing time between visits'],
            ['[Hair transplant](/sac-ekimi-reklam-ajansi)', 'Who performs the procedure?', 'Suitability and the first wash'],
            ['[Cosmetic surgery](/plastik-cerrahi-reklam-ajansi)', 'When can I fly?', 'Check-up days'],
            ['[Facial surgery](/yuz-cerrahisi-reklam-ajansi)', 'What does recovery look like?', 'Swelling and follow-up'],
            ['[Eye treatment](/goz-klinigi-reklam-ajansi)', 'Am I suitable?', 'Result of the first examination'],
            ['[IVF](/tup-bebek-reklam-ajansi)', 'Which rules apply?', 'Treatment calendar and law'],
          ],
        },
        outro: 'Thermal tourism and care for older or disabled people are also part of health tourism. See [types of health tourism](/saglik-turizmi/cesitleri).',
      },
      {
        id: 'yerler',
        title: 'How do Turkey’s health tourism cities differ?',
        items: [
          ['Istanbul', 'It has the most authorised facilities and the most competition. One treatment stands out better than a general message.'],
          ['Antalya', 'Dental polyclinics dominate, and the holiday season affects the calendar. [Antalya guide](/antalya-saglik-turizmi)'],
          ['Izmir', 'A city with eye centres and smaller clinics. Access and follow-up make the difference. [Health tourism marketing in Izmir](/izmir-saglik-turizmi/pazarlama)'],
          ['Ankara', 'Large hospitals stand out; patients with connecting flights need extra planning. [Health tourism in Ankara](/ankara-saglik-turizmi)'],
          ['Bursa and Konya', 'Each has its own guide: [health tourism in Bursa](/bursa-saglik-turizmi) and the [Konya health tourism association](/konya-saglik-turizmi-dernegi).'],
        ],
        outro: 'Facility numbers by city, and how we counted them, are in [health tourism centres](/blog/turkiyede-saglik-turizmi-merkezleri).',
      },
      {
        id: 'rakamlar',
        title: 'What do the figures say?',
        bullets: [
          'Arrivals fell by about 7% in 2025 compared with 2024, while revenue stayed almost the same.',
          'The UK’s ONS counted about 203,000 trips from Great Britain to Turkey for treatment in 2025. That is 43.8% of all such trips from Great Britain.',
          'Official figures do not show the share of each city or specialty. Ask for the source of claims such as “we hold half the market”.',
        ],
        outro: 'The eleven-year table is on the [health tourist arrivals](/saglik-turizmi/gelen-turist-sayisi) page.',
      },
      {
        id: 'dijital',
        title: 'How do patients abroad find a clinic?',
        steps: [
          ['They search in their own language', 'They ask Google, an AI tool or social media. A translated home page does not answer that question.'],
          ['They compare', 'They look at the doctor, authorisation, length of stay and what the price covers.'],
          ['They write', 'They send a WhatsApp message or a form, and expect an answer in their language and time zone.'],
          ['They decide', 'They want to see a written plan and know whom to call after they return.'],
        ],
        outro: 'Our [health tourism digital marketing](/saglik-turizmi-dijital-pazarlama) page explains the work behind these four steps. Read the [advertising rules](/blog/saglik-turizmi-reklam-mevzuati-2026) before advertising abroad.',
      },
    ],
    faq: [
      ['Why do foreign patients choose Turkey?', 'Price differences, waiting times, doctors’ experience and easy travel are the reasons mentioned most. Savings depend on the treatment and country, so we give no general percentage.'],
      ['Can every clinic accept foreign patients?', 'Accepting patients under health tourism requires authorisation. Without it, complete that step first.'],
      ['Which law governs health tourism in Turkey?', 'The main text is the Regulation on International Health Tourism and Tourist Health of 26 April 2025. The regulation of 12 November 2025 also applies to promotion.'],
      ['Where should a clinic start?', 'With one treatment, one country and authorisation. The order is in [how to start health tourism](/saglik-turizmi/nasil-yapilir).'],
    ],
    sources: [
      ['Official Gazette 32882: Regulation on International Health Tourism and Tourist Health (Turkish)', HEALTH_RULE],
      ['Official Gazette 33075: Regulation on Promotion and Information in Health Services (Turkish)', AD_RULE],
      ['USHAŞ: health tourism data, 2019–2024 (Turkish)', USHAS],
      ['Ajans Bizim, 8 February 2026: 2015–2025 table based on USHAŞ data (Turkish)', NEWS],
      ['ONS: visits abroad for medical treatment by country, 2025', ONS],
    ],
    related: { title: 'Continue', text: 'The step-by-step route for your organisation is in [how to start health tourism](/saglik-turizmi/nasil-yapilir). Short answers to common questions are on the [health tourism questions](/saglik-turizmi/sorular) page.' },
    cta: { title: 'Let’s find your clinic’s place on this map', text: 'Bring your city, the status of your authorisation and the treatment you want to promote. We will choose the first country and page together.', button: 'Plan a strategy call' },
  },
};

const ANTALYA = {
  path: '/antalya-saglik-turizmi',
  tr: {
    ...TR,
    serviceName: 'Antalya sağlık turizmi',
    title: 'Antalya Sağlık Turizmi: Klinikler, Branşlar ve Pazar',
    description: 'Antalya sağlık turizmi rehberi: 558 yetkili tesisin dağılımı, dental turizm ağırlığı, hedef ülke seçimi, sezon etkisi ve klinik için ilk adımlar.',
    h1: 'Antalya sağlık turizmi: şehirde kim var, hasta ne arıyor?',
    lede: 'Sağlık turizmi Antalya’da tatille yan yana yürür: turist çok, ama her turist hasta değil. Bu rehber şehrin sağlık tarafını rakamlarla ve bir kliniğin vereceği kararlarla anlatır.',
    answer: {
      title: 'Kısa cevap',
      text: 'Antalya sağlık turizmi, yurt dışından planlı gelen hastaya şehirdeki yetki belgeli tesislerin verdiği hizmettir. Bakanlık listelerinde 558 tesis saydık; en kalabalık grupta diş poliklinikleri ağırlıkta. Tatil olanağı kararı kolaylaştırabilir, fakat tedavi planının yerine geçmez.',
    },
    sections: [
      {
        id: 'klinikler',
        title: 'Antalya sağlık klinikleri nasıl dağılıyor?',
        table: {
          head: ['Tesis', 'Yetkili kayıt', 'Bir kliniğe ne söyler?'],
          rows: [
            ['Diğer tesisler, çoğu diş polikliniği', '303', 'Dental alanda rekabet yoğun; tek tedaviyle ayrışın'],
            ['Muayenehane', '212', 'Hasta kurumu değil hekimi seçiyor; hekim sayfası önemli'],
            ['Hastane', '33', 'Birden çok bölüm gerekiyorsa üstünlük burada'],
            ['Tıp merkezi', '10', 'Az sayıda; yetki kapsamını açık yazın'],
          ],
        },
        outro: 'Bakanlığın listelerinden 27 Aralık 2026’da saydık. Sayı kaliteyi veya hasta sayısını göstermez.',
      },
      {
        id: 'branslar',
        title: 'Antalya’da hangi tedaviler öne çıkıyor?',
        intro: 'Listelerdeki ağırlık diş tedavisinde. Diğer alanlar için şehir bazında hasta sayısı yayımlanmıyor; bu yüzden “bir numara” demiyoruz.',
        items: [
          ['Antalya dental turizm', 'İmplant, kaplama ve gülüş tasarımı. Hastaya önce kaç ziyaret gerektiğini söyleyin. [Diş kliniği pazarlaması](/dis-klinigi-reklam-ajansi)'],
          ['Saç ekimi', 'İşlemden sonra güneş, deniz ve havuz kısıtı vardır. Süresini hekim belirler. [Saç ekimi pazarlaması](/sac-ekimi-reklam-ajansi)'],
          ['Estetik ve yüz cerrahisi', 'Kontrol günleri dönüş biletinden önce yazılmalı. [Estetik cerrahi pazarlaması](/plastik-cerrahi-reklam-ajansi)'],
          ['Göz ve tüp bebek', 'Uygunluk muayenesi ve tedavi takvimi, tatil takviminden önce gelir.'],
        ],
      },
      {
        id: 'pazar',
        title: 'Antalya sağlık turizmi pazarı için hedef ülke nasıl seçilir?',
        intro: 'Şehre en çok hangi ülkeden hasta geldiğini gösteren resmî bir tablo bulamadık. İngiltere, Almanya, İrlanda ve Rusya sık konuşulur; ama turist sayısı hasta sayısı demek değildir. Kararı şu dört soruyla verin:',
        steps: [
          ['Hangi dilde cevap verebiliyoruz?', 'Telefonu açacak kişi yoksa o ülkeye reklam açmayın.'],
          ['Uçuş yıl boyu var mı?', 'Yalnız yazın olan hat, ikinci ziyareti zorlaştırır.'],
          ['O ülkenin reklam kuralı ne?', 'Almanya ve İngiltere’de sağlık reklamı ayrıca denetlenir.'],
          ['Son başvurular nereden geldi?', 'Kendi kaydınız, genel tahminden daha değerlidir.'],
        ],
        outro: 'Almanya için [hasta getirme rehberi](/blog/almanyadan-turkiyeye-hasta-nasil-getirilir), İngiltere için [bu rehber](/blog/ingiltereden-turkiyeye-hasta-nasil-getirilir) var.',
      },
      {
        id: 'sezon',
        title: 'Tatil sezonu tedaviyi nasıl etkiler?',
        table: {
          head: ['Konu', 'Yaz', 'Kış ve bahar'],
          rows: [
            ['Uçuş ve otel', 'Seçenek çok, yer bulmak zor olabilir', 'Seçenek azalabilir, plan kolaylaşır'],
            ['İyileşme', 'Güneş ve deniz kısıtı daha çok sorulur', 'Dinlenme daha sakin geçer'],
            ['Klinik takvimi', 'Boş randevu ve tercüman önceden ayrılır', 'Kontrol ziyaretleri için uygun olabilir'],
          ],
        },
        outro: 'DHMİ, Antalya Havalimanı’nda Ocak–Kasım 2026 için 29,5 milyon dış hat yolcusu saydı. Bu sayı gelen ve giden toplamıdır; tedavi için geleni göstermez.',
      },
      {
        id: 'roller',
        title: 'Klinik, acenta ve ajansın işi nasıl ayrılır?',
        items: [
          ['Klinik', 'Muayeneyi, tedaviyi ve takibi yapar.'],
          ['Yetkili aracı kuruluş', 'Tedavi organizasyonunu, oteli ve ulaşımı yürütür. [Antalya acentalarında yetki kontrolü](/antalya-saglik-turizmi/acentalari)'],
          ['Reklam ajansı', 'Site, SEO, reklam ve CRM’i kurar. Overseas bu gruptadır; acenta değildir.'],
        ],
        outro: 'Hasta olarak hangisine başvuracağınıza karar veremiyorsanız [klinik mi, acenta mı](/antalya-saglik-turizmi/acenta-klinik) yazısını okuyun.',
      },
      {
        id: 'ilk-adimlar',
        title: 'Antalya’daki klinik ilk ne yapmalı?',
        bullets: [
          'Yetki belgenizi ve sitedeki unvanı karşılaştırın.',
          'Tek tedavi için tek dilde eksiksiz bir sayfa hazırlayın.',
          'Ziyaret sayısını, kalış süresini ve güneş–deniz kısıtını yazın.',
          'WhatsApp, form ve telefonu tek CRM kaydında toplayın.',
          'Sonra SEO ve reklamla o sayfaya ziyaretçi getirin.',
        ],
        outro: 'Bu işleri bizimle yapmak isterseniz [Antalya sağlık turizmi reklam ajansı](/antalya-saglik-turizmi-reklam-ajansi) sayfasına bakın.',
      },
    ],
    faq: [
      ['Antalya’da sağlık turizmi yapan klinik nasıl doğrulanır?', 'Bakanlığın yetkili tesis listesinde ve HealthTürkiye’de ticari unvanı arayın, yetki belgesini isteyin. Tabeladaki marka adı farklı olabilir.'],
      ['Antalya diş klinikleri için en iyi ülke hangisi?', 'Herkes için aynı cevap yok. Dilini konuştuğunuz, yıl boyu uçuşu olan ve kurallarını bildiğiniz ülkeyle başlayın.'],
      ['Tatil ile tedavi aynı haftada olur mu?', 'Tedaviye bağlıdır. Yüzme, güneş ve uçuş iznini hekim verir; oteli bu cevaptan sonra ayırtın.'],
      ['Antalya mı, İstanbul mu?', 'Hekim ve takip düzeni şehirden önce gelir. İstanbul’da tesis çok daha fazladır; Antalya’da konaklama ile kliniği yakın seçmek önemlidir.'],
    ],
    sources: [
      ['Sağlık Bakanlığı: yetkili sağlık tesisleri listeleri', LIST],
      ['DHMİ: havalimanı yolcu istatistikleri', DHMI],
      ['Resmî Gazete 32882: Uluslararası Sağlık Turizmi ve Turistin Sağlığı Hakkında Yönetmelik', HEALTH_RULE],
    ],
    related: { title: 'Başka şehirler', text: 'Şehirleri yan yana görmek için [sağlık turizmi merkezleri](/blog/turkiyede-saglik-turizmi-merkezleri), sektörün tamamı için [Türkiye’de sağlık turizmi](/blog/turkiyede-saglik-turizmi) rehberini açın.' },
    cta: { title: 'Antalya’daki kliniğiniz için ilk ülkeyi seçelim', text: 'Son başvurularınızın ülkesini ve konuşabildiğiniz dilleri getirin; ilk sayfayı ve reklam sırasını birlikte yazalım.', button: 'Strateji görüşmesi planla' },
  },
  en: {
    ...EN,
    serviceName: 'Health tourism in Antalya',
    title: 'Health Tourism in Antalya: Clinics, Treatments, Market',
    description: 'Health tourism in Antalya: how 558 authorised facilities are spread, the weight of dental care, choosing target countries, seasons and first steps.',
    h1: 'Health tourism in Antalya: who is there and what do patients want?',
    lede: 'Antalya has many tourists, but not every tourist is a patient. This guide describes the city’s health side through figures and the decisions a clinic has to make.',
    answer: {
      title: 'Short answer',
      text: 'Health tourism in Antalya is care given by the city’s authorised facilities to patients who plan their trip from abroad. We counted 558 facilities in the Ministry’s lists; dental polyclinics dominate the largest group. The chance of a holiday may make the decision easier, but it does not replace a treatment plan.',
    },
    sections: [
      {
        id: 'klinikler',
        title: 'How are Antalya’s health clinics spread?',
        table: {
          head: ['Facility', 'Authorised records', 'What does it tell a clinic?'],
          rows: [
            ['Other facilities, mostly dental polyclinics', '303', 'Dental competition is intense; stand out with one treatment'],
            ['Private practice', '212', 'Patients choose the doctor, so the doctor’s page matters'],
            ['Hospital', '33', 'The advantage is here when several departments are needed'],
            ['Medical centre', '10', 'Few in number; state the scope of authorisation clearly'],
          ],
        },
        outro: 'Counted from the Ministry’s lists on 27 December 2026. The number does not show quality or patient volume.',
      },
      {
        id: 'branslar',
        title: 'Which treatments stand out in Antalya?',
        intro: 'Dental care carries the most weight in the lists. Patient numbers by city are not published for other fields, so we do not call anything “number one”.',
        items: [
          ['Dental tourism in Antalya', 'Implants, crowns and smile design. First tell patients how many visits they need. [Marketing for dental clinics](/dis-klinigi-reklam-ajansi)'],
          ['Hair transplant', 'Sun, sea and pools are restricted afterwards. The doctor decides for how long. [Marketing for hair clinics](/sac-ekimi-reklam-ajansi)'],
          ['Cosmetic and facial surgery', 'Check-up days should be set before the return ticket. [Marketing for cosmetic surgery](/plastik-cerrahi-reklam-ajansi)'],
          ['Eye treatment and IVF', 'Suitability checks and the treatment calendar come before the holiday calendar.'],
        ],
      },
      {
        id: 'pazar',
        title: 'How do you choose a target country for Antalya?',
        intro: 'We found no official table showing where the city’s patients come from. The UK, Germany, Ireland and Russia are often mentioned, but tourist numbers are not patient numbers. Decide with these four questions:',
        steps: [
          ['In which language can we reply?', 'If nobody can answer the phone, do not advertise in that country.'],
          ['Are there flights all year?', 'A summer-only route makes the second visit harder.'],
          ['What are that country’s advertising rules?', 'Germany and the UK have separate controls on health advertising.'],
          ['Where did recent enquiries come from?', 'Your own records are worth more than a general estimate.'],
        ],
        outro: 'See our guides for [Germany](/blog/almanyadan-turkiyeye-hasta-nasil-getirilir) and [the UK](/blog/ingiltereden-turkiyeye-hasta-nasil-getirilir).',
      },
      {
        id: 'sezon',
        title: 'How does the holiday season affect treatment?',
        table: {
          head: ['Topic', 'Summer', 'Winter and spring'],
          rows: [
            ['Flights and hotels', 'Many options, but rooms may be hard to find', 'Fewer options, easier planning'],
            ['Recovery', 'More questions about sun and sea', 'A calmer rest'],
            ['Clinic calendar', 'Reserve slots and interpreters in advance', 'May suit check-up visits'],
          ],
        },
        outro: 'DHMİ counted 29.5 million international passengers at Antalya Airport in January–November 2026. This is arrivals and departures together, and does not show who came for treatment.',
      },
      {
        id: 'roller',
        title: 'How do the clinic, facilitator and agency divide the work?',
        items: [
          ['Clinic', 'Examines, treats and follows up.'],
          ['Authorised facilitator', 'Organises treatment, hotel and transport. [Checking facilitators in Antalya](/antalya-saglik-turizmi/acentalari)'],
          ['Advertising agency', 'Builds the website, SEO, ads and CRM. Overseas is in this group; it is not a facilitator.'],
        ],
        outro: 'If you are a patient deciding whom to contact, read [clinic or agency](/antalya-saglik-turizmi/acenta-klinik).',
      },
      {
        id: 'ilk-adimlar',
        title: 'What should a clinic in Antalya do first?',
        bullets: [
          'Compare your authorisation certificate with the name on your website.',
          'Prepare one complete page for one treatment in one language.',
          'State the number of visits, length of stay and limits on sun and sea.',
          'Collect WhatsApp, form and phone enquiries in one CRM record.',
          'Then bring visitors to that page through SEO and ads.',
        ],
        outro: 'To do this with us, see our [health tourism advertising agency in Antalya](/antalya-saglik-turizmi-reklam-ajansi) page.',
      },
    ],
    faq: [
      ['How can I verify a health tourism clinic in Antalya?', 'Search for its trade name in the Ministry’s list and on HealthTürkiye, and ask for the authorisation certificate. The brand on the sign may differ.'],
      ['Which country is best for dental clinics in Antalya?', 'There is no single answer. Start with a country whose language you speak, whose rules you know and which has flights all year.'],
      ['Can treatment and a holiday fit in one week?', 'It depends on the treatment. The doctor decides about swimming, sun and flying; book the hotel after that answer.'],
      ['Antalya or Istanbul?', 'The doctor and follow-up come before the city. Istanbul has far more facilities; in Antalya, it matters to choose a hotel near the clinic.'],
    ],
    sources: [
      ['Ministry of Health: lists of authorised facilities (Turkish)', LIST],
      ['DHMİ: airport passenger statistics (Turkish)', DHMI],
      ['Official Gazette 32882: Regulation on International Health Tourism and Tourist Health (Turkish)', HEALTH_RULE],
    ],
    related: { title: 'Other cities', text: 'Compare cities in [health tourism centres](/blog/turkiyede-saglik-turizmi-merkezleri), or see the whole sector in [health tourism in Turkey](/blog/turkiyede-saglik-turizmi).' },
    cta: { title: 'Let’s choose the first country for your Antalya clinic', text: 'Bring the countries of your recent enquiries and the languages you speak. We will write the first page and the order of advertising together.', button: 'Plan a strategy call' },
  },
};

const ANTALYA_AGENTS = {
  path: '/antalya-saglik-turizmi/acentalari',
  tr: {
    ...TR,
    serviceName: 'Antalya sağlık turizmi acentaları',
    title: 'Antalya Sağlık Turizmi Acentaları: Yetki Kontrolü',
    description: 'Antalya sağlık turizmi acentaları nasıl kontrol edilir? TÜRSAB ve USHAŞ belgesi farkı, HealthTürkiye sorgusu, sözleşme maddeleri ve belgesizde risk.',
    h1: 'Antalya sağlık turizmi acentaları: yetki nasıl kontrol edilir?',
    lede: 'Sağlık turizmi acentaları Antalya’da tur ve transfer firmalarıyla kolayca karışır. Tedavi organizasyonu için ayrı bir yetki gerekir.',
    answer: {
      title: 'Kısa cevap',
      text: 'Antalya’da sağlık turizmi acentası olarak çalışacak kuruluşun USHAŞ’tan aldığı aracı kuruluş yetki belgesi olmalıdır. TÜRSAB belgesi tek başına yetmez. Firmanın tam ticari unvanını HealthTürkiye’de arayın, belgenin kopyasını isteyin ve sözleşmedeki unvanla karşılaştırın.',
    },
    sections: [
      {
        id: 'kim-kim',
        title: 'Antalya’da size “acenta” diyen kim olabilir?',
        table: {
          head: ['Karşınızdaki', 'Ne yapabilir?', 'Neyi sorun?'],
          rows: [
            ['Yetkili aracı kuruluş', 'Tedavi organizasyonu, konaklama ve ulaşım', 'USHAŞ yetki belgesi'],
            ['Seyahat acentası', 'Tur, otel ve transfer satışı', 'TÜRSAB belge numarası; tedavi için ayrıca USHAŞ belgesi'],
            ['Transfer firması veya otel çalışanı', 'Ulaşım veya konaklama', 'Klinik yönlendiriyorsa hangi yetkiyle yaptığını'],
            ['Kendini “hasta danışmanı” olarak tanıtan kişi', 'Unvan tek başına yetki vermez', 'Bağlı olduğu kuruluşu ve belgeyi'],
            ['Reklam ajansı', 'Kliniğin tanıtımını yapar', 'Hasta yönlendirip yönlendirmediğini'],
          ],
        },
      },
      {
        id: 'kontrol',
        title: 'Antalya yetkili sağlık turizmi aracı kuruluşları nasıl doğrulanır?',
        steps: [
          ['TÜRSAB kaydına bakın', 'Antalya TÜRSAB acentaları arasında firmanın belge numarasını arayın. Seyahat acentası değilse konaklama ve transferi hangi yetkili acentayla sunduğunu sorun.'],
          ['HealthTürkiye’de arayın', 'Yetkili aracı kuruluşlar bu portalda yayımlanır. Marka adıyla değil, ticari unvanla arayın.'],
          ['Şubeyi kontrol edin', 'Merkezi başka şehirde olan firmanın Antalya şubesini belgede ve listede sorun.'],
          ['Unvanı eşleştirin', 'Belge, sözleşme, fatura ve internet sitesindeki unvan birbirini tutmalı.'],
        ],
        outro: 'Aramanın sonucuna göre ne yapılacağını [yetkili acenta listesi](/blog/turkiyede-saglik-turizmi-yapan-acentalar) rehberinde tablo hâlinde anlattık.',
      },
      {
        id: 'sozlesme',
        title: 'Klinik, Antalya’daki acentayla neyi yazılı hâle getirmeli?',
        bullets: [
          'Tedaviyi kimin anlatacağı: tıbbi bilgi yalnız sağlık ekibinden çıkar.',
          'Kontrol günü ile tur programı çakışırsa kontrolün öne alınacağı.',
          'Otelin kliniğe uzaklığı ve gece kime ulaşılacağı.',
          'Uçuş gecikirse veya iyileşme uzarsa ek konaklamayı kimin ödeyeceği.',
          'Hastaya verilen fiyatın hangi kalemleri içerdiği.',
          'Hasta verisinin kimde kalacağı ve ne zaman silineceği.',
          'Şikâyeti kimin, kaç gün içinde cevaplayacağı.',
        ],
        outro: 'Bu maddeler avukat kontrolünün yerini tutmaz. Ücret ve çalışma düzeni için [sağlık turizmi acentaları nasıl çalışır](/saglik-turizmi/acentalari) yazısına bakın.',
      },
      {
        id: 'belgesiz',
        title: 'Belgesiz acentayla çalışmanın riski ne?',
        intro: 'Yönetmelik, aracı kuruluşun işini yetki belgesi olmayan birinden almayı yasaklar. İlk tespitte tesisin sağlık turizmi faaliyeti üç ay, ikincisinde altı ay durdurulur; üçüncüsünde yetki belgesi iptal edilir.',
        outro: 'Belgesi olmayan aracı için ayrıca para cezası ve suç duyurusu vardır. “Yalnız bir hasta getirdi” demek bu riski kaldırmaz.',
      },
      {
        id: 'degerlendirme',
        title: 'İlk üç aydan sonra acenta nasıl değerlendirilir?',
        table: {
          head: ['Bakılacak', 'İyi işaret', 'Uyarı'],
          rows: [
            ['Gelen hastanın beklentisi', 'Planı ve bedeli biliyor', 'Klinikte ilk kez fiyat farkı öğreniyor'],
            ['İptaller', 'Nedeni yazılı', 'Sebep hep “hasta vazgeçti”'],
            ['Kontrol ziyareti', 'Hasta takvime uyuyor', 'Tur programı yüzünden kaçıyor'],
            ['Şikâyet', 'Sorumlu kişi cevap veriyor', 'Klinik ve acenta birbirini gösteriyor'],
          ],
        },
        outro: 'Bütün hastalarınız tek acentadan geliyorsa kendi başvuru kanalınızı da kurun. [Hasta nasıl bulunur](/blog/saglik-turizminde-hasta-nasil-bulunur) rehberi iki yolu karşılaştırır.',
      },
    ],
    faq: [
      ['Overseas Marketing bir sağlık turizmi acentası mı?', 'Hayır. Seyahat acentası veya aracı kuruluş değiliz, hasta yönlendirmeyiz. [Klinikler için reklam ajansı](/klinik-reklam-ajansi) olarak çalışır, yetkili acentalara da reklam, SEO ve CRM hizmeti veririz.'],
      ['Antalya’da kaç yetkili acenta var?', 'Güncel toplamı veren resmî bir metin bulamadığımız için sayı yazmıyoruz. HealthTürkiye’deki listeye bakın.'],
      ['Otelim bana bir klinik önerdi, güvenilir mi?', 'Önce kliniğin yetkisini Bakanlık listesinde kontrol edin. Önerinin karşılığında ödeme alınıp alınmadığını da sorabilirsiniz.'],
      ['Acenta kullanmak zorunlu mu?', 'Hayır. Hasta yetkili kliniğe doğrudan başvurabilir. Farkları [klinik mi, acenta mı](/antalya-saglik-turizmi/acenta-klinik) yazısında.'],
    ],
    sources: [
      ['HealthTürkiye: yetkili acenteler', AGENTS],
      ['Resmî Gazete 32882: Uluslararası Sağlık Turizmi ve Turistin Sağlığı Hakkında Yönetmelik', HEALTH_RULE],
      ['Aynı yönetmeliğin ekleri: denetim formları', HEALTH_ANNEX],
    ],
    related: { title: 'Şehrin geneli', text: 'Kliniklerin dağılımı ve hedef ülke seçimi [Antalya sağlık turizmi](/antalya-saglik-turizmi) rehberinde. Yetkili acentaysanız [aracı kuruluş pazarlama](/saglik-turizmi-araci-kurulus-pazarlama) sayfası size göre.' },
    cta: { title: 'Yalnız acentaya bağlı kalmayın', text: 'Hastalarınızın kaçının acentadan, kaçının doğrudan geldiğini söyleyin; kendi kanalınız için ilk adımı seçelim.', button: 'Strateji görüşmesi planla' },
  },
  en: {
    ...EN,
    serviceName: 'Health tourism agencies in Antalya',
    title: 'Health Tourism Agencies in Antalya: How to Check Them',
    description: 'How do you check health tourism agencies in Antalya? TÜRSAB versus USHAŞ certificates, the HealthTürkiye search, contract terms and risks.',
    h1: 'Health tourism agencies in Antalya: how do you check their authorisation?',
    lede: 'Antalya has many tour and transfer companies. To organise treatment as well, they need a separate authorisation.',
    answer: {
      title: 'Short answer',
      text: 'An organisation working as a health tourism agency in Antalya needs a facilitator authorisation from USHAŞ. A TÜRSAB certificate alone is not enough. Search for the full trade name on HealthTürkiye, ask for a copy of the certificate and compare it with the name in the contract.',
    },
    sections: [
      {
        id: 'kim-kim',
        title: 'Who might call themselves an “agency” in Antalya?',
        table: {
          head: ['Who you are dealing with', 'What can they do?', 'What to ask'],
          rows: [
            ['Authorised facilitator', 'Treatment organisation, accommodation and transport', 'USHAŞ authorisation'],
            ['Travel agency', 'Tours, hotels and transfers', 'TÜRSAB number; for treatment, also the USHAŞ certificate'],
            ['Transfer company or hotel employee', 'Transport or accommodation', 'Under which authorisation they refer you to a clinic'],
            ['A person called a “patient consultant”', 'A title alone gives no authority', 'Which organisation they work for, and its certificate'],
            ['Advertising agency', 'Promotes the clinic', 'Whether it refers patients'],
          ],
        },
      },
      {
        id: 'kontrol',
        title: 'How do you verify authorised facilitators in Antalya?',
        steps: [
          ['Check the TÜRSAB record', 'Look for the company’s number among TÜRSAB agencies in Antalya. If it is not a travel agency, ask which licensed agency provides accommodation and transfers.'],
          ['Search HealthTürkiye', 'Authorised facilitators are published on this portal. Search by trade name, not brand.'],
          ['Check the branch', 'If the head office is in another city, ask about the Antalya branch on the certificate and in the list.'],
          ['Match the name', 'The certificate, contract, invoice and website should show the same name.'],
        ],
        outro: 'Our guide to the [list of authorised agencies](/blog/turkiyede-saglik-turizmi-yapan-acentalar) has a table of what to do with each result.',
      },
      {
        id: 'sozlesme',
        title: 'What should a clinic put in writing with an Antalya agency?',
        bullets: [
          'Who explains the treatment: medical information comes only from the health team.',
          'That a check-up takes priority if it clashes with a tour.',
          'How far the hotel is from the clinic, and whom to reach at night.',
          'Who pays for extra nights if a flight is delayed or recovery takes longer.',
          'Which items the price quoted to the patient includes.',
          'Who keeps patient data and when it is deleted.',
          'Who answers complaints, and within how many days.',
        ],
        outro: 'This list does not replace a lawyer’s review. For fees and working methods, see [how health tourism agencies work](/saglik-turizmi/acentalari).',
      },
      {
        id: 'belgesiz',
        title: 'What is the risk of working with an unauthorised agency?',
        intro: 'The regulation bans buying a facilitator’s services from anyone without authorisation. On the first finding, the facility’s health tourism activity is suspended for three months; on the second, for six months; on the third, its authorisation is cancelled.',
        outro: 'The unauthorised party also faces a fine and a criminal complaint. Saying “they only brought one patient” does not remove the risk.',
      },
      {
        id: 'degerlendirme',
        title: 'How do you assess the agency after three months?',
        table: {
          head: ['Look at', 'Good sign', 'Warning'],
          rows: [
            ['Patients’ expectations', 'They know the plan and price', 'They first hear of extra costs at the clinic'],
            ['Cancellations', 'The reason is recorded', 'The reason is always “changed their mind”'],
            ['Check-up visits', 'Patients keep to the calendar', 'Visits are missed because of tours'],
            ['Complaints', 'A named person replies', 'Clinic and agency blame each other'],
          ],
        },
        outro: 'If all your patients come from one agency, build your own channel too. Our guide to [finding patients](/blog/saglik-turizminde-hasta-nasil-bulunur) compares both routes.',
      },
    ],
    faq: [
      ['Is Overseas Marketing a health tourism agency?', 'Not in this sense. We are not a travel agency or facilitator and do not refer patients. We work as an [advertising agency for clinics](/klinik-reklam-ajansi) and also provide advertising, SEO and CRM services to authorised agencies.'],
      ['How many authorised agencies are there in Antalya?', 'We found no official text with a current total, so we give no number. See the list on HealthTürkiye.'],
      ['My hotel recommended a clinic. Can I trust it?', 'First check the clinic’s authorisation in the Ministry’s list. You can also ask whether the hotel is paid for the recommendation.'],
      ['Do I have to use an agency?', 'No. Patients can contact an authorised clinic directly. See [clinic or agency](/antalya-saglik-turizmi/acenta-klinik) for the differences.'],
    ],
    sources: [
      ['HealthTürkiye: authorised agencies', AGENTS],
      ['Official Gazette 32882: Regulation on International Health Tourism and Tourist Health (Turkish)', HEALTH_RULE],
      ['Annexes to the same regulation: inspection forms (Turkish)', HEALTH_ANNEX],
    ],
    related: { title: 'The city as a whole', text: 'Clinic numbers and target countries are in our [Antalya health tourism](/antalya-saglik-turizmi) guide. If you are an authorised facilitator, see [marketing for facilitators](/saglik-turizmi-araci-kurulus-pazarlama).' },
    cta: { title: 'Do not depend on agencies alone', text: 'Tell us how many patients come through agencies and how many come directly, and we will choose the first step for your own channel.', button: 'Plan a strategy call' },
  },
};

export const PLACE_OVERVIEW_GUIDES = [TURKEY, ANTALYA, ANTALYA_AGENTS];
