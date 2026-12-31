// Hasta kazanma maliyeti ve performans pazarlama rehberlerinin (CNT-10) iki dildeki tek kaynağı; healthTourismGuides.mjs listesi üzerinden yayınlanır.
// Konu ayrımı: maliyet yazısı CPL, CPQL ve CAC hesabını; performans yazısı reklam, sayfa ve CRM'in birlikte yönetilmesini anlatır.
// ROAS, ROI ve aşama tanımları /blog/saglik-turizmi-nitelikli-lead-olcumu, platform bütçesi /blog/saglik-turizmi-reklam-butcesi-nasil-belirlenir.
// Bütün tutarlar varsayımsaldır ve öyle yazılır; sektör ortalaması veya müşteri sonucu verilmez.

const ADS_DATA = 'https://support.google.com/adspolicy/answer/7475709?hl=en';
const PII = 'https://support.google.com/analytics/answer/6366371?hl=en';
const ADS_HEALTH = 'https://support.google.com/adspolicy/answer/176031';
const RULE = 'https://www.resmigazete.gov.tr/eskiler/2025/11/20251112-2.htm';

const COST = '/blog/saglik-turizminde-hasta-kazanma-maliyeti';
const PERF = '/blog/saglik-turizmi-performans-pazarlama';
const MEASURE = '/blog/saglik-turizmi-nitelikli-lead-olcumu';
const BUDGET = '/blog/saglik-turizmi-reklam-butcesi-nasil-belirlenir';
const LEADS = '/blog/saglik-turizminde-lead-kalitesi';
const KEYWORDS = '/blog/saglik-turizmi-google-ads-anahtar-kelime-secimi';
const LAW = '/blog/saglik-turizmi-reklam-mevzuati-2026';
const LANDING = '/blog/saglik-turizmi-landing-page-nasil-olmali';
const CRM = '/hizmetler/saglik-turizmi-crm-yazilimi';
const SERVICE = '/hizmetler/performans-pazarlama';

const TR = { guide: true, hasEnglish: true, lang: 'tr', serviceCategory: 'Rehber', updated: '2026-12-27', faqTitle: 'Sık sorulan sorular', sourcesTitle: 'Kaynaklar' };
const EN = { guide: true, hasEnglish: true, lang: 'en', serviceCategory: 'Guide', updated: '2026-12-27', faqTitle: 'Frequently asked questions', sourcesTitle: 'Sources' };

const COST_GUIDE = {
  path: COST,
  tr: {
    ...TR,
    serviceName: 'Hasta kazanma maliyeti hesabı',
    title: 'Sağlık Turizminde Hasta Kazanma Maliyeti: CPL ve CAC',
    description: 'Hasta kazanma maliyeti nasıl hesaplanır? CPL, CPQL ve tam CAC farkı, örnek hasta hunisi, ortak giderlerin dağıtımı, hedef CAC ve kohort takibi.',
    h1: 'Sağlık turizminde hasta kazanma maliyeti nasıl hesaplanır?',
    lede: 'Reklam bütçesini form sayısına bölmek yalnız ilk adımı gösterir. Asıl soru, tedaviye gelen bir hastanın size toplam kaça mal olduğudur.',
    answer: {
      title: 'Kısa cevap',
      text: 'Üç ayrı hesap yapın. CPL, reklam harcamasının başvuru sayısına bölümüdür. CPQL, aynı harcamanın nitelikli başvuruya bölümüdür. Tam CAC ise reklam, ajans, içerik, yazılım ve ekip giderinin toplamını, gerçekten gelen yeni hasta sayısına böler. Bütçe kararını tam CAC ile verin.',
    },
    sections: [
      {
        id: 'fark',
        title: 'CPL ve CAC arasındaki fark nedir?',
        table: {
          head: ['Gösterge', 'Hesap', 'Cevapladığı soru'],
          rows: [
            ['Medya CPL', 'Reklam harcaması / tekil başvuru', 'Bir başvuru kaça geliyor?'],
            ['Medya CPQL', 'Reklam harcaması / nitelikli başvuru', 'Karşılayabileceğimiz bir başvuru kaça geliyor?'],
            ['Medya bazlı hasta maliyeti', 'Reklam harcaması / gelen yeni hasta', 'Reklamın hasta başına payı ne?'],
            ['Tam CAC', 'Bütün edinim gideri / gelen yeni hasta', 'Bir hasta kazanmak toplam ne tutuyor?'],
          ],
        },
        outro: 'CPL düşükken CAC yüksek olabilir. Ucuz ama ulaşılamayan başvurular reklam panelinde iyi görünür, ekibi yorar ve hasta getirmez.',
      },
      {
        id: 'tanim',
        title: 'Önce “hasta” kelimesini tanımlayın',
        intro: 'Bir raporda rezervasyon, diğerinde ödeme, üçüncüsünde tedavi sayılıyorsa sayılar karşılaştırılamaz. Bu yazıda hasta, kuruma gelip hizmet aldığı doğrulanan yeni kişidir.',
        bullets: [
          'Aynı kişi iki işlem yaptırırsa bir yeni hasta sayılır.',
          'Eski hastanın tekrar gelişi yeni edinim değildir.',
          'Rezervasyon ve ön ödeme ayrı ara aşamalardır; iptal olabilir.',
          'Henüz gelen hasta yoksa CAC “sıfır” değil, “henüz hesaplanamıyor” yazılır.',
        ],
      },
      {
        id: 'huni',
        title: 'Örnek hasta hunisi: 60.000 TL harcarsanız',
        intro: 'Rakamlar varsayımdır. Sektör ortalaması, fiyat önerisi veya müşteri sonucu değildir.',
        table: {
          head: ['Aşama', 'Kişi', 'Kişi başı reklam maliyeti'],
          rows: [
            ['Tekil başvuru', '100', '600 TL'],
            ['Nitelikli başvuru', '30', '2.000 TL'],
            ['Görüşme', '10', '6.000 TL'],
            ['Planını teyit eden', '4', '15.000 TL'],
            ['Gelen yeni hasta', '3', '20.000 TL'],
          ],
        },
        outro: `En büyük kayıp hangi iki satır arasındaysa önce orayı düzeltin. Başvurudan görüşmeye kayıp varsa sorun reklamda değil, [başvuru kalitesinde veya cevap süresinde](${LEADS}) olabilir.`,
      },
      {
        id: 'tam-cac',
        title: 'Tam CAC hangi giderleri içerir?',
        table: {
          head: ['Gider', 'Örnek pay'],
          rows: [
            ['Reklam harcaması', '60.000 TL'],
            ['Reklam yönetimi', '12.000 TL'],
            ['İçerik ve kreatif üretimi', '6.000 TL'],
            ['CRM ve iletişim yazılımı', '3.000 TL'],
            ['Hasta koordinasyon ekibi', '9.000 TL'],
            ['Toplam', '90.000 TL'],
          ],
        },
        outro: 'Üç yeni hasta için tam CAC 90.000 / 3 = 30.000 TL’dir. Aynı örnekte yalnız reklama bakan rapor 20.000 TL gösterirdi. Aracı kuruluş komisyonu ödüyorsanız onu da ekleyin. Tedavinin kendi maliyetini buraya koymayın; onu katkı hesabında düşeceksiniz.',
      },
      {
        id: 'ortak-gider',
        title: 'Ortak giderler kanallara nasıl dağıtılır?',
        items: [
          ['Koordinasyon ekibi', 'Görüşme sayısına veya harcanan saate göre.'],
          ['İçerik', 'Hangi ülke ve hizmet için hazırlandıysa ona.'],
          ['Yazılım', 'Aktif kayıt sayısına göre.'],
          ['Elinizde veri yoksa', 'Yaklaşık bir oran kullanın, yaklaşık olduğunu rapora yazın.'],
        ],
        outro: 'Yöntemi her ay değiştirmeyin. Yoksa iyileşmenin kampanyadan mı, hesaptan mı geldiğini anlayamazsınız.',
      },
      {
        id: 'kohort',
        title: 'Başvuru ayı ile tedavi ayı neden karıştırılmamalı?',
        intro: 'Ekimde yazan kişi aralıkta gelebilir. Ekim harcamasını ekimde tedavi olanlara bölerseniz başka ayların hastasını sayarsınız.',
        table: {
          head: ['Rapor', 'Ne gösterir?', 'Ne için kullanılır?'],
          rows: [
            ['Takvim raporu', 'O ayın harcaması ve hizmet yükü', 'Nakit ve kapasite'],
            ['Kohort raporu', 'Aynı ayda başvuranların sonradan ne yaptığı', 'Kanal ve bütçe kararı'],
            ['Açık kayıtlar', 'Henüz karar vermemiş kişiler', 'Takip planı'],
          ],
        },
        outro: 'Kohort, aynı dönemde başvuran kişilerin tek grup olarak izlenmesidir. Kaç gün bekleyeceğinizi kendi geçmiş kayıtlarınız söyler; her tedavinin karar süresi farklıdır.',
      },
      {
        id: 'karsilastirma',
        title: 'İki kampanya nasıl karşılaştırılır?',
        table: {
          head: ['Örnek', 'Kampanya A', 'Kampanya B'],
          rows: [
            ['Reklam harcaması', '30.000 TL', '30.000 TL'],
            ['Tekil başvuru', '100', '50'],
            ['Medya CPL', '300 TL', '600 TL'],
            ['Gelen yeni hasta', '2', '3'],
            ['Medya bazlı hasta maliyeti', '15.000 TL', '10.000 TL'],
          ],
        },
        outro: 'CPL’ye bakan A’yı seçer, hastaya bakan B’yi. Yine de iki ve üç hasta çok küçük sayılardır. Karar vermeden önce sürenin dolmasını ve sayının artmasını bekleyin.',
      },
      {
        id: 'hedef',
        title: 'Hedef CAC nasıl belirlenir?',
        steps: [
          ['Net geliri yazın', 'Örnek: tahsil edilen 120.000 TL.'],
          ['Tedavinin değişken giderini düşün', 'Örnek: 70.000 TL. Kalan katkı 50.000 TL.'],
          ['Kurumda kalması gereken payı ayırın', 'Örnek: 25.000 TL. Tam CAC en fazla 25.000 TL olabilir.'],
          ['Hedefi bütçeye çevirin', '10 hasta için toplam edinim bütçesi 250.000 TL’dir. Reklam dışı gider 70.000 TL ise platforma 180.000 TL kalır.'],
          ['Gerekli CPL’yi bulun', 'Başvuruların yüzde 5’i hasta oluyorsa 200 başvuru gerekir; karşılayabileceğiniz CPL 900 TL’dir. Oran yüzde 2,5’e düşerse sınır 450 TL olur.'],
        ],
        outro: `Vergi, iade ve genel giderleri mali müşavirinizle ekleyin. Platforma ayrılan tutarın gün gün planı [reklam bütçesi](${BUDGET}) yazısında.`,
      },
      {
        id: 'senaryo',
        title: 'Aynı CPL farklı sonuç verebilir mi?',
        intro: 'Evet. Üç senaryoda da 100.000 TL reklam, 40.000 TL diğer gider ve 100 başvuru var; medya CPL her birinde 1.000 TL.',
        table: {
          head: ['Senaryo', 'Yeni hasta', 'Medya bazlı maliyet', 'Tam CAC'],
          rows: [
            ['Düşük', '2', '50.000 TL', '70.000 TL'],
            ['Orta', '4', '25.000 TL', '35.000 TL'],
            ['Yüksek', '5', '20.000 TL', '28.000 TL'],
          ],
        },
        outro: 'Gelir döviz, gider TL ise hangi günün kurunu kullandığınızı da yazın. Teklif edilen, tahsil edilen ve iade edilen tutarları ayrı tutun.',
      },
      {
        id: 'hatalar',
        title: 'En sık yapılan hesap hataları',
        bullets: [
          'WhatsApp düğmesine tıklamayı hasta saymak',
          'Aynı kişinin mesajlarını ayrı başvuru yazmak',
          'Yalnız reklamı hesaplayıp buna CAC demek',
          'İptal ve iadeyi raporda göstermemek',
          'Ekibin yetişemediği başvuruyu reklamın hatası saymak',
          'Birkaç hastadan kesin sonuç çıkarmak',
          'Başvuru dosyasını sağlık bilgisiyle birlikte reklam platformuna yüklemek',
        ],
        outro: `Google, hassas kategorilerdeki dönüşümlerin gelişmiş dönüşümlerle ölçülmesine sınır koyar; yüklemeden önce politikayı okuyun. Hasta bilgisini [CRM’inizde](${CRM}) tutun, platforma yalnız izin verilen veriyi gönderin.`,
      },
    ],
    faq: [
      ['Sağlık turizminde iyi CPL kaç TL’dir?', 'Tek bir rakam yoktur. Ülke, tedavi, rekabet ve başvuru tanımı değişince CPL de değişir. Sizin için kabul edilebilir CPL’yi hedef CAC ve başvurudan hastaya dönüşüm oranı belirler.'],
      ['SEO’dan gelen hasta ücretsiz midir?', 'Hayır. Tıklama için ödeme yapmazsınız ama içerik, teknik çalışma ve ekip gideri vardır. Bu giderleri de hesaba katın.'],
      ['Rezervasyon maliyetiyle hasta maliyeti aynı mı?', 'Hayır. Rezervasyon iptal edilebilir. İkisini ayrı satırda gösterin.'],
      ['Bütçe ne zaman artırılmalı?', 'Karar süresi dolmuş başvurularda CAC hedefin altındaysa ve ekip yeni başvuruya yetişebiliyorsa. Ucuz başvuru tek başına yeterli neden değildir.'],
      ['Bu hesap ne sıklıkla yapılmalı?', 'Başvuruları her hafta, maliyeti ayda bir inceleyin. Tam CAC’yi, o ayın başvuruları sonuçlandığında yeniden hesaplayın.'],
    ],
    sources: [
      ['Google Ads: müşteri verisi politikaları (İngilizce)', ADS_DATA],
      ['Google Analytics: kişisel bilgi göndermeme kuralı (İngilizce)', PII],
    ],
    related: { title: 'Hesabı tamamlayın', text: `ROAS, ROI ve rapor sütunları [nitelikli lead ölçümü](${MEASURE}) yazısında. Reklam, sayfa ve takibin birlikte nasıl yönetildiğini [performans pazarlama](${PERF}) rehberinde okuyun. Kanalların maliyet dışındaki farkları [sağlık turizmi hasta bulma](/blog/saglik-turizminde-hasta-nasil-bulunur) rehberinde.` },
    cta: { title: 'Kendi CAC hesabınızı birlikte çıkaralım', text: 'Son üç ayın harcamasını, başvuru ve hasta sayısını getirin; eksik kalemi bulalım.', button: 'Strateji görüşmesi planla' },
  },
  en: {
    ...EN,
    serviceName: 'Patient acquisition cost',
    title: 'Patient Acquisition Cost in Health Tourism: CPL and CAC',
    description: 'How to calculate patient acquisition cost: CPL, CPQL and full CAC, a sample patient funnel, sharing common costs, target CAC and cohort tracking.',
    h1: 'How do you calculate patient acquisition cost in health tourism?',
    lede: 'Dividing the ad budget by the number of forms shows only the first step. The real question is what one patient who arrives for treatment costs you in total.',
    answer: {
      title: 'Short answer',
      text: 'Make three separate calculations. CPL is ad spend divided by enquiries. CPQL is the same spend divided by qualified enquiries. Full CAC divides all acquisition costs, including ads, agency, content, software and staff, by the new patients who actually came. Base budget decisions on full CAC.',
    },
    sections: [
      {
        id: 'fark',
        title: 'What is the difference between CPL and CAC?',
        table: {
          head: ['Measure', 'Calculation', 'Question it answers'],
          rows: [
            ['Media CPL', 'Ad spend / unique enquiries', 'What does an enquiry cost?'],
            ['Media CPQL', 'Ad spend / qualified enquiries', 'What does an enquiry we can serve cost?'],
            ['Media cost per patient', 'Ad spend / new patients', 'How much advertising goes into each patient?'],
            ['Full CAC', 'All acquisition costs / new patients', 'What does winning a patient cost in total?'],
          ],
        },
        outro: 'CPL can be low while CAC is high. Cheap enquiries that nobody can reach look good in the ad account, tire the team and bring no patients.',
      },
      {
        id: 'tanim',
        title: 'Define “patient” first',
        intro: 'If one report counts bookings, another payments and a third treatments, the numbers cannot be compared. In this guide a patient is a new person confirmed to have come and received care.',
        bullets: [
          'One person with two procedures counts as one new patient.',
          'A returning patient is not a new acquisition.',
          'Bookings and deposits are separate stages and can be cancelled.',
          'If no patient has come yet, CAC is not zero. Write “cannot be calculated yet”.',
        ],
      },
      {
        id: 'huni',
        title: 'A sample patient funnel: spending TRY 60,000',
        intro: 'The figures are assumptions. They are not an industry average, a price suggestion or a client result.',
        table: {
          head: ['Stage', 'People', 'Ad cost per person'],
          rows: [
            ['Unique enquiries', '100', 'TRY 600'],
            ['Qualified enquiries', '30', 'TRY 2,000'],
            ['Calls held', '10', 'TRY 6,000'],
            ['Plans confirmed', '4', 'TRY 15,000'],
            ['New patients', '3', 'TRY 20,000'],
          ],
        },
        outro: `Fix the step with the biggest loss first. If people drop out between the enquiry and the call, the problem may be [enquiry quality or reply time](${LEADS}), not the ads.`,
      },
      {
        id: 'tam-cac',
        title: 'Which costs belong in full CAC?',
        table: {
          head: ['Cost', 'Sample share'],
          rows: [
            ['Ad spend', 'TRY 60,000'],
            ['Ad management', 'TRY 12,000'],
            ['Content and creative work', 'TRY 6,000'],
            ['CRM and messaging software', 'TRY 3,000'],
            ['Patient coordination team', 'TRY 9,000'],
            ['Total', 'TRY 90,000'],
          ],
        },
        outro: 'For three new patients, full CAC is 90,000 / 3 = TRY 30,000. A report that looks only at ads would show TRY 20,000. If you pay facilitator commission, add it. Leave out the cost of the treatment itself; you deduct that when you calculate the margin.',
      },
      {
        id: 'ortak-gider',
        title: 'How do you share common costs between channels?',
        items: [
          ['Coordination team', 'By number of calls or hours spent.'],
          ['Content', 'By the country and service it was made for.'],
          ['Software', 'By active records.'],
          ['If you have no data', 'Use an estimate and say in the report that it is one.'],
        ],
        outro: 'Do not change the method every month. Otherwise you cannot tell whether the campaign improved or the arithmetic did.',
      },
      {
        id: 'kohort',
        title: 'Why keep the enquiry month apart from the treatment month?',
        intro: 'Someone who writes in October may arrive in December. If you divide October’s spend by October’s treatments, you count patients from other months.',
        table: {
          head: ['Report', 'What it shows', 'What it is for'],
          rows: [
            ['Calendar report', 'That month’s spend and workload', 'Cash and capacity'],
            ['Cohort report', 'What people who enquired in the same month did later', 'Channel and budget decisions'],
            ['Open records', 'People who have not decided yet', 'Follow-up plan'],
          ],
        },
        outro: 'A cohort is a group of people who enquired in the same period. Your own past records tell you how long to wait; the decision time differs by treatment.',
      },
      {
        id: 'karsilastirma',
        title: 'How do you compare two campaigns?',
        table: {
          head: ['Example', 'Campaign A', 'Campaign B'],
          rows: [
            ['Ad spend', 'TRY 30,000', 'TRY 30,000'],
            ['Unique enquiries', '100', '50'],
            ['Media CPL', 'TRY 300', 'TRY 600'],
            ['New patients', '2', '3'],
            ['Media cost per patient', 'TRY 15,000', 'TRY 10,000'],
          ],
        },
        outro: 'By CPL you would choose A, by patients B. Still, two and three patients are very small numbers. Wait until the decision period is over and the numbers grow.',
      },
      {
        id: 'hedef',
        title: 'How do you set a target CAC?',
        steps: [
          ['Write down net income', 'Example: TRY 120,000 collected.'],
          ['Deduct the variable cost of treatment', 'Example: TRY 70,000. The margin is TRY 50,000.'],
          ['Set aside what the clinic must keep', 'Example: TRY 25,000. Full CAC can be TRY 25,000 at most.'],
          ['Turn the target into a budget', 'For 10 patients the total acquisition budget is TRY 250,000. If non-ad costs are TRY 70,000, TRY 180,000 is left for the platforms.'],
          ['Find the CPL you can afford', 'If 5 per cent of enquiries become patients, you need 200 enquiries and can pay TRY 900 each. At 2.5 per cent the limit falls to TRY 450.'],
        ],
        outro: `Add tax, refunds and overheads with your accountant. Daily planning of the platform budget is in our [advertising budget](${BUDGET}) guide.`,
      },
      {
        id: 'senaryo',
        title: 'Can the same CPL give different results?',
        intro: 'Yes. All three scenarios have TRY 100,000 in ads, TRY 40,000 in other costs and 100 enquiries, so media CPL is always TRY 1,000.',
        table: {
          head: ['Scenario', 'New patients', 'Media cost per patient', 'Full CAC'],
          rows: [
            ['Low', '2', 'TRY 50,000', 'TRY 70,000'],
            ['Middle', '4', 'TRY 25,000', 'TRY 35,000'],
            ['High', '5', 'TRY 20,000', 'TRY 28,000'],
          ],
        },
        outro: 'If income is in foreign currency and costs in lira, note which day’s exchange rate you used. Keep quoted, collected and refunded amounts apart.',
      },
      {
        id: 'hatalar',
        title: 'The most common calculation mistakes',
        bullets: [
          'Counting a click on the WhatsApp button as a patient',
          'Recording one person’s messages as separate enquiries',
          'Calculating only the ads and calling it CAC',
          'Leaving cancellations and refunds out of the report',
          'Blaming the ads for enquiries the team could not handle',
          'Drawing firm conclusions from a few patients',
          'Uploading enquiry files with health information to an ad platform',
        ],
        outro: `Google restricts the use of enhanced conversions to measure sensitive categories; read the policy before you upload anything. Keep patient data in your [CRM](${CRM}) and send the platform only what is permitted.`,
      },
    ],
    faq: [
      ['What is a good CPL in health tourism?', 'There is no single figure. It changes with the country, treatment, competition and the way you define an enquiry. Your target CAC and enquiry-to-patient rate set the CPL you can accept.'],
      ['Are patients from SEO free?', 'No. You do not pay per click, but content, technical work and staff cost money. Include them.'],
      ['Is the cost of a booking the same as the cost of a patient?', 'No. Bookings can be cancelled. Show the two on separate lines.'],
      ['When should the budget go up?', 'When CAC is below target for enquiries whose decision period is over, and the team can handle more. Cheap enquiries alone are not a reason.'],
      ['How often should we do this?', 'Review enquiries weekly and costs monthly. Recalculate full CAC once that month’s enquiries have been settled.'],
    ],
    sources: [
      ['Google Ads: customer data policies', ADS_DATA],
      ['Google Analytics: avoid sending personal information', PII],
    ],
    related: { title: 'Complete the calculation', text: `ROAS, ROI and report columns are in our guide to [measuring qualified leads](${MEASURE}). The [performance marketing](${PERF}) guide explains how ads, pages and follow-up work together.` },
    cta: { title: 'Let’s work out your own CAC', text: 'Bring the spend, enquiries and patients of the past three months and we will find what is missing.', button: 'Plan a strategy call' },
  },
};

const PERF_GUIDE = {
  path: PERF,
  tr: {
    ...TR,
    serviceName: 'Performans pazarlama rehberi',
    title: 'Sağlık Turizmi Performans Pazarlama Rehberi',
    description: 'Sağlık turizmi performans pazarlama nedir? Reklam, açılış sayfası ve CRM veri akışı, CPL, MQL, SQL, CAC, negatif kelimeler ve aylık rapor şablonu.',
    h1: 'Sağlık turizmi performans pazarlama nedir, nasıl yönetilir?',
    lede: 'Gösterim ve beğeni hastaya dönüşmüyorsa sonuç sayılmaz. Performans pazarlamada her harcamanın hangi aşamaya kadar ilerlediğine bakılır.',
    answer: {
      title: 'Kısa cevap',
      text: 'Sağlık turizminde performans pazarlama; Google Ads ve Meta Ads kampanyalarını, açılış sayfasını ve CRM’i tek hatta bağlayıp bütçeyi gerçek sonuca göre yönetmektir. Başarı tıklamayla veya form sayısıyla değil; nitelikli başvuru, görüşme, gelen hasta ve hasta edinme maliyetiyle (CAC) ölçülür.',
    },
    sections: [
      {
        id: 'fark',
        title: 'Genel sağlık reklamcılığından farkı ne?',
        table: {
          head: ['Konu', 'Görünürlük reklamı', 'Performans pazarlama'],
          rows: [
            ['Hedef', 'Kliniğin tanınması', 'Uygun başvuru ve gelen hasta'],
            ['Bakılan sayı', 'Gösterim, takipçi, beğeni', 'Nitelikli başvuru, görüşme, CAC'],
            ['Reklam nereye gider?', 'Çoğu zaman ana sayfaya veya profile', 'Tek tedaviyi anlatan [açılış sayfasına](/saglik-turizmi-landing-page)'],
            ['Bütçe nasıl değişir?', 'Takvime göre', 'Aşama verisine göre'],
            ['Reklam ekibi neyi bilir?', 'Panelde görüneni', 'CRM’de başvurunun ne olduğunu'],
          ],
        },
        outro: 'İkisi rakip değildir. Hasta kliniği hiç tanımıyorsa ilk aramada güvenmesi zorlaşır. Ama iki işin bütçesini ve raporunu ayrı tutun.',
      },
      {
        id: 'akis',
        title: 'Reklam, açılış sayfası ve CRM nasıl bağlanır?',
        steps: [
          ['Arama veya akış', 'Kişi Google’da tedavisini arar ya da Instagram’da hekimin anlatımını görür.'],
          ['Açılış sayfası', `Reklamdaki tedaviyi, hekimi, yetki belgesini ve süreci tek sayfada bulur. Ayrıntısı [landing page](${LANDING}) rehberinde.`],
          ['İletişim', 'Form doldurur, arar veya WhatsApp’tan yazar.'],
          ['CRM kaydı', 'Başvuru; kampanya, anahtar kelime ve reklam bilgisini taşıyan UTM etiketiyle kaydolur.'],
          ['Koordinatör', 'Hastanın dilinde döner ve aşamayı günceller.'],
          ['Geri bildirim', 'Reklam ekibi hangi kampanyanın görüşmeye ve hastaya dönüştüğünü görür, bütçeyi buna göre değiştirir.'],
        ],
        outro: 'Son adım yoksa elinizde performans pazarlama değil, yalnız reklam vardır.',
      },
      {
        id: 'gostergeler',
        title: 'CPL, MQL, SQL ve CAC ne anlama gelir?',
        table: {
          head: ['Gösterge', 'Açılımı', 'Hangi soruya cevap verir?'],
          rows: [
            ['CPL', 'Başvuru başına reklam maliyeti', 'Reklam ilgi çekiyor mu?'],
            ['MQL oranı', 'Ülke, dil ve hizmet ölçütüne uyan başvurular / bütün başvurular', 'Doğru kişilere mi ulaşıyoruz?'],
            ['SQL oranı', 'Görüşmeyi kabul edip değerlendirmeye geçenler / MQL', 'İletişim ve bilgilendirme işliyor mu?'],
            ['Hasta kabul oranı', 'Gelen hastalar / SQL', 'Teklif ve takip işliyor mu?'],
            ['Medya CAC', 'Reklam harcaması / gelen yeni hasta', 'Reklamın hasta başına payı ne?'],
            ['Tam CAC', 'Bütün edinim gideri / gelen yeni hasta', 'Bir hasta toplam ne tutuyor?'],
          ],
        },
        outro: `MQL pazarlamanın, SQL hasta ekibinin uygun bulduğu başvurudur. Tanımları iki ekip birlikte yazsın. Tıbbi uygunluğu ikisi de belirlemez; o karar hekimindir. Hesapların örneği [hasta kazanma maliyeti](${COST}) yazısında.`,
      },
      {
        id: 'yapi',
        title: 'Kampanyalar ülke ve branşa göre nasıl ayrılır?',
        intro: 'Tek kampanyada beş ülke varsa hangisinin işe yaradığını göremezsiniz. Adlandırma bile işi kolaylaştırır:',
        table: {
          head: ['Örnek kampanya', 'Neden ayrı?'],
          rows: [
            ['İngiltere · implant · tam eşleme', 'Ne istediğini bilen kişi; sayfa doğrudan implantı anlatır'],
            ['İngiltere · All-on-4 · sıralı eşleme', 'Farklı işlem, farklı soru ve farklı sayfa'],
            ['Almanya · saç ekimi · Almanca', 'Dil, saat ve koordinatör değişir'],
            ['Marka adı aramaları', 'Kliniği zaten tanıyan kişi; diğer sonuçlarla karışmamalı'],
          ],
        },
        outro: `Negatif anahtar kelimeler bütçeyi korur. Diş kampanyasında “dental nurse jobs” gibi iş aramaları baştan çıkarılabilir. “Free” veya “cheap” geçen aramalarda önce gelen başvuruya bakın. Ayrıntı [anahtar kelime ve negatif kelime](${KEYWORDS}) rehberinde.`,
      },
      {
        id: 'karar',
        title: 'Hangi veride ne yapılır?',
        table: {
          head: ['Gördüğünüz', 'Olası neden', 'İlk hareket'],
          rows: [
            ['Tıklama var, başvuru yok', 'Sayfa reklamın sözünü sürdürmüyor', 'Sayfanın ilk ekranını ve formu deneyin'],
            ['Başvuru çok, MQL az', 'Arama terimi veya hedefleme geniş', 'Arama terimlerini okuyup negatif ekleyin'],
            ['MQL iyi, görüşme az', 'Geç cevap veya yanlış dil', 'Reklamı değil, nöbet düzenini değiştirin'],
            ['Görüşme iyi, gelen az', 'Teklif belirsiz veya takip yok', 'Teklif metnini ve hatırlatmayı düzeltin'],
            ['Her aşama iyi, ekip dolu', 'Kapasite sınırı', 'Bütçeyi artırmayın, önce ekibi büyütün'],
          ],
        },
      },
      {
        id: 'kural',
        title: 'Yayından önce hangi kurallar kontrol edilir?',
        items: [
          ['Türkiye mevzuatı', 'Yurt dışına sponsorlu tanıtım için yetki belgesi, ayrı site veya hesap ve Türkçe dışındaki dil gerekir. Türkiye hedeflenmez.'],
          ['Google Ads', 'Sağlık ve ilaç politikası ülkeye göre değişir; bazı ürün ve hizmetler kısıtlıdır.'],
          ['Meta', 'Kişinin bedenini kusurlu gösteren anlatım ve görsellerden kaçının; güncel sağlık kuralını okuyun.'],
          ['Söz', 'Tedavi garantisi, “ağrısız”, “kesin çözüm” gibi ifadeler kullanılmaz.'],
        ],
        outro: `Maddeler ve şartların tamamı [reklam mevzuatı](${LAW}) yazısında.`,
      },
      {
        id: 'rapor',
        title: 'Aylık performans raporunda neler olmalı?',
        steps: [
          ['Harcama', 'Net medya bütçesi ve para birimi.'],
          ['Başvuru', 'Toplam, tekil ve nitelikli sayı.'],
          ['Görüşme', 'Tedavi planı aşamasına geçen kişi.'],
          ['Hasta', 'Gelen kişi ve tahsil edilen gelir; kurumun kaydından alınır.'],
          ['Sonuç', 'CAC, ROAS ve henüz karar vermemiş kayıtlar.'],
          ['Karar', 'Gelecek ay ne değişecek ve neden? Bu satır boşsa rapor yarımdır.'],
        ],
        outro: `ROAS ve ROI hesabı [nitelikli lead ölçümü](${MEASURE}) rehberinde. Yönetimi bize bırakmak isterseniz [performans pazarlama hizmetimizin](${SERVICE}) kapsamına bakın.`,
      },
    ],
    faq: [
      ['CPL düşükse kampanya başarılı mı?', 'Hayır. Telefona cevap vermeyen yüzlerce ucuz form ekibi yorar. Gelen hasta başına maliyete bakın.'],
      ['Medya CAC ile tam CAC arasındaki fark nedir?', 'Medya CAC yalnız Google ve Meta’ya ödenen tutarı kullanır. Tam CAC; ajans, koordinatör, tercüman, CRM ve varsa aracı komisyonunu da ekler.'],
      ['Performans pazarlama sonuçları ne kadar sürede alınır?', 'İlk başvurular reklam onaylandıktan sonra gelebilir; kesin süre söylenemez. Kimin hastaya dönüştüğü, tedavinin karar süresi dolunca anlaşılır. İlk haftalarda uygun başvuruya bakın.'],
      ['Google Ads mi, Meta Ads mi ile başlanmalı?', 'Tedavisini arayan kişi varsa Google Ads. Hizmetinizi önce göstermeniz gerekiyorsa Meta Ads. İkisini aynı gün açarsanız küçük bütçede ikisini de öğrenemezsiniz.'],
      ['SEO performans pazarlamanın parçası mı?', 'Harcama modeli farklıdır ama aynı CRM’de ölçülmelidir. Böylece organik başvurunun da kaça geldiğini ve hastaya dönüp dönmediğini görürsünüz.'],
    ],
    sources: [
      ['Google Ads: sağlık ve ilaç politikası (İngilizce)', ADS_HEALTH],
      ['Google Ads: müşteri verisi politikaları (İngilizce)', ADS_DATA],
      ['Resmî Gazete 33075: Sağlık Hizmetlerinde Tanıtım ve Bilgilendirme Yönetmeliği, madde 5 ve 8', RULE],
    ],
    related: { title: 'Devamını okuyun', text: `Önce kendi [hasta kazanma maliyetinizi](${COST}) hesaplayın, sonra [reklam bütçenizi](${BUDGET}) belirleyin. Kampanyayı ilk kez açacaksanız [sağlık turizmi reklamları](/saglik-turizmi-reklami-nasil-verilir) rehberindeki sırayı izleyin.` },
    cta: { title: 'Kampanyanızın hangi aşamada takıldığını bulalım', text: 'Reklam hesabınızı ve son ayın başvuru listesini kişisel bilgiler olmadan getirin; ilk düzeltilecek yeri birlikte seçelim.', button: 'Strateji görüşmesi planla' },
  },
  en: {
    ...EN,
    serviceName: 'Performance marketing guide',
    title: 'Performance Marketing in Health Tourism: A Guide',
    description: 'What performance marketing means in health tourism: how ads, landing pages and CRM connect, CPL, MQL, SQL and CAC, negative keywords and a monthly report.',
    h1: 'What is performance marketing in health tourism, and how is it managed?',
    lede: 'Impressions and likes are not results if they never lead to patients. Performance marketing follows how far each part of the budget actually got.',
    answer: {
      title: 'Short answer',
      text: 'Performance marketing in health tourism connects Google Ads and Meta Ads campaigns, the landing page and the CRM, and manages the budget by real results. Success is not measured by clicks or forms, but by qualified enquiries, calls, patients who arrive and patient acquisition cost (CAC).',
    },
    sections: [
      {
        id: 'fark',
        title: 'How does it differ from general healthcare advertising?',
        table: {
          head: ['Topic', 'Awareness advertising', 'Performance marketing'],
          rows: [
            ['Goal', 'Making the clinic known', 'Suitable enquiries and patients who arrive'],
            ['Numbers watched', 'Impressions, followers, likes', 'Qualified enquiries, calls, CAC'],
            ['Where does the ad lead?', 'Often the home page or profile', 'A landing page about one treatment'],
            ['How does the budget change?', 'By the calendar', 'By stage data'],
            ['What does the ad team know?', 'What the ad account shows', 'What happened to the enquiry in the CRM'],
          ],
        },
        outro: 'The two are not rivals. If patients have never heard of the clinic, trust is harder to win on the first search. But keep their budgets and reports apart.',
      },
      {
        id: 'akis',
        title: 'How do ads, landing page and CRM connect?',
        steps: [
          ['Search or feed', 'Someone searches Google for a treatment or sees a doctor explaining it on Instagram.'],
          ['Landing page', `They find the treatment, doctor, authorisation and process on one page. See our [landing page](${LANDING}) guide.`],
          ['Contact', 'They fill in the form, call or write on WhatsApp.'],
          ['CRM record', 'The enquiry is saved with a UTM tag carrying the campaign, keyword and ad.'],
          ['Coordinator', 'Replies in the patient’s language and updates the stage.'],
          ['Feedback', 'The ad team sees which campaign led to calls and patients, and moves the budget accordingly.'],
        ],
        outro: 'Without the last step you have advertising, not performance marketing.',
      },
      {
        id: 'gostergeler',
        title: 'What do CPL, MQL, SQL and CAC mean?',
        table: {
          head: ['Measure', 'Meaning', 'Question it answers'],
          rows: [
            ['CPL', 'Ad cost per enquiry', 'Do the ads attract interest?'],
            ['MQL rate', 'Enquiries matching country, language and service / all enquiries', 'Do we reach the right people?'],
            ['SQL rate', 'People who accept a call and move to assessment / MQL', 'Do contact and information work?'],
            ['Acceptance rate', 'Patients who arrive / SQL', 'Do quotes and follow-up work?'],
            ['Media CAC', 'Ad spend / new patients', 'How much advertising goes into each patient?'],
            ['Full CAC', 'All acquisition costs / new patients', 'What does a patient cost in total?'],
          ],
        },
        outro: `An MQL is an enquiry marketing considers suitable; an SQL is one the patient team does. Both teams should write the definitions together. Neither decides medical suitability; the doctor does. Worked examples are in [patient acquisition cost](${COST}).`,
      },
      {
        id: 'yapi',
        title: 'How do you split campaigns by country and specialty?',
        intro: 'With five countries in one campaign you cannot see which one works. Even clear naming helps:',
        table: {
          head: ['Sample campaign', 'Why separate?'],
          rows: [
            ['UK · implants · exact match', 'People who know what they want; the page is about implants'],
            ['UK · All-on-4 · phrase match', 'A different procedure, question and page'],
            ['Germany · hair transplant · German', 'Language, time and coordinator change'],
            ['Brand name searches', 'People who already know the clinic; keep them apart from other results'],
          ],
        },
        outro: `Negative keywords protect the budget. In a dental campaign, job searches such as “dental nurse jobs” can be excluded from the start. For “free” or “cheap”, look at the enquiries first. See our guide to [keywords and negative keywords](${KEYWORDS}).`,
      },
      {
        id: 'karar',
        title: 'Which data calls for which action?',
        table: {
          head: ['What you see', 'Likely cause', 'First move'],
          rows: [
            ['Clicks but no enquiries', 'The page does not continue the ad’s message', 'Test the first screen and the form'],
            ['Many enquiries, few MQLs', 'Search terms or targeting too broad', 'Read the search terms and add negatives'],
            ['Good MQLs, few calls', 'Late replies or the wrong language', 'Change the rota, not the ads'],
            ['Good calls, few arrivals', 'Unclear quote or no follow-up', 'Fix the quote text and reminders'],
            ['Every stage good, team full', 'Capacity limit', 'Do not raise the budget; grow the team first'],
          ],
        },
      },
      {
        id: 'kural',
        title: 'Which rules do you check before launch?',
        items: [
          ['Turkish law', 'Sponsored promotion abroad requires an authorisation certificate, a separate website or account and a language other than Turkish. Turkey is not targeted.'],
          ['Google Ads', 'The healthcare and medicines policy differs by country, and some products and services are restricted.'],
          ['Meta', 'Avoid text and images that present a person’s body as flawed, and read the current health rules.'],
          ['Promises', 'No treatment guarantees, and no “painless” or “definite solution”.'],
        ],
        outro: `All articles and conditions are in our guide to [advertising law](${LAW}).`,
      },
      {
        id: 'rapor',
        title: 'What belongs in a monthly performance report?',
        steps: [
          ['Spend', 'Net media budget and currency.'],
          ['Enquiries', 'Total, unique and qualified.'],
          ['Calls', 'People who reached the treatment plan stage.'],
          ['Patients', 'People who came and income collected, from the clinic’s records.'],
          ['Result', 'CAC, ROAS and records still undecided.'],
          ['Decision', 'What changes next month, and why? If this line is empty, the report is unfinished.'],
        ],
        outro: `ROAS and ROI are explained in [measuring qualified leads](${MEASURE}). If you want us to manage it, see the scope of our [performance marketing service](${SERVICE}).`,
      },
    ],
    faq: [
      ['Is a campaign successful if CPL is low?', 'No. Hundreds of cheap forms from people who never pick up the phone tire the team. Look at the cost per patient who arrives.'],
      ['What is the difference between media CAC and full CAC?', 'Media CAC uses only what you pay Google and Meta. Full CAC adds the agency, coordinator, interpreter, CRM and any facilitator commission.'],
      ['How long until performance marketing shows results?', 'First enquiries can come once ads are approved, but no one can give a definite time. You learn who became a patient when the decision period ends. In the first weeks, watch suitable enquiries.'],
      ['Should we start with Google Ads or Meta Ads?', 'Google Ads if people already search for the treatment. Meta Ads if you first need to show the service. With a small budget, starting both on the same day teaches you little about either.'],
      ['Is SEO part of performance marketing?', 'The spending model differs, but it should be measured in the same CRM. Then you can see what organic enquiries cost and whether they become patients.'],
    ],
    sources: [
      ['Google Ads: healthcare and medicines policy', ADS_HEALTH],
      ['Google Ads: customer data policies', ADS_DATA],
      ['Official Gazette 33075: Regulation on Promotion and Information in Health Services, Articles 5 and 8 (Turkish)', RULE],
    ],
    related: { title: 'Read further', text: `Work out your own [patient acquisition cost](${COST}) first, then set your [advertising budget](${BUDGET}).` },
    cta: { title: 'Let’s find where your campaign gets stuck', text: 'Bring your ad account and last month’s enquiry list without personal details, and we will choose the first fix together.', button: 'Plan a strategy call' },
  },
};

export const COST_GUIDES = [COST_GUIDE, PERF_GUIDE];
