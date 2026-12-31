// /doktor-marka-yonetimi hizmet sayfasının (D01) iki dildeki tek kaynağı: React sayfası ve scripts/prerender.js.
// Bu sayfa hizmetin kapsamını ve çalışma biçimini anlatır. Site içeriği, muayenehane kurulumu ve görünürlük kontrolü doctorGuides.mjs rehberlerinde,
// yasağın ayrıntısı /blog/doktor-reklam-yasagi-2026 sayfasındadır.
// Dayanak: 12.11.2025 tarihli ve 33075 sayılı Resmî Gazete'deki yönetmelik (madde 4, 5, 7, 8); 25.12.2026'da okundu.

const RULE = 'https://www.resmigazete.gov.tr/eskiler/2025/11/20251112-2.htm';
const PROFILE = 'https://support.google.com/business/answer/3038177';

const PAGE = { path: '/doktor-marka-yonetimi', updated: '2026-12-30', hasEnglish: true };
const WEB = { name: 'web_landing_page_design', width: 1200, height: 670 };
const AI = { name: 'geo_ai_search', width: 1200, height: 670 };

export const DOCTOR_BRAND_TR = {
  ...PAGE,
  lang: 'tr',
  serviceName: 'Doktor Marka Yönetimi',
  serviceCategory: 'İçerik ve marka yönetimi',
  title: 'Doktor Marka Yönetimi ve Dijital İtibar | Overseas',
  description: 'Doktor marka yönetimi: hekimin uzmanlık bilgisini sitede, Google’da, sosyal medyada ve yapay zekâda doğru ve mevzuata uygun gösterme çalışması.',
  h1: 'Doktor marka yönetimi',
  lede: 'Hasta adınızı arattığında doğru uzmanlığı, doğru adresi ve sizin onayladığınız bilgiyi görsün. Çalışmayı bunun üzerine kurarız.',
  answer: {
    title: 'Doktor marka yönetimi nedir?',
    text: 'Doktor marka yönetimi, hekimin uzmanlığını, eğitimini, çalıştığı yeri ve sağlık bilgilendirmesini bütün dijital kanallarda tutarlı hale getirme çalışmasıdır. Web sitesini, Google kayıtlarını, sosyal medyayı, basını ve yapay zekâ yanıtlarını kapsar. Türkiye’de reklam yasağı nedeniyle övgüye değil, doğrulanabilir bilgiye dayanır.',
  },
  sections: [
    {
      id: 'kapsam',
      title: 'Doktor marka yönetimi hizmeti neleri kapsar?',
      intro: 'Her hekime aynı paketi önermeyiz. Önce hangi kanalda eksik veya yanlış bilgi olduğuna bakar, kapsamı ona göre seçeriz.',
      table: {
        head: ['Alan', 'Ne yaparız?', 'Elinizde ne kalır?'],
        rows: [
          ['Dijital kimlik', 'Ad, unvan, uzmanlık ve kurum bilgisini tek metinde toplarız', 'Onaylı hekim bilgi sayfası'],
          ['Web sitesi', 'Hekim, tedavi ve iletişim sayfalarını planlarız', 'Sayfa planı ve metinler'],
          ['SEO', 'Adınız ve uzmanlığınızla yapılan aramaları inceleriz', 'Öncelikli düzeltme listesi'],
          ['Doktor GEO', 'Yapay zekâ araçlarının sizi nasıl anlattığını ölçeriz', 'Soru, yanıt ve kaynak tablosu'],
          ['[Sosyal medya yönetimi](/hizmetler/sosyal-medya-yonetimi)', 'Bilgilendirici konuları ve yayın takvimini hazırlarız', 'Onayınıza sunulan içerikler'],
          ['Video', 'Sizin anlatacağınız konuları ve soruları hazırlarız', 'Çekim planı ve kısa videolar'],
          ['Dijital itibar', 'Yanlış kayıtları ve yeni yorumları izleriz', 'Düzeltme ve başvuru kaydı'],
          ['Basın', 'Uzmanlığınıza uygun editoryal konu öneririz', 'Konu önerileri ve hekim bilgi notu'],
        ],
      },
    },
    {
      id: 'kisisel-marka',
      title: 'Doktor kişisel marka yönetimi neyle başlar?',
      intro: 'Logo veya paylaşım takvimiyle değil, doğrulanabilir mesleki bilgiyle başlar. Hekim marka yönetiminde ilk iş şu dört soruyu cevaplamaktır.',
      items: [
        ['Kimsiniz?', 'Tescilli uzmanlığınız, akademik unvanınız, eğitiminiz ve yayınlarınız. Belgesi olmayan bilgiyi kullanmayız.'],
        ['Hangi konularda konuşacaksınız?', 'Uzmanlık alanınız içinde, hastaların en çok sorduğu birkaç konu seçeriz. Her konuda paylaşım yapan hesap neyi iyi bildiğinizi göstermez.'],
        ['Nasıl anlatıyorsunuz?', 'Muayenedeki konuşma biçiminizi dinler, metinleri ona yaklaştırırız. Hasta karşısında başka biriyle karşılaşmamalı.'],
        ['Neyi söylemeyeceksiniz?', 'Fiyat, üstünlük, sonuç vaadi ve hasta mahremiyeti için baştan yazılı bir sınır koyarız.'],
      ],
      outro: 'Doktor markalaşma danışmanlığında bu metin hazır olmadan tasarıma ve paylaşıma geçmeyiz. Biyografi örneği [doktor web sitesi rehberinde](/blog/doktor-web-sitesi-nasil-olmali). Tanıtım yasağı içinde nasıl kurulacağını [doktor kişisel markası](/blog/doktor-kisisel-marka-reklam-yasagi) yazısında anlattık.',
    },
    {
      id: 'mevzuat',
      title: 'Mevzuata uygun uzmanlık iletişimi nasıl olur?',
      intro: '12 Kasım 2025 tarihli yönetmelik, sağlık hizmetinde örtülü ve açık reklamı yasaklar; bilgilendirmeye izin verir. Sık istenen işlerin karşılığı şöyledir:',
      table: {
        head: ['Sık istenen', 'Kural', 'Yerine ne yapılır?'],
        rows: [
          ['Hasta memnuniyet videosu', 'Teşekkür ve memnuniyet reklam niteliğinde paylaşılamaz', 'Hekimin tedavi sürecini anlattığı video'],
          ['“Alanında en iyi” ifadesi', 'Üstünlük iddiası yasaktır', 'Eğitim, unvan ve yayın bilgisi'],
          ['Fiyat ve kampanya duyurusu', 'Yasaktır', 'Sürecin ve risklerin açık anlatımı'],
          ['Gönderiyi ücretle öne çıkarmak', 'Hekimin tanıtımında kullanılamaz', 'Site, Google kaydı ve düzenli bilgi içeriği'],
          ['Öncesi ve sonrası fotoğraf', 'Yazılı onam, tarih ve uyarı metni gibi şartlara bağlıdır', 'Şartlar tamamsa paylaşım, değilse çizim veya anlatım'],
        ],
      },
      outro: 'Sağlık bilgisini yalnız yetkili hekim verebilir. Bu yüzden metni biz düzenleriz, tıbbi içeriği siz verir ve yayından önce onaylarsınız. Ayrıntılar [doktor reklam yasağı](/blog/doktor-reklam-yasagi-2026) sayfasında; son hukuki değerlendirme avukatınıza aittir.',
    },
    {
      id: 'web-seo-geo',
      title: 'Web sitesi, SEO ve GEO birlikte nasıl çalışır?',
      image: { ...WEB, alt: 'Dizüstü bilgisayar ve telefonda açık örnek sağlık turizmi web sitesi tasarımı', caption: 'Temsilî tasarım görselidir.' },
      items: [
        ['Web sitesi', 'Hekim bilgisinin asıl kaynağıdır. Unvan veya adres değiştiğinde önce burası güncellenir. [Doktor web sitesi tasarımı](/doktor-web-sitesi-tasarimi)'],
        ['SEO', 'Google’ın bu sayfaları bulmasını ve adınızla uzmanlığınızı eşleştirmesini kolaylaştırır.'],
        ['GEO', 'ChatGPT ve Gemini gibi araçların doğru kaynağa ulaşıp ulaşmadığına bakar. Yanlış cevabın hangi sayfadan geldiğini bulmaya çalışırız.'],
      ],
      outro: 'Bu iki çalışmanın ayrıntısı [doktorlar için SEO ve GEO](/doktorlar-icin-seo-ve-geo) sayfasındadır. Tek tek adımlar için [doktor ChatGPT’de nasıl görünür](/blog/doktor-chatgptde-nasil-gorunur) ve [doktor entity SEO](/blog/doktor-entity-seo-nedir) yazılarını okuyun.',
    },
    {
      id: 'sosyal-medya',
      title: 'Doktor sosyal medya yönetimi nasıl yürür?',
      steps: [
        ['Soruları toplarız', 'Muayenede ve telefonda en çok duyduğunuz soruları listeleriz.'],
        ['Konuyu birlikte seçeriz', 'Her içerik tek bir soruyu cevaplar.'],
        ['Siz anlatırsınız', 'Kısa bir çekim veya ses kaydı yeterlidir. Tıbbi bilgiyi ajans uydurmaz.'],
        ['Metni ve kuralı kontrol ederiz', 'Görsel, onam, etiket ve ifade yayından önce kontrol edilir.'],
        ['Onayınızla yayımlarız', 'Onaylamadığınız içerik yayına girmez.'],
      ],
      outro: 'Kanal seçimi için [YouTube ve Instagram](/doktorlar-icin-youtube-instagram-icerik-pazarlamasi) ile [LinkedIn](/doktorlar-icin-linkedin-pazarlamasi) sayfalarına, sınırlar için [sosyal medya kurallarına](/blog/doktor-sosyal-medya-kurallari) bakın.',
    },
    {
      id: 'itibar',
      title: 'Doktor dijital itibar yönetimi ne işe yarar?',
      intro: 'Doktor dijital itibar yönetimi, adınız arandığında çıkan bilgiyi düzenli kontrol etmek ve yanlış olanı düzeltmektir. Olumsuz yorumu gizlemek veya olumlu yorum satın almak bu işin parçası değildir.',
      image: { ...AI, alt: 'Yapay zekâ aramalarında ülkelere göre görünürlüğü gösteren örnek GEO paneli', caption: 'Temsilî panel görselidir, müşteri verisi içermez.' },
      bullets: [
        'Eski çalışma yeri, yanlış telefon ve hatalı uzmanlık kayıtlarını buluruz.',
        'Kaydı yayımlayan kuruma gönderilecek düzeltme metnini hazırlarız.',
        'Yoruma yanıt taslağında hastanın kimliğini, tanısını veya tedavisini yazmayız.',
        'Basında ücretli övgü yerine uzmanlığınıza dayanan konular öneririz.',
      ],
      outro: 'Durumu önce kendiniz görmek isterseniz [doktor dijital görünürlük analizi](/blog/doktor-dijital-gorunurluk-analizi) adımlarını izleyin. Basın tarafı [doktor PR ve medya tanıtımı](/doktor-pr-medya-tanitimi) sayfasında.',
    },
    {
      id: 'klinik',
      title: 'Doktor markası ile klinik markası nasıl ayrılır?',
      table: {
        head: ['Konu', 'Hekim', 'Klinik veya hastane'],
        rows: [
          ['Hastanın sorusu', 'Beni kim tedavi edecek?', 'Nerede ve nasıl bir düzende?'],
          ['Gösterilen bilgi', 'Uzmanlık, eğitim, yayınlar', 'Ruhsat, bölümler, iletişim'],
          ['Yurt dışına tanıtım', 'Kişisel hesapla yapılamaz', 'Yetki belgesi varsa ayrı site veya hesapla yapılır'],
          ['Hekim ayrılırsa', 'Kendi sitesi ve hesabı onda kalır', 'Kurum sayfası güncellenir'],
        ],
      },
      outro: 'Sağlık turizminde ikisi aynı bilgiyi göstermelidir. Yabancı hastaya yönelik çalışma, yetkili kurumun kanallarında yürür; kurallar [yurt dışına reklam](/blog/doktor-yurt-disina-reklam-verebilir-mi) yazısında. Kurumun kendi tanıtımı [sağlık reklam ajansı](/saglik-reklam-ajansi) sayfasındadır.',
    },
    {
      id: 'yabanci-hasta',
      title: 'Yabancı hasta hekime nasıl güvenir?',
      intro: 'Yurt dışındaki hasta sizi muayenede tanıyamaz. Karar vermeden önce adınızı, unvanınızı ve çalıştığınız kurumu başka kaynaklarda arar. Bilgiler birbirini tutmuyorsa soru sormadan vazgeçebilir.',
      table: {
        head: ['Hastanın sorusu', 'Nerede cevap bulmalı?'],
        rows: [
          ['Bu kişi gerçekten uzman mı?', 'Tescilli uzmanlık, eğitim ve üyelikler; mümkünse kurumun kaydına bağlantı'],
          ['Hangi kurumda çalışıyor?', 'Hekimin ve kurumun sitesinde aynı bilgi'],
          ['Adı her yerde aynı mı yazılıyor?', 'Site, yayınlar ve profillerde tek yazım; Türkçe harfsiz biçim de belirtilir'],
          ['Benimle hangi dilde konuşacak?', 'Hekimin bildiği dil ve çeviri desteği açıkça yazılır'],
          ['Dönünce kime ulaşırım?', 'Kurumun takip düzeni ve iletişim kanalı'],
        ],
      },
      outro: 'Yabancı dildeki tanıtım yetkili kurumun kanalında yürür. Hekim olarak sizin payınız, o kanalda yazan bilginin doğru ve güncel olmasıdır. Kurum tarafının işleyişi [uluslararası hasta departmanı](/blog/uluslararasi-hasta-departmani-nasil-kurulur) rehberinde.',
    },
    {
      id: 'olcum',
      title: 'Sonuç nasıl ölçülür?',
      intro: 'Takipçi sayısı tek başına bir şey söylemez. Başlangıç durumunu kaydeder, aynı kontrolleri düzenli aralıklarla yineleriz.',
      bullets: [
        'Adınız arandığında ilk sayfadaki doğru ve yanlış kayıt sayısı',
        'Uzmanlık alanınızla ilgili hangi sayfaların Google’da gösterildiği',
        'Yapay zekâ araçlarının uzmanlığınızı ve çalıştığınız yeri doğru söyleyip söylemediği',
        'Yeni hastaların sizi nereden bulduğunu söylediği',
      ],
      outro: 'Belirli bir sıra, takipçi veya hasta sayısı garanti etmeyiz.',
    },
  ],
  faqTitle: 'Sık sorulan sorular',
  faq: [
    ['Doktor marka yönetimi fiyatları neye göre değişir?', 'Kaç kanalın yönetileceğine, sitenin yeniden yapılıp yapılmayacağına, çekim sayısına ve dil sayısına göre değişir. Kapsam belli olmadan verilen fiyat karşılaştırılamaz.'],
    ['Hasta yorumlarını paylaşabilir miyiz?', 'Hekimin kendi sitesinde veya hesabında hasta teşekkürünü reklam niteliğinde paylaşmak yasaktır. Yurt dışına yönelik ayrı kanallarda, yalnız yetkili sağlık tesisleri için şartlı bir istisna vardır.'],
    ['Doktor marka yönetimi yalnız Instagram yönetimi mi?', 'Hayır. Instagram kanallardan biridir. Site, Google kaydı, kurum sayfası ve basındaki bilgi yanlışsa iyi bir Instagram hesabı bunu düzeltmez.'],
    ['Sosyal medyayı tamamen ajansa bırakabilir miyim?', 'Planlama, düzenleme ve yayın bırakılabilir. Tıbbi bilgi sizden gelmeli ve son onay sizde kalmalıdır.'],
    ['Hastanede çalışıyorum, kendi sitem olmalı mı?', 'Zorunlu değildir, ama kurum değiştirirseniz bilginiz sizde kalır. Başlamadan önce kurumunuzun yayın kurallarını sorun ve iki yerde aynı unvanı kullanın.'],
    ['Ne kadar sürede sonuç alınır?', 'Yanlış adres gibi kendi yönettiğiniz kayıtlar hemen düzeltilebilir. Başka sitelerin ve Google’ın güncellenmesi onların takvimine bağlıdır; bunun için kesin süre verilemez.'],
  ],
  sourcesTitle: 'Kaynaklar',
  sources: [
    ['Resmî Gazete 33075: Sağlık Hizmetlerinde Tanıtım ve Bilgilendirme Yönetmeliği', RULE],
    ['Google İşletme Profili: hekim ve kurum kuralları (İngilizce)', PROFILE],
  ],
  related: {
    title: 'İlgili sayfalar',
    text: 'Yeni muayenehane açıyorsanız [muayenehane dijital kimlik rehberi](/blog/muayenehane-dijital-kimlik-yonetimi) ile başlayın. Klinik veya hastane adını öne çıkaracaksanız [sağlık turizminde markalaşma](/blog/saglik-turizminde-markalasma) rehberine geçin. Reklam ajansından ne beklenebileceği [doktor reklam ajansı](/doktor-reklam-ajansi) sayfasında, bu hizmetin bağlı olduğu alan [içerik ve marka yönetimi](/hizmetler/icerik-marka-yonetimi) sayfasında. Kendiniz başlamak isterseniz [doktor reklamı nasıl yapılır](/doktor-reklami-nasil-yapilir) ve [reklam vermeden Google’da görünme](/blog/reklam-vermeden-doktor-googleda-nasil-gorunur) rehberlerini, paylaşım yapmadan önce [öncesi-sonrası fotoğraf](/blog/doktor-oncesi-sonrasi-fotograf) ve [hasta yorumu](/blog/doktor-hasta-yorumu-paylasabilir-mi) kurallarını okuyun.',
  },
  cta: { title: 'Adınız arandığında ne çıkıyor?', text: 'Adınızı, uzmanlığınızı ve çalıştığınız kurumu yazın. İlk sonuçlara birlikte bakıp nereden başlanacağını konuşalım.', button: 'Ön Görüşme Al' },
};

export const DOCTOR_BRAND_EN = {
  ...PAGE,
  lang: 'en',
  serviceName: 'Doctor Brand Management',
  serviceCategory: 'Content and brand management',
  title: 'Doctor Brand Management & Online Reputation | Overseas',
  description: 'Doctor brand management in Turkey: show a physician’s real expertise correctly on their website, Google, social media and AI tools, within the rules.',
  h1: 'Doctor brand management',
  lede: 'When patients search your name, they should find the right specialty, the right address and information you have approved. That is what we work on.',
  answer: {
    title: 'What is doctor brand management?',
    text: 'Doctor brand management keeps a physician’s specialty, training, workplace and health information consistent across every digital channel. It covers the website, Google listings, social media, the press and AI answers. Because Turkey bans advertising by doctors, it relies on facts people can check rather than praise.',
  },
  sections: [
    {
      id: 'kapsam',
      title: 'What does the service include?',
      intro: 'We do not offer every doctor the same package. We first look for missing or wrong information, then choose the scope.',
      table: {
        head: ['Area', 'What we do', 'What you receive'],
        rows: [
          ['Digital identity', 'Bring your name, title, specialty and workplace into one text', 'An approved doctor fact sheet'],
          ['Website', 'Plan the doctor, treatment and contact pages', 'Page plan and copy'],
          ['SEO', 'Review searches for your name and specialty', 'A prioritised list of corrections'],
          ['GEO for doctors', 'Check how AI tools describe you', 'A table of questions, answers and sources'],
          ['Social media', 'Prepare informative topics and a publishing calendar', 'Content for your approval'],
          ['Video', 'Prepare the topics and questions you will talk about', 'A filming plan and short videos'],
          ['Online reputation', 'Watch for wrong listings and new reviews', 'A record of corrections and requests'],
          ['Press', 'Suggest editorial topics that fit your specialty', 'Topic ideas and a doctor profile note'],
        ],
      },
    },
    {
      id: 'kisisel-marka',
      title: 'Where does a doctor’s personal brand start?',
      intro: 'Not with a logo or a posting calendar, but with professional facts that can be checked. We begin with four questions.',
      items: [
        ['Who are you?', 'Your registered specialty, academic title, training and publications. We do not use claims without a document behind them.'],
        ['What will you talk about?', 'We choose a few topics within your specialty that patients ask about most. An account that covers everything does not show what you know well.'],
        ['How do you explain things?', 'We listen to how you speak to patients and keep the text close to it. Patients should not meet a different person in the consulting room.'],
        ['What will you not say?', 'We agree written limits on prices, superiority claims, promised results and patient privacy from the start.'],
      ],
      outro: 'We do not move on to design or posting until this text is ready. Our [doctor website guide](/blog/doktor-web-sitesi-nasil-olmali) has a biography example. We explain how to build it within the ban in [personal branding for doctors](/blog/doktor-kisisel-marka-reklam-yasagi).',
    },
    {
      id: 'mevzuat',
      title: 'How do you communicate expertise within Turkish rules?',
      intro: 'The regulation of 12 November 2025 bans open and hidden advertising of health services but allows information. Here is what that means for common requests:',
      table: {
        head: ['Common request', 'Rule', 'What to do instead'],
        rows: [
          ['Patient testimonial video', 'Thanks and satisfaction cannot be shared as advertising', 'A video in which the doctor explains the treatment process'],
          ['“The best in the field”', 'Claims of superiority are banned', 'Training, title and publications'],
          ['Prices and campaigns', 'Banned', 'A clear explanation of the process and risks'],
          ['Paying to promote a post', 'Not allowed for promoting a doctor', 'Website, Google listing and regular information'],
          ['Before and after photos', 'Subject to conditions such as written consent, dates and a warning text', 'Publish if every condition is met; otherwise use a drawing or explanation'],
        ],
      },
      outro: 'Only a qualified doctor may give health information. We edit the text; you provide the medical content and approve it before publication. See the [doctor advertising ban](/blog/doktor-reklam-yasagi-2026) for details. The final legal view belongs to your lawyer.',
    },
    {
      id: 'web-seo-geo',
      title: 'How do the website, SEO and GEO work together?',
      image: { ...WEB, alt: 'Sample medical tourism website design shown on a laptop and phones', caption: 'Illustrative design.' },
      items: [
        ['Website', 'The main source of information about you. When your title or address changes, this is updated first. [Doctor website design](/doktor-web-sitesi-tasarimi)'],
        ['SEO', 'Helps Google find these pages and connect your name with your specialty.'],
        ['GEO', 'Checks whether tools such as ChatGPT and Gemini reach the right source. When an answer is wrong, we try to find the page it came from.'],
      ],
      outro: 'Both are explained on our [SEO and GEO for doctors](/doktorlar-icin-seo-ve-geo) page. For the steps, read [how doctors appear in ChatGPT](/blog/doktor-chatgptde-nasil-gorunur) and [entity SEO for doctors](/blog/doktor-entity-seo-nedir).',
    },
    {
      id: 'sosyal-medya',
      title: 'How does social media management for doctors work?',
      steps: [
        ['We collect the questions', 'We list what patients ask you most, in person and by phone.'],
        ['We choose the topic together', 'Each piece answers one question.'],
        ['You explain it', 'A short video or voice recording is enough. The agency does not make up medical information.'],
        ['We check the text and the rules', 'Images, consent, tags and wording are checked before publication.'],
        ['We publish with your approval', 'Nothing goes live without it.'],
      ],
      outro: 'To choose a channel, see [YouTube and Instagram](/doktorlar-icin-youtube-instagram-icerik-pazarlamasi) and [LinkedIn](/doktorlar-icin-linkedin-pazarlamasi). For the limits, see the [social media rules](/blog/doktor-sosyal-medya-kurallari). These pages are in Turkish.',
    },
    {
      id: 'itibar',
      title: 'What does online reputation management do?',
      intro: 'It means regularly checking what appears when someone searches your name, and correcting what is wrong. Hiding criticism and buying reviews are not part of it.',
      image: { ...AI, alt: 'Sample GEO dashboard showing visibility in AI search by country', caption: 'Illustrative dashboard; contains no client data.' },
      bullets: [
        'We find old workplaces, wrong phone numbers and incorrect specialties.',
        'We prepare the correction request for whoever publishes the listing.',
        'Our draft replies to reviews never mention a patient’s identity, diagnosis or treatment.',
        'For the press, we suggest topics based on your expertise instead of paid praise.',
      ],
      outro: 'To look for yourself first, follow the steps in our [visibility check](/blog/doktor-dijital-gorunurluk-analizi). For the press side, see [PR for doctors](/doktor-pr-medya-tanitimi).',
    },
    {
      id: 'klinik',
      title: 'How do the doctor’s and the clinic’s brands differ?',
      table: {
        head: ['Topic', 'Doctor', 'Clinic or hospital'],
        rows: [
          ['The patient’s question', 'Who will treat me?', 'Where, and how is it organised?'],
          ['Information shown', 'Specialty, training, publications', 'Licence, departments, contact details'],
          ['Promotion abroad', 'Not possible through a personal account', 'Through a separate site or account, with an authorisation certificate'],
          ['If the doctor leaves', 'Keeps their own website and account', 'Updates its page'],
        ],
      },
      outro: 'In medical tourism, both should show the same facts. Work aimed at foreign patients runs through the authorised facility’s channels; the rules are in our article on [advertising abroad](/blog/doktor-yurt-disina-reklam-verebilir-mi). Promotion for the facility itself is on our [healthcare advertising](/saglik-reklam-ajansi) page.',
    },
    {
      id: 'yabanci-hasta',
      title: 'How do international patients come to trust a doctor?',
      intro: 'A patient abroad cannot meet you in the consulting room first. Before deciding, they look up your name, title and workplace in other sources. If the details do not match, they may give up without asking.',
      table: {
        head: ['The patient’s question', 'Where should the answer be?'],
        rows: [
          ['Is this person really a specialist?', 'Registered specialty, education and memberships, with a link to the institution’s record where possible'],
          ['Where do they work?', 'The same information on the doctor’s and the institution’s websites'],
          ['Is the name spelled the same everywhere?', 'One spelling on the website, publications and profiles, plus the version without Turkish letters'],
          ['Which language will we speak?', 'The languages the doctor speaks and the interpreting support, stated clearly'],
          ['Who do I contact once I am home?', 'The institution’s follow-up process and contact channel'],
        ],
      },
      outro: 'Promotion in foreign languages runs on the authorised institution’s channels. Your part as a doctor is to keep the information there correct and current. How the institution organises its side is in our guide to the [international patient department](/blog/uluslararasi-hasta-departmani-nasil-kurulur).',
    },
    {
      id: 'olcum',
      title: 'How do you measure the results?',
      intro: 'Follower numbers say little on their own. We record the starting point and repeat the same checks at regular intervals.',
      bullets: [
        'How many correct and wrong listings appear on the first page for your name',
        'Which of your pages Google shows for your specialty',
        'Whether AI tools state your specialty and workplace correctly',
        'Where new patients say they found you',
      ],
      outro: 'We do not guarantee a ranking, a follower count or a number of patients.',
    },
  ],
  faqTitle: 'Frequently asked questions',
  faq: [
    ['What affects the cost of doctor brand management?', 'The number of channels, whether the website is rebuilt, how much filming is needed and the number of languages. A price given before the scope is clear cannot be compared.'],
    ['Can we share patient reviews?', 'Sharing patient thanks as advertising on a doctor’s own site or account is banned. There is a conditional exception only for authorised health facilities, on separate channels aimed at people abroad.'],
    ['Is it just Instagram management?', 'No. Instagram is one channel. If your website, Google listing, hospital page or press details are wrong, a good Instagram account will not correct them.'],
    ['Can I leave social media entirely to the agency?', 'You can hand over planning, editing and publishing. The medical information should come from you, and the final approval should stay with you.'],
    ['I work at a hospital. Do I need my own website?', 'It is not required, but your information stays with you if you change jobs. Ask about your employer’s publishing rules first, and use the same title in both places.'],
    ['How long does it take?', 'Listings you control, such as a wrong address, can be corrected straight away. Other sites and Google update on their own schedule, so nobody can give an exact time.'],
  ],
  sourcesTitle: 'Sources',
  sources: [
    ['Official Gazette 33075: regulation on health promotion and information (Turkish)', RULE],
    ['Google Business Profile: rules for practitioners and organisations', PROFILE],
  ],
  related: {
    title: 'Related pages',
    text: 'Opening a new practice? Start with our [digital identity guide](/blog/muayenehane-dijital-kimlik-yonetimi). Building the name of a clinic or hospital? See [branding in health tourism](/blog/saglik-turizminde-markalasma). See what to expect from a [doctor advertising agency](/doktor-reklam-ajansi), or the wider [content and brand management](/hizmetler/icerik-marka-yonetimi) service. To start on your own, read [how doctors can promote themselves](/doktor-reklami-nasil-yapilir) and [how to appear on Google without ads](/blog/reklam-vermeden-doktor-googleda-nasil-gorunur). Before you post, check the rules on [before and after photos](/blog/doktor-oncesi-sonrasi-fotograf) and [patient reviews](/blog/doktor-hasta-yorumu-paylasabilir-mi).',
  },
  cta: { title: 'What appears when people search your name?', text: 'Tell us your name, specialty and workplace. We will look at the first results together and discuss where to start.', button: 'Request a Consultation' },
};
