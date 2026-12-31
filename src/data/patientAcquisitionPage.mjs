// /uluslararasi-hasta-kazanimi sayfasının iki dilde gövde metni (ServiceDetailPage.tsx ve scripts/prerender.js).
// Sınır: reklamdan tedaviye kadar bütün yolun planı. Kanal ayrıntısı kendi hizmet sayfasındadır.

export const PATIENT_ACQUISITION_TR = {
  cta: 'Hasta yolculuğunuzu birlikte çıkaralım',
  sections: [
    {
      id: 'nedir',
      kicker: 'Hizmet',
      title: 'Uluslararası hasta kazanımı nasıl yönetilir?',
      text: [
        'Yurt dışından gelen başvurunun tedaviye kadar geçtiği bütün adımları tek planda toplarız: hedef pazar seçimi, reklam ve organik görünürlük, çok dilli iletişim, ön değerlendirme, teklif ve CRM takibi.',
        'Reklam vermek bu işin yalnız başıdır. Yabancı hasta kazanımı, başvuran kişiye kendi dilinde zamanında yanıt verildiğinde ve sıradaki adım belli olduğunda ilerler. Tanıtımın tamamı için [sağlık turizmi dijital pazarlama](/saglik-turizmi-dijital-pazarlama) sayfasına bakabilirsiniz.',
      ],
    },
    {
      id: 'ajans-araci-farki',
      kicker: 'Fark',
      title: 'Hasta kazanımı ajansı ile hasta getiren aracı aynı şey mi?',
      text: ['Hayır. Biz hastayı size yönlendirip komisyon almayız; hastanın kliniğinizi bulup doğrudan size yazacağı yolu kurarız. Aracı kuruluş ise hastayla kendisi görüşür ve bunun için yetki belgesi taşır.'],
      table: {
        head: ['Konu', 'Overseas ile', 'Aracı kuruluş ile'],
        rows: [
          ['Hasta ilk kime yazar?', 'Doğrudan kliniğinize', 'Çoğunlukla aracı kuruluşa'],
          ['Başvuru kaydı kimde kalır?', 'Kliniğin kendi CRM’inde', 'Sözleşmeye bağlıdır'],
          ['Ödeme neye göre yapılır?', 'Aylık hizmet bedeli; reklam bütçesi ayrıdır', 'Anlaşmaya göre değişir'],
          ['Çalışma bitince ne kalır?', 'Site, içerik, hesap ve başvuru geçmişi', 'Sözleşmede yazan kadarı'],
        ],
      },
    },
    {
      id: 'nereden-baslanir',
      kicker: 'Başlangıç noktası',
      title: 'Kliniğinizin durumuna göre nereden başlanır?',
      text: ['Her klinik reklamla başlamaz. Size en yakın satır, ilk ayın işini gösterir.'],
      table: {
        head: ['Durumunuz', 'İlk iş', 'Şimdilik bekleyebilir'],
        rows: [
          ['Yurt dışından hiç başvuru yok', 'Tek ülke ve tek tedavi için sayfa ile [reklam planı](/hizmetler/performans-pazarlama)', 'İkinci dil ve ikinci ülke'],
          ['Başvuru var, kişiye ulaşılamıyor', 'Yanıt saatleri, dil ve sorumlu kişi', 'Reklam bütçesini artırmak'],
          ['Görüşme var, teklif geç çıkıyor', 'Ön değerlendirme formu ve hekimin yanıt süresi', 'Yeni kanal açmak'],
          ['Teklif gidiyor, hasta susuyor', 'Teklifin açıklığı ve takip düzeni', 'Fiyat indirmek'],
          ['Hastaların çoğu aracıdan geliyor', 'Kendi sitenizden gelen başvuruyu ayrı ölçmek', 'Çalışan aracı anlaşmasını bitirmek'],
        ],
      },
    },
    {
      id: 'asamalar',
      kicker: 'Hasta yolculuğu',
      title: 'Hasta nerede kayboluyor?',
      text: ['Her aşamada hastanın başka bir sorusu vardır. Önce kaybın hangi aşamada olduğunu buluruz, sonra o aşamayı düzeltiriz.'],
      table: {
        head: ['Aşama', 'Hastanın sorusu', 'Bizim yaptığımız'],
        rows: [
          ['Bulma', 'Bu tedaviyi nerede yaptırabilirim?', 'Hedef ülkede reklam, SEO ve yapay zekâ görünürlüğü'],
          ['Güven', 'Hekim kim, tesis nerede, süreç nasıl?', 'Kendi dilinde sayfa, hekim ve tesis bilgisi'],
          ['İlk temas', 'Bana kim, ne zaman yanıt verecek?', 'Mesai planı, karşılama metni ve sorumlu kişi'],
          ['Ön değerlendirme', 'Benim için uygun mu?', 'Bilgi ve fotoğraf toplama formu; uygunluğa hekim karar verir'],
          ['Teklif', 'Fiyata ne dahil?', 'Kalemleri açık teklif şablonu ve takip hatırlatması'],
          ['Seyahat ve sonrası', 'Geldiğimde ve döndüğümde ne olacak?', 'Randevu, transfer ve kontrol adımlarının CRM’de izlenmesi'],
        ],
      },
    },
    {
      id: 'teslimatlar',
      kicker: 'Teslimatlar',
      title: 'Bu hizmette ne teslim edilir?',
      text: ['Kapsam, kliniğinizde zaten kurulu olan düzene göre netleşir. Çalışan bir adımı baştan yapmayız.'],
      steps: [
        ['Hasta yolculuğu ve satış hunisi', 'Aşamalar, sorumlular ve bir aşamadan ötekine geçiş şartı yazılır.'],
        ['Ülke ve dil kılavuzu', 'Hedef ülkede hangi dilin, tonun ve bilginin kullanılacağı belirlenir.'],
        ['WhatsApp yanıt şablonları', 'Sık sorulan sorular için ekibin uyarlayacağı metinler hazırlanır. Tıbbi soru hekime gider.'],
        ['Ön değerlendirme formu', 'Hekimin ihtiyaç duyduğu bilgi, belge ve fotoğraf, gerekli izinle toplanır.'],
        ['CRM kaydı', 'Her başvurunun kaynağı, dili ve sıradaki adımı [CRM’de](/hizmetler/saglik-turizmi-crm-yazilimi) görünür.'],
        ['Aylık değerlendirme', 'Kaybın en çok olduğu aşama ve o ay yapılacak değişiklik yazılır.'],
      ],
    },
    {
      id: 'on-degerlendirme',
      kicker: 'Branşlar',
      title: 'Branşa göre ön değerlendirme nasıl hazırlanır?',
      text: ['Hastadan gereğinden fazla belge istemek başvuruyu yarıda bıraktırır. Listeyi hekim belirler, biz hastanın dilinde ve anlaşılır biçimde sorarız. Tablo örnektir; tedavi kararı muayenede verilir.'],
      table: {
        head: ['Branş', 'Hekimin isteyebileceği bilgi', 'Hastaya baştan söylenecek'],
        rows: [
          ['Diş', 'Ağız içi fotoğraf ve varsa röntgen', 'Planın muayeneden sonra değişebileceği'],
          ['Saç ekimi', 'Farklı açılardan fotoğraf ve önceki işlemler', 'Uygunluğa hekimin karar vereceği'],
          ['Estetik cerrahi', 'Beklenti, geçirilmiş ameliyatlar ve ilaçlar', 'Kalış süresi ve kontrol günleri'],
          ['Yüz cerrahisi', 'Fotoğraf ve nefes şikâyeti bilgisi', 'Ameliyat kararının yüz yüze verileceği'],
          ['Göz', 'Varsa son göz ölçümü ve lens kullanımı', 'Ön muayenede işlemin uygun bulunmayabileceği'],
          ['Tüp bebek', 'Önceki tedavi özeti ve tetkikler', 'Türkiye’deki yasal şartlar'],
        ],
      },
    },
    {
      id: 'uygunluk',
      kicker: 'Başlamadan önce',
      title: 'Hasta kazanımı çalışmasına ne zaman başlanır?',
      text: [
        'Geçerli [sağlık turizmi yetki belgesi](/saglik-turizmi-yetki-belgesi), yanıt verebilen bir ekip ve en az bir hedef dil gerekir. Başvuruyu karşılayacak kişi yoksa önce o düzeni kurarız; reklam bütçesini artırmak bu sorunu çözmez.',
        'Hasta sayısı sözü vermeyiz. İlk ülkeyi seçerken [hedef ülke seçimi](/blog/uluslararasi-seo-hedef-ulke-secimi) ve [yurt dışından hasta bulma](/blog/yurt-disindan-hasta-nasil-bulunur) rehberleri işinize yarayabilir.',
        'Kendi reklamınızla acente anlaşması arasında kaldıysanız [hasta bulma yöntemlerini](/blog/saglik-turizminde-hasta-nasil-bulunur) karşılaştırın. İşe yeni başlıyorsanız [sağlık turizmi nasıl yapılır](/saglik-turizmi/nasil-yapilir) rehberi adımları, [başvuru formları](/blog/saglik-turizmi-yetki-belgesi-basvuru-formlari) yazısı belgeleri anlatır. Teklif göndermeden önce [fiyat listesini](/saglik-turizmi-fiyat-listesi) hazırlayın. Pazarın büyüklüğünü [Türkiye’ye gelen sağlık turisti sayısı](/saglik-turizmi/gelen-turist-sayisi) ve [dünyada sağlık turizmi](/saglik-turizmi/dunyada) yazılarında görebilirsiniz.',
      ],
    },
  ],
};

export const PATIENT_ACQUISITION_EN = {
  cta: 'Let’s map your patient journey',
  sections: [
    {
      id: 'nedir',
      kicker: 'Service',
      title: 'How is international patient acquisition managed?',
      text: [
        'We bring every step between an enquiry from abroad and treatment into one plan: choosing the market, advertising and organic visibility, multilingual communication, assessment, quotes and CRM follow-up.',
        'Advertising is only the start. Patients move forward when someone replies in time, in their language, and the next step is clear. For promotion as a whole, see [health tourism digital marketing](/saglik-turizmi-dijital-pazarlama).',
      ],
    },
    {
      id: 'asamalar',
      kicker: 'Patient journey',
      title: 'Where do patients drop out?',
      text: ['Patients have a different question at each stage. We find the stage where most people are lost, then fix it.'],
      table: {
        head: ['Stage', 'The patient’s question', 'What we do'],
        rows: [
          ['Discovery', 'Where can I have this treatment?', 'Advertising, SEO and AI visibility in the target country'],
          ['Trust', 'Who is the physician, where is the facility, how does it work?', 'Pages in their language with physician and facility details'],
          ['First contact', 'Who will reply, and when?', 'Working hours, a first reply text and a named owner'],
          ['Assessment', 'Is it right for me?', 'A form for information and photos; the physician decides on suitability'],
          ['Quote', 'What does the price include?', 'An itemised quote template and a follow-up reminder'],
          ['Travel and aftercare', 'What happens when I arrive and when I go home?', 'Appointments, transfers and check-ups tracked in the CRM'],
        ],
      },
    },
    {
      id: 'teslimatlar',
      kicker: 'Deliverables',
      title: 'What do you receive?',
      text: ['The scope depends on what your clinic already has in place. We do not rebuild a step that works.'],
      steps: [
        ['Patient journey and sales funnel', 'We write down the stages, the owners and what moves a patient to the next stage.'],
        ['Country and language guide', 'It sets the language, tone and information to use in the target country.'],
        ['WhatsApp reply templates', 'Texts for common questions that your team can adapt. Medical questions go to the physician.'],
        ['Assessment form', 'It collects the information, documents and photos the physician needs, with the required consent.'],
        ['CRM record', 'The source, language and next step of each enquiry are visible in the [CRM](/hizmetler/saglik-turizmi-crm-yazilimi).'],
        ['Monthly review', 'We note the stage with the biggest loss and what will change that month.'],
      ],
    },
    {
      id: 'uygunluk',
      kicker: 'Before you start',
      title: 'When are you ready for patient acquisition?',
      text: [
        'You need a valid [health tourism certificate](/saglik-turizmi-yetki-belgesi), a team that can reply and at least one target language. If nobody can handle enquiries, we set that up first; a bigger ad budget does not solve it.',
        'We do not promise patient numbers. Our guides on [choosing a target country](/blog/uluslararasi-seo-hedef-ulke-secimi) and [finding patients abroad](/blog/yurt-disindan-hasta-nasil-bulunur) can help you pick the first market.',
        'If you are choosing between your own ads and agency agreements, compare the [ways to find patients](/blog/saglik-turizminde-hasta-nasil-bulunur). If you are new to the field, [how to start in health tourism](/saglik-turizmi/nasil-yapilir) covers the steps and the [application forms](/blog/saglik-turizmi-yetki-belgesi-basvuru-formlari) guide covers the paperwork. Prepare your [price list](/saglik-turizmi-fiyat-listesi) before sending quotes. For the size of the market, see [how many health tourists come to Türkiye](/saglik-turizmi/gelen-turist-sayisi) and [health tourism worldwide](/saglik-turizmi/dunyada).',
      ],
    },
  ],
};
