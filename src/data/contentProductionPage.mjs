// /hizmetler/icerik-produksiyon sayfasının Türkçe ve İngilizce gövde metni (ServiceSections.tsx ve scripts/prerender.js).
// Dayanak: 12.11.2025 tarihli ve 33075 sayılı Resmî Gazete, Sağlık Hizmetlerinde Tanıtım ve Bilgilendirme Yönetmeliği madde 5, 7, 8; 24.12.2026'da okundu.
// Sınır: metin, fotoğraf ve video üretimi. Paylaşım takvimi ve hesap yönetimi sosyal medya sayfasındadır.

const REG = 'https://www.resmigazete.gov.tr/eskiler/2025/11/20251112-2.htm';

export const CONTENT_PRODUCTION_TR = {
  cta: 'İlk çekim listesini birlikte çıkaralım',
  sections: [
    {
      id: 'neyi-kapsar',
      kicker: 'Kapsam',
      title: 'Sağlık turizmi içerik üretimi neyi kapsar?',
      image: 'dental_case_visual',
      alt: 'Diş hekimi muayenehanede hastaya tablet üzerinden tedavi planını anlatıyor',
      text: [
        'Sağlık turizmi içerik üretimi, yurt dışındaki hasta adayının karar vermeden önce sorduğu soruları metin, fotoğraf ve videoyla yanıtlamaktır. Medikal prodüksiyon bunun çekim tarafıdır: hekim anlatımı, klinik tanıtımı ve süreç videoları.',
        'Aynı çekimden web sitesi, sosyal medya ve reklam için ayrı parçalar çıkar. Bu yüzden önce kullanım yerini konuşur, sonra kamerayı açarız.',
      ],
    },
    {
      id: 'ne-cekilir',
      kicker: 'Planlama',
      title: 'Klinik video çekiminde önce ne çekilmeli?',
      text: ['Listeyi satış ekibinize en sık gelen sorular belirler. Bütçe sınırlıysa ilk iki satır iyi bir başlangıçtır.'],
      table: {
        head: ['İçerik', 'Yanıtladığı soru', 'Nerede kullanılır?'],
        rows: [
          ['Hekim anlatımı', 'Bu işlem nedir, kimler için uygun olmayabilir?', 'Tedavi sayfası, YouTube'],
          ['Hasta süreci videosu', 'Geldiğimde sırayla ne olacak?', 'Açılış sayfası, teklif mesajı'],
          ['Klinik ve ekip tanıtımı', 'Nereye gidiyorum, beni kim karşılayacak?', 'Ana sayfa, sosyal medya'],
          ['Yazılı soru-cevap', 'İyileşme ve kontrol nasıl ilerler?', 'Blog, SSS'],
        ],
      },
    },
    {
      id: 'tanitim-filmi',
      kicker: 'Tanıtım filmi',
      title: 'Klinik ve hastane tanıtım filminde neler olmalı?',
      text: [
        'Sağlık turizmi tanıtım filmi, binayı övmek için değil, yurt dışındaki hastanın “Nereye gidiyorum?” sorusunu yanıtlamak için çekilir. Hastane tanıtım filminde buna birimlerin nasıl birlikte çalıştığı da eklenir.',
      ],
      table: {
        head: ['Bölüm', 'Ne gösterilir?', 'Nelerden kaçınılır?'],
        rows: [
          ['Açılış', 'Kurumun adı, şehri ve hangi alanda çalıştığı', 'Uzun logo ve boş bina görüntüsü'],
          ['Ekip', 'Hekimin uzmanlığı ve hastayı karşılayan kişi', '“En iyi”, “lider” gibi sözler'],
          ['Süreç', 'Karşılama, muayene, işlem sonrası kontrol', 'Tedavi sonucu veya iyileşme sözü'],
          ['Mekân', 'Hastanın gerçekten göreceği alanlar', 'Kurumda olmayan cihaz veya oda'],
          ['Kapanış', 'Nasıl ve hangi dilde ulaşılacağı', 'İndirim ve kampanya çağrısı'],
        ],
      },
    },
    {
      id: 'doktor-video-cekimi',
      kicker: 'Branşlar',
      title: 'Doktor video çekiminde branşa göre ne anlatılır?',
      text: ['Her videoda tek soru yanıtlanır. Hekim ilk cümlede cevabı verir, sonra kimler için uygun olmadığını ve riskleri söyler. Konu örnekleri:'],
      table: {
        head: ['Branş', 'İlk video', 'Çekimde yardımcı görüntü'],
        rows: [
          ['Diş', 'İmplant tedavisi hangi aşamalardan oluşur?', 'Model üzerinde anlatım'],
          ['Saç ekimi', 'Kimler saç ekimine uygun değildir?', 'Çizimle ekim ve alım bölgesi'],
          ['Estetik cerrahi', 'Ameliyattan önce hangi ilaçlar konuşulur?', 'Muayene odasında hekim anlatımı'],
          ['Yüz cerrahisi', 'Burun ameliyatından sonra ilk hafta', 'Takvim ve basit çizim'],
          ['Göz', 'Lazer öncesinde neler ölçülür?', 'Hasta olmadan cihaz tanıtımı'],
          ['Tüp bebek', 'İlk görüşmede hangi belgeler gerekir?', 'Belge listesi; yayından önce hukuk görüşü'],
        ],
      },
    },
    {
      id: 'hasta-gorseli',
      kicker: 'Kurallar',
      title: 'Hasta görüntüsü kullanırken nelere dikkat edilir?',
      image: 'aesthetic_case_visual',
      alt: 'Estetik klinik ekibi dijital masada tedavi planı üzerinde çalışıyor',
      text: [
        'Hastanın yönetmelikteki formla açık rıza vermesi gerekir. Hasta görüntüyü yayından önce görebilir ve iznini istediği zaman geri alabilir. İzin karşılığında ödeme, indirim veya hediye verilemez.',
        'Yönetmelik, görsel içerikte sonradan değişiklik veya düzeltme yapılmasını ve ameliyat sırasındaki hasta görüntüsünün paylaşılmasını yasaklar. Bu nedenle hasta görüntüsüne rötuş yapmaz, ameliyathanede hastalı çekim planlamayız. Hasta hikâyesine yalnız yetki belgeli tesisin yurt dışına dönük hesabında ve belgelenmiş rızayla yer veririz.',
      ],
      sources: [['Resmî Gazete 33075: Sağlık hizmetlerinde tanıtım yönetmeliği, madde 7 ve 8', REG]],
    },
    {
      id: 'is-akisi',
      kicker: 'İş akışı',
      title: 'Medikal prodüksiyon nasıl ilerler?',
      text: ['Klinik çalışırken çekim yapılır. Bu yüzden hazırlık, çekim gününden daha önemlidir.'],
      steps: [
        ['Konu ve izinler', 'Soruları, konuşacak kişileri ve çekilecek alanları yazarız. Kadraja girebilecek hasta ve çalışanlar için izinler önceden tamamlanır.'],
        ['Çekim günü', 'Hekime ezber metin vermeyiz; kısa sorularla kendi anlatımını kaydederiz. Hasta kabul alanlarını randevu saatlerine göre planlarız.'],
        ['Kurgu ve editoryal onay', 'Hekim tıbbi bilgiyi, kurum izinleri ve son hâlini kontrol eder. Onaysız parça yayına verilmez.'],
      ],
    },
    {
      id: 'teslim',
      kicker: 'Teklif',
      title: 'Çekim teklifinde ve teslimde neler yazmalı?',
      text: ['Klinik tanıtım filmi fiyatı; çekim yeri ve günü, konuşacak kişi, dil ve kurgu sayısına göre değişir. Aynı işi karşılaştırabilmek için şu maddeleri yazılı isteyin.'],
      table: {
        head: ['Madde', 'Yazılı olması gereken'],
        rows: [
          ['Parçalar', 'Ana film, kısa videolar, fotoğraf ve kapak görsellerinin ayrı ayrı sayısı'],
          ['Biçim', 'Site için yatay, telefon için dikey kurgu'],
          ['Dil', 'Hangi dillerde altyazı veya seslendirme yapılacağı ve kimin kontrol edeceği'],
          ['Düzeltme', 'Kaç tur düzeltme yapılacağı ve onay süresi'],
          ['Kullanım hakkı', 'Müzik, görsel ve ham görüntünün nerede, ne süreyle kullanılabileceği'],
          ['İzinler', 'Görünen her kişinin imzalı izninin kimde saklanacağı'],
        ],
      },
    },
    {
      id: 'cok-dilli',
      kicker: 'Dil',
      title: 'Aynı video başka bir ülkede nasıl kullanılır?',
      text: [
        'Çoğu zaman altyazı yeterlidir; hekimin kendi sesi korunur. Altyazıyı o dili bilen biri kontrol eder, tıbbi terimler hekime sorulur. Yalnız çeviri yetmiyorsa giriş cümlesini ve örnekleri hedef ülkeye göre yeniden yazarız.',
        'Yurt dışına dönük sponsorlu tanıtım için hazırlanan parçalar Türkçe dışındaki dillerde çıkar. Hangi içeriğin hangi hesapta kullanılacağını [sağlık turizmi sosyal medya yönetimi](/hizmetler/sosyal-medya-yonetimi) sayfasında anlattık. Paylaşımları kendi ekibiniz yürütüyorsa [klinik sosyal medya kontrol listesi](/blog/klinik-sosyal-medya-yonetimi-nasil-yapilir) ve [doktorlar için içerik takvimi](/blog/doktor-sosyal-medya-icerik-takvimi) işinizi kolaylaştırır.',
      ],
    },
    {
      id: 'olcum',
      kicker: 'Ölçüm',
      title: 'İçeriğin işe yaradığı nasıl anlaşılır?',
      text: ['Sağlık turizmi içerik pazarlaması, yayından sonra da sürer. Klinik içerik yönetimi, neyin güncelleneceğine ve neyin kaldırılacağına düzenli olarak karar vermektir.'],
      table: {
        head: ['Gösterge', 'Ne anlatır?', 'Sonraki adım'],
        rows: [
          ['İzlemenin bırakıldığı an', 'Girişin uzun veya konunun belirsiz olduğunu', 'Girişi kısaltmak'],
          ['Sayfadan gelen başvuru', 'Videonun soruyu yanıtlayıp yanıtlamadığını', 'Eksik bilgiyi sayfaya eklemek'],
          ['Ekibe gelen tekrar sorular', 'İçerikte eksik kalan konuyu', 'Yeni çekim listesine almak'],
          ['Tıbbi bilginin tarihi', 'İçeriğin güncel olup olmadığını', 'Hekime yeniden kontrol ettirmek'],
        ],
      },
    },
  ],
};

export const CONTENT_PRODUCTION_EN = {
  cta: 'Plan your first shoot list with us',
  sections: [
    {
      id: 'neyi-kapsar',
      kicker: 'Scope',
      title: 'What does content production for medical tourism cover?',
      image: 'dental_case_visual',
      text: [
        'It means answering the questions patients abroad ask before they decide, using text, photos and video. Medical production is the filming side: physicians explaining treatments, clinic introductions and videos about the process.',
        'One shoot can provide separate pieces for the website, social media and advertising. That is why we agree where the content will be used before we start filming.',
      ],
    },
    {
      id: 'ne-cekilir',
      kicker: 'Planning',
      title: 'What should a clinic film first?',
      text: ['The questions your patient team hears most often decide the list. If the budget is limited, the first two rows are a good start.'],
      table: {
        head: ['Content', 'Question it answers', 'Where is it used?'],
        rows: [
          ['Physician explanation', 'What is this treatment, and who may it not suit?', 'Treatment page, YouTube'],
          ['Patient process video', 'What happens, step by step, when I arrive?', 'Landing page, quote message'],
          ['Clinic and team introduction', 'Where am I going, and who will meet me?', 'Homepage, social media'],
          ['Written questions and answers', 'How do recovery and follow-up work?', 'Blog, FAQ'],
        ],
      },
    },
    {
      id: 'hasta-gorseli',
      kicker: 'Rules',
      title: 'What applies when patients appear on camera?',
      image: 'aesthetic_case_visual',
      text: [
        'In Türkiye, the patient must give explicit consent on the form set by the regulation. Patients may see the material before publication and can withdraw consent at any time. They cannot receive payment, discounts or gifts in return.',
        'The regulation bans altering visual content afterwards and sharing images of patients during surgery. We therefore do not retouch patient images or plan shoots with patients in the operating theatre. Patient stories appear only on an authorised facility’s account for abroad, with documented consent.',
      ],
      sources: [['Official Gazette 33075: regulation on promotion in health services, articles 7 and 8 (in Turkish)', REG]],
    },
    {
      id: 'is-akisi',
      kicker: 'Workflow',
      title: 'How does a medical production run?',
      text: ['The clinic keeps working while we film, so preparation matters more than the shooting day itself.'],
      steps: [
        ['Topics and consents', 'We write down the questions, speakers and areas to film. Consents for patients and staff who may appear are completed beforehand.'],
        ['Shooting day', 'We do not give physicians a script to memorise. Short questions help them explain in their own words. Filming in patient areas is planned around appointments.'],
        ['Editing and approval', 'The physician checks medical information; your organisation checks consents and the final version. Nothing is released without approval.'],
      ],
    },
    {
      id: 'cok-dilli',
      kicker: 'Languages',
      title: 'How can the same video work in another country?',
      text: [
        'Subtitles are often enough and keep the physician’s own voice. Someone who speaks the language checks them, and medical terms are confirmed with the physician. When translation is not enough, we rewrite the opening and examples for the target country.',
        'Pieces for sponsored promotion abroad are produced in languages other than Turkish. Our [social media management](/hizmetler/sosyal-medya-yonetimi) page explains which content belongs on which account. If your own team publishes, our [clinic social media checklist](/blog/klinik-sosyal-medya-yonetimi-nasil-yapilir) and [content calendar for doctors](/blog/doktor-sosyal-medya-icerik-takvimi) will help.',
      ],
    },
    {
      id: 'olcum',
      kicker: 'Measurement',
      title: 'How do you know the content works?',
      text: ['The work continues after publication. Managing clinic content means deciding regularly what to update and what to remove.'],
      table: {
        head: ['Indicator', 'What does it show?', 'Next step'],
        rows: [
          ['The moment people stop watching', 'The opening is too long or the topic unclear', 'Shorten the opening'],
          ['Inquiries from the page', 'Whether the video answers the question', 'Add missing information to the page'],
          ['Questions your team still hears', 'A topic the content does not cover', 'Add it to the next shoot list'],
          ['Date of the medical information', 'Whether the content is current', 'Ask the physician to review it again'],
        ],
      },
    },
  ],
};
