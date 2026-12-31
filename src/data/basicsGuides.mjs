// DENETIM-05 üçüncü partisi: sağlık turizminin temel kavram sayfaları; healthTourismGuides.mjs listesi üzerinden yayınlanır.
// Konu ayrımı: nedir tanımı ve kimlerin kapsama girdiğini, cesitleri türleri ve kliniğe uygun olanı, medikal tedavi amaçlı seyahati,
// dental kavramı ve kliniğin hazırlığını, dis-saglik-turizmi diş hastasının yolculuğunu, termal-turizm tedavi ile konaklama ayrımını anlatır.
// Yapılış adımları /saglik-turizmi/nasil-yapilir, diş teklifinin içeriği /saglik-turizmi/dis-fiyatlari sayfasınındır.
// Dayanak: 26.04.2025 tarihli ve 32882 sayılı yönetmelik (madde 1, 4, 5, 6 ve 10; 27.12.2026'da okundu) ve GDC hasta soruları.
// Komplikasyon sigortası zorunluluğu 21.05.2026 tarihli İDDK kararıyla yeniden uygulanıyor; ayrıntı operationsGuides.mjs.

const REGULATION = 'https://www.resmigazete.gov.tr/eskiler/2025/04/20250426-2.htm';
const GDC = 'https://www.gdc-uk.org/standards-guidance/information-for-patients-public/going-abroad-for-dental-treatment';
const FACILITIES = 'https://shgmturizmdb.saglik.gov.tr/TR-76664/yetkili-saglik-tesisleri.html';

const WHAT = '/saglik-turizmi/nedir';
const TYPES = '/saglik-turizmi/cesitleri';
const MEDICAL = '/saglik-turizmi/medikal';
const DENTAL = '/saglik-turizmi/dental';
const DENTAL_JOURNEY = '/saglik-turizmi/dis-saglik-turizmi';
const THERMAL = '/saglik-turizmi/termal-turizm';

const HOW_TO = '/saglik-turizmi/nasil-yapilir';
const CERTIFICATE = '/saglik-turizmi-yetki-belgesi';
const COMPANIES = '/saglik-turizmi/firmalari';
const PARTNERS = '/saglik-turizmi/araci-kurumlar';
const UNIT = '/blog/uluslararasi-hasta-departmani-nasil-kurulur';
const TARGET = '/blog/uluslararasi-seo-hedef-ulke-secimi';
const DENTAL_PRICES = '/saglik-turizmi/dis-fiyatlari';
const DENTAL_SEO = '/blog/dis-klinigi-seo-ve-geo-stratejisi';
const DENTAL_AGENCY = '/dis-klinigi-reklam-ajansi';
const DIGITAL = '/saglik-turizmi-dijital-pazarlama';
const RULES = '/blog/saglik-turizmi-reklam-mevzuati-2026';
const FACILITATOR_MARKETING = '/saglik-turizmi-araci-kurulus-pazarlama';

const TR = { guide: true, hasEnglish: true, lang: 'tr', serviceCategory: 'Rehber', updated: '2026-12-27', faqTitle: 'Sık sorulan sorular', sourcesTitle: 'Kaynaklar' };
const EN = { guide: true, hasEnglish: true, lang: 'en', serviceCategory: 'Guide', updated: '2026-12-27', faqTitle: 'Frequently asked questions', sourcesTitle: 'Sources' };

const REG_TR = ['Resmî Gazete 32882: Uluslararası Sağlık Turizmi ve Turistin Sağlığı Hakkında Yönetmelik', REGULATION];
const REG_EN = ['Official Gazette 32882: Regulation on International Health Tourism and Tourist Health (Turkish)', REGULATION];
const GDC_TR = ['GDC: yurt dışında diş tedavisi, hastalar için sorular (İngilizce)', GDC];
const GDC_EN = ['GDC: going abroad for dental treatment', GDC];
const FAC_TR = ['Sağlık Bakanlığı: yetkili sağlık tesisleri listeleri', FACILITIES];
const FAC_EN = ['Ministry of Health: lists of authorised facilities (Turkish)', FACILITIES];

const WHAT_GUIDE = {
  path: WHAT,
  tr: {
    ...TR,
    serviceName: 'Sağlık turizmi nedir rehberi',
    title: 'Sağlık Turizmi Nedir? Kimler Kapsama Girer?',
    description: 'Sağlık turizmi nedir? Yönetmelikteki tanımı, turistin sağlığından farkı, kimlerin sağlık turisti sayıldığı ve işin hangi kuruluşlarla yürüdüğü.',
    h1: 'Sağlık turizmi nedir?',
    lede: 'Kısa bir tanımı vardır, ama hukuki sonucu büyüktür: bir hastanın bu kapsama girip girmemesi belgeyi, kaydı ve tanıtım kuralını değiştirir.',
    answer: {
      title: 'Kısa cevap',
      text: 'Sağlık turizmi, bir kişinin sağlık hizmeti almak amacıyla geçici olarak başka bir ülkeye gitmesidir. Türkiye’deki yönetmelik; sağlık için gelen yabancıları ve yurt dışında yaşayan Türk vatandaşlarını kapsar, aracılık hizmetlerini de tanıma ekler. Bu hizmeti verecek sağlık tesisi ve aracı kuruluş yetki belgesi almak zorundadır.',
    },
    sections: [
      {
        id: 'kapsam',
        title: 'Kim sağlık turisti sayılır?',
        table: {
          head: ['Kişi', 'Sağlık turizmi mi?', 'Neden?'],
          rows: [
            ['Diş tedavisi için Almanya’dan gelen Alman', 'Evet', 'Sağlık amacıyla geçici olarak gelmiştir'],
            ['Göz ameliyatı için gelen, Hollanda’da yaşayan Türk', 'Evet', 'Yurt dışında ikamet eder ve sağlık için gelmiştir'],
            ['Tatilde ayağını kıran yabancı', 'Hayır, turistin sağlığı', 'Tedavi için değil, tatil için gelmiştir'],
            ['İstanbul’da yaşayan ve çalışan yabancı', 'Tanıma uymaz', 'Geçici süreyle sağlık için gelmemiştir'],
          ],
        },
        outro: 'Örnekler yönetmeliğin 4. maddesindeki tanımlara göre hazırlandı. Sınırda kalan bir durumda İl Sağlık Müdürlüğü’ne veya hukuk danışmanınıza sorun.',
      },
      {
        id: 'turistin-sagligi',
        title: 'Turistin sağlığından farkı nedir?',
        items: [
          ['Sağlık turizmi', 'Yolculuğun nedeni tedavidir. Hasta gelmeden önce klinikle görüşür, plan ve randevu bellidir.'],
          ['Turistin sağlığı', 'Yabancı kişi tatil, iş veya kongre için Türkiye’dedir; ani bir hastalık ya da acil durum yaşar.'],
        ],
        outro: 'Bir otelin yakınındaki klinik iki grupla da karşılaşabilir. Kayıt ve bilgilendirme her biri için ayrı hazırlanmalıdır.',
      },
      {
        id: 'taraflar',
        title: 'Sağlık turizminde kimler yer alır?',
        table: {
          head: ['Taraf', 'Görevi', 'Belgesi'],
          rows: [
            ['Sağlık tesisi', 'Muayene ve tedavi', 'Sağlık Bakanlığı yetki belgesi'],
            ['Aracı kuruluş', 'Danışmanlık, tesis organizasyonu, konaklama, ulaşım', 'USHAŞ yetki belgesi'],
            ['Sağlık Bakanlığı ve USHAŞ', 'Belge, kayıt ve denetim', '-'],
            ['Reklam ajansı', 'Kurumun tanıtımı ve başvuru takibi', 'Yalnız kuruma hizmet veriyorsa yetki belgesi aranmaz'],
          ],
        },
        outro: `Firma türlerini ve nasıl kontrol edileceklerini [sağlık turizmi firmaları](${COMPANIES}) sayfasında anlattık. Overseas, son satırdaki [sağlık turizmi reklam ajansı](/) grubundadır.`,
      },
      {
        id: 'klinik',
        title: 'Bir klinik için pratikte ne değişir?',
        bullets: [
          'Yurt dışından hasta kabulü için yetki belgesi gerekir; belge devredilemez.',
          'Hastayla ilgilenecek sorumlu personel belirlenir ve Bakanlığın portalına kaydedilir.',
          'Hastaneler ve tıp merkezleri için akreditasyon, diğer tesisler için sertifika şartı vardır.',
          'Yurt dışına tanıtım, Türkçe dışındaki dillerde ve ayrı bir mecrada yapılır.',
          'Doğrudan başvuran hasta, aracı kuruluş olmadan kabul edilebilir.',
        ],
        outro: `Adımların sırası için [sağlık turizmi nasıl yapılır](${HOW_TO}) rehberine geçin.`,
      },
    ],
    faq: [
      ['Sağlık turizmi ile medikal turizm aynı şey mi?', `Medikal turizm, sağlık turizminin tedavi ve ameliyat kısmıdır. Farkı [medikal turizm](${MEDICAL}) sayfasında örnekle anlattık.`],
      ['Yurt dışında yaşayan Türk vatandaşı kapsama girer mi?', 'Evet. Sağlık amacıyla geçici süreyle gelen ve yurt dışında ikamet eden Türk vatandaşları da tanımın içindedir.'],
      ['Muayenehane sağlık turizmi yapabilir mi?', 'Yetki belgesi alırsa yapabilir. Bakanlığın listelerinde muayenehaneler ayrı bir grup olarak yer alır.'],
    ],
    sources: [REG_TR, FAC_TR],
    related: { title: 'Bundan sonra', text: `Hangi türün size uyduğunu görmek için [sağlık turizmi çeşitleri](${TYPES}) sayfasına, belge şartları için [yetki belgesi](${CERTIFICATE}) rehberine bakın.` },
    cta: { title: 'Kurumunuz nereden başlamalı, konuşalım', text: 'Kurumunuzun türünü, belgenizin olup olmadığını ve sunduğunuz tedaviyi yazın.', button: 'Ön Görüşme Al' },
  },
  en: {
    ...EN,
    serviceName: 'What is health tourism',
    title: 'What Is Health Tourism? Definition and Scope in Turkey',
    description: 'What health tourism means under Turkish rules, how it differs from tourist health, who counts as a health tourist and which organisations take part.',
    h1: 'What is health tourism?',
    lede: 'The definition is short but matters in law: whether a patient falls within it changes the certificate, the records and the promotion rules.',
    answer: {
      title: 'Short answer',
      text: 'Health tourism means travelling to another country for a limited time to receive a health service. Turkey’s regulation covers foreign nationals and Turkish citizens living abroad who come for this purpose, and it includes facilitation services. Health facilities and facilitators that provide it must hold an authorisation.',
    },
    sections: [
      {
        id: 'kapsam',
        title: 'Who counts as a health tourist?',
        table: {
          head: ['Person', 'Health tourism?', 'Why?'],
          rows: [
            ['A German who comes from Germany for dental treatment', 'Yes', 'They came temporarily for health reasons'],
            ['A Turkish citizen living in the Netherlands who comes for eye surgery', 'Yes', 'They live abroad and came for health reasons'],
            ['A foreign visitor who breaks a leg on holiday', 'No, tourist health', 'They came for a holiday, not for treatment'],
            ['A foreigner who lives and works in Istanbul', 'Does not fit the definition', 'They did not come temporarily for health reasons'],
          ],
        },
        outro: 'We based these examples on the definitions in article 4 of the regulation. In a borderline case, ask the provincial health directorate or your legal adviser.',
      },
      {
        id: 'turistin-sagligi',
        title: 'How does it differ from tourist health?',
        items: [
          ['Health tourism', 'Treatment is the reason for the journey. The patient talks to the clinic beforehand and has a plan and an appointment.'],
          ['Tourist health', 'The person is in Turkey for a holiday, work or a congress and has a sudden illness or emergency.'],
        ],
        outro: 'A clinic near hotels may meet both groups. Prepare records and information separately for each.',
      },
      {
        id: 'taraflar',
        title: 'Who takes part?',
        table: {
          head: ['Party', 'Role', 'Document'],
          rows: [
            ['Health facility', 'Examination and treatment', 'Ministry of Health authorisation'],
            ['Facilitator', 'Advice, organising the facility, accommodation and travel', 'USHAŞ authorisation'],
            ['Ministry of Health and USHAŞ', 'Certificates, records and inspection', '-'],
            ['Marketing agency', 'Promotion and inquiry tracking for the institution', 'No authorisation if it only serves institutions'],
          ],
        },
        outro: `Our guide to [health tourism companies](${COMPANIES}) explains each type and how to check it. Overseas is in the last group, as a [medical tourism advertising agency](/).`,
      },
      {
        id: 'klinik',
        title: 'What changes for a clinic?',
        bullets: [
          'Accepting patients from abroad requires an authorisation, which cannot be transferred.',
          'A responsible staff member is named and registered on the Ministry’s portal.',
          'Hospitals and medical centres need accreditation; other facilities need a certificate.',
          'Promotion abroad must be in a language other than Turkish and on a separate channel.',
          'Patients who apply directly can be accepted without a facilitator.',
        ],
        outro: `See [how health tourism works](${HOW_TO}) for the order of steps.`,
      },
    ],
    faq: [
      ['Is health tourism the same as medical tourism?', `Medical tourism is the part of health tourism that covers treatment and surgery. Our [medical tourism](${MEDICAL}) page explains the difference with examples.`],
      ['Are Turkish citizens living abroad included?', 'Yes. The definition includes Turkish citizens who live abroad and come temporarily for health reasons.'],
      ['Can a private practice take part?', 'Yes, if it obtains the authorisation. Practices are listed as a separate group on the Ministry’s lists.'],
    ],
    sources: [REG_EN, FAC_EN],
    related: { title: 'What comes next', text: `See the [types of health tourism](${TYPES}) to find the one that suits you, or read about [authorisation](${CERTIFICATE}).` },
    cta: { title: 'Let us discuss where to begin', text: 'Tell us what kind of institution you are, whether you have an authorisation and which treatment you offer.', button: 'Request a Consultation' },
  },
};

const TYPES_GUIDE = {
  path: TYPES,
  tr: {
    ...TR,
    serviceName: 'Sağlık turizmi çeşitleri rehberi',
    title: 'Sağlık Turizmi Çeşitleri: Hangisi Size Uygun?',
    description: 'Sağlık turizmi çeşitleri: medikal, termal, yaşlı ve engelli turizmi. Her türün süresi, ekibi ve belgesi; kliniğe uygun olanı seçme rehberi.',
    h1: 'Sağlık turizmi çeşitleri nelerdir?',
    lede: 'Türlerin adı kadar önemli olan, her birinin sizden ne istediğidir: ekip, oda, süre ve belge.',
    answer: {
      title: 'Kısa cevap',
      text: 'Sağlık turizmi genellikle üç başlıkta anlatılır: tedavi ve ameliyat için medikal turizm, kaplıca ve dinlenme için termal turizm, uzun süreli bakım için yaşlı ve engelli turizmi. Bu ayrım yaygın kullanımdır. Yönetmelik türleri tek tek saymaz; sağlık amacıyla gelen kişinin aldığı bütün sağlık hizmetlerini kapsar.',
    },
    sections: [
      {
        id: 'karsilastirma',
        title: 'Üç tür arasındaki fark nedir?',
        table: {
          head: ['Soru', 'Medikal', 'Termal', 'Yaşlı ve engelli'],
          rows: [
            ['Neden gelinir?', 'Belirli bir tedavi', 'Dinlenme, kaplıca', 'Bakım ve uygun yaşam ortamı'],
            ['Kalış', 'Tedavi planına bağlı', 'Genellikle tatil süresi kadar', 'Haftalar veya aylar olabilir'],
            ['Kararı kim verir?', 'Hasta ve hekim', 'Kişinin kendisi', 'Kişi, ailesi ve hekim'],
            ['En kritik hazırlık', 'Değerlendirme ve kontrol planı', 'Sağlık sınırı ve doğru bilgi', 'Erişilebilir oda ve sürekli destek'],
            ['En sık hata', 'Kontrol günlerini söylememek', 'Dinlenmeyi tedavi gibi tanıtmak', 'Gece desteğini atlamak'],
          ],
        },
        outro: `Ayrıntılar: [medikal turizm](${MEDICAL}) ve [termal turizm](${THERMAL}).`,
      },
      {
        id: 'yasli-engelli',
        title: 'Yaşlı ve engelli turizmi ne gerektirir?',
        intro: 'Bu alanda oda ve ulaşım, tedavi kadar belirleyicidir. Tanıtımdan önce şunları yerinde kontrol edin:',
        bullets: [
          'Girişten odaya ve banyoya basamaksız ulaşım',
          'Tekerlekli sandalyeye uygun araç ve havalimanı karşılaması',
          'Gece ulaşılabilen ve hastanın dilini konuşan bir kişi',
          'İlaç saatleri ve özel beslenme için yazılı plan',
          'Acil durumda gidilecek hastane ve aranacak yakının bilgisi',
          'Refakatçinin nerede kalacağı',
        ],
        outro: 'Fotoğrafı değil, ölçüyü yazın: kapı genişliği ve banyo düzeni, “engelli dostu” ifadesinden daha çok işe yarar.',
      },
      {
        id: 'secim',
        title: 'Kurumunuza hangi tür uygun?',
        items: [
          ['Hekim kadronuz ve ameliyathaneniz varsa', 'Medikal turizmle başlayın. Tek tedavi ve tek ülke seçin.'],
          ['Otel veya kaplıca işletiyorsanız', 'Termal konaklama sunun. Tedavi söz konusuysa yetkili bir sağlık tesisiyle çalışın.'],
          ['Uzun süreli bakım verebiliyorsanız', 'Önce personel düzenini ve gece desteğini kurun, sonra tanıtımı düşünün.'],
          ['Hepsini yapabileceğinizi düşünüyorsanız', 'Birini seçin. Üç ayrı hasta grubunun soruları, süresi ve kararı farklıdır.'],
        ],
      },
      {
        id: 'birlikte',
        title: 'Türler birleştirilebilir mi?',
        intro: 'Evet, ama sırasını hekim belirler. Örneğin göz ameliyatından sonra havuza girilip girilemeyeceği bir otel kararı değildir.',
        bullets: [
          'Her hizmeti kimin verdiğini ayrı yazın.',
          'Tedavi ile konaklamanın bedelini ayrı gösterin.',
          'Dinlenme bölümünü tedavinin parçasıymış gibi sunmayın.',
          'Kontrol gününü gezi programının önüne koyun.',
        ],
      },
    ],
    faq: [
      ['Saç ekimi hangi türe girer?', 'Medikal turizme. Sağlık tesisinde, hekim sorumluluğunda yapılan bir işlemdir.'],
      ['Wellness ile termal turizm aynı mı?', 'Yakındır ama aynı değildir. Wellness daha çok iyi yaşam ve dinlenme programlarını, termal turizm kaplıca suyuna dayalı tesisleri anlatır.'],
      ['Yönetmelikte bu türler ayrı ayrı yazıyor mu?', 'Hayır. Yönetmelik sağlık amacıyla gelen kişinin aldığı sağlık hizmetini ve aracılık hizmetini tanımlar; üçlü ayrım sektördeki yaygın kullanımdır.'],
    ],
    sources: [REG_TR],
    related: { title: 'Bundan sonra', text: `Tanımı ve kimlerin kapsama girdiğini [sağlık turizmi nedir](${WHAT}) sayfasında bulabilirsiniz. Türü seçtiyseniz sıradaki karar [hedef ülke](${TARGET}).` },
    cta: { title: 'Doğru türü birlikte seçelim', text: 'Kadronuzu, oda sayınızı ve konuştuğunuz dilleri yazın.', button: 'Ön Görüşme Al' },
  },
  en: {
    ...EN,
    serviceName: 'Types of health tourism',
    title: 'Types of Health Tourism: Which One Suits You?',
    description: 'Medical, thermal, and elderly and disabled tourism: how the types of health tourism differ in stay, team and documents, and how to choose yours.',
    h1: 'What are the types of health tourism?',
    lede: 'The names matter less than what each type asks of you: staff, rooms, time and documents.',
    answer: {
      title: 'Short answer',
      text: 'Health tourism is usually described under three headings: medical tourism for treatment and surgery, thermal tourism for spas and rest, and elderly and disabled tourism for longer care. This is common usage. Turkey’s regulation does not list types; it covers every health service received by someone who comes for health reasons.',
    },
    sections: [
      {
        id: 'karsilastirma',
        title: 'How do the three types differ?',
        table: {
          head: ['Question', 'Medical', 'Thermal', 'Elderly and disabled'],
          rows: [
            ['Why do people come?', 'A specific treatment', 'Rest and spa', 'Care and a suitable place to live'],
            ['Stay', 'Depends on the treatment plan', 'Usually the length of a holiday', 'Can be weeks or months'],
            ['Who decides?', 'Patient and physician', 'The person', 'The person, family and physician'],
            ['Key preparation', 'Assessment and follow-up plan', 'Health limits and accurate information', 'Accessible rooms and constant support'],
            ['Common mistake', 'Not mentioning check-up days', 'Presenting rest as treatment', 'Forgetting night-time support'],
          ],
        },
        outro: `Read more about [medical tourism](${MEDICAL}) and [thermal tourism](${THERMAL}).`,
      },
      {
        id: 'yasli-engelli',
        title: 'What does elderly and disabled tourism need?',
        intro: 'Rooms and transport matter as much as treatment here. Check these on site before you promote anything:',
        bullets: [
          'Step-free access from the entrance to the room and bathroom',
          'A vehicle suitable for a wheelchair and assistance at the airport',
          'Someone who speaks the guest’s language and can be reached at night',
          'A written plan for medication times and special diets',
          'The hospital to go to and the relative to call in an emergency',
          'Where a companion will stay',
        ],
        outro: 'Give measurements, not just photos. Door width and bathroom layout help more than the words “disabled friendly”.',
      },
      {
        id: 'secim',
        title: 'Which type suits your institution?',
        items: [
          ['You have physicians and an operating theatre', 'Start with medical tourism. Choose one treatment and one country.'],
          ['You run a hotel or spa', 'Offer thermal stays. If treatment is involved, work with an authorised health facility.'],
          ['You can provide long-term care', 'Organise staffing and night support first, then think about promotion.'],
          ['You think you can do all three', 'Choose one. The three groups ask different questions, stay for different periods and decide differently.'],
        ],
      },
      {
        id: 'birlikte',
        title: 'Can the types be combined?',
        intro: 'Yes, but the physician sets the order. Whether someone may use the pool after eye surgery is not a decision for the hotel.',
        bullets: [
          'Say separately who provides each service.',
          'Show the cost of treatment and accommodation separately.',
          'Do not present the rest period as part of the treatment.',
          'Put check-up days before sightseeing.',
        ],
      },
    ],
    faq: [
      ['Which type is hair transplantation?', 'Medical tourism. It is carried out in a health facility under a physician’s responsibility.'],
      ['Are wellness and thermal tourism the same?', 'They are close but not the same. Wellness covers programmes for rest and healthy living; thermal tourism is based on facilities with thermal water.'],
      ['Does the regulation list these types?', 'No. It defines health services and facilitation for people who come for health reasons. The three-way split is common usage in the sector.'],
    ],
    sources: [REG_EN],
    related: { title: 'What comes next', text: `See [what health tourism is](${WHAT}) for the definition. Once you have chosen a type, the next decision is the [target country](${TARGET}).` },
    cta: { title: 'Let us choose the right type together', text: 'Tell us about your staff, number of rooms and the languages you speak.', button: 'Request a Consultation' },
  },
};

const MEDICAL_GUIDE = {
  path: MEDICAL,
  tr: {
    ...TR,
    serviceName: 'Medikal turizm rehberi',
    title: 'Medikal Turizm Nedir? Süreç ve Hazırlık Rehberi',
    description: 'Medikal turizm nedir, sağlık turizminden farkı ne? İlk mesajdan dönüş sonrası takibe kadar süreç, kliniğin hazırlığı ve hastaya verilecek belgeler.',
    h1: 'Medikal turizm nedir, süreç nasıl işler?',
    lede: 'Medikal turizmde satılan şey yolculuk değil, bir tedavi planıdır. Yolculuk o plana göre kurulur.',
    answer: {
      title: 'Kısa cevap',
      text: 'Medikal turizm, bir kişinin muayene, tedavi veya ameliyat için başka bir ülkeye gitmesidir. Sağlık turizminin tedaviye dayanan bölümüdür. Süreç; ön değerlendirme, yazılı plan, geliş, tedavi, kontrol ve dönüş sonrası takipten oluşur. Tedaviye uygunluğa yalnız hekim karar verir.',
    },
    sections: [
      {
        id: 'fark',
        title: 'Medikal turizmi diğerlerinden ne ayırır?',
        table: {
          head: ['Soru', 'Medikal turizm', 'Yalnız tatil veya kaplıca'],
          rows: [
            ['Tarihi ne belirler?', 'Hekimin ve odanın uygunluğu', 'Otelin ve kişinin takvimi'],
            ['Gelmeden önce ne olur?', 'Belge incelenir, plan yazılır', 'Rezervasyon yapılır'],
            ['Plan değişebilir mi?', 'Evet, muayene sonucuna göre', 'Genellikle hayır'],
            ['Dönüşten sonra?', 'Kontrol ve takip sürer', 'İş bitmiştir'],
          ],
        },
      },
      {
        id: 'surec',
        title: 'Süreç hangi adımlardan oluşur?',
        steps: [
          ['İlk iletişim', 'Kişinin dili, ülkesi ve beklentisi alınır. Tıbbi belge bu aşamada istenmez.'],
          ['Ön değerlendirme', 'Belgeler güvenli yoldan alınır, hekim inceler. Uygun değilse açıkça söylenir.'],
          ['Yazılı plan', 'İşlem, kalış süresi, kontrol sayısı, bedel ve değişebilecek durumlar tek belgede yer alır.'],
          ['Geliş ve muayene', 'Hekim planı yüz yüze doğrular. Değişiklik varsa hasta yeniden onaylar.'],
          ['Tedavi', 'Onam, hastanın anladığı dilde alınır.'],
          ['Kontrol ve dönüş', 'Uçuş iznini hekim verir. Rapor ve ilaç bilgisi teslim edilir.'],
          ['Uzaktan takip', 'Kimin, ne zaman ve hangi yoldan arayacağı baştan bellidir.'],
        ],
        outro: `Bu adımları yürütecek ekibi [uluslararası hasta departmanı](${UNIT}) rehberiyle kurabilirsiniz.`,
      },
      {
        id: 'teslim',
        title: 'Hastaya hangi belgeler verilmeli?',
        bullets: [
          'Tedavi planı ve bedelin kalemleri',
          'Anladığı dilde onam formu',
          'Yapılan işlemin özeti ve kullanılan malzemenin bilgisi',
          'İlaçların adı, dozu ve süresi',
          'Kendi ülkesindeki hekime gösterebileceği rapor',
          'Acil durumda aranacak numara ve kontrol takvimi',
        ],
        outro: 'Bu belgeler hastanın elinde yoksa, eve döndüğünde başka bir hekim ona yardım etmekte zorlanır.',
      },
      {
        id: 'tanitim',
        title: 'Tanıtım nereden başlamalı?',
        items: [
          ['Tek tedavi', 'Hekiminizin sık yaptığı ve kalış süresi belli olan işlemi seçin.'],
          ['Tek ülke', 'Ekibinizin cevap verebildiği dilin konuşulduğu yer.'],
          ['Açık sınır', 'Kimlere uygun olmayabileceğini de yazın.'],
          ['Doğru mecra', 'Yetki belgesi, ayrı site ve Türkçe dışındaki dil şartlarını reklamdan önce sağlayın.'],
        ],
        outro: `Kuralların maddeleri [reklam mevzuatı](${RULES}) yazısında. Tanıtımı birlikte yürütmek isterseniz [dijital pazarlama](${DIGITAL}) sayfasına bakın.`,
      },
    ],
    faq: [
      ['Medikal turizm ile sağlık turizmi arasındaki fark nedir?', 'Sağlık turizmi daha geniştir; termal ve bakım amaçlı seyahatleri de içerir. Medikal turizm yalnız tedaviye dayanan bölümdür.'],
      ['Hasta hangi durumda geri çevrilmeli?', 'Hekim uygun görmüyorsa, belgeler eksikse veya takip mümkün değilse. Bunu hasta bilet almadan önce söylemek gerekir.'],
      ['Ön değerlendirme kesin plan sayılır mı?', 'Hayır. Kesin plan yüz yüze muayeneden sonra belli olur. Bu cümleyi teklife de yazın.'],
      ['Aracı kuruluş tedaviye karar verebilir mi?', 'Hayır. Belgeleri iletir ve yolculuğu düzenler; tıbbi karar hekimindir.'],
    ],
    sources: [REG_TR],
    related: { title: 'Bundan sonra', text: `Diş tedavisi için özel hazırlığı [dental turizm](${DENTAL}) sayfasında, aracı kuruluşla iş bölümünü [aracı kurumlar](${PARTNERS}) rehberinde anlattık.` },
    cta: { title: 'Hasta sürecinizi birlikte çizelim', text: 'Sunduğunuz tedaviyi ve bugün hangi adımda takıldığınızı yazın. Hasta bilgisi göndermeyin.', button: 'Ön Görüşme Al' },
  },
  en: {
    ...EN,
    serviceName: 'Medical tourism guide',
    title: 'What Is Medical Tourism? Process and Preparation',
    description: 'What medical tourism is and how it differs from health tourism: the process from first message to follow-up, and what clinics should prepare.',
    h1: 'What is medical tourism and how does it work?',
    lede: 'Medical tourism is about a treatment plan, not a trip. The trip is built around the plan.',
    answer: {
      title: 'Short answer',
      text: 'Medical tourism means travelling to another country for an examination, treatment or surgery. It is the part of health tourism based on treatment. The process consists of a preliminary assessment, a written plan, arrival, treatment, check-ups and follow-up after the return. Only a physician decides whether someone is suitable.',
    },
    sections: [
      {
        id: 'fark',
        title: 'What sets medical tourism apart?',
        table: {
          head: ['Question', 'Medical tourism', 'A holiday or spa only'],
          rows: [
            ['What sets the date?', 'The physician’s and room’s availability', 'The hotel’s and the guest’s calendar'],
            ['What happens beforehand?', 'Documents are reviewed and a plan is written', 'A booking is made'],
            ['Can the plan change?', 'Yes, after the examination', 'Usually not'],
            ['After the return?', 'Check-ups and follow-up continue', 'It is over'],
          ],
        },
      },
      {
        id: 'surec',
        title: 'What are the steps?',
        steps: [
          ['First contact', 'Note the person’s language, country and expectations. Do not ask for medical documents yet.'],
          ['Preliminary assessment', 'Documents arrive by a secure route and a physician reviews them. If the person is not suitable, say so clearly.'],
          ['Written plan', 'Procedure, length of stay, number of check-ups, cost and what may change, in one document.'],
          ['Arrival and examination', 'The physician confirms the plan in person. If it changes, the patient agrees again.'],
          ['Treatment', 'Consent is given in a language the patient understands.'],
          ['Check-up and return', 'The physician decides when the patient may fly. Reports and medication details are handed over.'],
          ['Remote follow-up', 'It is clear from the start who will call, when and how.'],
        ],
        outro: `Our guide to the [international patient department](${UNIT}) shows how to build the team for this.`,
      },
      {
        id: 'teslim',
        title: 'Which documents should patients receive?',
        bullets: [
          'The treatment plan with itemised costs',
          'A consent form in a language they understand',
          'A summary of the procedure and the materials used',
          'Names, doses and duration of medication',
          'A report they can show a doctor at home',
          'A number for emergencies and a check-up calendar',
        ],
        outro: 'Without these, another doctor will find it hard to help the patient at home.',
      },
      {
        id: 'tanitim',
        title: 'Where should promotion begin?',
        items: [
          ['One treatment', 'Choose one your physician performs often and with a known length of stay.'],
          ['One country', 'Where people speak a language your team can answer in.'],
          ['Clear limits', 'Also say who it may not suit.'],
          ['The right channel', 'Meet the rules on authorisation, a separate site and languages other than Turkish before you advertise.'],
        ],
        outro: `See the [advertising rules](${RULES}) for the articles. For help with promotion, see our [digital marketing](${DIGITAL}) service.`,
      },
    ],
    faq: [
      ['What is the difference between medical and health tourism?', 'Health tourism is broader and includes travel for spas and care. Medical tourism is only the part based on treatment.'],
      ['When should a patient be turned down?', 'When the physician does not consider them suitable, documents are missing or follow-up is not possible. Say so before they buy a ticket.'],
      ['Is the preliminary assessment a final plan?', 'No. The final plan follows an examination in person. Put this sentence in the quote too.'],
      ['Can a facilitator decide on treatment?', 'No. It passes on documents and arranges travel. The medical decision belongs to the physician.'],
    ],
    sources: [REG_EN],
    related: { title: 'What comes next', text: `Our [dental tourism](${DENTAL}) page covers preparation for dental care, and our guide to [facilitators](${PARTNERS}) explains how the work is divided.` },
    cta: { title: 'Let us map your patient process', text: 'Tell us which treatment you offer and which step is difficult today. Please do not send patient data.', button: 'Request a Consultation' },
  },
};

const DENTAL_GUIDE = {
  path: DENTAL,
  tr: {
    ...TR,
    serviceName: 'Dental turizm rehberi',
    title: 'Dental Turizm Nedir? Klinikler İçin Hazırlık',
    description: 'Dental turizm nedir, diş kliniği yabancı hastaya nasıl hazırlanır? Tek ve çok ziyaretli işler, tedavi planı, laboratuvar takvimi ve sorumluluklar.',
    h1: 'Dental turizm nedir, diş kliniği nasıl hazırlanır?',
    lede: 'Diş tedavisinde zor olan hastayı getirmek değil, tedaviyi hastanın kalabileceği günlere sığdırmaktır.',
    answer: {
      title: 'Kısa cevap',
      text: 'Dental turizm, bir kişinin diş tedavisi için başka bir ülkeye gitmesidir. Medikal turizmin diş alanındaki koludur. Klinik; muayene, laboratuvar ve kontrol günlerini hastanın kalışına göre planlamalı, ikinci ziyaret gerekiyorsa bunu baştan söylemelidir. Türkiye’de yabancı hasta kabulü için sağlık turizmi yetki belgesi gerekir.',
    },
    sections: [
      {
        id: 'hizmetler',
        title: 'Sağlık turizminde diş hekimliği hizmetleri',
        intro: 'Diş kliniğine yurt dışından gelen hasta çoğunlukla bu dört işten birini sorar. Hangisine uygun olduğunu diş hekimi muayenede söyler.',
        bullets: [
          'İmplant: eksik dişin yerine kök ve üst yapı yapılması.',
          'Kaplama ve kron: dişin görünümünü veya hasarını düzeltmek için üstünün kaplanması.',
          'Kanal ve dolgu: çürüğün ve kök sorununun tedavisi.',
          'Diş eti tedavisi: başka işlemlerden önce de gerekebilir.',
        ],
        outro: 'Sitenizde her işi ayrı sayfada anlatın. Tek sayfada bütün tedavileri sıralamak hastanın sorusunu yanıtlamaz.',
      },
      {
        id: 'ziyaret',
        title: 'Hangi iş kaç ziyaret gerektirebilir?',
        intro: 'Sayıyı hekim belirler. Aşağıdaki tablo süre vermez; neyi önceden konuşmanız gerektiğini gösterir.',
        table: {
          head: ['İş', 'Planı ne etkiler?', 'Hastaya önceden söylenecek'],
          rows: [
            ['Kaplama ve kron', 'Laboratuvar süresi ve prova', 'Prova için hangi gün klinikte olacağı'],
            ['İmplant', 'Kemik durumu ve iyileşme', 'İkinci ziyaret gerekip gerekmediği'],
            ['Kanal tedavisi', 'Dişin durumu', 'Üstüne kron gerekip gerekmediği'],
            ['Diş eti tedavisi', 'Bakım ve kontrol', 'Evde kimin takip edeceği'],
          ],
        },
      },
      {
        id: 'hazirlik',
        title: 'Diş kliniği neyi hazırlamalı?',
        steps: [
          ['Hekim sayfası', 'Tedaviyi yapacak hekimin adı, eğitimi ve çalıştığı alan.'],
          ['Laboratuvar takvimi', 'Yabancı hastanın işi normal sıranın neresine girecek, kim takip edecek?'],
          ['Boş gün', 'Plan uzarsa kullanılacak yedek bir gün bırakın.'],
          ['Malzeme belgesi', 'Kullanılan sistemin adı ve belgesi dosyada bulunsun, hastaya da verilsin.'],
          ['Yazılı garanti koşulu', 'Süre, kapsam, geçersiz olduğu durumlar ve yol masrafı.'],
          ['Dönüş sonrası kişi', 'Hastanın dilinde yazışacak kişinin adı.'],
        ],
        outro: `Teklifte bulunması gereken kalemleri [diş fiyatları](${DENTAL_PRICES}) sayfasında tablo halinde verdik.`,
      },
      {
        id: 'soru',
        title: 'Hasta size hangi sorularla gelir?',
        intro: 'İngiltere’deki diş hekimliği kurumu GDC, yurt dışına gidecek hastaya sorması için bir liste yayınlıyor. Öne çıkanlar:',
        bullets: [
          'Tedaviyi kim yapacak, hangi yeterliliği var?',
          'Bu işlemi kaç kez yaptınız?',
          'Bir meslek kurumuna kayıtlı mısınız?',
          'Sonuçtan memnun kalmazsam ne olacak?',
          'Ek uçuş, otel ve düzeltme masrafını kim öder?',
          'Tedaviden sonra kime danışacağım?',
        ],
        outro: 'Cevapları sitenizde hazır tutun. Hasta sormadan görürse güven daha erken oluşur.',
      },
      {
        id: 'hata',
        title: 'Dental turizmde en sık yapılan hatalar',
        items: [
          ['Tek haftaya sıkıştırmak', 'Hastanın bileti yedi gün diye plan yedi güne indirilmez. Süreyi hekim söyler.'],
          ['Fotoğrafla kesin söz vermek', 'Fotoğraf ve röntgen ön fikirdir. Muayenede değişebileceğini yazın.'],
          ['Gereğinden fazla iş önermek', 'Hasta ülkesine dönünce ikinci görüş alabilir. Neden gerekli olduğunu açıklayın.'],
          ['Kontrolü unutmak', 'Dönüş uçağı kontrolden önceyse sorun evde ortaya çıkar.'],
        ],
      },
    ],
    faq: [
      ['Dental sağlık turizmi ile diş sağlık turizmi aynı şey mi?', 'Evet, dental turizm de dahil hepsi aynı işi anlatır. “Dental turizm” daha çok sektörde kullanılır.'],
      ['Diş polikliniği yabancı hasta kabul edebilir mi?', 'Yetki belgesi varsa edebilir. Diş poliklinikleri Bakanlığın “diğer sağlık tesisleri” listesinde yer alır.'],
      ['Kendi ülkesindeki diş hekimi takibi kabul eder mi?', 'Etmeyebilir. Hastaya gelmeden önce kendi diş hekimiyle konuşmasını önerin ve ayrıntılı rapor verin.'],
    ],
    sources: [GDC_TR, REG_TR, FAC_TR],
    related: { title: 'Bundan sonra', text: `Yetkili klinikleri bulmak için [sağlık turizmi yapan diş klinikleri](/saglik-turizmi/dis-klinikleri) sayfasına bakın. Hastanın gözünden bütün yolu [diş hastasının yolculuğu](${DENTAL_JOURNEY}) sayfasında anlattık. Kliniğinizi tanıtmak için [diş kliniği reklam ajansı](${DENTAL_AGENCY}) ve [diş kliniği SEO rehberine](${DENTAL_SEO}) bakın.` },
    cta: { title: 'Hazırlık listenizi birlikte kontrol edelim', text: 'En çok yaptığınız diş tedavisini ve hedef ülkenizi yazın. Röntgen veya hasta bilgisi göndermeyin.', button: 'Ön Görüşme Al' },
  },
  en: {
    ...EN,
    serviceName: 'Dental tourism guide',
    title: 'What Is Dental Tourism? Preparing Your Clinic',
    description: 'What dental tourism is and how a clinic prepares for patients from abroad: single and repeat visits, treatment plans, laboratory time and guarantees.',
    h1: 'What is dental tourism and how should a clinic prepare?',
    lede: 'The hard part of dental tourism is not bringing the patient. It is fitting the treatment into the days they can stay.',
    answer: {
      title: 'Short answer',
      text: 'Dental tourism means travelling to another country for dental treatment. It is the dental branch of medical tourism. A clinic should plan examination, laboratory and check-up days around the patient’s stay and say from the start if a second visit is needed. In Turkey, accepting patients from abroad requires a health tourism authorisation.',
    },
    sections: [
      {
        id: 'hizmetler',
        title: 'Dental services in health tourism',
        intro: 'Patients from abroad mostly ask about one of these four. The dentist decides which one suits them after an examination.',
        bullets: [
          'Implants: a root and crown in place of a missing tooth.',
          'Veneers and crowns: covering a tooth to improve its look or repair damage.',
          'Root canals and fillings: treating decay and root problems.',
          'Gum treatment: sometimes needed before other work.',
        ],
        outro: 'Give each service its own page. A single page listing every treatment does not answer the patient’s question.',
      },
      {
        id: 'ziyaret',
        title: 'Which work may need more than one visit?',
        intro: 'The dentist decides. This table does not give times; it shows what to discuss in advance.',
        table: {
          head: ['Work', 'What affects the plan?', 'What to tell the patient first'],
          rows: [
            ['Veneers and crowns', 'Laboratory time and fitting', 'Which day they must be at the clinic'],
            ['Implants', 'Bone condition and healing', 'Whether a second visit is needed'],
            ['Root canal treatment', 'Condition of the tooth', 'Whether a crown is needed afterwards'],
            ['Gum treatment', 'Care and check-ups', 'Who will follow up at home'],
          ],
        },
      },
      {
        id: 'hazirlik',
        title: 'What should a dental clinic prepare?',
        steps: [
          ['Dentist page', 'Name, training and field of the dentist who will do the work.'],
          ['Laboratory calendar', 'Where does this patient’s work fit in the queue, and who tracks it?'],
          ['A spare day', 'Leave one in case the plan takes longer.'],
          ['Material documents', 'Keep the name and document of the system on file and give a copy to the patient.'],
          ['Written guarantee terms', 'Length, scope, exclusions and travel costs.'],
          ['A contact after the return', 'The name of someone who writes in the patient’s language.'],
        ],
        outro: `Our [dental prices](${DENTAL_PRICES}) page has a table of the items a quote should list.`,
      },
      {
        id: 'soru',
        title: 'Which questions will patients bring?',
        intro: 'The UK dental regulator, the GDC, publishes questions for patients going abroad. The main ones include:',
        bullets: [
          'Who will treat me, and what are their qualifications?',
          'How many times have you done this procedure?',
          'Are you registered with a professional body?',
          'What happens if I am unhappy with the result?',
          'Who pays for extra flights, hotel and remedial work?',
          'Who can I contact after the treatment?',
        ],
        outro: 'Keep the answers on your website. Trust builds sooner if patients see them before they ask.',
      },
      {
        id: 'hata',
        title: 'Common mistakes in dental tourism',
        items: [
          ['Squeezing it into one week', 'A seven-day ticket does not make a seven-day plan. The dentist sets the time.'],
          ['A firm promise from photos', 'Photos and X-rays give a first idea. Say that the examination may change it.'],
          ['Suggesting more work than needed', 'Patients may get a second opinion at home. Explain why it is necessary.'],
          ['Forgetting the check-up', 'If the flight leaves before the check-up, problems appear at home.'],
        ],
      },
    ],
    faq: [
      ['Is dental tourism the same as dental health tourism?', 'Yes. They are two names for the same thing.'],
      ['Can a dental clinic accept patients from abroad?', 'Yes, with an authorisation. Dental clinics are on the Ministry’s list of “other health facilities”.'],
      ['Will the patient’s own dentist agree to follow up?', 'Not always. Suggest that patients talk to their dentist before they travel, and give them a detailed report.'],
    ],
    sources: [GDC_EN, REG_EN, FAC_EN],
    related: { title: 'What comes next', text: `To check a clinic, see [finding authorised dental clinics](/saglik-turizmi/dis-klinikleri). See the whole route from the patient’s side in [the dental patient’s journey](${DENTAL_JOURNEY}). To promote your clinic, see our [dental advertising agency](${DENTAL_AGENCY}) page and [dental SEO guide](${DENTAL_SEO}).` },
    cta: { title: 'Let us check your preparation list together', text: 'Tell us your most common dental treatment and target country. Please do not send X-rays or patient data.', button: 'Request a Consultation' },
  },
};

const DENTAL_JOURNEY_GUIDE = {
  path: DENTAL_JOURNEY,
  tr: {
    ...TR,
    serviceName: 'Diş hastasının yolculuğu rehberi',
    title: 'Diş Sağlık Turizmi: Hastanın Yolculuğu Adım Adım',
    description: 'Diş sağlık turizminde hasta yolculuğu: karar, ön görüşme, geliş, tedavi günleri, dönüş ve evdeki takip. Her adımda kliniğin vereceği bilgi.',
    h1: 'Diş sağlık turizminde hasta yolculuğu nasıl işler?',
    lede: 'Bu sayfa yolculuğu hastanın gözünden anlatır. Klinik için de bir kontrol listesidir: her adımda hastanın elinde ne olmalı?',
    answer: {
      title: 'Kısa cevap',
      text: 'Diş hastasının yolculuğu altı adımdır: araştırma, ön görüşme, yazılı plan, geliş ve muayene, tedavi ve kontrol, evde takip. En çok sorun, planın muayenede değişmesi ve dönüşten sonra ulaşılacak kişinin belli olmaması yüzünden çıkar. İkisi de yola çıkmadan önce yazılı konuşulmalıdır.',
    },
    sections: [
      {
        id: 'adimlar',
        title: 'Altı adımda hasta ne bilmek ister?',
        table: {
          head: ['Adım', 'Hastanın sorusu', 'Kliniğin vereceği bilgi'],
          rows: [
            ['Araştırma', 'Bu klinik gerçek ve yetkili mi?', 'Ticari unvan, yetki belgesi, hekim adı'],
            ['Ön görüşme', 'Benim durumum için uygun mu?', 'Hekimin ön görüşü ve eksik bilgi listesi'],
            ['Yazılı plan', 'Ne yapılacak, ne kadar?', 'Kalemli teklif, ziyaret sayısı, geçerlilik tarihi'],
            ['Geliş', 'Beni kim karşılayacak?', 'İsim, numara, adres ve ilk randevu saati'],
            ['Tedavi', 'Plan değişti mi?', 'Yeni plan, yeni bedel ve yeniden onay'],
            ['Evde takip', 'Sorun olursa kime yazacağım?', 'Kişi, dil, saat ve kontrol tarihleri'],
          ],
        },
      },
      {
        id: 'yola-cikmadan',
        title: 'Yola çıkmadan önce neler tamamlanmalı?',
        bullets: [
          'Kendi diş hekimiyle görüşme ve varsa eski kayıtlar',
          'Kullanılan ilaçların ve hastalıkların hekime bildirilmesi',
          'Yazılı plan ve bedelin onaylanması',
          'Kontrol günü belli olduktan sonra alınan, değiştirilebilir bilet',
          'Kliniğe yakın konaklama',
          'Seyahat sigortasının planlı tedaviyi kapsayıp kapsamadığının sorulması',
        ],
        outro: 'Klinik bu listeyi ilk teklifle birlikte göndermelidir. Sonradan sorulan her madde randevuyu geciktirir.',
      },
      {
        id: 'tedavi-gunleri',
        title: 'Tedavi günleri nasıl planlanır?',
        steps: [
          ['Varış günü', 'Dinlenme. Uzun yolculuktan sonra işlem planlanmaz.'],
          ['Muayene', 'Hekim ağzı görür, görüntü alır ve planı doğrular ya da değiştirir.'],
          ['Karar için süre', 'Plan değiştiyse hastaya düşünme zamanı verilir. Koltukta karar alınmaz.'],
          ['İşlem ve prova', 'Laboratuvar günlerinde hastanın ne yapacağı bellidir.'],
          ['Son kontrol', 'Kapanış, ağrı ve temizlik kontrol edilir; sorular yazılı cevaplanır.'],
          ['Teslim', 'Rapor, malzeme bilgisi ve garanti koşulu hastaya verilir.'],
        ],
      },
      {
        id: 'donus',
        title: 'Dönüşten sonra ne olmalı?',
        items: [
          ['İlk günler', 'Klinik kendisi arar. Hastanın yazmasını beklemez.'],
          ['Ağrı veya şişlik', 'Hasta kime, hangi saatte yazacağını bilir. Acil durumda kendi ülkesindeki sağlık hizmetine başvurması gerektiği baştan söylenir.'],
          ['İkinci ziyaret', 'Gerekiyorsa tarihi ve neyin ücrete dahil olduğu ilk planda yazılıdır.'],
          ['Şikâyet', 'Nereye, nasıl yazılacağı ve ne kadar sürede dönüleceği bellidir.'],
        ],
        outro: 'Bu dört satır, reklam metninden daha çok güven verir. Sitede görünür bir yere koyun.',
      },
    ],
    faq: [
      ['Plan muayenede değişirse hasta vazgeçebilir mi?', 'Evet. Hasta yeni planı kabul etmek zorunda değildir. O durumda hangi tutarın ödeneceği teklifte önceden yazmalıdır.'],
      ['Refakatçi gerekli mi?', 'Tedaviye ve kişiye göre değişir. Hekime sorun. Yalnız gelen hasta için gece aranacak kişi mutlaka belli olmalıdır.'],
      ['Tedavi sırasında şehir gezilebilir mi?', 'Hekim izin veriyorsa ve kontrol gününe engel olmuyorsa. İşlemden hemen sonraki günleri boş bırakın.'],
    ],
    sources: [GDC_TR, REG_TR],
    related: { title: 'Bundan sonra', text: `Kliniğin hazırlığını [dental turizm](${DENTAL}) sayfasında, teklif kalemlerini [diş fiyatları](${DENTAL_PRICES}) sayfasında bulabilirsiniz. Bu sayfa tedavi önerisi değildir.` },
    cta: { title: 'Kliniğinizin hasta yolunu birlikte yazalım', text: 'Diş kliniğiyseniz hastaların en çok hangi adımda vazgeçtiğini yazın. Hasta başvurusu almıyoruz.', button: 'Ön Görüşme Al' },
  },
  en: {
    ...EN,
    serviceName: 'The dental patient’s journey',
    title: 'Dental Tourism: The Patient’s Journey Step by Step',
    description: 'The dental patient’s journey: decision, first call, arrival, treatment days, return and follow-up at home, with what the clinic provides at each step.',
    h1: 'How does a dental patient’s journey work?',
    lede: 'This page follows the journey from the patient’s side. It is also a checklist for clinics: what should the patient have at each step?',
    answer: {
      title: 'Short answer',
      text: 'The journey has six steps: research, first call, written plan, arrival and examination, treatment and check-up, and follow-up at home. Most problems arise because the plan changes at the examination or because it is not clear whom to contact afterwards. Both should be agreed in writing before the patient travels.',
    },
    sections: [
      {
        id: 'adimlar',
        title: 'What do patients want to know at each step?',
        table: {
          head: ['Step', 'The patient’s question', 'What the clinic provides'],
          rows: [
            ['Research', 'Is this clinic real and authorised?', 'Legal name, authorisation, dentist’s name'],
            ['First call', 'Is it suitable for me?', 'The dentist’s first view and a list of missing details'],
            ['Written plan', 'What will be done, at what cost?', 'Itemised quote, number of visits, expiry date'],
            ['Arrival', 'Who will meet me?', 'Name, number, address and first appointment time'],
            ['Treatment', 'Has the plan changed?', 'New plan, new cost and new consent'],
            ['Follow-up at home', 'Whom do I write to if there is a problem?', 'Person, language, hours and check-up dates'],
          ],
        },
      },
      {
        id: 'yola-cikmadan',
        title: 'What should be ready before travelling?',
        bullets: [
          'A talk with the patient’s own dentist, and earlier records if there are any',
          'Medication and illnesses reported to the dentist',
          'The written plan and cost approved',
          'A ticket that can be changed, bought after the check-up day is known',
          'Accommodation near the clinic',
          'A check on whether travel insurance covers planned treatment',
        ],
        outro: 'The clinic should send this list with the first quote. Anything asked later delays the appointment.',
      },
      {
        id: 'tedavi-gunleri',
        title: 'How are the treatment days planned?',
        steps: [
          ['Arrival day', 'Rest. No procedure is planned after a long journey.'],
          ['Examination', 'The dentist examines the mouth, takes images and confirms or changes the plan.'],
          ['Time to decide', 'If the plan changes, the patient gets time to think. Decisions are not made in the chair.'],
          ['Procedure and fitting', 'It is clear what the patient does on laboratory days.'],
          ['Final check', 'Bite, pain and cleaning are checked, and questions are answered in writing.'],
          ['Handover', 'The patient receives the report, material details and guarantee terms.'],
        ],
      },
      {
        id: 'donus',
        title: 'What should happen after the return?',
        items: [
          ['First days', 'The clinic calls. It does not wait for the patient to write.'],
          ['Pain or swelling', 'The patient knows whom to write to and when. They are told in advance to use local health services in an emergency.'],
          ['Second visit', 'If one is needed, the first plan gives the date and what the price includes.'],
          ['Complaints', 'It is clear where to write and how soon the clinic will reply.'],
        ],
        outro: 'These four lines build more trust than ad copy. Put them somewhere visible on the website.',
      },
    ],
    faq: [
      ['Can a patient withdraw if the plan changes?', 'Yes. They do not have to accept a new plan. The quote should already say what is payable in that case.'],
      ['Is a companion needed?', 'It depends on the treatment and the person. Ask the dentist. A patient who travels alone must know whom to call at night.'],
      ['Can patients go sightseeing during treatment?', 'If the dentist agrees and it does not affect the check-up. Keep the days right after the procedure free.'],
    ],
    sources: [GDC_EN, REG_EN],
    related: { title: 'What comes next', text: `Clinics can read how to prepare on our [dental tourism](${DENTAL}) page and see quote items under [dental prices](${DENTAL_PRICES}). This page is not treatment advice.` },
    cta: { title: 'Let us write your clinic’s patient route', text: 'If you run a dental clinic, tell us at which step patients most often give up. We do not take patient applications.', button: 'Request a Consultation' },
  },
};

const THERMAL_GUIDE = {
  path: THERMAL,
  tr: {
    ...TR,
    serviceName: 'Termal turizm rehberi',
    title: 'Termal Turizm Nedir? Sağlık Turizminden Farkı',
    description: 'Termal turizm nedir, sağlık turizmiyle nerede kesişir? Otelin ve sağlık tesisinin görevi, tanıtımda söylenebilecekler ve misafire sorulacaklar.',
    h1: 'Termal turizm nedir, sağlık turizminden farkı ne?',
    lede: 'Kaplıcada dinlenmek ile tedavi olmak aynı şey değildir. Farkı açık yazan tesis hem misafiri hem kendisini korur.',
    answer: {
      title: 'Kısa cevap',
      text: 'Termal turizm, doğal sıcak su kaynağı olan tesislerde dinlenmek ve vakit geçirmek için yapılan seyahattir. Hekimin planladığı bir sağlık hizmeti varsa konu sağlık turizmine girer ve bu hizmeti yetkili sağlık tesisi verir. Otel, dinlenme hizmetini bir hastalığı iyileştiriyormuş gibi tanıtmamalıdır.',
    },
    sections: [
      {
        id: 'sinir',
        title: 'Sınır nerede başlar?',
        table: {
          head: ['Durum', 'Ne sayılır?', 'Kim sunar?'],
          rows: [
            ['Misafir havuza girer ve dinlenir', 'Termal konaklama', 'Otel'],
            ['Masaj ve bakım alır', 'Konaklama hizmeti', 'Otel'],
            ['Hekim muayene eder ve program yazar', 'Sağlık hizmeti', 'Sağlık tesisi'],
            ['Yurt dışından bu program için gelir', 'Sağlık turizmi', 'Yetki belgeli sağlık tesisi'],
          ],
        },
        outro: 'Tesisinizde ikisi birlikteyse her hizmetin sorumlusunu ve faturasını ayırın.',
      },
      {
        id: 'tanitim',
        title: 'Tanıtımda ne söylenir, ne söylenmez?',
        table: {
          head: ['Söylemeyin', 'Yerine yazın'],
          rows: [
            ['“Romatizmayı bitirir”', '“Termal havuzumuzun sıcaklığı … derecedir”'],
            ['“İlaçsız tedavi”', '“Sağlık sorununuz varsa önce hekiminize danışın”'],
            ['“Herkes için uygundur”', '“Kimlerin girmemesi gerektiğini girişte belirtiyoruz”'],
            ['“Doktorlar öneriyor”', 'Hekimin adı ve gerçek görevi; yoksa hiçbiri'],
          ],
        },
        outro: 'Sıcaklık ve su bilgisi için güncel analiz raporunuzu kullanın, tarihini de yazın.',
      },
      {
        id: 'misafir',
        title: 'Misafire önceden ne sorulmalı?',
        intro: 'Amaç teşhis koymak değil, riski hekime yönlendirmektir.',
        bullets: [
          'Yakın zamanda ameliyat oldunuz mu?',
          'Hamile misiniz?',
          'Kalp, tansiyon veya solunumla ilgili bir rahatsızlığınız var mı?',
          'Açık yaranız var mı?',
          'Hekiminiz sıcak suyla ilgili bir sınır koydu mu?',
        ],
        outro: 'Cevaplardan biri “evet” ise personel yorum yapmaz; misafirden hekimine danışmasını ister. Sağlık bilgisini gereksiz yere kaydetmeyin.',
      },
      {
        id: 'is-birligi',
        title: 'Otel ile sağlık tesisi nasıl birlikte çalışır?',
        steps: [
          ['Görevi ayırın', 'Muayene ve tedavi tesiste, konaklama otelde. Sözleşmede ikisi ayrı yazılır.'],
          ['Belgeyi kontrol edin', 'Sağlık tesisinin sağlık turizmi yetki belgesi var mı?'],
          ['Aracılığı netleştirin', 'Otel hastayı yönlendirip organizasyonu üstleniyorsa aracı kuruluş belgesi konusu gündeme gelir. Hukuk danışmanınıza sorun.'],
          ['Ortak plan yapın', 'Havuz saatleri hekimin verdiği programa uymalıdır.'],
          ['Tek iletişim kişisi belirleyin', 'Misafir sorusunu iki yere ayrı ayrı sormasın.'],
        ],
        outro: `Aracı kuruluşların görev ve sorumluluğu [aracı kurumlar](${PARTNERS}) rehberinde.`,
      },
    ],
    faq: [
      ['Termal otelin sağlık turizmi yetki belgesi alması gerekir mi?', 'Yalnız konaklama sunuyorsa sağlık turizmi hizmeti vermiyordur. Bünyesinde sağlık hizmeti veriyor veya hastayı tesise organize ediyorsa durum değişir; İl Sağlık Müdürlüğü’ne ve hukuk danışmanınıza sorun.'],
      ['Ameliyattan sonra termal suya girilebilir mi?', 'Bunu yalnız ameliyatı yapan hekim söyler. Otel veya acenta bu konuda söz vermemelidir.'],
      ['Termal turizm ile wellness aynı şey mi?', 'Tam olarak değil. Termal turizm sıcak su kaynağına dayanır; wellness daha geniş bir dinlenme ve iyi yaşam programıdır.'],
    ],
    sources: [REG_TR],
    related: { title: 'Bundan sonra', text: `Türlerin karşılaştırması [sağlık turizmi çeşitleri](${TYPES}) sayfasında. Yetkili bir aracı kuruluşsanız tanıtım için [aracı kuruluş pazarlama](${FACILITATOR_MARKETING}) sayfasına bakın.` },
    cta: { title: 'Tanıtım metninizi birlikte okuyalım', text: 'Termal tesisinizin sayfasını gönderin; tedavi vaadi gibi anlaşılabilecek cümleleri işaretleyelim.', button: 'Ön Görüşme Al' },
  },
  en: {
    ...EN,
    serviceName: 'Thermal tourism guide',
    title: 'What Is Thermal Tourism? How It Differs',
    description: 'What thermal tourism is and where it meets health tourism in Turkey: the hotel’s role, the health facility’s role, wording for promotion and questions.',
    h1: 'What is thermal tourism and how does it differ from health tourism?',
    lede: 'Resting at a spa and being treated are not the same. A facility that says so clearly protects both its guests and itself.',
    answer: {
      title: 'Short answer',
      text: 'Thermal tourism is travel to rest and spend time at facilities with natural hot water. If a physician plans a health service, it becomes health tourism and an authorised health facility provides it. A hotel should not promote rest as if it cured a disease.',
    },
    sections: [
      {
        id: 'sinir',
        title: 'Where is the line?',
        table: {
          head: ['Situation', 'What is it?', 'Who provides it?'],
          rows: [
            ['A guest uses the pool and rests', 'A thermal stay', 'The hotel'],
            ['A guest has a massage', 'A hotel service', 'The hotel'],
            ['A physician examines and writes a programme', 'A health service', 'A health facility'],
            ['Someone comes from abroad for that programme', 'Health tourism', 'An authorised health facility'],
          ],
        },
        outro: 'If you offer both, separate who is responsible for each service and who issues the invoice.',
      },
      {
        id: 'tanitim',
        title: 'What can you say in promotion?',
        table: {
          head: ['Avoid', 'Write instead'],
          rows: [
            ['“Ends rheumatism”', '“The temperature of our thermal pool is … degrees”'],
            ['“Treatment without medicine”', '“If you have a health problem, ask your doctor first”'],
            ['“Suitable for everyone”', '“We show at the entrance who should not use the pool”'],
            ['“Recommended by doctors”', 'A physician’s name and real role, or nothing'],
          ],
        },
        outro: 'Use your current analysis report for temperature and water details, and give its date.',
      },
      {
        id: 'misafir',
        title: 'What should you ask guests first?',
        intro: 'The aim is not to diagnose but to direct risks to a doctor.',
        bullets: [
          'Have you had surgery recently?',
          'Are you pregnant?',
          'Do you have a heart, blood pressure or breathing condition?',
          'Do you have an open wound?',
          'Has your doctor set any limits on hot water?',
        ],
        outro: 'If any answer is yes, staff do not comment; they ask the guest to consult a doctor. Do not record health information you do not need.',
      },
      {
        id: 'is-birligi',
        title: 'How do a hotel and a health facility work together?',
        steps: [
          ['Separate the roles', 'Examination and treatment at the facility, accommodation at the hotel, written separately in the contract.'],
          ['Check the document', 'Does the facility hold a health tourism authorisation?'],
          ['Clarify facilitation', 'If the hotel refers patients and organises the visit, it may need to be an authorised facilitator. Ask your legal adviser.'],
          ['Make one plan', 'Pool hours should follow the physician’s programme.'],
          ['Name one contact', 'Guests should not have to ask the same question twice.'],
        ],
        outro: `Our guide to [facilitators](${PARTNERS}) covers their duties and liability.`,
      },
    ],
    faq: [
      ['Does a thermal hotel need a health tourism authorisation?', 'Not if it only offers accommodation. If it provides health services or organises patients’ visits to a facility, the situation changes. Ask the provincial health directorate and your legal adviser.'],
      ['Can I use thermal water after surgery?', 'Only the physician who operated can say. A hotel or agency should not make promises about this.'],
      ['Is thermal tourism the same as wellness?', 'Not quite. Thermal tourism is based on hot springs. Wellness is a broader programme of rest and healthy living.'],
    ],
    sources: [REG_EN],
    related: { title: 'What comes next', text: `Compare the [types of health tourism](${TYPES}). If you are an authorised facilitator, see our [facilitator marketing](${FACILITATOR_MARKETING}) page.` },
    cta: { title: 'Let us read your promotion text together', text: 'Send us your thermal facility’s page, and we will mark sentences that sound like a promise of treatment.', button: 'Request a Consultation' },
  },
};

export const BASICS_GUIDES = [WHAT_GUIDE, TYPES_GUIDE, MEDICAL_GUIDE, DENTAL_GUIDE, DENTAL_JOURNEY_GUIDE, THERMAL_GUIDE];
