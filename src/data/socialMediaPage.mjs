// /hizmetler/sosyal-medya-yonetimi sayfasının Türkçe ve İngilizce gövde metni (ServiceSections.tsx ve scripts/prerender.js).
// Dayanak: 12.11.2025 tarihli ve 33075 sayılı Resmî Gazete, Sağlık Hizmetlerinde Tanıtım ve Bilgilendirme Yönetmeliği madde 5, 7, 8; 24.12.2026'da okundu.
// Sınır: kurum hesabının yönetimi. Reklam, çekim ve hekimin kişisel hesabı kendi sayfalarındadır.

const REG = 'https://www.resmigazete.gov.tr/eskiler/2025/11/20251112-2.htm';

export const SOCIAL_MEDIA_TR = {
  cta: 'Hesaplarınızı birlikte inceleyelim',
  sections: [
    {
      id: 'nasil-yapilir',
      kicker: 'Tanım',
      title: 'Sağlık turizminde sosyal medya yönetimi nasıl yapılır?',
      image: 'hero_health_tech',
      alt: 'Hekim ve sağlık turizmi ekibi, dijital dünya haritası üzerinde hedef ülkeleri inceliyor',
      text: [
        'Sağlık turizmi sosyal medya yönetimi, kurumun yurt dışındaki hasta adaylarına kendi dillerinde doğru bilgi vermesi ve gelen soruları doğru kişiye ulaştırmasıdır. Paylaşım takvimi bu işin yalnız bir parçasıdır; hekim onayı, izin kaydı ve mesajların takibi de aynı düzene girer.',
        'Hasta adayı çoğu zaman hesabı, size yazmadan önce kontrol etmek için açar. Orada hekimin kim olduğunu, sürecin nasıl ilerlediğini ve size nasıl ulaşacağını bulabilmelidir.',
      ],
    },
    {
      id: 'iki-hesap',
      kicker: 'Kurallar',
      title: 'Türkiye ve yurt dışı hesabı neden ayrılmalı?',
      text: ['Yönetmelik, yurt dışına dönük sponsorlu tanıtım için ayrı bir hesap ya da site ister. Yurt dışı sütunu, sağlık turizmi yetki belgesi olan sağlık tesisleri içindir. Aracı kuruluşların ve [hekimlerin kişisel hesaplarının](/blog/doktor-sosyal-medya-kurallari) kuralları farklıdır.'],
      table: {
        caption: 'Sağlık tesisi hesapları için kısa karşılaştırma. Hukuki görüş yerine geçmez.',
        head: ['Konu', 'Türkiye’ye dönük hesap', 'Yurt dışına dönük hesap'],
        rows: [
          ['Dil ve hedef kitle', 'Türkçe bilgilendirme', 'Sponsorlu tanıtım Türkçe dışındaki dillerde; Türkiye hedeflenemez'],
          ['Sponsorlu paylaşım', 'Açılıştan sonraki ilk ay gibi dar istisnalar dışında yapılamaz', 'Otomatik hedef kitle kapatılarak yapılabilir'],
          ['Hasta yorumu ve hikâyesi', 'Teşekkür ve memnuniyet reklam gibi paylaşılamaz', 'Belgelenmiş açık rızayla yer verilebilir'],
          ['Hesapta bulunması gereken', 'Doğru uzmanlık ve iletişim bilgisi', 'Yetki belgesi, HealthTürkiye logosu ve sağlık turizmi hizmeti sunulduğu bilgisi'],
        ],
      },
      sources: [['Resmî Gazete 33075: Sağlık hizmetlerinde tanıtım yönetmeliği, madde 5, 7 ve 8', REG]],
    },
    {
      id: 'gorsel-kurallari',
      kicker: 'Görsel paylaşımı',
      title: 'Öncesi/sonrası görseli paylaşılabilir mi?',
      image: 'aesthetic_case_visual',
      alt: 'Estetik klinik ekibi dijital masada tedavi planı üzerinde çalışıyor',
      text: [
        'Koşullarla paylaşılabilir. Hastanın yönetmelikteki formla açık rıza vermesi gerekir; bu izni istediği zaman geri alabilir. İki görsel aynı ortam ve teknik şartlarda çekilir, işlem ve çekim tarihleri yazılır.',
        'Görselde sonradan düzeltme yapılamaz, izin karşılığında hastaya ödeme, indirim veya hediye verilemez. Ameliyat ve tıbbi işlem sırasındaki hasta görüntüsü ise paylaşılamaz. Yönetmelik ayrıca görsel içerik paylaşımlarının yoruma ve beğeniye kapatılmasını ister.',
      ],
      sources: [['Resmî Gazete 33075, madde 7: görsel içerik kullanımı', REG]],
    },
    {
      id: 'platform-secimi',
      kicker: 'Platform',
      title: 'Sağlık turizminde hangi sosyal medya platformu kullanılmalı?',
      text: [
        'Hepsini açmanız gerekmez. Hedef ülkedeki hastanın baktığı ve ekibinizin düzenli cevap verebildiği bir platformla başlayın; ikincisini ilki oturunca ekleyin.',
        'Aynı videoyu her yere kopyalamayın: süre, altyazı dili ve ilk cümle platforma göre değişir. Hesapları kliniğin e-postasıyla açın, iki yönetici tanımlayın ve iki adımlı girişi kurun; çalışan ayrılınca veya hesap kısıtlanınca erişim sizde kalır.',
      ],
      table: {
        head: ['Platform', 'Ne işe yarar?', 'Ne zaman seçilir?'],
        rows: [
          ['Instagram', 'Hekimi, kliniği ve süreci kısa biçimde tanıtır', 'Hasta yazmadan önce hesabınızı kontrol ediyorsa'],
          ['YouTube', 'Tedaviyi uzun anlatır; video aramada da bulunabilir', 'Hekim kamera karşısında soru cevaplayabiliyorsa'],
          ['Facebook', 'Mesaj ve reklam için kullanılır', 'Hedef ülkedeki hasta grubunuz orada yazıyorsa'],
          ['TikTok', 'Sizi tanımayan kişiye kısa videoyla ulaşır', 'Düzenli kısa video çekebiliyorsanız'],
          ['LinkedIn', 'Kurumlara, iş ortaklarına ve hekimlere ulaşır', 'Hasta değil iş birliği arıyorsanız'],
        ],
      },
    },
    {
      id: 'icerik-plani',
      kicker: 'İçerik',
      title: 'Klinik Instagram ve YouTube hesabında ne paylaşılır?',
      text: ['Klinik sosyal medya yönetimi, hastanın gerçekten sorduğu sorulardan başlar. Tıbbi bilgiyi yetkili sağlık meslek mensubu verir; biz konuyu, dili ve biçimi hazırlarız. Çekim gerekiyorsa [sağlık turizmi içerik üretimi](/hizmetler/icerik-produksiyon) ekibi devreye girer.'],
      table: {
        head: ['Hastanın sorusu', 'Uygun içerik', 'Kim onaylar?'],
        rows: [
          ['Beni kim tedavi edecek?', 'Hekimin uzmanlığını ve görevini anlatan kısa video', 'Hekim'],
          ['Süreç nasıl ilerliyor?', 'Başvurudan kontrole kadar adımlar', 'Hasta koordinatörü ve hekim'],
          ['Riskleri neler?', 'Hekimin sade dille anlattığı bilgi', 'Hekim'],
          ['Kendi dilimde konuşabilir miyim?', 'Konuşulan diller ve iletişim saatleri', 'Hasta koordinatörü'],
        ],
      },
    },
    {
      id: 'branslara-gore',
      kicker: 'Branşlar',
      title: 'Branşa göre hangi içerikle başlanır?',
      text: ['Her branşın hastası başka bir soruyla gelir. İlk ay tek branş ve tek dil seçin; aşağıdaki konulardan hastanızın en çok sorduğuyla başlayın.'],
      table: {
        head: ['Branş', 'İlk içerik konusu', 'Dikkat edilecek nokta'],
        rows: [
          ['[Diş kliniği](/dis-klinigi-reklam-ajansi)', 'Kaç kez gelmek gerekir, işlemi kim yapar?', 'Tedavi planı muayeneden önce kesinmiş gibi anlatılmaz'],
          ['[Saç ekimi](/sac-ekimi-reklam-ajansi)', 'Hangi aşamayı hekim yapar, sonuç ne zaman görülür?', 'Çekim tarihi yazılır; sonuç sözü verilmez'],
          ['[Estetik cerrahi](/plastik-cerrahi-reklam-ajansi)', 'İyileşme, kontrol ve dönüş planı', 'Ameliyat sırasındaki hasta görüntüsü paylaşılamaz'],
          ['[Yüz cerrahisi](/yuz-cerrahisi-reklam-ajansi)', 'Cerrahın uzmanlığı ve muayenede ne konuşulduğu', 'Görselde düzeltme yapılamaz'],
          ['[Göz kliniği](/goz-klinigi-reklam-ajansi)', 'Kimler uygun değildir, kontroller ne zaman yapılır?', 'Uygunluğa muayene sonrası hekim karar verir'],
          ['[Tüp bebek](/tup-bebek-reklam-ajansi)', 'Yayından önce hukuk görüşü', 'Tanıtım sınırı diğer branşlardan dardır'],
        ],
      },
    },
    {
      id: 'organik-reklam',
      kicker: 'Fark',
      title: 'Sosyal medya yönetimi ile reklam aynı şey mi?',
      text: [
        'Hayır. Hesap yönetimi, profili ziyaret eden kişinin aradığını bulmasını sağlar. Reklam ise sizi henüz tanımayan kişilere ulaşır; bütçesi, hedeflemesi ve raporu ayrıdır.',
        'İkisi birlikte çalışır, çünkü reklamı gören kişi çoğu zaman önce hesaba bakar. Ücretli tarafı [sağlık turizmi reklam yönetimi](/hizmetler/performans-pazarlama) sayfasında, Instagram kurulumunu [Instagram reklamları rehberinde](/blog/saglik-turizmi-icin-instagram-reklamlari-nasil-verilir) anlattık. Hesabı kendi ekibiniz yürütecekse [klinik sosyal medya kontrol listesini](/blog/klinik-sosyal-medya-yonetimi-nasil-yapilir), teklif topluyorsanız [ajans seçme sorularını](/blog/saglik-turizmi-sosyal-medya-ajansi-secimi) kullanın.',
      ],
    },
    {
      id: 'calisma-duzeni',
      kicker: 'Çalışma düzeni',
      title: 'Bir ay nasıl ilerler?',
      image: 'dental_case_visual',
      alt: 'Diş hekimi muayenehanede hastaya tablet üzerinden tedavi planını anlatıyor',
      text: ['Hesapların sahibi kurumdur. Görselli paylaşımlar kurumun kendi hesabından yapılır; hiçbir içerik onaysız yayımlanmaz.'],
      steps: [
        ['Konuları seçeriz', 'Gelen mesajlardaki soruları, hedef ülkeyi ve dili konuşur, aylık takvimi çıkarırız.'],
        ['Hazırlar, onaya sunarız', 'Metni ve görseli hazırlarız. Hekim tıbbi bilgiyi, kurum da izinleri ve son hâlini onaylar.'],
        ['Yayımlar, soruları yönlendiririz', 'Gelen mesajları hasta koordinatörüne aktarır, tekrar eden soruları gelecek ayın konusu yaparız.'],
      ],
    },
    {
      id: 'kim-ne-yapar',
      kicker: 'Kapsam',
      title: 'Aylık çalışmada hangi işi kim yapar?',
      text: ['Bir sağlık turizmi sosyal medya ajansı içeriği hazırlar, ama tıbbi bilginin ve hasta izninin sorumluluğunu kurumdan devralmaz. İş paylaşımını baştan yazarız; hesap, dil ve içerik sayısı teklifte belirtilir.'],
      table: {
        head: ['İş', 'Biz', 'Klinik'],
        rows: [
          ['Konu ve takvim', 'Aylık planı hazırlarız', 'Öncelikli tedaviyi ve ülkeyi söyler'],
          ['Metin ve tasarım', 'Hedef dilde yazar, görseli hazırlarız', 'Hekim tıbbi bilgiyi onaylar'],
          ['Fotoğraf ve video', 'Çekim gerekiyorsa ayrıca planlarız', 'Hekimin ve mekânın uygun saatini verir'],
          ['Hasta görseli', 'Tarih ve izin kaydını kontrol ederiz', 'İmzalı izni alır ve saklar'],
          ['Gelen mesaj', 'Koordinatöre aktarırız', 'Hastaya yanıt verir'],
          ['Reklam', 'Ayrı iş ve ayrı bütçe olarak planlarız', 'Reklam hesabının sahibi olur'],
          ['Aylık rapor', 'Sonucu ve değişecekleri yazarız', 'Hangi mesajın görüşmeye döndüğünü bildirir'],
        ],
      },
    },
    {
      id: 'mesaj-takibi',
      kicker: 'Mesajlar',
      title: 'Instagram’dan gelen mesaj başvuruya nasıl dönüşür?',
      text: [
        'İyi içerik mesaj getirir; hastayı kaybettiren ise çoğu zaman yanıtsız kalan mesajdır. Bu yüzden takvimden önce mesajı kimin, hangi dilde ve hangi saatlerde yanıtlayacağını belirleriz.',
        'Fotoğraf, rapor ve tedavi sorusu sosyal medya mesajında değerlendirilmez. Hasta, kliniğin belirlediği güvenli kanala yönlendirilir ve soruyu yetkili sağlık çalışanı yanıtlar.',
      ],
      steps: [
        ['Karşılayın', 'İlk yanıt hastanın dilinde olur; kiminle yazıştığını ve ne zaman dönüleceğini söyler.'],
        ['Üç bilgi alın', 'İlgilendiği hizmet, yaşadığı ülke ve düşündüğü tarih ilk görüşme için yeter. Sağlık bilgisi istenmez.'],
        ['Kaydedin', 'Başvuru, geldiği paylaşım veya hesapla birlikte [CRM kaydına](/hizmetler/saglik-turizmi-crm-yazilimi) girer.'],
        ['Geri bildirin', 'Koordinatör sonucu yazar. Görüşmeye dönen sorular gelecek ayın içeriği olur.'],
      ],
    },
    {
      id: 'olcum',
      kicker: 'Ölçüm',
      title: 'Sosyal medya raporunda neye bakılır?',
      text: ['Takipçi sayısı tek başına hasta getirmez. Raporda başvuruya yaklaşan hareketleri izleriz ve her ay neyi değiştireceğimizi yazarız.'],
      table: {
        head: ['Gösterge', 'Ne anlatır?', 'Ne yaparız?'],
        rows: [
          ['Hedef ülkeden erişim', 'Doğru kişilere ulaşılıp ulaşılmadığını', 'Dili, saati veya konuyu değiştiririz'],
          ['Kaydetme ve izleme süresi', 'İçeriğin işe yarayıp yaramadığını', 'Yarayan konuyu derinleştiririz'],
          ['Profilden siteye geçiş', 'Hesabın yönlendirmesini', 'Profil metnini ve bağlantıyı düzeltiriz'],
          ['Mesajdan gelen nitelikli başvuru', 'Ekibin gerçekten görüşebildiği kişileri', 'Yanıt düzenini gözden geçiririz'],
        ],
      },
    },
  ],
};

export const SOCIAL_MEDIA_EN = {
  cta: 'Review your accounts with us',
  sections: [
    {
      id: 'nasil-yapilir',
      kicker: 'Definition',
      title: 'What does social media management for medical tourism involve?',
      image: 'hero_health_tech',
      text: [
        'It means giving prospective patients abroad accurate information in their own language and passing their questions to the right person. A posting calendar is only one part. Physician approval, consent records and message follow-up belong to the same routine.',
        'Many patients open your account to check you before they write. They should be able to see who the physicians are, how the process works and how to reach you.',
      ],
    },
    {
      id: 'iki-hesap',
      kicker: 'Rules',
      title: 'Why should accounts for Türkiye and abroad be separate?',
      text: ['Turkish regulation requires a separate account or website for sponsored promotion aimed abroad. The column for abroad applies to health facilities with a health tourism authorisation certificate. Rules differ for intermediaries and for physicians’ personal accounts.'],
      table: {
        caption: 'A short comparison for health facility accounts. This is not legal advice.',
        head: ['Topic', 'Account for Türkiye', 'Account for abroad'],
        rows: [
          ['Language and audience', 'Information in Turkish', 'Sponsored promotion in languages other than Turkish; Türkiye cannot be targeted'],
          ['Sponsored posts', 'Not allowed, apart from narrow exceptions such as the first month after opening', 'Allowed with automatic audiences switched off'],
          ['Patient reviews and stories', 'Thanks and satisfaction cannot be shared as advertising', 'Allowed with documented explicit consent'],
          ['Required on the account', 'Accurate specialty and contact information', 'Authorisation certificate, HealthTürkiye logo and a statement that health tourism services are offered'],
        ],
      },
      sources: [['Official Gazette 33075: regulation on promotion in health services, articles 5, 7 and 8 (in Turkish)', REG]],
    },
    {
      id: 'gorsel-kurallari',
      kicker: 'Patient images',
      title: 'Can before and after images be shared?',
      image: 'aesthetic_case_visual',
      text: [
        'Yes, under conditions. The patient must give explicit consent on the form set by the regulation and can withdraw it at any time. Both images must be taken in the same setting and technical conditions, with the treatment and image dates shown.',
        'Images cannot be retouched, and patients cannot receive payment, discounts or gifts for their consent. Images of a patient during surgery or a medical procedure cannot be shared. The regulation also requires comments and likes to be switched off on visual content.',
      ],
      sources: [['Official Gazette 33075, article 7: use of visual content (in Turkish)', REG]],
    },
    {
      id: 'platform-secimi',
      kicker: 'Platform',
      title: 'Which social media platform suits health tourism?',
      text: [
        'You do not need all of them. Start with one platform that patients in the target country use and your team can answer on regularly. Add a second once the first is running well.',
        'Do not copy the same video everywhere: length, subtitle language and opening line change by platform. Open accounts with the clinic’s own email, name two administrators and turn on two-step login, so you keep access if someone leaves or an account is restricted.',
      ],
      table: {
        head: ['Platform', 'What is it for?', 'When should you choose it?'],
        rows: [
          ['Instagram', 'Introduces the doctor, clinic and process in short form', 'Patients check your account before they write'],
          ['YouTube', 'Explains a treatment at length; videos can also be found in search', 'Your doctor can answer questions on camera'],
          ['Facebook', 'Used for messages and ads', 'Your patient group in the target country writes there'],
          ['TikTok', 'Reaches people who do not know you, with short video', 'You can film short videos regularly'],
          ['LinkedIn', 'Reaches institutions, partners and doctors', 'You are looking for partnerships, not patients'],
        ],
      },
    },
    {
      id: 'icerik-plani',
      kicker: 'Content',
      title: 'What should a clinic post on Instagram and YouTube?',
      text: ['We start with questions patients really ask. Medical information comes from an authorised health professional; we prepare the topic, language and format. When filming is needed, our [content production](/hizmetler/icerik-produksiyon) team joins in.'],
      table: {
        head: ['Patient’s question', 'Suitable content', 'Who approves it?'],
        rows: [
          ['Who will treat me?', 'A short video about the physician’s specialty and role', 'Physician'],
          ['How does the process work?', 'The steps from inquiry to follow-up', 'Patient coordinator and physician'],
          ['What are the risks?', 'Information explained by the physician in plain language', 'Physician'],
          ['Can I speak my own language?', 'Languages spoken and contact hours', 'Patient coordinator'],
        ],
      },
    },
    {
      id: 'organik-reklam',
      kicker: 'The difference',
      title: 'Is social media management the same as advertising?',
      text: [
        'No. Account management helps people who visit your profile find what they need. Advertising reaches people who do not know you yet and has its own budget, targeting and reporting.',
        'They work together, because people who see an ad often check the account first. The paid side is covered on our [advertising management](/hizmetler/performans-pazarlama) page. If your own team runs the account, use the [clinic social media checklist](/blog/klinik-sosyal-medya-yonetimi-nasil-yapilir). If you are comparing offers, see the [questions to ask an agency](/blog/saglik-turizmi-sosyal-medya-ajansi-secimi).',
      ],
    },
    {
      id: 'calisma-duzeni',
      kicker: 'How we work',
      title: 'What happens in a typical month?',
      image: 'dental_case_visual',
      text: ['Your organisation owns the accounts. Visual posts are published from your own account, and nothing goes live without approval.'],
      steps: [
        ['Choose the topics', 'We review questions from messages, the target country and the language, then prepare the monthly calendar.'],
        ['Prepare and approve', 'We prepare text and visuals. The physician approves medical information; your organisation approves consents and the final version.'],
        ['Publish and pass on questions', 'Messages go to your patient coordinator, and repeated questions become topics for the next month.'],
      ],
    },
    {
      id: 'olcum',
      kicker: 'Measurement',
      title: 'What belongs in a social media report?',
      text: ['Follower numbers alone do not bring patients. We track the actions closest to an inquiry and write down what will change each month.'],
      table: {
        head: ['Indicator', 'What does it show?', 'What do we do?'],
        rows: [
          ['Reach in the target country', 'Whether the right people see the content', 'Change the language, time or topic'],
          ['Saves and watch time', 'Whether the content is useful', 'Go deeper into topics that work'],
          ['Visits from profile to website', 'How well the account guides people', 'Improve the profile text and link'],
          ['Qualified inquiries from messages', 'People your team could really talk to', 'Review how messages are answered'],
        ],
      },
    },
  ],
};
