// Yüz cerrahisi sayfasının iki dilde özgün metni; branchPages.mjs üzerinden kullanılır.
// Dayanaklar (24.12.2026'da okundu): MedlinePlus yüz germe, burun estetiği ve göz kapağı sayfaları; CDC medikal turizm; Meta kişisel nitelikler ilkesi.

const FACELIFT = 'https://medlineplus.gov/ency/article/002989.htm';
const NOSE = 'https://medlineplus.gov/ency/article/002983.htm';
const EYELID = 'https://medlineplus.gov/ency/article/002977.htm';
const CDC = 'https://wwwnc.cdc.gov/travel/page/medical-tourism';
const M_ATTR = 'https://transparency.meta.com/policies/ad-standards/objectionable-content/privacy-violations-personal-attributes/';

export const FACE_TR = {
  h1: 'Yüz cerrahisi klinikleri için reklam ajansı ve sağlık turizmi iletişimi',
  metaDesc: 'Yüz cerrahisi reklam ajansı: burun, yüz germe ve göz kapağı ameliyatları için ayrı sayfa, iyileşme takvimi, yüz fotoğrafı izni, reklam dili, SEO ve GEO.',
  overview: 'Yüz ameliyatının sonucu saklanamaz; hasta bu yüzden cerrahı uzun uzun araştırır. Burun, yüz germe ve göz kapağı için ayrı anlatım kurar, iyileşmenin gerçek takvimini reklamdan önce gösteririz.',
  faq: [
    { q: 'Burun ve yüz germe aynı reklamda tanıtılabilir mi?', a: 'Ayırmanızı öneririz. İki ameliyatı düşünen kişilerin yaşı, sorusu ve iyileşme süresi çoğu zaman farklıdır. Ortak olan cerrahın tanıtımıdır; reklam ve açılış sayfası ameliyata göre ayrılır.' },
    { q: 'Simülasyon görseli kullanabilir miyiz?', a: 'Muayenede, cerrahın açıklamasıyla kullanılabilir. Reklamda sonuç vaadi gibi anlaşılır; bu yüzden önermiyoruz. Hastaya, çizimin bir tahmin olduğunu ve sonucun farklı olabileceğini yazılı söyleyin.' },
    { q: 'Hasta ne zaman son hâlini görür?', a: 'Ameliyata göre değişir ve cerrah açıklar. MedlinePlus, burun estetiğinde şişliğin çoğunun 2–3 ayda azaldığını, son görünümün ise bir yılı bulabildiğini yazıyor.' },
  ],
  cta: 'Yüz cerrahisi için plan isteyin',
  sections: [
    {
      id: 'yuz-cerrahisi-reklam-ajansi-ne-yapar',
      kicker: 'Kısa cevap',
      title: 'Yüz cerrahisi reklam ajansı ne yapar?',
      text: [
        'Yüz cerrahisi reklam ajansı; burun, yüz germe ve göz kapağı gibi ameliyatları yapan kliniğin yurt dışındaki hastaya doğru bilgiyle ulaşmasını sağlar. Cerrahın tanıtımını, ameliyat sayfalarını, reklamı ve başvuru takibini tek düzende yürütür.',
        'Meme ve vücut ameliyatları için [plastik cerrahi reklam ajansı](/plastik-cerrahi-reklam-ajansi) sayfasına bakın. Yurt dışına ücretli tanıtım, [sağlık turizmi yetki belgesi](/saglik-turizmi-yetki-belgesi) olan tesis adına yapılır. Sayfa metnini kendi ekibiniz yazacaksa [estetik ameliyat sayfası nasıl olmalı](/blog/estetik-ameliyat-sayfasi-nasil-olmali) rehberini, hastanın ilk mesajdan dönüşe kadarki yolunu görmek için [medikal turizm süreci](/saglik-turizmi/medikal) yazısını kullanın.',
      ],
    },
    {
      id: 'yuz-ameliyat-sayfalari',
      kicker: 'Ameliyat sayfaları',
      title: 'Burun, yüz germe ve göz kapağı sayfalarında ne yazmalı?',
      text: ['Her sayfa hastanın en çok çekindiği konudan başlar. Aşağıdaki bilgiler ABD Ulusal Tıp Kütüphanesi’nin hasta sayfalarından alınmış örneklerdir; sizin sayfanızdaki son metni cerrahınız yazar veya onaylar.'],
      table: {
        head: ['Ameliyat', 'Saklanmaması gereken risk', 'İyileşme örneği'],
        rows: [
          ['Burun estetiği', 'Nefes almanın kötüleşmesi, yeniden ameliyat ihtiyacı', 'Atel 1–2 hafta kalabilir'],
          ['Yüz germe', 'Kan birikmesi, yüz sinirinde genellikle geçici hasar', 'Şişlik ve morluk 10–14 gün veya daha uzun sürebilir'],
          ['Göz kapağı', 'Göz kuruluğu, iki kapağın eşit olmaması, nadiren görme kaybı', 'En az 2 hafta kontakt lens takılmaz'],
        ],
      },
      sources: [['MedlinePlus: burun estetiği (İngilizce)', NOSE], ['MedlinePlus: yüz germe (İngilizce)', FACELIFT], ['MedlinePlus: göz kapağı ameliyatı (İngilizce)', EYELID]],
    },
    {
      id: 'yuz-fotografi-izni',
      kicker: 'Görsel ve mahremiyet',
      title: 'Yüz fotoğrafı neden daha fazla dikkat ister?',
      text: [
        'Çünkü yüz, kişinin kendisidir; gözleri kapatmak çoğu zaman tanınmasını engellemez. Hastaya fotoğrafın nerede, hangi dilde ve ne kadar süre görüneceğini ayrı ayrı sorarız. Tedavi onayı, paylaşım izni yerine geçmez. Öncesi-sonrası için [görsel kurallarını](/blog/doktor-oncesi-sonrasi-fotograf) okuyun.',
        'Reklam cümlesi de kişinin yüzünü kusurlu göstermemeli. Meta, okuyanın kişisel bir özelliğini bildiğini ima eden metinlere izin vermiyor. “Burnunuzdan memnun değil misiniz?” yerine “Burun ameliyatından önce cerraha sorulacak beş soru” hem kurala daha uygun hem daha faydalıdır.',
      ],
      sources: [['Meta: kişisel nitelikler ilkesi (İngilizce)', M_ATTR]],
    },
    {
      id: 'yuz-cerrahisi-yolculuk',
      kicker: 'Yolculuk',
      title: 'Yurt dışından gelen yüz cerrahisi hastası nasıl takip edilir?',
      text: ['Hasta ülkesine çoğu zaman yüzü henüz şişken döner. İşe, düğüne veya fotoğraf çekimine yetişme beklentisi varsa bunu ameliyattan önce konuşmak gerekir.'],
      steps: [
        ['Tarihi konuşun', 'Form, yaklaşan önemli bir gün olup olmadığını sorar. Süre yetmiyorsa cerrah ameliyatı ertelemeyi önerebilir.'],
        ['Dönüşü cerrah belirlesin', 'Atel, dikiş ve kontrol günleri takvime yazılır. CDC, ameliyattan sonra uçmanın pıhtı riskini artırabileceğini belirtiyor; uçuş kararı satış ekibine bırakılmaz.'],
        ['Uzaktan kontrol', 'Hangi haftada, kimin arayacağı ve hangi belirtide acile gidileceği hastanın dilinde verilir. Kayıt [CRM](/hizmetler/saglik-turizmi-crm-yazilimi) içinde tutulur.'],
      ],
      sources: [['CDC: medikal turizm (İngilizce)', CDC]],
    },
    {
      id: 'yuz-cerrahisi-seo-geo',
      kicker: 'SEO ve GEO',
      title: 'Yüz cerrahisi SEO ve GEO çalışması nasıl kurulur?',
      text: [
        'Yüz cerrahisi SEO planında ameliyat adı, ülke ve hasta sorusu birlikte ele alınır: “burun ameliyatından kaç gün sonra uçulur”, “yüz germe izi nerede kalır” gibi. Cerrahın uzmanlık unvanı her dilde tam ve aynı yazılır; “yüz uzmanı” gibi belirsiz bir unvan kullanılmaz.',
        'Yapay zekâ araçları da aynı bilgiye bakar. [GEO](/saglik-turizmi-geo) çalışmasında cerrahın adı, uzmanlığı, ameliyatları ve çalıştığı tesisin doğru eşleşip eşleşmediğini kontrol ederiz. Arama tarafı [SEO](/saglik-turizmi-seo), cerrahın kendi görünürlüğü [doktor marka yönetimi](/doktor-marka-yonetimi) sayfasındadır.',
      ],
    },
    {
      id: 'yuz-cerrahisi-olcum',
      kicker: 'Ölçüm',
      title: 'Reklamın işe yaradığı nasıl anlaşılır?',
      text: [
        'Beğeni sayısıyla değil. Her ameliyat için cerrahla görüşen, cerrahın uygun bulduğu ve kontrolüne gelen kişiyi ayrı sayarız. Burun ve yüz germe aynı tabloda toplanırsa hangisinin bütçeyi hak ettiği görünmez.',
        'Karar uzun sürebildiği için sayfanızı okuyup ayrılan kişiye yeniden pazarlama ile iyileşme takvimi veya cerrahın soru-cevap videosu gösterilebilir. Bütçe ve kurulum [reklam yönetimi](/hizmetler/performans-pazarlama) sayfasında.',
      ],
    },
  ],
};

export const FACE_EN = {
  h1: 'Marketing agency for facial surgery clinics in health tourism',
  metaDesc: 'Facial surgery marketing: separate pages for rhinoplasty, facelift and eyelid surgery, honest recovery timelines, photo consent, ad wording, SEO and GEO.',
  overview: 'The result of facial surgery cannot be hidden, so patients research the surgeon for a long time. We present rhinoplasty, facelift and eyelid surgery separately and show the real recovery timeline before the ad.',
  faq: [
    { q: 'Can rhinoplasty and facelift share one ad?', a: 'We suggest separating them. People considering them often differ in age, questions and recovery time. The surgeon’s introduction can be shared; ads and landing pages should follow the operation.' },
    { q: 'Can we use simulation images?', a: 'They can be used in a consultation with the surgeon’s explanation. In an ad they look like a promise, so we advise against them. Tell patients in writing that a simulation is an estimate.' },
    { q: 'When does the patient see the final result?', a: 'It depends on the operation and the surgeon explains it. MedlinePlus says most swelling after rhinoplasty improves by 2 to 3 months, while the final result may take up to a year or longer.' },
  ],
  cta: 'Request a facial surgery plan',
  sections: [
    {
      id: 'yuz-cerrahisi-reklam-ajansi-ne-yapar',
      kicker: 'Short answer',
      title: 'What does a facial surgery marketing agency do?',
      text: [
        'It helps clinics that perform rhinoplasty, facelift and eyelid surgery reach patients abroad with correct information. The surgeon’s profile, operation pages, ads and inquiry tracking work as one system.',
        'For breast and body surgery, see [plastic surgery advertising](/plastik-cerrahi-reklam-ajansi). Paid promotion abroad is run for facilities with a [health tourism authorisation](/saglik-turizmi-yetki-belgesi). If your own team writes the pages, use our guide to [cosmetic surgery pages](/blog/estetik-ameliyat-sayfasi-nasil-olmali). To see the patient’s path from first message to follow-up, read [how medical tourism works](/saglik-turizmi/medikal).',
      ],
    },
    {
      id: 'yuz-ameliyat-sayfalari',
      kicker: 'Operation pages',
      title: 'What should rhinoplasty, facelift and eyelid pages say?',
      text: ['Each page begins with what worries patients most. The examples below come from patient pages of the US National Library of Medicine; your surgeon writes or approves the final text on your site.'],
      table: {
        head: ['Operation', 'Risk that should not be hidden', 'Recovery example'],
        rows: [
          ['Rhinoplasty', 'Worse breathing, need for further surgery', 'A splint may stay on for 1 to 2 weeks'],
          ['Facelift', 'Blood collecting under the skin, facial nerve damage that is usually temporary', 'Swelling and bruising for 10 to 14 days or longer'],
          ['Eyelid surgery', 'Dry eyes, eyelids that do not match, rarely loss of vision', 'No contact lenses for at least 2 weeks'],
        ],
      },
      sources: [['MedlinePlus: rhinoplasty', NOSE], ['MedlinePlus: facelift', FACELIFT], ['MedlinePlus: eyelid lift', EYELID]],
    },
    {
      id: 'yuz-fotografi-izni',
      kicker: 'Images and privacy',
      title: 'Why do face photos need extra care?',
      text: [
        'A face identifies the person, and covering the eyes often does not change that. Ask patients separately where, in which language and for how long a photo may appear. Consent to treatment is not consent to publication. Read the [before and after photo rules](/blog/doktor-oncesi-sonrasi-fotograf) first.',
        'Ad wording should not present a face as flawed either. Meta does not allow text that implies knowledge of a personal attribute. “Five questions to ask before rhinoplasty” is safer and more useful than “Unhappy with your nose?”.',
      ],
      sources: [['Meta: personal attributes policy', M_ATTR]],
    },
    {
      id: 'yuz-cerrahisi-yolculuk',
      kicker: 'Journey',
      title: 'How do you follow a facial surgery patient from abroad?',
      text: ['Patients often return home while their face is still swollen. If they expect to be ready for work, a wedding or photos, discuss it before surgery.'],
      steps: [
        ['Ask about dates', 'The form asks whether an important event is coming up. If there is not enough time, the surgeon may suggest waiting.'],
        ['Let the surgeon set the return', 'Splint, stitch and check-up days go into the calendar. The CDC notes that flying after surgery can increase the risk of blood clots, so the sales team does not decide the flight.'],
        ['Remote check-ups', 'Explain in the patient’s language who will call, in which week, and which symptoms need emergency care. Keep the record in the [CRM](/hizmetler/saglik-turizmi-crm-yazilimi).'],
      ],
      sources: [['CDC: medical tourism', CDC]],
    },
    {
      id: 'yuz-cerrahisi-seo-geo',
      kicker: 'SEO and GEO',
      title: 'How do you build SEO and GEO for facial surgery?',
      text: [
        'We plan around the operation, the country and the patient’s question, such as how soon you can fly after rhinoplasty or where facelift scars remain. The surgeon’s specialty title is written in full and consistently in every language, never as a vague “face expert”.',
        'AI tools read the same information. In [GEO](/saglik-turizmi-geo) work we check that the surgeon’s name, specialty, operations and facility are matched correctly. See [SEO](/saglik-turizmi-seo) for search and [doctor brand management](/doktor-marka-yonetimi) for the surgeon’s own visibility.',
      ],
    },
    {
      id: 'yuz-cerrahisi-olcum',
      kicker: 'Measurement',
      title: 'How do you know the advertising works?',
      text: [
        'Not by likes. For each operation we count people who spoke to the surgeon, were found suitable and attended their check-up. If rhinoplasty and facelift share one report, you cannot see which deserves the budget.',
        'Decisions can take time, so remarketing can show a recovery timeline or the surgeon’s answers to people who read your page and left. See [advertising management](/hizmetler/performans-pazarlama) for budget and setup.',
      ],
    },
  ],
};
