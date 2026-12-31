// SABLON-01 ve NAV-07: her rehberin altındaki "İlgili sayfalar" listesi buradan üretilir.
// Bir kümede her sayfa kendisinden sonraki üç sayfaya bağlanır (liste başa döner); böylece her rehber en az üç rehberden bağlantı alır.
// Satır: [rehber yolu, ...ilgili hizmet sayfaları]. Yeni rehber hangi kümeye uygunsa oraya eklenir; eklenmezse derleme hata verir.

export const SERVICES = {
  '/saglik-turizmi-dijital-pazarlama': ['Sağlık turizmi dijital pazarlama hizmeti', 'Health tourism digital marketing service'],
  '/uluslararasi-hasta-kazanimi': ['Uluslararası hasta kazanımı hizmeti', 'International patient acquisition service'],
  '/saglik-turizmi-araci-kurulus-pazarlama': ['Aracı kuruluş pazarlama hizmeti', 'Marketing service for facilitators'],
  '/b2b-linkedin-outreach': ['B2B LinkedIn iletişim hizmeti', 'B2B LinkedIn outreach service'],
  '/istanbul-saglik-turizmi-reklam-ajansi': ['İstanbul sağlık turizmi reklam ajansı', 'Health tourism advertising agency in Istanbul'],
  '/ankara-saglik-turizmi-reklam-ajansi': ['Ankara sağlık turizmi reklam ajansı', 'Health tourism advertising agency in Ankara'],
  '/izmir-saglik-turizmi-reklam-ajansi': ['İzmir sağlık turizmi reklam ajansı', 'Health tourism advertising agency in Izmir'],
  '/antalya-saglik-turizmi-reklam-ajansi': ['Antalya sağlık turizmi reklam ajansı', 'Health tourism advertising agency in Antalya'],
  '/dis-klinigi-reklam-ajansi': ['Diş kliniği reklam ajansı', 'Dental advertising agency'],
  '/sac-ekimi-reklam-ajansi': ['Saç ekimi reklam ajansı', 'Hair transplant advertising agency'],
  '/plastik-cerrahi-reklam-ajansi': ['Plastik cerrahi reklam ajansı', 'Advertising agency for plastic surgery clinics'],
  '/yuz-cerrahisi-reklam-ajansi': ['Yüz cerrahisi reklam ajansı', 'Facial surgery advertising agency'],
  '/tup-bebek-reklam-ajansi': ['Tüp bebek reklam ajansı', 'IVF advertising agency'],
  '/goz-klinigi-reklam-ajansi': ['Göz kliniği reklam ajansı', 'Eye clinic advertising agency'],
  '/klinik-reklam-ajansi': ['Klinik reklam ajansı', 'Clinic advertising agency'],
  '/saglik-reklam-ajansi': ['Sağlık reklam ajansı', 'Healthcare advertising agency'],
  '/hastane-reklam-ajansi': ['Hastane reklam ajansı', 'Hospital advertising agency'],
  '/saglik-turizmi-ajansi': ['Sağlık turizmi ajansı seçimi', 'Choosing a health tourism agency'],
  '/saglik-turizmi-google-ads': ['Sağlık turizmi Google Ads yönetimi', 'Google Ads management for health tourism'],
  '/saglik-turizmi-meta-reklamlari': ['Sağlık turizmi Meta reklamları', 'Meta ads for health tourism'],
  '/hizmetler/performans-pazarlama': ['Performans pazarlama hizmeti', 'Performance marketing service'],
  '/almanya-saglik-turizmi-reklamlari': ['Almanya sağlık turizmi reklamları', 'Health tourism advertising in Germany'],
  '/hollanda-saglik-turizmi-reklamlari': ['Hollanda sağlık turizmi reklamları', 'Health tourism advertising in the Netherlands'],
  '/ingiltere-saglik-turizmi-reklamlari': ['İngiltere sağlık turizmi reklamları', 'Health tourism advertising in the UK'],
  '/saglik-turizmi-seo': ['Sağlık turizmi SEO hizmeti', 'Health tourism SEO service'],
  '/hizmetler/uluslararasi-seo-hizmeti': ['Uluslararası SEO hizmeti', 'International SEO service'],
  '/saglik-turizmi-landing-page': ['Landing page hizmeti', 'Landing page service'],
  '/hizmetler/web-sitesi-landing-page': ['Klinik web sitesi hizmeti', 'Clinic website service'],
  '/saglik-turizmi-geo': ['Sağlık turizmi GEO hizmeti', 'Health tourism GEO service'],
  '/doktor-marka-yonetimi': ['Doktor marka yönetimi', 'Personal branding for doctors'],
  '/doktor-reklam-ajansi': ['Doktor reklam ajansı', 'Doctor advertising agency'],
  '/hizmetler/saglik-turizmi-crm-yazilimi': ['Sağlık turizmi CRM yazılımı', 'Health tourism CRM software'],
  '/hizmetler/crm-otomasyon': ['CRM ve otomasyon hizmeti', 'CRM and automation service'],
  '/hizmetler/yapay-zeka-otomasyon': ['Yapay zekâ otomasyonu hizmeti', 'AI automation service'],
  '/hizmetler/sosyal-medya-yonetimi': ['Sosyal medya yönetimi hizmeti', 'Social media management service'],
  '/hizmetler/icerik-produksiyon': ['İçerik ve video prodüksiyonu', 'Content and video production'],
  '/hizmetler/icerik-marka-yonetimi': ['İçerik ve marka yönetimi', 'Content and brand management'],
  '/sozluk': ['Sağlık turizmi sözlüğü', 'Health tourism glossary'],
};

const TOPICS = [
  // Kavram ve başlangıç
  [
    ['/saglik-turizmi/nedir', '/sozluk'],
    ['/blog/turkiyede-saglik-turizmi', '/saglik-turizmi-dijital-pazarlama'],
    ['/saglik-turizmi/nasil-yapilir', '/uluslararasi-hasta-kazanimi'],
    ['/saglik-turizmi/sorular', '/sozluk'],
    ['/saglik-turizmi/cesitleri', '/goz-klinigi-reklam-ajansi'],
    ['/saglik-turizmi/medikal', '/yuz-cerrahisi-reklam-ajansi', '/goz-klinigi-reklam-ajansi'],
    ['/saglik-turizmi/termal-turizm', '/saglik-turizmi-dijital-pazarlama'],
    ['/saglik-turizmi/dunyada', '/uluslararasi-hasta-kazanimi'],
    ['/saglik-turizmi/gelen-turist-sayisi', '/uluslararasi-hasta-kazanimi'],
    ['/saglik-turizmi/istatistikler', '/saglik-turizmi-dijital-pazarlama'],
    ['/saglik-turizmi-isletmeciligi', '/sozluk'],
    ['/saglik-turizmi-fuari', '/b2b-linkedin-outreach'],
  ],
  // Belge, mevzuat ve destek
  [
    ['/saglik-turizmi-yetki-belgesi', '/saglik-turizmi-dijital-pazarlama'],
    ['/blog/saglik-turizmi-yetki-belgesi-basvuru-formlari', '/uluslararasi-hasta-kazanimi'],
    ['/blog/saglik-turizmi-yetki-belgesi-ucreti', '/saglik-turizmi-dijital-pazarlama'],
    ['/uluslararasi-saglik-turizmi-yonetmeligi', '/klinik-reklam-ajansi'],
    ['/blog/saglik-bakanligi-saglik-turizmi-mevzuati-2026', '/saglik-reklam-ajansi'],
    ['/saglik-turizmi-hukuku', '/saglik-reklam-ajansi'],
    ['/saglik-turizmi-tesvikleri', '/saglik-turizmi-dijital-pazarlama'],
    ['/blog/saglik-turizmi-kdv-istisnasi', '/saglik-turizmi-dijital-pazarlama'],
    ['/blog/saglik-turizmi-komplikasyon-sigortasi', '/klinik-reklam-ajansi'],
    ['/blog/saglik-turizmi-reklam-mevzuati-2026', '/saglik-reklam-ajansi'],
    ['/blog/saglik-turizminde-kvkk-gdpr', '/hizmetler/crm-otomasyon'],
  ],
  // Aracı kuruluş, acenta ve danışmanlık
  [
    ['/blog/turkiyede-saglik-turizmi-yapan-acentalar', '/saglik-turizmi-araci-kurulus-pazarlama'],
    ['/saglik-turizmi/acentalari', '/saglik-turizmi-araci-kurulus-pazarlama'],
    ['/saglik-turizmi/acente-araci-kurum-farki', '/saglik-turizmi-araci-kurulus-pazarlama'],
    ['/blog/tursab-saglik-turizmi-belgesi-farki', '/saglik-turizmi-araci-kurulus-pazarlama'],
    ['/saglik-turizmi-acentesi-acmak', '/saglik-turizmi-araci-kurulus-pazarlama'],
    ['/blog/saglik-turizmi-araci-kurulus-yetki-belgesi', '/saglik-turizmi-araci-kurulus-pazarlama'],
    ['/blog/saglik-turizmi-sirketi-kurmak', '/saglik-turizmi-araci-kurulus-pazarlama'],
    ['/saglik-turizmi/seyahat-acentalari', '/b2b-linkedin-outreach'],
    ['/saglik-turizmi/araci-kurumlar', '/hastane-reklam-ajansi'],
    ['/blog/saglik-turizmi-sozlesme-ornegi', '/saglik-turizmi-araci-kurulus-pazarlama'],
    ['/blog/saglik-turizminde-is-ortakligi', '/b2b-linkedin-outreach'],
    ['/saglik-turizmi/firmalari', '/saglik-turizmi-ajansi'],
    ['/saglik-turizmi-danismanlik', '/saglik-turizmi-ajansi'],
    ['/saglik-turizmi/danismanlik-sirketleri', '/saglik-turizmi-ajansi'],
  ],
  // Şehirler
  [
    ['/blog/turkiyede-saglik-turizmi-merkezleri', '/istanbul-saglik-turizmi-reklam-ajansi'],
    ['/istanbul-saglik-turizmi', '/istanbul-saglik-turizmi-reklam-ajansi'],
    ['/istanbul-saglik-turizmi/firmalar', '/istanbul-saglik-turizmi-reklam-ajansi'],
    ['/antalya-saglik-turizmi', '/antalya-saglik-turizmi-reklam-ajansi'],
    ['/antalya-saglik-turizmi/acentalari', '/saglik-turizmi-araci-kurulus-pazarlama'],
    ['/antalya-saglik-turizmi/acenta-klinik', '/antalya-saglik-turizmi-reklam-ajansi'],
    ['/izmir-saglik-turizmi/pazarlama', '/izmir-saglik-turizmi-reklam-ajansi'],
    ['/izmir-saglik-turizmi/acentalari', '/izmir-saglik-turizmi-reklam-ajansi'],
    ['/ankara-saglik-turizmi', '/ankara-saglik-turizmi-reklam-ajansi'],
    ['/bursa-saglik-turizmi', '/istanbul-saglik-turizmi-reklam-ajansi'],
    ['/konya-saglik-turizmi-dernegi', '/ankara-saglik-turizmi-reklam-ajansi'],
  ],
  // Diş
  [
    ['/saglik-turizmi/dental', '/dis-klinigi-reklam-ajansi'],
    ['/saglik-turizmi/dis-saglik-turizmi', '/dis-klinigi-reklam-ajansi'],
    ['/saglik-turizmi/dis-klinikleri', '/dis-klinigi-reklam-ajansi'],
    ['/saglik-turizmi/dis-fiyatlari', '/dis-klinigi-reklam-ajansi'],
    ['/blog/dis-klinigi-seo-ve-geo-stratejisi', '/dis-klinigi-reklam-ajansi'],
    ['/dis-hekimi-reklam-yasagi', '/dis-klinigi-reklam-ajansi', '/doktor-reklam-ajansi'],
    ['/blog/ingilterede-dis-hastasina-nasil-ulasilir', '/dis-klinigi-reklam-ajansi', '/ingiltere-saglik-turizmi-reklamlari'],
  ],
  // Saç ekimi, estetik, tüp bebek
  [
    ['/blog/sac-ekimi-seo-ve-geo-stratejisi', '/sac-ekimi-reklam-ajansi'],
    ['/sac-ekimi-yonetmeligi', '/sac-ekimi-reklam-ajansi'],
    ['/blog/ingiltere-sac-ekimi-reklam-stratejisi', '/sac-ekimi-reklam-ajansi'],
    ['/blog/estetik-ameliyat-sayfasi-nasil-olmali', '/plastik-cerrahi-reklam-ajansi', '/yuz-cerrahisi-reklam-ajansi'],
    ['/blog/tup-bebek-hedef-ulke-arastirmasi', '/tup-bebek-reklam-ajansi'],
  ],
  // Reklam
  [
    ['/blog/saglik-turizmi-icin-google-ads-nasil-yapilir', '/saglik-turizmi-google-ads', '/hizmetler/performans-pazarlama'],
    ['/saglik-turizmi-reklami-nasil-verilir', '/hizmetler/performans-pazarlama'],
    ['/blog/saglik-turizmi-google-ads-anahtar-kelime-secimi', '/saglik-turizmi-google-ads'],
    ['/blog/saglik-turizmi-reklam-butcesi-nasil-belirlenir', '/saglik-turizmi-google-ads'],
    ['/blog/saglik-turizmi-icin-instagram-reklamlari-nasil-verilir', '/saglik-turizmi-meta-reklamlari'],
    ['/blog/saglik-turizmi-reklam-lead-formu-ve-whatsapp', '/saglik-turizmi-meta-reklamlari'],
    ['/blog/saglik-turizmi-reklam-ajansi-fiyatlari', '/klinik-reklam-ajansi', '/saglik-reklam-ajansi'],
    ['/blog/saglik-turizminde-chatgpt-reklami-verilebilir-mi', '/saglik-turizmi-geo'],
  ],
  // Hedef ülkeler
  [
    ['/blog/yurt-disindan-hasta-nasil-bulunur', '/uluslararasi-hasta-kazanimi'],
    ['/blog/saglik-turizminde-hasta-nasil-bulunur', '/uluslararasi-hasta-kazanimi'],
    ['/blog/saglik-turizmi-pazarlamasi-nasil-yapilir', '/saglik-turizmi-dijital-pazarlama'],
    ['/blog/saglik-turizminde-dijital-pazarlama-rehberi', '/saglik-turizmi-dijital-pazarlama'],
    ['/blog/uluslararasi-seo-hedef-ulke-secimi', '/uluslararasi-hasta-kazanimi'],
    ['/blog/almanyadan-turkiyeye-hasta-nasil-getirilir', '/almanya-saglik-turizmi-reklamlari'],
    ['/blog/almanya-saglik-turizmi-google-ads-rehberi', '/almanya-saglik-turizmi-reklamlari'],
    ['/blog/almanya-saglik-turizmi-seo-stratejisi', '/almanya-saglik-turizmi-reklamlari'],
    ['/blog/almanyada-turkce-ve-almanca-saglik-reklami', '/almanya-saglik-turizmi-reklamlari'],
    ['/blog/ingiltereden-turkiyeye-hasta-nasil-getirilir', '/ingiltere-saglik-turizmi-reklamlari'],
    ['/blog/ingiltere-saglik-turizmi-google-ads-rehberi', '/ingiltere-saglik-turizmi-reklamlari'],
    ['/hollanda-saglik-turizmi', '/hollanda-saglik-turizmi-reklamlari'],
    ['/amerika-saglik-turizmi', '/saglik-turizmi-google-ads'],
  ],
  // SEO ve web sitesi
  [
    ['/blog/yurtdisi-seo-nedir', '/hizmetler/uluslararasi-seo-hizmeti', '/saglik-turizmi-seo'],
    ['/blog/hastane-seo-geo-stratejisi', '/hastane-reklam-ajansi', '/saglik-turizmi-seo'],
    ['/blog/saglik-sitelerinde-hreflang-canonical', '/hizmetler/uluslararasi-seo-hizmeti'],
    ['/saglik-turizmi/cok-dilli-web-sitesi', '/hizmetler/web-sitesi-landing-page'],
    ['/saglik-turizmi-web-sitesi', '/hizmetler/web-sitesi-landing-page'],
    ['/blog/saglik-turizmi-landing-page-nasil-olmali', '/saglik-turizmi-landing-page'],
  ],
  // GEO ve yapay zekâ
  [
    ['/blog/geo-ile-seo-arasindaki-fark', '/saglik-turizmi-geo', '/saglik-turizmi-seo'],
    ['/blog/chatgptde-klinik-nasil-gorunur', '/saglik-turizmi-geo'],
    ['/blog/chatgpt-klinik-onerilerini-nasil-olusturur', '/saglik-turizmi-geo'],
    ['/blog/chatgpt-seo-nedir', '/saglik-turizmi-geo'],
    ['/blog/google-ai-overviews-saglik-turizmini-nasil-degistiriyor', '/saglik-turizmi-geo'],
    ['/blog/perplexityde-klinik-nasil-gorunur', '/saglik-turizmi-geo'],
    ['/blog/geminide-klinik-nasil-gorunur', '/saglik-turizmi-geo'],
    ['/blog/ai-sistemleri-klinik-bilgilerini-nereden-alir', '/saglik-turizmi-geo'],
    ['/blog/chatgpt-markami-neden-tanimiyor', '/saglik-turizmi-geo'],
    ['/blog/yapay-zeka-gorunurluk-analizi-nasil-yapilir', '/saglik-turizmi-geo'],
    ['/blog/klinik-entity-seo-nedir', '/saglik-turizmi-geo'],
    ['/blog/schema-markup-ai-gorunurlugunu-etkiler-mi', '/saglik-turizmi-geo'],
    ['/blog/saglik-markalari-icin-brand-mention-stratejisi', '/hizmetler/icerik-marka-yonetimi'],
  ],
  // Doktor: tanıtım kuralları
  [
    ['/blog/doktor-reklam-yasagi-2026', '/doktor-reklam-ajansi'],
    ['/doktor-reklami-nasil-yapilir', '/doktor-reklam-ajansi', '/doktor-marka-yonetimi'],
    ['/blog/doktor-google-ads-verebilir-mi', '/doktor-reklam-ajansi'],
    ['/blog/doktor-instagram-reklami-verebilir-mi', '/doktor-reklam-ajansi'],
    ['/blog/doktor-sosyal-medya-kurallari', '/doktor-marka-yonetimi'],
    ['/blog/doktor-oncesi-sonrasi-fotograf', '/doktor-marka-yonetimi'],
    ['/blog/doktor-hasta-yorumu-paylasabilir-mi', '/doktor-marka-yonetimi'],
    ['/doktor-reklam-yasagi', '/doktor-reklam-ajansi'],
    ['/blog/doktor-yurt-disina-reklam-verebilir-mi', '/doktor-reklam-ajansi'],
  ],
  // Doktor: görünürlük
  [
    ['/blog/reklam-vermeden-doktor-googleda-nasil-gorunur', '/doktor-marka-yonetimi'],
    ['/blog/doktor-web-sitesi-nasil-olmali', '/doktor-marka-yonetimi'],
    ['/blog/muayenehane-dijital-kimlik-yonetimi', '/doktor-marka-yonetimi'],
    ['/blog/doktor-kisisel-marka-reklam-yasagi', '/doktor-marka-yonetimi'],
    ['/blog/doktor-dijital-gorunurluk-analizi', '/doktor-marka-yonetimi'],
    ['/blog/doktor-chatgptde-nasil-gorunur', '/saglik-turizmi-geo'],
    ['/blog/doktor-entity-seo-nedir', '/saglik-turizmi-geo'],
  ],
  // Başvuru takibi
  [
    ['/blog/saglik-turizmi-crm-nasil-kurulur', '/hizmetler/saglik-turizmi-crm-yazilimi', '/hizmetler/crm-otomasyon'],
    ['/blog/saglik-turizmi-hasta-kayit-ve-takip-sistemi', '/hizmetler/saglik-turizmi-crm-yazilimi', '/hizmetler/crm-otomasyon'],
    ['/blog/saglik-turizminde-lead-kalitesi', '/hizmetler/saglik-turizmi-crm-yazilimi'],
    ['/blog/saglik-turizmi-nitelikli-lead-olcumu', '/hizmetler/saglik-turizmi-crm-yazilimi'],
    ['/blog/saglik-turizminde-hasta-kazanma-maliyeti', '/hizmetler/performans-pazarlama'],
    ['/blog/saglik-turizmi-performans-pazarlama', '/hizmetler/performans-pazarlama'],
    ['/blog/saglik-turizmi-whatsapp-otomasyonu', '/hizmetler/yapay-zeka-otomasyon', '/hizmetler/crm-otomasyon'],
    ['/blog/saglik-turizminde-chatbot', '/hizmetler/yapay-zeka-otomasyon'],
    ['/saglik-turizmi-fiyat-listesi', '/uluslararasi-hasta-kazanimi'],
  ],
  // Sosyal medya ve marka
  [
    ['/blog/klinik-sosyal-medya-yonetimi-nasil-yapilir', '/hizmetler/sosyal-medya-yonetimi', '/hizmetler/icerik-produksiyon'],
    ['/blog/doktor-sosyal-medya-icerik-takvimi', '/hizmetler/icerik-produksiyon'],
    ['/blog/saglik-turizmi-sosyal-medya-ajansi-secimi', '/hizmetler/sosyal-medya-yonetimi'],
    ['/blog/saglik-turizminde-markalasma', '/hizmetler/icerik-marka-yonetimi'],
  ],
];

/** Rehberin bağlandığı ilk hizmet sayfası. */
export const serviceOf = path => TOPICS.flat().find(([guide]) => guide === path)?.[1];

/** Bütün rehberlerin ilgili sayfaları: yol -> { tr, en } -> [başlık, yol][] */
export function relatedPages(guides) {
  const names = new Map(guides.map(({ path, tr, en, nameEn }) => [path, [tr.serviceName, en?.serviceName ?? nameEn]]));
  const placed = TOPICS.flat().map(([path]) => path);
  const missing = [...names.keys()].filter(path => !placed.includes(path));
  const unknown = placed.filter((path, index) => !names.has(path) || placed.indexOf(path) !== index);
  if (missing.length || unknown.length) throw new Error(`guideTopics.mjs: kümede olmayan rehber [${missing}], tanınmayan veya tekrar eden yol [${unknown}]`);

  const pages = new Map();
  for (const topic of TOPICS) {
    topic.forEach(([path, ...services], index) => {
      const next = [1, 2, 3].map(step => topic[(index + step) % topic.length][0]);
      const link = (target, lang) => [(names.get(target) ?? SERVICES[target])[lang], target];
      pages.set(path, { tr: [...next, ...services].map(target => link(target, 0)), en: [...next, ...services].map(target => link(target, 1)) });
    });
  }
  return pages;
}
