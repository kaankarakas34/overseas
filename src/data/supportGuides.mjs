// DENETIM-05 birinci partisi: şablonla yazılmış altı destek sayfasının iki dildeki tek kaynağı; healthTourismGuides.mjs listesi üzerinden yayınlanır.
// Konu ayrımı: danismanlik işin kapsamı, danismanlik-sirketleri danışman seçimi, firmalari sektörde kimin ne yaptığı, istanbul şehir rehberi,
// istanbul/firmalar İstanbul'da firma bulma ve kontrol, dis-fiyatlari diş teklifinin içeriği. Reklam ajansı seçimi /saglik-turizmi-ajansi sayfasınındır.
// Dayanak: 26.04.2025 tarihli ve 32882 sayılı Resmî Gazete (yönetmelik), Bakanlık tesis listeleri (27.12.2026 sayımı), DHMİ Kasım 2026 tablosu,
// HealthTürkiye acente sayfası, NHS ve GDC sayfaları (27.12.2026'da okundu). Türkiye için kaynaklı diş fiyatı bulunamadı; rakam yazılmaz.

const REGULATION = 'https://www.resmigazete.gov.tr/eskiler/2025/04/20250426-2.htm';
const FACILITIES = 'https://shgmturizmdb.saglik.gov.tr/TR-76664/yetkili-saglik-tesisleri.html';
const AGENCIES = 'https://healthturkiye.gov.tr/tr/agency';
const DHMI = 'https://www.dhmi.gov.tr/Sayfalar/Istatistikler.aspx';
const NHS = 'https://www.nhs.uk/nhs-services/dentists/how-much-nhs-dental-treatment-costs/';
const GDC = 'https://www.gdc-uk.org/standards-guidance/information-for-patients-public/going-abroad-for-dental-treatment';

const CONSULTING = '/saglik-turizmi-danismanlik';
const CONSULTANTS = '/saglik-turizmi/danismanlik-sirketleri';
const COMPANIES = '/saglik-turizmi/firmalari';
const ISTANBUL = '/istanbul-saglik-turizmi';
const ISTANBUL_COMPANIES = '/istanbul-saglik-turizmi/firmalar';
const DENTAL_PRICES = '/saglik-turizmi/dis-fiyatlari';

const AGENCY = '/saglik-turizmi-ajansi';
const DIGITAL = '/saglik-turizmi-dijital-pazarlama';
const CERTIFICATE = '/saglik-turizmi-yetki-belgesi';
const SUPPORT = '/saglik-turizmi-tesvikleri';
const PARTNERS = '/saglik-turizmi/araci-kurumlar';
const HOW_TO = '/saglik-turizmi/nasil-yapilir';
const ISTANBUL_AGENCY = '/istanbul-saglik-turizmi-reklam-ajansi';
const DENTAL_AGENCY = '/dis-klinigi-reklam-ajansi';
const TARGET = '/blog/uluslararasi-seo-hedef-ulke-secimi';
const PRICING = '/blog/saglik-turizmi-reklam-ajansi-fiyatlari';

const TR = { guide: true, hasEnglish: true, lang: 'tr', serviceCategory: 'Rehber', updated: '2026-12-27', faqTitle: 'Sık sorulan sorular', sourcesTitle: 'Kaynaklar' };
const EN = { guide: true, hasEnglish: true, lang: 'en', serviceCategory: 'Guide', updated: '2026-12-27', faqTitle: 'Frequently asked questions', sourcesTitle: 'Sources' };

const REG_TR = ['Resmî Gazete 32882: Uluslararası Sağlık Turizmi ve Turistin Sağlığı Hakkında Yönetmelik', REGULATION];
const REG_EN = ['Official Gazette 32882: Regulation on International Health Tourism (Turkish)', REGULATION];
const FAC_TR = ['Sağlık Bakanlığı: yetkili sağlık tesisleri listeleri', FACILITIES];
const FAC_EN = ['Ministry of Health: lists of authorised facilities (Turkish)', FACILITIES];
const AG_TR = ['HealthTürkiye: yetkili acenteler', AGENCIES];
const AG_EN = ['HealthTürkiye: authorised agencies (Turkish)', AGENCIES];

const CONSULTING_GUIDE = {
  path: CONSULTING,
  tr: {
    ...TR,
    serviceName: 'Sağlık turizmi danışmanlığı rehberi',
    title: 'Sağlık Turizmi Danışmanlığı Neleri Kapsar?',
    description: 'Sağlık turizmi danışmanlığı hangi işleri kapsar, ne zaman gerekir, sonunda elinizde ne kalır? Klinik ve hastaneler için konu konu rehber.',
    h1: 'Sağlık turizmi danışmanlığı neleri kapsar?',
    lede: 'Danışmanlık size karar aldırır. Kararı uygulamak ayrı bir iştir; ikisini aynı teklifte ayrı ayrı görmelisiniz.',
    answer: {
      title: 'Kısa cevap',
      text: 'Sağlık turizmi danışmanlığı; hangi ülke ve tedaviyle başlanacağını, hangi belgenin gerektiğini, başvuruyu kimin karşılayacağını ve neyin ölçüleceğini netleştirir. Yetki belgesi, teşvik, pazarlama ve hasta süreci ayrı uzmanlıklardır. İhtiyacınız olan konuyu seçerek başlayın; hepsini birden almanız gerekmez.',
    },
    sections: [
      {
        id: 'konular',
        title: 'Danışmanlık hangi konularda alınır?',
        table: {
          head: ['Konu', 'Cevapladığı soru', 'Sonunda elinizde ne olur?'],
          rows: [
            ['Pazar seçimi', 'Hangi ülke ve hangi tedavi?', 'Gerekçeli öncelik listesi'],
            ['Yetki belgesi', 'Neyimiz eksik, nereye başvururuz?', 'Belge listesi ve başvuru dosyası'],
            ['Hasta süreci', 'Başvuruyu kim, ne zaman cevaplar?', 'Yazılı akış ve görev dağılımı'],
            ['Pazarlama', 'Hangi kanal, hangi bütçe?', 'Kanal planı ve ölçüm listesi'],
            ['Teşvik', 'Hangi gider desteklenir?', 'Uygun giderler ve başvuru takvimi'],
          ],
        },
        outro: `Belge tarafını [yetki belgesi](${CERTIFICATE}), destek tarafını [teşvikler](${SUPPORT}) sayfasında ayrıntılı anlattık.`,
      },
      {
        id: 'ne-zaman',
        title: 'Danışmanlık ne zaman işe yarar, ne zaman yaramaz?',
        items: [
          ['Yeni başlıyorsanız', 'Yarar. Para harcamadan önce ülke, tedavi ve belge sırası belli olur.'],
          ['Başvuru var, hasta yoksa', 'Yarar. Ama önce son 30 başvuruya bakılmalı; sorun çoğu zaman cevap düzenindedir.'],
          ['Yeni ülkeye açılacaksanız', 'Yarar. Dil, kural ve hasta soruları değişir.'],
          ['Uygulayacak kimse yoksa', 'Yaramaz. Plan hazırlanır ve rafta kalır. Önce bir sorumlu belirleyin.'],
          ['Yalnız reklam açılacaksa', 'Gerekmeyebilir. Belgeniz, sayfanız ve cevap veren ekibiniz hazırsa doğrudan reklam yönetimine geçilir.'],
        ],
      },
      {
        id: 'surec',
        title: 'İyi bir danışmanlık nasıl ilerler?',
        steps: [
          ['Bugünü ölçer', 'Kapasite, konuşulan diller, gelen başvuru ve mevcut belgeler tek sayfada toplanır.'],
          ['Seçenekleri daraltır', 'On ülke değil, denenecek bir iki ülke önerir ve nedenini yazar.'],
          ['İşi bölüştürür', 'Her maddeye bir sorumlu ve tarih konur.'],
          ['Küçük deneme önerir', 'Büyük bütçeden önce tek tedaviyle sonuç alınır.'],
          ['Devreder', 'Ekibiniz planı danışman olmadan yürütebilecek hale gelir.'],
        ],
      },
      {
        id: 'overseas',
        title: 'Overseas hangi kısmı yapar?',
        intro: 'Pazarlama tarafını yaparız: ülke ve tedavi seçimi, site, arama görünürlüğü, reklam ve başvuru takibi.',
        bullets: [
          'Planı hazırlayıp bırakmayız; isterseniz aylık çalışmayla uygularız.',
          'Hukuki görüş ve tıbbi değerlendirme vermeyiz; bunlar avukatınızın ve hekiminizin işidir.',
          'Hasta yönlendirmeyiz ve hasta başına komisyon almayız.',
        ],
        outro: `Kapsamı [sağlık turizmi dijital pazarlama ve büyüme danışmanlığı](${DIGITAL}) sayfasında görebilirsiniz.`,
      },
    ],
    faq: [
      ['Danışmanlık ile ajans hizmeti aynı şey mi?', 'Değil. Danışman ne yapılacağını söyler, ajans yapar. Bazı ekipler ikisini de sunar; teklifte hangisinin yazdığına bakın.'],
      ['Danışmanlık bittiğinde elimizde ne kalmalı?', 'Karar listesi, sorumlular, takvim ve ölçüm yöntemi. Yalnız sunum kalıyorsa iş yarım bitmiştir.'],
      ['Küçük bir klinik danışmanlık almalı mı?', 'Tek konuyla sınırlı alabilir. Örneğin yalnız ülke seçimi veya yalnız başvuru düzeni. Her şeyi kapsayan bir paket çoğu küçük klinik için fazladır.'],
    ],
    sources: [REG_TR],
    related: { title: 'Bundan sonra', text: `Danışman arıyorsanız [danışmanlık şirketi nasıl seçilir](${CONSULTANTS}) yazısına, işi kendiniz planlayacaksanız [sağlık turizmi nasıl yapılır](${HOW_TO}) rehberine geçin.` },
    cta: { title: 'Hangi konuda takıldığınızı konuşalım', text: 'Tedavinizi, düşündüğünüz ülkeyi ve bugün nerede zorlandığınızı yazın. Danışmanlık gerekip gerekmediğini de açıkça söyleriz.', button: 'Ön Görüşme Al' },
  },
  en: {
    ...EN,
    serviceName: 'Medical tourism consulting guide',
    title: 'What Does Medical Tourism Consulting Cover?',
    description: 'What medical tourism consulting covers in Turkey, when it helps, when it does not and what a clinic or hospital should have at the end.',
    h1: 'What does medical tourism consulting cover?',
    lede: 'Consulting helps you decide. Carrying out the decision is separate work, and a quote should show the two apart.',
    answer: {
      title: 'Short answer',
      text: 'Medical tourism consulting clarifies which country and treatment to start with, which documents are needed, who answers inquiries and what to measure. Authorisation, state support, marketing and the patient process are separate fields. Start with the one you need; you do not have to buy them all.',
    },
    sections: [
      {
        id: 'konular',
        title: 'Which topics can you get help with?',
        table: {
          head: ['Topic', 'The question it answers', 'What you have at the end'],
          rows: [
            ['Market choice', 'Which country and which treatment?', 'A priority list with reasons'],
            ['Authorisation', 'What is missing and where do we apply?', 'A document list and application file'],
            ['Patient process', 'Who replies to inquiries, and when?', 'A written flow with named owners'],
            ['Marketing', 'Which channel and budget?', 'A channel plan and list of measures'],
            ['State support', 'Which expenses qualify?', 'Eligible expenses and an application calendar'],
          ],
        },
        outro: `Read more about the [authorisation certificate](${CERTIFICATE}) and [state support](${SUPPORT}).`,
      },
      {
        id: 'ne-zaman',
        title: 'When does consulting help?',
        items: [
          ['You are just starting', 'It helps. You settle the country, treatment and documents before spending money.'],
          ['You get inquiries but no patients', 'It helps, but look at your last 30 inquiries first. The problem is often how replies are handled.'],
          ['You are entering a new country', 'It helps. Language, rules and patients’ questions change.'],
          ['Nobody can carry out the plan', 'It does not help. Name a person in charge first.'],
          ['You only want to run ads', 'You may not need it if your certificate, page and reply team are ready.'],
        ],
      },
      {
        id: 'surec',
        title: 'How should good consulting proceed?',
        steps: [
          ['It measures today', 'Capacity, languages, inquiries and existing documents fit on one page.'],
          ['It narrows the options', 'It suggests one or two countries to test, not ten, and explains why.'],
          ['It divides the work', 'Every item has an owner and a date.'],
          ['It suggests a small test', 'You get results with one treatment before a large budget.'],
          ['It hands over', 'Your team can run the plan without the consultant.'],
        ],
      },
      {
        id: 'overseas',
        title: 'Which part does Overseas do?',
        intro: 'We do the marketing side: choice of country and treatment, website, search visibility, advertising and inquiry tracking.',
        bullets: [
          'We do not stop at the plan; we can carry it out on a monthly basis.',
          'We do not give legal opinions or medical assessments. Those belong to your lawyer and physician.',
          'We do not refer patients or take a commission per patient.',
        ],
        outro: `See the scope on our [digital marketing and growth consulting](${DIGITAL}) page.`,
      },
    ],
    faq: [
      ['Is consulting the same as an agency service?', 'No. A consultant says what to do and an agency does it. Some teams offer both, so check what the quote says.'],
      ['What should we have at the end?', 'A list of decisions, owners, dates and a way to measure results. If only a presentation is left, the job is half done.'],
      ['Should a small clinic hire a consultant?', 'It can, for a single topic such as choosing a country or organising replies. An all-in package is too much for most small clinics.'],
    ],
    sources: [REG_EN],
    related: { title: 'What comes next', text: `See [how to choose a consulting company](${CONSULTANTS}), or read [how health tourism works in Turkey](${HOW_TO}) if you are planning the work yourself.` },
    cta: { title: 'Tell us where you are stuck', text: 'Write your treatment, the country you have in mind and what is difficult today. We will also tell you if you do not need consulting.', button: 'Request a Consultation' },
  },
};

const CONSULTANTS_GUIDE = {
  path: CONSULTANTS,
  tr: {
    ...TR,
    serviceName: 'Sağlık turizmi danışmanlık şirketi seçme rehberi',
    title: 'Sağlık Turizmi Danışmanlık Şirketi Nasıl Seçilir?',
    description: 'Sağlık turizmi danışmanlık şirketi seçerken uzmanlık alanı nasıl anlaşılır, hangi sorular sorulur, sözleşmede ne yazar, hangi söz uyarıdır?',
    h1: 'Sağlık turizmi danışmanlık şirketi nasıl seçilir?',
    lede: 'Her konuda uzman olduğunu söyleyen şirketten önce hangi işi kendi ekibiyle yaptığını öğrenin.',
    answer: {
      title: 'Kısa cevap',
      text: 'Önce hangi konuda yardıma ihtiyacınız olduğunu seçin: belge, teşvik, pazarlama, hukuk veya hasta süreci. Sonra adaydan o konuda yaptığı işi, işi yapacak kişinin adını ve teslim edeceği belgeleri isteyin. Yetki belgesi, teşvik onayı veya hasta sayısı garanti eden şirketle ilerlemeyin.',
    },
    sections: [
      {
        id: 'uzmanlik',
        title: 'Danışmanın gerçek uzmanlığı nasıl anlaşılır?',
        table: {
          head: ['Şirketin söylediği alan', 'Bunu sorun', 'İyi cevap nasıl olur?'],
          rows: [
            ['Yetki belgesi', 'Hangi belgeyi hangi kuruma veriyoruz?', 'Tesis için Sağlık Bakanlığı, aracı kuruluş için USHAŞ olduğunu söyler'],
            ['Teşvik', 'Hangi giderimiz uygun, son başvuru ne zaman?', 'Mevzuat maddesini ve süreyi gösterir'],
            ['Pazarlama', 'Hesaplar kimin adına açılıyor?', 'Kurumun adına olduğunu baştan yazar'],
            ['Hukuk', 'Görüşü kim imzalıyor?', 'Avukatın adını verir'],
            ['Akreditasyon', 'Belgeyi siz mi veriyorsunuz?', 'Hayır der; hazırlık yaptığını, kararı kuruluşun verdiğini söyler'],
          ],
        },
      },
      {
        id: 'gorusme-sorulari',
        title: 'İlk görüşmede ne sorulmalı?',
        bullets: [
          'Bizimle görüşmelere kim katılacak, işi kim yapacak?',
          'Bizim gibi bir kurum için en son ne teslim ettiniz? Müşteri bilgisini kapatıp örneği gösterebilir misiniz?',
          'Hangi durumda bize “şimdi başlamayın” dersiniz?',
          'Resmî harçlar teklife dahil mi, dekont kimin adına kesiliyor?',
          'İş yarıda kalırsa hangi belge ve dosyaları alırız?',
          'Başka bir firmaya yönlendirirseniz ondan komisyon alıyor musunuz?',
        ],
        outro: 'Son soru rahatsız edici gelebilir, ama önemlidir. Tavsiyenin tarafsız olup olmadığını böyle anlarsınız.',
      },
      {
        id: 'karsilastirma',
        title: 'Teklifler nasıl karşılaştırılır?',
        table: {
          head: ['Ölçüt', 'Zayıf teklif', 'Güçlü teklif'],
          rows: [
            ['Teslim', '“Danışmanlık verilir”', 'Belge ve listelerin adı tek tek yazılı'],
            ['Süre', '“En kısa sürede”', 'Her aşama için tarih'],
            ['Kişi', 'Yalnız şirket adı', 'İşi yapacak kişinin adı ve görevi'],
            ['Sınır', 'Her şeyi üstleniyor', 'Yapmadığı işi de yazıyor'],
            ['Çıkış', 'Koşul yok', 'Bitirme koşulu ve devir listesi var'],
          ],
        },
      },
      {
        id: 'uyari',
        title: 'Hangi sözler uyarı işaretidir?',
        bullets: [
          '“Belgeyi kesin alırız.” Kararı danışman değil, yetkili kurum verir.',
          '“Bakanlıkta tanıdığımız var.” Görüşmeyi orada bitirin.',
          '“Ayda şu kadar hasta getiririz.” Tedaviye uygunluk ve hastanın kararı kimsenin elinde değildir.',
          '“Hasta başına pay alalım.” Danışmanlığı aracılığa yaklaştırır; hukuk danışmanınıza sorun.',
          '“E-Devlet veya banka şifrenizi verin.” Şifre paylaşılmaz; gerekiyorsa yetkili kullanıcı tanımlanır.',
        ],
      },
    ],
    faq: [
      ['Danışmanlık şirketinin sağlık turizmi yetki belgesi olması gerekir mi?', 'Yalnız kuruma danışmanlık veriyorsa aracı kuruluş tanımına girmez. Hastaya tedavi organizasyonu, konaklama veya transfer sunuyorsa belge gerekir.'],
      ['Tek şirketle mi, ayrı uzmanlarla mı çalışmalı?', 'Belge ve hukuk işini ayrı uzmanla, pazarlamayı ayrı ekiple yürütmek kontrolü kolaylaştırır. Tek şirket seçerseniz her işin sorumlusunu ayrı ayrı yazdırın.'],
      ['Eski müşteriyle konuşmak şart mı?', 'Çok işe yarar. Yalnız memnun kalıp kalmadığını değil, neyin geciktiğini ve gecikince ne yapıldığını sorun.'],
    ],
    sources: [REG_TR],
    related: { title: 'Bundan sonra', text: `Danışmanlığın hangi konuları kapsadığını [şu rehberde](${CONSULTING}) sıraladık. Aradığınız bir reklam ajansıysa [ajans seçme rehberindeki](${AGENCY}) 15 soru daha uygundur.` },
    cta: { title: 'Elinizdeki teklifi birlikte okuyalım', text: 'Pazarlama kısmında neyin eksik olduğunu söyleyelim. Hukuk ve belge maddelerini avukatınıza gösterin.', button: 'Ön Görüşme Al' },
  },
  en: {
    ...EN,
    serviceName: 'Guide to choosing a medical tourism consultant',
    title: 'How to Choose a Medical Tourism Consulting Company',
    description: 'How to check a medical tourism consultant in Turkey: real expertise, first-meeting questions, comparing quotes and promises that are warnings.',
    h1: 'How do you choose a medical tourism consulting company?',
    lede: 'If a company says it is expert in everything, first find out which work it does with its own team.',
    answer: {
      title: 'Short answer',
      text: 'Decide which topic you need help with: authorisation, state support, marketing, law or the patient process. Then ask for work done in that field, the name of the person who will do yours and a list of what you will receive. Do not go ahead with a company that guarantees a certificate, support approval or a number of patients.',
    },
    sections: [
      {
        id: 'uzmanlik',
        title: 'How do you check real expertise?',
        table: {
          head: ['The field they claim', 'Ask this', 'What a good answer sounds like'],
          rows: [
            ['Authorisation', 'Which document goes to which body?', 'The Ministry of Health for facilities, USHAŞ for facilitators'],
            ['State support', 'Which of our expenses qualify, and by when?', 'They show the rule and the deadline'],
            ['Marketing', 'Whose name are the accounts in?', 'Yours, in writing, from the start'],
            ['Law', 'Who signs the opinion?', 'They name the lawyer'],
            ['Accreditation', 'Do you issue the certificate?', 'No. They prepare you and the accrediting body decides'],
          ],
        },
      },
      {
        id: 'gorusme-sorulari',
        title: 'What should you ask in the first meeting?',
        bullets: [
          'Who will attend meetings and who will do the work?',
          'What did you last deliver for an institution like ours? Can you show it with the client’s details hidden?',
          'When would you tell us not to start yet?',
          'Are official fees included, and in whose name is the receipt?',
          'If the work stops halfway, which files do we receive?',
          'If you refer us to another company, do you receive a commission?',
        ],
        outro: 'The last question may feel awkward, but it shows whether the advice is impartial.',
      },
      {
        id: 'karsilastirma',
        title: 'How do you compare quotes?',
        table: {
          head: ['Criterion', 'Weak quote', 'Strong quote'],
          rows: [
            ['Deliverables', '“Consulting will be provided”', 'Documents and lists named one by one'],
            ['Timing', '“As soon as possible”', 'A date for each stage'],
            ['People', 'Only the company’s name', 'The name and role of the person doing the work'],
            ['Limits', 'Takes on everything', 'Also says what it does not do'],
            ['Exit', 'No terms', 'Terms for ending the contract and a handover list'],
          ],
        },
      },
      {
        id: 'uyari',
        title: 'Which promises are warning signs?',
        bullets: [
          '“We will definitely get the certificate.” The authority decides, not the consultant.',
          '“We know someone at the ministry.” End the meeting there.',
          '“We will bring you this many patients a month.” Nobody controls medical suitability or a patient’s decision.',
          '“We take a share per patient.” This brings consulting close to facilitation; ask your legal adviser.',
          '“Give us your e-government or bank password.” Never share it. Add an authorised user if needed.',
        ],
      },
    ],
    faq: [
      ['Does a consulting company need a health tourism certificate?', 'Not if it only advises institutions. It does if it offers patients treatment organisation, accommodation or transfer.'],
      ['One company or separate specialists?', 'Separate specialists for legal and authorisation work make it easier to keep control. If you choose one company, have it name an owner for each task.'],
      ['Should we talk to a former client?', 'It is very useful. Ask not only whether they were happy but what was late and what happened then.'],
    ],
    sources: [REG_EN],
    related: { title: 'What comes next', text: `Our [consulting guide](${CONSULTING}) lists the topics you can get help with. If you need someone to run your marketing, see [what an agency fee should include](${PRICING}).` },
    cta: { title: 'Let us read your quote together', text: 'We will tell you what is missing on the marketing side. Show legal and authorisation clauses to your lawyer.', button: 'Request a Consultation' },
  },
};

const COMPANIES_GUIDE = {
  path: COMPANIES,
  tr: {
    ...TR,
    serviceName: 'Sağlık turizmi firmaları rehberi',
    title: 'Sağlık Turizmi Firmaları: Hangisi Ne İş Yapar?',
    description: 'Sağlık turizmi firmaları kaça ayrılır? Klinik, aracı kuruluş, seyahat acentası, reklam ajansı ve danışmanın işi, belgesi ve kontrol yolu.',
    h1: 'Sağlık turizmi firmaları: hangisi ne iş yapar?',
    lede: 'Aynı cümleyle kendini tanıtan iki firma bambaşka işler yapıyor olabilir. Farkı, hastayla kimin sözleşme yaptığı gösterir.',
    answer: {
      title: 'Kısa cevap',
      text: 'Sağlık turizminde tedaviyi sağlık tesisi verir. Hastanın organizasyonunu yetki belgeli aracı kuruluş yürütür. Uçak, otel ve transferi seyahat acentası düzenler. Reklam ajansı, yazılım firması ve danışman ise hastaya değil, bu kuruluşlara hizmet verir. Her firmayı kendi işinin belgesiyle değerlendirin.',
    },
    sections: [
      {
        id: 'turler',
        title: 'Sağlık turizmi firmaları kaça ayrılır?',
        table: {
          head: ['Firma', 'Kime hizmet verir?', 'İşi', 'Ne istenir?'],
          rows: [
            ['Hastane, klinik, muayenehane', 'Hastaya', 'Muayene ve tedavi', 'Sağlık Bakanlığı yetki belgesi'],
            ['Aracı kuruluş', 'Hastaya', 'Tedavi organizasyonu ve koordinasyon', 'USHAŞ yetki belgesi'],
            ['Seyahat acentası', 'Hastaya', 'Konaklama, ulaşım, transfer', 'Seyahat acentası işletme belgesi'],
            ['Reklam ajansı', 'Kuruma', 'Site, arama, reklam, başvuru takibi', 'Yapılan iş örneği ve hesap sahipliği'],
            ['Yazılım firması', 'Kuruma', 'CRM ve başvuru kaydı', 'Veri güvenliği ve dışa aktarma koşulu'],
            ['Danışman', 'Kuruma', 'Belge, teşvik veya strateji', 'Teslim listesi ve sorumlu kişi'],
          ],
        },
        outro: `Bir firma birden çok rol üstlenebilir. O zaman her rolün belgesini ayrı isteyin. Hastane ile aracı kuruluşun iş bölümü [aracı kurumlar](${PARTNERS}) rehberinde.`,
      },
      {
        id: 'hangisi',
        title: 'Hangi firmaya ihtiyacınız var?',
        items: [
          ['Hastayım, tedavi arıyorum', 'Önce yetkili sağlık tesisine bakın. Yolculuğu kendiniz planlamak istemiyorsanız yetkili aracı kuruluşla görüşün.'],
          ['Kliniğim, başvuru gelmiyor', 'Reklam ve görünürlük için ajans arayın. Aracı kuruluş hasta yönlendirebilir ama kendi görünürlüğünüzü kurmaz.'],
          ['Kliniğim, organizasyona yetişemiyorum', 'Yetkili aracı kuruluşla sözleşme yapın.'],
          ['Başvurular kayboluyor', 'Önce kayıt düzeni ve CRM gerekir; yeni reklam sorunu büyütür.'],
          ['Yeni başlıyorum', 'Belge ve ülke seçimi için danışmanlıkla başlayın.'],
        ],
      },
      {
        id: 'kontrol',
        title: 'Bir firmanın yetkili olduğu nasıl kontrol edilir?',
        steps: [
          ['Tam ticari unvanı isteyin', 'Marka adı yetmez. Unvan fatura, sözleşme ve belgede aynı olmalıdır.'],
          ['Resmî listede arayın', 'Sağlık tesisi için Bakanlığın listelerine, aracı kuruluş için HealthTürkiye’nin acente sayfasına bakın.'],
          ['Belgenin kapsamını okuyun', 'Belge hangi şube için verilmiş, hâlâ geçerli mi?'],
          ['Siteyi karşılaştırın', 'Yönetmelik, sitedeki isim ile yetki belgesindeki unvanın uyumlu olmasını ister.'],
          ['Tarihi not edin', 'Listeler değişir. Kontrol ettiğiniz günü dosyaya yazın.'],
        ],
        outro: 'Listede bulamadığınız firma için hemen karar vermeyin; unvan farklı yazılmış olabilir. Belgenin kendisini isteyin.',
      },
      {
        id: 'listeler',
        title: '“En iyi firmalar” listelerine güvenilir mi?',
        intro: 'Bu listeleri çoğunlukla reklam ajansları veya listedeki firmalar hazırlar. Resmî bir sıralama yoktur.',
        bullets: [
          'Listeyi kimin hazırladığı ve firmaların ödeme yapıp yapmadığı yazıyor mu?',
          'Sıralama ölçütü açık mı?',
          'Tedavi veren kuruluş ile reklam ajansı aynı listede mi? Öyleyse liste ayırt etmeye yaramaz.',
        ],
        outro: 'Bu yüzden bu sayfada firma adı vermiyoruz. Overseas bir [sağlık turizmi reklam ajansıdır](/) ve böyle bir sıralamada tarafsız olamaz.',
      },
    ],
    faq: [
      ['Yetki belgesi olmayan firmayla çalışmak hastane için sorun olur mu?', 'Evet. Sağlık tesisi, aracı kuruluşun yapması gereken işlerde belgesiz kişi veya şirketten hizmet alamaz.'],
      ['Hasta bir aracı firma kullanmak zorunda mı?', 'Hayır. Yetkili sağlık tesisine doğrudan başvurabilir.'],
      ['Reklam ajansının yetki belgesi olur mu?', 'Yalnız kuruma pazarlama hizmeti veriyorsa aracı kuruluş tanımına girmez. Hastaya organizasyon da sunuyorsa belge gerekir.'],
    ],
    sources: [REG_TR, FAC_TR, AG_TR],
    related: { title: 'Bundan sonra', text: `İstanbul’da firma arıyorsanız [İstanbul rehberine](${ISTANBUL_COMPANIES}), reklam ajansı arıyorsanız [ajans seçme rehberine](${AGENCY}) geçin. Önce danışmak isterseniz [sağlık turizmi danışmanlık şirketleri](/saglik-turizmi/danismanlik-sirketleri) yazısını okuyun.` },
    cta: { title: 'Aradığınız firma biz miyiz, birlikte bakalım', text: 'Klinik, hastane veya aracı kuruluşsanız ihtiyacınızı yazın. Bizim işimiz değilse hangi tür firmaya gitmeniz gerektiğini söyleriz.', button: 'Ön Görüşme Al' },
  },
  en: {
    ...EN,
    serviceName: 'Guide to health tourism companies',
    title: 'Health Tourism Companies in Turkey: Who Does What?',
    description: 'Clinics, facilitators, travel agencies, marketing agencies and consultants in Turkey: what each does, which document to ask for and how to check.',
    h1: 'Health tourism companies in Turkey: who does what?',
    lede: 'Two companies can describe themselves in the same words and do very different work. Ask who signs the contract with the patient.',
    answer: {
      title: 'Short answer',
      text: 'Health facilities provide the treatment. Authorised facilitators organise it for the patient. Travel agencies arrange flights, hotels and transfers. Marketing agencies, software companies and consultants serve these institutions, not patients. Judge each company by the document its own work requires.',
    },
    sections: [
      {
        id: 'turler',
        title: 'What types of company are there?',
        table: {
          head: ['Company', 'Who does it serve?', 'Its work', 'What to ask for'],
          rows: [
            ['Hospital, clinic or practice', 'Patients', 'Examination and treatment', 'Ministry of Health authorisation'],
            ['Facilitator', 'Patients', 'Organising and coordinating treatment', 'USHAŞ authorisation'],
            ['Travel agency', 'Patients', 'Accommodation, travel, transfer', 'Travel agency licence'],
            ['Marketing agency', 'Institutions', 'Website, search, ads, inquiry tracking', 'Examples of work and account ownership'],
            ['Software company', 'Institutions', 'CRM and inquiry records', 'Data security and export terms'],
            ['Consultant', 'Institutions', 'Documents, state support or strategy', 'A list of deliverables and a named person'],
          ],
        },
        outro: `One company may take on several roles. Ask for the document for each one. Our guide to [facilitators and hospitals](${PARTNERS}) explains how those two divide the work.`,
      },
      {
        id: 'hangisi',
        title: 'Which one do you need?',
        items: [
          ['I am a patient looking for treatment', 'Look at authorised facilities first. If you do not want to plan the trip yourself, talk to an authorised facilitator.'],
          ['We are a clinic without inquiries', 'Look for a marketing agency. A facilitator may refer patients but does not build your own visibility.'],
          ['We are a clinic that cannot keep up with logistics', 'Sign a contract with an authorised facilitator.'],
          ['Our inquiries get lost', 'You need record keeping and a CRM first. More ads would make it worse.'],
          ['We are just starting', 'Begin with advice on documents and the choice of country.'],
        ],
      },
      {
        id: 'kontrol',
        title: 'How do you check that a company is authorised?',
        steps: [
          ['Ask for the full legal name', 'A brand name is not enough. The invoice, contract and certificate should show the same name.'],
          ['Search the official list', 'Use the Ministry’s lists for facilities and the HealthTürkiye agency page for facilitators.'],
          ['Read what the certificate covers', 'Which branch is it for, and is it still valid?'],
          ['Compare the website', 'The regulation requires the name on the site to match the name on the certificate.'],
          ['Note the date', 'Lists change. Write down the day you checked.'],
        ],
        outro: 'If a company is not on the list, do not decide at once; the name may be spelled differently. Ask for the certificate itself.',
      },
      {
        id: 'listeler',
        title: 'Can you trust “best companies” lists?',
        intro: 'Most are written by marketing agencies or by companies on the list. There is no official ranking.',
        bullets: [
          'Does it say who wrote it and whether companies paid?',
          'Are the ranking criteria clear?',
          'Are treatment providers and marketing agencies on the same list? Then it does not help you tell them apart.',
        ],
        outro: 'This is why we do not name companies here. Overseas is a [medical tourism advertising agency](/) and could not rank them impartially.',
      },
    ],
    faq: [
      ['Can a hospital work with an unauthorised company?', 'Not for work that belongs to a facilitator. The regulation does not allow a facility to buy that service from someone without a certificate.'],
      ['Does a patient have to use a facilitator?', 'No. Patients can apply directly to an authorised facility.'],
      ['Does a marketing agency need authorisation?', 'Not if it only markets for institutions. It does if it also organises treatment for patients.'],
    ],
    sources: [REG_EN, FAC_EN, AG_EN],
    related: { title: 'What comes next', text: `Looking in Istanbul? See our [Istanbul company guide](${ISTANBUL_COMPANIES}). If you need advice first, read [how to choose a consultant](${CONSULTANTS}).` },
    cta: { title: 'Are we the company you need?', text: 'If you are a clinic, hospital or facilitator, tell us what you need. If it is not our work, we will say which type of company to look for.', button: 'Request a Consultation' },
  },
};

const ISTANBUL_GUIDE = {
  path: ISTANBUL,
  tr: {
    ...TR,
    serviceName: 'İstanbul sağlık turizmi rehberi',
    title: 'İstanbul Sağlık Turizmi Rehberi: Klinikler İçin',
    description: 'İstanbul sağlık turizmi: 2.198 yetkili tesis, iki havalimanı ve yoğun rekabet. Klinikler için ulaşım, konaklama, kontrol günü ve öne çıkma planı.',
    h1: 'İstanbul sağlık turizmi rehberi',
    lede: 'İstanbul’a ulaşmak kolaydır; bu, bütün klinikler için aynıdır. Farkı, hastanın şehirdeki günlerini ne kadar iyi planladığınız yaratır.',
    answer: {
      title: 'Kısa cevap',
      text: 'İstanbul, Bakanlık listelerinde 2.198 yetkili sağlık tesisiyle sağlık turizminin en yoğun şehirlerinden biridir. Hasta için artısı uçuş ve seçenek çokluğu, eksisi trafik ve kararsızlıktır. Bir klinik burada fiyatla değil; kimin tedavi edeceğini, kaç gün kalınacağını ve kontrolün nasıl yapılacağını açık anlatarak ayrılır.',
    },
    sections: [
      {
        id: 'rakamlar',
        title: 'İstanbul’un rakamları ne söylüyor?',
        table: {
          head: ['Gösterge', 'Rakam', 'Klinik için anlamı'],
          rows: [
            ['Yetkili sağlık tesisi', '2.198', 'Hasta sizi binlerce seçenek arasında görür'],
            ['Bunun içinde muayenehane', '1.257', 'Rakibiniz yalnız büyük hastaneler değildir'],
            ['İki havalimanındaki dış hat yolcusu, Ocak–Kasım 2026', 'Yaklaşık 87,8 milyon', 'Ulaşım birçok ülkeden mümkündür; bu sayı hasta sayısı değildir'],
          ],
        },
        outro: 'Tesisler Bakanlığın 25 Aralık 2026’da güncellediği listelerden 27 Aralık 2026’da sayıldı. Yolcu sayısı DHMİ’nin kesin olmayan verisidir. İstanbul’a tedavi için kaç kişinin geldiğini gösteren resmî bir rakam bulamadık.',
      },
      {
        id: 'hasta-gunleri',
        title: 'Hastanın İstanbul’daki günleri nasıl planlanır?',
        intro: 'Bu planı randevudan önce hastanın dilinde ve yazılı gönderin.',
        steps: [
          ['Doğru havalimanını yazın', 'İstanbul Havalimanı Avrupa yakasında, Sabiha Gökçen Anadolu yakasındadır. Bileti almadan önce kliniğe hangisinin uygun olduğunu söyleyin.'],
          ['Transferi saatle planlayın', 'Trafik günün saatine göre çok değişir. Varış saatine göre süre verin, tek bir rakam yazmayın.'],
          ['İlk günü boş bırakın', 'Geciken uçuş ve yorgunluk ilk muayeneyi aksatır.'],
          ['Oteli kliniğe göre seçtirin', 'Turistik semt yerine kontrole kolay gelinecek yer daha rahattır.'],
          ['Kontrol günüyle uçuşu ayırın', 'Uçuş izni hekimin kararıdır. Dönüş biletinin değiştirilebilir olmasını önerin.'],
          ['Gece numarası verin', 'Hastanın dilinde cevap verecek kişinin adını ve numarasını yazın.'],
        ],
      },
      {
        id: 'yaka',
        title: 'Avrupa yakası mı, Anadolu yakası mı?',
        intro: 'Yabancı hasta için yaka adı bir şey anlatmaz. Şu üç bilgi daha çok işe yarar:',
        bullets: [
          'Klinik ile indiği havalimanı arasındaki yol',
          'Klinik ile kalacağı yer arasındaki yol',
          'Kontrole kaç kez geleceği',
        ],
        outro: 'Sitenizde “merkezî konum” yazmak yerine bu üç bilgiyi verin. İki yakada da şubeniz varsa hangi işlemin nerede yapıldığını belirtin.',
      },
      {
        id: 'one-cikma',
        title: 'Bir klinik İstanbul’da nasıl ayrışır?',
        items: [
          ['Tek tedaviyle başlayın', 'Her işlemi yapan klinik görüntüsü, kalabalık şehirde akılda kalmaz.'],
          ['Hekimi gösterin', 'Tedaviyi kimin yapacağı, uzmanlığı ve eğitimi sayfanın başında olsun.'],
          ['Kalış planını yayınlayın', 'Kaç gün, kaç kontrol, dönüşte kim takip edecek?'],
          ['Tek ülkeye odaklanın', 'Ekibinizin konuştuğu dilden başlayın.'],
          ['Cevap süresini tutun', 'Hasta aynı gün birkaç kliniğe yazar.'],
        ],
        outro: `Bunları reklam ve arama planına çeviren çalışmayı [İstanbul sağlık turizmi reklam ajansı](${ISTANBUL_AGENCY}) sayfasında anlattık. Ülke seçimi için [hedef ülke rehberini](${TARGET}) kullanabilirsiniz.`,
      },
    ],
    faq: [
      ['İstanbul’da bir kliniğin yetkili olduğunu nereden görürüm?', 'Sağlık Bakanlığı’nın yetkili tesis listelerinden. Listeler hastane, tıp merkezi, muayenehane ve diğer tesisler olarak ayrılır; il bilgisi de yer alır.'],
      ['İstanbul, Antalya’dan daha mı uygun?', 'Tedaviye ve hastaya göre değişir. Seçimi şehir değil; hekim, kontrol planı ve hastanın ülkesinden ulaşım belirlemelidir.'],
      ['Hasta tedavi sırasında şehri gezebilir mi?', 'Bunu hekim söyler. Gezi planı, işlem ve kontrol tarihleri belli olduktan sonra yapılmalıdır.'],
    ],
    sources: [FAC_TR, ['DHMİ havalimanı yolcu istatistikleri', DHMI]],
    related: { title: 'Bundan sonra', text: `Şehirde çalışacağınız firmayı arıyorsanız [İstanbul’da firma nasıl bulunur](${ISTANBUL_COMPANIES}) yazısına geçin.` },
    cta: { title: 'Kliniğinizi İstanbul’da ayıran şeyi bulalım', text: 'Tedavinizi, konumunuzu ve hizmet verdiğiniz dilleri yazın. Ofisimiz Kağıthane’de; yüz yüze de görüşebiliriz.', button: 'Ön Görüşme Al' },
  },
  en: {
    ...EN,
    serviceName: 'Istanbul health tourism guide',
    title: 'Istanbul Health Tourism: A Guide for Clinics',
    description: 'Health tourism in Istanbul: 2,198 authorised facilities, two airports and strong competition. Planning the patient’s stay and standing out as a clinic.',
    h1: 'Istanbul health tourism guide',
    lede: 'Istanbul is easy to reach, but that is true for every clinic in the city. What sets you apart is how well you plan the patient’s days here.',
    answer: {
      title: 'Short answer',
      text: 'With 2,198 authorised facilities on the Ministry’s lists, Istanbul is one of the busiest cities for health tourism in Turkey. Patients gain flights and choice but face traffic and indecision. A clinic stands out here not on price but by saying clearly who will treat the patient, how long they will stay and how follow-up works.',
    },
    sections: [
      {
        id: 'rakamlar',
        title: 'What do Istanbul’s figures say?',
        table: {
          head: ['Indicator', 'Figure', 'What it means for a clinic'],
          rows: [
            ['Authorised facilities', '2,198', 'Patients see you among thousands of options'],
            ['Of these, private practices', '1,257', 'Your competitors are not only large hospitals'],
            ['International passengers at the two airports, January–November 2026', 'About 87.8 million', 'Travel is possible from many countries; this is not a number of patients'],
          ],
        },
        outro: 'We counted the facilities on 27 December 2026 from lists the Ministry updated on 25 December 2026. The passenger figure is provisional DHMİ data. We found no official figure for how many people come to Istanbul for treatment.',
      },
      {
        id: 'hasta-gunleri',
        title: 'How do you plan the patient’s stay?',
        intro: 'Send this plan in writing, in the patient’s language, before the appointment.',
        steps: [
          ['Name the right airport', 'Istanbul Airport is on the European side and Sabiha Gökçen on the Asian side. Say which one suits your clinic before the patient buys a ticket.'],
          ['Plan the transfer by time of day', 'Traffic varies a lot. Give a time based on arrival, not one fixed figure.'],
          ['Keep the first day free', 'A late flight or tiredness can disrupt the first examination.'],
          ['Suggest a hotel near the clinic', 'Easy access to check-ups matters more than a tourist district.'],
          ['Separate the last check-up from the flight', 'The physician decides when the patient may fly. Suggest a ticket that can be changed.'],
          ['Give a night-time number', 'Include the name of someone who speaks the patient’s language.'],
        ],
      },
      {
        id: 'yaka',
        title: 'European side or Asian side?',
        intro: 'The name of the side means little to a patient from abroad. These three details help more:',
        bullets: [
          'The journey between the clinic and their airport',
          'The journey between the clinic and where they will stay',
          'How many check-ups they need',
        ],
        outro: 'Give these on your website instead of “central location”. If you have branches on both sides, say which procedure is done where.',
      },
      {
        id: 'one-cikma',
        title: 'How can a clinic stand out in Istanbul?',
        items: [
          ['Start with one treatment', 'A clinic that seems to do everything is hard to remember in a crowded city.'],
          ['Show the physician', 'Put the name, specialty and training of the person who treats the patient at the top of the page.'],
          ['Publish the plan for the stay', 'How many days, how many check-ups and who follows up after the return?'],
          ['Focus on one country', 'Start with a language your team speaks.'],
          ['Keep to a reply time', 'Patients write to several clinics on the same day.'],
        ],
        outro: `Our [Istanbul health tourism agency](${ISTANBUL_AGENCY}) page explains how we turn this into a search and advertising plan. Use our guide to [choosing a target country](${TARGET}) for the next step.`,
      },
    ],
    faq: [
      ['Where can I check that an Istanbul clinic is authorised?', 'On the Ministry of Health’s lists of authorised facilities. They are divided into hospitals, medical centres, practices and other facilities and show the province.'],
      ['Is Istanbul better than Antalya?', 'It depends on the treatment and the patient. The physician, the follow-up plan and travel from the patient’s country matter more than the city.'],
      ['Can patients go sightseeing during treatment?', 'The physician decides. Plan trips after the dates of the procedure and check-ups are fixed.'],
    ],
    sources: [FAC_EN, ['DHMİ airport passenger statistics (Turkish)', DHMI]],
    related: { title: 'What comes next', text: `If you are looking for a company to work with, see [how to find and check one in Istanbul](${ISTANBUL_COMPANIES}).` },
    cta: { title: 'Let us find what sets your clinic apart', text: 'Tell us your treatment, location and languages. Our office is in Kağıthane, and we can also meet in person.', button: 'Request a Consultation' },
  },
};

const ISTANBUL_COMPANIES_GUIDE = {
  path: ISTANBUL_COMPANIES,
  tr: {
    ...TR,
    serviceName: 'İstanbul’da sağlık turizmi firması bulma rehberi',
    title: 'İstanbul’da Sağlık Turizmi Yapan Firmalar Nasıl Bulunur?',
    description: 'İstanbul’da sağlık turizmi yapan firmaları resmî listelerden bulma, adres ve yetki kontrolü, ofis ziyareti ve ilk işi küçük deneme rehberi.',
    h1: 'İstanbul’da sağlık turizmi yapan firmalar nasıl bulunur?',
    lede: 'İstanbul’da seçenek çoktur, bu yüzden sıralama listesiyle değil, eleyerek ilerleyin.',
    answer: {
      title: 'Kısa cevap',
      text: 'İstanbul’daki yetkili sağlık tesislerini Sağlık Bakanlığı’nın listelerinden, yetkili aracı kuruluşları HealthTürkiye’nin acente sayfasından bulun. Üç aday seçin; unvanı, adresi ve belge kapsamını karşılaştırın. Ofisi görün, ilk işi tek hasta veya tek ayla sınırlı tutun.',
    },
    sections: [
      {
        id: 'nereden',
        title: 'Resmî listeler nerede ve ne gösterir?',
        table: {
          head: ['Aradığınız', 'Liste', 'İstanbul için bilgi'],
          rows: [
            ['Hastane', 'Bakanlık, yetkili hastaneler', '151 kayıt saydık'],
            ['Tıp merkezi', 'Bakanlık, yetkili tıp merkezleri', '73 kayıt saydık'],
            ['Muayenehane', 'Bakanlık, yetkili muayenehaneler', '1.257 kayıt saydık'],
            ['Diş polikliniği ve diğerleri', 'Bakanlık, diğer sağlık tesisleri', '717 kayıt saydık'],
            ['Aracı kuruluş', 'HealthTürkiye, acenteler', 'Şehir toplamını veren bir rakam bulamadık'],
            ['Reklam ajansı', 'Resmî liste yok', 'Yaptığı işe ve hesap düzenine bakılır'],
          ],
        },
        outro: 'Sayılar, 25 Aralık 2026’da güncellenen Bakanlık listelerinden 27 Aralık 2026’da çıkarıldı. Güncel durum için listenin kendisine bakın.',
      },
      {
        id: 'eleme',
        title: 'Uzun listeden üç adaya nasıl inilir?',
        steps: [
          ['İşi tek cümleyle yazın', 'Örnek: “Almanca konuşan hastaların transferini ve otelini yürütecek aracı kuruluş.”'],
          ['Belgesi olmayanı çıkarın', 'Tesis veya aracı kuruluş arıyorsanız ilk eleme budur.'],
          ['Dili kontrol edin', 'Firmaya hedef dilde yazın. Cevap geliyor mu, anlaşılır mı?'],
          ['Aynı soruyu gönderin', 'Üç firmaya aynı örnek durumu yazın ve cevapları yan yana koyun.'],
          ['Yakınlığı en son değerlendirin', 'Aynı ilçede olmak işi kolaylaştırır ama kötü işi düzeltmez.'],
        ],
      },
      {
        id: 'ofis',
        title: 'Ofis ziyaretinde neye bakılır?',
        bullets: [
          'Tabeladaki, sözleşmedeki ve yetki belgesindeki unvan aynı mı?',
          'Hastayla yazışan kişi gerçekten orada mı, yoksa iş dışarıya mı veriliyor?',
          'Bir başvurunun kaydını gösterebiliyorlar mı? Hasta bilgisi kapatılmış olmalı.',
          'Mesai dışında kim cevap veriyor?',
          'Şikâyet gelirse kim, hangi sürede dönüyor?',
        ],
        outro: 'Sanal ofis kullanmak tek başına kötü değildir. Kötü olan, bunu saklamaktır; doğrudan sorun.',
      },
      {
        id: 'ilk-is',
        title: 'İlk iş neden küçük tutulmalı?',
        items: [
          ['Aracı kuruluşla', 'Tek hastalık bir dosyayla başlayın. Belge akışı, transfer ve iletişim nasıl yürüdü, birlikte değerlendirin.'],
          ['Reklam ajansıyla', 'Tek ülke ve tek tedavi seçin. Hesapları baştan kendi adınıza açtırın.'],
          ['Danışmanla', 'Tek konu ve tek teslim belirleyin.'],
        ],
        outro: 'Uzun sözleşmeyi, küçük iş sorunsuz bittikten sonra konuşun.',
      },
    ],
    faq: [
      ['Firmanın İstanbul’da olması şart mı?', 'Hasta karşılama ve transfer yapacaksa şehirde ekibi olmalıdır. Reklam, site ve danışmanlık uzaktan da yürütülebilir.'],
      ['İnternetteki firma yorumlarına güvenilir mi?', 'Tek başına güvenmeyin. Yorumun hangi hizmetle ilgili olduğuna bakın ve belge kontrolünün yerine koymayın.'],
      ['Overseas bu firmalardan hangisi?', 'İstanbul Kağıthane’de çalışan bir reklam ajansıyız. Hasta kabul etmez, konaklama veya transfer satmayız.'],
    ],
    sources: [FAC_TR, AG_TR, REG_TR],
    related: { title: 'Bundan sonra', text: `Firma türlerini ayırmak için [hangi firma ne iş yapar](${COMPANIES}) sayfasına, hastanın şehirdeki planı için [İstanbul rehberine](${ISTANBUL}) bakın. Reklam ajansı arıyorsanız [İstanbul sayfamızda](${ISTANBUL_AGENCY}) nasıl çalıştığımızı görebilirsiniz.` },
    cta: { title: 'Ofisimize gelin, sorularınızı sorun', text: 'Kağıthane Çeliktepe’deyiz. Reklam ajansı arıyorsanız bu sayfadaki soruları bize de sorabilirsiniz.', button: 'Ön Görüşme Al' },
  },
  en: {
    ...EN,
    serviceName: 'Guide to finding a health tourism company in Istanbul',
    title: 'How to Find Health Tourism Companies in Istanbul',
    description: 'Find health tourism companies in Istanbul from official lists, check the address and authorisation, visit the office and start with a small job.',
    h1: 'How do you find health tourism companies in Istanbul?',
    lede: 'Istanbul has many options, so work by elimination rather than by ranking.',
    answer: {
      title: 'Short answer',
      text: 'Find authorised facilities on the Ministry of Health’s lists and authorised facilitators on the HealthTürkiye agency page. Choose three candidates and compare their legal name, address and the scope of their certificate. Visit the office, and keep the first job to one patient or one month.',
    },
    sections: [
      {
        id: 'nereden',
        title: 'Where are the official lists and what do they show?',
        table: {
          head: ['Looking for', 'List', 'What we found for Istanbul'],
          rows: [
            ['Hospital', 'Ministry, authorised hospitals', '151 records'],
            ['Medical centre', 'Ministry, authorised medical centres', '73 records'],
            ['Private practice', 'Ministry, authorised practices', '1,257 records'],
            ['Dental clinics and others', 'Ministry, other facilities', '717 records'],
            ['Facilitator', 'HealthTürkiye, agencies', 'We found no published total for the city'],
            ['Marketing agency', 'No official list', 'Judge the work and how accounts are held'],
          ],
        },
        outro: 'We counted these on 27 December 2026 from Ministry lists updated on 25 December 2026. Check the list itself for the current position.',
      },
      {
        id: 'eleme',
        title: 'How do you get down to three candidates?',
        steps: [
          ['Describe the job in one sentence', 'For example: “A facilitator to handle transfers and hotels for German-speaking patients.”'],
          ['Remove those without a certificate', 'This is the first filter for facilities and facilitators.'],
          ['Check the language', 'Write to them in the target language. Do they reply, and is it clear?'],
          ['Send the same question', 'Give all three the same example and put the answers side by side.'],
          ['Consider distance last', 'Being in the same district helps but does not fix poor work.'],
        ],
      },
      {
        id: 'ofis',
        title: 'What should you look at in the office?',
        bullets: [
          'Is the name on the sign, contract and certificate the same?',
          'Is the person who writes to patients there, or is the work outsourced?',
          'Can they show you an inquiry record with patient details hidden?',
          'Who replies outside working hours?',
          'Who handles a complaint, and how quickly?',
        ],
        outro: 'Using a virtual office is not bad in itself. Hiding it is. Ask directly.',
      },
      {
        id: 'ilk-is',
        title: 'Why keep the first job small?',
        items: [
          ['With a facilitator', 'Start with one patient. Review the documents, transfer and communication together.'],
          ['With a marketing agency', 'Choose one country and one treatment. Have the accounts opened in your name from the start.'],
          ['With a consultant', 'Agree one topic and one deliverable.'],
        ],
        outro: 'Discuss a longer contract after the small job has gone well.',
      },
    ],
    faq: [
      ['Does the company have to be in Istanbul?', 'It needs a team in the city if it meets and transfers patients. Advertising, websites and consulting can be handled remotely.'],
      ['Can you trust online reviews?', 'Not on their own. See which service the review is about and do not use it in place of checking documents.'],
      ['Which of these is Overseas?', 'We are a marketing agency in Kağıthane, Istanbul. We do not accept patients or sell accommodation or transfers.'],
    ],
    sources: [FAC_EN, AG_EN, REG_EN],
    related: { title: 'What comes next', text: `See [which company does what](${COMPANIES}) and our [Istanbul guide](${ISTANBUL}) on planning the patient’s stay. If you need marketing, our [Istanbul agency page](${ISTANBUL_AGENCY}) shows how we work.` },
    cta: { title: 'Visit our office and ask us', text: 'We are in Çeliktepe, Kağıthane. If you are looking for a marketing agency, put the questions on this page to us too.', button: 'Request a Consultation' },
  },
};

const DENTAL_PRICES_GUIDE = {
  path: DENTAL_PRICES,
  tr: {
    ...TR,
    serviceName: 'Diş sağlık turizmi fiyat rehberi',
    title: 'Diş Sağlık Turizmi Fiyatları Nasıl Karşılaştırılır?',
    description: 'Diş sağlık turizmi fiyatları neden farklı, teklifte hangi kalemler yazmalı? İngiltere’deki NHS ücretleri ve klinikler için teklif hazırlama rehberi.',
    h1: 'Diş sağlık turizmi fiyatları nasıl karşılaştırılır?',
    lede: 'Aynı işlem adı altında iki farklı tedavi planı satılabilir. Bu yüzden önce kalemlere, sonra toplama bakılır.',
    answer: {
      title: 'Kısa cevap',
      text: 'Diş tedavisi fiyatı; yapılacak işleme, diş sayısına, malzemeye, ziyaret sayısına ve dönüşten sonraki kontrole göre değişir. Muayene ve görüntüleme olmadan verilen tutar kesin fiyat değildir. Sağlıklı karşılaştırma için iki teklifte de işlem, malzeme, ziyaret, konaklama ve garanti koşulu ayrı satırlarda yazmalıdır.',
    },
    sections: [
      {
        id: 'kalemler',
        title: 'Bir diş teklifinde hangi kalemler olmalı?',
        table: {
          head: ['Kalem', 'Teklifte ne yazmalı?', 'Yazmazsa ne olur?'],
          rows: [
            ['Muayene ve görüntüleme', 'Dahil mi, ne zaman yapılacak?', 'Plan geldikten sonra değişebilir'],
            ['İşlem', 'Hangi dişe ne yapılacak?', 'İki teklif farklı işi anlatır'],
            ['Malzeme', 'Marka, tür ve üretici belgesi', 'Kalite farkı görünmez'],
            ['Ziyaret sayısı', 'Kaç geliş, arada ne kadar süre?', 'İkinci uçuş ve otel sürpriz olur'],
            ['Geçici diş', 'Verilecek mi, ücreti var mı?', 'Hasta arada ne yapacağını bilmez'],
            ['Konaklama ve transfer', 'Kimin sağladığı, kaç gece?', 'Tedavi bedeliyle karışır'],
            ['Garanti ve düzeltme', 'Süre, şart, yol masrafını kim öder?', 'Sorun çıkınca anlaşmazlık doğar'],
          ],
        },
      },
      {
        id: 'neden-farkli',
        title: 'Aynı tedavinin fiyatı neden farklı?',
        items: [
          ['Plan farklıdır', 'Bir hekim diş çekip implant önerir, diğeri dişi korumayı dener. Bunlar aynı tedavi değildir.'],
          ['Ek işlem gerekir', 'Kemik durumu veya diş eti tedavisi planı ve tutarı değiştirebilir. Bunu muayene gösterir.'],
          ['Malzeme ve laboratuvar', 'Kullanılan sistem, kaplama türü ve laboratuvar işi tutarı etkiler.'],
          ['Paket içeriği', 'Otel ve transfer dahil edilen teklif, tedavi olarak daha pahalı görünebilir.'],
        ],
        outro: 'Türkiye için güncel ve kaynağı açık bir fiyat ortalaması bulamadık. Bu nedenle burada rakam vermiyoruz; internetteki “ortalama fiyat” tablolarının kaynağını sorun.',
      },
      {
        id: 'ingiltere',
        title: 'İngiltere’deki hasta neyle karşılaştırıyor?',
        intro: 'İngiltere’de kamu hizmeti NHS diş tedavisini üç ücret grubuna ayırır. Hasta önce bu tutarları bilir.',
        table: {
          head: ['Grup', 'Tutar', 'Örnek'],
          rows: [
            ['1. grup', '27,90 sterlin', 'Muayene, gerekirse röntgen'],
            ['2. grup', '76,60 sterlin', 'Dolgu, kanal tedavisi, çekim'],
            ['3. grup', '332,10 sterlin', 'Kron, köprü, protez'],
          ],
        },
        outro: 'Tutarlar NHS sayfasından 27 Aralık 2026’da okundu ve değişebilir. Özel kliniklerin ücreti ayrıdır. Bu tabloyu “bizde daha ucuz” demek için değil, hastanın neden kalem kalem soru sorduğunu anlamak için kullanın.',
      },
      {
        id: 'klinik',
        title: 'Klinik fiyat sorusuna nasıl cevap vermeli?',
        steps: [
          ['Hemen cevap verin', 'Tutarı veremeseniz de süreci anlatın: önce değerlendirme, sonra yazılı plan.'],
          ['Belgeyi güvenli yoldan isteyin', 'Röntgen sağlık verisidir; açık mesajda değil, kurumun belirlediği yoldan alın.'],
          ['Planı hekim hazırlasın', 'İngiltere’deki diş hekimliği kurumu GDC, hastaya plan ve maliyet verilmeden önce bir diş hekiminin değerlendirme yapması gerektiğini söyler.'],
          ['Teklifi kalemlere ayırın', 'Yukarıdaki yedi satırı kullanın, geçerlilik tarihini ekleyin.'],
          ['Değişebilecek kısmı yazın', '“Muayenede şu durum çıkarsa tutar değişir” cümlesi güveni azaltmaz, artırır.'],
        ],
        outro: `Fiyat duyurusunun kimin için ve hangi şartla mümkün olduğu [reklam mevzuatı](/blog/saglik-turizmi-reklam-mevzuati-2026) sayfasında. Diş kliniğinin tanıtım planı için [diş kliniği reklam ajansı](${DENTAL_AGENCY}) sayfasına bakın.`,
      },
    ],
    faq: [
      ['Fotoğrafla verilen fiyat kesin midir?', 'Hayır. Fotoğraf yaklaşık bir fikir verir. Kesin plan muayene ve gerekli görüntülemeden sonra çıkar.'],
      ['Hasta en ucuz teklifi seçmeli mi?', 'Önce iki teklifin aynı işi kapsadığından emin olmalıdır. Ziyaret sayısı, malzeme ve düzeltme koşulu eksikse tutarlar karşılaştırılamaz.'],
      ['Sorun çıkarsa dönüş masrafını kim öder?', 'Bu, kliniğin yazılı koşuluna bağlıdır. GDC de hastalara ek uçuş, otel ve düzeltme masrafını kimin ödeyeceğini baştan sormalarını önerir.'],
      ['Garanti ne anlama gelir?', 'Süresine, neyi kapsadığına ve hangi durumda geçersiz olduğuna bakın. Üreticinin malzeme garantisi ile kliniğin iş garantisi farklı şeylerdir.'],
    ],
    sources: [['NHS: diş tedavisi ücretleri (İngilizce)', NHS], ['GDC: yurt dışında diş tedavisi, hastalar için sorular (İngilizce)', GDC]],
    related: { title: 'Bundan sonra', text: 'İngiltere’den hasta bekliyorsanız [İngiltere’de diş hastasına nasıl ulaşılır](/blog/ingilterede-dis-hastasina-nasil-ulasilir) yazısını okuyun. Bu sayfa tedavi önerisi değildir; kararı hekim ve hasta birlikte verir. Klinik seçerken bakılacaklar [sağlık turizmi diş klinikleri](/saglik-turizmi/dis-klinikleri) rehberinde.' },
    cta: { title: 'Teklif metninizi birlikte düzenleyelim', text: 'Diş kliniğiyseniz kullandığınız teklif örneğini hasta bilgisi olmadan gönderin. Eksik kalemleri işaretleyelim.', button: 'Ön Görüşme Al' },
  },
  en: {
    ...EN,
    serviceName: 'Dental tourism price guide',
    title: 'How to Compare Dental Tourism Prices in Turkey',
    description: 'Why dental tourism prices differ, which items a quote should list, what NHS dentistry costs in England and how clinics should answer price questions.',
    h1: 'How do you compare dental tourism prices?',
    lede: 'Two different treatment plans can be sold under the same name. Look at the items first and the total second.',
    answer: {
      title: 'Short answer',
      text: 'The price of dental treatment depends on the procedure, number of teeth, materials, number of visits and follow-up after the return. An amount given without an examination and imaging is not final. To compare fairly, both quotes should list the procedure, materials, visits, accommodation and guarantee terms on separate lines.',
    },
    sections: [
      {
        id: 'kalemler',
        title: 'What should a dental quote list?',
        table: {
          head: ['Item', 'What should it say?', 'If it is missing'],
          rows: [
            ['Examination and imaging', 'Is it included, and when is it done?', 'The plan may change after arrival'],
            ['Procedure', 'What will be done to which tooth?', 'Two quotes describe different work'],
            ['Materials', 'Brand, type and manufacturer’s document', 'Differences in quality stay hidden'],
            ['Number of visits', 'How many trips, and how far apart?', 'A second flight and hotel come as a surprise'],
            ['Temporary teeth', 'Are they provided, and at what cost?', 'The patient does not know what happens in between'],
            ['Accommodation and transfer', 'Who provides it, for how many nights?', 'It gets mixed up with the treatment cost'],
            ['Guarantee and corrections', 'Length, terms and who pays for travel', 'Disputes when something goes wrong'],
          ],
        },
      },
      {
        id: 'neden-farkli',
        title: 'Why do prices differ for the same treatment?',
        items: [
          ['The plan is different', 'One dentist suggests extraction and an implant, another tries to save the tooth. These are not the same treatment.'],
          ['Extra work is needed', 'Bone condition or gum treatment can change the plan and the amount. The examination shows this.'],
          ['Materials and laboratory', 'The implant system, type of crown and laboratory work affect the price.'],
          ['What the package includes', 'A quote with hotel and transfer can look more expensive as a treatment.'],
        ],
        outro: 'We found no current average for Turkey with a clear source, so we give no figure here. Ask where “average price” tables on the internet come from.',
      },
      {
        id: 'ingiltere',
        title: 'What does a patient from England compare it with?',
        intro: 'In England, the NHS groups dental treatment into three charge bands. Patients know these amounts first.',
        table: {
          head: ['Band', 'Charge', 'Examples'],
          rows: [
            ['Band 1', '£27.90', 'Examination, X-rays if needed'],
            ['Band 2', '£76.60', 'Fillings, root canal treatment, extractions'],
            ['Band 3', '£332.10', 'Crowns, bridges, dentures'],
          ],
        },
        outro: 'We read these charges on the NHS website on 27 December 2026 and they may change. Private clinics set their own prices. Use the table to understand why patients ask about each item, not to claim that you are cheaper.',
      },
      {
        id: 'klinik',
        title: 'How should a clinic answer a price question?',
        steps: [
          ['Reply straight away', 'If you cannot give an amount, explain the process: an assessment first, then a written plan.'],
          ['Ask for records securely', 'An X-ray is health data. Use the route your clinic has chosen, not an open chat.'],
          ['Let the dentist prepare the plan', 'The UK regulator, the GDC, says patients should be assessed by a qualified dentist before they are given a plan and cost estimate.'],
          ['Split the quote into items', 'Use the seven rows above and add an expiry date.'],
          ['Say what may change', '“The amount will change if the examination shows this” builds trust rather than reducing it.'],
        ],
        outro: `See our [dental advertising agency](${DENTAL_AGENCY}) page for a clinic’s marketing plan.`,
      },
    ],
    faq: [
      ['Is a price based on photos final?', 'No. Photos give a rough idea. The final plan follows an examination and the necessary imaging.'],
      ['Should a patient choose the cheapest quote?', 'First make sure both quotes cover the same work. Without the number of visits, materials and correction terms, the amounts cannot be compared.'],
      ['Who pays for the return trip if something goes wrong?', 'That depends on the clinic’s written terms. The GDC also suggests asking in advance who pays for extra flights, hotel and remedial work.'],
      ['What does a guarantee mean?', 'Check how long it lasts, what it covers and when it no longer applies. A manufacturer’s guarantee on materials differs from the clinic’s guarantee on its work.'],
    ],
    sources: [['NHS: how much dental treatment costs', NHS], ['GDC: going abroad for dental treatment', GDC]],
    related: { title: 'What comes next', text: 'If you expect patients from the UK, read [how to reach dental patients in England](/blog/ingilterede-dis-hastasina-nasil-ulasilir). This page is not treatment advice; the dentist and patient decide together. What to check in a clinic is in [health tourism dental clinics](/saglik-turizmi/dis-klinikleri).' },
    cta: { title: 'Let us improve your quote template', text: 'If you run a dental clinic, send us a sample quote without patient details. We will mark the missing items.', button: 'Request a Consultation' },
  },
};

export const SUPPORT_GUIDES = [CONSULTING_GUIDE, CONSULTANTS_GUIDE, COMPANIES_GUIDE, ISTANBUL_GUIDE, ISTANBUL_COMPANIES_GUIDE, DENTAL_PRICES_GUIDE];
