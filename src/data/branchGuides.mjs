// Dört branş rehberinin tek kaynağı (TR ve EN); healthTourismGuides.mjs listesi üzerinden yayınlanır.
// Konu ayrımı: hizmet kapsamı branş sayfalarındadır (/dis-klinigi-reklam-ajansi, /sac-ekimi-reklam-ajansi, /plastik-cerrahi-reklam-ajansi, /tup-bebek-reklam-ajansi);
// burada kliniğin kendi uygulayacağı iş anlatılır. İngiltere reklam rehberleri ukGuides.mjs dosyasındadır.
// Dayanaklar 26.12.2026'da okundu: GDC, NHS, ISHRS, CDC, HFEA, Google yardım sayfaları, 2238 sayılı Kanun (madde 15 ve ek madde 1),
// 29135 sayılı Resmî Gazete (madde 4, 19 ve 24), SGB V § 27a ve ESchG § 1. Kaynağı belirtilmeyen düzenler Overseas önerisidir.

const G = 'https://developers.google.com/search/docs';
const PROFILE = 'https://support.google.com/business/answer/3038177';
const GDC = 'https://www.gdc-uk.org/standards-guidance/information-for-patients-public/going-abroad-for-dental-treatment';
const NHS_HAIR = 'https://www.nhs.uk/tests-and-treatments/cosmetic-procedures/cosmetic-surgery/hair-transplant/';
const NHS_ABROAD = 'https://www.nhs.uk/tests-and-treatments/cosmetic-procedures/advice/cosmetic-surgery-abroad/';
const NHS_IVF = 'https://www.nhs.uk/conditions/ivf/availability/';
const ISHRS_Q = 'https://ishrs.org/before-you-choose-a-surgeon/';
const ISHRS_CENSUS = 'https://ishrs.org/2025-practice-census-results/';
const CDC = 'https://wwwnc.cdc.gov/travel/page/medical-tourism';
const HFEA = 'https://www.hfea.gov.uk/treatments/explore-all-treatments/fertility-treatment-abroad/';
const LAW_2238 = 'https://www.mevzuat.gov.tr/mevzuat?MevzuatNo=2238&MevzuatTur=1&MevzuatTertip=5';
const IVF_REG = 'https://www.resmigazete.gov.tr/eskiler/2014/09/20140930-4.htm';
const SGB = 'https://www.gesetze-im-internet.de/sgb_5/__27a.html';
const ESCHG = 'https://www.gesetze-im-internet.de/eschg/__1.html';

const tr = { guide: true, hasEnglish: true, lang: 'tr', serviceCategory: 'Rehber', updated: '2026-12-26', faqTitle: 'Sık sorulan sorular', sourcesTitle: 'Kaynaklar' };
const en = { guide: true, hasEnglish: true, lang: 'en', serviceCategory: 'Guide', updated: '2026-12-26', faqTitle: 'Frequently asked questions', sourcesTitle: 'Sources' };

const DENTAL = {
  path: '/blog/dis-klinigi-seo-ve-geo-stratejisi',
  tr: {
    ...tr,
    serviceName: 'Diş kliniği SEO ve GEO stratejisi',
    title: 'Diş Kliniği SEO ve GEO Stratejisi Nasıl Kurulur?',
    description: 'Diş kliniği SEO ve GEO için hangi tedaviye sayfa açılır, fiyat nasıl yazılır, hekim profili ve yapay zekâ yanıtları nasıl kontrol edilir? Adım adım.',
    h1: 'Diş klinikleri için SEO ve GEO stratejisi nasıl kurulur?',
    lede: 'Yurt dışından hasta kabul eden diş klinikleri için uygulama rehberi. Kendi ekibinizle başlayabileceğiniz sırayla yazdık.',
    answer: {
      title: 'Kısa cevap',
      text: 'Kliniğin gerçekten sık yaptığı iki veya üç tedaviyle başlayın. Her tedaviye tek ana sayfa açın; sayfada kaç kez gelineceği, tedaviyi kimin yapacağı ve dönüşte sorun çıkarsa ne olacağı açıkça yazsın. Aynı bilgileri hekim profilinde ve Google İşletme Profili’nde de tutarlı tutun. Dental SEO ile diş kliniği ChatGPT görünürlüğü aynı temelden beslenir; yapay zekâ için ayrı bir site kurmak gerekmez.',
    },
    sections: [
      {
        id: 'hangi-tedavi',
        title: 'Hangi diş tedavileri için sayfa açılmalı?',
        intro: 'Kliniğin menüsündeki her işlem ayrı sayfa istemez. Hastanın seyahat etmeyi düşüneceği ve ekibinizin hedef dilde anlatabildiği tedaviler önce gelir.',
        table: {
          head: ['Sayfa', 'Hastanın kafasındaki soru', 'Sayfada mutlaka olsun'],
          rows: [
            ['İmplant', 'Kaç kez gelmem gerekecek?', 'Ziyaret sayısı, aradaki bekleme, uygun olmayabilecek kişiler'],
            ['Tam ağız tedavisi', 'Dişlerimi çektirmek zorunda mıyım?', 'Hekimin değerlendirdiği seçenekler ve muayenede değişebilecekler'],
            ['Kaplama ve gülüş tasarımı', 'Dişim ne kadar kesilecek?', 'Geri dönüşü olmayan adımlar, malzeme, yenileme ihtiyacı'],
            ['Dolgu, temizlik gibi işlemler', 'Bunun için uçmaya değer mi?', 'Ayrı ülke sayfası gerekmez; genel hizmet listesinde kalabilir'],
          ],
        },
        outro: 'Aynı metni “Londra’dan implant”, “Manchester’dan implant” diye çoğaltmayın. Google, benzer aramalar için açılan ve hepsi aynı yere çıkan sayfaları spam sayar.',
      },
      {
        id: 'hasta-sorulari',
        title: 'Diş hastasının soruları sayfaya nasıl yerleşir?',
        intro: 'İngiltere’nin diş hekimliği kurumu GDC, yurt dışında tedavi düşünen hastalara bir soru listesi veriyor. Bu liste aynı zamanda sayfanızın eksiklerini gösteren hazır bir kontrol listesidir.',
        table: {
          head: ['GDC’nin önerdiği soru', 'Cevabın yeri', 'Sık görülen eksik'],
          rows: [
            ['Tedaviyi kim yapacak, yeterliliği ne?', 'Tedavi sayfası ve hekim profili', '“Uzman kadromuz” yazıp isim vermemek'],
            ['İş garantili mi, süresi ne?', 'Tedavi sayfasında yazılı koşullar', 'Yalnız “ömür boyu garanti” demek'],
            ['Tekrar gelmem gerekirse uçak ve oteli kim öder?', 'Fiyat ve garanti bölümü', 'Soruyu hiç açmamak'],
            ['Sonradan kime danışırım?', 'Tedavi sonrası bölümü', 'Yalnız satış numarası vermek'],
            ['Şikâyet düzeniniz var mı?', 'İletişim veya hasta hakları sayfası', 'Yalnız yorum sitelerine yönlendirmek'],
          ],
        },
        outro: 'Bu cevapları klinik yönetimi ve hekim verir; metin yazarı tahmin etmez. İngiltere’ye özel hasta yolculuğunu [İngiltere’de diş hastasına ulaşma](/blog/ingilterede-dis-hastasina-nasil-ulasilir) rehberinde anlattık. Cevapların sayfadaki yerini [diş kliniği web sitesi](/hizmetler/web-sitesi-landing-page) hazırlarken birlikte planlıyoruz.',
      },
      {
        id: 'fiyat',
        title: 'Diş tedavisi fiyatı sitede yazılmalı mı?',
        intro: 'Hasta fiyatı mutlaka arar. Ama GDC’ye göre tedavi planı ve maliyet, bir diş hekiminin değerlendirmesinden sonra verilmelidir. İkisini birlikte karşılamanın yolu, kesin rakam yerine hesabın nasıl çıktığını anlatmaktır.',
        bullets: [
          'Ücreti değiştiren kalemleri yazın: görüntüleme, çekim, kemik desteği, geçici diş, malzeme, tekrar ziyaret.',
          'Neyin dahil olmadığını da yazın. Sonradan çıkan kalem, düşük fiyattan daha çok şikâyet üretir.',
          'Kesin planın muayenede değişebileceğini saklamayın.',
          'Türkiye’deki hastaya açık sayfalarda fiyat ve kampanya dili için önce hukuk danışmanınıza sorun; kurallar [diş hekimi reklam yasağı](/dis-hekimi-reklam-yasagi) rehberindedir.',
        ],
      },
      {
        id: 'hekim-ve-profil',
        title: 'Diş hekimi sayfası ve Google profili nasıl düzenlenir?',
        items: [
          ['Hekim sayfası', 'Ad, unvan, mezuniyet, uzmanlık alanı, konuştuğu diller ve klinikte yaptığı tedaviler. Uzmanlığı olmayan hekime uzman denmez.'],
          ['Klinik profili', 'Google İşletme Profili’nde klinik adı tabeladaki gibi yazılır. İsme “implant” veya “en iyi” gibi kelimeler eklenmez.'],
          ['Hekim profili', 'Google, hastanın doğrudan ulaşabildiği diş hekiminin ayrı profil açmasına izin verir. Birden çok hekim varsa profil adında yalnız hekimin adı bulunur; her uzmanlık için ayrı profil açılmaz.'],
          ['Tıbbi kontrol', 'Metni hangi hekimin okuduğunu ve hangi tarihte okuduğunu yazın. Okumadıysa isim koymayın.'],
        ],
        outro: 'Bilgilerin her yerde aynı durması için tek liste tutun. Yöntemi [klinik entity SEO](/blog/klinik-entity-seo-nedir) yazısında gösterdik.',
      },
      {
        id: 'yapay-zeka',
        title: 'Diş kliniği ChatGPT ve Google yapay zekâ yanıtlarında nasıl kontrol edilir?',
        intro: 'Yanıtlar kişiye ve güne göre değişir; tek ekran görüntüsü sonuç sayılmaz. Her ay aynı soruları, aynı dilde sorun ve yanıtı tarihiyle kaydedin.',
        steps: [
          ['Marka sorusu', '“[Klinik adı] hangi tedavileri yapıyor, hekimleri kim?” Yanlış tedavi veya eski hekim varsa not alın.'],
          ['Seçim sorusu', '“İstanbul’da implant yaptırırken kliniğe ne sormalıyım?” Yanıttaki soruların cevabı sitenizde var mı, bakın.'],
          ['Karşılaştırma sorusu', '“Köprü mü implant mı?” gibi sorularda hangi kaynakların gösterildiğini yazın. Kaynaklar size hangi bilginin eksik olduğunu söyler.'],
          ['Düzeltme', 'Hata sizin sitenizdeyse aynı hafta düzeltin. Başka sitedeyse kaynağa yazıp düzeltme isteyin.'],
        ],
        outro: 'Google, yapay zekâ özelliklerinde yer almak için özel dosya veya ek işaretleme gerekmediğini söylüyor. Genel yöntem [ChatGPT’de klinik nasıl görünür](/blog/chatgptde-klinik-nasil-gorunur) yazısındadır.',
      },
      {
        id: 'ilk-uc-ay',
        title: 'İlk üç ayda ne yapılmalı?',
        intro: 'Bizim önerdiğimiz sıra budur. Sıralama veya hasta sayısı sözü değildir.',
        steps: [
          ['Birinci ay', 'Eski tedavi sayfalarını listeleyin. Aynı tedaviyi anlatanlardan birini ana sayfa seçin, diğerlerini oraya yönlendirin.'],
          ['İkinci ay', 'Bir tedaviyi ve o tedaviyi yapan hekimin profilini baştan yazın. Hekim onayından sonra yayınlayın.'],
          ['Üçüncü ay', 'Search Console’da hangi soruların geldiğine bakın. Eksik cevabı yeni yazıyla değil, önce aynı sayfada tamamlayın.'],
        ],
        outro: 'Başarıyı ziyaretçi sayısıyla değil, röntgeni değerlendirilen ve randevu veren hasta sayısıyla ölçün. Bunun için başvuru kaynağının [CRM](/hizmetler/saglik-turizmi-crm-yazilimi) kaydına düşmesi gerekir.',
      },
    ],
    faq: [
      ['Diş kliniği için blog yazmak şart mı?', 'Hayır. Önce tedavi ve hekim sayfaları tamamlanmalıdır. Blog, tedavi sayfasına sığmayan gerçek bir hasta sorusu varsa işe yarar.'],
      ['Her ülke için ayrı diş sayfası gerekir mi?', 'Yalnız dil, seyahat planı, garanti koşulu veya hasta sorusu gerçekten değişiyorsa. Ülke adını değiştirmek yeni sayfa için yeterli değildir.'],
      ['Yapılandırılmış veri eklersek ChatGPT bizi önerir mi?', 'Böyle bir bağlantı kanıtlanmış değildir. İşaretleme, sayfada zaten görünen klinik ve hekim bilgisini arama motoruna düzenli aktarmaya yarar.'],
      ['Diş kliniği SEO çalışması ne kadar sürer?', 'Kesin süre veremeyiz. Sitenin geçmişi, rekabet ve hekim onayının hızı sonucu değiştirir. İlk aylarda doğru sayfanın doğru aramada görünmeye başlaması izlenir.'],
    ],
    sources: [
      ['GDC: yurt dışında diş tedavisi, hastalar için sorular (İngilizce)', GDC],
      ['Google İşletme Profili yönergeleri', PROFILE],
      ['Google: yapay zekâ özellikleri ve siteniz', `${G}/appearance/ai-features`],
      ['Google: spam politikaları', `${G}/essentials/spam-policies`],
      ['Google: yararlı ve güvenilir içerik', `${G}/fundamentals/creating-helpful-content`],
    ],
    related: {
      title: 'İlgili sayfalar',
      text: 'Reklam, başvuru süreci ve maliyet için [diş kliniği reklam ajansı](/dis-klinigi-reklam-ajansi) sayfasına, arama hizmetinin kapsamı için [sağlık turizmi SEO](/saglik-turizmi-seo) sayfasına, yapay zekâ yanıtlarının ölçümü için [sağlık turizmi GEO](/saglik-turizmi-geo) sayfasına bakın. Bu rehber genel bilgidir; tıbbi veya hukuki görüş yerine geçmez.',
    },
    cta: { title: 'İlk tedaviyi birlikte seçelim', text: 'Site adresinizi ve en sık yaptığınız üç tedaviyi gönderin. Hangi sayfadan başlanacağını konuşalım.', button: 'Ön Görüşme Al' },
  },
  en: {
    ...en,
    serviceName: 'SEO and GEO strategy for dental clinics',
    title: 'Dental Clinic SEO and GEO: How to Build a Strategy',
    description: 'Which dental treatments need a page, how to write about price, how to set up dentist profiles and how to check AI answers. A practical plan for clinics.',
    h1: 'How to build an SEO and GEO strategy for a dental clinic',
    lede: 'A working guide for dental clinics that treat patients from abroad, written in the order your own team can follow.',
    answer: {
      title: 'Short answer',
      text: 'Start with the two or three treatments your clinic performs most often. Give each one a single main page that states how many visits are needed, who will treat the patient and what happens if a problem appears after the trip home. Keep the same facts on the dentist’s profile and on Google Business Profile. Search and AI visibility rest on the same work; you do not need a separate website for AI.',
    },
    sections: [
      {
        id: 'hangi-tedavi',
        title: 'Which dental treatments need their own page?',
        intro: 'Not every item on the clinic’s menu does. Begin with treatments that patients would travel for and that your team can explain in their language.',
        table: {
          head: ['Page', 'What the patient wonders', 'What the page must include'],
          rows: [
            ['Implants', 'How many times do I have to come?', 'Number of visits, waiting time between them, who may not be suitable'],
            ['Full-mouth treatment', 'Do my teeth have to come out?', 'Options assessed by the dentist and what may change at the examination'],
            ['Veneers and smile makeovers', 'How much tooth will be removed?', 'Irreversible steps, materials, future replacement'],
            ['Fillings, cleaning and similar', 'Is this worth a flight?', 'No separate country page; the general service list is enough'],
          ],
        },
        outro: 'Do not copy one text for “implants from London” and “implants from Manchester”. Google treats pages made for similar searches that all lead to the same place as spam.',
      },
      {
        id: 'hasta-sorulari',
        title: 'How do patient questions fit into the page?',
        intro: 'The UK dental regulator, the GDC, gives patients a list of questions to ask before treatment abroad. It also works as a ready-made checklist for gaps on your page.',
        table: {
          head: ['Question suggested by the GDC', 'Where to answer it', 'Common gap'],
          rows: [
            ['Who will treat me and what are their qualifications?', 'Treatment page and dentist profile', 'Writing “our expert team” without names'],
            ['Is the work guaranteed, and for how long?', 'Written terms on the treatment page', 'Saying only “lifetime guarantee”'],
            ['Who pays for flights and hotel if I must return?', 'Price and guarantee section', 'Never raising the subject'],
            ['Who can I contact afterwards?', 'Aftercare section', 'Giving only a sales number'],
            ['Do you have a complaints system?', 'Contact or patient rights page', 'Pointing only to review sites'],
          ],
        },
        outro: 'Management and the dentist supply these answers; the copywriter does not guess. For the journey of patients in the UK, see [how to reach dental patients in the UK](/blog/ingilterede-dis-hastasina-nasil-ulasilir).',
      },
      {
        id: 'fiyat',
        title: 'Should a dental clinic publish prices?',
        intro: 'Patients will look for a price. According to the GDC, however, a treatment plan and cost estimate should follow an assessment by a qualified dentist. You can respect both by explaining how the cost is built instead of promising a final figure.',
        bullets: [
          'List what changes the cost: imaging, extractions, bone support, temporary teeth, materials, return visits.',
          'State what is not included. An unexpected extra causes more complaints than a higher price.',
          'Say openly that the plan may change at the examination.',
          'Pages open to patients in Türkiye follow local promotion rules. Ask your legal adviser before publishing prices or offers there; the rules are in our [health tourism advertising law](/blog/saglik-turizmi-reklam-mevzuati-2026) guide.',
        ],
      },
      {
        id: 'hekim-ve-profil',
        title: 'How should dentist pages and Google profiles be set up?',
        items: [
          ['Dentist page', 'Name, title, degree, specialty, languages and the treatments performed at the clinic. Do not call a dentist a specialist without the qualification.'],
          ['Clinic profile', 'On Google Business Profile, the clinic’s name matches its sign. Do not add words such as “implant” or “best”.'],
          ['Practitioner profile', 'Google lets a dentist whom patients can contact directly have a separate profile. Where several dentists work at one address, the profile carries only the dentist’s name, and nobody opens one profile per specialty.'],
          ['Clinical review', 'State which dentist read the text and when. If nobody did, do not add a name.'],
        ],
        outro: 'Keep one master list so that the facts match everywhere. We show the method in [clinic entity SEO](/blog/klinik-entity-seo-nedir).',
      },
      {
        id: 'yapay-zeka',
        title: 'How do you check a dental clinic in ChatGPT and Google’s AI answers?',
        intro: 'Answers vary by person and by day, so one screenshot proves little. Ask the same questions in the same language every month and record the answers with the date.',
        steps: [
          ['Brand question', '“Which treatments does [clinic name] offer and who are its dentists?” Note any wrong treatment or former dentist.'],
          ['Selection question', '“What should I ask a clinic before getting implants in Istanbul?” Check whether your website answers the points it raises.'],
          ['Comparison question', 'For questions such as “bridge or implant?”, write down the sources shown. They reveal which information you lack.'],
          ['Correction', 'If the error is on your website, fix it that week. If it is elsewhere, contact the source and request a correction.'],
        ],
        outro: 'Google says no special file or extra markup is needed to appear in its AI features. The general method is in [how a clinic appears in ChatGPT](/blog/chatgptde-klinik-nasil-gorunur).',
      },
      {
        id: 'ilk-uc-ay',
        title: 'What should happen in the first three months?',
        intro: 'This is the order we suggest. It is not a promise of rankings or patient numbers.',
        steps: [
          ['Month one', 'List the old treatment pages. Where several cover one treatment, choose the main page and redirect the others to it.'],
          ['Month two', 'Rewrite one treatment and the profile of the dentist who performs it. Publish after the dentist approves the text.'],
          ['Month three', 'Check which questions appear in Search Console. Complete the missing answer on the same page before writing a new article.'],
        ],
        outro: 'Judge the work by patients whose X-rays were assessed and who booked, not by visits. For that, each inquiry must reach the [CRM](/hizmetler/saglik-turizmi-crm-yazilimi) with its source.',
      },
    ],
    faq: [
      ['Does a dental clinic need a blog?', 'Not at first. Complete the treatment and dentist pages before anything else. An article helps when a real patient question does not fit on the treatment page.'],
      ['Do we need a separate dental page for each country?', 'Only when the language, travel plan, guarantee terms or patient questions truly differ. Changing the country name is not enough.'],
      ['Will structured data make ChatGPT recommend us?', 'No such link has been proven. Markup passes clinic and dentist details that already appear on the page to search engines in an orderly form.'],
      ['How long does dental SEO take?', 'We cannot give a fixed time. The site’s history, competition and the speed of clinical approval all matter. In the first months, watch whether the right page starts to appear for the right search.'],
    ],
    sources: [
      ['GDC: going abroad for dental treatment', GDC],
      ['Google Business Profile guidelines', PROFILE],
      ['Google: AI features and your website', `${G}/appearance/ai-features`],
      ['Google: spam policies', `${G}/essentials/spam-policies`],
      ['Google: helpful, reliable content', `${G}/fundamentals/creating-helpful-content`],
    ],
    related: {
      title: 'Related pages',
      text: 'For advertising, the inquiry process and costs, see [dental advertising agency](/dis-klinigi-reklam-ajansi). The scope of our search service is on the [health tourism SEO](/saglik-turizmi-seo) page; how we measure AI answers is on the [health tourism GEO](/saglik-turizmi-geo) page. This guide is general information, not medical or legal advice.',
    },
    cta: { title: 'Let’s choose the first treatment', text: 'Send us your website and the three treatments you perform most often. We will discuss which page to start with.', button: 'Request a Consultation' },
  },
};

const HAIR = {
  path: '/blog/sac-ekimi-seo-ve-geo-stratejisi',
  tr: {
    ...tr,
    serviceName: 'Saç ekimi SEO ve GEO stratejisi',
    title: 'Saç Ekimi SEO ve GEO: Klinikler İçin Strateji',
    description: 'Saç ekimi SEO ve GEO çalışmasında hangi sayfalar gerekir, iyileşme takvimi nasıl yazılır, ChatGPT kliniği nasıl anlatır? Kaynaklı ve sade bir plan.',
    h1: 'Saç ekimi klinikleri için SEO ve GEO stratejisi nasıl kurulur?',
    lede: 'Saç ekimi arayan kişi aylarca okur, onlarca klinik görür. Bu rehber, o süre boyunca sorusuna doğru cevap veren site olmanın yolunu anlatır.',
    answer: {
      title: 'Kısa cevap',
      text: 'Saç ekimi SEO çalışması dört sayfayla başlar: işlem ve yöntemler, ameliyatı yapan hekim, iyileşme takvimi, fiyatın neye göre değiştiği. Yeni yazılar bunlardan sonra gelir. GEO tarafında amaç, yapay zekâ araçlarının hekim adını, yöntemi ve adresi doğru söylemesidir. “İzsiz” ve “garantili” gibi sözler iki tarafta da güveni bozar.',
    },
    sections: [
      {
        id: 'sayfalar',
        title: 'Saç ekimi sitesinde hangi sayfalar gerekir?',
        table: {
          head: ['Sayfa', 'Cevapladığı soru', 'Birleştirilmesi gereken kopyalar'],
          rows: [
            ['Saç ekimi ana sayfası', 'Bu klinikte işlem nasıl yapılıyor, kime uygun?', 'Farklı adlarla açılmış genel saç ekimi yazıları'],
            ['Yöntem karşılaştırması', 'FUE ile FUT arasında ne fark var?', 'Her yöntemi “en iyisi” diye anlatan ayrı sayfalar'],
            ['Hekim', 'Ameliyatı kim yapacak?', 'İsimsiz “ekibimiz” sayfası'],
            ['İyileşme takvimi', 'Ne zaman işe dönerim, sonucu ne zaman görürüm?', '1. ay, 3. ay, 6. ay diye bölünmüş kısa yazılar'],
            ['Fiyat', 'Ücret neye göre değişiyor, neler dahil?', 'Her ülke için kopyalanmış paket sayfaları'],
          ],
        },
        outro: 'Sakal, kaş veya kadınlarda saç ekimi yapıyorsanız ve hekiminiz bunu ayrı anlatabiliyorsa yeni sayfa açın. Yapmadığınız işlem için sayfa açmayın. Sayfaları bizim kurmamızı isterseniz [klinik web sitesi tasarımı](/hizmetler/web-sitesi-landing-page) hizmetimize bakın.',
      },
      {
        id: 'iyilesme-takvimi',
        title: 'İyileşme takvimi neden en değerli sayfadır?',
        intro: 'Çünkü hasta bu bilgiyi ameliyattan önce de sonra da arar. Aşağıdaki süreler İngiltere sağlık sistemi NHS’nin yayımladığı genel bilgidir. Kendi takviminizi hekiminiz yazmalıdır.',
        table: {
          head: ['Zaman', 'NHS’nin verdiği genel bilgi', 'Sayfanızda cevaplayın'],
          rows: [
            ['İlk 2 hafta', 'Ekilen saç henüz sağlam değildir; işten 1–2 hafta izin gerekebilir', 'Uçuş, şapka, yıkama ve uyku soruları'],
            ['Birkaç hafta sonra', 'Ekilen saç çoğu zaman dökülür, sonra yeniden uzar', 'Bunun neden olduğu ve ne zaman aranacağınız'],
            ['Yaklaşık 4. ay', 'Yeni saç genellikle görünmeye başlar', 'Kontrol fotoğrafının nasıl gönderileceği'],
            ['10–18. ay', 'Tam sonuç bu aralıkta görülür', 'Son kontrol ve ikinci işlem kararı'],
          ],
        },
        outro: 'Bu sayfa hastanın “dökülüyor, bir sorun mu var?” mesajlarını da azaltabilir. Kontrol tarihlerini aynı takvimle [CRM](/hizmetler/saglik-turizmi-crm-yazilimi) kaydına girin.',
      },
      {
        id: 'hekim-guveni',
        title: 'Ameliyatı kimin yaptığı neden sayfanın başında olmalı?',
        intro: 'Uluslararası Saç Restorasyon Cerrahisi Derneği’nin (ISHRS) 2025 araştırmasında üyelerin yüzde 59’u bulunduğu şehirde yetkisiz kliniklerin olduğunu bildirdi. Düzeltme ameliyatlarının ortalama yüzde 10’u da daha önce böyle bir yerde yapılan işlemden kaynaklanıyordu. Bu rakamlar derneğin kendi üyelerinin beyanıdır ve Türkiye’ye özel değildir. Yine de hastanın neden çekindiğini gösterir.',
        bullets: [
          'Hekimin adını, eğitimini ve ameliyatın hangi adımlarını kendisinin yaptığını yazın.',
          'Ekipteki diğer kişilerin görevini de açıklayın. “Hekim gözetiminde” tek başına yeterli değildir.',
          'Günde kaç hasta kabul ettiğinizi söyleyebiliyorsanız söyleyin; abartmayın.',
          '“İzsiz” veya “işlemi tamamen robot yapıyor” demeyin. ISHRS iki iddiayı da yanlış ve abartılı buluyor.',
        ],
        outro: 'Reklam metnindeki sınırları [saç ekimi reklam ajansı](/sac-ekimi-reklam-ajansi) sayfasında ayrıca yazdık. Hangi aşamayı kimin yapabildiği [saç ekimi yönetmeliği](/sac-ekimi-yonetmeligi) rehberindedir.',
      },
      {
        id: 'gorseller',
        title: 'Saç ekimi fotoğrafları SEO için nasıl hazırlanır?',
        items: [
          ['Önce izin ve kural', 'Öncesi-sonrası görseli yayınlamadan önce [fotoğraf kurallarını](/blog/doktor-oncesi-sonrasi-fotograf) ve hastanın yazılı iznini kontrol edin.'],
          ['Aynı koşul', 'Işık, açı, saç uzunluğu ve ıslaklık aynı olsun. Fotoğrafın kaçıncı ayda çekildiğini yazın.'],
          ['Açıklama metni', 'Görselin altında ve alternatif metninde gördüğümüz şeyi yazın: “FUE sonrası 12. ay, ön saç çizgisi”. Anahtar kelime sıralamayın.'],
          ['Hız', 'Büyük fotoğrafları ekrandaki boyutuna göre küçültün. Telefonda geç açılan sayfa en çok görselden yavaşlar.'],
        ],
      },
      {
        id: 'geo-olcumu',
        title: 'Saç ekimi GEO ölçümü nasıl yapılır?',
        intro: 'ChatGPT, Gemini ve Perplexity’ye her ay aynı soruları hedef dilde sorun. Yanıtı, gösterilen kaynakları ve tarihi bir tabloya yazın.',
        table: {
          head: ['Soru türü', 'Örnek', 'Neyi kontrol ediyoruz?'],
          rows: [
            ['Klinik', '“[Klinik adı] saç ekimini kim yapıyor?”', 'Hekim adı ve görevi doğru mu?'],
            ['Güven', '“Türkiye’de saç ekimi kliniği nasıl seçilir?”', 'Sayılan ölçütleri sitemiz karşılıyor mu?'],
            ['Süreç', '“Saç ekiminden kaç gün sonra uçabilirim?”', 'Cevap hangi kaynaktan geliyor?'],
            ['Fiyat', '“Türkiye’de saç ekimi fiyatına ne dahil?”', 'Eski paket bilgimiz dolaşıyor mu?'],
          ],
        },
        outro: 'Yanlış bilgi görürseniz önce kendi sitenizdeki eski sayfayı arayın. Kayıt yöntemini [yapay zekâ görünürlük analizi](/blog/yapay-zeka-gorunurluk-analizi-nasil-yapilir) rehberinde adım adım verdik.',
      },
      {
        id: 'diller',
        title: 'Çok dilli saç ekimi sitesinde nereden başlanır?',
        intro: 'Tek dil ve dört ana sayfayla. Hastaya o dilde yanıt veremiyorsanız sayfayı da açmayın.',
        bullets: [
          'Her dil kendi adresinde dursun; hreflang bağlantısı karşılıklı kurulsun.',
          'Yöntem adını, para birimini ve ölçüleri hedef ülkedeki kullanıma göre yazın; kelime kelime çevirmeyin.',
          'Çeviriyi hem o dili konuşan biri hem de hekim okusun.',
          'İkinci dile, ilk dilden gelen başvuruların yanıtlandığını gördükten sonra geçin.',
        ],
        outro: 'Teknik kurulum için [hreflang rehberine](/blog/saglik-sitelerinde-hreflang-canonical), İngiltere’deki reklam kuralları için [İngiltere saç ekimi reklamı](/blog/ingiltere-sac-ekimi-reklam-stratejisi) rehberine bakın.',
      },
    ],
    faq: [
      ['Saç ekimi SEO ajansı ne yapmalı?', 'Önce mevcut sayfaları birleştirmeli, hekim bilgisini tamamlatmalı ve hangi başvurunun aramadan geldiğini ölçmelidir. Aylık yazı sayısı tek başına iyi bir teklif ölçütü değildir.'],
      ['Saç ekimi SEO mu, reklam mı önce gelir?', 'İkisi farklı iş görür. Reklam bugün karşılaştıran kişiyi getirir; arama sayfaları daha yavaş gelişir ama reklam durunca da kalır. Reklamı da taşıyacağı için önce ana sayfaları düzeltmek mantıklıdır.'],
      ['Greft hesaplama aracı koymalı mıyız?', 'Hekim değerlendirmesinin yerine geçecek kesin sayı veren bir araç önermiyoruz. Araç koyacaksanız sonucun tahmin olduğu ve kararı hekimin verdiği açıkça görünmelidir.'],
      ['ChatGPT’nin kliniğimizi önermesini sağlayabilir misiniz?', 'Hayır, bunu kimse garanti edemez. Doğru ve bulunabilir bilgi sağlanır, yanıtlar düzenli ölçülür, yanlışların kaynağı düzeltilir.'],
    ],
    sources: [
      ['NHS: saç ekimi ve iyileşme süreleri (İngilizce)', NHS_HAIR],
      ['ISHRS: ameliyattan önce sorulacak sorular (İngilizce)', ISHRS_Q],
      ['ISHRS: 2025 üye araştırması (İngilizce)', ISHRS_CENSUS],
      ['Google: yararlı ve güvenilir içerik', `${G}/fundamentals/creating-helpful-content`],
      ['Google: sayfaların dil sürümleri', `${G}/specialty/international/localized-versions`],
    ],
    related: {
      title: 'İlgili sayfalar',
      text: 'Bu işi bizimle yürütmek isterseniz kapsam [sağlık turizmi SEO](/saglik-turizmi-seo) ve [sağlık turizmi GEO](/saglik-turizmi-geo) sayfalarındadır. Bu rehber genel bilgidir; tıbbi görüş yerine geçmez.',
    },
    cta: { title: 'Dört ana sayfanıza birlikte bakalım', text: 'Site adresinizi gönderin. Hangi sayfanın eksik, hangisinin kopya olduğunu görüşmede gösterelim.', button: 'Ön Görüşme Al' },
  },
  en: {
    ...en,
    serviceName: 'SEO and GEO strategy for hair transplant clinics',
    title: 'Hair Transplant SEO and GEO: A Strategy for Clinics',
    description: 'Which pages a hair transplant clinic needs, how to write a recovery timeline and how to check what ChatGPT says about you. A clear, sourced plan.',
    h1: 'How to build an SEO and GEO strategy for a hair transplant clinic',
    lede: 'People considering a hair transplant read for months and see dozens of clinics. This guide shows how to be the website that answers them properly throughout.',
    answer: {
      title: 'Short answer',
      text: 'Begin with four pages: the procedure and its methods, the doctor who operates, the recovery timeline, and what the price depends on. New articles come later. For GEO, the goal is that AI tools state the doctor, method and address correctly. Words such as “scarless” and “guaranteed” damage trust in both places.',
    },
    sections: [
      {
        id: 'sayfalar',
        title: 'Which pages does a hair transplant website need?',
        table: {
          head: ['Page', 'Question it answers', 'Duplicates to merge'],
          rows: [
            ['Main hair transplant page', 'How is it done here and who is it for?', 'General articles published under different names'],
            ['Method comparison', 'What is the difference between FUE and FUT?', 'Separate pages that call every method “the best”'],
            ['Doctor', 'Who will operate?', 'An anonymous “our team” page'],
            ['Recovery timeline', 'When can I work again and see the result?', 'Thin posts split into month 1, month 3 and month 6'],
            ['Price', 'What does it depend on and include?', 'Package pages copied for each country'],
          ],
        },
        outro: 'Add a page for beard, eyebrow or female hair transplants if you perform them and your doctor can explain them separately. Do not publish pages for procedures you do not offer.',
      },
      {
        id: 'iyilesme-takvimi',
        title: 'Why is the recovery timeline your most valuable page?',
        intro: 'Because patients look for it both before and after surgery. The times below are general information published by the UK’s NHS. Your own doctor should write your timeline.',
        table: {
          head: ['Time', 'General information from the NHS', 'Answer on your page'],
          rows: [
            ['First 2 weeks', 'Grafts are not yet secure; 1 to 2 weeks off work may be needed', 'Flying, hats, washing and sleeping'],
            ['After a few weeks', 'Transplanted hair often falls out and later grows back', 'Why this happens and when to call you'],
            ['Around month 4', 'New hair usually starts to appear', 'How to send a check-up photo'],
            ['Months 10 to 18', 'The full result should be seen', 'Final check-up and any second procedure'],
          ],
        },
        outro: 'The page may also reduce worried “it is falling out” messages. Enter the check-up dates in the [CRM](/hizmetler/saglik-turizmi-crm-yazilimi) using the same timeline.',
      },
      {
        id: 'hekim-guveni',
        title: 'Why should the page open with who performs the surgery?',
        intro: 'In the 2025 census by the International Society of Hair Restoration Surgery (ISHRS), 59 per cent of members reported black-market clinics in their cities. On average, 10 per cent of repair cases followed a procedure at such a clinic. These figures are reported by the society’s own members and are not specific to Türkiye, but they explain why patients are cautious.',
        bullets: [
          'Give the doctor’s name, training and the steps the doctor performs personally.',
          'Explain what the other team members do. “Under medical supervision” is not enough.',
          'State how many patients you accept per day if you can do so truthfully.',
          'Do not write “scarless” or “performed entirely by a robot”. The ISHRS calls both claims false and exaggerated.',
        ],
        outro: 'We cover the limits of advertising copy separately on the [hair transplant advertising agency](/sac-ekimi-reklam-ajansi) page.',
      },
      {
        id: 'gorseller',
        title: 'How should hair transplant photos be prepared for search?',
        items: [
          ['Permission and rules first', 'Before publishing before-and-after images, check the [photo rules](/blog/doktor-oncesi-sonrasi-fotograf) and obtain the patient’s written permission.'],
          ['Same conditions', 'Keep light, angle, hair length and wetness the same. State the month in which each photo was taken.'],
          ['Description', 'In the caption and alternative text, describe what is visible: “front hairline, 12 months after FUE”. Do not list keywords.'],
          ['Speed', 'Resize large photos to the size shown on screen. Images are the usual reason such pages open slowly on phones.'],
        ],
      },
      {
        id: 'geo-olcumu',
        title: 'How do you measure GEO for a hair transplant clinic?',
        intro: 'Ask ChatGPT, Gemini and Perplexity the same questions every month in the patient’s language. Record the answer, the sources shown and the date.',
        table: {
          head: ['Question type', 'Example', 'What we check'],
          rows: [
            ['Clinic', '“Who performs hair transplants at [clinic name]?”', 'Is the doctor’s name and role correct?'],
            ['Trust', '“How do I choose a hair transplant clinic in Türkiye?”', 'Does our site meet the criteria listed?'],
            ['Process', '“How soon can I fly after a hair transplant?”', 'Which source does the answer use?'],
            ['Price', '“What does a hair transplant price in Türkiye include?”', 'Is an old package of ours still circulating?'],
          ],
        },
        outro: 'If you see an error, look for an outdated page on your own site first. The recording method is explained step by step in the [AI visibility analysis](/blog/yapay-zeka-gorunurluk-analizi-nasil-yapilir) guide.',
      },
      {
        id: 'diller',
        title: 'Where should a multilingual hair transplant website start?',
        intro: 'With one language and the four main pages. If you cannot reply to patients in a language, do not publish pages in it.',
        bullets: [
          'Give each language its own address and link the versions both ways with hreflang.',
          'Use the method names, currency and units that people in the target country use; do not translate word for word.',
          'Have both a speaker of the language and the doctor read the text.',
          'Add a second language after inquiries in the first are being answered.',
        ],
        outro: 'For the technical setup, see the [hreflang guide](/blog/saglik-sitelerinde-hreflang-canonical). UK advertising rules are in [hair transplant advertising in the UK](/blog/ingiltere-sac-ekimi-reklam-stratejisi).',
      },
    ],
    faq: [
      ['What should a hair transplant SEO agency do first?', 'It should merge duplicate pages, complete the doctor’s details and measure which inquiries come from search. The number of articles per month alone is a poor way to judge a proposal.'],
      ['Should SEO or advertising come first?', 'They do different jobs. Ads bring people who are comparing clinics today; search pages grow more slowly but remain when ads stop. Fix the main pages first, since the ads will use them too.'],
      ['Should we add a graft calculator?', 'We do not suggest a tool that gives a definite number in place of a medical assessment. If you add one, make it clear that the result is an estimate and that the doctor decides.'],
      ['Can you make ChatGPT recommend our clinic?', 'No, and nobody can guarantee it. You can publish accurate information that is easy to find, check the answers regularly and correct the source of errors.'],
    ],
    sources: [
      ['NHS: hair transplant and recovery', NHS_HAIR],
      ['ISHRS: questions to ask before choosing a surgeon', ISHRS_Q],
      ['ISHRS: 2025 practice census', ISHRS_CENSUS],
      ['Google: helpful, reliable content', `${G}/fundamentals/creating-helpful-content`],
      ['Google: localized versions of pages', `${G}/specialty/international/localized-versions`],
    ],
    related: {
      title: 'Related pages',
      text: 'If you want us to run this work, its scope is on the [health tourism SEO](/saglik-turizmi-seo) and [health tourism GEO](/saglik-turizmi-geo) pages. This guide is general information, not medical advice.',
    },
    cta: { title: 'Let’s review your four main pages', text: 'Send us your website. We will show you which page is missing and which one is a duplicate.', button: 'Request a Consultation' },
  },
};

const SURGERY = {
  path: '/blog/estetik-ameliyat-sayfasi-nasil-olmali',
  tr: {
    ...tr,
    serviceName: 'Estetik ameliyat sayfası hazırlama',
    title: 'Estetik Ameliyat Sayfası Nasıl Olmalı? Klinik Rehberi',
    description: 'Yurt dışından hasta alan estetik cerrahi klinikleri için ameliyat sayfası: cerrah, risk, uçuş zamanı, fotoğraf, paket ve form bölümleri nasıl yazılır?',
    h1: 'Estetik ameliyat sayfası nasıl olmalı?',
    lede: 'Karın germe, meme veya liposuction sayfanız reklamdan gelen kişinin ilk durağıdır. Bu rehber sayfada nelerin, hangi sırayla duracağını gösterir.',
    answer: {
      title: 'Kısa cevap',
      text: 'İyi bir estetik ameliyat sayfası tek ameliyatı anlatır. Cerrahın adı, ameliyatın sınırları ve riskleri, Türkiye’de kaç gün kalınacağı ve dönüşten sonra kimin ilgileneceği ilk ekranlarda bulunur. Tatil paketi dili kullanılmaz. Form kısa tutulur, fotoğraf ilk adımda istenmez.',
    },
    sections: [
      {
        id: 'sayfa-sirasi',
        title: 'Sayfada hangi bölüm nerede durmalı?',
        intro: 'Sıra bizim önerimizdir. Soruları NHS’nin yurt dışında estetik ameliyat düşünen hastalara verdiği tavsiyelerle karşılaştırdık.',
        table: {
          head: ['Sıra', 'Bölüm', 'Hastanın aradığı cevap'],
          rows: [
            ['1', 'Ameliyatın adı ve kısa tanımı', 'Doğru sayfada mıyım?'],
            ['2', 'Ameliyatı yapan cerrah', 'Eğitimi ne, bu ameliyatı ne sıklıkta yapıyor?'],
            ['3', 'Kime uygun, kime uygun olmayabilir', 'Bana yapılabilir mi?'],
            ['4', 'Riskler ve ameliyatın sınırları', 'Ne ters gidebilir, neyi değiştirmez?'],
            ['5', 'Kalış ve uçuş planı', 'Ne zaman dönebilirim?'],
            ['6', 'Dönüş sonrası takip', 'Evde sorun yaşarsam kim ilgilenecek?'],
            ['7', 'Ücrete dahil olanlar', 'Ek ücret çıkar mı?'],
            ['8', 'Kısa form', 'Şimdi ne olacak?'],
          ],
        },
      },
      {
        id: 'cerrah-gorusmesi',
        title: 'Cerrahla görüşme sayfada nasıl anlatılmalı?',
        intro: 'NHS hastalara yalnız satış personeliyle görüşüp karar vermemelerini, tanışmadıkları cerrah için ödeme yapmamalarını ve ameliyattan önce cerrahla iki görüşme yapmalarını öneriyor. İngiltere’de iki görüşme arasında genellikle iki haftalık düşünme süresi bulunuyor.',
        bullets: [
          'Görüşmeyi kimin yapacağını yazın: “hasta danışmanı” ile “cerrah” ayrı kişilerdir.',
          'Görüntülü görüşmenin muayenenin yerini tutmadığını söyleyin.',
          'Muayenede ameliyattan vazgeçilirse ödemenin ne olacağını açıklayın.',
          '“Bugün kaparo verin, fiyat sabitlensin” gibi acele ettiren sözler kullanmayın.',
        ],
        outro: 'Cerrahın kişisel hesabı ile kurum sayfasının farkını [plastik cerrahi reklam ajansı](/plastik-cerrahi-reklam-ajansi) sayfasında anlattık.',
      },
      {
        id: 'ucus-zamani',
        title: 'Estetik ameliyattan sonra uçuş bilgisi nasıl yazılır?',
        intro: 'Resmî kurumların verdiği süreler aynı değildir. Bu yüzden sayfaya tek bir “dönüş günü” yazmak yerine en erken süreyi cerrahınıza onaylatın ve kişiye göre uzayabileceğini belirtin.',
        table: {
          head: ['Kaynak', 'Ameliyat', 'Uçmadan önce önerilen süre'],
          rows: [
            ['NHS', 'Meme ameliyatı, liposuction', '5–7 gün'],
            ['NHS', 'Yüz ameliyatları, karın germe', '7–10 gün'],
            ['CDC', 'Büyük ameliyatlar, özellikle göğüs bölgesi', '10–14 gün'],
          ],
        },
        outro: 'NHS ameliyattan hemen sonra tatil yapmanın gerçekçi olmadığını da yazıyor: dinlenmek gerekir, güneşlenmek, gezmek ve suya girmek uygun değildir. “Ameliyat ve deniz tatili” paketi bu bilgiyle çelişir.',
      },
      {
        id: 'risk-ve-fotograf',
        title: 'Risk ve fotoğraf bölümleri nasıl hazırlanır?',
        items: [
          ['Risk', 'En sık görülenleri ve acil belirtileri cerrah yazsın. “Risksiz”, “ağrısız” ve “kesin sonuç” kelimelerini silin.'],
          ['Ameliyatın sınırı', 'Neyi değiştirmediğini açıkça yazın. Beklentisi uymayan kişinin başvurmaması iyi bir sonuçtur.'],
          ['Fotoğraf', 'Yalnız kendi hastanıza ait, izinli ve aynı koşullarda çekilmiş görsel kullanın. Yayın yeri için [öncesi-sonrası fotoğraf kurallarına](/blog/doktor-oncesi-sonrasi-fotograf) bakın.'],
          ['Yapay görsel', 'Yapay zekâyla üretilmiş veya düzeltilmiş bir bedeni sonuç gibi göstermeyin.'],
        ],
      },
      {
        id: 'form',
        title: 'Başvuru formunda ne sorulmalı?',
        steps: [
          ['İlk form', 'Ad, ülke, dil, düşünülen ameliyat, uygun dönem ve iletişim izni. Kilo, hastalık ve fotoğraf istemeyin.'],
          ['İkinci adım', 'Kişiye verisinin nasıl kullanılacağını anlatın, açık izin alın ve belgeleri güvenli bir yoldan isteyin.'],
          ['Cerrah cevabı', 'Uygun, uygun değil veya ek tetkik gerekli. Temsilci bu cevabı kendi yorumuyla değiştirmez.'],
          ['Yazılı plan', 'Kalış süresi, kontrol günleri, dahil olmayan kalemler ve dönüşte aranacak kişi tek belgede gönderilir.'],
        ],
        outro: 'Formun hangi alanlarının başvuruyu azalttığını tahmin etmeyin, ölçün. Genel düzen [sağlık turizmi landing page](/blog/saglik-turizmi-landing-page-nasil-olmali) rehberindedir. Siteyi baştan kuracaksanız [klinik web sitesi tasarımı](/hizmetler/web-sitesi-landing-page) sayfasında kapsamı yazdık.',
      },
      {
        id: 'kontrol-listesi',
        title: 'Yayından önce son kontrol',
        bullets: [
          'Sayfa yalnız bir ameliyatı anlatıyor.',
          'Cerrahın adı ve unvanı diplomasındaki uzmanlıkla aynı.',
          'Kalış ve uçuş süresini cerrah onayladı, onay tarihi kayıtlı.',
          'Dönüş sonrası aranacak kişi ve saatleri yazıyor.',
          'Garanti, indirim baskısı ve başka klinikle karşılaştırma yok.',
          'Sayfa telefonda hızlı açılıyor, form telefonda doldurulabiliyor.',
          'Reklam yalnız yetki belgesi kapsamında ve yurt dışına yönelik.',
        ],
        outro: 'Reklam tarafındaki kurallar için [sağlık turizmi reklam mevzuatı](/blog/saglik-turizmi-reklam-mevzuati-2026) rehberini okuyun.',
      },
    ],
    faq: [
      ['Birden fazla estetik ameliyatı aynı sayfada anlatabilir miyiz?', 'Birlikte yapılan ameliyatlar için ayrı ve açık bir sayfa olabilir. Ama her ameliyatın kendi riskleri, kalış süresi ve iyileşmesi ayrı yazılmalıdır.'],
      ['Riskleri yazmak başvuruyu azaltır mı?', 'Bazı kişiler vazgeçebilir. Kalanlar ne beklediğini bilerek gelir ve cerrahın zamanı daha iyi kullanılır. Etkisini kendi sayfanızda uygun başvuru oranıyla ölçün.'],
      ['Sayfaya paket fiyat koyabilir miyiz?', 'Neyin dahil olduğu ve cerrah değerlendirmesiyle değişebileceği yazmadan koymayın. Fiyat ve kampanya dili için hukuk danışmanınızın görüşünü alın.'],
      ['Burun ve yüz germe için de aynı düzen geçerli mi?', 'Sıra aynıdır, içerik değişir. Yüz ameliyatlarına özel noktaları [yüz cerrahisi reklam ajansı](/yuz-cerrahisi-reklam-ajansi) sayfasında yazdık.'],
    ],
    sources: [
      ['NHS: yurt dışında estetik ameliyat (İngilizce)', NHS_ABROAD],
      ['CDC: medikal turizm ve riskleri (İngilizce)', CDC],
      ['Google: yararlı ve güvenilir içerik', `${G}/fundamentals/creating-helpful-content`],
    ],
    related: {
      title: 'İlgili sayfalar',
      text: 'Sayfayı sizin için hazırlamamızı isterseniz [sağlık turizmi web sitesi](/saglik-turizmi-web-sitesi) ve [plastik cerrahi reklam ajansı](/plastik-cerrahi-reklam-ajansi) sayfalarından başlayın. Bu rehber genel bilgidir; uçuş ve iyileşme kararını cerrah verir.',
    },
    cta: { title: 'Bir ameliyat sayfanızı birlikte okuyalım', text: 'En çok başvuru aldığınız ameliyatın sayfasını gönderin. Eksik cevapları görüşmede tek tek gösterelim.', button: 'Ön Görüşme Al' },
  },
  en: {
    ...en,
    serviceName: 'Writing a cosmetic surgery page',
    title: 'What Should a Cosmetic Surgery Page Include?',
    description: 'For cosmetic surgery clinics that treat patients from abroad: how to present the surgeon, risks, flight timing, photos, fees and the inquiry form.',
    h1: 'What should a cosmetic surgery page include?',
    lede: 'Your tummy tuck, breast or liposuction page is the first stop for someone who clicks an ad. This guide shows what belongs on it and in what order.',
    answer: {
      title: 'Short answer',
      text: 'A good page explains one operation. The surgeon’s name, the limits and risks of the procedure, the length of stay and who provides care after the trip home all appear early. It does not sound like a holiday package. The form is short and does not ask for photos at the first step.',
    },
    sections: [
      {
        id: 'sayfa-sirasi',
        title: 'What goes where on the page?',
        intro: 'The order is our suggestion. We checked the questions against the advice the UK’s NHS gives to people considering cosmetic surgery abroad.',
        table: {
          head: ['Order', 'Section', 'Answer the patient wants'],
          rows: [
            ['1', 'Name and short description of the operation', 'Am I on the right page?'],
            ['2', 'The surgeon who operates', 'What is their training and how often do they do this?'],
            ['3', 'Who it suits and who it may not', 'Could I have it?'],
            ['4', 'Risks and limits', 'What can go wrong and what will not change?'],
            ['5', 'Stay and flight plan', 'When can I go home?'],
            ['6', 'Care after returning', 'Who helps if I have a problem at home?'],
            ['7', 'What the fee includes', 'Are there extra costs?'],
            ['8', 'Short form', 'What happens next?'],
          ],
        },
      },
      {
        id: 'cerrah-gorusmesi',
        title: 'How should the page describe the surgeon consultation?',
        intro: 'The NHS advises patients not to decide after meeting only sales staff, not to pay for a surgeon they have not met, and to have two consultations with the surgeon before surgery. In the UK there is normally a two-week cooling-off period.',
        bullets: [
          'State who holds the consultation. A patient adviser and a surgeon are different people.',
          'Say that a video call does not replace a physical examination.',
          'Explain what happens to the payment if surgery is ruled out at the examination.',
          'Avoid pressure such as “pay a deposit today to lock the price”.',
        ],
        outro: 'We explain the difference between a surgeon’s personal account and the clinic’s page in [plastic surgery advertising agency](/plastik-cerrahi-reklam-ajansi).',
      },
      {
        id: 'ucus-zamani',
        title: 'How do you write about flying after cosmetic surgery?',
        intro: 'Official bodies do not all give the same times. Instead of one “return day”, publish the earliest time your surgeon approves and state that it may be longer for some patients.',
        table: {
          head: ['Source', 'Operation', 'Suggested wait before flying'],
          rows: [
            ['NHS', 'Breast surgery, liposuction', '5 to 7 days'],
            ['NHS', 'Facial procedures, tummy tuck', '7 to 10 days'],
            ['CDC', 'Major surgery, particularly of the chest', '10 to 14 days'],
          ],
        },
        outro: 'The NHS also says a holiday straight after surgery is unrealistic: patients need rest and should not sunbathe, sightsee or go in the water. A “surgery and beach” package contradicts that advice.',
      },
      {
        id: 'risk-ve-fotograf',
        title: 'How should you prepare the risk and photo sections?',
        items: [
          ['Risks', 'Have the surgeon write the most common ones and the emergency signs. Remove “risk-free”, “painless” and “guaranteed result”.'],
          ['Limits', 'State clearly what the operation will not change. It is a good outcome when someone with the wrong expectations does not apply.'],
          ['Photos', 'Use only images of your own patients, taken with permission and under the same conditions. For where they may appear, see the [before-and-after photo rules](/blog/doktor-oncesi-sonrasi-fotograf).'],
          ['Artificial images', 'Do not present a body created or altered by AI as a result.'],
        ],
      },
      {
        id: 'form',
        title: 'What should the inquiry form ask?',
        steps: [
          ['First form', 'Name, country, language, operation of interest, preferred period and permission to contact. Do not ask for weight, illnesses or photos.'],
          ['Second step', 'Explain how the data will be used, obtain clear consent and request documents through a secure channel.'],
          ['Surgeon’s answer', 'Suitable, not suitable or more tests needed. The coordinator does not reinterpret it.'],
          ['Written plan', 'Send the length of stay, check-up days, exclusions and the contact after returning home in one document.'],
        ],
        outro: 'Measure which fields reduce inquiries instead of guessing. The general layout is in our [health tourism landing page](/blog/saglik-turizmi-landing-page-nasil-olmali) guide.',
      },
      {
        id: 'kontrol-listesi',
        title: 'Final check before publishing',
        bullets: [
          'The page covers one operation.',
          'The surgeon’s name and title match the specialty on their diploma.',
          'The surgeon approved the stay and flight times, and the date is on record.',
          'The contact after returning home and their hours are stated.',
          'There is no guarantee, discount pressure or comparison with another clinic.',
          'The page opens quickly on a phone and the form can be completed there.',
          'Advertising runs only under the health tourism authorisation and targets people abroad.',
        ],
        outro: 'For advertising rules in Türkiye, read the [health tourism advertising law](/blog/saglik-turizmi-reklam-mevzuati-2026) guide.',
      },
    ],
    faq: [
      ['Can one page cover several operations?', 'Operations performed together can have a separate, clear page. The risks, length of stay and recovery of each must still be stated.'],
      ['Will writing about risks reduce inquiries?', 'Some people may decide against it. Those who remain know what to expect, and the surgeon’s time is better used. Measure the effect on your own page by the share of suitable inquiries.'],
      ['Can we publish a package price?', 'Not without stating what it includes and that the surgeon’s assessment may change it. Ask your legal adviser about price and offer wording.'],
      ['Does the same layout work for rhinoplasty and facelifts?', 'The order is the same but the content changes. Points specific to the face are on our [facial surgery advertising](/yuz-cerrahisi-reklam-ajansi) page.'],
    ],
    sources: [
      ['NHS: cosmetic surgery abroad', NHS_ABROAD],
      ['CDC: medical tourism and its risks', CDC],
      ['Google: helpful, reliable content', `${G}/fundamentals/creating-helpful-content`],
    ],
    related: {
      title: 'Related pages',
      text: 'If you want us to prepare the page, start with [health tourism websites](/saglik-turizmi-web-sitesi) and [plastic surgery advertising](/plastik-cerrahi-reklam-ajansi). This guide is general information; the surgeon decides on flying and recovery.',
    },
    cta: { title: 'Let’s read one of your pages together', text: 'Send us the page for the operation that brings you the most inquiries. We will show you which answers are missing.', button: 'Request a Consultation' },
  },
};

const IVF = {
  path: '/blog/tup-bebek-hedef-ulke-arastirmasi',
  tr: {
    ...tr,
    serviceName: 'Tüp bebek hedef ülke araştırması',
    title: 'Tüp Bebek Merkezi İçin Hedef Ülke Araştırması',
    description: 'Tüp bebek merkezleri hedef ülkeyi nasıl araştırır? Türkiye’deki evlilik ve donör kuralı, Almanya ve İngiltere örneği, kontrol tablosu ve reklam sınırı.',
    h1: 'Tüp bebek merkezleri hedef ülkeyi nasıl araştırmalı?',
    lede: 'Tüp bebekte ülke seçimi önce hukuk, sonra talep işidir. Bu rehber merkez yöneticileri için hangi soruların hangi sırayla sorulacağını anlatır.',
    answer: {
      title: 'Kısa cevap',
      text: 'Önce Türkiye’de kimi tedavi edebileceğinize bakın: yalnız evli çiftler, yalnız kendi üreme hücreleriyle. Sonra hedef ülkede bu çiftlerin tedaviye evinde nasıl ulaştığını, sigortanın neyi karşıladığını ve merkeze kaç kez gelebileceklerini araştırın. Donör arayan kişilerin çok olduğu ülke, Türkiye’deki bir merkez için uygun pazar demek değildir. Ücretli reklam için ayrıca yazılı hukuki görüş gerekir.',
    },
    sections: [
      {
        id: 'turkiye-siniri',
        title: 'Araştırmaya neden Türkiye’deki kuraldan başlanır?',
        intro: 'Çünkü kural, hangi başvuruyu kabul edebileceğinizi baştan belirler. 2238 sayılı Organ ve Doku Kanunu’nun ek 1. maddesi tüp bebeği yalnız evli eşler arasında kabul eder.',
        table: {
          head: ['Konu', 'Kural', 'Ülke araştırmasına etkisi'],
          rows: [
            ['Evlilik', 'Tedavi yalnız evli eşlere uygulanır', 'Evlilik belgesinin çevirisi ve onayı sürece girer'],
            ['Donör', 'Başkasına ait yumurta, sperm veya embriyo kullanmak yasaktır', 'Donör tedavisi arayanlar hedef kitle değildir'],
            ['Taşıyıcı annelik', 'Yasaktır', 'Bu aramalar için içerik üretilmez'],
            ['Aracılık ve yönlendirme', 'Yasak işlemlere yönlendirmek veya reklamını vermek 3–5 yıl hapis ve adli para cezasına bağlanmıştır (madde 15)', '“Biz yapmıyoruz ama yönlendirelim” denemez'],
          ],
        },
        outro: 'Merkez, eşlerin kimlik ve evlilik belgelerinin aslını görmeden işleme başlayamaz. Yabancı belgelerin nasıl kabul edileceğini hukuk danışmanınıza ve il sağlık müdürlüğüne sorun.',
      },
      {
        id: 'ulke-sorulari',
        title: 'Hedef ülke için hangi sorular sorulmalı?',
        table: {
          head: ['Soru', 'Nereden öğrenilir?', 'Sizi durduracak cevap'],
          rows: [
            ['Çift neden kendi ülkesinde tedavi olmuyor?', 'Ülkenin sağlık kurumu, hasta dernekleri', 'Başlıca neden donör ihtiyacıysa'],
            ['Sigorta kaç denemeyi, ne kadar karşılıyor?', 'Yasa metni, sigorta kurumu', 'Kendi ülkesinde ücretsiz ve beklemeden ulaşıyorsa'],
            ['Merkeze kaç kez gelmek gerekiyor?', 'Kendi hekiminiz ve uçuş tarifesi', 'İzin ve vize süresi tedaviye yetmiyorsa'],
            ['Takip evde yapılabilir mi?', 'O ülkedeki hekimler', 'Ultrason ve kan tahlilini yapacak yer bulunamıyorsa'],
            ['Dilinde yanıt verebiliyor muyuz?', 'Kendi ekibiniz', 'Yalnız çeviri programına güveniliyorsa'],
            ['O ülkede bu tedavinin tanıtımına izin var mı?', 'Yerel hukuk danışmanı', 'Yazılı görüş alınamıyorsa'],
          ],
        },
        outro: 'Bütün branşlar için genel yöntem [uluslararası SEO’da hedef ülke seçimi](/blog/uluslararasi-seo-hedef-ulke-secimi) rehberindedir.',
      },
      {
        id: 'almanya-ornegi',
        title: 'Örnek: Almanya’dan gelen çift ne düşünür?',
        intro: 'Almanya’da yasal sağlık sigortası, belirli şartlarla onaylanan masrafın yüzde 50’sini öder. Kanun evli olmayı, yalnız eşlerin kendi hücrelerinin kullanılmasını ve en fazla üç denemeyi esas alır. Kadın için yaş aralığı 25’ten 40’a, erkek için 25’ten 50’ye kadardır.',
        bullets: [
          'Bu haktan yararlanabilen çift için evde tedavi çoğu zaman daha kolaydır. Sayfanız bunu yok saymamalı.',
          'Deneme hakkı veya yaş sınırı dolan evli çiftin sorusu farklıdır: tıbbi olarak hâlâ uygun muyum, toplam masraf ne?',
          'Almanya’da başka kadının yumurtasıyla tedavi suçtur. Bu yüzden yumurta bağışı arayan Almanlar vardır, ama Türkiye’de de yasak olduğu için onlara hizmet veremezsiniz.',
        ],
        outro: 'Kendi hakkını ve kalan deneme sayısını çift sigortasına sormalıdır; siz tahminde bulunmayın. Almanya’daki arama düzeni için [Almanya SEO rehberine](/blog/almanya-saglik-turizmi-seo-stratejisi) bakın.',
      },
      {
        id: 'ingiltere-ornegi',
        title: 'Örnek: İngiltere’den gelen çift ne sorar?',
        intro: 'NHS’ye göre 39 yaş ve altındaki uygun kadınlara üç, 40–42 yaş arasındakilere bir tam deneme sunulabilir. Ancak son kararı yerel kurullar verir ve bazıları daha dar şart koyar. Bu nedenle iki komşu bölgedeki çiftin durumu farklı olabilir.',
        steps: [
          ['Ücretin tamamı', 'İngiltere’nin üreme tedavisi kurumu HFEA, ilaç, tahlil ve ilk görüşmenin fiyata dahil olup olmadığını sormayı öneriyor. Yazılı tedavi planında bunları ayrı satırda gösterin.'],
          ['Çoğul gebelik', 'HFEA ikiz ve üçüz gebeliği en büyük risk sayıyor. Kaç embriyo aktarılacağına ilişkin yaklaşımınızı hekim açıklasın.'],
          ['Başarı oranı', 'Türkiye’de istatistiki bilgi Bakanlık izni olmadan yayımlanamaz. Soran çifte oranın neden sitede bulunmadığını ve hekimin kişisel durumu nasıl değerlendireceğini anlatın.'],
          ['Kayıtlar', 'Çift, tedavi kaydının kopyasını kendi hekimine götürebilmeli. İngilizce özet hazırlamayı sürecin parçası yapın.'],
        ],
        outro: 'Ülkenin genel hasta yolculuğu [İngiltere’den Türkiye’ye hasta](/blog/ingiltereden-turkiyeye-hasta-nasil-getirilir) rehberindedir.',
      },
      {
        id: 'puanlama',
        title: 'Ülkeler nasıl karşılaştırılır?',
        intro: 'Her ülke için aynı beş soruya kaynağıyla cevap yazın. Kaynağı olmayan cevabı “bilinmiyor” bırakın; tahminle puan vermeyin.',
        steps: [
          ['Hukuki uygunluk', 'Hayır ise o ülkeyi listeden çıkarın. Diğer cevaplar bunu telafi etmez.'],
          ['Gerçek başvurular', 'Son bir yılda o ülkeden gelen evli çift sayısı ve başvurunun neden sonuçlandığı veya sonuçlanmadığı.'],
          ['Gelme kolaylığı', 'Doğrudan uçuş, vize, kaç kez geleceği ve kalış süresi.'],
          ['Karşılama gücü', 'O dilde yanıt veren kişi, hafta sonu düzeni ve hekim görüşmesi için ayrılan zaman.'],
          ['Yazılı karar', 'Bir ülke seçin, nedenini ve ne zaman yeniden bakılacağını yazın.'],
        ],
      },
      {
        id: 'tanitim-siniri',
        title: 'Araştırmadan sonra reklam verilebilir mi?',
        intro: 'Doğrudan geçmeyin. Üremeye yardımcı tedavi yönetmeliğinin 24. maddesi, bilgilendirme amacıyla bile olsa basın ve iletişim araçlarıyla reklamı yasaklıyor. Yurt dışına yönelik tanıtım izninin bu yasakla nasıl birlikte uygulanacağını biz yorumlamıyoruz.',
        bullets: [
          'Ücretli reklamdan önce hukuk danışmanınızdan veya Sağlık Bakanlığı’ndan yazılı görüş alın.',
          'Görüş gelene kadar kurumun kendi bilgilerini düzeltin: ruhsat, hekimler, diller, iletişim, süreç.',
          'Her sayfayı mesul müdür ve hekim onaylasın.',
          'Çocuk fotoğrafı, umut vaadi ve kişiye özel sağlık durumunu ima eden hedefleme kullanmayın.',
        ],
        outro: 'Kurumun ne yayınlayabileceğini [tüp bebek reklam ajansı](/tup-bebek-reklam-ajansi) sayfasında tablo hâlinde verdik.',
      },
    ],
    faq: [
      ['Evli olmayan yabancı çift Türkiye’de tüp bebek yaptırabilir mi?', 'Kanun tedaviyi yalnız evli eşler arasında kabul ediyor. Yurt dışında yapılmış evliliğin hangi belgeyle gösterileceğini hukuk danışmanınız ve il sağlık müdürlüğü netleştirmelidir.'],
      ['Donör arayan hastayı başka ülkedeki merkeze yönlendirebilir miyiz?', 'Hayır, bunu yapmayın. 2238 sayılı Kanun yasak işlemlere aracılığı ve yönlendirmeyi hapis cezasına bağlıyor. Şüpheli her durumda hukuk danışmanınıza sorun.'],
      ['Hangi ülke tüp bebek için en iyi pazardır?', 'Herkes için geçerli bir ülke yok. Kendi başvurularınız, hekiminizin uygun bulduğu çiftler, dil gücünüz ve hukuk görüşünüz birlikte karar verir.'],
      ['Google arama sayısı ülke seçmeye yeter mi?', 'Yetmez. Tüp bebek aramalarının bir bölümü donör veya bekâr tedavisiyle ilgilidir. Arama sayısını sormadan önce o aramanın sizin yapabildiğiniz tedaviyle ilgili olup olmadığına bakın.'],
    ],
    sources: [
      ['2238 sayılı Kanun, madde 15 ve ek madde 1 (mevzuat.gov.tr)', LAW_2238],
      ['Resmî Gazete, 30 Eylül 2014, sayı 29135: Üremeye Yardımcı Tedavi Yönetmeliği, madde 19 ve 24', IVF_REG],
      ['HFEA: yurt dışında üreme tedavisi (İngilizce)', HFEA],
      ['NHS: tüp bebek tedavisine kimler ulaşabilir? (İngilizce)', NHS_IVF],
      ['Almanya Sosyal Kanunu, SGB V § 27a: tüp bebek ve sigorta (Almanca)', SGB],
      ['Almanya Embriyo Koruma Kanunu, § 1 (Almanca)', ESCHG],
    ],
    related: {
      title: 'İlgili sayfalar',
      text: 'Tanıtım kurallarının geneli için [sağlık turizmi reklam mevzuatı](/blog/saglik-turizmi-reklam-mevzuati-2026) rehberini, başvuru kayıtlarının düzeni için [CRM kurulumu](/blog/saglik-turizmi-crm-nasil-kurulur) rehberini okuyun. Bu yazı genel bilgidir; hukuki veya tıbbi görüş yerine geçmez.',
    },
    cta: { title: 'Ülke listenizi birlikte daraltalım', text: 'Son bir yılda hangi ülkelerden başvuru aldığınızı hasta adı vermeden paylaşın. Karşılaştırma tablosunu birlikte dolduralım.', button: 'Ön Görüşme Al' },
  },
  en: {
    ...en,
    serviceName: 'Target country research for IVF clinics',
    title: 'Target Country Research for IVF Clinics in Türkiye',
    description: 'How an IVF clinic in Türkiye can research a target country: the marriage and donor rules, examples from Germany and the UK, and the limits on advertising.',
    h1: 'How should an IVF clinic research a target country?',
    lede: 'In IVF, choosing a country is first a legal question and then a question of demand. This guide sets out what clinic managers should ask, and in what order.',
    answer: {
      title: 'Short answer',
      text: 'First check whom you may treat in Türkiye: only married couples, using only their own eggs and sperm. Then find out how such couples reach treatment at home, what their insurance covers and how often they can travel. A country where many people look for donors is not a suitable market for a clinic in Türkiye. Paid advertising also requires written legal advice.',
    },
    sections: [
      {
        id: 'turkiye-siniri',
        title: 'Why start with the rules in Türkiye?',
        intro: 'They decide which inquiries you can accept. Additional Article 1 of Turkish Law No. 2238 on organs and tissues allows IVF only between spouses who are married.',
        table: {
          head: ['Subject', 'Rule', 'Effect on country research'],
          rows: [
            ['Marriage', 'Treatment is available only to married spouses', 'Translation and certification of the marriage document become part of the process'],
            ['Donors', 'Using another person’s eggs, sperm or embryo is prohibited', 'People seeking donor treatment are not your audience'],
            ['Surrogacy', 'Prohibited', 'Do not create content for these searches'],
            ['Brokering and referral', 'Directing people to prohibited procedures or advertising them carries 3 to 5 years in prison and a fine (Article 15)', '“We do not do it, but we can refer you” is not an option'],
          ],
        },
        outro: 'A clinic may not begin before seeing the spouses’ original identity and marriage documents. Ask your legal adviser and the provincial health directorate how foreign documents are accepted.',
      },
      {
        id: 'ulke-sorulari',
        title: 'Which questions should you ask about each country?',
        table: {
          head: ['Question', 'Where to find out', 'Answer that should stop you'],
          rows: [
            ['Why is the couple not treated at home?', 'National health body, patient associations', 'The main reason is the need for a donor'],
            ['How many attempts does insurance cover, and how much?', 'The law, the insurer', 'Treatment at home is free and without a wait'],
            ['How many visits are needed?', 'Your own doctor and flight schedules', 'Leave or visa length is too short for treatment'],
            ['Can monitoring take place at home?', 'Doctors in that country', 'Nobody can perform the scans and blood tests'],
            ['Can we reply in their language?', 'Your own team', 'You would rely only on translation software'],
            ['May this treatment be promoted there?', 'A local legal adviser', 'You cannot obtain written advice'],
          ],
        },
        outro: 'The general method for all specialties is in [how to choose a target country](/blog/uluslararasi-seo-hedef-ulke-secimi).',
      },
      {
        id: 'almanya-ornegi',
        title: 'Example: what does a couple in Germany consider?',
        intro: 'Under certain conditions, statutory health insurance in Germany pays 50 per cent of the approved costs. The law requires marriage and the use of the spouses’ own cells, and works on a maximum of three attempts. The age range is 25 to 40 for women and 25 to 50 for men.',
        bullets: [
          'For couples who qualify, treatment at home is often easier. Your page should not ignore that.',
          'Married couples who have used their attempts or passed the age limit ask something else: am I still medically suitable, and what is the full cost?',
          'Treating a woman with another woman’s egg is a crime in Germany. Some Germans therefore look for egg donation abroad, but it is also prohibited in Türkiye, so you cannot treat them.',
        ],
        outro: 'Couples should ask their insurer about their own entitlement and remaining attempts; do not guess for them. For search in Germany, see the [Germany SEO guide](/blog/almanya-saglik-turizmi-seo-stratejisi).',
      },
      {
        id: 'ingiltere-ornegi',
        title: 'Example: what does a couple in the UK ask?',
        intro: 'According to the NHS, eligible women aged 39 or under may be offered three full cycles and those aged 40 to 42 one. Local boards in England make the final decision, and some set narrower conditions. Couples in neighbouring areas may therefore be in different positions.',
        steps: [
          ['The full cost', 'The UK fertility regulator, the HFEA, advises patients to ask whether drugs, tests and the first consultation are included. Show them on separate lines in the written plan.'],
          ['Multiple pregnancy', 'The HFEA calls twin and triplet pregnancy the biggest single risk. Let the doctor explain your approach to the number of embryos transferred.'],
          ['Success rates', 'In Türkiye, statistics may not be published without permission from the Ministry of Health. Explain why your site shows no rate and how the doctor assesses each case.'],
          ['Records', 'Couples need a copy of their records for their own doctor. Make a summary in English part of the process.'],
        ],
        outro: 'The general patient journey is in [bringing patients from the UK to Türkiye](/blog/ingiltereden-turkiyeye-hasta-nasil-getirilir).',
      },
      {
        id: 'puanlama',
        title: 'How do you compare countries?',
        intro: 'Answer the same five points for each country and note the source. Where there is none, write “unknown” instead of guessing a score.',
        steps: [
          ['Legal fit', 'If the answer is no, remove the country. No other point makes up for it.'],
          ['Real inquiries', 'How many married couples from that country contacted you in the past year, and why each case did or did not proceed.'],
          ['Ease of travel', 'Direct flights, visas, number of visits and length of stay.'],
          ['Capacity', 'Staff who reply in that language, weekend cover and time set aside for the doctor’s calls.'],
          ['Written decision', 'Choose one country. Record the reason and the date you will review it.'],
        ],
      },
      {
        id: 'tanitim-siniri',
        title: 'Can you advertise once the research is done?',
        intro: 'Do not go straight to ads. Article 24 of the Turkish regulation on assisted reproduction prohibits advertising through the press and communication media, even for information. We do not interpret how this works together with the permission to promote health services abroad.',
        bullets: [
          'Obtain written advice from your legal adviser or the Ministry of Health before any paid advertising.',
          'Until then, correct the clinic’s own details: licence, doctors, languages, contacts and process.',
          'Have the responsible manager and a doctor approve every page.',
          'Do not use photos of children, promises of hope or targeting that implies a person’s health condition.',
        ],
        outro: 'A table of what a clinic may publish is on the [IVF advertising agency](/tup-bebek-reklam-ajansi) page.',
      },
    ],
    faq: [
      ['Can an unmarried foreign couple have IVF in Türkiye?', 'The law allows treatment only between married spouses. Your legal adviser and the provincial health directorate should confirm which document proves a marriage that took place abroad.'],
      ['May we refer patients who need a donor to a clinic in another country?', 'No, do not do this. Law No. 2238 makes brokering and directing people to prohibited procedures punishable by imprisonment. Ask your legal adviser in any doubtful case.'],
      ['Which country is the best market for IVF?', 'There is no single answer. Your own inquiries, the couples your doctor finds suitable, your languages and your legal advice decide it together.'],
      ['Is Google search volume enough to choose a country?', 'No. Some IVF searches concern donors or treatment for single people. Check whether a search relates to treatment you may provide before you look at its volume.'],
    ],
    sources: [
      ['Turkish Law No. 2238, Article 15 and Additional Article 1 (in Turkish)', LAW_2238],
      ['Official Gazette, 30 September 2014, no. 29135: regulation on assisted reproduction, Articles 19 and 24 (in Turkish)', IVF_REG],
      ['HFEA: fertility treatment abroad', HFEA],
      ['NHS: who can get IVF', NHS_IVF],
      ['German Social Code, SGB V § 27a: IVF and insurance (in German)', SGB],
      ['German Embryo Protection Act, § 1 (in German)', ESCHG],
    ],
    related: {
      title: 'Related pages',
      text: 'For promotion rules in general, read the [health tourism advertising law](/blog/saglik-turizmi-reklam-mevzuati-2026) guide. For inquiry records, read [how to set up a CRM](/blog/saglik-turizmi-crm-nasil-kurulur). This article is general information, not legal or medical advice.',
    },
    cta: { title: 'Let’s narrow your country list', text: 'Tell us which countries your inquiries came from in the past year, without patient names. We will complete the comparison together.', button: 'Request a Consultation' },
  },
};

export const BRANCH_GUIDES = [DENTAL, HAIR, SURGERY, IVF];
