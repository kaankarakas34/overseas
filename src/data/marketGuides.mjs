// DENETIM-05 dördüncü partisi: rakam, dünya, acenta ve hukuk sayfaları; healthTourismGuides.mjs listesi üzerinden yayınlanır.
// Konu ayrımı: gelen-turist-sayisi yalnız Türkiye serisini, istatistikler ülkeler arası rakamların nasıl okunacağını, dunyada ülke modellerini anlatır.
// acente-araci-kurum-farki iki belgeyi karşılaştırır, seyahat-acentalari turizm acentasının bu işe geçişini, hukuku klinikteki belge ve sorumluluk düzenini anlatır.
// Acentanın günlük işi /saglik-turizmi/acentalari, sözleşme maddeleri /saglik-turizmi/araci-kurumlar, yönetmelik maddeleri /uluslararasi-saglik-turizmi-yonetmeligi sayfasınındır.
// Rakamlar 27.12.2026'da okundu: USHAŞ 2019-2024; Ajans Bizim (08.02.2026, USHAŞ verisi) 2015-2018 ve 2025; Medical Korea; Malaysia Healthcare; ONS.
// Kişi başına gelir ve yüzde değişim bizim hesabımızdır. 2026 için güvenilir dönem verisi bulunmadı, yazılmadı.

const USHAS = 'https://www.ushas.gov.tr/saglik-turizmi-verileri/';
const AJANS = 'https://www.ajansbizim.com.tr/saglik-turizminde-durum-0802261250.html';
const KOREA = 'https://www.medicalkorea.or.kr/en/global';
const MALAYSIA = 'https://malaysiahealthcare.org/industry-overview';
const ONS = 'https://www.ons.gov.uk/peoplepopulationandcommunity/leisureandtourism/adhocs/3714numberofvisitsabroadbygreatbritainresidentsformedicaltreatmentbycountry2025';
const REGULATION = 'https://www.resmigazete.gov.tr/eskiler/2025/04/20250426-2.htm';
const AGENCY_LAW = 'https://www.mevzuat.gov.tr/mevzuatmetin/1.5.1618.pdf';
const PATIENT_RIGHTS = 'https://www.mevzuat.gov.tr/mevzuat?MevzuatNo=4847&MevzuatTur=7&MevzuatTertip=5';

const RIGHTS_CHANGE = 'https://www.resmigazete.gov.tr/eskiler/2026/12/20261230-2.htm';
const INSPECTION = 'https://www.resmigazete.gov.tr/eskiler/2026/12/20261229-2.htm';

const VISITORS = '/saglik-turizmi/gelen-turist-sayisi';
const STATS = '/saglik-turizmi/istatistikler';
const WORLD = '/saglik-turizmi/dunyada';
const DIFFERENCE = '/saglik-turizmi/acente-araci-kurum-farki';
const TRAVEL = '/saglik-turizmi/seyahat-acentalari';
const LAW = '/saglik-turizmi-hukuku';

const TARGET = '/blog/uluslararasi-seo-hedef-ulke-secimi';
const MARKETS = '/ulkeler';
const AGENCIES = '/saglik-turizmi/acentalari';
const PARTNERS = '/saglik-turizmi/araci-kurumlar';
const FACILITATOR_CERT = '/blog/saglik-turizmi-araci-kurulus-yetki-belgesi';
const FACILITATOR_MARKETING = '/saglik-turizmi-araci-kurulus-pazarlama';
const REG_GUIDE = '/uluslararasi-saglik-turizmi-yonetmeligi';
const RULES = '/blog/saglik-turizmi-reklam-mevzuati-2026';
const WHAT = '/saglik-turizmi/nedir';

const TR = { guide: true, hasEnglish: true, lang: 'tr', serviceCategory: 'Rehber', updated: '2026-12-27', faqTitle: 'Sık sorulan sorular', sourcesTitle: 'Kaynaklar' };
const EN = { guide: true, hasEnglish: true, lang: 'en', serviceCategory: 'Guide', updated: '2026-12-27', faqTitle: 'Frequently asked questions', sourcesTitle: 'Sources' };

const S = {
  ushas: { tr: ['USHAŞ: sağlık turizmi verileri, 2019–2024 (kaynak: TÜİK)', USHAS], en: ['USHAŞ: health tourism data, 2019–2024 (Turkish; source: TurkStat)', USHAS] },
  ajans: { tr: ['Ajans Bizim, 8 Şubat 2026: USHAŞ verisiyle 2015–2025 tablosu', AJANS], en: ['Ajans Bizim, 8 February 2026: 2015–2025 table based on USHAŞ data (Turkish)', AJANS] },
  korea: { tr: ['Medical Korea: yabancı hasta sayıları, 2009–2025 (İngilizce)', KOREA], en: ['Medical Korea: foreign patient numbers, 2009–2025', KOREA] },
  malaysia: { tr: ['Malaysia Healthcare: sektör özeti (İngilizce)', MALAYSIA], en: ['Malaysia Healthcare: industry overview', MALAYSIA] },
  ons: { tr: ['ONS: ülkelere göre tedavi amaçlı seyahatler, 2025 (İngilizce)', ONS], en: ['ONS: visits abroad for medical treatment by country, 2025', ONS] },
  reg: { tr: ['Resmî Gazete 32882: Uluslararası Sağlık Turizmi ve Turistin Sağlığı Hakkında Yönetmelik', REGULATION], en: ['Official Gazette 32882: Regulation on International Health Tourism and Tourist Health (Turkish)', REGULATION] },
  law: { tr: ['1618 sayılı Seyahat Acentaları ve Seyahat Acentaları Birliği Kanunu', AGENCY_LAW], en: ['Law no. 1618 on Travel Agencies and their Association (Turkish)', AGENCY_LAW] },
  rights: { tr: ['Mevzuat Bilgi Sistemi: Hasta Hakları Yönetmeliği', PATIENT_RIGHTS], en: ['Turkish Legislation System: Patient Rights Regulation (Turkish)', PATIENT_RIGHTS] },
  rightsChange: { tr: ['Resmî Gazete 33476, 30 Aralık 2026: Hasta Hakları Yönetmeliğinde değişiklik', RIGHTS_CHANGE], en: ['Official Gazette 33476, 30 December 2026: amendment to the Patient Rights Regulation (Turkish)', RIGHTS_CHANGE] },
  inspection: { tr: ['Resmî Gazete 33475, 29 Aralık 2026: Sağlık Hizmetlerinin Denetimine İlişkin Usul ve Esaslar Hakkında Yönetmelik', INSPECTION], en: ['Official Gazette 33475, 29 December 2026: regulation on the inspection of health services (Turkish)', INSPECTION] },
};
const src = (lang, ...keys) => keys.map((key) => S[key][lang]);

const VISITORS_GUIDE = {
  path: VISITORS,
  tr: {
    ...TR,
    serviceName: 'Türkiye’ye gelen sağlık turisti sayısı',
    title: 'Türkiye’ye Kaç Sağlık Turisti Geliyor? 2015–2025',
    description: 'Türkiye’ye gelen sağlık turisti sayısı ve geliri: 2015’ten 2025’e yıl yıl tablo, kişi başına gelir, 2025’teki düşüş ve rakamın gösterdikleri.',
    h1: 'Türkiye’ye yılda kaç sağlık turisti geliyor?',
    lede: 'On bir yılın rakamlarını tek tabloda topladık. Altında bu rakamların bir kliniğe ne söylediği, ne söylemediği var.',
    answer: {
      title: 'Kısa cevap',
      text: 'USHAŞ verilerine göre 2025’te 1.398.580 kişi sağlık hizmeti almak için Türkiye’ye geldi ve yaklaşık 3,02 milyar dolar gelir elde edildi. Kişi sayısı 2024’e göre yaklaşık %7 azaldı, gelir ise neredeyse aynı kaldı. En yüksek kişi sayısı 1.538.643 ile 2023’te görüldü.',
    },
    sections: [
      {
        id: 'tablo',
        title: 'Yıllara göre sağlık turisti sayısı ve gelir',
        table: {
          head: ['Yıl', 'Kişi', 'Gelir (milyon $)', 'Kişi başına ($)'],
          rows: [
            ['2025', '1.398.580', '3.022', '2.161'],
            ['2024', '1.506.442', '3.023', '2.007'],
            ['2023', '1.538.643', '3.006', '1.954'],
            ['2022', '1.381.807', '2.207', '1.597'],
            ['2021', '729.592', '2.016', '2.764'],
            ['2020', '435.691', '1.371', '3.147'],
            ['2019', '756.926', '1.459', '1.928'],
            ['2018', '656.320', '1.007', '1.535'],
            ['2017', '491.055', '910', '1.853'],
            ['2016', '418.944', '812', '1.938'],
            ['2015', '428.894', '746', '1.739'],
          ],
        },
        outro: '2019–2024 satırları USHAŞ’ın sayfasındandır. 2025 ve 2015–2018 satırları, USHAŞ verisini aktaran 8 Şubat 2026 tarihli ajans haberinden alındı; USHAŞ sayfasında son yıl hâlâ 2024’tür. Kişi başına gelir bizim hesabımızdır.',
      },
      {
        id: 'okuma',
        title: '2025’te ne değişti?',
        items: [
          ['Daha az kişi geldi', 'Sayı 107.862 kişi azaldı. Bu, 2020’den sonraki en büyük düşüştür.'],
          ['Gelir yerinde kaldı', 'Fark yalnız 0,5 milyon dolar kadardır.'],
          ['Kişi başına gelir arttı', '2.007 dolardan 2.161 dolara çıktı. Bunun nedeni fiyat, tedavi türü veya kalış süresi olabilir; tablo hangisi olduğunu göstermez.'],
        ],
      },
      {
        id: 'sinirlar',
        title: 'Bu rakam neyi göstermez?',
        bullets: [
          'Hangi ülkeden kaç kişi geldiğini',
          'Kaçının diş, saç, göz veya estetik için geldiğini',
          'İstanbul’un ve Antalya’nın payını',
          'Bir kliniğin kaç hasta kabul edebileceğini',
          'Aynı kişinin yılda birden fazla gelip gelmediğini',
        ],
        outro: 'Bu bilgileri kesin rakamla veren bir metin görürseniz kaynağını sorun.',
      },
      {
        id: 'klinik',
        title: 'Klinik kendi rakamını nasıl çıkarır?',
        intro: 'Ülke toplamı hedef koymaya yetmez. Son altı ayın kaydından şu beş sayıyı çıkarın:',
        steps: [
          ['Başvuru', 'Yurt dışından kaç kişi yazdı veya aradı?'],
          ['Ulaşılan', 'Kaçıyla gerçekten konuşuldu?'],
          ['Hekim değerlendirmesi', 'Kaçının dosyası incelendi?'],
          ['Gelen', 'Kaçı muayeneye geldi?'],
          ['Ülke', 'En çok başvuru ve en çok geliş aynı ülkeden mi?'],
        ],
        outro: `Sonuncu soru, reklam bütçesinin hangi ülkeye gideceğini belirler. Seçim için [hedef ülke](${TARGET}) rehberini kullanabilirsiniz.`,
      },
    ],
    faq: [
      ['2026 rakamı açıklandı mı?', '27 Aralık 2026’da USHAŞ sayfasında 2026 rakamı yoktu. Yıl toplamı açıklanınca tabloyu güncelleyeceğiz.'],
      ['Bu sayıya yurt dışında yaşayan Türkler dahil mi?', 'Gelir tarafında evet: USHAŞ, yabancı ziyaretçiler ile yurt dışında yaşayan vatandaşlardan elde edilen geliri birlikte veriyor.'],
      ['Tatilde hastalananlar da sayılıyor mu?', 'USHAŞ 2019 rakamını “sağlık turizmi ve turistin sağlığı” olarak tanımlıyor. Yıllar arasında ifade değiştiği için küçük farkları kesin sonuç gibi okumayın.'],
    ],
    sources: src('tr', 'ushas', 'ajans'),
    related: { title: 'Bundan sonra', text: `Başka ülkelerin rakamlarını [sağlık turizmi istatistikleri](${STATS}) sayfasında, kimin sağlık turisti sayıldığını [sağlık turizmi nedir](${WHAT}) sayfasında bulabilirsiniz.` },
    cta: { title: 'Kendi rakamlarınızı birlikte okuyalım', text: 'Son altı ayın başvuru ve geliş sayılarını yazın. Hasta adı veya sağlık bilgisi göndermeyin.', button: 'Ön Görüşme Al' },
  },
  en: {
    ...EN,
    serviceName: 'Health tourists visiting Turkey',
    title: 'How Many Health Tourists Visit Turkey? 2015–2025',
    description: 'Health tourists and revenue in Turkey, year by year from 2015 to 2025, with revenue per person, the 2025 decline and what the figures leave out.',
    h1: 'How many health tourists visit Turkey each year?',
    lede: 'Eleven years of figures in one table, followed by what they tell a clinic and what they do not.',
    answer: {
      title: 'Short answer',
      text: 'According to USHAŞ data, 1,398,580 people came to Turkey for health services in 2025 and brought in about $3.02 billion. The number of people fell by about 7% from 2024, while revenue stayed almost the same. The highest number was 1,538,643 in 2023.',
    },
    sections: [
      {
        id: 'tablo',
        title: 'Health tourists and revenue by year',
        table: {
          head: ['Year', 'People', 'Revenue ($ million)', 'Per person ($)'],
          rows: [
            ['2025', '1,398,580', '3,022', '2,161'],
            ['2024', '1,506,442', '3,023', '2,007'],
            ['2023', '1,538,643', '3,006', '1,954'],
            ['2022', '1,381,807', '2,207', '1,597'],
            ['2021', '729,592', '2,016', '2,764'],
            ['2020', '435,691', '1,371', '3,147'],
            ['2019', '756,926', '1,459', '1,928'],
            ['2018', '656,320', '1,007', '1,535'],
            ['2017', '491,055', '910', '1,853'],
            ['2016', '418,944', '812', '1,938'],
            ['2015', '428,894', '746', '1,739'],
          ],
        },
        outro: 'The 2019–2024 rows come from the USHAŞ website. The 2025 and 2015–2018 rows come from a news agency report of 8 February 2026 that cites USHAŞ; the latest year on the USHAŞ page is still 2024. Revenue per person is our own calculation.',
      },
      {
        id: 'okuma',
        title: 'What changed in 2025?',
        items: [
          ['Fewer people came', 'The number fell by 107,862, the largest drop since 2020.'],
          ['Revenue held steady', 'The difference is only about $0.5 million.'],
          ['Revenue per person rose', 'It went from $2,007 to $2,161. Prices, types of treatment or length of stay may explain it; the table does not show which.'],
        ],
      },
      {
        id: 'sinirlar',
        title: 'What do the figures not show?',
        bullets: [
          'How many people came from each country',
          'How many came for dental, hair, eye or cosmetic treatment',
          'The share of Istanbul or Antalya',
          'How many patients a single clinic can expect',
          'Whether the same person came more than once in a year',
        ],
        outro: 'If a text gives exact figures for these, ask for the source.',
      },
      {
        id: 'klinik',
        title: 'How can a clinic find its own numbers?',
        intro: 'A national total is not enough to set a target. Take these five from your last six months of records:',
        steps: [
          ['Inquiries', 'How many people from abroad wrote or called?'],
          ['Reached', 'How many did you actually speak to?'],
          ['Assessed', 'How many files did a physician review?'],
          ['Arrived', 'How many came for an examination?'],
          ['Country', 'Do most inquiries and most arrivals come from the same country?'],
        ],
        outro: `The last question decides where the advertising budget goes. Our guide to choosing a [target country](${TARGET}) can help.`,
      },
    ],
    faq: [
      ['Has the 2026 figure been published?', 'On 27 December 2026 the USHAŞ page had no 2026 figure. We will update the table when the annual total is out.'],
      ['Are Turkish citizens living abroad included?', 'In revenue, yes. USHAŞ reports income from foreign visitors and from citizens living abroad together.'],
      ['Does it count people who fall ill on holiday?', 'USHAŞ describes the 2019 figure as “health tourism and tourist health”. The wording differs between years, so do not read too much into small differences.'],
    ],
    sources: src('en', 'ushas', 'ajans'),
    related: { title: 'What comes next', text: `See other countries’ figures in our [health tourism statistics](${STATS}), or read [who counts as a health tourist](${WHAT}).` },
    cta: { title: 'Let us read your own numbers together', text: 'Send us your inquiries and arrivals for the last six months. Please do not send names or health details.', button: 'Request a Consultation' },
  },
};

const STATS_GUIDE = {
  path: STATS,
  tr: {
    ...TR,
    serviceName: 'Sağlık turizmi istatistikleri rehberi',
    title: 'Sağlık Turizmi İstatistikleri: Ülke Karşılaştırması',
    description: 'Türkiye, Güney Kore, Malezya ve İngiltere’nin resmî sağlık turizmi istatistikleri, neden doğrudan kıyaslanamadıkları ve kaynak kontrol listesi.',
    h1: 'Dünyada sağlık turizmi istatistikleri ne söylüyor?',
    lede: 'İnternette çok sayıda “pazar büyüklüğü” rakamı dolaşıyor. Biz yalnız resmî kurumların yayımladıklarını aldık ve neyi saydıklarını yanına yazdık.',
    answer: {
      title: 'Kısa cevap',
      text: 'Dünya için tek ve resmî bir sağlık turisti sayısı bulamadık; ülkeler farklı şeyler sayıyor. 2025’te Güney Kore 2.011.822 yabancı hasta, Türkiye 1.398.580 sağlık ziyaretçisi, Malezya yaklaşık 1,8 milyon sağlık yolcusu bildirdi. Bu rakamlar bir sıralama yapmak için uygun değildir.',
    },
    sections: [
      {
        id: 'ulkeler',
        title: 'Resmî kurumlar 2025 için ne açıkladı?',
        table: {
          head: ['Ülke', '2025 rakamı', 'Ne sayılıyor?', 'Kurum'],
          rows: [
            ['Güney Kore', '2.011.822', 'Yabancı hasta', 'Medical Korea'],
            ['Malezya', 'Yaklaşık 1,8 milyon', 'Sağlık yolcusu', 'Malaysia Healthcare'],
            ['Türkiye', '1.398.580', 'Sağlık hizmeti almak için gelen kişi', 'USHAŞ (haber ajansı aktarımı)'],
            ['Büyük Britanya', 'Yaklaşık 463.000', 'Tedavi için yurt dışına yapılan seyahat', 'ONS'],
          ],
        },
        outro: 'İlk üç satır gelenleri, son satır gidenleri gösterir. Britanya rakamı kişi değil, seyahat sayısıdır.',
      },
      {
        id: 'degisim',
        title: 'Hangi ülke nasıl değişti?',
        table: {
          head: ['Ülke', '2024', '2025', 'Değişim'],
          rows: [
            ['Güney Kore', '1.170.467', '2.011.822', '+%71,9'],
            ['Malezya', '1,6 milyon', 'Yaklaşık 1,8 milyon', 'Yuvarlak rakam, oran vermiyoruz'],
            ['Türkiye', '1.506.442', '1.398.580', '−%7,2'],
          ],
        },
        outro: 'Yüzdeler bizim hesabımızdır. Bir ülkenin kendi yılları arasındaki değişim, iki ülkeyi kıyaslamaktan daha güvenilirdir.',
      },
      {
        id: 'britanya',
        title: 'Britanya’dan tedavi için nereye gidiliyor?',
        table: {
          head: ['Ülke', '2025 seyahati (yaklaşık)', 'Pay'],
          rows: [
            ['Türkiye', '203.000', '%43,8'],
            ['Polonya', '54.000', '%11,6'],
            ['Romanya', '46.000', '%9,9'],
            ['Hindistan', '19.000', '%4,0'],
          ],
        },
        outro: 'ONS bu veriyi “gelişmekte olan resmî istatistik” olarak yayımlıyor. Kontrol ve diş tedavisi de içindedir.',
      },
      {
        id: 'kontrol',
        title: 'Bir istatistiğe güvenmeden önce ne sorulmalı?',
        steps: [
          ['Kim yayımladı?', 'Kurumun kendi sayfasını açın. “Sektör raporuna göre” bir kaynak değildir.'],
          ['Ne sayılmış?', 'Kişi, ziyaret, randevu ve seyahat aynı şey değildir.'],
          ['Hangi yıl?', 'Tahmin mi, gerçekleşen rakam mı?'],
          ['Kim dahil?', 'Tatilde hastalananlar ve ülkede yaşayan yabancılar sayılmış mı?'],
          ['Gelir neyi kapsıyor?', 'Yalnız tedavi mi, otel ve uçak da var mı?'],
        ],
        outro: 'Bu beş sorudan ikisine cevap yoksa rakamı sunumunuza veya sitenize koymayın.',
      },
    ],
    faq: [
      ['Türkiye dünyada kaçıncı sırada?', 'Güvenilir bir sıra veremeyiz. Ülkeler farklı yöntemlerle saydığı için “ilk üçte” gibi ifadelerin ortak bir resmî listesi yoktur.'],
      ['Dünya sağlık turizmi pazarı kaç milyar dolar?', 'Araştırma şirketlerinin tahminleri birbirinden çok farklıdır ve yöntemleri çoğunlukla ücretli raporda kalır. Kontrol edemediğimiz için rakam yazmıyoruz.'],
      ['Tayland neden tabloda yok?', 'Tek bir resmî yıllık sayı bulamadık. Dolaşan rakamların bir kısmı kişiyi, bir kısmı hastane ziyaretini sayıyor.'],
    ],
    sources: src('tr', 'korea', 'malaysia', 'ushas', 'ajans', 'ons'),
    related: { title: 'Bundan sonra', text: `Türkiye’nin on bir yıllık tablosu [gelen sağlık turisti sayısı](${VISITORS}) sayfasında, ülkelerin nasıl çalıştığı [dünyada sağlık turizmi](${WORLD}) sayfasında.` },
    cta: { title: 'Rakamı karara çevirelim', text: 'Hangi ülkeyi düşündüğünüzü ve neden seçtiğinizi yazın. Elinizdeki veriye birlikte bakalım.', button: 'Ön Görüşme Al' },
  },
  en: {
    ...EN,
    serviceName: 'Health tourism statistics',
    title: 'Health Tourism Statistics: Countries Compared',
    description: 'Official health tourism statistics from Turkey, South Korea, Malaysia and Great Britain, why they are hard to compare, and how to check a figure.',
    h1: 'What do health tourism statistics say?',
    lede: 'Many “market size” figures circulate online. We used only what official bodies publish and noted what each one counts.',
    answer: {
      title: 'Short answer',
      text: 'We found no single official figure for health tourists worldwide, because countries count different things. For 2025, South Korea reported 2,011,822 foreign patients, Turkey 1,398,580 health visitors and Malaysia about 1.8 million healthcare travellers. These figures are not suitable for a ranking.',
    },
    sections: [
      {
        id: 'ulkeler',
        title: 'What did official bodies report for 2025?',
        table: {
          head: ['Country', '2025 figure', 'What is counted?', 'Source'],
          rows: [
            ['South Korea', '2,011,822', 'Foreign patients', 'Medical Korea'],
            ['Malaysia', 'About 1.8 million', 'Healthcare travellers', 'Malaysia Healthcare'],
            ['Turkey', '1,398,580', 'People who came for health services', 'USHAŞ (via a news agency)'],
            ['Great Britain', 'About 463,000', 'Visits abroad for treatment', 'ONS'],
          ],
        },
        outro: 'The first three rows show arrivals; the last shows departures. The British figure counts visits, not people.',
      },
      {
        id: 'degisim',
        title: 'How did each country change?',
        table: {
          head: ['Country', '2024', '2025', 'Change'],
          rows: [
            ['South Korea', '1,170,467', '2,011,822', '+71.9%'],
            ['Malaysia', '1.6 million', 'About 1.8 million', 'Rounded figures, so we give no rate'],
            ['Turkey', '1,506,442', '1,398,580', '−7.2%'],
          ],
        },
        outro: 'The percentages are our own calculation. Comparing one country with its own past is more reliable than comparing two countries.',
      },
      {
        id: 'britanya',
        title: 'Where do people from Great Britain go for treatment?',
        table: {
          head: ['Country', 'Visits in 2025 (approx.)', 'Share'],
          rows: [
            ['Turkey', '203,000', '43.8%'],
            ['Poland', '54,000', '11.6%'],
            ['Romania', '46,000', '9.9%'],
            ['India', '19,000', '4.0%'],
          ],
        },
        outro: 'The ONS labels these “official statistics in development”. They include check-ups and dental care.',
      },
      {
        id: 'kontrol',
        title: 'What should you ask before trusting a figure?',
        steps: [
          ['Who published it?', 'Open the organisation’s own page. “According to an industry report” is not a source.'],
          ['What was counted?', 'People, visits, appointments and trips are not the same.'],
          ['Which year?', 'Is it a forecast or an actual figure?'],
          ['Who is included?', 'Does it count people who fell ill on holiday, or foreigners who live there?'],
          ['What does revenue cover?', 'Treatment only, or hotels and flights too?'],
        ],
        outro: 'If two of these have no answer, leave the figure out of your presentation or website.',
      },
    ],
    faq: [
      ['Where does Turkey rank in the world?', 'We cannot give a reliable rank. Countries count in different ways, and there is no shared official list behind claims such as “top three”.'],
      ['How large is the global market?', 'Estimates by research firms differ widely, and their methods are mostly behind paid reports. We cannot check them, so we give no figure.'],
      ['Why is Thailand not in the table?', 'We found no single official annual figure. Some numbers in circulation count people and others count hospital visits.'],
    ],
    sources: src('en', 'korea', 'malaysia', 'ushas', 'ajans', 'ons'),
    related: { title: 'What comes next', text: `See the eleven-year table for [health tourists visiting Turkey](${VISITORS}), or how different countries work in [health tourism worldwide](${WORLD}).` },
    cta: { title: 'Let us turn figures into a decision', text: 'Tell us which country you have in mind and why. We will look at your data together.', button: 'Request a Consultation' },
  },
};

const WORLD_GUIDE = {
  path: WORLD,
  tr: {
    ...TR,
    serviceName: 'Dünyada sağlık turizmi rehberi',
    title: 'Dünyada Sağlık Turizmi: Ülkeler Nasıl Çalışıyor?',
    description: 'Dünyada sağlık turizmi nasıl işliyor? Hastalar neden başka ülkeye gidiyor, Güney Kore, Malezya ve Türkiye ne yapıyor, klinik ne öğrenebilir?',
    h1: 'Dünyada sağlık turizmi nasıl işliyor?',
    lede: 'Hastanın ülke değiştirmesinin nedeni her yerde benzer. Ülkeleri ayıran, bu işi kimin düzenlediği ve hastaya bilgiyi kimin verdiğidir.',
    answer: {
      title: 'Kısa cevap',
      text: 'Hastalar genellikle fiyat, bekleme süresi, istedikleri tedaviye ulaşma veya kendi dillerinde hizmet için başka ülkeye gider. Güney Kore ve Malezya’da tanıtımı ülke çapında tek marka taşır. Türkiye’de yetki belgesi zorunludur ve tanıtım HealthTürkiye markasıyla desteklenir. Klinik için asıl rakip çoğu zaman hastanın kendi ülkesidir.',
    },
    sections: [
      {
        id: 'neden',
        title: 'Hasta neden başka ülkeye gider?',
        table: {
          head: ['Neden', 'Hastanın sorusu', 'Kliniğin göstermesi gereken'],
          rows: [
            ['Fiyat', 'Toplamda ne ödeyeceğim?', 'Yol ve konaklama dahil örnek hesap'],
            ['Bekleme', 'Ne zaman başlayabilirim?', 'Gerçek randevu takvimi'],
            ['Tedaviye ulaşma', 'Bunu kim yapıyor?', 'Hekimin adı ve deneyimi'],
            ['Dil ve yakınlık', 'Beni anlayacaklar mı?', 'O dili konuşan çalışan'],
            ['Gizlilik', 'Bilgim kimde kalacak?', 'Kayıt ve paylaşım kuralı'],
          ],
        },
      },
      {
        id: 'modeller',
        title: 'Üç ülke bu işi nasıl düzenliyor?',
        items: [
          ['Güney Kore', 'Medical Korea adıyla tek tanıtım çatısı var. 2009’dan beri yabancı hasta sayısını yıl yıl ve ülke ülke yayımlıyor. 2025’te en çok hasta Çin ve Japonya’dan geldi.'],
          ['Malezya', 'Malaysia Healthcare markası hastaneleri tek yerde topluyor. 2025 için 3,35 milyar ringgit sağlık yolcusu geliri bildirdi.'],
          ['Türkiye', 'Sağlık tesisine Bakanlık, aracı kuruluşa USHAŞ yetki belgesi veriyor. Yönetmelik, belgeli kuruluşların tanıtımının HealthTürkiye markasıyla desteklenmesini öngörüyor.'],
        ],
        outro: 'Üç ülkede de hasta, ülke markasını görse bile kararını tek bir hekim ve klinik üzerinden verir.',
      },
      {
        id: 'ders',
        title: 'Türkiye’deki klinik bundan ne öğrenebilir?',
        bullets: [
          'Hasta kaynağınızı ülke ülke kaydedin. Kore bunu ülke ölçeğinde yapıyor, siz klinik ölçeğinde yapabilirsiniz.',
          'Ülke tanıtımına güvenip kendi sayfanızı boş bırakmayın.',
          'Fiyatı tek üstünlük olarak anlatmayın; daha ucuz bir yer her zaman çıkar.',
          'Dönüş sonrası takibi görünür yapın. Uzaktan gelen hastanın en büyük kaygısı budur.',
        ],
      },
      {
        id: 'rakip',
        title: 'Rakibi doğru yerde aramak',
        table: {
          head: ['Hasta kiminle kıyaslar?', 'Ne zaman?', 'Cevabınız ne olmalı?'],
          rows: [
            ['Kendi ülkesindeki hekimle', 'İlk araştırmada', 'Yolculuğun neye değeceğini açık yazın'],
            ['Başka ülkedeki klinikle', 'Fiyat isterken', 'Aynı kalemleri karşılaştırabileceği teklif verin'],
            ['Aynı şehirdeki klinikle', 'Karar verirken', 'Hekimi, takibi ve sorumlu kişiyi gösterin'],
            ['Hiç tedavi olmamakla', 'Her aşamada', 'Baskı yapmayın, süre tanıyın'],
          ],
        },
        outro: `Pazarları tek tek görmek için [hedef ülkeler](${MARKETS}) sayfasına bakın.`,
      },
    ],
    faq: [
      ['Sağlık turizminde lider ülke hangisi?', `Ortak bir ölçü olmadığı için tek bir lider söylenemez. Rakamları ve farklarını [istatistikler](${STATS}) sayfasında yan yana koyduk.`],
      ['Klinik kaç ülkede tanıtım yapmalı?', 'Başlangıçta bir. Aynı ekip, aynı dil ve ölçülebilir bir bütçeyle ilerlemek daha kolaydır.'],
      ['Yakın ülke mi, uzak ülke mi seçilmeli?', 'Birden fazla ziyaret gereken tedavide yakınlık önemlidir. Tek ziyarette dil ve uçuş sayısı daha belirleyici olabilir.'],
    ],
    sources: src('tr', 'korea', 'malaysia', 'reg'),
    related: { title: 'Bundan sonra', text: `Ülke seçimini adım adım yapmak için [hedef ülke seçimi](${TARGET}) rehberine geçin.` },
    cta: { title: 'İlk ülkenizi birlikte seçelim', text: 'Tedavinizi, konuştuğunuz dilleri ve bugüne kadar hasta gelen ülkeleri yazın.', button: 'Ön Görüşme Al' },
  },
  en: {
    ...EN,
    serviceName: 'Health tourism worldwide',
    title: 'Health Tourism Worldwide: How Countries Work',
    description: 'How health tourism works around the world: why patients travel, what South Korea, Malaysia and Turkey do, and what a clinic can learn from them.',
    h1: 'How does health tourism work around the world?',
    lede: 'Patients travel for similar reasons everywhere. What differs is who organises the sector and who gives patients information.',
    answer: {
      title: 'Short answer',
      text: 'Patients usually travel because of price, waiting times, access to a treatment or service in their own language. South Korea and Malaysia promote the sector under one national brand. Turkey requires an authorisation and supports promotion through the HealthTürkiye brand. For a clinic, the real competitor is often the patient’s home country.',
    },
    sections: [
      {
        id: 'neden',
        title: 'Why do patients go abroad?',
        table: {
          head: ['Reason', 'The patient’s question', 'What the clinic should show'],
          rows: [
            ['Price', 'What will I pay in total?', 'A sample calculation with travel and stay'],
            ['Waiting time', 'When can I start?', 'A real appointment calendar'],
            ['Access to treatment', 'Who does this?', 'The physician’s name and experience'],
            ['Language and distance', 'Will they understand me?', 'Staff who speak the language'],
            ['Privacy', 'Who will hold my data?', 'Rules on records and sharing'],
          ],
        },
      },
      {
        id: 'modeller',
        title: 'How do three countries organise it?',
        items: [
          ['South Korea', 'Promotion runs under one name, Medical Korea. It has published foreign patient numbers by year and country since 2009. In 2025 most patients came from China and Japan.'],
          ['Malaysia', 'The Malaysia Healthcare brand brings hospitals together in one place. It reported RM3.35 billion in healthcare traveller revenue for 2025.'],
          ['Turkey', 'The Ministry authorises health facilities and USHAŞ authorises facilitators. The regulation provides for promotion of authorised institutions through the HealthTürkiye brand.'],
        ],
        outro: 'In all three, patients may see the national brand but decide on one physician and one clinic.',
      },
      {
        id: 'ders',
        title: 'What can a clinic in Turkey learn?',
        bullets: [
          'Record where patients come from, country by country. Korea does it nationally; you can do it for your clinic.',
          'Do not rely on national promotion and leave your own pages empty.',
          'Do not make price your only advantage. Somewhere cheaper always appears.',
          'Make follow-up after the return visible. It is the main worry for patients who travel far.',
        ],
      },
      {
        id: 'rakip',
        title: 'Looking for competitors in the right place',
        table: {
          head: ['Who do patients compare you with?', 'When?', 'What should you answer?'],
          rows: [
            ['A physician at home', 'In early research', 'Explain clearly what makes the journey worthwhile'],
            ['A clinic in another country', 'When asking for prices', 'Give a quote whose items can be compared'],
            ['A clinic in the same city', 'When deciding', 'Show the physician, the follow-up and the contact person'],
            ['Having no treatment at all', 'At every stage', 'Do not press; give them time'],
          ],
        },
        outro: `See our [target markets](${MARKETS}) page for individual countries.`,
      },
    ],
    faq: [
      ['Which country leads in health tourism?', `There is no shared measure, so no single leader can be named. We put the figures and their differences side by side in our [statistics](${STATS}).`],
      ['In how many countries should a clinic promote itself?', 'One to begin with. It is easier with one team, one language and a budget you can measure.'],
      ['Should we choose a nearby or a distant country?', 'Distance matters when a treatment needs several visits. For a single visit, language and the number of flights may matter more.'],
    ],
    sources: src('en', 'korea', 'malaysia', 'reg'),
    related: { title: 'What comes next', text: `Our guide to choosing a [target country](${TARGET}) takes you through the decision step by step.` },
    cta: { title: 'Let us choose your first country together', text: 'Tell us your treatment, the languages you speak and where patients have come from so far.', button: 'Request a Consultation' },
  },
};

const DIFFERENCE_GUIDE = {
  path: DIFFERENCE,
  tr: {
    ...TR, updated: '2026-12-30',
    serviceName: 'Acenta ve aracı kuruluş farkı',
    title: 'Seyahat Acentası ile Aracı Kuruluş Farkı Nedir?',
    description: 'Seyahat acentası ile sağlık turizmi aracı kuruluşu arasındaki fark: hangi belge ne için gerekir, kim neyi yapabilir, klinik neyi kontrol etmeli?',
    h1: 'Seyahat acentası ile sağlık turizmi aracı kuruluşu arasındaki fark nedir?',
    lede: 'İkisine de günlük dilde “acenta” deniyor. Oysa belgeleri, izin aldıkları kurum ve yapabildikleri iş farklıdır.',
    answer: {
      title: 'Kısa cevap',
      text: 'Seyahat acentası, Kültür ve Turizm Bakanlığı’ndan aldığı işletme belgesiyle konaklama, ulaşım ve tur satar. Aracı kuruluş ise USHAŞ’tan aldığı yetki belgesiyle sağlık turistine danışmanlık ve organizasyon hizmeti verir. Biri diğerinin yerine geçmez; bir şirket iki belgeyi birden taşıyabilir.',
    },
    sections: [
      {
        id: 'tablo',
        title: 'İki belge yan yana',
        table: {
          head: ['Soru', 'Seyahat acentası', 'Aracı kuruluş'],
          rows: [
            ['Belgeyi kim verir?', 'Kültür ve Turizm Bakanlığı', 'USHAŞ'],
            ['Dayanak', '1618 sayılı Kanun', '2025 tarihli sağlık turizmi yönetmeliği'],
            ['Asıl işi', 'Konaklama, ulaşım, tur', 'Hasta danışmanlığı ve tesisle organizasyon'],
            ['Hastayı kliniğe yönlendirme', 'Tek başına bu belgeyle yapamaz', 'Yapabilir'],
            ['Otel ve transfer', 'Doğrudan satar', 'Yetkili seyahat acentası üzerinden yapar'],
            ['Tedavi kararı', 'Veremez', 'Veremez'],
          ],
        },
        outro: 'Bu tablo iki mevzuatın özetidir. Kendi durumunuz için USHAŞ’a, TÜRSAB’a veya hukuk danışmanınıza sorun.',
      },
      {
        id: 'senaryo',
        title: 'Hangi durumda hangi belge gerekir?',
        table: {
          head: ['Yapılan iş', 'Gereken'],
          rows: [
            ['Yalnız otel ve uçak satmak', 'Seyahat acentası belgesi'],
            ['Hastayı klinikle eşleştirip geliş planını yapmak', 'Aracı kuruluş yetki belgesi'],
            ['Hem hastayı yönlendirmek hem oteli kendisi satmak', 'İki belge birden'],
            ['Hastayı yönlendirip oteli başkasına bırakmak', 'Aracı kuruluş belgesi ve yetkili bir seyahat acentasıyla çalışma'],
            ['Kliniğin reklamını yapmak', 'Yalnız kuruma hizmet veriyorsa bu iki belge aranmaz'],
          ],
        },
      },
      {
        id: 'kontrol',
        title: 'Klinik anlaşmadan önce neyi kontrol etmeli?',
        steps: [
          ['Unvanı alın', 'Marka adı yetmez. Belgedeki ticari unvanı isteyin.'],
          ['Belgeyi listeden doğrulayın', 'Aracı kuruluş için USHAŞ’ın, seyahat acentası için TÜRSAB’ın kaydına bakın.'],
          ['Şubeyi sorun', 'Aracı kuruluşun belgesi şubelerini de kapsar. Görüştüğünüz şubenin gerçekten o şirkete ait olduğunu sicil kaydından kontrol edin.'],
          ['Teklifi okuyun', 'Tedavi, konaklama ve danışmanlık ayrı kalemlerde mi?'],
          ['Sözleşmeye yazın', 'Belge askıya alınırsa iş birliği ne olacak?'],
        ],
        outro: `Yetkisi olmayan aracıyla çalışan tesis de yaptırımla karşılaşır. Ayrıntısı [aracı kurumlar ve iş birliği](${PARTNERS}) sayfasında.`,
      },
      {
        id: 'karisiklik',
        title: 'En çok karıştırılan üç nokta',
        items: [
          ['“TÜRSAB üyesiyiz, sağlık turizmi de yapıyoruz”', 'Üyelik seyahat acentalığını gösterir. Hasta organizasyonu için ayrıca aracı kuruluş belgesi gerekir.'],
          ['“Belgemiz var, tedaviyi de biz planlıyoruz”', 'Tedavi planı hekimindir. Aracı kuruluş belgeleri iletir.'],
          ['“Kliniğin belgesi bize de yeter”', 'Yetmez. Yetki belgesi devredilemez ve başka şirketi kapsamaz.'],
        ],
      },
    ],
    faq: [
      ['Aracı kuruluş uçak bileti ve otel satabilir mi?', 'Konaklama, ulaşım ve transferi yetkili seyahat acentası aracılığıyla yapar. Kendisi de yetkili seyahat acentasıysa doğrudan yürütebilir.'],
      ['Serbest çalışan biri hasta yönlendirebilir mi?', 'Yönetmelik, sağlık tesisinin aracılık hizmetini yetki belgesi olmayan kişi veya kuruluştan almasını yasaklar.'],
      ['Seyahat acentası belgesi devredilebilir mi?', '1618 sayılı Kanun, Bakanlık izniyle işletme belgesinin başka bir tüzel kişiye devrine imkân verir. Sağlık turizmi yetki belgesi ise devredilemez.'],
    ],
    sources: src('tr', 'reg', 'law'),
    related: { title: 'Bundan sonra', text: `Seyahat acentasıysanız geçiş adımları [seyahat acentaları için sağlık turizmi](${TRAVEL}) sayfasında. Belge başvurusu için [aracı kuruluş yetki belgesi](${FACILITATOR_CERT}) rehberine bakın. Çalışacağınız firmayı listeden doğrulamak için [sağlık turizmi yapan acentalar](/blog/turkiyede-saglik-turizmi-yapan-acentalar) yazısındaki adımları izleyin.` },
    cta: { title: 'İş bölümünüzü birlikte netleştirelim', text: 'Klinik, acenta veya aracı kuruluş olduğunuzu ve bugün hangi işi yaptığınızı yazın.', button: 'Ön Görüşme Al' },
  },
  en: {
    ...EN, updated: '2026-12-30',
    serviceName: 'Travel agency or health tourism facilitator',
    title: 'Travel Agency or Health Tourism Facilitator?',
    description: 'How a travel agency differs from a health tourism facilitator in Turkey: which document covers what, who may do which job and what clinics should check.',
    h1: 'How does a travel agency differ from a health tourism facilitator in Turkey?',
    lede: 'People call both of them “agencies”. Their documents, the bodies that issue them and the work they may do are different.',
    answer: {
      title: 'Short answer',
      text: 'A travel agency sells accommodation, transport and tours under a licence from the Ministry of Culture and Tourism. A facilitator advises health tourists and organises their visit under an authorisation from USHAŞ. One does not replace the other, but a company can hold both.',
    },
    sections: [
      {
        id: 'tablo',
        title: 'The two documents side by side',
        table: {
          head: ['Question', 'Travel agency', 'Facilitator'],
          rows: [
            ['Who issues it?', 'Ministry of Culture and Tourism', 'USHAŞ'],
            ['Legal basis', 'Law no. 1618', 'The 2025 health tourism regulation'],
            ['Main work', 'Accommodation, transport, tours', 'Advising patients and organising with facilities'],
            ['Referring patients to a clinic', 'Not with this licence alone', 'Yes'],
            ['Hotels and transfers', 'Sells them directly', 'Works through a licensed travel agency'],
            ['Treatment decisions', 'No', 'No'],
          ],
        },
        outro: 'This table summarises two sets of rules. For your own case, ask USHAŞ, the travel agencies association TÜRSAB or your legal adviser.',
      },
      {
        id: 'senaryo',
        title: 'Which document do you need, and when?',
        table: {
          head: ['Work', 'What you need'],
          rows: [
            ['Selling only hotels and flights', 'Travel agency licence'],
            ['Matching patients with a clinic and planning their arrival', 'Facilitator authorisation'],
            ['Referring patients and selling the hotel yourself', 'Both documents'],
            ['Referring patients and leaving the hotel to others', 'Facilitator authorisation and a licensed travel agency as partner'],
            ['Advertising a clinic', 'Neither, if you only serve the institution'],
          ],
        },
      },
      {
        id: 'kontrol',
        title: 'What should a clinic check before signing?',
        steps: [
          ['Get the legal name', 'A brand name is not enough. Ask for the title on the document.'],
          ['Verify it on the list', 'Check USHAŞ for facilitators and TÜRSAB for travel agencies.'],
          ['Ask about branches', 'A facilitator’s authorisation also covers its branches. Check in the trade registry that the branch really belongs to that company.'],
          ['Read the quote', 'Are treatment, accommodation and advice separate items?'],
          ['Put it in the contract', 'What happens if the authorisation is suspended?'],
        ],
        outro: `A facility that works with an unauthorised facilitator also faces sanctions. See [facilitators and cooperation](${PARTNERS}) for details.`,
      },
      {
        id: 'karisiklik',
        title: 'Three common misunderstandings',
        items: [
          ['“We are TÜRSAB members, so we do health tourism too”', 'Membership shows that you are a travel agency. Organising patients also requires a facilitator authorisation.'],
          ['“We are authorised, so we plan the treatment”', 'The treatment plan belongs to the physician. A facilitator passes on documents.'],
          ['“The clinic’s authorisation covers us”', 'It does not. An authorisation cannot be transferred and does not cover another company.'],
        ],
      },
    ],
    faq: [
      ['Can a facilitator sell flights and hotels?', 'It arranges accommodation, travel and transfers through a licensed travel agency. If it holds that licence itself, it can do so directly.'],
      ['Can a freelancer refer patients?', 'The regulation bars health facilities from buying facilitation services from people or companies without an authorisation.'],
      ['Can a travel agency licence be transferred?', 'Law no. 1618 allows a licence to pass to another legal entity with the Ministry’s permission. A health tourism authorisation cannot be transferred.'],
    ],
    sources: src('en', 'reg', 'law'),
    related: { title: 'What comes next', text: `If you run a travel agency, see [health tourism for travel agencies](${TRAVEL}). To apply, read our guide to the [facilitator authorisation](${FACILITATOR_CERT}). To check a company against the official list, follow the steps in [agencies working in health tourism](/blog/turkiyede-saglik-turizmi-yapan-acentalar).` },
    cta: { title: 'Let us clarify who does what', text: 'Tell us whether you are a clinic, an agency or a facilitator, and what you do today.', button: 'Request a Consultation' },
  },
};

const TRAVEL_GUIDE = {
  path: TRAVEL,
  tr: {
    ...TR, updated: '2026-12-30',
    serviceName: 'Seyahat acentaları için sağlık turizmi rehberi',
    title: 'Seyahat Acentaları Sağlık Turizmine Nasıl Girer?',
    description: 'Seyahat acentaları için sağlık turizmi: ortak olarak mı, aracı kuruluş olarak mı çalışmalı? Gereken hazırlık, ekip, riskler ve ilk 90 gün planı.',
    h1: 'Seyahat acentası sağlık turizmine nasıl girer?',
    lede: 'Otel ve transferi zaten biliyorsunuz. Yeni olan, müşterinizin artık hasta olması ve planın hekime göre değişmesidir.',
    answer: {
      title: 'Kısa cevap',
      text: 'Seyahat acentasının iki yolu var. Birincisi, yetkili bir aracı kuruluşa veya kliniğe konaklama ve transfer hizmeti vermektir. İkincisi, USHAŞ’tan aracı kuruluş yetki belgesi alıp hastayı kendisi karşılamaktır. İlk yol daha az hazırlık ister; ikincisi en az iki dilde kesintisiz çağrı altyapısı ve kayıtlı personel gerektirir.',
    },
    sections: [
      {
        id: 'yollar',
        title: 'İki yoldan hangisi size uygun?',
        table: {
          head: ['Soru', 'Hizmet ortağı olmak', 'Aracı kuruluş olmak'],
          rows: [
            ['Ne satarsınız?', 'Konaklama, ulaşım, transfer', 'Danışmanlık ve bütün organizasyon'],
            ['Hastayla kim konuşur?', 'Klinik veya aracı kuruluş', 'Siz'],
            ['Ek belge', 'Hasta yönlendirmiyorsanız aranmaz', 'USHAŞ yetki belgesi'],
            ['Çağrı', 'Normal mesainiz ve acil hat', 'En az iki yabancı dilde 7 gün 24 saat'],
            ['Sorumluluk', 'Sattığınız seyahat hizmeti', 'Verdiğiniz bütün aracılık hizmeti'],
            ['Ne zaman uygun?', 'Denemek istiyorsanız', 'Düzenli hasta ve ayrı ekip varsa'],
          ],
        },
      },
      {
        id: 'fark',
        title: 'Hasta yolculuğu normal turdan nasıl ayrılır?',
        items: [
          ['Tarih değişir', 'Hekim muayeneden sonra planı uzatabilir. Değiştirilebilir bilet ve oda seçin.'],
          ['Otel konumu önemlidir', 'Manzara değil, kliniğe uzaklık ve asansör sorulur.'],
          ['Transfer bir hizmetten fazlasıdır', 'İşlemden çıkan kişi beklememeli, araçta rahat oturabilmelidir.'],
          ['Gezi programı en sona yazılır', 'Hangi gün gezilebileceğini hekim söyler.'],
          ['Bilgi hassastır', 'Şoför ve otel, hastanın hangi tedaviyi gördüğünü bilmek zorunda değildir.'],
        ],
      },
      {
        id: 'plan',
        title: 'İlk 90 günde ne yapılır?',
        steps: [
          ['İlk 30 gün: tek ortak', 'Yetki belgesini doğruladığınız tek bir klinik veya aracı kuruluş seçin. İş bölümünü yazıya dökün.'],
          ['31–60. gün: tek paket', 'Kliniğe yakın iki otel, esnek iptal koşulu ve gece ulaşılacak bir kişi belirleyin.'],
          ['61–90. gün: ölçüm', 'Kaç yolculuk yaptınız, kaçında tarih değişti, hangi soru en çok geldi?'],
          ['Sonunda karar', 'Düzenli iş geldiyse aracı kuruluş belgesini değerlendirin. Gelmediyse hizmet ortağı olarak kalın.'],
        ],
        outro: `Başvuru koşulları için [aracı kuruluş yetki belgesi](${FACILITATOR_CERT}) rehberine bakın.`,
      },
      {
        id: 'risk',
        title: 'Nelerden uzak durmalı?',
        bullets: [
          'Belgesiz hasta yönlendirip klinikten komisyon almak',
          'Sitede tedavi sonucu veya başarı oranı vaat etmek',
          'Hastanın raporunu WhatsApp grubunda paylaşmak',
          'Tedavi bedelini tur fiyatının içinde göstermemek',
          'Hekim onayı olmadan dönüş uçağını kesinleştirmek',
        ],
        outro: `Tanıtımda hangi ifadelerin sorun çıkardığını [reklam mevzuatı](${RULES}) yazısında anlattık.`,
      },
    ],
    faq: [
      ['Seyahat acentası belgemiz sağlık turizmi için yeterli mi?', `Yalnız seyahat hizmeti satıyorsanız evet. Hastayı tesisle buluşturuyorsanız aracı kuruluş belgesi gerekir. İki belgenin farkı [burada](${DIFFERENCE}).`],
      ['Klinikle komisyonla mı çalışmalıyız?', 'Hizmetinizin bedelini açık bir kalem olarak yazmak daha güvenlidir. Hasta yönlendirme karşılığı ödeme için önce hukuk danışmanınıza sorun.'],
      ['Sağlık turizmi için ayrı site açmalı mıyız?', 'Yurt dışına sağlık turizmi tanıtımı ayrı bir site veya sosyal medya hesabı ister. Aracı kuruluşun internet adresi ticari unvanını veya işletme adını taşımalı, yetki belgesi de yayımlanmalıdır. Tur satışından ayrı bir bölüm de hastanın işini kolaylaştırır.'],
    ],
    sources: src('tr', 'reg', 'law'),
    related: { title: 'Bundan sonra', text: `Bir aracı kuruluşun günlük işini [sağlık turizmi acentaları](${AGENCIES}) sayfasında, tanıtımını [aracı kuruluş pazarlama](${FACILITATOR_MARKETING}) sayfasında bulabilirsiniz.` },
    cta: { title: 'Acentanız için ilk adımı konuşalım', text: 'Belgenizi, çalıştığınız ülkeleri ve bugün bir klinikle iş yapıp yapmadığınızı yazın.', button: 'Ön Görüşme Al' },
  },
  en: {
    ...EN, updated: '2026-12-30',
    serviceName: 'Health tourism for travel agencies',
    title: 'Health Tourism for Travel Agencies in Turkey',
    description: 'Health tourism for travel agencies in Turkey: work as a partner or become an authorised facilitator? Preparation, staff, risks and a 90-day plan.',
    h1: 'How can a travel agency enter health tourism?',
    lede: 'You already know hotels and transfers. What is new is that your customer is now a patient and the plan follows the physician.',
    answer: {
      title: 'Short answer',
      text: 'A travel agency has two options. It can provide accommodation and transfers to an authorised facilitator or clinic. Or it can obtain a facilitator authorisation from USHAŞ and deal with patients itself. The first needs less preparation. The second requires round-the-clock call handling in at least two foreign languages and registered staff.',
    },
    sections: [
      {
        id: 'yollar',
        title: 'Which of the two suits you?',
        table: {
          head: ['Question', 'Service partner', 'Facilitator'],
          rows: [
            ['What do you sell?', 'Accommodation, travel, transfers', 'Advice and the whole organisation'],
            ['Who talks to the patient?', 'The clinic or facilitator', 'You'],
            ['Extra document', 'Not needed if you do not refer patients', 'USHAŞ authorisation'],
            ['Calls', 'Normal hours and an emergency line', '24/7 in at least two foreign languages'],
            ['Liability', 'The travel service you sell', 'The whole facilitation service'],
            ['When does it fit?', 'If you want to try it', 'If you have regular patients and a separate team'],
          ],
        },
      },
      {
        id: 'fark',
        title: 'How does a patient’s trip differ from a tour?',
        items: [
          ['Dates change', 'The physician may extend the plan after the examination. Choose flexible tickets and rooms.'],
          ['Location matters', 'People ask about distance to the clinic and a lift, not the view.'],
          ['A transfer is more than a ride', 'Someone leaving a procedure should not wait and must be able to sit comfortably.'],
          ['Sightseeing comes last', 'The physician says which days are suitable.'],
          ['Information is sensitive', 'Drivers and hotels do not need to know what treatment a guest is having.'],
        ],
      },
      {
        id: 'plan',
        title: 'What should you do in the first 90 days?',
        steps: [
          ['First 30 days: one partner', 'Choose one clinic or facilitator whose authorisation you have verified. Write down who does what.'],
          ['Days 31–60: one package', 'Pick two hotels near the clinic, flexible cancellation terms and a person to call at night.'],
          ['Days 61–90: measure', 'How many trips did you run, how often did dates change and what did people ask most?'],
          ['Then decide', 'If work is regular, consider the facilitator authorisation. If not, stay a service partner.'],
        ],
        outro: `See our guide to the [facilitator authorisation](${FACILITATOR_CERT}) for the requirements.`,
      },
      {
        id: 'risk',
        title: 'What should you avoid?',
        bullets: [
          'Referring patients without an authorisation and taking commission from the clinic',
          'Promising results or success rates on your website',
          'Sharing a patient’s report in a WhatsApp group',
          'Hiding the treatment cost inside the tour price',
          'Fixing the return flight without the physician’s approval',
        ],
        outro: `Our guide to the [advertising rules](${RULES}) explains which wording causes problems.`,
      },
    ],
    faq: [
      ['Is our travel agency licence enough?', `Yes, if you only sell travel services. If you connect patients with a facility, you need a facilitator authorisation. See [how the two differ](${DIFFERENCE}).`],
      ['Should we work with the clinic on commission?', 'It is safer to show the price of your service as a clear item. Ask your legal adviser before accepting payment for referrals.'],
      ['Do we need a separate website?', 'Promoting health tourism abroad requires a separate website or social media account. A facilitator’s web address must carry its trade or business name, and the authorisation must be published. A section separate from tours also helps patients.'],
    ],
    sources: src('en', 'reg', 'law'),
    related: { title: 'What comes next', text: `See the daily work of a facilitator in [health tourism agencies](${AGENCIES}) and its promotion in [facilitator marketing](${FACILITATOR_MARKETING}).` },
    cta: { title: 'Let us discuss your first step', text: 'Tell us which licence you hold, which countries you serve and whether you already work with a clinic.', button: 'Request a Consultation' },
  },
};

const LAW_GUIDE = {
  path: LAW,
  tr: {
    ...TR, updated: '2026-12-30',
    serviceName: 'Sağlık turizmi hukuku rehberi',
    title: 'Sağlık Turizmi Hukuku: Hasta Hakları ve Sorumluluk',
    description: 'Sağlık turizmi hukuku klinikte neyi değiştirir? Hasta hakları, anlaşılır onam, kayıt ve gizlilik, sorumluluk, şikâyet ve sözleşme kontrol listesi.',
    h1: 'Sağlık turizmi hukuku klinikte neyi değiştirir?',
    lede: 'Yabancı hastayla sorun çoğu zaman tedaviden değil, anlaşılmayan bir belgeden veya yazılmamış bir koşuldan çıkar.',
    answer: {
      title: 'Kısa cevap',
      text: 'Sağlık turizmi hukuku tek bir kanun değildir. Sağlık turizmi yönetmeliği, Hasta Hakları Yönetmeliği, kişisel veri ve tanıtım kuralları birlikte uygulanır. Klinik için dört iş öne çıkar: hastayı anlayacağı biçimde bilgilendirmek, rızasını almak, kaydını korumak ve sorumluluğu yazılı paylaşmak.',
    },
    sections: [
      {
        id: 'kurallar',
        title: 'Hangi konu hangi kurala bağlı?',
        table: {
          head: ['Konu', 'Dayanak', 'Klinikteki karşılığı'],
          rows: [
            ['Yurt dışından hasta kabulü', 'Sağlık turizmi yönetmeliği', 'Yetki belgesi, birim, Portal kaydı'],
            ['Bilgilendirme ve rıza', 'Hasta Hakları Yönetmeliği', 'Sözlü anlatım ve onam formu'],
            ['Hasta kaydı', 'Hasta hakları ve [KVKK](/blog/saglik-turizminde-kvkk-gdpr)', 'Erişim sınırı, kopya verme'],
            ['Tanıtım', 'Tanıtım ve bilgilendirme yönetmeliği', 'Site, reklam, sosyal medya'],
            ['Denetim', 'Sağlık hizmetlerinin denetimi yönetmeliği', 'Yıllık öz denetim, savunma süresi'],
            ['Konaklama ve ulaşım', '1618 sayılı Kanun', 'Yetkili seyahat acentası'],
          ],
        },
        outro: `Sağlık turizmi yönetmeliğini [madde madde](${REG_GUIDE}), tanıtım kurallarını [reklam mevzuatı](${RULES}) yazısında anlattık.`,
      },
      {
        id: 'bilgilendirme',
        title: 'Hastaya neler anlatılmalı?',
        intro: 'Hasta Hakları Yönetmeliği’nin 15. maddesi bilgilendirmenin içeriğini sayar. Yabancı hasta için de aynı liste geçerlidir:',
        bullets: [
          'Sorunun olası nedenleri ve nasıl ilerleyeceği',
          'İşlemi kimin, nerede, nasıl yapacağı ve tahmini süresi',
          'Diğer seçenekler, faydaları ve riskleri',
          'Olası komplikasyonlar',
          'Tedaviyi reddederse ne olabileceği',
          'Kullanılacak ilaçların önemli özellikleri',
          'Gerektiğinde aynı konuda yardıma nasıl ulaşacağı',
        ],
        outro: 'Yönetmelik bilginin sade ve hastanın anlayacağı şekilde verilmesini ister. İşlemi yapacak sağlık çalışanı sözlü olarak anlatır; imzalı form bunun yerine geçmez.',
      },
      {
        id: 'onam',
        title: 'Yabancı hastada onam nasıl alınır?',
        steps: [
          ['Dili belirleyin', 'Hasta hangi dilde rahat okuyor ve konuşuyor? Varsaymayın, sorun.'],
          ['Tercümanı kaydedin', 'Tercümanın adını ve hangi dilde çeviri yaptığını dosyaya yazın.'],
          ['Zaman verin', 'Formu işlem günü değil, daha önce gönderin.'],
          ['Anladığını kontrol edin', 'Hastadan planı kendi cümlesiyle anlatmasını isteyin.'],
          ['Plan değişirse yenileyin', 'Müdahale, verilen rızanın sınırları içinde kalmalıdır. Farklı bir işlem için yeniden konuşun.'],
        ],
        outro: 'Çeviri formu bir hukukçuya ve hekime okutun. Otomatik çeviriyle hazırlanan onam ciddi bir risktir.',
      },
      {
        id: 'sorumluluk',
        title: 'Kim neden sorumlu?',
        table: {
          head: ['Sorun', 'Önce bakılacak yer', 'Hazır olması gereken'],
          rows: [
            ['Tedaviyle ilgili şikâyet', 'Sağlık tesisi ve hekim', 'Dosya, onam, kontrol kaydı'],
            ['Otel veya transfer sorunu', 'Hizmeti satan acenta veya aracı kuruluş', 'Rezervasyon ve sözleşme'],
            ['Yanlış bilgi veya vaat', 'Bilgiyi veren taraf', 'Yazışmalar ve reklam metni'],
            ['Fiyat anlaşmazlığı', 'Teklifi veren taraf', 'Kalemli teklif ve fatura'],
          ],
        },
        outro: 'Yönetmelik tesisi ve aracı kuruluşu, sundukları hizmetin türüne göre sorumlu tutar. Hangi ülkenin mahkemesinin ve hukukunun uygulanacağı olaya göre değişir; bunu hukuk danışmanınız değerlendirmelidir.',
      },
      {
        id: 'sikayet',
        title: 'Hasta şikâyetinde yeni düzen ne getiriyor?',
        intro: 'Hasta Hakları Yönetmeliği 30 Aralık 2026’da değişti. Hasta hakları birimlerinin yerini hasta ve çalışan hakları iletişim birimleri alıyor.',
        table: {
          head: ['Konu', 'Yeni kural'],
          rows: [
            ['Birim kurması gerekenler', 'Hastane, ağız ve diş sağlığı tesisi, tıp merkezi ve poliklinik'],
            ['Birimi olmayan kuruluş', 'Başvuru ilçe sağlık müdürlüğüne veya toplum sağlığı merkezine yapılır'],
            ['Birimde çözülemeyen başvuru', 'Hastanın başvurusu komisyona veya ildeki kurula gider; 30 gün içinde karar verilir'],
            ['Karara itiraz', '10 gün içinde'],
            ['Uyum süresi', '30 Haziran 2027’ye kadar; Bakanlık altı ay uzatabilir'],
          ],
        },
        outro: 'Kuruluşun üst yöneticisi bu düzenden birinci derecede sorumludur. Başvurular gizlidir ve başvuran hastaya bu yüzden olumsuz davranılamaz.',
      },
      {
        id: 'denetim',
        title: '1 Ocak 2027’den sonra denetim nasıl işleyecek?',
        intro: 'Yeni denetim yönetmeliği sağlık tesislerini ve aracı kuruluşları kapsar. Hazırlık için bilmeniz gerekenler:',
        table: {
          head: ['Konu', 'Sağlık tesisi', 'Aracı kuruluş'],
          rows: [
            ['Öz denetim', 'Her yıl, en geç mayısın son haftasına kadar', 'Her yıl, en geç mayısın son haftasına kadar'],
            ['Olağan denetim', 'Yüksek riskte yılda en az bir; düşük riskte seçimle, en geç 36 ayda bir', 'Düşük riskte yılda en az bir, yüksek riskte en az iki'],
            ['Şikâyet veya basına yansıyan olay', 'Ayrıca denetim yapılabilir', 'Ayrıca denetim yapılabilir'],
            ['Site ve sosyal medya', 'Tanıtım yönetmeliğine göre denetlenir', 'Herkese açık içerik tarih ve görüntüyle tutanağa yazılır'],
            ['Yaptırımdan önce savunma', 'Yedi gün içinde', 'Yedi gün içinde'],
          ],
        },
        outro: 'Öz denetimde bulduğunuz eksik için yedi gün içinde düzeltme raporu yüklenir. Eksiği süresinde giderirseniz yaptırım uygulanmaz; hasta güvenliğini doğrudan tehlikeye atan ve suç duyurusu gerektiren durumlar bunun dışındadır. Yeni açılan kuruluş ilk öz denetimini altı ay içinde yapar. Risk puanının ayrıntılarını Bakanlık ayrı bir rehberle yayımlayacak.',
      },
      {
        id: 'liste',
        title: 'Sözleşme ve dosya kontrol listesi',
        bullets: [
          'Tarafların belgedeki ticari unvanı ve yetki belgesi bilgisi',
          'Tedavi, konaklama ve danışmanlık bedelinin ayrı yazılması',
          'Plan değişirse ve hasta vazgeçerse ne olacağı',
          'Dönüş sonrası kontrolün süresi ve yolu',
          'Şikâyetin nereye yazılacağı ve cevap süresi',
          'Hasta verisinin kimlerle, hangi amaçla paylaşılacağı',
        ],
      },
    ],
    faq: [
      ['Hasta kaydının kopyasını isteyebilir mi?', 'Evet. Hasta Hakları Yönetmeliği, hastanın dosyasını inceleyip bir suretini almasına izin verir (madde 16).'],
      ['Yabancı hasta şikâyetini nereye yapabilir?', 'Kurumun hasta ve çalışan hakları iletişim birimine, ildeki koordinatörlüğe veya Bakanlığın Hasta ve Çalışan Hakları Başvuru Sistemi’ne yazabilir (madde 42/Ç). Dava yolu da açıktır.'],
      ['Overseas hukuki danışmanlık veriyor mu?', 'Hayır. Biz tanıtım ve başvuru sürecinde çalışırız. Bu sayfa genel bilgidir; sözleşme ve onam metni için sağlık hukuku alanında çalışan bir avukata danışın.'],
    ],
    sources: src('tr', 'rights', 'rightsChange', 'inspection', 'reg', 'law'),
    related: { title: 'Bundan sonra', text: `Aracı kuruluşla sözleşmenin maddelerini [aracı kurumlar ve iş birliği](${PARTNERS}) sayfasında bulabilirsiniz.` },
    cta: { title: 'Sitenizdeki vaatleri birlikte okuyalım', text: 'Tedavi sayfanızı gönderin; yanlış anlaşılabilecek cümleleri işaretleyelim. Hukuki görüş için avukatınızla çalışın.', button: 'Ön Görüşme Al' },
  },
  en: {
    ...EN, updated: '2026-12-30',
    serviceName: 'Health tourism law in Turkey',
    title: 'Health Tourism Law in Turkey: Rights and Liability',
    description: 'What health tourism law changes for clinics in Turkey: patient rights, clear consent, records, privacy, liability, complaints and a checklist.',
    h1: 'What does health tourism law change for a clinic?',
    lede: 'Problems with patients from abroad often come not from the treatment but from a document they did not understand or a term nobody wrote down.',
    answer: {
      title: 'Short answer',
      text: 'Health tourism law is not a single act. The health tourism regulation, the Patient Rights Regulation, and the rules on personal data and promotion apply together. Four tasks matter most to a clinic: informing patients clearly, obtaining consent, protecting records and sharing liability in writing.',
    },
    sections: [
      {
        id: 'kurallar',
        title: 'Which rules cover what?',
        table: {
          head: ['Subject', 'Basis', 'In the clinic'],
          rows: [
            ['Accepting patients from abroad', 'Health tourism regulation', 'Authorisation, unit, Portal records'],
            ['Information and consent', 'Patient Rights Regulation', 'Spoken explanation and consent form'],
            ['Patient records', 'Patient rights and [data protection law](/blog/saglik-turizminde-kvkk-gdpr)', 'Limited access, providing copies'],
            ['Promotion', 'Regulation on promotion and information', 'Website, advertising, social media'],
            ['Inspection', 'Regulation on the inspection of health services', 'Yearly self-inspection, time to respond'],
            ['Accommodation and travel', 'Law no. 1618', 'A licensed travel agency'],
          ],
        },
        outro: `We explain the health tourism regulation [article by article](${REG_GUIDE}) and promotion in our guide to the [advertising rules](${RULES}).`,
      },
      {
        id: 'bilgilendirme',
        title: 'What must patients be told?',
        intro: 'Article 15 of the Patient Rights Regulation lists the content. The same list applies to patients from abroad:',
        bullets: [
          'Possible causes of the problem and how it may develop',
          'Who will carry out the procedure, where and how, and the estimated time',
          'Other options with their benefits and risks',
          'Possible complications',
          'What may happen if they refuse treatment',
          'Important properties of the medicines to be used',
          'How to get medical help on the same matter if needed',
        ],
        outro: 'The regulation asks for plain information that the patient can understand. The health professional who will carry out the procedure explains it in person; a signed form does not replace this.',
      },
      {
        id: 'onam',
        title: 'How do you obtain consent from a patient from abroad?',
        steps: [
          ['Establish the language', 'Which language does the patient read and speak comfortably? Ask rather than assume.'],
          ['Record the interpreter', 'Note the interpreter’s name and language in the file.'],
          ['Give time', 'Send the form in advance, not on the day.'],
          ['Check understanding', 'Ask the patient to describe the plan in their own words.'],
          ['Renew it if the plan changes', 'The procedure must stay within the consent given. Discuss a different procedure again.'],
        ],
        outro: 'Have a lawyer and a physician read the translated form. A consent form made by machine translation is a serious risk.',
      },
      {
        id: 'sorumluluk',
        title: 'Who is responsible for what?',
        table: {
          head: ['Problem', 'Where to look first', 'What to have ready'],
          rows: [
            ['Complaint about treatment', 'The facility and physician', 'File, consent and check-up records'],
            ['Hotel or transfer problem', 'The agency or facilitator that sold it', 'Booking and contract'],
            ['Wrong information or promise', 'Whoever gave it', 'Messages and advertising text'],
            ['Disagreement about price', 'Whoever issued the quote', 'Itemised quote and invoice'],
          ],
        },
        outro: 'The regulation makes the facility and the facilitator liable according to the type of service they provide. Which country’s courts and law apply depends on the case. Leave that to your legal adviser.',
      },
      {
        id: 'sikayet',
        title: 'What changes for patient complaints?',
        intro: 'The Patient Rights Regulation was amended on 30 December 2026. Patient rights units are being replaced by patient and staff rights communication units.',
        table: {
          head: ['Subject', 'New rule'],
          rows: [
            ['Who must set up a unit', 'Hospitals, oral and dental health facilities, medical centres and outpatient clinics (poliklinik)'],
            ['Institutions without a unit', 'Complaints go to the district health directorate or community health centre'],
            ['Complaints the unit cannot resolve', 'The patient’s complaint goes to the commission or the provincial board, which decides within 30 days'],
            ['Objecting to a decision', 'Within 10 days'],
            ['Time to comply', 'Until 30 June 2027; the Ministry may extend it by six months'],
          ],
        },
        outro: 'The institution’s top manager is primarily responsible for this system. Complaints are confidential, and patients must not be treated worse for making one.',
      },
      {
        id: 'denetim',
        title: 'How will inspections work from 1 January 2027?',
        intro: 'The new inspection regulation covers health facilities and facilitators. What to know as you prepare:',
        table: {
          head: ['Subject', 'Health facility', 'Facilitator'],
          rows: [
            ['Self-inspection', 'Every year, by the last week of May', 'Every year, by the last week of May'],
            ['Routine inspection', 'High risk: at least once a year. Low risk: by selection, at most 36 months apart', 'Low risk: at least once a year. High risk: at least twice'],
            ['Complaint or incident in the media', 'May lead to an extra inspection', 'May lead to an extra inspection'],
            ['Website and social media', 'Inspected under the promotion regulation', 'Public content is recorded with its date and a screenshot'],
            ['Defence before a penalty', 'Within seven days', 'Within seven days'],
          ],
        },
        outro: 'For a shortcoming found in self-inspection, a correction report is uploaded within seven days. If you fix it in time, no penalty applies, except where patient safety is directly endangered or a criminal complaint is required. New institutions carry out their first self-inspection within six months. The Ministry will publish the details of the risk score in a separate guide.',
      },
      {
        id: 'liste',
        title: 'Checklist for contracts and files',
        bullets: [
          'Legal names as on the documents, and authorisation details',
          'Separate prices for treatment, accommodation and advice',
          'What happens if the plan changes or the patient withdraws',
          'How long follow-up lasts and how it works',
          'Where to send complaints and how soon you reply',
          'Who receives patient data and for what purpose',
        ],
      },
    ],
    faq: [
      ['Can patients ask for a copy of their records?', 'Yes. The Patient Rights Regulation lets patients inspect their file and obtain a copy (article 16).'],
      ['Where can a patient from abroad complain?', 'They can write to the institution’s patient and staff rights communication unit, the provincial coordination office or the Ministry’s online complaint system for patients and staff (article 42/Ç). Legal action is also open to them.'],
      ['Does Overseas give legal advice?', 'No. We work on promotion and inquiries. This page is general information; consult a health lawyer about contracts and consent forms.'],
    ],
    sources: src('en', 'rights', 'rightsChange', 'inspection', 'reg', 'law'),
    related: { title: 'What comes next', text: `See what a contract with a facilitator should cover in [facilitators and cooperation](${PARTNERS}).` },
    cta: { title: 'Let us read the promises on your website', text: 'Send us a treatment page, and we will mark sentences that may be misunderstood. For legal advice, work with your lawyer.', button: 'Request a Consultation' },
  },
};

export const MARKET_GUIDES = [VISITORS_GUIDE, STATS_GUIDE, WORLD_GUIDE, DIFFERENCE_GUIDE, TRAVEL_GUIDE, LAW_GUIDE];
