// /hizmetler/saglik-turizmi-crm-yazilimi sayfasının Türkçe ve İngilizce gövde metni (ServiceSections.tsx ve scripts/prerender.js).
// Dayanaklar: WhatsApp Business Mesajlaşma Politikası (izin ve 24 saat kuralı) ve 6698 sayılı Kanun madde 6-7; 24.12.2026'da okundu.
// Sınır: başvuru ve satış takibi. Tıbbi kayıt sistemi değildir; sohbet robotu ve sesli asistan yapay zekâ otomasyonu sayfasındadır.

export const CRM_TR = {
  cta: 'Başvuru akışınızı birlikte çıkaralım',
  sections: [
    {
      id: 'crm-ne-ise-yarar',
      kicker: 'Tanım',
      title: 'Sağlık turizmi CRM ne işe yarar?',
      image: 'crm_software_dashboard',
      alt: 'Uluslararası hasta sürecini, konuşma özetlerini ve otomatik takibi gösteren örnek CRM ekranı',
      text: [
        'Sağlık turizmi CRM, form, WhatsApp, telefon ve sosyal medyadan gelen başvuruları tek listede toplayan hasta takip sistemidir. Her başvurunun kimde olduğunu, hangi aşamada beklediğini ve sıradaki işin ne zaman yapılacağını gösterir.',
        'Sağlık turizmi CRM yazılımı tıbbi kayıt sistemi değildir. Teşhis, tetkik ve tedavi kaydı hastanenin kendi sisteminde kalır; CRM başvuru ve iletişim sürecini yönetir.',
      ],
    },
    {
      id: 'crm-turleri',
      kicker: 'Karşılaştırma',
      title: 'Turizm CRM, sağlık CRM ve sağlık turizmi CRM farkı nedir?',
      text: [
        'Üçü de müşteri ilişkisini takip eder, ama takip edilen iş farklıdır. Turizm CRM’de iş rezervasyonla, sağlık CRM’de randevuyla ilerler. Sağlık turizminde ikisi birleşir ve araya hekim değerlendirmesi girer.',
      ],
      table: {
        head: ['Tür', 'Takip ettiği iş', 'Sağlık turizminde eksik kalan'],
        rows: [
          ['Genel CRM', 'Teklif ve satış', 'Dil, ülke, hekim değerlendirmesi, sağlık verisi yetkisi'],
          ['Turizm CRM', 'Rezervasyon, konaklama ve transfer', 'Tıbbi uygunluk adımı ve sağlık verisi yetkisi'],
          ['Sağlık CRM', 'Yerel hastanın randevusu ve kontrolü', 'Ülke, saat farkı, seyahat tarihi ve aracı kuruluş kaydı'],
          ['Sağlık turizmi CRM', 'Yurt dışından gelen başvuru, değerlendirme, teklif, seyahat ve kontrol', 'Tıbbi kayıt; bu bilgi hastane sisteminde kalır'],
        ],
      },
    },
    {
      id: 'kurum-turu',
      kicker: 'Kurum türü',
      title: 'Klinik, hastane ve acente için CRM nasıl değişir?',
      text: ['Aynı sağlık turizmi yazılımı her kuruma aynı kurulmaz. Kuruluma, en çok başvurunun kaybolduğu yerden başlarız.'],
      table: {
        head: ['Kurum', 'Sık görülen sorun', 'Önce kurulan düzen'],
        rows: [
          ['Klinik ve muayenehane', 'Yazışmalar bir kişinin telefonunda kalır', 'Tek liste, sorumlu kişi ve takip hatırlatması'],
          ['Hastane', 'Başvuru birimler arasında bekler', 'Branşa ve dile göre dağıtım, göreve göre yetki'],
          ['Sağlık turizmi acentesi', 'Hastanın hangi kuruma yönlendirildiği ayrı tablolarda durur', 'Yönlendirilen kurum, teklif ve seyahat tarihi aynı kayıtta'],
          ['Şubeli grup', 'Aynı kişi iki şubeye birden yazar', 'Çift kayıt kontrolü ve şube ataması'],
        ],
      },
    },
    {
      id: 'asamalar',
      kicker: 'Lead yönetimi',
      title: 'Bir başvuru hangi aşamalardan geçer?',
      text: [
        'Lead yönetimi, her aşamanın ne zaman bittiğini yazmakla başlar. Aşağıdaki örnek kurumunuza göre değişir. Hangi başvurunun nitelikli sayılacağını [lead kalitesi rehberinde](/blog/saglik-turizminde-lead-kalitesi) anlattık.',
      ],
      table: {
        head: ['Aşama', 'Ne zaman biter?', 'Takip edilen bilgi'],
        rows: [
          ['Yeni başvuru', 'Sorumlu kişi atanınca', 'Kaynak, ülke, dil'],
          ['İlk görüşme', 'Hastayla iki yönlü iletişim kurulunca', 'İlk insan yanıtına kadar geçen süre'],
          ['Uygunluk', 'Hekim değerlendirmesi gelince', 'Bekleyen belge ve sorumlu hekim'],
          ['Teklif', 'Hasta yanıt verince', 'Teklif tarihi ve sonraki arama'],
          ['Randevu', 'Tarih kesinleşince', 'Ziyaret günü ve karşılayan kişi'],
          ['Kapandı', 'Sonuç yazılınca', 'Kazanıldı ya da neden kaybedildi'],
        ],
      },
    },
    {
      id: 'whatsapp-crm',
      kicker: 'Mesajlaşma',
      title: 'WhatsApp CRM nasıl çalışır, sınırı nedir?',
      image: 'hero_health_tech',
      alt: 'Hekim ve sağlık turizmi ekibi, dijital dünya haritası üzerinde hedef ülkeleri inceliyor',
      text: [
        'WhatsApp yazışmaları bir çalışanın telefonunda kalırsa o kişi izne çıktığında geçmiş de kaybolur. WhatsApp Business bağlantısı kurulduğunda mesajlar ortak ekrana düşer ve hastanın kaydına eklenir. Instagram ve Facebook mesajları için Meta’nın izin verdiği bağlantılar kullanılır.',
        'WhatsApp’ın kuralı açıktır: Kişinin mesaj almaya izin vermiş olması gerekir. Son mesajından 24 saat geçtikten sonra yalnız önceden onaylanmış şablonla yazılabilir. Otomatik yanıt kullanılıyorsa hastanın bir insana ulaşma yolu da bulunmalıdır. Mesaj örnekleri ve ücretler [WhatsApp otomasyonu rehberinde](/blog/saglik-turizmi-whatsapp-otomasyonu).',
      ],
      sources: [
        ['WhatsApp Business Mesajlaşma Politikası (İngilizce)', 'https://whatsappbusiness.com/policy/'],
        ['Meta: müşteri hizmeti penceresi ve mesaj türleri (İngilizce)', 'https://developers.facebook.com/documentation/business-messaging/whatsapp/messages/send-messages'],
      ],
    },
    {
      id: 'otomasyon',
      kicker: 'Otomasyon',
      title: 'Sağlık turizmi otomasyonu hangi işleri üstlenir?',
      image: 'ai_call_agent_mockup',
      alt: 'Çok dilli yapay zekâ sesli asistanını ses dalgalarıyla anlatan illüstrasyon',
      text: ['Tekrar eden işleri sisteme, karar gerektirenleri insana bırakırız. Sohbet robotu ve sesli asistan ayrı bir çalışmadır; ayrıntısı [yapay zekâ otomasyonu](/hizmetler/yapay-zeka-otomasyon) sayfasındadır.'],
      table: {
        head: ['İş', 'Sistem yapar', 'İnsan yapar'],
        rows: [
          ['Karşılama', 'Başvurunun alındığını bildirir', 'Soruyu yanıtlar'],
          ['Dağıtım', 'Dile ve ülkeye göre sorumlu atar', 'Yoğunluğa göre değiştirir'],
          ['Takip', 'Zamanı gelen aramayı hatırlatır', 'Aramayı yapar, sonucu yazar'],
          ['Özet', 'Uzun yazışmanın taslak özetini çıkarır', 'Özeti kontrol eder'],
          ['Uygunluk', 'Eksik belgeyi gösterir', 'Hekim karar verir'],
        ],
      },
    },
    {
      id: 'veri-guvenligi',
      kicker: 'Yetki ve veri',
      title: 'Hasta verisi CRM’de nasıl korunur?',
      text: [
        'Sağlık bilgisi, 6698 sayılı Kanun’a göre özel nitelikli kişisel veridir ve ancak kanundaki şartlardan biri varsa işlenebilir. Hangi bilginin neye dayanarak tutulacağına kurumunuz ve hukuk danışmanı karar verir. Hedef ülkenin kuralları da ayrıca incelenir.',
        'Kurulumda herkesin yalnız işi için gereken kaydı görmesini, kayıtlara kimin baktığının izlenmesini ve saklama süresinin yazılı olmasını isteriz. Reklam ve analiz araçlarına sağlık bilgisi göndermeyiz.',
      ],
      sources: [
        ['6698 sayılı Kişisel Verilerin Korunması Kanunu, madde 6 ve 7', 'https://www.mevzuat.gov.tr/mevzuatmetin/1.5.6698.pdf'],
      ],
    },
    {
      id: 'kurulum',
      kicker: 'Kurulum',
      title: 'Hazır CRM mi, özel yazılım mı?',
      image: 'dental_case_visual',
      alt: 'Diş hekimi muayenehanede hastaya tablet üzerinden tedavi planını anlatıyor',
      text: ['Her kuruma özel yazılım gerekmez. Kullandığınız sistem aşamalarınızı karşılıyorsa onu düzenlemek daha doğru olabilir. Özel yazılım, farklı dilleri, şubeleri veya onay adımları olup hazır araçlara sığmayan ekiplerde anlamlıdır. Kendi ekibinizle başlayacaksanız [CRM kurulum rehberini](/blog/saglik-turizmi-crm-nasil-kurulur) kullanın.'],
      steps: [
        ['Akışı çıkarırız', 'Başvurunun nereden geldiğini, kimden kime geçtiğini ve nerede beklediğini ekibinizle birlikte yazarız.'],
        ['Kurar ve bağlarız', 'Aşamaları, yetkileri, formu ve izin verilen mesaj kanallarını bağlarız. Eski kayıtları temizleyerek aktarırız.'],
        ['Küçük ekiple deneriz', 'Önce birkaç kişiyle kullanır, takılan yerleri düzeltir, sonra bütün ekibe açarız.'],
      ],
    },
    {
      id: 'crm-secimi',
      kicker: 'Seçim',
      title: 'Sağlık turizmi CRM yazılımı seçerken ne denenmeli?',
      text: ['Tanıtım ekranı her yazılımda düzgün görünür. Karar vermeden önce kendi başvurunuzla şu denemeleri yapın; bize de aynı soruları sorabilirsiniz.'],
      steps: [
        ['Gerçek bir başvuru gönderin', 'Web formundan ve WhatsApp’tan birer deneme yazın. İkisi de kaynağı ve diliyle aynı listeye düşüyor mu?'],
        ['İki dilde kayıt açın', 'Arapça veya Rusça bir isim ve mesaj bozulmadan görünüyor mu, aramada bulunuyor mu?'],
        ['Yetkiyi sınayın', 'Pazarlama hesabıyla girin. Hastanın sağlık bilgisi görünmemeli.'],
        ['Veriyi geri alın', 'Bütün kayıtları dışa aktarmayı deneyin. Sistemden ayrılırsanız verinizi hangi biçimde alacağınızı sözleşmeye yazdırın.'],
        ['Sunucunun yerini sorun', 'Veri yurt dışında tutuluyorsa aktarım şartlarını hukuk danışmanınızla netleştirin.'],
        ['Maliyeti ayırın', 'Kurulum, lisans, mesaj ücreti ve bakım ayrı satırlarda yazılsın.'],
      ],
    },
    {
      id: 'raporlar',
      kicker: 'Rapor',
      title: 'CRM satış raporu neyi göstermeli?',
      image: 'crm_ai_dashboard',
      alt: 'Ülkelere göre başvuruları, aday hunisini ve kanal dağılımını gösteren örnek sağlık turizmi CRM paneli',
      text: [
        'Rapor, reklam ekibi ile koordinatörlerin aynı kaydı okumasını sağlar. Hangi kampanyanın randevu getirdiğini görmek için başvurunun kaynağı baştan kaydedilmelidir. Bu bilgi [sağlık turizmi reklam yönetimi](/hizmetler/performans-pazarlama) kararlarını da değiştirir.',
        'Dört sayı çoğu ekip için yeterli bir başlangıçtır: ilk insan yanıtının süresi, aşamalar arası geçiş, kayıp nedenleri ve kaynak başına randevu. Raporun kurulumu [nitelikli lead ölçümü](/blog/saglik-turizmi-nitelikli-lead-olcumu) yazısındadır. Gider tarafı için [hasta kazanma maliyeti](/blog/saglik-turizminde-hasta-kazanma-maliyeti) rehberine bakın.',
        'Birden çok şubede başvuru dağıtımının nasıl düzenlendiğini [bir diş hastanesi grubuyla yürüttüğümüz çalışmada](/basari-hikayeleri#hospitadent) anlattık.',
      ],
    },
  ],
};

export const CRM_EN = {
  cta: 'Map your inquiry flow with us',
  sections: [
    {
      id: 'crm-ne-ise-yarar',
      kicker: 'Definition',
      title: 'What does a medical tourism CRM do?',
      image: 'crm_software_dashboard',
      text: [
        'A medical tourism CRM collects inquiries from forms, WhatsApp, phone and social media in one list. It shows who is responsible for each inquiry, which stage it is waiting in and when the next step is due.',
        'It is not a medical record system. Diagnoses, tests and treatment records stay in the hospital’s own system; the CRM manages inquiries and communication.',
      ],
    },
    {
      id: 'asamalar',
      kicker: 'Lead management',
      title: 'Which stages does an inquiry pass through?',
      text: ['Lead management starts by writing down when each stage ends. The example below changes with your organisation.'],
      table: {
        head: ['Stage', 'When does it end?', 'Information tracked'],
        rows: [
          ['New inquiry', 'When someone is assigned', 'Source, country, language'],
          ['First contact', 'When the patient and team are talking', 'Time to the first human reply'],
          ['Suitability', 'When the physician’s assessment arrives', 'Missing documents and responsible physician'],
          ['Quote', 'When the patient replies', 'Quote date and next call'],
          ['Appointment', 'When the date is confirmed', 'Visit date and person receiving the patient'],
          ['Closed', 'When the result is recorded', 'Won, or the reason it was lost'],
        ],
      },
    },
    {
      id: 'whatsapp-crm',
      kicker: 'Messaging',
      title: 'How does a WhatsApp CRM work, and what are its limits?',
      image: 'hero_health_tech',
      text: [
        'If WhatsApp chats stay on one employee’s phone, the history is out of reach when that person is away. With a WhatsApp Business connection, messages arrive on a shared screen and are added to the patient’s record. Instagram and Facebook messages use the connections Meta allows.',
        'WhatsApp’s rule is clear: the person must have agreed to receive messages. Once 24 hours have passed since their last message, you may only write with a pre-approved template. If you use automatic replies, the patient also needs a way to reach a human. See our [WhatsApp automation guide](/blog/saglik-turizmi-whatsapp-otomasyonu) for sample messages and costs.',
      ],
      sources: [
        ['WhatsApp Business Messaging Policy', 'https://whatsappbusiness.com/policy/'],
        ['Meta: customer service windows and message types', 'https://developers.facebook.com/documentation/business-messaging/whatsapp/messages/send-messages'],
      ],
    },
    {
      id: 'otomasyon',
      kicker: 'Automation',
      title: 'Which tasks can automation take over?',
      image: 'ai_call_agent_mockup',
      text: ['We give repetitive tasks to the system and leave decisions to people. Chatbots and voice agents are separate work, covered on our [AI automation](/hizmetler/yapay-zeka-otomasyon) page.'],
      table: {
        head: ['Task', 'The system', 'People'],
        rows: [
          ['Welcome', 'Confirms that the inquiry arrived', 'Answer the question'],
          ['Assignment', 'Assigns by language and country', 'Adjust for workload'],
          ['Follow-up', 'Reminds the team when a call is due', 'Make the call and record the result'],
          ['Summary', 'Drafts a summary of a long chat', 'Check the summary'],
          ['Suitability', 'Shows missing documents', 'The physician decides'],
        ],
      },
    },
    {
      id: 'veri-guvenligi',
      kicker: 'Access and data',
      title: 'How is patient data protected in the CRM?',
      text: [
        'Under Türkiye’s Personal Data Protection Law no. 6698, health information is a special category of personal data and may only be processed under one of the conditions in the law. Your organisation and its legal adviser decide which data is kept and on what basis. The rules of the target country are reviewed as well.',
        'We ask that people see only the records their job needs, that access is logged and that retention periods are written down. We do not send health information to advertising or analytics tools.',
      ],
      sources: [
        ['Law no. 6698, articles 6 and 7 (in Turkish)', 'https://www.mevzuat.gov.tr/mevzuatmetin/1.5.6698.pdf'],
      ],
    },
    {
      id: 'kurulum',
      kicker: 'Setup',
      title: 'Ready-made CRM or custom software?',
      image: 'dental_case_visual',
      text: ['Not every organisation needs custom software. If your current system covers your stages, improving it may be the better choice. Custom software makes sense for teams whose languages, branches or approval steps do not fit ready-made tools. If you plan to start with your own team, use our [CRM setup guide](/blog/saglik-turizmi-crm-nasil-kurulur).'],
      steps: [
        ['Map the flow', 'Together with your team we write down where inquiries come from, who passes them to whom and where they wait.'],
        ['Set up and connect', 'We connect stages, permissions, forms and the message channels allowed. Old records are cleaned before they are moved.'],
        ['Try with a small team', 'A few people use it first. We fix what gets in their way, then open it to the whole team.'],
      ],
    },
    {
      id: 'raporlar',
      kicker: 'Reporting',
      title: 'What should a CRM sales report show?',
      image: 'crm_ai_dashboard',
      text: [
        'A report lets the advertising team and coordinators read the same record. To see which campaign brings appointments, the source must be recorded from the start. This also changes decisions in [advertising management](/hizmetler/performans-pazarlama).',
        'Four numbers are a good start for most teams: time to the first human reply, movement between stages, reasons for loss and appointments per source.',
        'We describe how inquiries were shared between branches in [our work with a dental hospital group](/basari-hikayeleri#hospitadent) (in Turkish).',
      ],
    },
  ],
};
