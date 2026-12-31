// Hasta bulma ve pazarlama planı rehberlerinin (CNT-01) iki dildeki tek kaynağı; healthTourismGuides.mjs listesi üzerinden yayınlanır.
// Konu ayrımı: "yurt dışından hasta" yazısı ülke ve kanal kurulumunu; "hasta bulma" yazısı kendi kanalın, acente ve satın alınan başvuru seçimini;
// "pazarlama" yazısı 90 günlük planı; "dijital pazarlama rehberi" dijital kanalların görev paylaşımını anlatır. Hizmetin sahibi /saglik-turizmi-dijital-pazarlama.
// Örnek sayılar varsayımdır ve öyle yazılır. Komisyon oranı, dönüşüm oranı ve sonuç süresi için kaynak bulunmadığından rakam verilmez.

const RULE = 'https://www.resmigazete.gov.tr/eskiler/2025/04/20250426-2.htm';
const PROMO = 'https://www.resmigazete.gov.tr/eskiler/2025/11/20251112-2.htm';
const ADS_HEALTH = 'https://support.google.com/adspolicy/answer/176031';
const HELPFUL = 'https://developers.google.com/search/docs/fundamentals/creating-helpful-content';
const AGENTS = 'https://healthturkiye.gov.tr/tr/agency';

const ABROAD = '/blog/yurt-disindan-hasta-nasil-bulunur';
const FIND = '/blog/saglik-turizminde-hasta-nasil-bulunur';
const PLAN = '/blog/saglik-turizmi-pazarlamasi-nasil-yapilir';
const DIGITAL = '/blog/saglik-turizminde-dijital-pazarlama-rehberi';
const COST = '/blog/saglik-turizminde-hasta-kazanma-maliyeti';
const PERF = '/blog/saglik-turizmi-performans-pazarlama';
const BUDGET = '/blog/saglik-turizmi-reklam-butcesi-nasil-belirlenir';
const COUNTRY = '/blog/uluslararasi-seo-hedef-ulke-secimi';
const LEADS = '/blog/saglik-turizminde-lead-kalitesi';
const MEASURE = '/blog/saglik-turizmi-nitelikli-lead-olcumu';
const SETUP = '/blog/saglik-turizmi-crm-nasil-kurulur';
const UNIT = '/blog/uluslararasi-hasta-departmani-nasil-kurulur';
const LAW = '/blog/saglik-turizmi-reklam-mevzuati-2026';
const LANDING = '/blog/saglik-turizmi-landing-page-nasil-olmali';
const AGENCY_LIST = '/blog/turkiyede-saglik-turizmi-yapan-acentalar';
const FACILITATOR = '/saglik-turizmi/araci-kurumlar';
const CHATGPT = '/blog/chatgptde-klinik-nasil-gorunur';
const SERVICE = '/saglik-turizmi-dijital-pazarlama';
const ACQUISITION = '/uluslararasi-hasta-kazanimi';

const TR = { guide: true, hasEnglish: true, lang: 'tr', serviceCategory: 'Rehber', updated: '2026-12-27', faqTitle: 'Sık sorulan sorular', sourcesTitle: 'Kaynaklar' };
const EN = { guide: true, hasEnglish: true, lang: 'en', serviceCategory: 'Guide', updated: '2026-12-27', faqTitle: 'Frequently asked questions', sourcesTitle: 'Sources' };

const S = {
  rule: [['Resmî Gazete 32882: Uluslararası Sağlık Turizmi ve Turistin Sağlığı Hakkında Yönetmelik', RULE], ['Official Gazette 32882: Regulation on International Health Tourism and Tourist Health (Turkish)', RULE]],
  promo: [['Resmî Gazete 33075: Sağlık Hizmetlerinde Tanıtım ve Bilgilendirme Yönetmeliği, madde 8', PROMO], ['Official Gazette 33075: Regulation on Promotion and Information in Health Services, Article 8 (Turkish)', PROMO]],
  ads: [['Google Ads: sağlık ve ilaç politikası (İngilizce)', ADS_HEALTH], ['Google Ads: healthcare and medicines policy', ADS_HEALTH]],
  helpful: [['Google Arama: yararlı ve güvenilir içerik oluşturma (İngilizce)', HELPFUL], ['Google Search: creating helpful, reliable content', HELPFUL]],
  agents: [['HealthTürkiye: yetkili acenteler', AGENTS], ['HealthTürkiye: authorised agencies', AGENTS]],
};
const sources = (lang, ...keys) => keys.map(key => S[key][lang]);

const ABROAD_GUIDE = {
  path: ABROAD,
  tr: {
    ...TR,
    serviceName: 'Yurt dışından hasta bulma',
    title: 'Yurt Dışından Hasta Nasıl Bulunur? Adım Adım Rehber',
    description: 'Yurt dışından hasta bulma: kapasite, hedef ülke, Google Ads, Meta, SEO, GEO, açılış sayfası, WhatsApp ve CRM. Örnek huni ve bir sayfalık başlangıç planı.',
    h1: 'Yurt dışından hasta nasıl bulunur?',
    lede: 'Sağlık turizminde hasta bulma, çok dilli pazarlama ve hasta iletişimini birlikte gerektirir. Reklam bir kişiyi sayfanıza getirir. Onu hastaya dönüştüren; doğru ülke, açık bilgi ve kendi dilinde verilen cevaptır.',
    answer: {
      title: 'Kısa cevap',
      text: 'Yurt dışından hasta bulmak için tek ülke ve tek tedaviyle başlayın. Önce ekibinizin hangi dilde kaç kişiyle görüşebileceğini yazın. Sonra o tedaviyi anlatan bir sayfa hazırlayın, arayan kişilere Google Ads ile ulaşın, her başvuruyu CRM’e kaydedin. Başarıyı mesaj sayısıyla değil, tedaviye gelen hastayla ölçün.',
    },
    sections: [
      {
        id: 'kapasite',
        title: 'Reklamdan önce hangi kapasiteyi yazmalısınız?',
        intro: 'Yabancı hasta kazanımı, kliniğin gerçekten yapabildiği işle başlar. Uluslararası hasta kazanımı için hazırladığınız plan da bu sayılara dayanmalı. Karşılayamayacağınız başvuru için para ödemeyin.',
        bullets: [
          'Haftada kaç yeni hastayla görüşebilirsiniz?',
          'Hangi dili, hangi saatlerde kim konuşuyor?',
          'Hekim gelen belgeleri kaç günde değerlendiriyor?',
          'Karşılama, konaklama ve kontrol günlerini kim takip ediyor?',
          'Yetki belgeniz ve yurt dışına yönelik ayrı siteniz hazır mı?',
        ],
        outro: `Son soruda eksik varsa önce onu tamamlayın. Şartlar [reklam mevzuatı](${LAW}) yazısında.`,
      },
      {
        id: 'ulke',
        title: 'Hedef ülke nasıl seçilir?',
        table: {
          head: ['Bakılacak konu', 'Sorulacak soru', 'Neyi belirler?'],
          rows: [
            ['Arama', 'Bu tedavi o ülkede hangi kelimelerle aranıyor?', 'Sayfanın ve reklamın dili'],
            ['İletişim', 'Ekip bu dilde rahat görüşebiliyor mu?', 'Başvurudan sonraki kayıp'],
            ['Seyahat', 'Uçuş, vize ve kalış süresi uygun mu?', 'Hastanın ilk soruları'],
            ['Rekabet', 'Diğer klinikler neyi anlatmıyor?', 'Sizin farkınız'],
            ['Geçmiş kayıt', 'Bu ülkeden daha önce kim, nasıl geldi?', 'İlk deneme bütçesi'],
          ],
        },
        outro: `İngiltere ve Almanya’yı aynı metinle hedeflemeyin; dil kadar soru da değişir. Puanlamalı seçim için [hedef ülke seçimi](${COUNTRY}) rehberini kullanın.`,
      },
      {
        id: 'kanallar',
        title: 'Hangi kanal ne işe yarar?',
        intro: 'Aynı kişi önce Instagram’da hekiminizi görüp, sonra Google’da adınızı arayıp en son WhatsApp’tan yazabilir. Bu yüzden kanalları yarıştırmayın, görev verin.',
        items: [
          ['Google Ads', 'Tedaviyi şimdi arayan kişiye ulaşır. Bilgi arayanla klinik arayanı ayrı reklam grubuna koyun.'],
          ['Meta ve Instagram', 'Kişi o an tedavi aramıyordur. Hekimi, süreci ve kliniği tanıtmak için uygundur.'],
          ['SEO', 'Hastanın karar verirken sorduğu soruları kendi dilinde cevaplar. Yavaş büyür, reklam durunca hemen kesilmez.'],
          ['GEO', `ChatGPT gibi araçların kliniğinizi doğru tanıması için ad, hekim ve hizmet bilgisini tutarlı yapar. Başlangıç: [ChatGPT’de klinik nasıl görünür](${CHATGPT}).`],
          ['Yetkili aracı kuruluş', `Kendi ağından hasta yönlendirir. Belgesini kontrol edin; adımlar [acentalar](${AGENCY_LIST}) rehberinde.`],
        ],
      },
      {
        id: 'sayfa',
        title: 'Açılış sayfası hangi soruları cevaplamalı?',
        bullets: [
          'Bu tedavi nedir, kimlere uygun olmayabilir?',
          'Kim tedavi edecek, uzmanlığı ne?',
          'Kaç gün kalmak ve kaç kez kontrole gelmek gerekiyor?',
          'Fiyat neye göre değişiyor, neler dahil?',
          'Yazdıktan sonra kim, hangi dilde dönecek?',
          'Eve döndükten sonra kime ulaşılacak?',
        ],
        outro: `Reklam implant diyorsa sayfa implantla başlamalı, ana sayfayla değil. Düzen için [landing page](${LANDING}) rehberine bakın.`,
      },
      {
        id: 'takip',
        title: 'WhatsApp ve CRM neden birlikte kurulmalı?',
        intro: 'Başvuru yalnız telefonda kalırsa, izne çıkan çalışanla birlikte kaybolur. Her kayıtta şunlar olmalı:',
        bullets: [
          'Tek sorumlu kişi',
          'Bir sonraki işin tarihi',
          'Hastanın dili, ülkesi ve ilgilendiği hizmet',
          'Hangi reklamdan veya sayfadan geldiği',
          'Görüşme bittiyse nedeni',
        ],
        outro: `Hastanın gönderdiği raporu reklam ekibiyle paylaşmayın. Kurulum adımları [CRM rehberinde](${SETUP}), ekibin görev dağılımı [hasta departmanı](${UNIT}) yazısında.`,
      },
      {
        id: 'huni',
        title: '100 başvurudan kaç hasta gelir?',
        intro: 'Bunun genel bir cevabı yoktur. Aşağıdaki sayılar yalnız hesabı göstermek için uydurulmuş bir örnektir.',
        table: {
          head: ['Aşama', 'Kişi', 'Kayıp büyükse nereye bakılır?'],
          rows: [
            ['Tekil başvuru', '100', 'Reklam ve sayfa'],
            ['Ulaşılan', '60', 'Cevap süresi, numara ve dil'],
            ['Nitelikli', '30', 'Hedef ülke ve arama terimleri'],
            ['Görüşme yapılan', '10', 'Randevu ve hatırlatma düzeni'],
            ['Planını teyit eden', '4', 'Teklifin açıklığı ve güven'],
            ['Tedaviye gelen', '3', 'Seyahat ve iptal nedenleri'],
          ],
        },
        outro: `Kendi sayılarınızı aynı tabloya yazın. Harcamayı ekleyince [hasta kazanma maliyetiniz](${COST}) ortaya çıkar.`,
      },
      {
        id: 'brif',
        title: 'Bir sayfalık başlangıç planında neler olmalı?',
        steps: [
          ['Hedef', 'Tek ülke, tek tedavi, tek dil. Neden seçtiğinizi bir cümleyle yazın.'],
          ['Kapasite', 'Haftada kaç görüşme yapılabileceği.'],
          ['Sayfa', 'Adresi, hekim onayı ve yetki belgesinin göründüğü yer.'],
          ['Kanal ve bütçe', `İlk kanal ve kaybetmeyi göze aldığınız [deneme bütçesi](${BUDGET}).`],
          ['Kayıt', 'Başvurunun düştüğü yer ve sorumlu kişi. Yayından önce kendi telefonunuzla bir deneme yapın.'],
          ['Karar günü', 'Hangi tarihte, hangi sayıya bakıp devam edeceğiniz.'],
        ],
      },
      {
        id: 'hatalar',
        title: 'Hangi hatalar bütçeyi boşa harcar?',
        bullets: [
          'Beş ülkeyi aynı anda açıp hiçbirinden yeterli veri toplayamamak',
          'Ucuz mesajı hasta gibi raporlamak',
          'Reklamda başka, sayfada başka, telefonda başka şey söylemek',
          'Tıbbi uygunluğu satış puanıyla belirlemek',
          'Sıralama veya hasta sayısı garantisine güvenmek',
          'Dilini kimsenin konuşmadığı bir ülkeye reklam vermek',
        ],
        outro: `Ülke, kanal ve takip kurulumunu birlikte yapmak isterseniz [uluslararası hasta kazanımı](${ACQUISITION}) sayfasına bakın.`,
      },
    ],
    faq: [
      ['Yurt dışından hasta nasıl getirilir?', 'Başvuruyu bulmak ilk adımdır. Ardından hekim ön değerlendirme yapar, yazılı teklif verilir, randevu ve yolculuk planlanır. Bunun için kliniğin sağlık turizmi yetki belgesi olmalı. Konaklama ve transfer gibi aracılık işlerini ise yetkili aracı kuruluş yürütür.'], ['Yurt dışından hasta bulmak için yalnızca reklam yeterli mi?', 'Hayır. Reklam ilgiyi getirir. Sayfa soruyu cevaplamıyor ve ekip kendi dilinde dönmüyorsa başvuru hastaya dönüşmez.'],
      ['Hangi ülkeyle başlanmalı?', 'Ekibinizin dilini konuştuğu ve daha önce hasta aldığınız ülke en güvenli başlangıçtır. Böyle bir kayıt yoksa tek ülkede küçük bir deneme yapın.'],
      ['SEO mu, reklam mı önce yapılmalı?', 'Hızlı veri için reklam, kalıcı görünürlük için SEO gerekir. Bütçe azsa önce iyi bir tedavi sayfası hazırlayın; ikisi de o sayfayı kullanır.'],
      ['ChatGPT’de görünmek hasta getirmeyi garanti eder mi?', 'Hayır. Görünmek de garanti edilemez. Doğru ve tutarlı bilgi, aracın kliniğinizi yanlış anlatma olasılığını azaltır.'],
      ['En önemli rapor hangisidir?', `Başvurunun gelen hastaya kadar izlendiği rapor. Sütunları [nitelikli lead ölçümü](${MEASURE}) yazısında bulabilirsiniz.`],
    ],
    sources: sources(0, 'promo', 'ads', 'helpful'),
    related: { title: 'Sıradaki adım', text: `Kendi kanalınız mı, acente mi kararsızsanız [hasta bulma yöntemleri](${FIND}) yazısını okuyun. İlk üç ayı [pazarlama planı](${PLAN}) ile kurun.` },
    cta: { title: 'İlk ülkenizi ve kanalınızı birlikte seçelim', text: 'Konuştuğunuz dilleri, haftalık görüşme sayınızı ve öne çıkarmak istediğiniz tedaviyi getirin.', button: 'Strateji görüşmesi planla' },
  },
  en: {
    ...EN,
    serviceName: 'Finding patients abroad',
    title: 'How to Find Patients Abroad: A Step-by-Step Guide',
    description: 'How clinics find patients abroad: capacity, target country, Google Ads, Meta, SEO, GEO, landing page, WhatsApp and CRM, with a sample funnel and plan.',
    h1: 'How do you find patients abroad?',
    lede: 'An ad brings a person to your page. The right country, clear information and a reply in their own language turn them into a patient.',
    answer: {
      title: 'Short answer',
      text: 'Start with one country and one treatment. First write down how many people your team can talk to, and in which language. Then prepare a page about that treatment, reach people searching for it with Google Ads and record every enquiry in the CRM. Measure success by patients who arrive, not by messages.',
    },
    sections: [
      {
        id: 'kapasite',
        title: 'What capacity should you write down before advertising?',
        intro: 'Winning international patients starts with what the clinic can really do. Do not pay for enquiries you cannot handle.',
        bullets: [
          'How many new patients can you talk to each week?',
          'Who speaks which language, and at what hours?',
          'How many days does the doctor need to review documents?',
          'Who manages arrival, accommodation and check-up days?',
          'Do you have the authorisation certificate and a separate website for patients abroad?',
        ],
        outro: `If the last answer is no, complete that first. The conditions are in our [advertising law](${LAW}) guide.`,
      },
      {
        id: 'ulke',
        title: 'How do you choose a target country?',
        table: {
          head: ['Topic', 'Question', 'What it decides'],
          rows: [
            ['Search', 'Which words do people there use for this treatment?', 'The language of the page and ads'],
            ['Contact', 'Can the team talk comfortably in this language?', 'Losses after the enquiry'],
            ['Travel', 'Do flights, visas and length of stay fit?', 'The patient’s first questions'],
            ['Competition', 'What do other clinics leave unexplained?', 'How you differ'],
            ['Past records', 'Who has come from this country, and how?', 'The first test budget'],
          ],
        },
        outro: `Do not target the UK and Germany with the same text; the questions differ as much as the language. For a scored choice, use the [target country](${COUNTRY}) guide.`,
      },
      {
        id: 'kanallar',
        title: 'What is each channel good for?',
        intro: 'The same person may see your doctor on Instagram, search your name on Google and finally write on WhatsApp. Give channels roles instead of making them compete.',
        items: [
          ['Google Ads', 'Reaches people searching for the treatment now. Keep people seeking information and people seeking a clinic in separate ad groups.'],
          ['Meta and Instagram', 'The person is not looking for treatment at that moment. Use it to introduce the doctor, process and clinic.'],
          ['SEO', 'Answers the questions patients ask while deciding, in their language. It grows slowly and does not stop at once when ads stop.'],
          ['GEO', `Keeps names, doctors and services consistent so that tools like ChatGPT describe your clinic correctly. Start with [how clinics appear in ChatGPT](${CHATGPT}).`],
          ['Authorised facilitator', `Refers patients from its own network. Check the certificate; the steps are in the [agencies](${AGENCY_LIST}) guide.`],
        ],
      },
      {
        id: 'sayfa',
        title: 'Which questions should the landing page answer?',
        bullets: [
          'What is this treatment, and who may it not suit?',
          'Who will treat me, and what is their specialty?',
          'How many days must I stay and how many check-ups are needed?',
          'What does the price depend on, and what is included?',
          'After I write, who replies and in which language?',
          'Whom do I contact once I am home?',
        ],
        outro: `If the ad says implants, the page should open with implants, not with your home page. See the [landing page](${LANDING}) guide.`,
      },
      {
        id: 'takip',
        title: 'Why set up WhatsApp and the CRM together?',
        intro: 'If enquiries stay on one phone, they disappear when that employee goes on leave. Every record needs:',
        bullets: [
          'One person responsible',
          'The date of the next step',
          'The patient’s language, country and service of interest',
          'The ad or page they came from',
          'The reason, if the conversation has ended',
        ],
        outro: `Do not share patients’ medical reports with the ad team. Setup steps are in the [CRM guide](${SETUP}), team roles in the [patient department](${UNIT}) guide.`,
      },
      {
        id: 'huni',
        title: 'How many patients come from 100 enquiries?',
        intro: 'There is no general answer. The numbers below are invented only to show the calculation.',
        table: {
          head: ['Stage', 'People', 'If the loss is large, check'],
          rows: [
            ['Unique enquiries', '100', 'Ads and page'],
            ['Reached', '60', 'Reply time, number and language'],
            ['Qualified', '30', 'Target country and search terms'],
            ['Calls held', '10', 'Appointments and reminders'],
            ['Plans confirmed', '4', 'Clarity of the quote and trust'],
            ['Arrived for treatment', '3', 'Travel and reasons for cancelling'],
          ],
        },
        outro: `Put your own numbers in the same table. Add the spend and you get your [patient acquisition cost](${COST}).`,
      },
      {
        id: 'brif',
        title: 'What belongs in a one-page starting plan?',
        steps: [
          ['Target', 'One country, one treatment, one language. Write one sentence on why.'],
          ['Capacity', 'How many calls you can hold each week.'],
          ['Page', 'Its address, the doctor’s approval and where the certificate is shown.'],
          ['Channel and budget', `The first channel and a [test budget](${BUDGET}) you can afford to lose.`],
          ['Record', 'Where enquiries arrive and who is responsible. Test it from your own phone before launch.'],
          ['Decision day', 'The date and the number on which you will decide to continue.'],
        ],
      },
      {
        id: 'hatalar',
        title: 'Which mistakes waste the budget?',
        bullets: [
          'Opening five countries at once and learning little from any of them',
          'Reporting cheap messages as patients',
          'Saying one thing in the ad, another on the page and a third on the phone',
          'Letting a sales score decide medical suitability',
          'Trusting guaranteed rankings or patient numbers',
          'Advertising in a country whose language nobody on the team speaks',
        ],
        outro: `If you want to set up country, channel and follow-up together, see [international patient acquisition](${ACQUISITION}).`,
      },
    ],
    faq: [
      ['How do you bring patients from abroad to the clinic?', 'Finding the enquiry is the first step. A doctor then makes an initial assessment, you send a written quote, and the appointment and trip are planned. The clinic needs a health tourism certificate. An authorised facilitator handles services such as accommodation and transfer.'], ['Is advertising enough to find patients abroad?', 'No. Ads bring interest. If the page does not answer the question and nobody replies in the patient’s language, the enquiry does not become a patient.'],
      ['Which country should we start with?', 'The safest start is a country whose language your team speaks and from which you have already had patients. Without such records, run a small test in one country.'],
      ['Should SEO or ads come first?', 'Ads give fast data, SEO gives lasting visibility. With a small budget, prepare a good treatment page first; both will use it.'],
      ['Does appearing in ChatGPT guarantee patients?', 'No, and appearing cannot be guaranteed either. Correct, consistent information makes it less likely that the tool describes your clinic wrongly.'],
      ['Which report matters most?', `The one that follows an enquiry until the patient arrives. Its columns are in [measuring qualified leads](${MEASURE}).`],
    ],
    sources: sources(1, 'promo', 'ads', 'helpful'),
    related: { title: 'Next step', text: `If you are choosing between your own channel and an agency, read [ways to find patients](${FIND}). Build the first three months with the [marketing plan](${PLAN}).` },
    cta: { title: 'Let’s choose your first country and channel', text: 'Bring the languages you speak, your weekly call capacity and the treatment you want to promote.', button: 'Plan a strategy call' },
  },
};

const FIND_GUIDE = {
  path: FIND,
  tr: {
    ...TR,
    updated: '2026-12-31',
    serviceName: 'Sağlık turizmi hasta bulma yöntemleri',
    title: 'Sağlık Turizmi Hasta Bulma: Kendi Kanalınız mı, Acente mi?',
    description: 'Sağlık turizmi hasta bulma yöntemleri: kendi reklamınız, acente anlaşmaları, lead satışı ve eski hastalar. Farkları, riskleri ve sözleşmede sorulacaklar.',
    h1: 'Sağlık turizminde hasta nasıl bulunur: kendi kanalınız mı, acente mi?',
    lede: 'Sağlık turizmi hasta kazanımı için hastayı kendiniz bulabilir, acenteden alabilir veya başvuru satın alabilirsiniz. Üçünün parası, riski ve size bıraktığı şey farklıdır.',
    answer: {
      title: 'Kısa cevap',
      text: 'Sağlık turizminde hasta dört yoldan gelir: kliniğin kendi dijital kanalı, yetkili aracı kuruluş, organik arama ve eski hastaların tavsiyesi. Dil bilen ekibiniz yoksa yetkili acenteyle başlamak kolaydır. Uzun vadede hasta kaydının ve marka bilinirliğinin sizde kalması için kendi kanalınızı da kurun.',
    },
    sections: [
      {
        id: 'trafik-lead-hasta',
        title: 'Trafik, lead ve hasta neden aynı şey değil?',
        table: {
          head: ['Kavram', 'Ne demek?', 'Yanılma payı', 'Asıl bakılacak şey'],
          rows: [
            ['Trafik', 'Siteye gelen ziyaret', 'İş arayan, öğrenci veya bot olabilir', 'Hedef ülkeden gelen ve tedavi sayfasını okuyan kişi'],
            ['Lead (başvuru)', 'Telefon veya e-posta bırakan kişi', 'Merak eden veya ulaşılamayan kişi olabilir', 'Nitelikli başvuru oranı'],
            ['Hasta', 'Kuruma gelip hizmet alan kişi', 'Rezervasyonu hasta saymak', 'Gelen kişi ve tahsil edilen gelir'],
          ],
        },
        outro: 'Site ayda 50 bin ziyaret alıp hiç hasta getirmeyebilir. Toplantıda hangi satırdan söz ettiğinizi baştan söyleyin.',
      },
      {
        id: 'dort-kanal',
        title: 'Hasta getirme yöntemleri nelerdir?',
        table: {
          head: ['Yöntem', 'Ne gerekir?', 'Artısı', 'Eksisi'],
          rows: [
            ['Kendi reklamınız', 'Yetki belgesi, sayfa, dil bilen ekip, CRM', 'Kayıt, mesaj ve fiyat sizde kalır', 'Kurulum emeği ve öğrenme bütçesi ister'],
            ['Yetkili aracı kuruluş', 'Sözleşme ve belge kontrolü', 'Dil ve organizasyon desteği hazırdır', 'Hasta sizi değil acenteyi tanıyabilir'],
            ['SEO ve GEO', 'Hekim onaylı içerik, zaman', 'Tıklama başına ödeme yoktur', 'Etkisi yavaş ortaya çıkar'],
            ['Eski hastanın tavsiyesi', 'İyi bakım ve dönüş sonrası takip', 'Güven baştan vardır', 'Tek başına büyütmek zordur'],
          ],
        },
      },
      {
        id: 'hangisi',
        title: 'Kliniğinize hangisi uygun?',
        items: [
          ['Yabancı hasta deneyiminiz yok', `Bir iki [yetkili aracı kuruluşla](${FACILITATOR}) başlayın ve hastanın sorduğu her soruyu not edin.`],
          ['Dil bilen bir çalışanınız var', 'Tek ülkede küçük reklam denemesi yapın, acente anlaşmasını da sürdürün.'],
          ['Başvuru çok, gelen az', `Yeni kanal aramayın. Önce [başvuru kalitesine](${LEADS}) ve takibe bakın.`],
          ['Hastaların çoğu tek acenteden geliyor', 'O acente giderse ne olacağını hesaplayın; ikinci kanalı şimdi kurun.'],
        ],
      },
      {
        id: 'nereden-baslanir',
        title: 'Yabancı hasta bulmak için nereden başlanır?',
        intro: 'Hiç yabancı hastanız yoksa her kanalı aynı anda açmayın. Bu sıra, önce başvuruyu karşılayabildiğinizi görmenizi sağlar.',
        steps: [
          ['Yetkinizi kontrol edin', 'Yurt dışına sponsorlu tanıtım için [sağlık turizmi yetki belgesi](/saglik-turizmi-yetki-belgesi) gerekir. Belge yoksa reklam bütçesi ayırmayın.'],
          ['Tek ülke ve tek tedavi seçin', 'Ekibinizin dilini konuştuğu ülkeyle, hekiminizin sık yaptığı tedaviyi eşleştirin.'],
          ['Hastanın okuyacağı sayfayı hazırlayın', 'Hekim, süreç, kalış süresi ve fiyata nelerin dahil olduğu o dilde tek sayfada yazsın.'],
          ['Cevap verecek kişiyi belirleyin', 'İlk mesaja kimin, hangi saatlerde döneceği belli olmadan hiçbir kanalı açmayın.'],
          ['Tek kanalla deneyin', 'Hastanız tedaviyi arıyorsa [Google Ads](/saglik-turizmi-google-ads), önce sizi tanıması gerekiyorsa [Meta reklamları](/saglik-turizmi-meta-reklamlari) veya bir aracı kuruluşla başlayın.'],
          ['Gelmeyen hastayı da yazın', 'Ulaşılamayan, vazgeçen ve başka klinik seçen kişilerin nedenini kaydedin. İkinci kanal kararını bu kayıt verir.'],
        ],
      },
      {
        id: 'anlasma',
        title: 'Acente anlaşmasında neler yazmalı?',
        intro: 'Tedavi organizasyonu yapan kişi veya kuruluşun yetki belgesi olmalı. Belgesiz birinden hasta yönlendirme hizmeti almayın.',
        steps: [
          ['Belge ve unvan', 'Yetki belgesindeki ad sözleşmedeki adla aynı mı?'],
          ['Ücret', 'Neyin karşılığında, ne zaman ödenecek; iptalde ne olacak?'],
          ['Kapsam', 'Tercüman, otel ve transfer kime ait?'],
          ['Söylenecekler', 'Hastaya fiyat ve tedavi hakkında kim konuşacak? Tıbbi söz verilmez.'],
          ['Hasta kaydı', 'Kimlik ve sağlık bilgisini kim, hangi izinle tutacak?'],
          ['Çakışma', 'Hasta hem size hem acenteye yazdıysa kimin hastası sayılacak?'],
          ['Sorun', 'Şikâyette ve kontrol gerektiğinde hastayı kim arayacak?'],
        ],
        outro: 'Komisyon için geçerli resmî bir oran bulamadık; bu yüzden rakam yazmıyoruz. Teklifleri aynı kapsam üzerinden karşılaştırın ve sözleşmeyi avukatınıza gösterin.',
      },
      {
        id: 'lead-satisi',
        title: 'Lead satışı yapan firmadan başvuru alınır mı?',
        intro: 'Satın alınan listedeki kişi sizi hiç duymamış olabilir. Ödemeden önce şu soruları yazılı sorun:',
        bullets: [
          'Kişi, bilgisinin sizin kliniğinize verileceğini biliyor muydu? İzin metnini görebilir miyim?',
          'Aynı başvuru kaç kliniğe satılıyor?',
          'Hangi reklamı veya formu doldurdu, ne zaman?',
          'Ulaşılamayan veya yanlış numara için iade var mı?',
          'Listede sağlık bilgisi var mı? Varsa hangi izinle alındı?',
        ],
        outro: 'İzin metni gösterilemiyorsa almayın. Rızası olmayan kişiye tanıtım mesajı göndermek yönetmeliğe de aykırıdır. Firma ayrıca tedavi organizasyonu yapıyorsa yetki belgesini isteyin.',
      },
      {
        id: 'ekip',
        title: 'Hasta koordinasyon ekibi ne yapmalı?',
        bullets: [
          'Hastanın dilinde, söz verilen saatte dönmek',
          'Tedaviyi övmek yerine sıradaki adımı anlatmak',
          'Tıbbi soruyu hekime iletmek ve cevabı takip etmek',
          'Teklifi neyin dahil olmadığıyla birlikte yazmak',
          'Karar vermeyen hastayı sıkıştırmadan, belirlenen günde yeniden aramak',
          'Vazgeçme nedenini kaydetmek',
        ],
        outro: `Ekip hastayı ameliyata ikna etmez. Bilgi verir, karar hastanın ve hekimindir. Görev dağılımı [uluslararası hasta departmanı](${UNIT}) rehberinde.`,
      },
    ],
    faq: [
      ['Sağlık turizmi acenteleri hasta başına ne kadar komisyon alır?', 'Resmî ve tek bir oran yoktur. Tedaviye, kapsama ve anlaşmaya göre değişir. Teklifi yazılı alın ve [hasta kazanma maliyetinize](' + COST + ') ekleyin.'],
      ['Yabancı hasta kazanımında en hızlı yöntem hangisi?', 'Arama reklamı çoğu zaman ilk başvuruyu organik aramadan önce getirir. Ama hasta gelip gelmeyeceğini sayfa, ekip ve tedavinin karar süresi belirler. Kesin süre veren firmaya temkinli yaklaşın.'],
      ['Hastadan depozito alınmalı mı?', 'Bu kliniğin ticari kararıdır. Alıyorsanız tutarı, neyin karşılığı olduğunu ve iade şartını hasta ödemeden önce onun dilinde yazın.'],
      ['Aracı kuruluş olmadan hasta kabul edilebilir mi?', 'Evet. Yetkili sağlık tesisi doğrudan başvuran hastayı kabul edebilir.'],
      ['Overseas hasta satıyor veya yönlendiriyor mu?', 'Hayır. [Sağlık turizmi reklam ajansıyız](/); kliniğin kendi başvuru kanalını kurar ve yönetiriz.'],
    ],
    sources: sources(0, 'rule', 'promo', 'agents'),
    related: { title: 'Kendi kanalınızı kurun', text: `Ülke ve kanal adımları [yurt dışından hasta bulma](${ABROAD}) rehberinde, reklamın hastaya kadar izlenmesi [performans pazarlama](${PERF}) yazısında.` },
    cta: { title: 'Hastanın hangi yoldan geleceğini birlikte planlayalım', text: 'Bugün hastalarınızın nereden geldiğini kabaca yazıp getirin; eksik kanalı bulalım.', button: 'Strateji görüşmesi planla' },
  },
  en: {
    ...EN,
    serviceName: 'Ways to find patients',
    title: 'Finding Health Tourism Patients: Own Channel or Agency?',
    description: 'Ways to find health tourism patients: your own ads, agency agreements, bought leads and past patients. Differences, risks and questions for the contract.',
    h1: 'How do clinics find health tourism patients: own channel or agency?',
    lede: 'You can find patients yourself, receive them from an agency or buy enquiries. Each differs in cost, risk and what you are left with.',
    answer: {
      title: 'Short answer',
      text: 'Health tourism patients come in four ways: the clinic’s own digital channel, authorised facilitators, organic search and recommendations from past patients. If nobody on your team speaks the language, an authorised agency is the easier start. Build your own channel too, so that patient records and brand recognition stay with you.',
    },
    sections: [
      {
        id: 'trafik-lead-hasta',
        title: 'Why are traffic, leads and patients not the same?',
        table: {
          head: ['Term', 'Meaning', 'How it misleads', 'What to look at'],
          rows: [
            ['Traffic', 'Visits to the site', 'May be job seekers, students or bots', 'People from the target country who read the treatment page'],
            ['Lead (enquiry)', 'Someone who leaves a phone number or email', 'May be curious or unreachable', 'Share of qualified enquiries'],
            ['Patient', 'Someone who comes and receives care', 'Counting bookings as patients', 'People who came and income collected'],
          ],
        },
        outro: 'A site can have 50,000 visits a month and bring no patients. Say which row you mean at the start of the meeting.',
      },
      {
        id: 'dort-kanal',
        title: 'What are the ways to bring in patients?',
        table: {
          head: ['Way', 'What it needs', 'Advantage', 'Drawback'],
          rows: [
            ['Your own ads', 'Certificate, page, staff who speak the language, CRM', 'Records, message and price stay with you', 'Takes setup work and a learning budget'],
            ['Authorised facilitator', 'Contract and certificate check', 'Language and travel support are ready', 'Patients may know the agency, not you'],
            ['SEO and GEO', 'Doctor-approved content, time', 'No payment per click', 'Results appear slowly'],
            ['Past patients', 'Good care and follow-up at home', 'Trust exists from the start', 'Hard to scale on its own'],
          ],
        },
      },
      {
        id: 'hangisi',
        title: 'Which one suits your clinic?',
        items: [
          ['You have no experience with foreign patients', `Start with one or two [authorised facilitators](${FACILITATOR}) and note every question patients ask.`],
          ['Someone on your team speaks the language', 'Run a small ad test in one country and keep the agency agreement.'],
          ['Many enquiries, few arrivals', `Do not look for a new channel. Check [enquiry quality](${LEADS}) and follow-up first.`],
          ['Most patients come from one agency', 'Work out what happens if it leaves, and build a second channel now.'],
        ],
      },
      {
        id: 'nereden-baslanir',
        title: 'Where should a clinic with no foreign patients start?',
        intro: 'Opening every channel at once hides the real problem. Prove that you can handle a handful of enquiries first.',
        steps: [
          ['Authorisation first', 'Sponsored promotion aimed abroad requires the Turkish [health tourism authorisation certificate](/saglik-turizmi-yetki-belgesi). Without it, do not set aside an ad budget.'],
          ['One country, one treatment', 'Match a language your team speaks with a procedure your doctor performs often.'],
          ['A page worth landing on', 'Put the doctor, the process, the length of stay and what the price covers on a single page in the patient’s language.'],
          ['A named person to reply', 'Decide who answers the first message and during which hours before any channel goes live.'],
          ['One channel as a test', 'Use [Google Ads](/saglik-turizmi-google-ads) where people already search for the treatment. Use [Meta ads](/saglik-turizmi-meta-reklamlari) or a facilitator where they need to get to know you first.'],
          ['A record of those who did not come', 'Note why people dropped out or chose another clinic. That list tells you which channel to add next.'],
        ],
      },
      {
        id: 'anlasma',
        title: 'What should an agency agreement say?',
        intro: 'Anyone who organises treatment must hold an authorisation certificate. Do not take patient referrals from someone without one.',
        steps: [
          ['Certificate and name', 'Is the name on the certificate the same as in the contract?'],
          ['Fee', 'What is it for, when is it paid and what happens on cancellation?'],
          ['Scope', 'Who provides the interpreter, hotel and transfer?'],
          ['What is said', 'Who talks to the patient about price and treatment? No medical promises.'],
          ['Patient records', 'Who keeps identity and health data, and with what permission?'],
          ['Overlap', 'If the patient wrote to both of you, whose patient is it?'],
          ['Problems', 'Who calls the patient about complaints or check-ups?'],
        ],
        outro: 'We found no official commission rate, so we give no figure. Compare offers on the same scope and show the contract to your lawyer.',
      },
      {
        id: 'lead-satisi',
        title: 'Should you buy leads from a lead seller?',
        intro: 'People on a bought list may never have heard of you. Before paying, ask in writing:',
        bullets: [
          'Did the person know their details would go to your clinic? Can I see the consent text?',
          'How many clinics receive the same enquiry?',
          'Which ad or form did they fill in, and when?',
          'Is there a refund for wrong or unreachable numbers?',
          'Does the list contain health information? If so, with what permission?',
        ],
        outro: 'If the consent text cannot be shown, do not buy. Sending promotional messages without consent also breaks the Turkish regulation. If the company organises treatment as well, ask for its certificate.',
      },
      {
        id: 'ekip',
        title: 'What should the patient coordination team do?',
        bullets: [
          'Reply in the patient’s language at the promised time',
          'Explain the next step instead of praising the treatment',
          'Pass medical questions to the doctor and follow up the answer',
          'Write quotes that also say what is not included',
          'Call undecided patients again on the agreed day, without pressure',
          'Record why someone decided against it',
        ],
        outro: `The team does not talk anyone into surgery. It informs; the patient and doctor decide. Roles are in the [international patient department](${UNIT}) guide.`,
      },
    ],
    faq: [
      ['What commission do health tourism agencies charge per patient?', `There is no single official rate. It depends on treatment, scope and agreement. Get the offer in writing and add it to your [patient acquisition cost](${COST}).`],
      ['What is the fastest way to win foreign patients?', 'Search ads usually bring first enquiries before organic search does. Whether patients come depends on the page, the team and how long the decision takes. Be careful with anyone who promises a date.'],
      ['Should we take a deposit?', 'That is the clinic’s business decision. If you do, state the amount, what it covers and the refund terms in the patient’s language before they pay.'],
      ['Can we accept patients without a facilitator?', 'Yes. An authorised facility can accept patients who apply directly.'],
      ['Does Overseas sell or refer patients?', 'No. We are a [medical tourism advertising agency](/); we build and manage the clinic’s own enquiry channel.'],
    ],
    sources: sources(1, 'rule', 'promo', 'agents'),
    related: { title: 'Build your own channel', text: `Country and channel steps are in [finding patients abroad](${ABROAD}); following ads through to patients is in [performance marketing](${PERF}).` },
    cta: { title: 'Let’s plan how patients will reach you', text: 'Bring a rough note of where your patients come from today and we will find the missing channel.', button: 'Plan a strategy call' },
  },
};

const PLAN_GUIDE = {
  path: PLAN,
  tr: {
    ...TR,
    updated: '2026-12-30',
    serviceName: 'Sağlık turizmi pazarlama planı',
    title: 'Sağlık Turizmi Pazarlaması Nasıl Yapılır? 90 Günlük Plan',
    description: 'Sağlık turizmi pazarlaması nasıl yapılır? Pazar seçimi puanı, B2B ve B2C farkı, 90 günlük plan, SEO, GEO, reklam, CRM ve takip edilecek göstergeler.',
    h1: 'Sağlık turizmi pazarlaması nasıl yapılır?',
    lede: 'Yurt dışı hasta kazanımı için pazarlama planı reklamla başlamaz. Önce kime, hangi tedaviyi, hangi dilde anlatacağınıza karar verirsiniz.',
    answer: {
      title: 'Kısa cevap',
      text: 'Sağlık turizmi pazarlaması beş adımdan oluşur: yetki belgesini ve mecrayı hazırlamak, ülke ve tedavi seçmek, tedavi sayfasını kurmak, reklam ve organik görünürlüğü başlatmak, başvuruyu gelen hastaya kadar izlemek. İlk 90 günde tek ülke ve tek tedaviyle çalışın; ikinci pazarı ilk sonuçlara göre açın.',
    },
    sections: [
      {
        id: 'sinir',
        title: 'Başlamadan önce hangi sınırlar bilinmeli?',
        bullets: [
          'Yurt dışına sponsorlu tanıtımı yalnız yetki belgeli sağlık tesisi ve aracı kuruluş yapabilir.',
          'Tanıtım ayrı bir site veya hesapta, Türkçe dışındaki bir dilde yapılır; Türkiye hedeflenmez.',
          'Üstünlük iddiası, yanıltıcı görsel ve kesin sonuç sözü kullanılmaz.',
          'Hedef ülkenin reklam kuralı ve platform politikası ayrıca kontrol edilir.',
        ],
        outro: `Maddeleriyle birlikte tamamı [reklam mevzuatı](${LAW}) yazısında.`,
      },
      {
        id: 'puan',
        title: 'Ülke ve tedavi nasıl puanlanır?',
        intro: 'Her aday ülkeye 1 ile 5 arasında puan verin. Aşağıdaki puanlar yalnız örnektir; kendi kayıtlarınızla doldurun.',
        table: {
          head: ['Ölçüt', 'İngiltere (örnek)', 'Almanya (örnek)', 'Neye bakılır?'],
          rows: [
            ['Dil bilen ekip', '5', '2', 'Görüşme yapabilen kişi ve saat'],
            ['Geçmiş hasta', '3', '4', 'Kendi kayıtlarınız'],
            ['Arama', '4', '4', 'Tedavinin o dildeki aramaları'],
            ['Yol ve kalış', '4', '4', 'Uçuş, vize, kontrol günü'],
            ['Kural', '3', '2', 'Ülkenin sağlık reklamı kuralları'],
            ['Toplam', '19', '16', 'Yüksek puan ilk deneme adayıdır'],
          ],
        },
        outro: 'Tek bir ölçüt 1 ise toplamı yüksek olsa da durun. Dilini kimsenin konuşmadığı ülkede en iyi reklam bile sonuç vermez. Tedaviyi, hekiminizin sık yaptığı ve kalış süresi belli olan işlemlerden seçin: diş, saç ekimi, göz, tüp bebek, estetik veya yüz cerrahisi gibi.',
      },
      {
        id: 'b2b-b2c',
        title: 'B2B ve B2C pazarlama arasındaki fark nedir?',
        table: {
          head: ['Konu', 'B2C: hastaya', 'B2B: kuruma'],
          rows: [
            ['Kiminle konuşulur?', 'Tedavi arayan kişi ve ailesi', 'Yetkili aracı kuruluş, sigorta, yurt dışındaki kurum'],
            ['Ana kanal', 'Arama, [sosyal medya](/hizmetler/sosyal-medya-yonetimi), [web sitesi](/hizmetler/web-sitesi-landing-page)', 'Fuar, LinkedIn, birebir görüşme'],
            ['Ne sorar?', 'Kim yapacak, kaç gün, ne kadar?', 'Kapasite, belge, sözleşme, şikâyet süreci'],
            ['Neyle ölçülür?', 'Nitelikli başvuru ve gelen hasta', 'İmzalanan anlaşma ve yönlendirilen hasta'],
          ],
        },
        outro: 'İkisini aynı sayfada anlatmayın. Hasta komisyon bilgisini, iş ortağı da hasta hikâyesini aramaz.',
      },
      {
        id: 'doksan-gun',
        title: '90 günlük plan nasıl görünür?',
        table: {
          head: ['Dönem', 'Yapılacak iş', 'Bittiğini gösteren kanıt'],
          rows: [
            ['1.–15. gün', 'Belge, site, ülke, tedavi ve kapasite kontrolü', 'Bir sayfalık yazılı plan'],
            ['16.–30. gün', 'Tedavi sayfası, hekim onayı, CRM ve ölçüm', 'Deneme başvurusu kayda düştü'],
            ['31.–60. gün', 'Tek ülkede arama reklamı, haftalık terim kontrolü', 'Nitelikli başvuru listesi ve ret nedenleri'],
            ['61.–75. gün', 'En büyük kaybın olduğu aşamayı düzeltme', 'Önceki ve sonraki sayı'],
            ['76.–90. gün', 'Devam, değiştir veya durdur kararı', 'Gerekçeli karar notu'],
          ],
        },
        outro: 'Süreler plan içindir, sonuç sözü değildir. Tedavinin karar süresi uzunsa 90. günde gelen hasta yerine görüşme sayısına bakmanız gerekebilir.',
      },
      {
        id: 'kanallar',
        title: 'SEO, GEO, reklam ve CRM planın neresinde?',
        items: [
          ['Google Ads', 'Tedaviyi arayan kişiden hızlı veri toplar; hangi kelimenin nitelikli başvuru getirdiğini gösterir.'],
          ['Meta Ads', 'Hekimi ve süreci tanıtır. Hasta görüntüsünde belgelenmiş rıza gerekir. Kapsamı [sağlık turizmi Meta reklam ajansı](/saglik-turizmi-meta-reklamlari) sayfasında.'],
          ['Medikal SEO', 'Reklamda işe yarayan soruları kalıcı sayfalara dönüştürür.'],
          ['GEO', 'Klinik, hekim ve hizmet bilgisini yapay zekâ araçlarının doğru okuyabileceği hâle getirir. İkinci bir tıbbi görüş değildir.'],
          ['CRM', 'Bütün kanalların sonucunu tek yerde toplar. Plan bununla ölçülür.'],
        ],
        outro: `Sağlık turizmi reklam yönetimi ile sağlık turizmi CRM stratejisi ayrı ekiplerde kalırsa plan ikiye bölünür. Kanalların birbirine nasıl bağlandığını [dijital pazarlama rehberinde](${DIGITAL}) anlattık.`,
      },
      {
        id: 'kpi',
        title: 'Hangi göstergeler (KPI) takip edilir?',
        table: {
          head: ['Aşama', 'Gösterge', 'Ne sıklıkla?'],
          rows: [
            ['İlgi', 'Hedef ülkeden gelen tedavi sayfası ziyareti', 'Haftalık'],
            ['Başvuru', 'Tekil ve nitelikli başvuru, CPL', 'Haftalık'],
            ['İletişim', 'İlk insan cevabına kadar geçen süre', 'Haftalık'],
            ['Karar', 'Görüşme ve teyit edilen plan', 'Aylık'],
            ['Hasta', 'Gelen hasta, hasta kabul oranı, CAC', 'Aylık'],
          ],
        },
        outro: `Ucuz form tek başına başarı değildir. Örnek: 10 avroya alınan 100 formdan kimse gelmeyebilir, 80 avroya alınan 10 başvurudan üç kişi gelebilir. Hesabı [hasta kazanma maliyeti](${COST}) yazısıyla yapın.`,
      },
      {
        id: 'strateji',
        title: 'Sağlık turizmi pazarlama stratejileri neden sonuç vermez?',
        intro: 'Sorun çoğu zaman reklamın kendisinde değil, plandaki eksik bir halkadadır. Belirtiyi bulun, önce ona ait kaydı kontrol edin.',
        table: {
          head: ['Belirti', 'Olası neden', 'Kontrol', 'Düzeltme'],
          rows: [
            ['Ziyaret var, başvuru yok', 'Sayfa hastanın sorusunu yanıtlamıyor veya form çalışmıyor', 'Telefondan deneme başvurusu gönderin', 'Süreç, hekim ve kalış süresini ekleyin; formu onarın'],
            ['Başvuru var, görüşme yok', 'Geç yanıt veya hastanın dilini bilen kişinin olmaması', 'İlk yanıt saatlerine bakın', 'Mesaiyi hedef ülkenin saatine göre kurun'],
            ['Görüşme var, gelen yok', 'Teklif belirsiz veya takip edilmiyor', 'Son 20 teklifin ret nedenini okuyun', 'Fiyata dahil olanları yazın, takip gününü belirleyin'],
            ['Başvurular tedaviye uymuyor', 'Hedefleme veya arama terimi çok geniş', 'Arama terimlerini ve ret nedenlerini karşılaştırın', 'İlgisiz terimleri kapatın, sayfada kime uygun olduğunu açıklayın'],
            ['Hangi kanalın işe yaradığı bilinmiyor', 'Kaynak ve sonuç ayrı yerlerde duruyor', 'Bir hastayı geriye doğru izleyin', 'Kaynağı her başvuru kaydına yazın'],
          ],
        },
        outro: 'Aynı anda tek halkayı değiştirin; yoksa sonucu neyin düzelttiğini göremezsiniz. Kapasite yoksa stratejiyi değiştirmek de çözmez: önce ekibi ve takvimi düzeltin.',
      },
      {
        id: 'gorev',
        title: 'Kim neyi yapar?',
        bullets: [
          'Yönetici: ülke, bütçe ve durdurma kararı',
          'Hekim: tıbbi metnin onayı ve hastanın değerlendirilmesi',
          'Hasta koordinatörü: görüşme, teklif takibi ve ret nedenini kaydetme',
          'Pazarlama ekibi veya ajans: sayfa, reklam, ölçüm ve rapor',
          'Hukuk danışmanı: izin metinleri, sözleşme ve ülke kuralı',
        ],
        outro: 'Bir kutunun karşısında isim yoksa plan orada takılır. İsimleri başlamadan yazın.',
      },
    ],
    faq: [
      ['Sağlık turizmi pazarlamasında reklam mı, SEO mu daha etkilidir?', 'Görevleri farklıdır. Reklam hızlı veri verir ve durunca kesilir. SEO yavaş büyür ama kalıcı sayfalar bırakır. İlk 90 günde aynı tedavi sayfasını ikisi için de kullanın.'],
      ['Yurt dışına sağlık reklamı verirken ceza almamak için neye dikkat edilmeli?', 'Yetki belgesi, ayrı mecra, Türkçe dışındaki dil, yurt dışı hedefleme ve abartısız metin temel şartlardır. Kampanyadan önce hukuk danışmanınıza kontrol ettirin.'],
      ['CRM olmadan sağlık turizmi pazarlaması yapılabilir mi?', 'Günde birkaç başvuruda düzenli bir tablo yeterli olabilir. Önemli olan her başvurunun sorumlusu, tarihi ve sonucunun kayıtlı olmasıdır.'],
      ['İlk bütçe ne kadar olmalı?', `Tek bir tutar yoktur. Hedef hasta, kabul edilebilir maliyet ve ekip kapasitesinden hesaplanır; adımlar [reklam bütçesi](${BUDGET}) yazısında.`],
    ],
    sources: sources(0, 'rule', 'promo', 'ads'),
    related: { title: 'Planı uygulayın', text: `Kanalları tek tek kurmak için [yurt dışından hasta bulma](${ABROAD}) rehberine, planı bize yönettirmek için [sağlık turizmi dijital pazarlama](${SERVICE}) hizmetine bakın.` },
    cta: { title: '90 günlük planınızı birlikte yazalım', text: 'Aday iki ülke ve bir tedaviyle gelin; puan tablosunu doldurup ilk 15 günün işini belirleyelim.', button: 'Strateji görüşmesi planla' },
  },
  en: {
    ...EN,
    updated: '2026-12-30',
    serviceName: 'Health tourism marketing plan',
    title: 'How to Do Health Tourism Marketing: A 90-Day Plan',
    description: 'How to do health tourism marketing: scoring markets, B2B and B2C, a 90-day plan, the role of SEO, GEO, ads and CRM, and the indicators to follow.',
    h1: 'How do you do health tourism marketing?',
    lede: 'A marketing plan does not start with ads. First you decide whom you will address, about which treatment and in which language.',
    answer: {
      title: 'Short answer',
      text: 'Health tourism marketing has five steps: prepare the authorisation and website, choose a country and treatment, build the treatment page, start ads and organic visibility, and follow enquiries until patients arrive. Work with one country and one treatment for the first 90 days, and open the second market based on the first results.',
    },
    sections: [
      {
        id: 'sinir',
        title: 'Which limits should you know first?',
        bullets: [
          'Under Turkish rules, only authorised health facilities and facilitators may run sponsored promotion abroad.',
          'It must run on a separate website or account, in a language other than Turkish, and not target Turkey.',
          'No claims of superiority, misleading images or promises of certain results.',
          'Check the target country’s advertising rules and the platform policy as well.',
        ],
        outro: `The full list with article numbers is in our [advertising law](${LAW}) guide.`,
      },
      {
        id: 'puan',
        title: 'How do you score countries and treatments?',
        intro: 'Give each candidate country 1 to 5 points. The scores below are only an example; fill them in from your own records.',
        table: {
          head: ['Criterion', 'UK (example)', 'Germany (example)', 'What to check'],
          rows: [
            ['Staff who speak the language', '5', '2', 'Who can hold calls, and when'],
            ['Past patients', '3', '4', 'Your own records'],
            ['Search', '4', '4', 'Searches for the treatment in that language'],
            ['Travel and stay', '4', '4', 'Flights, visas, check-up days'],
            ['Rules', '3', '2', 'The country’s health advertising rules'],
            ['Total', '19', '16', 'The higher score is the first test'],
          ],
        },
        outro: 'If any single criterion is 1, stop, even if the total is high. The best ad achieves nothing where nobody speaks the language. Choose a treatment your doctor performs often and whose length of stay is clear, such as dental work, hair transplant, eye treatment, IVF, or aesthetic or facial surgery.',
      },
      {
        id: 'b2b-b2c',
        title: 'What is the difference between B2B and B2C marketing?',
        table: {
          head: ['Topic', 'B2C: to patients', 'B2B: to organisations'],
          rows: [
            ['Who do you talk to?', 'The person seeking treatment and their family', 'Authorised facilitators, insurers, organisations abroad'],
            ['Main channel', 'Search, social media, website', 'Fairs, LinkedIn, direct meetings'],
            ['What do they ask?', 'Who will treat me, how many days, how much?', 'Capacity, certificates, contract, complaints process'],
            ['How is it measured?', 'Qualified enquiries and patients who arrive', 'Signed agreements and referred patients'],
          ],
        },
        outro: 'Do not cover both on one page. Patients are not looking for commission terms, and partners are not looking for patient stories.',
      },
      {
        id: 'doksan-gun',
        title: 'What does a 90-day plan look like?',
        table: {
          head: ['Period', 'Work', 'Proof it is finished'],
          rows: [
            ['Days 1–15', 'Check certificate, site, country, treatment and capacity', 'A one-page written plan'],
            ['Days 16–30', 'Treatment page, doctor’s approval, CRM and tracking', 'A test enquiry reached the records'],
            ['Days 31–60', 'Search ads in one country, weekly term review', 'List of qualified enquiries and reasons for rejection'],
            ['Days 61–75', 'Fix the stage with the biggest loss', 'The number before and after'],
            ['Days 76–90', 'Decide to continue, change or stop', 'A written decision with reasons'],
          ],
        },
        outro: 'The periods are for planning, not a promise of results. If patients take long to decide, on day 90 you may need to look at calls rather than arrivals.',
      },
      {
        id: 'kanallar',
        title: 'Where do SEO, GEO, ads and CRM fit?',
        items: [
          ['Google Ads', 'Gathers fast data from people searching for the treatment and shows which terms bring qualified enquiries.'],
          ['Meta Ads', 'Introduces the doctor and process. Patient images need documented consent. See our [Meta Ads for medical tourism](/saglik-turizmi-meta-reklamlari) page.'],
          ['Medical SEO', 'Turns the questions that worked in ads into lasting pages.'],
          ['GEO', 'Makes clinic, doctor and service information readable for AI tools. It is not a second medical opinion.'],
          ['CRM', 'Collects the results of every channel in one place. The plan is measured with it.'],
        ],
        outro: `How the channels connect is explained in the [digital marketing guide](${DIGITAL}).`,
      },
      {
        id: 'kpi',
        title: 'Which indicators (KPIs) should you follow?',
        table: {
          head: ['Stage', 'Indicator', 'How often?'],
          rows: [
            ['Interest', 'Treatment page visits from the target country', 'Weekly'],
            ['Enquiry', 'Unique and qualified enquiries, CPL', 'Weekly'],
            ['Contact', 'Time to the first human reply', 'Weekly'],
            ['Decision', 'Calls and confirmed plans', 'Monthly'],
            ['Patient', 'Patients who came, acceptance rate, CAC', 'Monthly'],
          ],
        },
        outro: `Cheap forms alone are not success. For example, 100 forms at 10 euros each may bring nobody, while 10 enquiries at 80 euros may bring three people. Do the sums with our [patient acquisition cost](${COST}) guide.`,
      },
      {
        id: 'strateji',
        title: 'Why do health tourism marketing strategies fail?',
        intro: 'The problem is often not the ad itself but a missing link in the plan. Find the symptom, then check the record that belongs to it first.',
        table: {
          head: ['Symptom', 'Possible cause', 'Check', 'Fix'],
          rows: [
            ['Visits but no enquiries', 'The page does not answer the patient’s question, or the form is broken', 'Send a test enquiry from a phone', 'Add the process, doctor and length of stay; repair the form'],
            ['Enquiries but no conversations', 'Slow replies, or nobody who speaks the patient’s language', 'Look at first response times', 'Set working hours around the target country’s time'],
            ['Conversations but no arrivals', 'The quote is unclear or nobody follows it up', 'Read the reasons for rejection on the last 20 quotes', 'Write what the price includes and set a follow-up day'],
            ['Enquiries do not match the treatment', 'Targeting or search terms are too broad', 'Compare search terms with reasons for rejection', 'Exclude irrelevant terms and explain on the page who it suits'],
            ['Nobody knows which channel works', 'Source and outcome are kept in different places', 'Trace one patient backwards', 'Record the source on every enquiry'],
          ],
        },
        outro: 'Change one link at a time, or you will not see what improved the result. If there is no capacity, a new strategy will not help either: fix the team and the schedule first.',
      },
      {
        id: 'gorev',
        title: 'Who does what?',
        bullets: [
          'Manager: country, budget and the decision to stop',
          'Doctor: approval of medical text and patient assessment',
          'Patient coordinator: calls, quote follow-up and recording reasons for rejection',
          'Marketing team or agency: page, ads, tracking and report',
          'Legal adviser: consent texts, contracts and country rules',
        ],
        outro: 'Where there is no name next to a task, the plan gets stuck. Write the names before you begin.',
      },
    ],
    faq: [
      ['Which works better in health tourism marketing, ads or SEO?', 'They do different jobs. Ads give fast data and stop when you stop paying. SEO grows slowly but leaves lasting pages. Use the same treatment page for both in the first 90 days.'],
      ['How do we avoid fines when advertising healthcare abroad?', 'The basics are the authorisation certificate, a separate channel, a language other than Turkish, targeting abroad and text without exaggeration. Have your legal adviser check before launch.'],
      ['Can health tourism marketing work without a CRM?', 'With a few enquiries a day, a well-kept spreadsheet may do. What matters is that each enquiry has an owner, a date and an outcome.'],
      ['How large should the first budget be?', `There is no single amount. It follows from target patients, acceptable cost and team capacity; see the [advertising budget](${BUDGET}) guide.`],
    ],
    sources: sources(1, 'rule', 'promo', 'ads'),
    related: { title: 'Put the plan to work', text: `To set up channels one by one, see [finding patients abroad](${ABROAD}). To have us manage the plan, see our [health tourism digital marketing](${SERVICE}) service.` },
    cta: { title: 'Let’s write your 90-day plan together', text: 'Come with two candidate countries and one treatment. We will fill in the score table and set the work for the first 15 days.', button: 'Plan a strategy call' },
  },
};

const DIGITAL_GUIDE = {
  path: DIGITAL,
  tr: {
    ...TR,
    serviceName: 'Dijital pazarlama rehberi',
    title: 'Sağlık Turizminde Dijital Pazarlama Rehberi',
    description: 'Sağlık turizmi dijital pazarlama rehberi: reklam, medikal SEO ve GEO, web sitesi ve CRM hangi sırayla kurulur? Dört temel, dil seçimi ve olgunluk testi.',
    h1: 'Sağlık turizminde dijital pazarlama rehberi: dört temel ve doğru sıra',
    lede: 'Medikal dijital pazarlama; reklam, web sitesi, SEO ve CRM olarak ayrı ayrı satın alınabilir. Hasta ise bunları tek bir deneyim olarak yaşar.',
    answer: {
      title: 'Kısa cevap',
      text: 'Sağlık turizminde dijital pazarlama dört temele dayanır: ücretli reklam, organik görünürlük (SEO ve GEO), hastayı ikna etmeden bilgilendiren web sitesi ve başvuruyu takip eden CRM. Doğru sıra sondan başlar: önce kayıt ve sayfa, sonra reklam, ardından kalıcı içerik.',
    },
    sections: [
      {
        id: 'neden',
        title: 'Fuar ve acente varken dijital pazarlama neden gerekli?',
        intro: 'Fuar ve acente hâlâ işe yarar. Ama kartınızı alan kişi de, acentenin önerdiği hasta da karar vermeden önce adınızı internette arayabilir.',
        items: [
          ['Fuar ve acente', 'İlişki kurar. Hastanın sizi doğrudan bulmasını sağlamaz.'],
          ['Dijital kanal', 'Hastanın kendi araştırmasında karşısına çıkar; kayıt ve iletişim sizde kalır.'],
          ['Birlikte', 'Fuarda tanışılan kişi sitede aynı hekimi, aynı belgeyi ve aynı bilgiyi görür.'],
        ],
      },
      {
        id: 'dort-temel',
        title: 'Dijital büyümenin dört temeli nedir?',
        table: {
          head: ['Temel', 'Görevi', 'Eksikse ne olur?'],
          rows: [
            ['Ücretli reklam', 'Arayan veya uygun kişiye hızla ulaşmak', 'Yeni pazarda veri toplamak uzun sürer'],
            ['Organik görünürlük: SEO ve GEO', 'Arama ve yapay zekâ cevaplarında doğru bilgiyle yer almak', 'Reklam durunca görünürlük de biter'],
            ['[Sağlık turizmi web sitesi](/hizmetler/web-sitesi-landing-page) ve açılış sayfası', 'Soruyu cevaplamak ve iletişimi kolaylaştırmak', 'Reklam parası ziyarette kalır'],
            ['CRM ve takip', 'Her başvuruyu sonuca kadar izlemek', 'Hangi kanalın hasta getirdiği bilinmez'],
          ],
        },
      },
      {
        id: 'sira',
        title: 'Hangi sırayla kurulmalı?',
        steps: [
          ['Kayıt', `Başvurunun düşeceği yeri ve sorumluyu belirleyin. [CRM kurulumu](${SETUP}) küçük bir listeyle de başlayabilir.`],
          ['Sayfa', 'Tek tedaviyi, hekimi, kalış süresini ve iletişimi anlatan bir sayfa yayınlayın.'],
          ['Ölçüm', 'Form, arama ve WhatsApp tıklamasını ölçün; kendi telefonunuzla deneyin.'],
          ['Reklam', 'Tek ülkede arama reklamını başlatın. Gelen soruları not edin.'],
          ['İçerik', 'En sık gelen soruları SEO sayfasına çevirin.'],
          ['Genişleme', 'İkinci dili veya ülkeyi, ilki ekibi doldurmadan önce değil, düzen oturduktan sonra ekleyin.'],
        ],
        outro: 'Sağlık turizmi dijital pazarlama stratejisi yazarken dördüncü adımdan başlamak kolay görünür. O zaman reklam çalışır ama gelen başvurunun ne olduğu bilinmez. Sırayı dışarıdan bir ekiple kuracaksanız [sağlık turizmi dijital pazarlama ajansı](/saglik-turizmi-dijital-pazarlama) sayfasında ilk 90 günün planı var.',
      },
      {
        id: 'seo-geo',
        title: 'Medikal SEO ve GEO burada ne yapar?',
        items: [
          ['Medikal SEO', 'Hekim onaylı, kaynağı belli ve hastanın diliyle yazılmış sayfaların aramada bulunmasını sağlar.'],
          ['GEO', 'ChatGPT, Perplexity ve Google’ın yapay zekâ cevaplarında kliniğinizin doğru anlatılma olasılığını artırmaya çalışır. Yer almak garanti edilemez.'],
          ['Ortak malzeme', 'Hekim profili, tedavi süreci, olası riskler, yetki belgesi ve güncelleme tarihi.'],
          ['Kaçınılacak şey', 'Kanıtı gösterilemeyen başarı oranı ve “en iyi klinik” iddiası.'],
        ],
        outro: `Klinik için ilk kontrol listesi [ChatGPT’de klinik nasıl görünür](${CHATGPT}) yazısında.`,
      },
      {
        id: 'dil',
        title: 'Hangi dillerde pazarlama yapılmalı?',
        intro: 'Dil sayısı değil, cevap verebildiğiniz dil önemlidir.',
        table: {
          head: ['Durum', 'Öneri'],
          rows: [
            ['Ekip yalnız İngilizce konuşuyor', 'İngilizce konuşulan tek bir ülke seçin; bütün dünyayı hedeflemeyin'],
            ['Almanca bilen bir koordinatör var', 'Almanca sayfa, Almanca reklam ve o kişinin çalıştığı saatler'],
            ['Dört dilde site var, tek dilde cevap veriliyor', 'Cevap verilemeyen dillerin reklamını durdurun'],
            ['Otomatik çeviri kullanılıyor', 'Tedavi ve onam metnini ana dili o dil olan bir uzman okusun'],
          ],
        },
      },
      {
        id: 'otomasyon',
        title: 'Teknoloji ekibin hangi işini kolaylaştırır?',
        bullets: [
          'Formdan gelen kaydı CRM’e yazar ve sorumluya atar.',
          'Hastanın saat dilimine göre arama zamanını gösterir.',
          'Cevap verilmeyen başvuruyu hatırlatır.',
          'İzin veren hastaya randevu bilgisini gönderir.',
          'Hangi reklamın görüşmeye dönüştüğünü raporlar.',
        ],
        outro: 'Tablo da kullanabilirsiniz. Başvuru artınca hatırlatma ve sorumluluk elle takip edilemez hâle gelir; o zaman CRM’e geçin.',
      },
      {
        id: 'test',
        title: 'Kurumunuz hangi aşamada?',
        table: {
          head: ['Aşama', 'Belirtisi', 'Sıradaki iş'],
          rows: [
            ['1. Dağınık', 'Başvurular birkaç telefonda duruyor', 'Tek kayıt yeri'],
            ['2. Kayıtlı', 'Başvuru sayısı biliniyor, sonucu bilinmiyor', 'Aşama ve ret nedeni'],
            ['3. Ölçülen', 'Hangi kanalın hasta getirdiği görülüyor', 'Bütçeyi sonuca göre kaydırma'],
            ['4. Büyüyen', 'İkinci ülke aynı düzenle açılabiliyor', 'Yeni dil, yeni tedavi'],
          ],
        },
        outro: 'Growth marketing denen yöntem de bundan farklı değildir: küçük bir değişiklik yapmak, sonucunu ölçmek ve işe yarayanı büyütmek. İlk iki aşamada bütçe artırmak yerine düzeni kurun.',
      },
    ],
    faq: [
      ['Sağlık turizminde pazarlama yalnız dijital mi olmalı?', 'Hayır. Fuar ve acente ilişkileri de pazarlamanın parçasıdır. Ama bu yollardan gelen kişi de adınızı internette arayabilir; bu yüzden site ve başvuru takibi her durumda gerekir.'], ['Sağlık turizmi dijital pazarlamasında ne kadar sürede sonuç alınır?', 'Reklamdan başvuru organik aramaya göre daha erken gelebilir. SEO ve GEO’da süre siteye, rekabete ve dile bağlıdır; kesin tarih verilemez. İlk raporda başvurunun niteliğine bakın.'],
      ['Dijital pazarlama ajansı neleri üstlenir?', `Strateji, sayfa, reklam, SEO, GEO, ölçüm ve rapor. Tıbbi onay, hasta değerlendirmesi ve teklif kurumda kalır. Bizim kapsamımız [sağlık turizmi dijital pazarlama](${SERVICE}) sayfasında.`],
      ['Küçük klinik dört temelin hepsini kurmalı mı?', 'Evet, ama küçük ölçekte. Bir tablo, bir tedavi sayfası, bir ülkede reklam ve ayda birkaç iyi içerik yeterli bir başlangıçtır.'],
      ['Sosyal medya bu dört temelin neresinde?', 'Hem organik hem ücretli kullanılır. Kliniği ve hekimi tanıtır; başvuru yine sayfaya ve CRM’e bağlanmalıdır.'],
    ],
    sources: sources(0, 'helpful', 'ads', 'promo'),
    related: { title: 'Plana dönüştürün', text: `Bu sırayı takvime bağlamak için [90 günlük pazarlama planını](${PLAN}), bütçeyi sonuca göre yönetmek için [performans pazarlama](${PERF}) rehberini kullanın.` },
    cta: { title: 'Hangi aşamada olduğunuzu birlikte bulalım', text: 'Sitenizi, reklam kanallarınızı ve başvuruları nerede tuttuğunuzu gösterin; ilk eksik temeli söyleyelim.', button: 'Strateji görüşmesi planla' },
  },
  en: {
    ...EN,
    serviceName: 'Digital marketing guide',
    title: 'Digital Marketing Guide for Health Tourism',
    description: 'A digital marketing guide for health tourism: in which order to set up ads, medical SEO and GEO, website and CRM, plus languages and a maturity check.',
    h1: 'Digital marketing for health tourism: four foundations in the right order',
    lede: 'You can buy ads, a website, SEO and a CRM separately. The patient experiences them as one.',
    answer: {
      title: 'Short answer',
      text: 'Digital marketing in health tourism rests on four foundations: paid ads, organic visibility (SEO and GEO), a website that informs without pressure and a CRM that follows enquiries. The right order starts at the end: records and page first, then ads, then lasting content.',
    },
    sections: [
      {
        id: 'neden',
        title: 'Why do you need digital marketing if you have fairs and agencies?',
        intro: 'Fairs and agencies still work. But both the person who took your card and the patient an agency sent may search your name before deciding.',
        items: [
          ['Fairs and agencies', 'Build relationships. They do not help patients find you directly.'],
          ['Digital channel', 'Appears in the patient’s own research; records and contact stay with you.'],
          ['Together', 'Someone you met at a fair finds the same doctor, certificate and information on your site.'],
        ],
      },
      {
        id: 'dort-temel',
        title: 'What are the four foundations of digital growth?',
        table: {
          head: ['Foundation', 'Role', 'If it is missing'],
          rows: [
            ['Paid ads', 'Reach people who are searching or suitable, fast', 'Gathering data in a new market takes long'],
            ['Organic visibility: SEO and GEO', 'Appear with correct information in search and AI answers', 'Visibility ends when ads stop'],
            ['Website and landing page', 'Answer the question and make contact easy', 'Ad money ends at the visit'],
            ['CRM and follow-up', 'Track each enquiry to its outcome', 'Nobody knows which channel brings patients'],
          ],
        },
      },
      {
        id: 'sira',
        title: 'In which order should you set them up?',
        steps: [
          ['Records', `Decide where enquiries arrive and who owns them. [CRM setup](${SETUP}) can start with a small list.`],
          ['Page', 'Publish one page about one treatment, the doctor, length of stay and contact.'],
          ['Tracking', 'Measure forms, calls and WhatsApp clicks, and test them from your own phone.'],
          ['Ads', 'Start search ads in one country. Note the questions that arrive.'],
          ['Content', 'Turn the most common questions into SEO pages.'],
          ['Expansion', 'Add a second language or country once the first runs smoothly.'],
        ],
        outro: 'Many organisations begin at step four. The ads run, but nobody knows what happened to the enquiries.',
      },
      {
        id: 'seo-geo',
        title: 'What do medical SEO and GEO do here?',
        items: [
          ['Medical SEO', 'Helps people find pages that are approved by doctors, sourced and written in the patient’s language.'],
          ['GEO', 'Aims to make ChatGPT, Perplexity and Google’s AI answers more likely to describe your clinic correctly. Inclusion cannot be guaranteed.'],
          ['Shared material', 'Doctor profiles, treatment process, possible risks, certificate and update date.'],
          ['What to avoid', 'Success rates without evidence and “best clinic” claims.'],
        ],
        outro: `A first checklist is in [how clinics appear in ChatGPT](${CHATGPT}).`,
      },
      {
        id: 'dil',
        title: 'Which languages should you market in?',
        intro: 'What matters is not how many languages you publish, but which ones you can answer in.',
        table: {
          head: ['Situation', 'Suggestion'],
          rows: [
            ['The team speaks only English', 'Choose one English-speaking country; do not target the whole world'],
            ['One coordinator speaks German', 'German page, German ads and that person’s working hours'],
            ['The site has four languages, replies come in one', 'Stop ads in the languages you cannot answer'],
            ['Machine translation is used', 'Have a native-speaking specialist read treatment and consent texts'],
          ],
        },
      },
      {
        id: 'otomasyon',
        title: 'Which tasks can technology make easier?',
        bullets: [
          'Writes form enquiries to the CRM and assigns them.',
          'Shows when to call in the patient’s time zone.',
          'Reminds the team of unanswered enquiries.',
          'Sends appointment details to patients who gave permission.',
          'Reports which ad led to a call.',
        ],
        outro: 'A spreadsheet can work too. As enquiries grow, reminders and ownership can no longer be handled by hand; that is the time for a CRM.',
      },
      {
        id: 'test',
        title: 'Which stage is your organisation at?',
        table: {
          head: ['Stage', 'Sign', 'Next task'],
          rows: [
            ['1. Scattered', 'Enquiries sit on several phones', 'One place for records'],
            ['2. Recorded', 'You know how many enquiries, not what became of them', 'Stages and reasons for rejection'],
            ['3. Measured', 'You see which channel brings patients', 'Moving the budget by results'],
            ['4. Growing', 'A second country can open with the same process', 'New language, new treatment'],
          ],
        },
        outro: 'What is called growth marketing is no different: make a small change, measure it and expand what works. In the first two stages, build the process instead of raising the budget.',
      },
    ],
    faq: [
      ['Should health tourism marketing be digital only?', 'No. Fairs and agency relationships are part of marketing too. People who come through them may still search your name, so you need a website and enquiry tracking either way.'], ['How long does digital marketing for health tourism take to work?', 'Ads can bring enquiries earlier than organic search. For SEO and GEO the time depends on site, competition and language, so no date can be given. In the first report, look at enquiry quality.'],
      ['What does a digital marketing agency take on?', `Strategy, pages, ads, SEO, GEO, tracking and reports. Medical approval, patient assessment and quotes stay with the clinic. Our scope is on the [health tourism digital marketing](${SERVICE}) page.`],
      ['Does a small clinic need all four foundations?', 'Yes, but on a small scale. A spreadsheet, one treatment page, ads in one country and a few good articles a month are a sufficient start.'],
      ['Where does social media fit?', 'It is used both organically and with paid ads. It introduces the clinic and doctor, and enquiries should still lead to the page and the CRM.'],
    ],
    sources: sources(1, 'helpful', 'ads', 'promo'),
    related: { title: 'Turn it into a plan', text: `Use the [90-day marketing plan](${PLAN}) to put this order on a calendar, and the [performance marketing](${PERF}) guide to manage the budget by results.` },
    cta: { title: 'Let’s find out which stage you are at', text: 'Show us your site, ad channels and where you keep enquiries, and we will name the first missing foundation.', button: 'Plan a strategy call' },
  },
};

export const PATIENT_FINDING_GUIDES = [ABROAD_GUIDE, FIND_GUIDE, PLAN_GUIDE, DIGITAL_GUIDE];
