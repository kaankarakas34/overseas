// /saglik-turizmi-reklami-nasil-verilir rehberinin (CNT-06) iki dildeki tek kaynağı; healthTourismGuides.mjs listesi üzerinden yayınlanır.
// "Nasıl verilir" ve "nasıl yapılır" sorularının tek sahibi bu sayfadır; hizmet anlatımı /hizmetler/performans-pazarlama sayfasınındır.
// Mevzuat cümlelerinin dayanağı: 12.11.2025 tarihli ve 33075 sayılı Resmî Gazete'deki yönetmelik, madde 5, 7 ve 8.

const TR = {
  guide: true, hasEnglish: true, lang: 'tr',
  serviceName: 'Sağlık turizmi reklamları nasıl verilir',
  serviceCategory: 'Rehber',
  updated: '2026-12-31',
  title: 'Sağlık Turizmi Reklamları Nasıl Verilir? Adım Adım',
  description: 'Sağlık turizmi reklamları nasıl yapılır? Reklam türleri, yetki kontrolü, ülke seçimi, Google Ads ve Meta kurulumu, eşleme türleri, form soruları ve ölçüm adımları.',
  h1: 'Sağlık turizmi reklamları nasıl verilir?',
  lede: 'Yurt dışından hasta kabul eden klinik ve hastaneler için uygulama rehberi. Reklamı kendiniz de yönetseniz, ajansla da çalışsanız aynı sırayı izleyebilirsiniz.',
  answer: {
    title: 'Kısa cevap',
    text: 'Sağlık turizmi reklamı, uluslararası sağlık turizmi yetkisi olan sağlık tesisi veya aracı kuruluş tarafından, Türkçe dışındaki bir dilde ve Türkiye hedeflenmeden verilir. Önce yetki ve ülke kuralları kontrol edilir. Sonra tek ülke ve tek tedavi seçilir, açılış sayfası ve ölçüm kurulur, küçük bütçeyle yayına çıkılır. Bütçe, başvuru sayısına değil nitelikli başvuruya bakılarak artırılır.',
  },
  sections: [
    {
      id: 'sartlar',
      title: 'Sağlık turizmi reklam verme şartları',
      intro: 'Kampanya açmadan önce aşağıdaki satırların hepsi tamam olmalıdır. Biri eksikse bütçe harcamak yerine önce onu çözün.',
      table: {
        head: ['Kontrol', 'Hazır sayılması için'],
        rows: [
          ['Yetki', 'Sağlık tesisinin veya aracı kuruluşun uluslararası sağlık turizmi yetki belgesi geçerli'],
          ['Hesap ve site', 'Yurt dışı tanıtımı için ayrı hesap ve site kullanılıyor'],
          ['Dil', 'Reklam ve açılan sayfa Türkçe dışında, hedef ülkenin dilinde'],
          ['Konum', 'Türkiye hedeflenmiyor ve hariç tutulan konumlara eklenmiş'],
          ['Hedef ülke', 'O ülkenin sağlık reklamı kuralları okunmuş'],
          ['Platform', 'Google veya Meta’nın sağlık politikası ve istenen onaylar kontrol edilmiş'],
          ['Metin', 'Tedavi sonucu vaadi, üstünlük iddiası ve hasta teşekkürü yok'],
        ],
      },
      outro: 'Belge sürecini [sağlık turizmi yetki belgesi](/saglik-turizmi-yetki-belgesi), kuralların ayrıntısını [sağlık turizmi reklam mevzuatı](/blog/saglik-turizmi-reklam-mevzuati-2026) rehberinde anlattık. Bu tablo genel bilgidir; emin olmadığınız metni hukuk danışmanınıza gösterin.',
    },
    {
      id: 'strateji',
      title: 'Sağlık turizmi reklam stratejisi nasıl planlanır?',
      intro: 'Sağlık turizminde reklam yapmak kampanya panelinden önce, bir sayfalık planla başlar.',
      steps: [
        ['Tek ülke ve tek tedavi seçin', 'Birden çok ülkeyi aynı kampanyaya koyarsanız dil, saat ve maliyet farkı birbirine karışır. Ekibinizin konuşabildiği dili ve en iyi anlattığınız tedaviyi seçin.'],
        ['Hastanın sorusunu yazın', 'Fiyatı mı, kaç gün kalacağını mı, işlemi kimin yapacağını mı merak ediyor? Reklam metni ve sayfa bu soruya cevap vermelidir.'],
        ['Açılış sayfasını hazırlayın', 'Reklamdaki tedaviyi, hekimi, tesisi, süreci ve iletişim yolunu tek sayfada toplayın. Genel ana sayfaya göndermeyin.'],
        ['Ölçümü kurun', 'Form, WhatsApp ve telefon başvurusunu ayrı ayrı sayın. Kendi deneme başvurunuzu gönderip kayda düştüğünü görün.'],
        ['Cevap düzenini belirleyin', 'Hangi dilde kimin cevap vereceğini ve mesai dışında ne olacağını yazın. Cevap verecek kimse yoksa reklamı açmayın.'],
        ['Küçük bütçeyle başlayın', 'İlk dönemin amacı hasta sayısı değil, hangi arama ve görselin işe yaradığını öğrenmektir.'],
      ],
    },
    {
      id: 'turler',
      title: 'Sağlık turizmi reklamları hangi türlerden oluşur?',
      intro: 'Türü platform değil, hastanın bulunduğu aşama belirler. Çoğu klinik bir veya iki türle başlar.',
      table: {
        head: ['Reklam türü', 'Kime ulaşır?', 'Ne zaman seçilir?'],
        rows: [
          ['Google arama reklamı', 'Tedaviyi veya kliniği o anda arayan kişi', 'Hedef dilde tedaviniz aranıyorsa ilk sırada'],
          ['Instagram ve Facebook reklamı', 'Henüz arama yapmayan kişi', 'Hekimi ve süreci tanıtmanız gerekiyorsa'],
          ['YouTube videosu', 'Tedaviyi araştıran veya hekimi tanımak isteyen kişi', 'Hedef dilde anlatım videonuz varsa'],
          ['Yeniden pazarlama', 'Sitenizi ziyaret etmiş kişi', 'Site yeterli ziyaret alıyorsa ve izin ayarları doğruysa'],
          ['Sektörel iş birliği tanıtımı', 'Aracı kuruluş ve kurumlar', 'Hastaya değil, iş ortağına ulaşmak istiyorsanız'],
        ],
      },
      outro: 'Yeniden pazarlamada hastalık veya tedavi bilgisine göre kitle oluşturmayın. Bütçenin türlere nasıl bölüneceğini [reklam bütçesi rehberinde](/blog/saglik-turizmi-reklam-butcesi-nasil-belirlenir) anlattık.',
    },
    {
      id: 'platform',
      title: 'Google Ads mi, Meta Ads mi?',
      intro: 'Hedef dilde tedaviniz aranıyorsa sağlık turizmi Google Ads kampanyası daha anlaşılır bir başlangıçtır, çünkü kişi ihtiyacını kendisi yazmıştır. Aranmıyor ya da hekimi tanıtmak gerekiyorsa sağlık turizmi Meta Ads tarafı öne çıkar.',
      table: {
        head: ['Soru', 'Google Ads', 'Meta Ads'],
        rows: [
          ['Kişi ne yapıyor?', 'Arıyor', 'Akışta geziniyor'],
          ['Ne hazırlamalısınız?', 'Arama terimleri, metin, açılış sayfası', 'Kısa video, görsel, form veya WhatsApp akışı'],
          ['En sık sorun', 'İlgisiz aramalara bütçe gitmesi', 'Çok form, az ulaşılabilen kişi'],
          ['İlk bakılacak yer', 'Arama terimleri raporu', 'Başvuruların kaçına ulaşıldığı'],
        ],
      },
      outro: 'İkisini ilk günden birlikte açmak zorunda değilsiniz. Bütçe küçükse bir platformla öğrenip diğerini sonra ekleyin. Meta tarafını bir ajansa bırakacaksanız [sağlık turizmi Meta reklamları](/saglik-turizmi-meta-reklamlari) sayfasında kapsamı görebilirsiniz.',
    },
    {
      id: 'google-ads',
      title: 'Google Ads kampanyası nasıl kurulur?',
      intro: '“Hair” veya “dentist” gibi tek kelimeler bilgi arayanı, iş arayanı ve öğrenciyi de getirir. Tedaviyi ve yeri birlikte anlatan aramalarla başlayın: “hair transplant in Istanbul” veya “dental implants Turkey” gibi.',
      table: {
        head: ['Eşleme türü', 'Yazımı', 'Ne yapar?', 'Ne zaman kullanılır?'],
        rows: [
          ['Tam', '[dental implants turkey]', 'Aynı anlama gelen aramalarda çıkar', 'Başlangıçta, bütçe darsa'],
          ['Sıralı', '"hair transplant in istanbul"', 'Bu anlamı içeren daha uzun aramalarda da çıkar', 'Yeni arama terimi bulmak için'],
          ['Geniş', 'hair transplant turkey', 'İlgili gördüğü çok sayıda aramada çıkar', 'Dönüşüm ölçümü oturduktan sonra'],
          ['Negatif', 'jobs, salary, course', 'Bu kelimeyi içeren aramalarda reklamı göstermez', 'İlk günden itibaren'],
        ],
      },
      outro: 'İlk hafta arama terimleri raporuna sık bakın ve ilgisiz kelimeleri negatif listeye ekleyin. Listeyi körlemesine kopyalamayın: “cost” kelimesini dışlarsanız karar aşamasındaki kişiyi de kaybedebilirsiniz. Ayrıntılar [anahtar kelime ve negatif kelime rehberindedir](/blog/saglik-turizmi-google-ads-anahtar-kelime-secimi). Adım adım kurulum için [sağlık turizmi için Google Ads](/blog/saglik-turizmi-icin-google-ads-nasil-yapilir) yazısına bakın.',
    },
    {
      id: 'meta-ads',
      title: 'Meta’da sağlık turizmi reklamı nasıl yapılır?',
      image: { name: 'aesthetic_case_visual', width: 1200, height: 896, alt: 'Estetik klinik ekibi dijital masada tedavi planı üzerinde çalışıyor', caption: 'Hekimi ve süreci gösteren görseller, yalnız sonucu gösterenlerden daha çok bilgi verir.' },
      items: [
        ['Hedefleme', 'Ülke, dil ve yaş aralığıyla başlayın. Kişinin bir hastalığı veya kusuru olduğunu ima eden cümle kullanmayın; bu tür metinler reddedilebilir.'],
        ['Görsel ve video', 'Hekimin bir soruyu cevapladığı kısa video iyi bir başlangıçtır. Hasta görüntüsünü yalnız yazılı izinle ve ilgili kurallar uygunsa kullanın.'],
        ['Hasta listesi yüklemeyin', 'Eski hasta telefonlarını veya e-postalarını benzer kitle oluşturmak için reklam platformuna yüklemek sağlık verisi açısından ciddi risktir. Hukuki görüş ve açık rıza olmadan yapmayın.'],
        ['Form veya WhatsApp', 'Form daha düzenli kayıt verir, WhatsApp konuşmayı hızlı başlatır. Hangisini seçerseniz seçin, başvurunun kaynağını kaydedin.'],
      ],
      outro: 'Instagram tarafının ayrıntıları için [Instagram reklamları nasıl verilir](/blog/saglik-turizmi-icin-instagram-reklamlari-nasil-verilir) yazısını okuyabilirsiniz.',
    },
    {
      id: 'form',
      title: 'Başvuru formunda ne sorulmalı?',
      intro: 'Form, tıbbi değerlendirme yeri değildir. Kişiye ulaşmanıza yetecek kadar bilgi isteyin.',
      bullets: [
        'Ad, telefon veya WhatsApp numarası ve ülke.',
        'İlgilendiği tedavi: yalnız kendi sitenizdeki formda. Meta, önceden izin almadan reklam formunda sağlık bilgisi sorulmasına izin vermez; orada tedaviyi reklamın konusu belirler.',
        'Hangi dilde ve günün hangi saatinde aranmak istediği.',
        'Aydınlatma metni ve gerekli onay kutuları.',
        'Röntgen, fotoğraf ve hastalık geçmişini ilk formda istemeyin; bunları sağlık ekibi güvenli bir yoldan alsın.',
      ],
    },
    {
      id: 'butce-olcum',
      title: 'Bütçe, CRM ve dönüşüm ölçümü',
      intro: 'Tek bir doğru sağlık turizmi reklam bütçesi yoktur. Kapasitenizden geriye doğru hesaplayın: kaç hasta kabul edebilirsiniz, bunun için kaç nitelikli başvuru gerekir, bir başvuruya ne kadar ödeyebilirsiniz?',
      table: {
        head: ['Ölçü', 'Nasıl hesaplanır?', 'Ne anlatır?'],
        rows: [
          ['Başvuru maliyeti', 'Reklam harcaması ÷ başvuru sayısı', 'Reklamın ilgi çekip çekmediğini'],
          ['Ulaşma oranı', 'Ulaşılan kişi ÷ başvuru sayısı', 'Formun ve cevap düzeninin durumunu'],
          ['Nitelikli başvuru maliyeti', 'Reklam harcaması ÷ nitelikli başvuru', 'Bütçenin doğru kişilere gidip gitmediğini'],
          ['Hasta başına medya maliyeti', 'Reklam harcaması ÷ tedavi olan hasta', 'Reklamın iş sonucunu'],
        ],
      },
      outro: 'Bu tabloyu doldurabilmek için her başvurunun kaynağı ve son durumu tek kayıtta durmalıdır. Bunu bir [sağlık turizmi CRM yazılımı](/hizmetler/saglik-turizmi-crm-yazilimi) ile yapabilirsiniz; başlangıçta düzenli tutulan bir tablo da iş görür. Hesaplama örnekleri [reklam bütçesi rehberinde](/blog/saglik-turizmi-reklam-butcesi-nasil-belirlenir).',
    },
    {
      id: 'neden-calismiyor',
      title: 'Sağlık turizmi reklamları neden çalışmıyor?',
      intro: 'Sorunu reklam panelinde aramadan önce başvurunun nerede durduğuna bakın.',
      table: {
        head: ['Gördüğünüz', 'Olası neden', 'İlk yapılacak'],
        rows: [
          ['Reklam gösterilmiyor', 'Onay, politika veya bütçe sorunu', 'Reklam durumunu ve hesap uyarılarını okuyun'],
          ['Tıklama var, başvuru yok', 'Sayfa reklamdaki sorunun cevabını vermiyor', 'Sayfayı telefondan, hedef dilde baştan sona deneyin'],
          ['Başvuru var, ulaşılamıyor', 'Yanlış saat, geç cevap veya özensiz form', 'Aranma saati sorusunu ekleyin, ilk mesajı yazılı gönderin'],
          ['Görüşme var, hasta yok', 'Fiyat, güven veya takip sorunu', 'Kaybedilen başvuruların nedenini tek tek yazın'],
        ],
      },
    },
  ],
  faqTitle: 'Sık sorulan sorular',
  faq: [
    ['Yetki belgesi olmadan sağlık turizmi reklamı verilebilir mi?', 'Yönetmelik yurt dışına yönelik sponsorlu tanıtımı yetkili sağlık tesisi ve aracı kuruluşlar için mümkün kılar. Belgeniz yoksa önce belge sürecini tamamlayın.'],
    ['Türkiye’de yaşayan yabancılara reklam gösterebilir miyim?', 'Yurt dışı tanıtım istisnası Türkiye’yi hedeflemeyen tanıtım içindir. Dil farklı olsa da Türkiye konumunu hedeflemeyin ve bu konuda hukuki görüş alın.'],
    ['Reklam ne kadar sürede sonuç verir?', 'İlk tıklamalar reklam onaylanınca gelir. Hangi başvurunun hastaya dönüştüğünü görmek ise tedavinin karar süresine bağlıdır. Bu yüzden ilk ay hasta sayısına değil, nitelikli başvuruya bakın.'],
    ['Reklamı kendim mi yönetmeliyim, ajansla mı çalışmalıyım?', 'Hedef dili bilen, rapora her hafta bakabilecek bir çalışanınız varsa küçük bir kampanyayı kendiniz yürütebilirsiniz. Birden çok ülke veya platform varsa ajans işi kolaylaştırır. Her iki durumda da hesaplar kurumunuzun adına açılmalıdır.'],
  ],
  sourcesTitle: 'Kaynaklar',
  sources: [
    ['Resmî Gazete, 12 Kasım 2025, sayı 33075: Sağlık hizmetlerinde tanıtım ve bilgilendirme yönetmeliği', 'https://www.resmigazete.gov.tr/eskiler/2025/11/20251112-2.htm'],
    ['Google Ads: Sağlık ve ilaç politikası', 'https://support.google.com/adspolicy/answer/176031'],
  ],
  related: {
    title: 'Uygulamayı bize bırakmak isterseniz',
    text: 'Bütün reklam platformları için [sağlık turizmi reklam yönetimi](/hizmetler/performans-pazarlama), yalnız arama için [sağlık turizmi Google Ads yönetimi](/saglik-turizmi-google-ads), yalnız Instagram ve Facebook için [Meta reklamları](/saglik-turizmi-meta-reklamlari) sayfasına bakabilirsiniz.',
  },
  cta: {
    title: 'İlk kampanyanızı birlikte planlayalım',
    text: 'Görüşmeye hedef ülkenizi, öncelikli tedavinizi ve varsa mevcut reklam raporunuzu getirmeniz yeterli.',
    button: 'Strateji görüşmesi planla',
  },
};

const EN = {
  guide: true, hasEnglish: true, lang: 'en',
  serviceName: 'Placing health tourism ads',
  serviceCategory: 'Guide',
  updated: '2026-12-30',
  title: 'How to Advertise Health Tourism: Step-by-Step Guide',
  description: 'How do you advertise health tourism? Authorisation check, country choice, Google Ads and Meta set-up, match types, form questions and measurement.',
  h1: 'How do you advertise health tourism?',
  lede: 'A practical guide for clinics and hospitals that accept patients from abroad. Follow the same order whether you run the ads yourself or work with an agency.',
  answer: {
    title: 'Short answer',
    text: 'Health tourism ads from Turkey are placed by a health facility or facilitator with international health tourism authorisation, in a language other than Turkish and without targeting Turkey. First check the authorisation and country rules. Then choose one country and one treatment, set up the landing page and measurement, and start with a small budget. Increase it based on qualified enquiries, not on the number of enquiries.',
  },
  sections: [
    {
      id: 'sartlar',
      title: 'What must be in place before you advertise?',
      intro: 'Every row below must be complete before you open a campaign. If one is missing, solve it before spending money.',
      table: {
        head: ['Check', 'Ready when'],
        rows: [
          ['Authorisation', 'The facility’s or facilitator’s international health tourism authorisation is valid'],
          ['Account and website', 'A separate account and website are used for promotion abroad'],
          ['Language', 'The ad and landing page are in the target country’s language, not Turkish'],
          ['Location', 'Turkey is not targeted and is added to excluded locations'],
          ['Target country', 'Its health advertising rules have been read'],
          ['Platform', 'Google’s or Meta’s health policy and required approvals have been checked'],
          ['Text', 'No promised results, claims of superiority or patient thanks'],
        ],
      },
      outro: 'The certificate process is in [health tourism authorisation](/saglik-turizmi-yetki-belgesi) and the rules are in [health tourism advertising law](/blog/saglik-turizmi-reklam-mevzuati-2026). This table is general information; show any text you are unsure about to your lawyer.',
    },
    {
      id: 'strateji',
      title: 'How do you plan a health tourism advertising strategy?',
      intro: 'It starts with a one-page plan, before the campaign panel.',
      steps: [
        ['Choose one country and one treatment', 'With several countries in one campaign, differences in language, time and cost become mixed. Pick a language your team speaks and the treatment you explain best.'],
        ['Write down the patient’s question', 'Do they want to know the price, how many days to stay or who performs the procedure? The ad and page must answer it.'],
        ['Prepare the landing page', 'Bring the advertised treatment, doctor, facility, process and contact route together on one page. Do not send people to a general home page.'],
        ['Set up measurement', 'Count form, WhatsApp and phone enquiries separately. Send a test enquiry and check that it is recorded.'],
        ['Decide who replies', 'Write down who answers in which language and what happens outside working hours. If nobody can reply, do not open the ad.'],
        ['Start with a small budget', 'The first period is for learning which searches and visuals work, not for patient numbers.'],
      ],
    },
    {
      id: 'turler',
      title: 'Which types of health tourism ads are there?',
      intro: 'Choose by how close the patient is to a decision, not by platform. One or two types are enough for most clinics at the start.',
      table: {
        head: ['Ad type', 'Who sees it?', 'When does it fit?'],
        rows: [
          ['Google search ads', 'Someone searching for the treatment right now', 'People already search for your treatment in that language'],
          ['Instagram and Facebook ads', 'Someone who has not searched yet', 'The doctor and the process need introducing'],
          ['YouTube video', 'Someone researching the treatment or the doctor', 'You have an explanatory video in the target language'],
          ['Remarketing', 'Someone who has visited your site', 'The site has enough visits and consent is set up correctly'],
          ['Trade promotion', 'Facilitators and institutions', 'You are looking for partners rather than patients'],
        ],
      },
      outro: 'Do not build remarketing audiences from health conditions or treatments. Our [budget guide](/blog/saglik-turizmi-reklam-butcesi-nasil-belirlenir) covers how to divide the spend.',
    },
    {
      id: 'platform',
      title: 'Google Ads or Meta Ads?',
      intro: 'If people search for your treatment in the target language, Google Ads is an easier start, because they have stated their need themselves. If they do not search, or you need to introduce the doctor, Meta Ads comes first.',
      table: {
        head: ['Question', 'Google Ads', 'Meta Ads'],
        rows: [
          ['What is the person doing?', 'Searching', 'Scrolling'],
          ['What must you prepare?', 'Search terms, text, landing page', 'Short video, image, form or WhatsApp flow'],
          ['Most common problem', 'Money spent on irrelevant searches', 'Many forms, few people reached'],
          ['Look here first', 'Search terms report', 'How many enquirers were reached'],
        ],
      },
      outro: 'You do not have to open both on day one. With a small budget, learn on one platform and add the other later. If you want an agency to run Meta, our [Meta Ads for medical tourism](/saglik-turizmi-meta-reklamlari) page shows the scope.',
    },
    {
      id: 'google-ads',
      title: 'How do you set up a Google Ads campaign?',
      intro: 'Single words such as “hair” or “dentist” also bring people looking for information, jobs or courses. Start with searches that name the treatment and place together, such as “hair transplant in Istanbul” or “dental implants Turkey”.',
      table: {
        head: ['Match type', 'Written as', 'What does it do?', 'When to use it'],
        rows: [
          ['Exact', '[dental implants turkey]', 'Shows for searches with the same meaning', 'At the start, if the budget is tight'],
          ['Phrase', '"hair transplant in istanbul"', 'Also shows for longer searches that include this meaning', 'To find new search terms'],
          ['Broad', 'hair transplant turkey', 'Shows for many searches it considers related', 'Once conversion tracking is stable'],
          ['Negative', 'jobs, salary, course', 'Stops the ad showing for searches with these words', 'From day one'],
        ],
      },
      outro: 'Check the search terms report often in the first week and add irrelevant words to the negative list. Do not copy lists blindly: excluding “cost” may lose people who are ready to decide. Details are in the [keyword and negative keyword guide](/blog/saglik-turizmi-google-ads-anahtar-kelime-secimi). For set-up steps, see [Google Ads for health tourism](/blog/saglik-turizmi-icin-google-ads-nasil-yapilir).',
    },
    {
      id: 'meta-ads',
      title: 'How do you advertise health tourism on Meta?',
      image: { name: 'aesthetic_case_visual', width: 1200, height: 896, alt: 'Aesthetic clinic team working on a treatment plan at a digital table', caption: 'Visuals that show the doctor and the process tell more than those that show only a result.' },
      items: [
        ['Targeting', 'Start with country, language and age range. Do not imply that the person has an illness or flaw; such texts may be rejected.'],
        ['Image and video', 'A short video of a doctor answering one question is a good start. Use patient images only with written consent and where the rules allow it.'],
        ['Do not upload patient lists', 'Uploading former patients’ phone numbers or e-mails to build similar audiences is a serious risk with health data. Do not do it without legal advice and explicit consent.'],
        ['Form or WhatsApp', 'Forms give tidier records; WhatsApp starts the conversation faster. Whichever you choose, record the source of the enquiry.'],
      ],
      outro: 'For Instagram details, read [how to run Instagram ads](/blog/saglik-turizmi-icin-instagram-reklamlari-nasil-verilir).',
    },
    {
      id: 'form',
      title: 'What should the enquiry form ask?',
      intro: 'A form is not the place for medical assessment. Ask only for what you need to reach the person.',
      bullets: [
        'Name, phone or WhatsApp number and country.',
        'The treatment they are interested in: only on your own website form. Without prior permission, Meta does not allow ad forms to ask for health information; there, the topic of the ad shows the treatment.',
        'Preferred language and time of day for a call.',
        'Privacy notice and the necessary consent boxes.',
        'Do not ask for X-rays, photos or medical history in the first form; the health team should collect them through a secure route.',
      ],
    },
    {
      id: 'butce-olcum',
      title: 'Budget, CRM and conversion tracking',
      intro: 'There is no single right budget. Work back from your capacity: how many patients can you accept, how many qualified enquiries does that take, and how much can you pay for each?',
      table: {
        head: ['Measure', 'How is it calculated?', 'What does it tell you?'],
        rows: [
          ['Cost per enquiry', 'Ad spend ÷ enquiries', 'Whether the ad attracts interest'],
          ['Contact rate', 'People reached ÷ enquiries', 'How well the form and replies work'],
          ['Cost per qualified enquiry', 'Ad spend ÷ qualified enquiries', 'Whether the money reaches the right people'],
          ['Media cost per patient', 'Ad spend ÷ patients treated', 'The business result of the ads'],
        ],
      },
      outro: 'To fill in this table, keep the source and latest status of each enquiry in one record. [Health tourism CRM software](/hizmetler/saglik-turizmi-crm-yazilimi) does this; a tidy spreadsheet also works at the start. Worked examples are in the [advertising budget guide](/blog/saglik-turizmi-reklam-butcesi-nasil-belirlenir).',
    },
    {
      id: 'neden-calismiyor',
      title: 'Why are health tourism ads not working?',
      intro: 'Before looking for the problem in the ad panel, see where enquiries stop.',
      table: {
        head: ['What you see', 'Possible cause', 'First step'],
        rows: [
          ['The ad is not showing', 'Approval, policy or budget problem', 'Read the ad status and account alerts'],
          ['Clicks but no enquiries', 'The page does not answer the question in the ad', 'Go through the page on a phone, in the target language'],
          ['Enquiries but no contact', 'Wrong time, late reply or a careless form', 'Ask for a preferred time and send the first message in writing'],
          ['Conversations but no patients', 'Price, trust or follow-up problem', 'Write down the reason for each lost enquiry'],
        ],
      },
    },
  ],
  faqTitle: 'Frequently asked questions',
  faq: [
    ['Can you advertise health tourism without authorisation?', 'The regulation allows sponsored promotion abroad for authorised facilities and facilitators. If you have no certificate, complete that process first.'],
    ['Can I show ads to foreigners living in Turkey?', 'The exception covers promotion that does not target Turkey. Even in another language, do not target Turkey, and take legal advice on this point.'],
    ['How soon do ads bring results?', 'The first clicks come once the ad is approved. Seeing which enquiries become patients depends on how long people take to decide. In the first month, look at qualified enquiries, not patient numbers.'],
    ['Should I run ads myself or use an agency?', 'If an employee knows the target language and can read reports weekly, you can run a small campaign yourself. With several countries or platforms, an agency makes it easier. In both cases, open the accounts in your organisation’s name.'],
  ],
  sourcesTitle: 'Sources',
  sources: [
    ['Official Gazette, 12 November 2025, no. 33075: Regulation on Promotion and Information in Health Services (Turkish)', 'https://www.resmigazete.gov.tr/eskiler/2025/11/20251112-2.htm'],
    ['Google Ads: healthcare and medicines policy', 'https://support.google.com/adspolicy/answer/176031'],
  ],
  related: {
    title: 'If you would like us to do it',
    text: 'See [performance marketing](/hizmetler/performans-pazarlama) for all platforms, [Google Ads management](/saglik-turizmi-google-ads) for search only, or [Meta ads](/saglik-turizmi-meta-reklamlari) for Instagram and Facebook.',
  },
  cta: {
    title: 'Let’s plan your first campaign together',
    text: 'Bring your target country, priority treatment and current ad report, if you have one.',
    button: 'Plan a strategy call',
  },
};

export const AD_HOWTO_GUIDES = [{ path: '/saglik-turizmi-reklami-nasil-verilir', tr: TR, en: EN }];
