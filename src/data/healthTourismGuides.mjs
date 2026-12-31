// Üç bilgi rehberinin tek kaynağı (TR ve EN): /saglik-turizmi/nasil-yapilir, /saglik-turizmi/acentalari, /saglik-turizmi/araci-kurumlar.
// Alttaki liste ayrıca hospitalSeoGuide.mjs içindeki hastane SEO ve GEO rehberini, germanyGuides.mjs içindeki dört Almanya yazısını, googleAdsGuides.mjs içindeki üç Google Ads yazısını, metaAdsGuides.mjs içindeki iki Meta yazısını yayınlar.
// Konu ayrımı: nasil-yapilir sağlık tesisinin yolunu, acentalari aracı kuruluşun günlük işini, araci-kurumlar hastane ile aracı kuruluş iş birliğini anlatır.
// Mevzuat cümlelerinin dayanağı: 26.04.2025 tarihli ve 32882 sayılı Resmî Gazete ile ekleri; reklam cümleleri 12.11.2025 tarihli ve 33075 sayılı Resmî Gazete, madde 8.
// Madde numarası verilmeyen öneriler Overseas'ın çalışma önerisidir.

import { guideOffer } from './guideOffers.mjs';
import { relatedPages } from './guideTopics.mjs';
import { GERMANY_GUIDES } from './germanyGuides.mjs';
import { GOOGLE_ADS_GUIDES } from './googleAdsGuides.mjs';
import { WEB_GUIDES } from './webGuides.mjs';
import { SEO_GUIDES } from './seoGuides.mjs';
import { GEO_GUIDES } from './geoGuides.mjs';
import { CRM_GUIDES } from './crmGuides.mjs';
import { AGENCY_PRICING_GUIDES } from './agencyPricingGuide.mjs';
import { BASICS_GUIDES } from './basicsGuides.mjs';
import { REGULATION_GUIDE } from './regulationGuides.mjs';
import { MARKET_GUIDES } from './marketGuides.mjs';
import { CAREER_GUIDE } from './careerGuide.mjs';
import { COUNTRY_GUIDES } from './countryGuides.mjs';
import { FAIR_GUIDES } from './fairGuides.mjs';
import { CITY_GUIDES } from './cityGuides.mjs';
import { SUPPORT_GUIDES } from './supportGuides.mjs';
import { WHATSAPP_GUIDES } from './whatsappGuides.mjs';
import { CHATBOT_GUIDES } from './chatbotGuide.mjs';
import { COST_GUIDES } from './costGuides.mjs';
import { PATIENT_FINDING_GUIDES } from './patientFindingGuides.mjs';
import { OFFICIAL_LIST_GUIDES } from './officialListGuides.mjs';
import { DOCTOR_GUIDES } from './doctorGuides.mjs';
import { DOCTOR_VISIBILITY_GUIDES } from './doctorVisibilityGuides.mjs';
import { DOCTOR_RULE_GUIDES } from './doctorRuleGuides.mjs';
import { DOCTOR_LAW_GUIDES } from './doctorLawGuides.mjs';
import { DOCTOR_AD_HOW_TO_GUIDES } from './doctorAdHowToGuide.mjs';
import { DOCTOR_AD_BAN_ANSWER } from './doctorAdBanAnswer.mjs';
import { AD_HOWTO_GUIDES } from './adHowToGuide.mjs';
import { PLACE_OVERVIEW_GUIDES } from './placeOverviewGuides.mjs';
import { CHATGPT_AD_GUIDES } from './chatgptAdGuides.mjs';
import { SOCIAL_CONTENT_GUIDES } from './socialContentGuides.mjs';
import { AUTHORISATION_GUIDES } from './authorisationGuides.mjs';
import { CLINIC_BRAND_GUIDES } from './clinicBrandGuide.mjs';
import { PATIENT_DATA_GUIDES } from './patientDataGuide.mjs';
import { PARTNERSHIP_GUIDES } from './partnershipGuide.mjs';
import { INCENTIVE_GUIDES } from './incentiveGuide.mjs';
import { UK_GUIDES } from './ukGuides.mjs';
import { BRANCH_GUIDES } from './branchGuides.mjs';
import { DENTAL_HAIR_RULE_GUIDES } from './dentalHairRuleGuides.mjs';
import { OPERATIONS_GUIDES } from './operationsGuides.mjs';
import { META_ADS_GUIDES } from './metaAdsGuides.mjs';
import { HOSPITAL_SEO_GUIDE } from './hospitalSeoGuide.mjs';

const REGULATION = 'https://www.resmigazete.gov.tr/eskiler/2025/04/20250426-2.htm';
const ANNEXES = 'https://www.resmigazete.gov.tr/eskiler/2025/04/20250426-2-1.pdf';
const PROMOTION = 'https://www.resmigazete.gov.tr/eskiler/2025/11/20251112-2.htm';

const tr = { guide: true, hasEnglish: true, lang: 'tr', serviceCategory: 'Rehber', updated: '2026-12-25', faqTitle: 'Sık sorulan sorular', sourcesTitle: 'Kaynaklar' };
const en = { guide: true, hasEnglish: true, lang: 'en', serviceCategory: 'Guide', updated: '2026-12-25', faqTitle: 'Frequently asked questions', sourcesTitle: 'Sources (in Turkish)' };

const SOURCES_TR = [
  ['Resmî Gazete, 26 Nisan 2025, sayı 32882: Uluslararası Sağlık Turizmi ve Turistin Sağlığı Hakkında Yönetmelik', REGULATION],
  ['Aynı yönetmeliğin ekleri: başvuru belgeleri, performans kriterleri ve denetim formları', ANNEXES],
  ['Resmî Gazete, 29 Aralık 2026, sayı 33475: yönetmelikte ve eklerinde değişiklik', 'https://www.resmigazete.gov.tr/eskiler/2026/12/20261229-3.htm'],
];
const SOURCES_EN = [
  ['Official Gazette, 26 April 2025, no. 32882: Regulation on International Health Tourism and Tourist Health', REGULATION],
  ['Annexes to the same regulation: application documents, performance criteria and inspection forms', ANNEXES],
  ['Official Gazette, 29 December 2026, no. 33475: amendment to the regulation and its annexes', 'https://www.resmigazete.gov.tr/eskiler/2026/12/20261229-3.htm'],
];

const HOW_TO = {
  path: '/saglik-turizmi/nasil-yapilir',
  tr: {
    ...tr, updated: '2026-12-30',
    serviceName: 'Sağlık turizmi yapma adımları',
    title: 'Sağlık Turizmi Nasıl Yapılır? İzinden Hasta Kabulüne',
    description: 'Klinik ve hastaneler için sağlık turizmi adımları: yetki belgesi süreleri, sağlık turizmi birimi, hasta başvuru akışı, belgeler ve reklamın sırası.',
    h1: 'Sağlık turizmi nasıl yapılır?',
    lede: 'Yurt dışından hasta kabul etmek isteyen klinik ve hastaneler için izinden kontrol randevusuna kadar olan yol.',
    answer: {
      title: 'Kısa cevap',
      text: 'Önce yetki belgesi alınır. Ardından kurumda bir uluslararası sağlık turizmi birimi kurulur ve HealthTürkiye portalı kullanılmaya başlanır. Her başvurunun aynı yoldan geçtiği yazılı bir akış hazırlanır, reklam en son açılır. Belgesiz hasta kabul etmek faaliyetin durdurulmasına ve para cezasına yol açar.',
    },
    sections: [
      {
        id: 'baslangic',
        title: 'Sağlık turizmi yapmak istiyorum: nereden başlamalıyım?',
        intro: 'Bu başlangıç rehberi iki kararla açılır: hangi tedavi ve hangi ülke? İkisi belli olmadan alınan site, reklam ve personel çoğu zaman yeniden yapılır.',
        table: {
          head: ['Sağlık turizmi yapmak için gerekli şart', 'Neden önce gelir?'],
          rows: [
            ['Ruhsat veya faaliyet izni', 'Yetki belgesi başvurusunun temelidir'],
            ['Yetki belgesi', 'Belgesiz yurt dışından hasta kabul edilemez'],
            ['Yabancı dil bilen çalışan', 'Dil bilgisi belgeli olmalıdır; başvuruyu da bu kişi cevaplar'],
            ['Tek tedavi ve tek ülke', 'Sayfa, fiyat ve takip buna göre yazılır'],
          ],
        },
        outro: 'Türkiye’de gerekli belgelerin tam listesi [yetki belgesi](/saglik-turizmi-yetki-belgesi) sayfasında, ülke seçimi [hedef ülke](/blog/uluslararasi-seo-hedef-ulke-secimi) rehberinde.',
      },
      {
        id: 'model',
        title: 'Hangi yoldan ilerleyeceksiniz?',
        intro: 'Sağlık turizminde iki yetkili taraf vardır. Hangisi olduğunuz başvuracağınız kurumu da değiştirir.',
        table: {
          head: ['Soru', 'Sağlık tesisi', 'Aracı kuruluş'],
          rows: [
            ['Ne yapar?', 'Muayene ve tedaviyi sunar', 'Danışmanlık, tedavi organizasyonu, konaklama ve ulaşımı yürütür'],
            ['Belgeyi kim verir?', 'Sağlık Bakanlığı', 'USHAŞ'],
            ['Nereden başvurur?', 'EKİP üzerinden, EK-1/A belgeleriyle', 'USHAŞ’a, EK-1/B belgeleriyle'],
          ],
        },
        outro: 'Bu rehber sağlık tesisini anlatır. Aracı kuruluş olacaksanız [sağlık turizmi acentası nasıl kurulur](/saglik-turizmi-acentesi-acmak) rehberine, gider ve iş planı için [sağlık turizmi şirketi kurmak](/blog/saglik-turizmi-sirketi-kurmak) yazısına geçin.',
      },
      {
        id: 'sureler',
        title: 'Yetki belgesi süreci ne kadar sürer?',
        intro: 'Yönetmelik toplam süre vermez, aşamaların üst sınırlarını yazar (madde 5). Yerinde incelemenin hangi günde yapılacağı belirtilmediği için kesin tarih söylenemez.',
        table: {
          head: ['Aşama', 'Kim yapar?', 'Süre sınırı'],
          rows: [
            ['Evrak incelemesi ve eksiklerin bildirilmesi', 'İl veya ilçe sağlık müdürlüğü', '15 iş günü'],
            ['Eksiklerin tamamlanması', 'Başvuran kurum', '30 iş günü; aşılırsa başvuru reddedilmiş sayılır'],
            ['Uygun bulunan dosyanın yerinde inceleme sonrası gönderilmesi', 'Müdürlükten Bakanlığa', 'On beş iş günü'],
            ['Belgenin düzenlenmesi', 'Sağlık Bakanlığı', 'Uygun görülürse 15 iş günü içinde'],
          ],
        },
        outro: 'Belge listesi ve akreditasyon şartı [sağlık turizmi yetki belgesi](/saglik-turizmi-yetki-belgesi) rehberindedir.',
      },
      {
        id: 'hazirlik',
        title: 'Belgeyle birlikte neler hazır olmalı?',
        items: [
          ['Sağlık turizmi birimi', 'Hastanın kabulünden taburculuğuna kadar işi koordine eder. Nasıl kurulacağını [uluslararası hasta departmanı](/blog/uluslararasi-hasta-departmani-nasil-kurulur) rehberinde anlattık.'],
          ['Yabancı dilde internet sitesi', 'Başvuruda en az bir yabancı dilde çalışan site beyanı istenir (EK-1/A). Yurt dışına tanıtımda sitedeki isim ve unvan ruhsattakiyle uyumlu olmalı, yetki belgesi de sitede yayımlanmalıdır (tanıtım yönetmeliği, madde 8).'],
          ['Akreditasyon veya sertifika', 'Hastane ve tıp merkezinde TÜSKA akreditasyonu, diğer tesislerin çoğunda Bakanlık sertifikası istenir. Son tarih 29 Aralık 2026’daki değişiklikle 1 Temmuz 2028’e uzatıldı.'],
          ['Kayıt sistemi', 'Bakanlığa kayıtlı bir sağlık bilgi yönetim sistemi kullanılır ve HealthTürkiye portalına veri girilir (madde 8).'],
          ['Fiyat ve fatura düzeni', 'Bakanlığın sağlık turizmi fiyat tarifesindeki kurallara uyulur. Faturaya hizmetin ayrıntılı dökümü ve birim fiyatları eklenir (madde 11 ve 12).'],
        ],
      },
      {
        id: 'basvuru-akisi',
        title: 'Hasta başvuru süreci nasıl standart hale getirilir?',
        intro: 'Aynı soruya iki çalışanın iki farklı yanıt vermesi en sık görülen sorundur. Aşağıdaki akış önerimizdir; süreleri kendi ekibinize göre yazın.',
        steps: [
          ['Tek kayıt açın', 'Form, telefon, WhatsApp ve aracı kuruluştan gelen her başvuru aynı listeye düşsün. Aynı kişi ikinci kez yazarsa yeni kayıt değil, eski kayda not açılsın.'],
          ['İlk yanıtta beş bilgi alın', 'Ülke, dil, istenen tedavi, düşünülen tarih ve iletişim izni. Tıbbi belge istemeden önce hastaya verisinin nasıl kullanılacağını söyleyin.'],
          ['Dosyayı hekime iletin', 'Rapor ve görüntüler eksiksizse hekim değerlendirir. Uygunluk kararı koordinatörün değil, hekimindir.'],
          ['Yazılı teklif verin', 'Plan, dahil olan ve olmayan kalemler, kalış süresi, iptal koşulu ve teklifin geçerlilik tarihi tek belgede dursun.'],
          ['Gelişi planlayın', 'Randevu, karşılama, tercüman ve onam belgeleri gelişten önce kesinleşsin. Hastaya sorumlu personelin adını verin.'],
          ['Taburculuğu ve takibi kapatın', 'Epikriz, fatura ve kontrol tarihleri teslim edilmeden kayıt kapanmasın.'],
        ],
        outro: 'Akışı elle takip etmek zorlaşınca [sağlık turizmi CRM](/hizmetler/saglik-turizmi-crm-yazilimi) işe yarar. Akış yazılmadan alınan yazılım dağınıklığı çözmez.',
      },
      {
        id: 'reklam',
        title: 'Reklama ne zaman başlanır?',
        intro: 'Yetki belgesi çıktıktan ve ekip başvuruya yanıt verebildikten sonra. Yurt dışı tanıtımı Türkçe dışındaki bir dilde ve Türkiye hedeflenmeden yapılır.',
        bullets: [
          'Tek ülke ve tek tedaviyle başlayın; sonucu okumak kolaylaşır.',
          'Hedef ülkenin kendi reklam kurallarını da kontrol edin.',
          'Bütçeyi başvuru sayısına göre değil, ulaşılan ve randevuya ilerleyen kişiye göre artırın.',
        ],
        outro: 'Kurulum adımları [sağlık turizmi reklamı nasıl verilir](/saglik-turizmi-reklami-nasil-verilir) rehberindedir.',
      },
      {
        id: 'a-dan-zye',
        title: 'A’dan Z’ye sağlık turizmi rehberi: hangi soru hangi sayfada?',
        bullets: [
          'Tanım ve kapsam: [sağlık turizmi nedir](/saglik-turizmi/nedir)',
          'Türler: [sağlık turizmi çeşitleri](/saglik-turizmi/cesitleri)',
          'Ameliyat ve tedavi: [medikal sağlık turizmi](/saglik-turizmi/medikal)',
          'Diş: [dental sağlık turizmi](/saglik-turizmi/dental)',
          'Kurallar: [sağlık turizmi yönetmeliği](/uluslararasi-saglik-turizmi-yonetmeligi)',
          'Destekler: [sağlık turizmi teşvikleri](/saglik-turizmi-tesvikleri)',
          'Rakamlar: [Türkiye’ye gelen sağlık turisti sayısı](/saglik-turizmi/gelen-turist-sayisi)',
          'Ekip ve meslek: [sağlık turizmi işletmeciliği](/saglik-turizmi-isletmeciligi)',
        ],
      },
    ],
    faq: [
      ['Reklama yetki belgesinden önce başlanabilir mi?', 'Yurt dışından hasta çağıran bir reklam için önce belgeyi bekleyin. Bu sürede site, dil ve cevap metinlerini hazırlayabilirsiniz.'],
      ['Muayenehane sağlık turizmi yapabilir mi?', 'Yetki belgesi alırsa evet. Başvuru listesinde muayenehaneler için ruhsat yerine uygunluk belgesi sunulabileceği yazar.'],
      ['Hastayı mutlaka aracı kuruluş mu getirmeli?', 'Hayır. Yetki belgeli sağlık tesisi, doğrudan başvuran uluslararası hastayı kabul edebilir (madde 6/1-ç).'],
      ['Yetki belgesi başka bir şirkete devredilebilir mi?', 'Hayır. Yönetmelik belgenin devredilemeyeceğini açıkça yazar (madde 5/5).'],
      ['Belge alıp hiç hasta kabul etmezsek ne olur?', 'Sağlık tesisi için bu gerekçeyle iptal kuralı 29 Aralık 2026’da kalktı. Aracı kuruluş için sürüyor: son bir yılda hiç faaliyet göstermezse belgesi iptal edilir (madde 16/4).'],
      ['Yurt dışında yaşayan Türk vatandaşı bu kapsama girer mi?', 'Evet. Sağlık amacıyla geçici süreyle gelen ve yurt dışında ikamet eden Türk vatandaşları da tanımın içindedir (madde 4).'],
    ],
    sources: [...SOURCES_TR, ['Resmî Gazete, 12 Kasım 2025, sayı 33075: Sağlık Hizmetlerinde Tanıtım ve Bilgilendirme Faaliyetleri Hakkında Yönetmelik', PROMOTION]],
    related: { title: 'Konuyu derinleştirin', text: 'Hangi ülkeden başlayacağınızı [hedef ülkeler](/ulkeler) sayfasında karşılaştırabilirsiniz. Bu rehber genel bilgidir, hukuki görüş yerine geçmez.' },
    cta: { title: 'İlk ülkeyi birlikte seçelim', text: 'Görüşmeye yetki belgesi durumunuzu, branşınızı ve ekibinizin konuştuğu dilleri getirin.', button: 'Strateji görüşmesi planla' },
  },
  en: {
    ...en, updated: '2026-12-30',
    serviceName: 'Steps to start health tourism',
    title: 'How to Start Health Tourism in Turkey: Steps for Clinics',
    description: 'Steps for clinics and hospitals in Turkey: authorisation deadlines, the health tourism unit, a standard enquiry process, documents and when to advertise.',
    h1: 'How does a clinic start health tourism in Turkey?',
    lede: 'The path from authorisation to follow-up for clinics and hospitals in Turkey that want to accept patients from abroad.',
    answer: {
      title: 'Short answer',
      text: 'First comes the authorisation certificate. Then the facility sets up an international health tourism unit and starts using the HealthTürkiye portal. Every enquiry follows one written process, and advertising starts last. Accepting patients without the certificate can stop the activity and lead to a fine.',
    },
    sections: [
      {
        id: 'baslangic',
        title: 'I want to start health tourism: where do I begin?',
        intro: 'This starter guide opens with two decisions: which treatment and which country? Websites, ads and staff chosen before that often have to be redone.',
        table: {
          head: ['Requirement', 'Why it comes first'],
          rows: [
            ['Licence or operating permit', 'The application for authorisation is based on it'],
            ['Authorisation', 'Patients from abroad cannot be accepted without it'],
            ['Staff who speak a foreign language', 'The language must be documented, and this person answers inquiries'],
            ['One treatment and one country', 'Pages, prices and follow-up depend on them'],
          ],
        },
        outro: 'See the full document list in our [authorisation guide](/saglik-turizmi-yetki-belgesi) and choose a country with the [target country](/blog/uluslararasi-seo-hedef-ulke-secimi) guide.',
      },
      {
        id: 'model',
        title: 'Which route is yours?',
        intro: 'Two kinds of organisation can be authorised. Which one you are decides where you apply.',
        table: {
          head: ['Question', 'Health facility', 'Facilitator'],
          rows: [
            ['What does it do?', 'Provides consultation and treatment', 'Advises patients and organises treatment, accommodation and travel'],
            ['Who issues the certificate?', 'Ministry of Health', 'The state company USHAŞ'],
            ['Where does it apply?', 'Through EKİP with the Annex 1/A documents', 'To USHAŞ with the Annex 1/B documents'],
          ],
        },
        outro: 'This guide covers health facilities. To become a facilitator, see [how to open a health tourism agency](/saglik-turizmi-acentesi-acmak).',
      },
      {
        id: 'sureler',
        title: 'How long does authorisation take?',
        intro: 'The regulation gives no total, only limits for each stage (Article 5). It sets no day for the site visit, so nobody can promise an exact date.',
        table: {
          head: ['Stage', 'Who acts?', 'Limit'],
          rows: [
            ['Checking the file and reporting gaps', 'Local health directorate', '15 working days'],
            ['Completing missing documents', 'Applicant', '30 working days, after which the application counts as rejected'],
            ['Forwarding an approved file after the site visit', 'Directorate to Ministry', 'Fifteen working days'],
            ['Issuing the certificate', 'Ministry of Health', 'Within 15 working days if approved'],
          ],
        },
        outro: 'The document list and the accreditation rule are in our [authorisation guide](/saglik-turizmi-yetki-belgesi).',
      },
      {
        id: 'hazirlik',
        title: 'What else must be ready?',
        items: [
          ['Health tourism unit', 'It coordinates the patient’s path from admission to discharge. See [how to set up an international patient department](/blog/uluslararasi-hasta-departmani-nasil-kurulur).'],
          ['Website in a foreign language', 'The application asks you to declare a working site in at least one foreign language (Annex 1/A). When you promote abroad, the name on the site must match your licence and the certificate must be published there (promotion regulation, Article 8).'],
          ['Accreditation or certificate', 'Hospitals and medical centres need TÜSKA accreditation; most other facilities need a Ministry certificate. The deadline was extended to 1 July 2028 by the amendment of 29 December 2026.'],
          ['Record system', 'Facilities use a health information system registered with the Ministry and enter data on the HealthTürkiye portal (Article 8).'],
          ['Prices and invoices', 'Facilities follow the rules of the Ministry’s health tourism tariff. An itemised list with unit prices goes with the invoice (Articles 11 and 12).'],
        ],
      },
      {
        id: 'basvuru-akisi',
        title: 'How do you standardise patient enquiries?',
        intro: 'The most common problem is two employees giving two answers to the same question. The process below is our recommendation. Set the times to suit your team.',
        steps: [
          ['Open one record', 'Forms, calls, WhatsApp and facilitator enquiries land in the same list. If someone writes again, add a note instead of a new record.'],
          ['Collect five facts first', 'Country, language, requested treatment, preferred date and contact consent. Explain how data is used before asking for medical files.'],
          ['Pass the file to the doctor', 'Once reports and images are complete, the doctor reviews them. Suitability is the doctor’s decision, not the coordinator’s.'],
          ['Send a written quote', 'Plan, what is and is not included, length of stay, cancellation terms and expiry date belong in one document.'],
          ['Plan the arrival', 'Confirm appointment, pick-up, interpreter and consent forms before travel. Tell the patient the name of their contact.'],
          ['Close discharge and follow-up', 'Do not close the record until the medical summary, invoice and check dates have been handed over.'],
        ],
        outro: 'When tracking by hand gets hard, a [health tourism CRM](/hizmetler/saglik-turizmi-crm-yazilimi) helps. Software bought before the process is written does not fix disorder.',
      },
      {
        id: 'reklam',
        title: 'When should advertising start?',
        intro: 'After the certificate is issued and the team can answer enquiries. Promotion abroad must be in a language other than Turkish and must not target Turkey.',
        bullets: [
          'Start with one country and one treatment, so results are easy to read.',
          'Check the advertising rules of the target country as well.',
          'Raise the budget by people reached and moved to an appointment, not by the number of forms.',
        ],
        outro: 'The set-up steps are in our [advertising guide](/saglik-turizmi-reklami-nasil-verilir).',
      },
      {
        id: 'a-dan-zye',
        title: 'Health tourism from A to Z: which page answers what?',
        bullets: [
          'Definition and scope: [what health tourism is](/saglik-turizmi/nedir)',
          'Types: [types of health tourism](/saglik-turizmi/cesitleri)',
          'Surgery and treatment: [medical tourism](/saglik-turizmi/medikal)',
          'Teeth: [dental tourism](/saglik-turizmi/dental)',
          'Rules: [the health tourism regulation](/uluslararasi-saglik-turizmi-yonetmeligi)',
          'Support: [government incentives](/saglik-turizmi-tesvikleri)',
          'Figures: [health tourists visiting Turkey](/saglik-turizmi/gelen-turist-sayisi)',
          'Team and careers: [health tourism management](/saglik-turizmi-isletmeciligi)',
        ],
      },
    ],
    faq: [
      ['Can advertising start before the authorisation?', 'Wait for the certificate before running ads that invite patients from abroad. Use the time to prepare the website, languages and replies.'],
      ['Can a private practice do health tourism?', 'Yes, with the certificate. The application list lets a practice submit its certificate of conformity in place of a licence.'],
      ['Must patients come through a facilitator?', 'No. An authorised facility may accept international patients who apply directly (Article 6/1-ç).'],
      ['Can the certificate be transferred to another company?', 'No. The regulation states that it is not transferable (Article 5/5).'],
      ['What if we hold the certificate but accept no patients?', 'For health facilities, the rule that cancelled the certificate for this reason ended on 29 December 2026. It still applies to facilitators with no activity in the past year (Article 16/4).'],
      ['Do Turkish citizens living abroad count?', 'Yes. Turkish citizens who live abroad and come temporarily for health care are included in the definition (Article 4).'],
    ],
    sources: [...SOURCES_EN, ['Official Gazette, 12 November 2025, no. 33075: Regulation on Promotion and Information in Health Services', PROMOTION]],
    related: { title: 'Read more', text: 'Compare where to start on our [target markets](/ulkeler) page. This guide is general information, not legal advice.' },
    cta: { title: 'Let us choose the first country together', text: 'Bring your authorisation status, your specialty and the languages your team speaks.', button: 'Plan a strategy call' },
  },
};

const AGENCIES = {
  path: '/saglik-turizmi/acentalari',
  tr: {
    ...tr, updated: '2026-12-30',
    serviceName: 'Sağlık turizmi acentalarının çalışma şekli',
    title: 'Sağlık Turizmi Acentaları Nasıl Çalışır? | Overseas',
    description: 'Sağlık turizmi acentası hastayı nasıl karşılar, hangi işi kendisi yapar, hangisini devreder? Çağrı, personel, ücret dökümü ve denetim kuralları.',
    h1: 'Sağlık turizmi acentaları nasıl çalışır?',
    lede: 'Yetkili bir acentanın ilk mesajdan dönüş uçuşuna kadar yaptığı işler ve uymak zorunda olduğu kurallar.',
    answer: {
      title: 'Kısa cevap',
      text: 'Halk arasında “sağlık turizmi acentası” denen işletmenin mevzuattaki adı aracı kuruluştur ve belgesini USHAŞ verir. Hastaya danışmanlık yapar, sağlık tesisiyle randevuyu düzenler, konaklama ve ulaşımı sağlar. Muayene ve tedavi yapmaz. Konaklama, ulaşım ve transferi yetkili bir seyahat acentası üzerinden yürütür; kendisi yetkili seyahat acentasıysa bunu bizzat yapabilir.',
    },
    sections: [
      {
        id: 'yolculuk',
        title: 'Bir hastanın yolculuğunda acenta ne yapar?',
        steps: [
          ['Çağrıyı karşılar', 'Yönetmelik en az iki yabancı dilde, 7 gün 24 saat çağrı karşılayacak bir altyapı ister. Acenta bunu kendisi kurar ya da bir çağrı merkeziyle sözleşme yapar.'],
          ['İhtiyacı anlar', 'Ülke, dil, tarih ve beklentiyi kaydeder. Tıbbi uygunluğa karar vermez, belgeleri sağlık tesisine iletir.'],
          ['Tesisle eşleştirir', 'Hastayı yetki belgesi olan bir hastane veya klinikle buluşturur ve hekimin değerlendirmesini hastaya aktarır.'],
          ['Teklifi açıklar', 'Tedavi bedelini, konaklamayı, transferi, tercümeyi ve kendi danışmanlık ücretini ayrı kalemler halinde yazar.'],
          ['Geliş ve kalışı yürütür', 'Karşılama, otel, transfer ve tercümanı planlar. Yanında gelen refakatçi de bu hizmetin içindedir.'],
          ['Dönüşten sonra izler', 'Kontrol tarihini hatırlatır, şikâyeti kaydeder ve tesise ulaştırır.'],
        ],
      },
      {
        id: 'kurallar',
        title: 'Acentanın uyması gereken kurallar neler?',
        table: {
          head: ['Konu', 'Kural', 'Dayanak'],
          rows: [
            ['Personel', 'Sağlık turizmi işinde görevli kişi aynı anda en fazla iki aracı kuruluşta çalışabilir', 'Madde 6/2-c'],
            ['Portal', 'En az biri sorumlu olmak üzere bütün görevli personel HealthTürkiye portalına kaydedilir', 'Madde 8/6'],
            ['Şube', 'Kuruluşun yetki belgesi şubelerinde de geçerlidir', 'Madde 5/4'],
            ['Geçerlilik', 'Belge beş yıl geçerlidir; bitmeden en az 60 gün önce yenileme başvurusu yapılır', 'Madde 5/8'],
            ['Ücret', 'Hasta isterse konaklama, ulaşım, tercümanlık ve danışmanlık ücretlerinin dökümü ücretsiz verilir', 'Madde 12/1-b'],
            ['Ad', 'Unvan, işletme adı veya marka sağlık tesisi izlenimi veremez', 'Madde 5/6'],
            ['İnternet sitesi', 'Adres ticari unvanı veya işletme adını taşır; yetki belgesi yayımlanır', 'Tanıtım yönetmeliği, madde 8'],
            ['Değerlendirme', 'USHAŞ memnuniyet, yanıt süresi, randevu, şikâyet ve finansal performansı izler; ölçütler portalda ilan edilir', 'Madde 9'],
          ],
        },
      },
      {
        id: 'gelir',
        title: 'Acenta parasını nereden kazanır?',
        intro: 'Yönetmelik tek bir gelir modeli tarif etmez; hastadan alınan ücretin dökümünü ister. Uygulamada karşınıza çıkabilecek düzenleri ve sorulacak soruyu yazdık.',
        table: {
          head: ['Düzen', 'Nasıl işler?', 'Sorulacak soru'],
          rows: [
            ['Hizmet bedeli', 'Hasta, organizasyon için acentaya ayrı ödeme yapar', 'Bedel hangi hizmetleri kapsıyor?'],
            ['Paket fiyat', 'Tedavi, otel ve transfer tek tutarda sunulur', 'Tedavi bedeli ayrıca görünüyor mu?'],
            ['Tesisle anlaşma', 'Acenta ile sağlık tesisi arasında ticari sözleşme vardır', 'Bu anlaşma hastaya önerilen tesisi etkiliyor mu?'],
          ],
        },
        outro: 'Hangi düzenin sizin sözleşmenize ve vergi durumunuza uygun olduğunu avukatınıza ve mali müşavirinize sorun.',
      },
      {
        id: 'kontrol',
        title: 'Çalışan bir acenta nasıl anlaşılır?',
        bullets: [
          'Yetki belgesini istediğinizde gösterir; belgedeki unvan sitedekiyle aynıdır.',
          'Hangi hastaneyle çalıştığını ve o hastanenin yetkisini açıklar.',
          'Fiyatı kalemlere ayırır, neyin dahil olmadığını da yazar.',
          'Tedavi sonucu için söz vermez, tıbbi soruyu hekime yönlendirir.',
          'Şikâyeti kime yazacağınızı baştan söyler.',
        ],
        outro: 'Listeden doğrulama adımları [Türkiye’de sağlık turizmi yapan acentalar](/blog/turkiyede-saglik-turizmi-yapan-acentalar) rehberindedir.',
      },
    ],
    faq: [
      ['Sağlık turizmi acentesi mi, acentası mı?', 'İki yazım da aynı işi anlatır; “sağlık turizmi acenteleri” diye arayanlar da bu işletmeleri kasteder. Mevzuattaki ad aracı kuruluştur.'], ['Seyahat acentası sağlık turizmi yapabilir mi?', 'USHAŞ’tan aracı kuruluş yetki belgesi alırsa yapabilir. Seyahat acentası belgesi tek başına yetmez.'],
      ['Acenta hastaya hekim önerebilir mi?', 'Yetkili tesisleri tanıtabilir, tıbbi uygunluğa karar veremez. Tedavi önerisi hekimindir.'],
      ['Acenta kendi kliniğini işletebilir mi?', 'Aracı kuruluş belgesi tedavi yetkisi vermez. Tedavi için ruhsatlı ve ayrıca yetki belgeli bir sağlık tesisi gerekir.'],
      ['Belge ne zaman iptal edilir?', 'Örneğin kuruluş son bir yıl hiç faaliyet göstermezse ya da değerlendirmede ikinci kontrolden sonra da yeterli bulunmazsa (madde 9 ve 16).'],
    ],
    sources: SOURCES_TR,
    related: { title: 'Konuyu derinleştirin', text: 'Belge başvurusu için [aracı kuruluş yetki belgesi](/blog/saglik-turizmi-araci-kurulus-yetki-belgesi), hastaneyle sözleşme için [aracı kurumlar ve iş birliği](/saglik-turizmi/araci-kurumlar) sayfasına bakın. Bu rehber genel bilgidir, hukuki görüş yerine geçmez.' },
    cta: { title: 'Acentanız için başvuru düzenini konuşalım', text: 'Hedef ülkenizi, çağrı karşıladığınız dilleri ve bugünkü başvuru kaynağınızı getirin.', button: 'Strateji görüşmesi planla' },
  },
  en: {
    ...en, updated: '2026-12-30',
    serviceName: 'How health tourism agencies work',
    title: 'How Do Health Tourism Agencies in Turkey Work? | Overseas',
    description: 'What an authorised health tourism agency in Turkey does itself, what it hands over, and the rules on calls, staff, fee breakdowns and inspection.',
    h1: 'How do health tourism agencies in Turkey work?',
    lede: 'What an authorised agency does from the first message to the flight home, and the rules it has to follow.',
    answer: {
      title: 'Short answer',
      text: 'What people call a “health tourism agency” is a facilitator in Turkish law, authorised by the state company USHAŞ. It advises patients, arranges appointments with a health facility and provides accommodation and travel. It does not examine or treat. Accommodation, travel and transfer run through a licensed travel agency; a facilitator that is itself licensed can provide them directly.',
    },
    sections: [
      {
        id: 'yolculuk',
        title: 'What does the agency do along the way?',
        steps: [
          ['Answers the call', 'The regulation asks for call handling in at least two foreign languages, 24 hours a day. The agency builds this itself or contracts a call centre.'],
          ['Understands the need', 'It records country, language, dates and expectations. It does not judge medical suitability but passes documents to the health facility.'],
          ['Matches a facility', 'It connects the patient with an authorised hospital or clinic and relays the doctor’s assessment.'],
          ['Explains the quote', 'Treatment, accommodation, transfer, interpreting and its own fee appear as separate items.'],
          ['Runs arrival and stay', 'It plans pick-up, hotel, transfer and interpreter. Companions are covered too.'],
          ['Follows up after return', 'It reminds the patient of check dates, records complaints and passes them to the facility.'],
        ],
      },
      {
        id: 'kurallar',
        title: 'Which rules must it follow?',
        table: {
          head: ['Subject', 'Rule', 'Basis'],
          rows: [
            ['Staff', 'A person working in health tourism can serve at most two facilitators at the same time', 'Article 6/2-c'],
            ['Portal', 'All assigned staff, at least one of them responsible, are recorded on HealthTürkiye', 'Article 8/6'],
            ['Branches', 'The certificate also covers the company’s branches', 'Article 5/4'],
            ['Validity', 'The certificate is valid for five years; apply for renewal at least 60 days before expiry', 'Article 5/8'],
            ['Fees', 'On request, patients get a free breakdown of accommodation, travel, interpreting and advice fees', 'Article 12/1-b'],
            ['Name', 'The trade name, business name or brand may not suggest a health facility', 'Article 5/6'],
            ['Website', 'The address carries the trade or business name, and the certificate is published', 'Promotion regulation, Article 8'],
            ['Assessment', 'USHAŞ monitors satisfaction, response time, appointments, complaints and financial performance; the criteria are announced on the portal', 'Article 9'],
          ],
        },
      },
      {
        id: 'gelir',
        title: 'How does the agency earn money?',
        intro: 'The regulation does not prescribe one model. It asks for a breakdown of what the patient pays. These are arrangements you may meet, with the question to ask.',
        table: {
          head: ['Arrangement', 'How it works', 'Question to ask'],
          rows: [
            ['Service fee', 'The patient pays the agency separately for organisation', 'Which services does the fee cover?'],
            ['Package price', 'Treatment, hotel and transfer come as one amount', 'Is the treatment price shown separately?'],
            ['Agreement with a facility', 'Agency and health facility have a commercial contract', 'Does it affect which facility is suggested?'],
          ],
        },
        outro: 'Ask your lawyer and accountant which arrangement fits your contract and tax position.',
      },
      {
        id: 'kontrol',
        title: 'How do you recognise a sound agency?',
        bullets: [
          'It shows its certificate on request, and the name matches the website.',
          'It says which hospital it works with and whether that hospital is authorised.',
          'It splits the price into items and also lists what is not included.',
          'It makes no promises about results and sends medical questions to a doctor.',
          'It tells you at the start where to send a complaint.',
        ],
        outro: 'Steps for checking the official list are in our guide to [authorised agencies in Turkey](/blog/turkiyede-saglik-turizmi-yapan-acentalar) (in Turkish).',
      },
    ],
    faq: [
      ['Can a travel agency do health tourism?', 'Yes, if it also holds the facilitator certificate from USHAŞ. A travel agency licence alone is not enough.'],
      ['Can the agency recommend a doctor?', 'It can present authorised facilities. It cannot decide medical suitability; treatment advice belongs to the doctor.'],
      ['Can an agency run its own clinic?', 'The facilitator certificate gives no right to treat. Treatment needs a licensed health facility with its own authorisation.'],
      ['When is the certificate cancelled?', 'For example after a year without activity, or when the second follow-up assessment is still not sufficient (Articles 9 and 16).'],
    ],
    sources: SOURCES_EN,
    related: { title: 'Read more', text: 'For contracts with a hospital, see [facilitators and cooperation](/saglik-turizmi/araci-kurumlar). This guide is general information, not legal advice.' },
    cta: { title: 'Let us look at your enquiry flow', text: 'Bring your target country, the languages you answer in and where enquiries come from today.', button: 'Plan a strategy call' },
  },
};

const FACILITATORS = {
  path: '/saglik-turizmi/araci-kurumlar',
  tr: {
    ...tr,
    serviceName: 'Hastane ve aracı kuruluş iş birliği',
    title: 'Sağlık Turizmi Aracı Kurumlar ve Hastane İş Birliği',
    description: 'Sağlık turizmi aracı kurumlar ne iş yapar, hastane ve klinikle nasıl çalışır? Görev paylaşımı, sözleşme maddeleri, sorumluluk ve yetki kontrolü.',
    h1: 'Sağlık turizmi aracı kurumlar ne iş yapar, hastaneyle nasıl çalışır?',
    lede: 'Aracı kuruluşla çalışmayı düşünen hastane ve klinik yöneticileri için görev paylaşımı ve sözleşme rehberi.',
    answer: {
      title: 'Kısa cevap',
      text: 'Aracı kurum, uluslararası hastaya ve yakınlarına danışmanlık yapar; sağlık tesisi organizasyonunu, konaklamayı, ulaşımı ve transferi yürütür. Tedaviyi sağlık tesisi verir. Hastane, aracı kuruluşun yapması gereken işlerde yetki belgesi olmayan kişi veya şirketten hizmet alamaz. Aracıyla çalışmak zorunda da değildir; doğrudan başvuran hastayı kabul edebilir.',
    },
    sections: [
      {
        id: 'gorev-paylasimi',
        title: 'Hangi iş kimde olmalı?',
        intro: 'Her satıra bir isim yazılmadan sözleşme imzalanmamalı. Tablonun ilk dört satırı yönetmeliğe, son ikisi önerimize dayanır.',
        table: {
          head: ['İş', 'Sağlık tesisi', 'Aracı kuruluş'],
          rows: [
            ['Tedavi kararı ve uygulama', 'Hekim ve tesis', 'Karar vermez, belgeleri iletir'],
            ['Sorumlu personel', 'Her hasta için bir kişi atar, portala işler', 'Kendi personelini portala kaydeder'],
            ['Konaklama ve transfer', 'Aracıya bırakabilir', 'Yetkili seyahat acentası üzerinden yürütür'],
            ['Ücret belgesi', 'Fatura ve sağlık hizmeti dökümü', 'Konaklama, ulaşım ve danışmanlık dökümü'],
            ['Tıbbi soruya yanıt', 'Hekim onaylı metin', 'Soruyu aynı gün tesise aktarır'],
            ['Şikâyet', 'Tıbbi şikâyeti inceler', 'Seyahat ve hizmet şikâyetini inceler'],
          ],
        },
      },
      {
        id: 'modeller',
        title: 'Hastane ve aracı kuruluş iş birliği modelleri',
        items: [
          ['Tek hasta bazında', 'Aracı kuruluş bir hasta için başvurur, koşullar o dosyada belirlenir. Denemek için uygundur, ama her seferinde yeniden anlaşmak yorar.'],
          ['Çerçeve sözleşme', 'Yanıt süresi, belge akışı ve ücret düzeni bir kez yazılır, her hasta bu düzenden geçer. Düzenli başvuru gelen ilişkilerde daha sağlıklıdır.'],
          ['Ülke veya branş bazında', 'Aracı kuruluş yalnız belirli bir ülke ya da branş için çalışır. Kapsamı ve süreyi yazın; aynı ülkeden doğrudan gelen hastanın kime ait sayılacağını da belirleyin.'],
          ['Doğrudan ve aracılı birlikte', 'Hastane kendi reklamını yaparken aracı kuruluşla da çalışır. Bu durumda her başvurunun kaynağı ilk günden kaydedilmelidir.'],
        ],
      },
      {
        id: 'sozlesme',
        title: 'Sözleşmede hangi maddeler bulunmalı?',
        intro: 'Yönetmelik hazır bir sözleşme metni vermez. Aşağıdaki liste, avukatınızla görüşürken kullanabileceğiniz bir hazırlıktır. Cümle hâlinde yazılmış maddeler [sözleşme örneği](/blog/saglik-turizmi-sozlesme-ornegi) yazısında.',
        bullets: [
          'İki tarafın yetki belgesi numarası, unvanı ve belge değişirse bildirme süresi.',
          'Hangi hizmetin kimde olduğu ve başka bir firmaya devredilip devredilemeyeceği.',
          'Hastaya verilecek teklifin biçimi, tedavi bedelinin ayrı gösterilmesi.',
          'Kişisel verinin hangi amaçla, hangi kanaldan ve ne kadar süreyle paylaşılacağı.',
          'Hastane adının ve hekimlerin tanıtımda nasıl kullanılacağı, yayın öncesi onay.',
          'Ameliyat ertelenirse veya hasta gelmezse masrafın kimde kalacağı.',
          'Aynı hastanın iki kanaldan gelmesi halinde hangi kaydın geçerli olacağı.',
          'Ayrılma koşulu ve devam eden hastaların nasıl tamamlanacağı.',
        ],
      },
      {
        id: 'sorumluluk',
        title: 'Sorun çıkarsa kim sorumlu?',
        intro: 'Yönetmeliğe göre sağlık tesisi ve aracı kuruluş, sundukları hizmetin türüne bağlı olarak sorumludur (madde 6/3). Bu fıkradaki “komplikasyon ve” ibaresinin yürütmesi durduruldu; Danıştay’ın üst kurulu 21 Mayıs 2026’da bu durdurmayı korudu. [Komplikasyon sigortası](/blog/saglik-turizmi-komplikasyon-sigortasi) zorunluluğu ise yeniden uygulanıyor.',
        outro: 'İki taraf da şikâyetleri değerlendirip düzeltici işlem yapmak zorundadır (madde 6/4). Bu yüzden şikâyetin hangi tarafa, kaç gün içinde iletileceğini sözleşmeye yazın.',
      },
      {
        id: 'yetki-kontrolu',
        title: 'Yetkisi olmayan aracıyla çalışmanın bedeli',
        table: {
          head: ['Tespit', 'Sağlık tesisine uygulanan yaptırım'],
          rows: [
            ['İlk', 'Sağlık turizmi faaliyeti üç ay durdurulur'],
            ['İkinci', 'Faaliyet altı ay durdurulur'],
            ['Üçüncü', 'Tesisin yetki belgesi iptal edilir'],
          ],
        },
        outro: 'Bu yaptırımlar EK-4 denetim formunun ikinci sorusunda yazar. İlk hastadan önce belgeyi isteyin, unvanı sözleşme ve internet sitesiyle karşılaştırın, kontrol tarihini dosyaya not edin.',
      },
    ],
    faq: [
      ['Hastane aracı kuruluş olmadan yabancı hasta alabilir mi?', 'Evet. Yetki belgeli sağlık tesisi doğrudan başvuran hastayı kabul edebilir (madde 6/1-ç).'],
      ['Reklam ajansı aracı kurum mudur?', 'Yalnız pazarlama yapıyorsa değildir. Hastaya tedavi organizasyonu, konaklama veya transfer sunuyorsa durum değişir. Ayrıntısı [sağlık turizmi ajansı](/saglik-turizmi-ajansi) rehberindedir.'],
      ['Yurt dışındaki bir kişi bize hasta yönlendirebilir mi?', 'Aracı kuruluşun işini yapan kişi veya şirketten hizmet almak için yetki belgesi aranır. Bu tür teklifleri imzalamadan önce avukatınıza gösterin.'],
      ['Bir hastane birden çok aracı kuruluşla çalışabilir mi?', 'Yönetmelikte sayı sınırı yoktur. Başvuru kaynağını ve sorumlu kişiyi her aracı için ayrı kaydedin.'],
    ],
    sources: SOURCES_TR,
    related: { title: 'Konuyu derinleştirin', text: 'Aracı kuruluşun günlük işleyişini [sağlık turizmi acentaları](/saglik-turizmi/acentalari) rehberinde, tanıtım desteğimizi [aracı kuruluş pazarlama](/saglik-turizmi-araci-kurulus-pazarlama) sayfasında bulabilirsiniz. Yeni ortak arıyorsanız [iş ortağı bulma](/blog/saglik-turizminde-is-ortakligi) rehberine geçin. Bu rehber genel bilgidir, hukuki görüş yerine geçmez.' },
    cta: { title: 'Doğrudan başvuru kanalınızı kuralım', text: 'Bugün aracı kuruluştan ve doğrudan gelen başvuruların oranını getirin; dengeyi birlikte planlayalım.', button: 'Strateji görüşmesi planla' },
  },
  en: {
    ...en,
    serviceName: 'Hospital and facilitator cooperation',
    title: 'Health Tourism Facilitators and Hospitals in Turkey',
    description: 'What health tourism facilitators in Turkey do and how hospitals and clinics work with them: division of tasks, contract points and authorisation checks.',
    h1: 'What do health tourism facilitators do, and how do hospitals work with them?',
    lede: 'A guide to dividing tasks and writing the contract, for hospital and clinic managers who are considering a facilitator.',
    answer: {
      title: 'Short answer',
      text: 'A facilitator advises international patients and their companions and organises the health facility, accommodation, travel and transfer. The health facility provides treatment. For work that belongs to a facilitator, a hospital may not use a person or company without the certificate. It does not have to use one at all and can accept patients who apply directly.',
    },
    sections: [
      {
        id: 'gorev-paylasimi',
        title: 'Who should do what?',
        intro: 'Do not sign until every row has a name. The first four rows follow the regulation, the last two are our recommendation.',
        table: {
          head: ['Task', 'Health facility', 'Facilitator'],
          rows: [
            ['Treatment decision and care', 'Doctor and facility', 'Makes no decision, passes on documents'],
            ['Named contact', 'Assigns one person per patient and records it on the portal', 'Registers its own staff on the portal'],
            ['Accommodation and transfer', 'May leave it to the facilitator', 'Works through a licensed travel agency'],
            ['Cost documents', 'Invoice and list of medical services', 'Breakdown of accommodation, travel and advice'],
            ['Medical questions', 'Answers with text approved by a doctor', 'Forwards the question the same day'],
            ['Complaints', 'Reviews medical complaints', 'Reviews travel and service complaints'],
          ],
        },
      },
      {
        id: 'modeller',
        title: 'Models of cooperation',
        items: [
          ['Patient by patient', 'The facilitator applies for one patient and terms are set for that file. Good for a trial, tiring in the long run.'],
          ['Framework contract', 'Response times, document flow and fees are written once and every patient follows them. Better where enquiries are regular.'],
          ['By country or specialty', 'The facilitator works only for one country or specialty. Write down scope and duration, and who counts as the source when a patient from that country applies directly.'],
          ['Direct and facilitated together', 'The hospital runs its own advertising and also works with a facilitator. The source of each enquiry must then be recorded from day one.'],
        ],
      },
      {
        id: 'sozlesme',
        title: 'What belongs in the contract?',
        intro: 'The regulation offers no template. Use this list to prepare for a meeting with your lawyer.',
        bullets: [
          'Certificate number and company name of both sides, and how soon changes are reported.',
          'Which service belongs to whom, and whether it may be passed to another company.',
          'The form of the quote, with the treatment price shown separately.',
          'Why, through which channel and for how long personal data is shared.',
          'How the hospital’s name and doctors may be used in promotion, with approval before publication.',
          'Who bears the cost if surgery is postponed or the patient does not come.',
          'Which record counts when the same patient arrives through two channels.',
          'How to end the contract and complete ongoing patients.',
        ],
      },
      {
        id: 'sorumluluk',
        title: 'Who is responsible if something goes wrong?',
        intro: 'Under the regulation, facility and facilitator are responsible according to the type of service each provides (Article 6/3). The words “complications and” in this paragraph remain stayed; the Council of State’s higher board confirmed that on 21 May 2026. The duty to buy complication insurance for operating-theatre procedures applies again.',
        outro: 'Both sides must assess complaints and take corrective action (Article 6/4). Write into the contract who receives a complaint and within how many days.',
      },
      {
        id: 'yetki-kontrolu',
        title: 'The cost of working without authorisation',
        table: {
          head: ['Finding', 'Sanction for the health facility'],
          rows: [
            ['First', 'Health tourism activity is stopped for three months'],
            ['Second', 'Activity is stopped for six months'],
            ['Third', 'The facility’s certificate is cancelled'],
          ],
        },
        outro: 'These sanctions are listed under question two of the Annex 4 inspection form. Ask for the certificate before the first patient, compare the name with the contract and website, and note the date you checked.',
      },
    ],
    faq: [
      ['Can a hospital accept foreign patients without a facilitator?', 'Yes. An authorised facility can accept patients who apply directly (Article 6/1-ç).'],
      ['Is an advertising agency a facilitator?', 'Not if it only does marketing. If it offers patients treatment organisation, accommodation or transfer, the situation changes.'],
      ['Can someone abroad refer patients to us?', 'Anyone who does a facilitator’s work for the hospital needs the certificate. Show such offers to your lawyer before signing.'],
      ['Can a hospital work with several facilitators?', 'The regulation sets no limit. Record the enquiry source and contact person separately for each one.'],
    ],
    sources: SOURCES_EN,
    related: { title: 'Read more', text: 'Daily work inside an agency is described in [how health tourism agencies work](/saglik-turizmi/acentalari), and our support on the [facilitator marketing](/saglik-turizmi-araci-kurulus-pazarlama) page. Looking for new partners? See [how to find partners](/blog/saglik-turizminde-is-ortakligi). This guide is general information, not legal advice.' },
    cta: { title: 'Build your direct enquiry channel', text: 'Bring the share of enquiries that come directly and through facilitators, and we will plan the balance together.', button: 'Plan a strategy call' },
  },
};

const GUIDES = [HOW_TO, AGENCIES, FACILITATORS, ...DOCTOR_AD_HOW_TO_GUIDES, DOCTOR_AD_BAN_ANSWER, ...AD_HOWTO_GUIDES, ...PLACE_OVERVIEW_GUIDES, ...CHATBOT_GUIDES, ...PATIENT_DATA_GUIDES, ...COST_GUIDES, ...PATIENT_FINDING_GUIDES, ...OFFICIAL_LIST_GUIDES, HOSPITAL_SEO_GUIDE, ...GERMANY_GUIDES, ...GOOGLE_ADS_GUIDES, ...META_ADS_GUIDES, ...BRANCH_GUIDES, ...DENTAL_HAIR_RULE_GUIDES, ...OPERATIONS_GUIDES, ...UK_GUIDES, ...INCENTIVE_GUIDES, ...PARTNERSHIP_GUIDES, ...CLINIC_BRAND_GUIDES, ...AUTHORISATION_GUIDES, ...SOCIAL_CONTENT_GUIDES, ...CHATGPT_AD_GUIDES, ...DOCTOR_LAW_GUIDES, ...DOCTOR_RULE_GUIDES, ...DOCTOR_VISIBILITY_GUIDES, ...DOCTOR_GUIDES, ...CRM_GUIDES, ...WHATSAPP_GUIDES, ...AGENCY_PRICING_GUIDES, ...SUPPORT_GUIDES, ...CITY_GUIDES, ...BASICS_GUIDES, ...FAIR_GUIDES, CAREER_GUIDE, ...MARKET_GUIDES, ...COUNTRY_GUIDES, REGULATION_GUIDE, ...GEO_GUIDES, ...SEO_GUIDES, ...WEB_GUIDES];
const RELATED = relatedPages(GUIDES);

// İngilizcesi olmayan rehber iki dilde de Türkçe metni gösterir; çeviri yazılmaz (AGENTS.md, Dil sürümleri).
export const HEALTH_TOURISM_GUIDES = GUIDES.map(({ path, tr: turkish, en: english }) => ({
  path,
  tr: { path, ...turkish, relatedPages: RELATED.get(path).tr, offer: guideOffer({ path, ...turkish }) },
  en: english ? { path, ...english, relatedPages: RELATED.get(path).en } : { path, ...turkish, relatedPages: RELATED.get(path).tr },
}));

export const HEALTH_TOURISM_GUIDE_PATHS = HEALTH_TOURISM_GUIDES.map(guide => guide.path);
