// Estetik kliniği ve medikal estetik sayfalarının iki dilde özgün metni; branchPages.mjs üzerinden kullanılır.
// Niyet ayrımı: estetik kliniği = ameliyatlı ve ameliyatsız hizmeti bir arada sunan kurum; medikal estetik = yalnız ameliyatsız işlem.
// Dayanaklar (24.12.2026'da okundu): FDA dolgu sayfası, Meta kişisel nitelikler ilkesi, RG 33075 madde 8.

const FDA_FILLERS = 'https://www.fda.gov/medical-devices/aesthetic-cosmetic-devices/dermal-fillers-soft-tissue-fillers';
const M_ATTR = 'https://transparency.meta.com/policies/ad-standards/objectionable-content/privacy-violations-personal-attributes/';
const PROMO_REG = 'https://www.resmigazete.gov.tr/eskiler/2025/11/20251112-2.htm';

export const CLINIC_TR = {
  h1: 'Estetik klinikleri için reklam ajansı: ameliyatlı ve ameliyatsız hizmetler tek düzende',
  metaDesc: 'Estetik kliniği reklam ajansı: burun ameliyatından dolguya birden çok hizmeti olan klinik için hizmet önceliği, ayrı sayfa, ortak marka ve bütçe düzeni.',
  overview: 'Aynı çatı altında hem ameliyat hem ameliyatsız işlem yapan kliniğin asıl zorluğu neyi öne çıkaracağına karar vermektir. Hizmetleri sıralar, ayrı sayfalara böler ve tek markada toplarız.',
  faq: [
    { q: 'Bütün hizmetleri aynı anda tanıtalım mı?', a: 'Hayır. Hekim zamanı, dil ve sayfası hazır olan iki hizmetle başlayın. Diğerleri sitede bilgi olarak durabilir; reklam bütçesi almaları için aynı hazırlığın tamamlanması gerekir.' },
    { q: 'Yurt içi ve yurt dışı için aynı Instagram hesabı kullanılabilir mi?', a: 'Sağlık turizmi tanıtımı için ayrı hesap veya site gerekir. Tanıtım yönetmeliği, yurt dışına yönelik çalışmanın ayrı bir platformdan yürütülmesini ve Türkçe dışındaki dillerde yapılmasını istiyor.' },
    { q: 'Klinikte birden çok hekim varsa kimi öne çıkarmalıyız?', a: 'O hizmeti gerçekten veren hekimi. Her hizmet sayfasında ilgili hekimin adı ve uzmanlığı yer alır. Kliniğin en çok takipçili hekimini bütün işlemlerin yüzü yapmak hastayı yanıltır.' },
  ],
  cta: 'Hizmet önceliğinizi birlikte belirleyelim',
  sections: [
    {
      id: 'estetik-klinigi-reklam-ajansi-ne-yapar',
      kicker: 'Kısa cevap',
      title: 'Estetik kliniği reklam ajansı ne yapar?',
      image: 'aesthetic_case_visual',
      alt: 'Estetik klinik ekibi dijital masada tedavi planı üzerinde çalışıyor',
      text: [
        'Estetik kliniği reklam ajansı, birden çok estetik hizmeti olan kurumun hangi hizmeti, hangi ülkede ve hangi hekimle tanıtacağını planlar. Sonra her hizmetin sayfasını, reklamını ve başvuru yolunu ayrı kurar.',
        'Tek alanda çalışıyorsanız doğrudan o sayfaya geçin: ameliyat için [plastik cerrahi reklam ajansı](/plastik-cerrahi-reklam-ajansi), dolgu ve benzeri uygulamalar için [medikal estetik reklam ajansı](/medikal-estetik-reklam-ajansi), saç için [saç ekimi reklam ajansı](/sac-ekimi-reklam-ajansi).',
      ],
    },
    {
      id: 'hizmet-onceligi',
      kicker: 'Öncelik',
      title: 'Önce hangi estetik hizmeti tanıtılmalı?',
      text: ['En kârlı görünen değil, dört soruya da “evet” dediğiniz hizmet. Birine “hayır” diyorsanız eksik önce kapatılır, reklam sonra açılır.'],
      table: {
        head: ['Soru', 'Neden önemli?', '“Hayır” ise'],
        rows: [
          ['Hekimin bu ay boş günü var mı?', 'Yanıtlanamayan başvuru para ve güven kaybettirir', 'Bütçe küçültülür veya beklenir'],
          ['Hedef dilde görüşebilen biri var mı?', 'Hasta ilk konuşmada karar vermeye başlar', 'Önce o dil için ekip kurulur'],
          ['Yetki belgesi bu hizmeti kapsıyor mu?', 'Yurt dışı tanıtımı belgeye bağlıdır', 'Hukuk danışmanıyla kontrol edilir'],
          ['Hizmetin kendi sayfası hazır mı?', 'Ana sayfaya gelen kişi aradığını bulamaz', 'Önce sayfa yazılır'],
        ],
      },
    },
    {
      id: 'tek-marka-ayri-yol',
      kicker: 'Marka',
      title: 'Tek marka altında hizmetler nasıl ayrılır?',
      text: ['Logo, ses ve iletişim bilgisi ortaktır; söz, risk ve süreç hizmete göre değişir. Bu ayrım hastanın dolgu ile ameliyatı aynı ağırlıkta görmesini önler.'],
      steps: [
        ['Ortak çatı', 'Kurum bilgisi, belgeler, diller ve ulaşım bir kez ve doğru yazılır. Yurt dışı sitesi ve hesabı yurt içinden ayrılır.'],
        ['Hizmet sayfası', 'Hekim, uygunluk, risk ve kalış süresi her hizmet için ayrı anlatılır.'],
        ['Başvuru yolu', 'Form hizmeti sorar; ameliyat başvurusu cerraha, ameliyatsız başvuru ilgili hekime gider. Kayıt [CRM](/hizmetler/saglik-turizmi-crm-yazilimi) içinde ayrılır.'],
      ],
      sources: [['Resmî Gazete 33075, madde 8: yurt dışına yönelik tanıtım', PROMO_REG]],
    },
    {
      id: 'estetik-butce',
      kicker: 'Bütçe',
      title: 'Bütçe hizmetler arasında nasıl paylaşılır?',
      text: [
        'İlk ay bütçeyi iki hizmete böler, sonra tıklamaya değil hekimin uygun bulduğu başvuruya göre kaydırırız. Ameliyat başvurusu geç sonuçlanır; onu dolgu kampanyasıyla aynı hafta karşılaştırmak yanlış karar verdirir.',
        'Sitenizi daha önce ziyaret eden kişilere yeniden pazarlama da hizmete göre ayrılır: burun ameliyatı sayfasını okuyan kişiye dolgu reklamı göstermek yerine kendi sorusuna devam eden bir içerik sunulur. Kurulum ayrıntıları [reklam yönetimi](/hizmetler/performans-pazarlama) sayfasında.',
      ],
    },
  ],
};

export const CLINIC_EN = {
  h1: 'Advertising agency for aesthetic clinics with surgical and non-surgical services',
  metaDesc: 'For aesthetic clinics offering several services, from rhinoplasty to fillers: which service to promote first, separate pages, one brand and a budget plan.',
  overview: 'When a clinic offers both surgery and non-surgical treatments, the hard part is deciding what to promote. We rank the services, give each its own page and keep them under one brand.',
  faq: [
    { q: 'Should we promote every service at once?', a: 'No. Begin with two services that have physician time, language support and a finished page. Others can stay on the website as information until they are equally ready.' },
    { q: 'Can we use one Instagram account for local and international patients?', a: 'Health tourism promotion needs a separate account or website. The Turkish regulation requires activity aimed abroad to run on a separate platform and in languages other than Turkish.' },
    { q: 'Which physician should we feature?', a: 'The one who actually provides that service. Each service page shows the relevant physician’s name and specialty. Making the most-followed doctor the face of every treatment misleads patients.' },
  ],
  cta: 'Set your service priorities with us',
  sections: [
    {
      id: 'estetik-klinigi-reklam-ajansi-ne-yapar',
      kicker: 'Short answer',
      title: 'What does an aesthetic clinic advertising agency do?',
      image: 'aesthetic_case_visual',
      text: [
        'It plans which service a multi-service clinic should promote, in which country and with which physician. Each service then gets its own page, ads and inquiry route.',
        'If you work in one field, go straight to that page: [plastic surgery](/plastik-cerrahi-reklam-ajansi), [non-surgical medical aesthetics](/medikal-estetik-reklam-ajansi) or [hair transplant](/sac-ekimi-reklam-ajansi).',
      ],
    },
    {
      id: 'hizmet-onceligi',
      kicker: 'Priorities',
      title: 'Which aesthetic service should you promote first?',
      text: ['Not the one that looks most profitable, but the one for which you can answer “yes” to four questions. If one answer is “no”, fix that before advertising.'],
      table: {
        head: ['Question', 'Why it matters', 'If the answer is no'],
        rows: [
          ['Does the physician have free days this month?', 'Unanswered inquiries cost money and trust', 'Reduce the budget or wait'],
          ['Can someone speak the target language?', 'Patients begin deciding in the first conversation', 'Build language support first'],
          ['Does the authorisation cover this service?', 'Promotion abroad depends on it', 'Check with your legal adviser'],
          ['Does the service have its own page?', 'People sent to the homepage cannot find their answer', 'Write the page first'],
        ],
      },
    },
    {
      id: 'tek-marka-ayri-yol',
      kicker: 'Brand',
      title: 'How do you separate services under one brand?',
      text: ['The logo, voice and contact details are shared; the message, risks and process change by service. This keeps patients from giving fillers and surgery the same weight.'],
      steps: [
        ['Shared base', 'Clinic details, documents, languages and directions are written once and correctly. The international site and account are separate from the local ones.'],
        ['Service page', 'Physician, suitability, risks and length of stay are explained for each service.'],
        ['Inquiry route', 'The form asks for the service. Surgical inquiries go to the surgeon and others to the relevant physician, with separate [CRM](/hizmetler/saglik-turizmi-crm-yazilimi) records.'],
      ],
      sources: [['Official Gazette 33075, article 8 (in Turkish)', PROMO_REG]],
    },
    {
      id: 'estetik-butce',
      kicker: 'Budget',
      title: 'How is the budget shared between services?',
      text: [
        'We split the first month between two services, then move budget according to inquiries accepted by the physician, not clicks. Surgical inquiries take longer, so comparing them with a filler campaign in the same week leads to wrong decisions.',
        'Remarketing is also separated by service: someone who read the rhinoplasty page sees content that continues their question, not a filler ad. See [advertising management](/hizmetler/performans-pazarlama) for the setup.',
      ],
    },
  ],
};

export const MEDICAL_TR = {
  h1: 'Medikal estetik klinikleri için dijital iletişim ve sağlık turizmi ajansı',
  metaDesc: 'Medikal estetik reklam ajansı: dolgu ve benzeri ameliyatsız işlemlerde ürün, risk ve uygulayıcı bilgisi, sosyal medya, randevu, kontrol ve tekrar gelen hasta.',
  overview: 'Ameliyatsız işlem kısa sürer ama yine de tıbbi bir işlemdir. Hastanın “kim yapıyor, ne kullanıyor, sorun olursa ne yapacağım?” sorularını reklamdan önce cevaplayan bir düzen kurarız.',
  faq: [
    { q: 'Dolgu için yurt dışından hasta gelir mi?', a: 'Tek başına dolgu için uzun yol gelmek her hastaya mantıklı değildir; kontrol gerekirse yeniden seyahat edilir. Önce yakın ülkeler, Türkiye’ye düzenli gelenler veya başka tedaviyle birlikte planlanan ziyaretler için talebi ölçeriz.' },
    { q: 'Tekrar gelen hastayı nasıl takip ederiz?', a: 'İzin veren hastaya kontrol ve bakım hatırlatması göndererek. İşlem tarihi, kullanılan ürün ve kontrol günü kayda girer. Hatırlatma, “yeniden yaptırma zamanı” baskısı kurmaz; kararı hekim muayenesine bırakır.' },
    { q: 'Marka adıyla ürün tanıtmalı mıyız?', a: 'Reçeteli ürün ve tıbbi cihazların tanıtımı ayrıca kurallara bağlıdır. Reklamda ürün adı kullanmadan önce hukuk danışmanınıza ve platformun ülke kuralına bakılır. Muayenede hastaya hangi ürünün uygulandığı ise mutlaka açıklanmalıdır.' },
  ],
  cta: 'Medikal estetik planınızı isteyin',
  sections: [
    {
      id: 'medikal-estetik-reklam-ajansi-ne-yapar',
      kicker: 'Kapsam',
      title: 'Medikal estetik reklam ajansı hangi işlere bakar?',
      text: [
        'Medikal estetik reklam ajansı, ameliyatsız yüz ve cilt uygulamaları yapan hekim ve kliniğin web sitesini, sosyal medyasını, yurt dışı reklamını ve randevu takibini yürütür. Ameliyat bu kapsamda değildir; onun için [plastik cerrahi reklam ajansı](/plastik-cerrahi-reklam-ajansi) sayfası vardır.',
        'İki alanda da hizmet veriyorsanız önce hangisini tanıtacağınızı [estetik kliniği](/estetik-klinigi-reklam-ajansi) sayfasındaki dört soruyla seçin.',
      ],
    },
    {
      id: 'dolgu-oncesi-bilgi',
      kicker: 'Doğru bilgi',
      title: 'Medikal estetik pazarlamada hastaya ne anlatılmalı?',
      text: ['ABD Gıda ve İlaç Dairesi (FDA), dolgunun kozmetik bakım değil tıbbi işlem sayılması gerektiğini söylüyor ve hastalara uygulayanın eğitimini sormalarını öneriyor. Bu öneriyi estetik kliniği dijital iletişim planında şöyle karşılarız:'],
      table: {
        head: ['Hastanın bilmesi gereken', 'Sayfada', 'Randevudan önceki mesajda'],
        rows: [
          ['İşlemi kim yapıyor?', 'Hekimin adı ve eğitimi', 'Randevudaki hekimin adı'],
          ['Hangi ürün kullanılıyor?', 'Ürünün hekimle konuşulacağı', 'Etiket bilgisinin verileceği'],
          ['Hangi belirti acildir?', 'Görme değişikliği, şiddetli ağrı ve ciltte solma', 'Gece de aranabilecek numara'],
          ['Sonuç ne kadar sürer?', 'Ürüne ve kişiye göre değiştiği', 'Kontrol tarihi'],
        ],
      },
      sources: [['FDA: dolgu uygulamaları, riskler ve hasta bilgisi (İngilizce)', FDA_FILLERS]],
    },
    {
      id: 'medikal-estetik-sosyal',
      kicker: 'Sosyal medya',
      title: 'Klinik sosyal medya yönetiminde ne paylaşılır?',
      text: [
        'Hekimin sık sorulan bir soruyu bir dakikada cevapladığı video, işlem görüntüsünden daha çok işe yarar. Klinik sosyal medya yönetimi planımızda üç içerik döner: soru-cevap, işlem günü nasıl geçer ve kimlere uygulanmaz. Yayın düzenini [sosyal medya yönetimi](/hizmetler/sosyal-medya-yonetimi) sayfasında bulabilirsiniz.',
        'Reklam metni kişinin görünüşünü hedef almaz. Meta, kişisel bir özelliği bildiğini ima eden metinlere izin vermez; “kırışıklıklarınızdan utanmayın” gibi cümleler hem kural hem saygı sorunudur.',
      ],
      sources: [['Meta: kişisel nitelikler ilkesi (İngilizce)', M_ATTR]],
    },
    {
      id: 'medikal-estetik-randevu',
      kicker: 'Randevu ve takip',
      title: 'Hızlı karar veren hastada süreç nasıl kontrollü kalır?',
      text: ['Bu alanda kişi sabah mesaj atıp öğleden sonra işlem isteyebilir. Hız iyidir, ama hekim görüşmesini atlamaz.'],
      steps: [
        ['Aynı gün yanıt', 'WhatsApp mesajına işlem ve tarih sorularak yanıt verilir. Fotoğrafa bakıp uygulama önerilmez.'],
        ['Hekim görüşmesi', 'Sağlık geçmişi, alerji ve kullanılan ilaçlar konuşulur. İşlem aynı güne sıkıştırılmaz.'],
        ['Kontrol', 'Hastanın dönüş tarihi, kontrol günü ve acil numarası birlikte yazılır. Uçuştan hemen önce işlem planlanmaz; süreyi hekim belirler.'],
      ],
    },
    {
      id: 'medikal-estetik-seo-geo',
      kicker: 'Arama',
      title: 'Medikal estetik SEO ve klinik GEO ne sağlar?',
      text: [
        'Medikal estetik SEO çalışması, işlem adını değil soruyu hedefler: “dolgu eritilir mi”, “ne zaman uçabilirim”, “kimlere yapılmaz”. Klinik GEO ise yapay zekâ araçlarının kliniğinizi doğru işlemle eşleştirmesine yardım eder; ameliyat yapmayan bir kliniğin “burun ameliyatı” cevabında çıkması kimseye yaramaz.',
        'Ölçüm yöntemi [GEO](/saglik-turizmi-geo) sayfasında, yurt dışı tanıtım sınırları [reklam mevzuatı](/blog/saglik-turizmi-reklam-mevzuati-2026) rehberinde.',
      ],
    },
  ],
};

export const MEDICAL_EN = {
  h1: 'Marketing agency for medical aesthetics clinics',
  metaDesc: 'Medical aesthetics marketing: product, risk and practitioner information for fillers and other non-surgical treatments, social media, booking and check-ups.',
  overview: 'A non-surgical treatment is quick, but it is still medical. We answer “who does it, what do they use and what if something goes wrong?” before the first ad runs.',
  faq: [
    { q: 'Do patients travel abroad just for fillers?', a: 'A long trip for fillers alone does not make sense for everyone, because a check-up may mean travelling again. We first measure demand from nearby countries, regular visitors and people combining it with another treatment.' },
    { q: 'How should we follow up with returning patients?', a: 'Send check-up and aftercare reminders to patients who agreed to them. Record the treatment date, product and check-up day. A reminder should not press for another treatment; that is decided at the consultation.' },
    { q: 'Should we advertise product brand names?', a: 'Promotion of prescription products and medical devices has its own rules. Check with your legal adviser and the platform’s country policy first. At the consultation, patients should always be told which product is used.' },
  ],
  cta: 'Request your medical aesthetics plan',
  sections: [
    {
      id: 'medikal-estetik-reklam-ajansi-ne-yapar',
      kicker: 'Scope',
      title: 'What does a medical aesthetics marketing agency handle?',
      text: [
        'The website, social media, advertising abroad and booking follow-up of physicians and clinics that offer non-surgical face and skin treatments. Surgery has its own page: [plastic surgery advertising](/plastik-cerrahi-reklam-ajansi).',
        'If you offer both, use the four questions on our [aesthetic clinic](/estetik-klinigi-reklam-ajansi) page to choose which to promote first.',
      ],
    },
    {
      id: 'dolgu-oncesi-bilgi',
      kicker: 'Clear information',
      title: 'What should patients be told?',
      text: ['The US Food and Drug Administration (FDA) says filler injection should be considered a medical procedure, not a cosmetic treatment, and advises patients to ask about the provider’s training. We put that into practice like this:'],
      table: {
        head: ['What patients need to know', 'On the page', 'In the message before the visit'],
        rows: [
          ['Who performs it?', 'The physician’s name and training', 'The name of the physician on the day'],
          ['Which product is used?', 'That it will be discussed with the physician', 'That label information will be provided'],
          ['Which symptoms are urgent?', 'Vision changes, severe pain and pale skin', 'A number that is answered at night'],
          ['How long does it last?', 'That it varies by product and person', 'The check-up date'],
        ],
      },
      sources: [['FDA: dermal fillers, risks and patient information', FDA_FILLERS]],
    },
    {
      id: 'medikal-estetik-sosyal',
      kicker: 'Social media',
      title: 'What should a clinic post?',
      text: [
        'A one-minute video in which the physician answers a common question is more useful than treatment footage. Our plan rotates three themes: questions and answers, what the day looks like, and who should not have the treatment. See [social media management](/hizmetler/sosyal-medya-yonetimi) for the publishing routine.',
        'Ad wording never targets a person’s looks. Meta does not allow text that implies knowledge of a personal attribute; “don’t be ashamed of your wrinkles” is a problem of both policy and respect.',
      ],
      sources: [['Meta: personal attributes policy', M_ATTR]],
    },
    {
      id: 'medikal-estetik-randevu',
      kicker: 'Booking and follow-up',
      title: 'How do you stay careful when patients decide fast?',
      text: ['Someone may write in the morning and want treatment that afternoon. Speed is good, but it does not replace the consultation.'],
      steps: [
        ['Reply the same day', 'Answer the WhatsApp message by asking about the treatment and dates. Do not recommend a procedure from a photo.'],
        ['Consultation', 'Discuss medical history, allergies and medicines. Do not squeeze the procedure into the same day.'],
        ['Check-up', 'Write down the return date, check-up day and emergency number together. Do not plan treatment just before a flight; the physician sets the interval.'],
      ],
    },
    {
      id: 'medikal-estetik-seo-geo',
      kicker: 'Search',
      title: 'What do SEO and GEO add for medical aesthetics?',
      text: [
        'SEO targets the question rather than the treatment name: can filler be dissolved, when can I fly, who should not have it? GEO helps AI tools match your clinic with the right treatment; appearing in an answer about rhinoplasty helps no one if you do not perform surgery.',
        'See our [GEO page](/saglik-turizmi-geo) for measurement and the [advertising rules guide](/blog/saglik-turizmi-reklam-mevzuati-2026) for the limits of promotion abroad.',
      ],
    },
  ],
};
