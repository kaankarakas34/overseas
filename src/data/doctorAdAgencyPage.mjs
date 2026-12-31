// /doktor-reklam-ajansi sayfasının (D18) iki dildeki tek kaynağı: React sayfası ve scripts/prerender.js.
// Bu sayfa “ajans hekim için ne yapabilir, ne yapamaz ve nasıl seçilir?” sorusunu cevaplar. Hizmetin ayrıntısı /doktor-marka-yonetimi,
// yasak ve ceza ayrıntısı /blog/doktor-reklam-yasagi-2026 ile /doktor-reklam-cezasi sayfalarındadır.
// Dayanak: 12.11.2025 tarihli ve 33075 sayılı Resmî Gazete'deki yönetmelik (madde 4, 5, 7, 8); 25.12.2026'da okundu.

const RULE = 'https://www.resmigazete.gov.tr/eskiler/2025/11/20251112-2.htm';

const PAGE = { path: '/doktor-reklam-ajansi', updated: '2026-12-25', hasEnglish: true };

export const DOCTOR_AD_TR = {
  ...PAGE,
  updated: '2026-12-31',
  lang: 'tr',
  serviceName: 'Doktor Reklam Ajansı',
  serviceCategory: 'Hekim tanıtımı ve bilgilendirme',
  title: 'Doktor Reklam Ajansı | Mevzuata Uygun Tanıtım | Overseas',
  description: 'Doktor reklam ajansı ne yapabilir, ne yapamaz? Reklam yasağının sınırı, hekim ile yetkili tesis farkı, hizmetler ve ajans seçerken sorulacaklar.',
  h1: 'Doktor reklam ajansı',
  lede: 'Türkiye’de hekimin reklam yapması yasak, bilgilendirme yapması serbesttir. Biz ikinci kısımda çalışırız.',
  answer: {
    title: 'Doktor reklam ajansı ne yapabilir?',
    text: 'Doktor reklam ajansı, hekimin uzmanlığını ve sağlık bilgisini izin verilen sınırlar içinde görünür kılar. Web sitesi, SEO, yapay zekâ görünürlüğü, bilgilendirici sosyal medya ve basın çalışması yapabilir. Yurt içindeki hastaya ücretli reklam, fiyat kampanyası, hasta övgüsü veya “en iyi doktor” iddiası hazırlayamaz.',
  },
  sections: [
    {
      id: 'sinir',
      title: 'Doktor reklam yasağı ile tanıtım arasındaki sınır nedir?',
      intro: '12 Kasım 2025 tarihli yönetmelik açık ve örtülü reklamı yasaklar. Doktor tanıtımı ise mesleki bilgi ve sağlık bilgilendirmesiyle sınırlıdır.',
      table: {
        head: ['Konu', 'Yapılabilir', 'Yapılamaz'],
        rows: [
          ['Kimlik', 'Tescilli uzmanlık, akademik unvan, yer ve saat', 'Sertifikadan uzmanlık unvanı üretmek'],
          ['Google', 'Ücretsiz kayıt ve organik arama', 'Yurt içi hastaya ücretli arama reklamı'],
          ['Sosyal medya', 'Uzmanlık alanında bilgilendirme', 'Gönderiyi ücretle öne çıkarmak'],
          ['Hasta', 'Şartlara uygun görsel, yazılı onamla', 'Teşekkür ve memnuniyeti reklam gibi paylaşmak'],
          ['Fiyat', 'Muayenede kişiye özel bilgi vermek', 'Fiyat, indirim, kampanya veya hediye duyurmak'],
          ['Anlatım', 'Riskleri de söyleyen açık bilgi', '“En iyi”, “garantili”, “ağrısız” gibi vaatler'],
        ],
      },
      outro: 'Sağlık tesislerine açılıştan sonraki ilk bir ay için ayrı bir sponsorlu tanıtım izni vardır; ayrıntısı [muayenehane rehberinde](/blog/muayenehane-dijital-kimlik-yonetimi). Kuralların tamamı için [doktor reklam yasağı](/blog/doktor-reklam-yasagi-2026), ihlalin sonucu için [doktor reklam cezası](/doktor-reklam-cezasi) sayfasına bakın. Kanal bazında cevaplar için [doktorlar Google Ads verebilir mi](/blog/doktor-google-ads-verebilir-mi) ve [doktor Instagram reklamı](/blog/doktor-instagram-reklami-verebilir-mi) yazılarına bakın.',
    },
    {
      id: 'hekim-tesis',
      title: 'Hekim hesabı ile yetkili tesisin reklamı neden farklı?',
      intro: 'Yurt dışına reklam istisnası hekime değil, uluslararası sağlık turizmi yetki belgesi olan sağlık tesisine ve aracı kuruluşa tanınır.',
      table: {
        head: ['Konu', 'Hekim veya yurt içi klinik', 'Yetki belgeli tesis, yurt dışı'],
        rows: [
          ['Ücretli reklam', 'Hayır', 'Evet, yalnız yurt dışına'],
          ['Dil', 'Türkçe bilgilendirme', 'Türkçe dışındaki diller'],
          ['Kanal', 'Kendi sitesi ve hesabı', 'Yurt dışı için ayrı site veya hesap'],
          ['Fiyat duyurusu', 'Hayır', 'Yönetmelikteki şartlarla'],
          ['Hasta yorumu', 'Reklam niteliğinde paylaşılamaz', 'Sağlık tesisi için, şartlı'],
          ['Zorunlu işaret', 'Sitede güncelleme tarihi ve editör iletişimi', 'Yetki belgesi ve HealthTürkiye logosu'],
        ],
      },
      outro: 'Yetki belgeniz varsa [sağlık turizmi reklamı nasıl verilir](/saglik-turizmi-reklami-nasil-verilir) sayfasından devam edin. Hekim olarak yurt dışına reklam vermeyi düşünüyorsanız önce [bu yazıyı](/blog/doktor-yurt-disina-reklam-verebilir-mi) okuyun.',
    },
    {
      id: 'calisma-sekli',
      title: 'Hekimin çalıştığı yere göre plan nasıl değişir?',
      intro: 'Aynı uzmanlıktaki iki hekimin işi aynı yerden başlamaz. Önce sitenin, hesabın ve hasta görüşmesinin kimin yönetiminde olduğuna bakarız.',
      table: {
        head: ['Durumunuz', 'İlk iş', 'Önce netleşmesi gereken'],
        rows: [
          ['Kendi muayenehaneniz var', 'Site, Google kaydı ve iletişim bilgilerini aynı hâle getirmek', 'Telefonu ve mesajı kim yanıtlıyor?'],
          ['Hastanede çalışıyorsunuz', 'Kurum sayfanızdaki uzmanlık ve ilgi alanlarını düzeltmek', 'Kurum kişisel site ve hesap için ne istiyor?'],
          ['Klinik ortağısınız', 'Hekim sayfası ile klinik sayfasının işini ayırmak', 'Ortaklık biterse içerik ve hesap kimde kalır?'],
          ['Yurt dışından hasta kabul ediyorsunuz', 'Reklamı hekim adına değil, yetki belgeli kurum üzerinden planlamak', 'Kurumun sağlık turizmi yetki belgesi var mı?'],
        ],
      },
      outro: 'Yabancı hasta için hekimin sayfası güven verir, reklamı ise yetkili kurum yürütür. Kurum tarafındaki iş [klinik reklam ajansı](/klinik-reklam-ajansi) ve [sağlık turizmi reklam yönetimi](/hizmetler/performans-pazarlama) sayfalarında.',
    },
    {
      id: 'branslar',
      title: 'Doktor tanıtımında branşa göre hangi konu seçilir?',
      intro: 'Hasta genellikle hekimin adından önce kendi sorusunu arar. İlk içerikte, muayenede en çok duyduğunuz soruyu ele alırız.',
      table: {
        head: ['Uzmanlık', 'Hastanın sorusu', 'Yanıtta mutlaka olması gereken'],
        rows: [
          ['Plastik cerrahi', 'Ameliyattan sonra işe ne zaman dönerim?', 'Sürenin kişiye göre değiştiği ve olası riskler'],
          ['Yüz ve burun cerrahisi', 'Nefes sorunu ile görünüm birlikte ele alınır mı?', 'Kararın muayenede verildiği'],
          ['Saç ekimi', 'İşlemin hangi aşamasını hekim yapar?', 'Ekipteki herkesin görevi'],
          ['Göz', 'Lazer tedavisi bana uygun mu?', 'Uygun olmayan durumlar ve ön muayene'],
          ['Diş', 'İmplant kaç aşamada tamamlanır?', 'Kemik durumunun planı değiştirebileceği'],
          ['Tüp bebek', 'İlk görüşmede ne konuşulur?', 'Başarı oranı yerine süreç; yayından önce hukuk görüşü'],
        ],
      },
      outro: 'Tablodaki sorular örnektir. Yanıtı hekim verir; biz dili sadeleştirir ve doğru sayfaya yerleştiririz.',
    },
    {
      id: 'hizmetler',
      title: 'Doktorlar için hangi hizmetleri veriyoruz?',
      items: [
        ['Doktor SEO ve GEO', 'Hastanın Google’da ve ChatGPT gibi araçlarda sizi doğru bilgiyle bulmasına çalışırız. [SEO ve GEO sayfası](/doktorlar-icin-seo-ve-geo)'],
        ['Web sitesi ve içerik', 'Hekim, tedavi ve iletişim sayfalarını planlar, metni sizin onayınızla yazarız. [Doktor web sitesi tasarımı](/doktor-web-sitesi-tasarimi)'],
        ['Doktor sosyal medya yönetimi', 'YouTube ve Instagram için hasta sorularını cevaplayan içerikler hazırlarız. [Video ve Instagram](/doktorlar-icin-youtube-instagram-icerik-pazarlamasi)'],
        ['LinkedIn', 'Meslektaşlara ve sağlık yöneticilerine yönelik mesleki paylaşımları planlarız. [LinkedIn sayfası](/doktorlar-icin-linkedin-pazarlamasi)'],
        ['Basın', 'Uzmanlığınıza uygun görüş ve konu hazırlarız. Yayın kararı yayın kuruluşunundur. [PR ve medya](/doktor-pr-medya-tanitimi)'],
      ],
      outro: 'Bunların tek planda yürütülmesine [doktor marka yönetimi](/doktor-marka-yonetimi) diyoruz. Kapsam, teslim edilenler ve ölçüm o sayfada.',
    },
    {
      id: 'surec',
      title: 'Çalışma nasıl ilerler?',
      steps: [
        ['Mevcut durumu tararız', 'Site, eski gönderiler, Google kaydı ve varsa açık reklamlar. Kurala aykırı olabilecekleri listeler, kararı size bırakırız.'],
        ['Soruları seçeriz', 'Uzmanlık alanınızda hastaların gerçekten sorduğu soruları toplarız.'],
        ['Kanalı belirleriz', 'Her soru için en uygun yeri seçeriz: site, video, LinkedIn veya basın.'],
        ['Onayınızı alırız', 'Tıbbi bilgi sizden gelir. Onaylamadığınız içerik yayımlanmaz.'],
        ['Ölçer ve düzeltiriz', 'Aramaları, okunan sayfaları ve yanlış kayıtları izler, sıradaki işi buna göre seçeriz.'],
      ],
    },
    {
      id: 'ajans-secimi',
      title: 'Doktor tanıtım ajansı seçerken ne sorulmalı?',
      table: {
        head: ['Soru', 'Dikkat edilecek cevap'],
        rows: [
          ['Yurt içinde Google reklamı açar mısınız?', '“Açarız, sorun olmaz” diyorsa kuralı bilmiyor demektir'],
          ['Tıbbi metni kim yazıyor?', 'Bilgi hekimden gelmeli, son onay hekimde kalmalı'],
          ['Hasta videosu çekelim mi?', 'Teşekkür videosu öneriyorsa risk sizindir'],
          ['Hesaplar kimin adına açılıyor?', 'Alan adı, site ve sosyal hesaplar hekimin adına olmalı'],
          ['Birinci sırayı garanti ediyor musunuz?', 'Kimse garanti edemez'],
          ['Hangi maddeye dayanıyorsunuz?', 'Yönetmelik maddesini gösterebilmeli'],
        ],
      },
      outro: 'Kısa cevaplar için [doktor reklamı yasak mı](/doktor-reklam-yasagi), madde madde anlatım için [doktor reklam yönetmeliği](/doktor-reklam-yonetmeligi), izin verilen adımlar için [doktor reklamı nasıl yapılır](/doktor-reklami-nasil-yapilir) sayfalarını kullanın.',
    },
    {
      id: 'teklif',
      title: 'Doktor reklam ajansı teklifinde neler yazmalı?',
      intro: 'İki teklifi yalnız toplam tutarla karşılaştırmayın. Aşağıdaki maddeler yazılı değilse aynı işi satın aldığınızı bilemezsiniz.',
      table: {
        head: ['Madde', 'Teklifte görmeniz gereken'],
        rows: [
          ['Kapsam', 'Ayda kaç sayfa, video veya paylaşım hazırlanacağı'],
          ['Hekimin ayıracağı zaman', 'Çekim, görüşme ve onay için sizden ne beklendiği'],
          ['Ayrı ücretler', 'Çekim, çeviri, yazılım, alan adı ve barındırma bedelleri'],
          ['Onay düzeni', 'Metnin size nasıl geleceği ve düzeltme hakkınız'],
          ['Sahiplik', 'Site, metin, video ve hesapların iş bitince kimde kalacağı'],
          ['Rapor', 'Hangi verinin, hangi sıklıkla paylaşılacağı'],
          ['Ayrılma', 'Çalışmanın nasıl sona ereceği ve erişimlerin nasıl devredileceği'],
        ],
      },
      outro: 'Biz aylık çalışırız ve kapsamı görüşmeden sonra yazılı veririz.',
    },
    {
      id: 'hazirlik',
      title: 'Görüşmeden önce neleri hazırlamalısınız?',
      bullets: [
        'Tescilli uzmanlığınız, akademik unvanınız ve çalıştığınız kurum',
        'Site, Google kaydı ve sosyal hesaplarınızın adresleri',
        'Şu anda ücretli yayında olan bir reklam varsa bilgisi',
        'Hastaların size en çok sorduğu on soru',
        'Yabancı hasta hedefliyorsanız kurumun yetki belgesi durumu',
      ],
      outro: 'Hasta dosyası, fotoğraf veya sağlık bilgisi göndermeyin; ilk görüşme için gerekmez.',
    },
  ],
  faqTitle: 'Sık sorulan sorular',
  faq: [
    ['Doktorlar Google’a reklam verebilir mi?', 'Yurt içindeki hastaya yönelik ücretli arama reklamı veremez; arama motorlarında ücretsiz yer alabilir. Yurt dışına yönelik ücretli reklam, sağlık turizmi yetki belgesi olan tesis ve aracı kuruluşlara tanınmıştır.'],
    ['Doktor reklam ajansı fiyatları neye göre değişir?', 'Kanal sayısı, yazılacak sayfa ve çekilecek video sayısı, sitenin yenilenip yenilenmeyeceği ve dil sayısı belirler. Bu bilgiler olmadan verilen fiyat sağlıklı karşılaştırılamaz.'],
    ['Doktor YouTube reklam yönetimi yapıyor musunuz?', 'Yurt içindeki hastaya ücretli YouTube reklamı hazırlamayız. Hekimin kendi kanalında bilgilendirici video planlar, başlık ve açıklamaları düzenleriz. Yurt dışına ücretli video reklamı ise sağlık turizmi yetki belgesi olan kurum adına planlanır.'],
    ['SEO yapmak reklam yasağına girer mi?', 'Arama motorlarında ücretsiz yer almak serbesttir. Ancak sayfadaki metin ve anahtar kelimeler de kurala uymalıdır; fiyat, kampanya ve üstünlük sözü bulunmamalıdır.'],
    ['Hasta teşekkürünü paylaşabilir miyim?', 'Hekim hesabında reklam niteliğinde paylaşamazsınız. Hastanın kendiliğinden yazmış olması bunu değiştirmez.'],
    ['Basında çıkmak reklam sayılır mı?', 'Kamu sağlığına yönelik, uzmanlık alanınızdaki tarafsız görüş bilgilendirmedir. Haberde randevu çağrısı, övgü veya ticari yönlendirme varsa örtülü reklam sayılabilir.'],
    ['Eski gönderilerimi silmem gerekir mi?', 'Önce listeleyin, sonra karar verin. Kurala aykırı görünenleri hukuk danışmanınızla değerlendirin. Eski tarihli olması tek başına güvence sağlamaz.'],
  ],
  sourcesTitle: 'Kaynaklar',
  sources: [
    ['Resmî Gazete 33075: Sağlık Hizmetlerinde Tanıtım ve Bilgilendirme Yönetmeliği', RULE],
    ['HealthTürkiye portalı', 'https://www.healthturkiye.gov.tr/'],
  ],
  related: {
    title: 'Bilgi notu',
    text: 'Bu sayfa hukuki görüş değildir. Kural, hekimin çalıştığı kuruma ve içeriğin türüne göre farklı uygulanabilir; yayın kararından önce avukatınıza danışın. Kliniğiniz için çalışacaksanız [klinik reklam ajansı](/klinik-reklam-ajansi) sayfasına bakın.',
  },
  cta: { title: '', text: '', button: 'Ön Görüşme Al' },
};

export const DOCTOR_AD_EN = {
  ...PAGE,
  lang: 'en',
  serviceName: 'Doctor Advertising Agency',
  serviceCategory: 'Promotion and information for doctors',
  title: 'Doctor Advertising Agency in Turkey | Overseas Marketing',
  description: 'What can an advertising agency do for a doctor in Turkey? The limits of the ad ban, doctors versus authorised facilities, services and what to ask.',
  h1: 'Doctor advertising agency',
  lede: 'Doctors in Turkey may not advertise, but they may inform. We work on the second part.',
  answer: {
    title: 'What can a doctor advertising agency do?',
    text: 'In Turkey, a doctor advertising agency makes a physician’s expertise and health information visible within the permitted limits. It can work on the website, SEO, AI visibility, informative social media and the press. It cannot prepare paid ads for patients in Turkey, price campaigns, patient praise or claims such as “the best doctor”.',
  },
  sections: [
    {
      id: 'sinir',
      title: 'Where is the line between advertising and information?',
      intro: 'The regulation of 12 November 2025 bans open and hidden advertising. A doctor’s promotion is limited to professional details and health information.',
      table: {
        head: ['Topic', 'Allowed', 'Not allowed'],
        rows: [
          ['Identity', 'Registered specialty, academic title, place and hours', 'Turning a certificate into a specialist title'],
          ['Google', 'Free listing and organic search', 'Paid search ads for patients in Turkey'],
          ['Social media', 'Information within the specialty', 'Paying to promote a post'],
          ['Patients', 'Images that meet the conditions, with written consent', 'Sharing thanks and satisfaction as advertising'],
          ['Prices', 'Personal information given during a consultation', 'Announcing prices, discounts, campaigns or gifts'],
          ['Wording', 'Clear information that also states the risks', 'Promises such as “best”, “guaranteed” or “painless”'],
        ],
      },
      outro: 'Health facilities have a separate permission for sponsored promotion in the first month after opening; see our [practice guide](/blog/muayenehane-dijital-kimlik-yonetimi). Full details are on the [advertising ban](/blog/doktor-reklam-yasagi-2026) and [penalties](/doktor-reklam-cezasi) pages. For answers by channel, see [Google Ads for doctors](/blog/doktor-google-ads-verebilir-mi) and [Instagram ads for doctors](/blog/doktor-instagram-reklami-verebilir-mi).',
    },
    {
      id: 'hekim-tesis',
      title: 'Why do different rules apply to authorised facilities?',
      intro: 'The exception for advertising abroad is not given to doctors. It is given to health facilities and facilitators with an international health tourism authorisation.',
      table: {
        head: ['Topic', 'Doctor or clinic, within Turkey', 'Authorised facility, abroad'],
        rows: [
          ['Paid advertising', 'No', 'Yes, only outside Turkey'],
          ['Language', 'Information in Turkish', 'Languages other than Turkish'],
          ['Channel', 'Own website and account', 'A separate site or account for abroad'],
          ['Announcing prices', 'No', 'Under the conditions in the regulation'],
          ['Patient reviews', 'Not as advertising', 'For health facilities, with conditions'],
          ['Required details', 'Date of last update and editor’s contact on the site', 'Authorisation certificate and HealthTürkiye logo'],
        ],
      },
      outro: 'If you have the certificate, continue with [how to advertise health tourism](/saglik-turizmi-reklami-nasil-verilir). If you are a doctor thinking of advertising abroad, read [this article](/blog/doktor-yurt-disina-reklam-verebilir-mi) first.',
    },
    {
      id: 'hizmetler',
      title: 'Which services do we offer doctors?',
      items: [
        ['SEO and GEO', 'We help patients find correct information about you on Google and in tools such as ChatGPT. [SEO and GEO](/doktorlar-icin-seo-ve-geo)'],
        ['Website and content', 'We plan the doctor, treatment and contact pages and write the text with your approval. [Doctor website design](/doktor-web-sitesi-tasarimi)'],
        ['Social media', 'We prepare YouTube and Instagram content that answers patients’ questions. [Video and Instagram](/doktorlar-icin-youtube-instagram-icerik-pazarlamasi)'],
        ['LinkedIn', 'We plan professional posts for colleagues and healthcare managers. [LinkedIn](/doktorlar-icin-linkedin-pazarlamasi)'],
        ['Press', 'We prepare topics and expert comments within your specialty. The publisher decides what to publish. [PR and media](/doktor-pr-medya-tanitimi)'],
      ],
      outro: 'Running these under one plan is what we call [doctor brand management](/doktor-marka-yonetimi). That page covers the scope, what you receive and how we measure it.',
    },
    {
      id: 'surec',
      title: 'How does the work proceed?',
      steps: [
        ['We review the current situation', 'Your website, old posts, Google listing and any live ads. We list what may break the rules and leave the decision to you.'],
        ['We choose the questions', 'We collect what patients really ask within your specialty.'],
        ['We choose the channel', 'Each question goes where it fits best: website, video, LinkedIn or the press.'],
        ['We get your approval', 'The medical information comes from you. Nothing is published without your approval.'],
        ['We measure and correct', 'We follow searches, pages read and wrong listings, and choose the next task from there.'],
      ],
    },
    {
      id: 'ajans-secimi',
      title: 'What should you ask before choosing an agency?',
      table: {
        head: ['Question', 'What to look for in the answer'],
        rows: [
          ['Would you run Google ads for me in Turkey?', 'If they say it is no problem, they do not know the rule'],
          ['Who writes the medical text?', 'The information and the final approval should be the doctor’s'],
          ['Should we film patients?', 'If they suggest thank-you videos, the risk is yours'],
          ['Whose name are the accounts in?', 'The domain, website and social accounts should be in the doctor’s name'],
          ['Do you guarantee first place?', 'Nobody can'],
          ['Which article do you rely on?', 'They should be able to show it in the regulation'],
        ],
      },
      outro: 'More detail: [the regulation article by article](/doktor-reklam-yonetmeligi) and [the steps that are allowed](/doktor-reklami-nasil-yapilir). Short answers: [is doctor advertising banned](/doktor-reklam-yasagi).',
    },
    {
      id: 'hazirlik',
      title: 'What should you prepare before we talk?',
      bullets: [
        'Your registered specialty, academic title and workplace',
        'Links to your website, Google listing and social accounts',
        'Details of any paid ads that are running now',
        'The ten questions patients ask you most',
        'If you want foreign patients, whether your facility has the authorisation',
      ],
      outro: 'Please do not send patient files, photos or health information. We do not need them for a first conversation.',
    },
  ],
  faqTitle: 'Frequently asked questions',
  faq: [
    ['Can doctors advertise on Google?', 'They cannot run paid search ads aimed at patients in Turkey, but they may appear in search engines free of charge. Paid advertising abroad is reserved for facilities and facilitators with a health tourism authorisation.'],
    ['What affects the cost?', 'The number of channels, pages and videos, whether the website is rebuilt and the number of languages. A price given without these details cannot be compared fairly.'],
    ['Does SEO fall under the advertising ban?', 'Appearing in search engines free of charge is allowed. The text and keywords must still follow the rules, without prices, campaigns or claims of superiority.'],
    ['Can I share a patient’s thank-you message?', 'Not as advertising on a doctor’s account. It makes no difference that the patient wrote it unprompted.'],
    ['Does a press appearance count as advertising?', 'An impartial comment on public health within your specialty is information. If the piece includes a call to book, praise or commercial direction, it may count as hidden advertising.'],
    ['Do I need to delete my old posts?', 'List them first, then decide. Review anything that seems to break the rules with your legal adviser. An old date alone does not protect you.'],
  ],
  sourcesTitle: 'Sources',
  sources: [
    ['Official Gazette 33075: regulation on health promotion and information (Turkish)', RULE],
    ['HealthTürkiye portal', 'https://www.healthturkiye.gov.tr/'],
  ],
  related: {
    title: 'Please note',
    text: 'This page is not legal advice. The rules may apply differently depending on where the doctor works and the type of content, so consult your lawyer before publishing. For a clinic, see our [clinic advertising agency](/klinik-reklam-ajansi) page.',
  },
  cta: { title: '', text: '', button: 'Request a Consultation' },
};
