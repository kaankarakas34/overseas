// /doktor-pr-medya-tanitimi hizmet sayfasının (D08) iki dildeki tek kaynağı: React sayfası ve scripts/prerender.js.
// Dayanak: 33075 sayılı Resmî Gazete (madde 5 ve 9); 25.12.2026'da okundu.
// Yayın garantisi, isim verilen yayın kuruluşu veya geçmiş yayın sayısı yazılmaz; elimizde doğrulanmış kayıt yok.

const RULE = 'https://www.resmigazete.gov.tr/eskiler/2025/11/20251112-2.htm';

const PAGE = { path: '/doktor-pr-medya-tanitimi', updated: '2026-12-25', hasEnglish: true };

export const DOCTOR_PR_TR = {
  ...PAGE,
  lang: 'tr',
  serviceName: 'Doktor PR ve Medya Danışmanlığı',
  serviceCategory: 'Hekim basın iletişimi',
  title: 'Doktor PR ve Medya Danışmanlığı | Overseas Marketing',
  description: 'Doktor PR danışmanlığı: gazeteciye hangi konu gider, TV programından önce ne imzalanır, haber ne zaman örtülü reklam sayılır ve nasıl hazırlanılır?',
  h1: 'Doktor PR ve medya danışmanlığı',
  lede: 'Basında yer almak için övgü değil, topluma yarayan bir bilgi gerekir. Konuyu ve hazırlığı birlikte yaparız, yayına gazeteci karar verir.',
  answer: {
    title: 'Doktor PR danışmanlığı nedir?',
    text: 'Doktor PR danışmanlığı, hekimin uzmanlık alanındaki bilgisini gazetecinin kullanabileceği bir konuya dönüştürür. Konu seçimini, kısa basın notunu, röportaj hazırlığını ve yayın sonrası kontrolü kapsar. Ücretli övgü yazısı veya yayın garantisi içermez; hangi görüşün yayımlanacağına yayın kuruluşu karar verir.',
  },
  sections: [
    {
      id: 'fark',
      title: 'Bağımsız haber ile örtülü reklam nasıl ayrılır?',
      intro: 'Yönetmelik örtülü reklamı da yasaklar. Metnin haber sayfasında durması onu haber yapmaz.',
      table: {
        head: ['Konu', 'Editoryal uzman görüşü', 'Örtülü reklam riski'],
        rows: [
          ['Konuyu kim seçti?', 'Gazeteci, kamu yararına bakarak', 'Hekim veya ajans, ücret karşılığında'],
          ['Metin ne anlatıyor?', 'Hastalığı, riski, korunmayı', 'Hekimi, kliniği, başarı iddiasını'],
          ['Son cümle', 'Genel sağlık önerisi', 'Telefon, adres veya randevu çağrısı'],
          ['Kaynak', 'Çalışma, rehber veya kurum', 'Yalnız hekimin kendi sözü'],
          ['İlişki', 'Varsa açıkça yazılır', 'Gizlenir'],
        ],
      },
      outro: 'Para ödenen sağlık yazısının üstüne “reklam” yazmak hekim için sorunu çözmez, çünkü reklamın kendisi yasaktır. Sınırlar [doktor reklam yasağı](/blog/doktor-reklam-yasagi-2026) sayfasında.',
    },
    {
      id: 'konular',
      title: 'Hangi konular gazetecinin ilgisini çeker?',
      items: [
        ['Mevsimlik sağlık sorusu', 'Yazın güneş ve göz sağlığı, okul açılırken çocuklarda diş kontrolü. Mevsimden birkaç hafta önce hazırlanır.'],
        ['Yanlış bilgiyi düzeltme', 'Sosyal medyada yayılan bir iddia ve bilimsel karşılığı. İddia sahibinin adı değil, bilginin kendisi konuşulur.'],
        ['Yeni bir araştırma', 'Çalışma ne buldu, kaç kişiyle yapıldı, neyi göstermiyor? Tek çalışma kesin sonuç gibi sunulmaz.'],
        ['Toplumu ilgilendiren soru', 'Tarama, korunma veya ikinci görüş gibi herkesin işine yarayan konular.'],
      ],
      outro: '“Yeni kliniğimiz açıldı” veya “bu cihaz bizde var” haber değil, tanıtımdır. Bu konularla gazeteciye gitmeyiz.',
    },
    {
      id: 'hazirlik',
      title: 'Basın dosyasında neler olmalı?',
      bullets: [
        'Tescilli uzmanlık, akademik unvan ve çalışılan kurum',
        'Beş altı cümlelik tarafsız özgeçmiş ve güncel bir portre fotoğrafı',
        'Görüş verebileceğiniz üç konu, her biri için tek cümlelik ana mesaj',
        'Sayı kullanılan her cümlenin kaynağı',
        'Firma, dernek veya kurum ilişkileri',
        'Aynı gün cevap verebileceğiniz saatler',
      ],
      outro: 'Özgeçmişin aslı web sitenizde durur, basına aynı metin gider. Nasıl yazılacağı [doktor web sitesi rehberinde](/blog/doktor-web-sitesi-nasil-olmali).',
    },
    {
      id: 'tv',
      title: 'TV ve radyo programından önce ne yapılır?',
      intro: 'Yönetmeliğin 9. maddesi, sağlık programına katılan hekimin programdan önce Ek-3 taahhütnamesini iki nüsha imzalamasını şart koşar. Bir örneği yayın kuruluşunda en az beş yıl saklanır.',
      steps: [
        ['Davetin niteliğini sorun', 'Program için sizden ücret isteniyor mu, ekranda telefon veya klinik adı çıkacak mı? İkisinden biri varsa katılmadan önce avukatınıza danışın.'],
        ['Taahhütnameyi okuyup imzalayın', 'Bir nüshasını siz de saklayın.'],
        ['Üç cümle hazırlayın', 'Ne oluyor, kimler dikkat etmeli, ne zaman hekime gidilmeli?'],
        ['Kişisel teşhis koymayın', 'İzleyici sorusuna genel bilgi verilir. Görülmeyen hastaya tedavi önerilmez.'],
        ['Kaydı izleyin', 'Alt yazıda unvan, kurum veya sözünüz yanlışsa düzeltme isteyin.'],
      ],
      outro: 'Yayınlar şikâyet üzerine veya kendiliğinden incelenebilir. Aykırılık bulunursa hem hekim hem yayın kuruluşu için işlem yapılabilir.',
    },
    {
      id: 'surec',
      title: 'Doktor medya danışmanlığı nasıl yürür?',
      steps: [
        ['Eski yayınları buluruz', 'Adınızla çıkan haberleri, yanlış unvanları ve ücretli görünen yazıları listeleriz.'],
        ['Konu takvimi kurarız', 'Üç aylık dönem için mevsime ve uzmanlığınıza uygun konular seçeriz.'],
        ['Notu yazarız', 'Bir sayfayı geçmeyen, kaynaklı bir metin. Yayından önce siz onaylarsınız.'],
        ['Doğru gazeteciye göndeririz', 'Sağlık alanında çalışan ve konuyla ilgisi olan kişilere. Toplu gönderim yapmayız.'],
        ['Yayını kontrol ederiz', 'Bağlantıyı, tarihi ve sizden alınan cümleyi kaydeder, hata varsa düzeltme isteriz.'],
      ],
    },
    {
      id: 'olcum',
      title: 'PR çalışmasının sonucu nasıl okunur?',
      table: {
        head: ['Bakılan', 'İyi işaret', 'Tek başına yetmeyen'],
        rows: [
          ['Yayın', 'Gazetecinin kendi yazdığı haberde doğru görüş', 'Aynı metnin çok sayıda sitede kopyası'],
          ['Doğruluk', 'Unvan, kurum ve cümle doğru', 'Büyük başlık'],
          ['Tekrar', 'Gazetecinin yeniden araması', 'Bir kerelik yayın'],
          ['Arama', 'Adınız aranınca haberin çıkması', 'Tahmini erişim sayısı'],
        ],
      },
      outro: 'Yayınları kendi sitenizde paylaşırken övgü bölümünü değil, bilgiyi öne çıkarın. Adınızla çıkan diğer sonuçlar için [doktor dijital görünürlük analizi](/blog/doktor-dijital-gorunurluk-analizi) yapılabilir.',
    },
  ],
  faqTitle: 'Sık sorulan sorular',
  faq: [
    ['Haberin yayımlanacağını garanti ediyor musunuz?', 'Hayır. Kararı yayın kuruluşu verir. Yayın garantisi satılıyorsa çoğu zaman ortada ücretli bir metin vardır.'],
    ['Ücretli tanıtım yazısı yaptırabilir miyim?', 'Yurt içinde hekim için yaptırmanızı önermeyiz. Ücretle yayımlanan tanıtım, reklam yasağı kapsamında değerlendirilebilir.'],
    ['Gazeteci yayından önce metni gösterir mi?', 'Göstermek zorunda değildir. Tıbbi bir hata olmaması için yalnız sizin cümlelerinizi teyit etmesini rica edebilirsiniz.'],
    ['Podcast de aynı kurallara girer mi?', 'Tanıtım ilkeleri internet yayınları için de geçerlidir. Ek-3 taahhütnamesi maddede radyo ve televizyon için yazılıdır; podcast için gerekip gerekmediğini avukatınıza sorun.'],
    ['Hastamın hikâyesini anlatabilir miyim?', 'Tanınabilecek bir hasta hikâyesini basına vermeyin. Konuyu genel bilgiyle anlatmak daha güvenlidir.'],
  ],
  sourcesTitle: 'Kaynaklar',
  sources: [['Resmî Gazete 33075: Sağlık Hizmetlerinde Tanıtım ve Bilgilendirme Yönetmeliği', RULE]],
  related: {
    title: 'İlgili sayfalar',
    text: 'Bu sayfa hukuki görüş değildir. Meslektaşlara yönelik iletişim için [LinkedIn yönetimi](/doktorlar-icin-linkedin-pazarlamasi), bütün kanalların tek planı için [doktor marka yönetimi](/doktor-marka-yonetimi) sayfasına bakın.',
  },
  cta: { title: 'Hangi konuda görüş verebilirsiniz?', text: 'Uzmanlığınızı ve en çok konuştuğunuz üç konuyu yazın. Hangisinin haber değeri taşıdığını birlikte değerlendirelim.', button: 'Ön Görüşme Al' },
};

export const DOCTOR_PR_EN = {
  ...PAGE,
  lang: 'en',
  serviceName: 'PR and Media Consultancy for Doctors',
  serviceCategory: 'Press communication for doctors',
  title: 'PR and Media Consultancy for Doctors | Overseas',
  description: 'PR for doctors in Turkey: which topics interest journalists, what to sign before a TV programme and when a news item counts as hidden advertising.',
  h1: 'PR and media consultancy for doctors',
  lede: 'Getting into the press takes information the public can use, not praise. We work on the topic and preparation together; the journalist decides what is published.',
  answer: {
    title: 'What is PR consultancy for doctors?',
    text: 'It turns a doctor’s knowledge within their specialty into a topic a journalist can use. It covers choosing the topic, a short press note, interview preparation and a check after publication. It does not include paid praise or guaranteed coverage; the publisher decides which comments to use.',
  },
  sections: [
    {
      id: 'fark',
      title: 'How does independent news differ from hidden advertising?',
      intro: 'Turkey’s regulation bans hidden advertising too. Appearing on a news page does not make a text news.',
      table: {
        head: ['Topic', 'Expert comment', 'Risk of hidden advertising'],
        rows: [
          ['Who chose the topic?', 'The journalist, for its public value', 'The doctor or agency, for a fee'],
          ['What is it about?', 'The condition, risks and prevention', 'The doctor, the clinic, claims of success'],
          ['Last sentence', 'General health advice', 'A phone number, address or call to book'],
          ['Source', 'A study, guideline or institution', 'Only the doctor’s own word'],
          ['Ties', 'Stated openly, if any', 'Hidden'],
        ],
      },
      outro: 'Labelling a paid health article as “advertising” does not solve the problem for a doctor, because the advertising itself is banned. See the [doctor advertising ban](/blog/doktor-reklam-yasagi-2026).',
    },
    {
      id: 'konular',
      title: 'Which topics interest journalists?',
      items: [
        ['A seasonal health question', 'Sun and eye health in summer, or children’s dental checks before school starts. Prepare it a few weeks ahead.'],
        ['Correcting false information', 'A claim spreading on social media and what the evidence says. Discuss the information, not the person who made the claim.'],
        ['A new study', 'What did it find, how many people took part and what does it not show? One study is not presented as final proof.'],
        ['A question that concerns the public', 'Topics useful to everyone, such as screening, prevention or second opinions.'],
      ],
      outro: '“Our new clinic is open” or “we have this device” is promotion, not news. We do not take such topics to journalists.',
    },
    {
      id: 'hazirlik',
      title: 'What should a press file contain?',
      bullets: [
        'Registered specialty, academic title and workplace',
        'A neutral biography of five or six sentences and a recent portrait',
        'Three topics you can comment on, with one main message for each',
        'The source of every figure you use',
        'Any ties to companies, associations or institutions',
        'The hours when you can reply the same day',
      ],
      outro: 'Keep the original biography on your website and send the press the same text. Our [website guide for doctors](/blog/doktor-web-sitesi-nasil-olmali) explains how to write it.',
    },
    {
      id: 'tv',
      title: 'What must you do before a TV or radio programme?',
      intro: 'Under article 9 of the regulation, a doctor taking part in a health programme must sign two copies of the undertaking in Annex 3 beforehand. The broadcaster keeps one for at least five years.',
      steps: [
        ['Ask what kind of invitation it is', 'Are you asked to pay? Will a phone number or clinic name appear on screen? If either is true, speak to your lawyer before you accept.'],
        ['Read and sign the undertaking', 'Keep a copy yourself.'],
        ['Prepare three sentences', 'What is happening, who should take care, and when should they see a doctor?'],
        ['Do not diagnose individuals', 'Give viewers general information. Do not recommend treatment for a patient you have not examined.'],
        ['Watch the recording', 'If your title, workplace or words are wrong, ask for a correction.'],
      ],
      outro: 'Broadcasts can be reviewed after a complaint or on the authorities’ own initiative. If a breach is found, action can follow for both the doctor and the broadcaster.',
    },
    {
      id: 'surec',
      title: 'How does the work proceed?',
      steps: [
        ['We find earlier coverage', 'We list news that mentions you, wrong titles and articles that look paid for.'],
        ['We set a topic calendar', 'We choose topics for three months that suit the season and your specialty.'],
        ['We write the note', 'A sourced text of no more than one page. You approve it before it goes out.'],
        ['We send it to the right journalist', 'People who cover health and have an interest in the topic. We do not send mass emails.'],
        ['We check the result', 'We record the link, the date and your quote, and ask for a correction if something is wrong.'],
      ],
    },
    {
      id: 'olcum',
      title: 'How do you judge the result?',
      table: {
        head: ['What we check', 'A good sign', 'Not enough on its own'],
        rows: [
          ['Coverage', 'Your comment, correctly used in the journalist’s own article', 'The same text copied across many sites'],
          ['Accuracy', 'Correct title, workplace and quote', 'A big headline'],
          ['Repeat contact', 'The journalist calls again', 'A single appearance'],
          ['Search', 'The article appears for your name', 'Estimated reach'],
        ],
      },
      outro: 'When you share coverage on your own site, highlight the information, not the praise. To review the other results for your name, use our [visibility check for doctors](/blog/doktor-dijital-gorunurluk-analizi).',
    },
  ],
  faqTitle: 'Frequently asked questions',
  faq: [
    ['Do you guarantee coverage?', 'No. The publisher decides. When coverage is sold with a guarantee, it is usually a paid text.'],
    ['Can I pay for a promotional article?', 'We do not recommend it for doctors in Turkey. Paid promotion may fall under the advertising ban.'],
    ['Will the journalist show me the text first?', 'They do not have to. To avoid a medical mistake, you can ask them to confirm only your own quotes.'],
    ['Do the same rules apply to podcasts?', 'The promotion rules also cover content on the internet. The article on the Annex 3 undertaking mentions radio and television; ask your lawyer whether a podcast needs one.'],
    ['Can I tell a patient’s story?', 'Do not give the press a story from which a patient could be recognised. Explaining the topic in general terms is safer.'],
  ],
  sourcesTitle: 'Sources',
  sources: [['Official Gazette 33075: regulation on health promotion and information (Turkish)', RULE]],
  related: {
    title: 'Related pages',
    text: 'This page is not legal advice. For contact with colleagues, see [LinkedIn management for doctors](/doktorlar-icin-linkedin-pazarlamasi). For one plan across all channels, see [doctor brand management](/doktor-marka-yonetimi).',
  },
  cta: { title: 'What could you comment on?', text: 'Tell us your specialty and the three topics you discuss most. We will look at which of them could interest a journalist.', button: 'Request a Consultation' },
};
