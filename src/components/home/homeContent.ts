// Homepage copy, kept apart from the layout so the final SEO content can
// replace it without touching the design. Draft text comes from
// "Ana Sayfa Stratejisi ve Redesign Briefi V2" (17.12.2026).
// Every href must point to a route that already returns 200.

export const hero = {
  eyebrow: 'Karşınızda değil, yanınızda oturuyoruz.',
  h1: 'Sağlık Turizmi Reklam Ajansı',
  subtitle: 'Pazarlamadan satışa, uçtan uca büyüme sistemleri.',
  text: 'Klinikler, hastaneler ve sağlık turizmi kuruluşları için dijital pazarlama, SEO, GEO, marka yönetimi, CRM ve yapay zekâ çözümleri geliştiriyoruz.',
  primaryCta: 'Büyüme Analizi Al',
  secondaryCta: { label: 'Başarı Hikayelerimiz', href: '/basari-hikayeleri' },
};

// Source markets drawn on the hero globe (ISO 3166-1 alpha-2).
export const globeMarkets = [
  'TR', 'GB', 'DE', 'NL', 'BE', 'FR', 'CH', 'AT', 'IT', 'ES', 'IE', 'SE', 'NO', 'DK',
  'US', 'CA', 'SA', 'AE', 'KW', 'QA', 'BH', 'OM', 'AZ', 'KZ', 'RU', 'UA', 'RO', 'BG', 'GR', 'AU',
];

// Trust strip: ad platform partnerships, the same badges as the live site.
export const partners = {
  label: 'Reklam platformu iş ortaklıklarımız',
  logos: [
    { src: '/logolar/google-partner-logo.png', alt: 'Google Partner', width: 300, height: 134 },
    { src: '/logolar/meta-partner-logo-84.png', alt: 'Meta Business Partner', width: 300, height: 134 },
    { src: '/logolar/linkedin ads partner.png', alt: 'LinkedIn Certified Marketing Partner', width: 300, height: 134 },
    { src: '/logolar/yandex-partner-logosdsddss.png', alt: 'Yandex Partner', width: 300, height: 134 },
    { src: '/logolar/tiktok-ads-partner.png', alt: 'TikTok Marketing Partner', width: 427, height: 142 },
  ],
};

export const references = {
  label: 'Birlikte çalıştığımız sağlık kuruluşlarından bazıları',
  // Brief V2: publish only logos whose permission is verified.
  logos: [
    '/referanslar/1-663cc1a6a52c1.webp',
    '/referanslar/2-663cc1a57c365.webp',
    '/referanslar/3-663cc1a742b79.webp',
    '/referanslar/4-663cc1a842b62.webp',
    '/referanslar/5-663cc1a8a1e5c.webp',
    '/referanslar/6-663cc1a9bb6ba.webp',
    '/referanslar/7-663cc1aa15847.webp',
    '/referanslar/8-663cc1aae2590.webp',
  ],
  more: { label: 'Tüm referanslar', href: '/referanslar' },
};

export const services = {
  kicker: 'Sağlık turizmi',
  h2: 'Sağlık turizmi için uçtan uca büyüme çözümleri',
  intro: 'Klinikler, hastaneler ve yetkili sağlık turizmi kuruluşları için hizmetlerimizi dört ana başlıkta topladık.',
  note: 'Reklam faaliyetleri; kurumun yetkisine, sektöre, hedef ülkeye, kanala ve yürürlükteki mevzuata uygunluğuna göre planlanır.',
  families: [
    {
      title: 'Performans pazarlama',
      text: 'Google Ads, Meta Ads, uygun yapay zekâ reklamları ve dönüşüm optimizasyonu.',
      href: '/hizmetler/performans-pazarlama',
      tags: ['Google Ads', 'Meta Ads', 'Dönüşüm optimizasyonu'],
    },
    {
      title: 'Arama ve yapay zekâ görünürlüğü',
      text: 'Uluslararası SEO, GEO ve dijital otorite ile hedef pazarlarda bulunur olun.',
      href: '/hizmetler/uluslararasi-seo-hizmeti',
      tags: ['Uluslararası SEO', 'GEO', 'Dijital otorite'],
    },
    {
      title: 'Marka ve iletişim',
      text: 'Marka stratejisi, sosyal medya yönetimi, içerik üretimi ve dijital PR.',
      href: '/hizmetler/icerik-marka-yonetimi',
      tags: ['Marka stratejisi', 'Sosyal medya', 'Dijital PR'],
    },
    {
      title: 'Teknoloji ve satış',
      text: 'Web sitesi, landing page, CRM, yapay zekâ ve otomasyon altyapısı.',
      href: '/hizmetler/crm-otomasyon',
      tags: ['Web & landing page', 'CRM', 'Otomasyon'],
    },
  ],
};

// Case cards show no metrics until each figure is verified and approved.
export const cases = {
  kicker: 'Başarı hikayeleri',
  h2: 'Sağlık turizminde başarı hikayelerimiz',
  more: { label: 'Tüm başarı hikayeleri', href: '/basari-hikayeleri' },
  items: [
    {
      id: 'nova-dis',
      name: 'Nova Diş',
      sector: 'Diş kliniği',
      market: 'Birleşik Krallık',
      summary: 'Google UK arama niyetine göre yerelleştirilmiş medikal SEO ve İngiliz hastaların fiyat tereddütlerini gideren Sterlin bazlı paket sayfaları.',
      image: '/images/dental_case_visual-1200.webp',
    },
    {
      id: 'metropolmed',
      name: 'Metropolmed',
      sector: 'Saç ekimi ve plastik cerrahi',
      market: 'İngiltere, İtalya, İspanya, DACH',
      summary: 'Ameliyathane şeffaflığını yansıtan video prodüksiyonu ve çok dilli, filtreli başvuru formlarıyla kurgulanan satış hunisi.',
      image: '/images/aesthetic_case_visual-1200.webp',
    },
    {
      id: 'fertijin',
      name: 'Fertijin',
      sector: 'Tüp bebek ve kadın sağlığı',
      market: 'Türkiye ve Avrupa',
      summary: 'Hekim odaklı güven inşası, çok dilli içerik stratejisi ve Avrupa’daki çiftler için online danışmanlık akışı.',
      image: '/images/patient_consultation_journey.webp',
    },
  ],
};

export const doctor = {
  kicker: 'İkinci uzmanlık alanımız',
  h2: 'Doktor Marka Yönetimi',
  text: 'Hekimlerin mesleki uzmanlıklarını, dijital kimliklerini ve organik görünürlüklerini mevzuata uygun biçimde geliştiren hizmetler.',
  items: [
    'Hekim kişisel marka stratejisi',
    'Sosyal medya ve organik bilgilendirme içerikleri',
    'Doktor web sitesi ve dijital kimlik',
    'Google ve yapay zekâ görünürlüğü',
    'Dijital itibar yönetimi',
  ],
  cta: { label: 'Doktor marka yönetimi hizmetlerini keşfedin', href: '/doktor-marka-yonetimi' },
  note: 'Hekim tanıtımı yürürlükteki mevzuat ve meslek etiği sınırları içinde planlanır; hasta ya da yapay zekâ önerisi garantisi verilmez.',
  image: '/brand/desktop/02-doctor-brand-desktop.webp',
};

export const visibility = {
  kicker: 'SEO, GEO ve yapay zekâ',
  h2: 'Google ve yapay zekâ aramalarında görünür olun',
  intro: 'Organik görünürlük (SEO ve GEO) ile yapay zekâ platformlarındaki ücretli reklamlar ayrı hizmetlerdir. İhtiyacınıza göre başlayın:',
  needs: [
    { q: 'Google’da ve yapay zekâ aramalarında bulunmak istiyorum.', label: 'SEO ve GEO hizmeti', href: '/hizmetler/geo-generative-engine-optimization' },
    { q: 'ChatGPT’de markam neden görünmüyor?', label: 'Yapay zekâ görünürlük testi', href: '/saglik-turizmi-yapay-zeka-gorunurluk-testi' },
    { q: 'Sosyal medya hesaplarımı kim yönetecek?', label: 'Sosyal medya yönetimi', href: '/hizmetler/sosyal-medya-yonetimi' },
    // No AI Ads page is live yet: this one opens the analysis form.
    { q: 'Yapay zekâ platformlarında reklam vermek istiyorum.', label: 'Uygunluk ön görüşmesi', href: null },
  ],
  note: 'Platform erişimi ve sektör uygunluğu doğrulanmadan kampanya sözü verilmez. Hiçbir yapay zekâ aracının markanızı önermesi garanti edilemez.',
};

export const crm = {
  kicker: 'CRM ve satış sistemleri',
  h2: 'Reklamdan satışa kadar tüm sistemi tasarlıyoruz',
  text: 'Başvurunun reklamdan geldiği andan satışın kapandığı ana kadar her adım ölçülür ve aynı sistemde izlenir.',
  steps: ['Reklam', 'Başvuru', 'Hızlı iletişim', 'Nitelendirme', 'CRM', 'Satış takibi', 'Ölçüm ve optimizasyon'],
  cta: { label: 'CRM ve otomasyon hizmetleri', href: '/hizmetler/crm-otomasyon' },
};

export const method = {
  kicker: 'Neden Overseas Marketing?',
  h2: 'Büyüme metodolojimiz',
  text: 'Pazarlamayı, teknolojiyi, veriyi ve satışı tek bir büyüme sistemi olarak kuruyoruz.',
  steps: [
    { title: 'Strateji ve pazar araştırması', text: 'Hedef ülke, branş ve rakip analiziyle doğru pazarı seçeriz.' },
    { title: 'Marka ve dijital altyapı', text: 'Güven veren marka dili, web sitesi ve ölçüm altyapısı.' },
    { title: 'Görünürlük ve talep oluşturma', text: 'Reklam, SEO, GEO ve içerikle nitelikli talep.' },
    { title: 'CRM ve satış sistemleri', text: 'Başvurudan satışa takip, hız ve nitelendirme.' },
    { title: 'Veri ve optimizasyon', text: 'Kaynak bazında ölçüm ve sürekli iyileştirme.' },
  ],
  links: [
    { label: 'Metodolojiyi inceleyin', href: '/metodoloji' },
    { label: 'Ekibimiz', href: '/ekibimiz' },
  ],
};

export const scope = {
  h2: 'Hangi branş ve ülkelerde çalışıyoruz?',
  branchLead: 'Altı branşa odaklanıyoruz:',
  branches: [
    { label: 'diş', href: '/dis-klinigi-reklam-ajansi' },
    { label: 'saç ekimi', href: '/sac-ekimi-reklam-ajansi' },
    { label: 'estetik cerrahi', href: '/plastik-cerrahi-reklam-ajansi' },
    { label: 'yüz cerrahisi', href: '/yuz-cerrahisi-reklam-ajansi' },
    { label: 'göz', href: '/goz-klinigi-reklam-ajansi' },
    { label: 'tüp bebek', href: '/tup-bebek-reklam-ajansi' },
  ],
  branchNote: 'Tüp bebekte reklam vermiyor, yalnız bilgilendirici çalışma yapıyoruz.',
  countryLead: 'Ülke rehberlerimiz',
  countries: [
    { label: 'İngiltere', href: '/ingiltere-saglik-turizmi-reklamlari' },
    { label: 'Almanya', href: '/almanya-saglik-turizmi-reklamlari' },
    { label: 'Fransa', href: '/fransa-saglik-turizmi-reklamlari' },
    { label: 'Hollanda', href: '/hollanda-saglik-turizmi-reklamlari' },
  ],
  countryNote: 'için hazır. Başka bir ülke düşünüyorsanız önce aramalara, dile ve ekibinizin kapasitesine bakarız.',
};

export const quality = {
  h2: 'Neden yalnız başvuru sayısına bakmıyoruz?',
  text: 'Çok başvuru, çok hasta demek değildir. Yanlış ülkeden gelen veya cevapsız kalan başvuru yalnız masraf olur.',
  lead: 'Bu yüzden şu dört sayıyı birlikte izleriz:',
  metrics: ['Uygun başvuru', 'Randevu', 'Tedaviye gelen hasta', 'Hasta başına maliyet'],
  outro: 'Yurt dışından hasta kazanımında hangi reklamın işe yaradığını böyle anlarız.',
};

export const working = {
  h2: 'Bizimle çalışma nasıl ilerler?',
  text: 'Sağlık turizmi reklam ajansı olarak kliniklerle aylık çalışıyoruz.',
  steps: [
    { title: 'İlk görüşme', text: 'Hangi tedaviyi öne çıkarmak istediğinizi, hangi dillerde cevap verebildiğinizi ve yetki belgenizin durumunu konuşuruz. İstanbul’daki ofisimizde veya çevrim içi görüşebiliriz.' },
    { title: 'Plan', text: 'Başlangıç için bir veya iki ülke seçeriz. Hangi işi neden yapacağımızı ve neyle ölçeceğimizi yazarız.' },
    { title: 'Her ay', text: 'Yapılan işi ve gelen sonucu birlikte inceler, sonraki ay neyi değiştireceğimize karar veririz.' },
  ],
  outro: 'Reklam hesapları kurumunuzun adına açılır ve çalışma bitince sizde kalır.',
};

// Only published, working resources. Research reports join when they go live.
export const dataCenter = {
  kicker: 'Otorite kaynağımız',
  h2: 'Overseas Data Center',
  text: 'Sağlık turizmi, doktor pazarlaması ve yapay zekâ görünürlüğü üzerine araştırmalar, sektörel veriler ve analiz araçları.',
  items: [
    { type: 'Ücretsiz araç', title: 'Sağlık turizmi yapay zekâ görünürlük testi', text: 'Markanızın yapay zekâ yanıtlarındaki görünürlüğünü kontrol edin.', href: '/saglik-turizmi-yapay-zeka-gorunurluk-testi' },
    { type: 'Bilgi merkezi', title: 'Sağlık turizmi rehberleri', text: 'Pazarlama, mevzuat ve hedef pazarlar üzerine güncel rehberler.', href: '/blog' },
    { type: 'Sözlük', title: 'Sağlık turizmi pazarlama sözlüğü', text: 'Sektörün temel kavramları kısa ve net tanımlarla.', href: '/sozluk' },
  ],
};

export const faq = {
  h2: 'Sık sorulan sorular',
  items: [
    {
      q: 'Sağlık turizmi reklam ajansı ne yapar?',
      a: 'Yurt dışından hasta kabul eden klinik, hastane ve yetkili kuruluşlar için hedef pazar araştırması, çok dilli reklam, SEO, içerik ve başvuru takibini planlar ve yönetir.',
    },
    {
      q: 'Medikal turizm reklam ajansı ile turizm pazarlama ajansı arasında ne fark var?',
      a: 'Turizm pazarlama ajansı otel, tur ve destinasyon tanıtır. Medikal turizm reklam ajansı ise yurt dışından hasta kabul eden sağlık kuruluşları için çalışır; yetki belgesi ve sağlık reklamı kuralları işin parçasıdır. Overseas ikinci alanda çalışır.',
    },
    {
      q: 'Overseas Marketing hangi hizmetleri sunuyor?',
      a: 'Performans pazarlama, uluslararası SEO ve GEO, marka ve sosyal medya yönetimi, web ve landing page, CRM ve satış otomasyonu ile doktor marka yönetimi.',
    },
    {
      q: 'Doktor marka yönetimi nedir?',
      a: 'Hekimin uzmanlığını, dijital kimliğini ve organik görünürlüğünü mevzuata ve meslek etiğine uygun biçimde geliştiren strateji, içerik ve itibar çalışmasıdır.',
    },
    {
      q: 'Yapay zekâ aramalarında görünürlüğümü nasıl artırabilirim?',
      a: 'Doğru ve tutarlı kurum bilgisi, güvenilir kaynaklarda yer alan uzman içerik ve teknik erişilebilirlik temel adımlardır. Sonuç garanti edilemez; düzenli ölçümle izlenir.',
    },
    {
      q: 'Yapay zekâ platformlarında reklam verebilir miyim?',
      a: 'Platformun güncel erişimine, sektörünüze ve hedef ülkenize bağlıdır. Uygunluğu ön görüşmede birlikte değerlendiririz.',
    },
    {
      q: 'Overseas Marketing ile nasıl çalışabilirim?',
      a: 'Büyüme Analizi formunu doldurun; mevcut pazarlama faaliyetlerinizi, görünürlüğünüzü ve satış altyapınızı inceleyip size dönüş yapalım.',
    },
  ],
};

export const finalCta = {
  h2: 'İşletmenizin büyüme potansiyelini birlikte değerlendirelim.',
  text: 'Mevcut pazarlama faaliyetlerinizi, dijital görünürlüğünüzü ve satış altyapınızı inceleyelim.',
  primary: 'Büyüme Analizi Al',
  secondary: { label: 'Bizimle İletişime Geçin', href: '/iletisim' },
};

// Brand kit v1.0 visuals (representative, AI-generated: never present the
// people as real doctors, staff or clients). Desktop 16:9, mobile 4:5.
export const brandImages = {
  doctor: { desktop: '/brand/desktop/02-doctor-brand-desktop.webp', mobile: '/brand/mobile/02-doctor-brand-mobile.webp' },
  ads: { desktop: '/brand/desktop/03-medical-ads-desktop.webp', mobile: '/brand/mobile/03-medical-ads-mobile.webp' },
  journey: { desktop: '/brand/desktop/04-patient-journey-desktop.webp', mobile: '/brand/mobile/04-patient-journey-mobile.webp' },
  arctic: { desktop: '/brand/desktop/05-arctic-background-desktop.webp', mobile: '/brand/mobile/05-arctic-background-mobile.webp' },
  doctorCampaign: '/brand/transparent/06-doctor-campaign-cutout.webp',
  communication: '/brand/transparent/08-patient-communication-cutout.webp',
};
