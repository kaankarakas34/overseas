// Branş, ülke ve şehir sayfalarındaki kaynaklı veri tabloları (24.12.2026'da asıl kaynaklarından okundu).
// Kaynağı gösterilemeyen rakam eklenmez. Kaynak güncellenince satırlar ve okuma tarihi birlikte değiştirilir.
// USHAŞ: 2019-2024 kişi ve gelir (TÜİK). ONS: 2025 tıbbi seyahat, gelişmekte olan resmî istatistik.
// WordStream/LocaliQ 2026: ABD arama kampanyaları (Nisan 2025-Mart 2026) ve Facebook aday kampanyaları (Nisan 2025-Haziran 2026), medyan.

const USHAS = 'https://www.ushas.gov.tr/saglik-turizmi-verileri/';
const ONS = 'https://www.ons.gov.uk/peoplepopulationandcommunity/leisureandtourism/adhocs/3714numberofvisitsabroadbygreatbritainresidentsformedicaltreatmentbycountry2025';
const WS_GOOGLE = 'https://www.wordstream.com/blog/2026-google-ads-benchmarks';
const WS_META = 'https://www.wordstream.com/blog/facebook-ads-benchmarks-2026';

const AD_COSTS_TR = {
  id: 'reklam-maliyeti-verisi',
  kicker: 'Kaynaklı veri',
  title: 'Sağlık reklamında başvuru maliyeti ne kadar?',
  text: ['Türkiye’den yurt dışına verilen sağlık turizmi reklamları için bağımsız ve herkese açık bir maliyet verisi bulamadık. En yakın karşılaştırma, ABD’deki yerel sağlık işletmelerinin ortanca rakamlarıdır. Bunları hedef veya teklif olarak değil, ölçek fikri olarak okuyun.'],
  table: {
    caption: 'ABD Google arama kampanyaları Nisan 2025–Mart 2026, Facebook başvuru kampanyaları Nisan 2025–Haziran 2026. Facebook örneklemi küçüktür. Okuma tarihi: 24.12.2026.',
    head: ['İşletme türü (ABD)', 'Google tıklama', 'Google başvuru', 'Facebook başvuru'],
    rows: [
      ['Diş hekimi ve diş hizmetleri', '8,00 $', '72,97 $', '61,56 $'],
      ['Hekim ve cerrah', '4,76 $', '40,04 $', '32,14 $'],
    ],
  },
  sources: [['WordStream: 2026 Google Ads sektör verileri (İngilizce)', WS_GOOGLE], ['WordStream: 2026 Facebook reklam verileri (İngilizce)', WS_META]],
};

const AD_COSTS_EN = {
  id: 'reklam-maliyeti-verisi',
  kicker: 'Sourced data',
  title: 'How much does an inquiry cost in health advertising?',
  text: ['We could not find independent public cost data for medical tourism ads run from Türkiye. The closest comparison is the median for local health businesses in the United States. Read it as an idea of scale, not as a target or a quote.'],
  table: {
    caption: 'US Google search campaigns April 2025–March 2026; Facebook lead campaigns April 2025–June 2026. The Facebook sample is small. Read on 24 December 2026.',
    head: ['Business type (US)', 'Google click', 'Google lead', 'Facebook lead'],
    rows: [
      ['Dentists and dental services', '$8.00', '$72.97', '$61.56'],
      ['Physicians and surgeons', '$4.76', '$40.04', '$32.14'],
    ],
  },
  sources: [['WordStream: 2026 Google Ads benchmarks', WS_GOOGLE], ['WordStream: 2026 Facebook Ads benchmarks', WS_META]],
};

const TURKIYE_TR = {
  id: 'turkiye-saglik-turizmi-verisi',
  kicker: 'Kaynaklı veri',
  title: 'Türkiye’ye sağlık için kaç kişi geliyor?',
  text: ['USHAŞ’ın TÜİK’e dayanan verilerine göre 2024’te 1.506.442 kişi sağlık hizmeti aldı ve yaklaşık 3,02 milyar dolar gelir elde edildi. Rakamlar Türkiye geneli içindir; tek bir ülkenin veya şehrin payını göstermez.'],
  table: {
    caption: 'Kişi başına gelir, iki resmî rakamı bölerek bizim yaptığımız hesaptır. USHAŞ sayfasındaki son yıl 2024’tür. Okuma tarihi: 24.12.2026.',
    head: ['Yıl', 'Sağlık hizmeti alan kişi', 'Gelir (milyon $)', 'Kişi başına gelir ($)'],
    rows: [
      ['2024', '1.506.442', '3.023', '2.007'],
      ['2023', '1.538.643', '3.006', '1.954'],
      ['2022', '1.381.807', '2.207', '1.597'],
      ['2021', '729.592', '2.016', '2.764'],
      ['2020', '435.691', '1.371', '3.147'],
      ['2019', '756.926', '1.459', '1.928'],
    ],
  },
  sources: [['USHAŞ: sağlık turizmi verileri (kaynak: TÜİK)', USHAS]],
};

const TURKIYE_EN = {
  id: 'turkiye-saglik-turizmi-verisi',
  kicker: 'Sourced data',
  title: 'How many people come to Türkiye for healthcare?',
  text: ['According to USHAŞ, using data from the Turkish Statistical Institute, 1,506,442 people received healthcare in 2024, generating about $3.02 billion. The figures cover all of Türkiye and do not show the share of a single country or city.'],
  table: {
    caption: 'Revenue per person is our own calculation from the two official figures. The latest year on the USHAŞ page is 2024. Read on 24 December 2026.',
    head: ['Year', 'People who received care', 'Revenue (million $)', 'Revenue per person ($)'],
    rows: [
      ['2024', '1,506,442', '3,023', '2,007'],
      ['2023', '1,538,643', '3,006', '1,954'],
      ['2022', '1,381,807', '2,207', '1,597'],
      ['2021', '729,592', '2,016', '2,764'],
      ['2020', '435,691', '1,371', '3,147'],
      ['2019', '756,926', '1,459', '1,928'],
    ],
  },
  sources: [['USHAŞ: health tourism data (in Turkish; source: Turkish Statistical Institute)', USHAS]],
};

const UK_TR = {
  id: 'ingiltere-tedavi-seyahati-verisi',
  kicker: 'Kaynaklı veri',
  title: 'İngiltere’den tedavi için en çok hangi ülkeye gidiliyor?',
  text: ['Türkiye’ye. Birleşik Krallık İstatistik Ofisi’ne (ONS) göre Büyük Britanya’da yaşayanlar 2025’te tedavi için yurt dışına yaklaşık 463 bin seyahat yaptı. Bunların yaklaşık 203 bini, yani %43,8’i Türkiye’ye oldu.'],
  table: {
    caption: 'Rakamlar kişi değil, seyahat sayısıdır; kontrol ve diş tedavisini de kapsar. ONS bunları “gelişmekte olan resmî istatistik” olarak yayımlar. Paylar bizim hesabımızdır. Okuma tarihi: 24.12.2026.',
    head: ['Ülke', 'Tedavi seyahati, 2025 (yaklaşık)', 'Toplam içindeki pay'],
    rows: [
      ['Türkiye', '203.000', '%43,8'],
      ['Polonya', '54.000', '%11,6'],
      ['Romanya', '46.000', '%9,9'],
      ['Hindistan', '19.000', '%4,0'],
      ['Portekiz', '16.000', '%3,4'],
      ['Litvanya', '15.000', '%3,2'],
    ],
  },
  sources: [['ONS: ülkelere göre tedavi amaçlı seyahatler, 2025 (İngilizce)', ONS]],
};

const UK_EN = {
  id: 'ingiltere-tedavi-seyahati-verisi',
  kicker: 'Sourced data',
  title: 'Where do people from Great Britain travel for treatment?',
  text: ['Mostly to Türkiye. According to the Office for National Statistics (ONS), residents of Great Britain made about 463,000 visits abroad for medical treatment in 2025. About 203,000 of them, or 43.8%, were to Türkiye.'],
  table: {
    caption: 'Figures are visits, not people, and include check-ups and dental care. The ONS labels them “official statistics in development”. Shares are our own calculation. Read on 24 December 2026.',
    head: ['Country', 'Medical visits, 2025 (approx.)', 'Share of total'],
    rows: [
      ['Türkiye', '203,000', '43.8%'],
      ['Poland', '54,000', '11.6%'],
      ['Romania', '46,000', '9.9%'],
      ['India', '19,000', '4.0%'],
      ['Portugal', '16,000', '3.4%'],
      ['Lithuania', '15,000', '3.2%'],
    ],
  },
  sources: [['ONS: visits abroad for medical treatment by country, 2025', ONS]],
};

/** Sayfa adresine göre gösterilecek kaynaklı tablo; ServiceSections ve serviceSectionsHtml ile aynı biçimdedir. */
export function sourcedTable(slug, isEn = false) {
  const section = slug === 'ingiltere-saglik-turizmi-reklamlari' ? (isEn ? UK_EN : UK_TR)
    : /-saglik-turizmi-(reklamlari|reklam-ajansi)$/.test(slug) ? (isEn ? TURKIYE_EN : TURKIYE_TR)
      : (isEn ? AD_COSTS_EN : AD_COSTS_TR);
  return { sections: [section] };
}

/** Statik HTML'e tablo eklenen adresler; özgün metni olan branşlar (branchPages.mjs) burada yer almaz (BranchDetailPage, MarketDetailPage ve CityDetailPage ile çizilenler). */
export const SOURCED_TABLE_PATHS = [
  'estetik-klinigi', 'obezite-cerrahisi', 'tup-bebek', 'goz-klinigi',
  'dermatoloji', 'medikal-estetik', 'fizik-tedavi', 'ortopedi',
  'istanbul-saglik-turizmi', 'antalya-saglik-turizmi', 'izmir-saglik-turizmi', 'ankara-saglik-turizmi',
].map((name) => `/${name}-reklam-ajansi`).concat(['ingiltere', 'almanya', 'fransa', 'hollanda'].map((name) => `/${name}-saglik-turizmi-reklamlari`));
