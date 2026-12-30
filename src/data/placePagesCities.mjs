// İstanbul, Antalya, İzmir ve Ankara sayfalarının iki dildeki özgün metni.
// Yetkili tesis sayıları Sağlık Bakanlığı PDF listelerindeki (25.12.2026 tarihli) sıra numaralarından 27.12.2026'da sayıldı.
// Yolcu sayıları DHMİ Kasım 2026 sonu tablosundandır (gelen ve giden, kesin olmayan veri).
import { TURKIYE_EN, TURKIYE_TR } from './sourcedTables.mjs';

const LIST = 'https://shgmturizmdb.saglik.gov.tr/TR-76664/yetkili-saglik-tesisleri.html';
const DHMI = 'https://www.dhmi.gov.tr/Sayfalar/Istatistikler.aspx';
const RULE = 'https://www.resmigazete.gov.tr/eskiler/2025/11/20251112-2.htm';
const IVF = 'https://www.resmigazete.gov.tr/eskiler/2014/09/20140930-4.htm';

const LIST_TR = ['Sağlık Bakanlığı yetkili tesis listeleri', LIST];
const LIST_EN = ['Ministry of Health lists of authorised facilities (Turkish)', LIST];
const DHMI_TR = ['DHMİ havalimanı yolcu istatistikleri', DHMI];
const DHMI_EN = ['DHMİ airport passenger statistics (Turkish)', DHMI];

const IST_TR = {
  h1: 'İstanbul sağlık turizmi reklam ajansı ve klinik büyüme hizmetleri',
  metaDesc: 'İstanbul sağlık turizmi reklam ajansı: 2.198 yetkili tesisin bulunduğu şehirde klinik seçilme nedeni, SEO, GEO, Google Ads, sosyal medya ve CRM planı.',
  overview: 'Overseas İstanbul’da çalışan bir sağlık turizmi reklam ajansıdır. Bu şehirde sorun görünmek değil, binlerce yetkili tesis arasında neden sizin seçileceğinizi anlatmaktır; reklamı, siteyi ve başvuru takibini bu cevabın etrafında kurarız.',
  faq: [
    { q: 'İstanbul’da yüz yüze görüşebilir miyiz?', a: 'Evet, ofisimiz Kağıthane Çeliktepe’de. İlk görüşme çevrim içi de olabilir, yüz yüze de; hangisini istediğinizi formda yazın.' },
    { q: 'İstanbul sağlık turizmi ajansı olarak hasta yönlendiriyor musunuz?', a: 'Hayır. Biz tanıtım, site ve başvuru takibi tarafındayız. Hasta yönlendirmek yetki belgeli aracı kuruluşun işidir. Ajans ararken bu iki işi ayrı değerlendirin.' },
    { q: 'İlk görüşmeye nasıl hazırlanalım?', a: 'Şu dört bilgi yeter: öne çıkarmak istediğiniz tedavi, düşündüğünüz ülkeler, ekibinizin cevap verebildiği diller ve son aylarda gelen başvuru sayısı. Reklam hesabınız varsa görüşmede birlikte bakarız. Hasta dosyası veya fotoğrafı göndermeyin.' },
    { q: 'Avrupa ve Anadolu yakası için ayrı sayfa gerekir mi?', a: 'Yabancı hasta için çoğu zaman gerekmez. O, ilçeyi değil havalimanına uzaklığı ve konaklamayı sorar. Ayrı sayfa ancak iki yakada gerçek şubeniz varsa anlamlıdır.' },
    { q: 'Yetki belgemiz yoksa başlayabilir misiniz?', a: 'Site düzeni, ölçüm ve içerik hazırlığı yapılabilir. Yurt dışına yönelik sağlık turizmi reklamı yetki belgesi alınmadan açılmaz.' },
  ],
  cta: 'İstanbul kliniğim için plan isteyin',
  sections: [
    {
      id: 'istanbul-klinik-reklam-ajansi',
      kicker: 'Kısa cevap',
      title: 'İstanbul klinik reklam ajansı ne iş yapar?',
      text: [
        'Kliniğin hangi ülkeden, hangi tedavi için hasta alabileceğini belirler; sayfayı, reklamı ve başvuru sürecini buna göre kurar. Tedaviyi klinik verir, hastayla sözleşmeyi klinik yapar.',
        'Altı branşta çalışıyoruz: [diş](/dis-klinigi-reklam-ajansi), [saç ekimi](/sac-ekimi-reklam-ajansi), [estetik cerrahi](/plastik-cerrahi-reklam-ajansi), [yüz cerrahisi](/yuz-cerrahisi-reklam-ajansi), [göz](/goz-klinigi-reklam-ajansi) ve [tüp bebek](/tup-bebek-reklam-ajansi).',
      ],
    },
    {
      id: 'istanbul-saglik-turizmi-ajansi-hizmetleri',
      kicker: 'Hizmetler',
      title: 'İstanbul sağlık turizmi ajansı olarak hangi işleri yapıyoruz?',
      text: ['Hepsini birden almanız gerekmez. İlk görüşmede eksik olan halkayı buluruz; siteniz iyiyse yeniden yapmayız, başvurular cevapsız kalıyorsa reklam bütçesini artırmayız.'],
      table: {
        head: ['Hizmet', 'Klinikte çözdüğü sorun'],
        rows: [
          ['[Google ve Meta reklamları](/hizmetler/performans-pazarlama)', 'Tedaviyi arayan veya araştıran kişi sizi görmüyor'],
          ['[Sağlık turizmi web sitesi](/saglik-turizmi-web-sitesi)', 'Hasta siteye giriyor ama kendi dilinde cevap bulamıyor'],
          ['[SEO](/saglik-turizmi-seo) ve [GEO](/saglik-turizmi-geo)', 'Klinik Google’da ve yapay zekâ cevaplarında çıkmıyor'],
          ['[Sosyal medya yönetimi](/hizmetler/sosyal-medya-yonetimi)', 'Hesap var ama hekimi ve süreci anlatmıyor'],
          ['[Sağlık turizmi CRM](/hizmetler/saglik-turizmi-crm-yazilimi)', 'Form, telefon ve WhatsApp başvuruları dağınık, takip eksik'],
        ],
      },
    },
    {
      id: 'istanbul-yurt-disindan-hasta',
      kicker: 'Hasta kazanımı',
      title: 'İstanbul’daki bir kliniğe yurt dışından hasta nasıl gelir?',
      text: ['Tek kanalla değil, birbirine bağlı dört adımla. Biri eksikse öbürlerinin etkisi de düşer.', 'Kanalların karşılaştırmasını [hasta bulma yolları](/blog/saglik-turizminde-hasta-nasil-bulunur) yazısında, planın tamamını [dijital pazarlama rehberinde](/blog/saglik-turizminde-dijital-pazarlama-rehberi) bulabilirsiniz.'],
      steps: [
        ['Ülke ve tedavi seçilir', 'Ekibinizin cevap verebildiği dilden ve hekiminizin en güçlü olduğu tedaviden başlanır.'],
        ['O dilde bir sayfa hazırlanır', 'Hekim, kalış süresi, kontrol günleri ve havalimanından ulaşım aynı sayfada yazar.'],
        ['Doğru kişi sayfaya getirilir', 'Arama sonuçları, Google reklamı ve sosyal medya o ülkede çalışır; Türkiye hedeflenmez.'],
        ['Başvuruya aynı dilde dönülür', 'Her başvurunun ülkesi, tedavisi ve kaynağı kaydedilir; bütçe bu kayda göre değişir.'],
      ],
    },
    {
      id: 'istanbul-ofis-adresi',
      kicker: 'Ofisimiz',
      title: 'Overseas’ın İstanbul ofisi nerede?',
      text: [
        'Çeliktepe Mah. İsmet İnönü Cd. No:11/501, 34413 Kağıthane / İstanbul.',
        'Yüz yüze görüşmek isterseniz [iletişim sayfasından](/iletisim) yazın, günü birlikte belirleyelim. İstanbul dışında Antalya’daki kliniklere de hizmet veriyoruz. Kliniğiniz başka bir şehirde veya ülkedeyse çevrim içi görüşürüz.',
      ],
    },
    {
      id: 'istanbul-yetkili-tesis-sayisi',
      kicker: 'Şehrin verisi',
      title: 'İstanbul’da kaç yetkili sağlık tesisi var?',
      text: ['Bakanlık listelerinde İstanbul için 2.198 tesis saydık. Yarısından çoğu muayenehane. Yani rakibiniz yalnızca büyük hastaneler değil, kendi adıyla tanıtım yapan hekimlerdir.'],
      table: {
        caption: 'Bakanlığın 25 Aralık 2026’da güncellediği sayfadaki listelerden 27 Aralık 2026’da sayıldı.',
        head: ['Tesis türü', 'İstanbul’daki sayı', 'Pazarlama için anlamı'],
        rows: [
          ['Muayenehane', '1.257', 'Hekim adı, uzmanlık ve hasta soruları öne çıkar'],
          ['Diğer tesis', '717', 'Çoğu ağız ve diş sağlığı polikliniği; maliyet planı ve süre ayırt eder'],
          ['Hastane', '151', 'Bölüm bölüm sayfa ve başvuru yönlendirmesi gerekir'],
          ['Tıp merkezi', '73', 'Tek alanda derinleşen içerik işe yarar'],
        ],
      },
      sources: [LIST_TR],
    },
    {
      id: 'istanbul-saglik-sektoru-ajansi-secimi',
      kicker: 'Ajans seçimi',
      title: 'İstanbul sağlık sektörü ajansı seçerken ne sormalı?',
      text: ['Şehirde çok ajans var. Teklifleri karşılaştırırken sunumdaki takipçi sayısı yerine şu üç cevaba bakın.'],
      steps: [
        ['Hesaplar kimde kalıyor?', 'Google Ads, Meta, Analytics ve alan adı kliniğin adına açılmalı; ajans yetkili kullanıcı olarak eklenmelidir.'],
        ['Hangi sayı raporlanıyor?', 'Tık ve beğeni yetmez. Ülke, branş, uygun başvuru ve kabul edilen teklif ayrı görünmelidir.'],
        ['Metni kim onaylıyor?', 'Tıbbi bilgi hekimden, tanıtım sınırları mevzuattan geçmelidir. Onay kaydı saklanmalıdır.'],
      ],
    },
    {
      id: 'istanbul-saglik-turizmi-seo',
      kicker: 'SEO ve GEO',
      title: 'İstanbul sağlık turizmi SEO çalışması neyi hedefler?',
      text: [
        '“Hair transplant Istanbul” gibi tek bir büyük kelimeye yüklenmek yerine kliniğin gerçekten cevap verebildiği soruları alırız: işlemi kim yapar, kaç gün kalınır, kontrol nasıl olur? Her soru doğru dildeki tedavi sayfasına bağlanır.',
        'Aynı bilgiler yapay zekâ aramalarında kliniğin doğru anlatılması için de düzenlenir. Kapsam [sağlık turizmi SEO](/saglik-turizmi-seo) ve [GEO](/saglik-turizmi-geo) sayfalarındadır.',
      ],
    },
    {
      id: 'istanbul-saglik-turizmi-pazarlama',
      kicker: 'Reklam, sosyal medya ve CRM',
      title: 'İstanbul sağlık turizmi pazarlama planı nasıl işler?',
      text: [
        'Google Ads arayan kişiyi, [sosyal medya](/hizmetler/sosyal-medya-yonetimi) ise kliniği tanımak isteyeni karşılar. İkisi de sağlık turizmi CRM kaydına düşer; hangi mesajın doktora ulaştığı görülür.',
        'İstanbul ve Sabiha Gökçen havalimanlarından 2026’nın ilk on bir ayında yaklaşık 87,8 milyon dış hat yolcusu geçti. Bu sayı hasta sayısı değildir; yalnızca birçok ülkeye ulaşımın mümkün olduğunu gösterir. Ülkeyi uçuş çokluğuna göre değil, ekibinizin konuştuğu dile ve gelen başvuruya göre seçeriz.',
        'Kliniklerle yaptığımız çalışmaların sorununu, yöntemini ve sonucunu [başarı hikâyeleri](/basari-hikayeleri) sayfasında tek tek yazdık.',
      ],
      sources: [DHMI_TR],
    },
    TURKIYE_TR,
    {
      id: 'istanbul-yetki-kapsam',
      kicker: 'Yetki ve kapsam',
      title: 'Yetkinin kapsamı neden baştan kontrol edilir?',
      text: [
        'Yurt dışı tanıtım, Türkçe dışındaki dillerde ve Türkiye’deki kullanıcıya kapalı ayrı bir mecrada yürütülür. Yetkinin hangi tesis ve şube için verildiğini reklamdan önce belgeyle karşılaştırırız.',
        'Başvuru aşamasındaysanız [yetki belgesi rehberine](/saglik-turizmi-yetki-belgesi), şehirdeki kuruluş türlerini öğrenmek için [İstanbul firmaları sayfasına](/istanbul-saglik-turizmi/firmalar) bakın.',
      ],
      sources: [['Sağlık turizmi yönetmeliği, 8. madde', RULE]],
    },
  ],
};

const IST_EN = {
  h1: 'Health tourism advertising agency in Istanbul',
  metaDesc: 'Istanbul health tourism advertising agency: how a clinic stands out in a city with 2,198 authorised facilities, with SEO, GEO, Google Ads, social media and CRM.',
  overview: 'Overseas is a health tourism advertising agency working in Istanbul. The problem here is not being visible; it is explaining why a patient should choose you among thousands of authorised facilities. We build ads, website and inquiry tracking around that answer.',
  faq: [
    { q: 'Can we meet in person in Istanbul?', a: 'Yes, our office is in Çeliktepe, Kağıthane. The first meeting can be online or in person; tell us in the form which you prefer.' },
    { q: 'Are you a health tourism agency in Istanbul?', a: 'We are a health tourism advertising agency based in Istanbul, and our clients are clinics and hospitals. We are not a facilitator: patients looking for treatment should contact an authorised facility or facilitator.' },
      { q: 'Do you refer patients to clinics in Istanbul?', a: 'No. We work on promotion, the website and inquiry tracking. Referring patients is the job of an authorised facilitator. Assess these two services separately when you look for an agency.' },
    { q: 'How should we prepare for the first meeting?', a: 'Four details are enough: the treatment you want to promote, the countries you have in mind, the languages your team can answer in, and the number of inquiries in recent months. If you have an ad account, we can look at it together. Do not send patient files or photos.' },
    { q: 'Do the European and Asian sides need separate pages?', a: 'Usually not for foreign patients. They ask about airport distance and accommodation, not the district. Separate pages make sense only if you have real branches on both sides.' },
    { q: 'Can you start if we have no authorisation yet?', a: 'We can prepare site structure, tracking and content. Health tourism ads aimed abroad do not start before the authorisation is issued.' },
  ],
  cta: 'Request a plan for my Istanbul clinic',
  sections: [
    {
      id: 'istanbul-klinik-reklam-ajansi',
      kicker: 'Short answer',
      title: 'What does a clinic advertising agency in Istanbul do?',
      text: [
        'It works out which countries and treatments the clinic can serve, then builds the page, the ad and the inquiry process around that. The clinic provides the treatment and signs the contract with the patient.',
        'We work in six branches: [dental](/dis-klinigi-reklam-ajansi), [hair transplant](/sac-ekimi-reklam-ajansi), [plastic surgery](/plastik-cerrahi-reklam-ajansi), [facial surgery](/yuz-cerrahisi-reklam-ajansi), [eye care](/goz-klinigi-reklam-ajansi) and [IVF](/tup-bebek-reklam-ajansi).',
      ],
    },
    {
      id: 'istanbul-saglik-turizmi-ajansi-hizmetleri',
      kicker: 'Services',
      title: 'What do we do as a health tourism agency in Istanbul?',
      text: ['You do not need all of it at once. In the first meeting we look for the missing link: if your website works we do not rebuild it, and if inquiries go unanswered we do not raise the ad budget.'],
      table: {
        head: ['Service', 'The problem it solves'],
        rows: [
          ['[Google and Meta ads](/hizmetler/performans-pazarlama)', 'People searching for or researching the treatment do not see you'],
          ['[Health tourism website](/saglik-turizmi-web-sitesi)', 'Patients visit but find no answer in their own language'],
          ['[SEO](/saglik-turizmi-seo) and [GEO](/saglik-turizmi-geo)', 'The clinic is missing from Google and from AI answers'],
          ['[Social media management](/hizmetler/sosyal-medya-yonetimi)', 'There is an account, but it does not explain the doctor or the process'],
          ['[Health tourism CRM](/hizmetler/saglik-turizmi-crm-yazilimi)', 'Form, phone and WhatsApp inquiries are scattered and follow-up is patchy'],
        ],
      },
    },
    {
      id: 'istanbul-yurt-disindan-hasta',
      kicker: 'Patient acquisition',
      title: 'How does a clinic in Istanbul get patients from abroad?',
      text: ['Through four connected steps, not one channel. If one is missing, the others work less well too.', 'We compare the channels in [ways to find patients](/blog/saglik-turizminde-hasta-nasil-bulunur) and set out the whole plan in the [digital marketing guide](/blog/saglik-turizminde-dijital-pazarlama-rehberi).'],
      steps: [
        ['Choose the country and treatment', 'Start with a language your team can answer in and the treatment your doctor is strongest at.'],
        ['Build one page in that language', 'Doctor, length of stay, check-up days and the trip from the airport sit on the same page.'],
        ['Bring the right people to it', 'Search results, Google Ads and social media run in that country; Turkey is not targeted.'],
        ['Reply in the same language', 'Record the country, treatment and source of every inquiry, then adjust the budget to that record.'],
      ],
    },
    {
      id: 'istanbul-ofis-adresi',
      kicker: 'Our office',
      title: 'Where is the Overseas office in Istanbul?',
      text: [
        'Çeliktepe Mah. İsmet İnönü Cd. No:11/501, 34413 Kağıthane / Istanbul, Türkiye.',
        'To meet in person, write to us on the [contact page](/iletisim) and we will agree on a day. We also serve clinics in Antalya. If your clinic is in another city or country, we can meet online.',
      ],
    },
    {
      id: 'istanbul-yetkili-tesis-sayisi',
      kicker: 'City data',
      title: 'How many authorised facilities are there in Istanbul?',
      text: ['We counted 2,198 Istanbul facilities in the ministry’s lists. More than half are private practices. Your competitors are not only big hospitals but also doctors who promote themselves by name.'],
      table: {
        caption: 'Counted on 27 December 2026 from the lists on the ministry page updated on 25 December 2026.',
        head: ['Facility type', 'Number in Istanbul', 'What it means for marketing'],
        rows: [
          ['Private practice', '1,257', 'Doctor’s name, specialty and patient questions come first'],
          ['Other facility', '717', 'Mostly dental clinics; cost plan and duration set them apart'],
          ['Hospital', '151', 'Needs department pages and inquiry routing'],
          ['Medical centre', '73', 'In-depth content on one field works well'],
        ],
      },
      sources: [LIST_EN],
    },
    {
      id: 'istanbul-saglik-sektoru-ajansi-secimi',
      kicker: 'Choosing an agency',
      title: 'What should you ask an agency in Istanbul?',
      text: ['The city has many agencies. When comparing quotes, look at these three answers rather than follower numbers in a presentation.'],
      steps: [
        ['Who keeps the accounts?', 'Google Ads, Meta, Analytics and the domain should be opened in the clinic’s name, with the agency added as a user.'],
        ['Which number is reported?', 'Clicks and likes are not enough. Country, branch, suitable inquiries and accepted quotes should be visible separately.'],
        ['Who approves the copy?', 'Medical information goes through the doctor and promotion limits through the regulation. Keep a record of approvals.'],
      ],
    },
    {
      id: 'istanbul-saglik-turizmi-seo',
      kicker: 'SEO and GEO',
      title: 'What does health tourism SEO in Istanbul aim for?',
      text: [
        'Instead of betting on one large keyword such as “hair transplant Istanbul”, we take the questions your clinic can really answer: who performs it, how many days is the stay, how do check-ups work? Each question links to a treatment page in the right language.',
        'The same facts are organised so AI search describes the clinic correctly. The scope is on our [health tourism SEO](/saglik-turizmi-seo) and [GEO](/saglik-turizmi-geo) pages.',
      ],
    },
    {
      id: 'istanbul-saglik-turizmi-pazarlama',
      kicker: 'Ads, social media and CRM',
      title: 'How does the marketing plan work in Istanbul?',
      text: [
        'Google Ads meets people who are searching; [social media](/hizmetler/sosyal-medya-yonetimi) meets those who want to get to know the clinic. Both end up in the CRM, so you can see which message reached a doctor.',
        'About 87.8 million international passengers used Istanbul and Sabiha Gökçen airports in the first eleven months of 2026. These are not patients; the figure only shows that many countries can be reached. We choose countries by the languages your team speaks and the inquiries you receive, not by the number of flights.',
      ],
      sources: [DHMI_EN],
    },
    TURKIYE_EN,
    {
      id: 'istanbul-yetki-kapsam',
      kicker: 'Authorisation and scope',
      title: 'Why check the scope of the authorisation first?',
      text: [
        'Promotion abroad runs in languages other than Turkish, on a separate channel closed to users in Turkey. Before any ad, we compare the certificate with the facility and branch it was issued for.',
        'If you are still applying, see the [authorisation guide](/saglik-turizmi-yetki-belgesi). For the types of company in the city, see [Istanbul health tourism companies](/istanbul-saglik-turizmi/firmalar).',
      ],
      sources: [['Turkish health tourism regulation, article 8 (Turkish)', RULE]],
    },
  ],
};

const ANT_TR = {
  h1: 'Antalya sağlık turizmi reklam ajansı ve klinik büyüme danışmanlığı',
  metaDesc: 'Antalya sağlık turizmi reklam ajansı: diş poliklinikleri ağırlıklı pazarda sezon planı, çok dilli site, Google Ads, SEO, GEO ve CRM ile başvuru takibi.',
  overview: 'Antalya’da yabancı ziyaretçi çoktur, fakat tatile gelen herkes hasta değildir. Tedavi arayan kişiyi yola çıkmadan önce bulan ve randevuyu tatil takvimiyle uyumlu kuran bir plan hazırlarız.',
  faq: [
    { q: 'Antalya’da ofisiniz var mı?', a: 'Merkezimiz İstanbul’da. Antalya’daki kliniklerle hem çevrim içi çalışır hem de kliniğe geliriz.' },
    { q: 'Otelde kalan turiste reklam gösterebilir miyiz?', a: 'Sağlık turizmi tanıtımı Türkiye’ye yönelik yapılamaz; hedef kişinin kendi ülkesidir. Tatildeki kişi için reklam yerine doğru işletme bilgisi, yabancı dilde site ve hızlı telefon cevabı hazırlanır.' },
    { q: 'Bize hasta gönderir misiniz?', a: 'Hayır. Biz tanıtım ve takip sistemini kurarız. Hasta yönlendirmek yetkili aracı kuruluşun işidir ve ayrı sözleşme ister.' },
    { q: 'Yetki belgesi için danışman tutmak zorunlu mu?', a: 'Hayır. Klinik başvuruyu kendi ekibiyle de yapabilir. Biz yetki belgesi başvurusu yapmıyoruz; hazırlık adımlarını yetki belgesi rehberimizde anlattık.' },
    { q: 'Antalya’daki klinik sitesi hangi dillerde olmalı?', a: 'Belirli bir dil zorunluluğu yok. İngilizce, Almanca ve Rusça Antalya’da ilk değerlendirilen dillerdir; hangisinde cevap verebiliyorsanız onunla başlayın.' },
    { q: 'Danışman veya ajans seçerken ne sormalıyız?', a: 'Rapor yalnız başvuru sayısını mı, gerçekleşen randevuyu ve hasta başına maliyeti de mi gösteriyor? Reklamlar 12 Kasım 2025 tarihli yönetmeliğe göre kontrol ediliyor mu? Site ChatGPT ve Gemini gibi araçlar için de hazırlanıyor mu?' },
  ],
  cta: 'Antalya kliniğim için plan isteyin',
  sections: [
    {
      id: 'antalya-saglik-turizmi-ajansi',
      kicker: 'Kısa cevap',
      title: 'Antalya sağlık turizmi ajansı ile aracı kuruluş aynı şey mi?',
      text: [
        'Değildir. Reklam ajansı kliniğin sitesini, reklamını ve ölçümünü yönetir. Aracı kuruluş ise yetki belgesiyle hastayı tesise yönlendirir, ulaşım ve konaklamayı düzenler.',
        'Biz birinci gruptayız; ofisimizi ve çalışma biçimimizi [İstanbul reklam ajansı](/istanbul-saglik-turizmi-reklam-ajansi) sayfasında anlattık. Yetkili bir aracı kuruluş işletiyorsanız [aracı kuruluş pazarlama](/saglik-turizmi-araci-kurulus-pazarlama) sayfası, şehirdeki kuruluşları arıyorsanız [Antalya acentaları](/antalya-saglik-turizmi/acentalari) sayfası size uygundur.',
      ],
    },
    {
      id: 'antalya-yetkili-klinikler',
      kicker: 'Şehrin verisi',
      title: 'Antalya’da hangi klinikler sağlık turizmi yetkisi almış?',
      text: ['Bakanlık listelerinde Antalya için 558 tesis saydık. 303 kaydın bulunduğu “diğer” grubunun büyük bölümü ağız ve diş sağlığı polikliniği. Bu yüzden şehirde en sıkışık alan diş tedavisidir.'],
      table: {
        caption: '25 Aralık 2026’da güncellenen Bakanlık sayfasındaki dört listeden kendi sayımımız (27 Aralık 2026).',
        head: ['Liste', 'Antalya kaydı', 'İlk iş'],
        rows: [
          ['Diğer tesisler', '303', 'Benzer polikliniklerden ayrılan tek bir tedavi konusu seçmek'],
          ['Muayenehaneler', '212', 'Hekimin kendi sayfasını ve belgelerini düzenlemek'],
          ['Hastaneler', '33', 'Her branş için ayrı başvuru yolu açmak'],
          ['Tıp merkezleri', '10', 'Yetki kapsamındaki işlemleri siteyle eşleştirmek'],
        ],
      },
      sources: [LIST_TR],
    },
    {
      id: 'antalya-sezon-plani',
      kicker: 'Takvim',
      title: 'Tatil sezonu reklam planını nasıl değiştirir?',
      text: [
        'Antalya Havalimanı’nda Ocak-Kasım 2026 döneminde 29,5 milyon dış hat yolcusu sayıldı; bir önceki yılın aynı dönemine göre yüzde 6 az. Gelen ve giden toplamıdır, tedavi için geleni göstermez.',
        'Bu veri bize şunu söyler: yoğun ay beklentisiyle yılın bütçesini yaza yığmak risklidir. Hastanın karar süresini kendi başvurularınızdan ölçer, reklamı tedavi tarihinden o kadar önce başlatırız.',
      ],
      steps: [
        ['Sezon öncesi', 'Tedavi sayfaları, çok dilli form ve ölçüm tamamlanır; küçük testler yapılır.'],
        ['Yoğun aylar', 'Reklam boş randevuya göre açılıp kısılır. Doktor takvimi doluysa yeni başvuru alınmaz.'],
        ['Sezon sonrası', 'Hangi ülkeden uygun başvuru geldiği incelenir, kontrol soruları yeni içerik olur.'],
      ],
      sources: [DHMI_TR],
    },
    {
      id: 'antalya-dis-klinigi-seyahati',
      kicker: 'Tedavi ve tatil',
      title: 'Diş tedavisi ile tatil aynı sayfada nasıl anlatılır?',
      text: [
        'Tatil, tedavinin önüne geçmemeli. Sayfada önce kaç ziyaret gerektiği, iki ziyaret arasındaki süre ve işlem sonrası kısıtlar yazılır; otel bilgisi sonra gelir.',
        'Güneş, deniz ve uçuş izni gibi konular hekim onayıyla belirtilir. Ayrıntılı kurgu [diş kliniği reklam ajansı](/dis-klinigi-reklam-ajansi) sayfasındadır; [saç ekimi](/sac-ekimi-reklam-ajansi) ve [estetik cerrahi](/plastik-cerrahi-reklam-ajansi) için kısıtlar ayrıca yazılır.',
      ],
    },
    {
      id: 'antalya-saglik-turizmi-dijital-pazarlama',
      kicker: 'Dijital pazarlama',
      title: 'Antalya sağlık turizmi dijital pazarlama planı neleri birleştirir?',
      text: [
        'Arama reklamı, [SEO](/saglik-turizmi-seo), yapay zekâ görünürlüğü ve sosyal medya aynı tedavi sayfasını destekler. Antalya sağlık turizmi web sitesi hazırlanırken ilk soru dil sayısı değil, hangi dilde gerçekten cevap verebildiğinizdir. Ayrıntı aşağıdaki [web sitesi bölümünde](#antalya-saglik-turizmi-web-sitesi).',
        'Antalya klinik reklam ajansı seçerken gelen mesajın nereye düştüğünü de sorun. Form, telefon ve WhatsApp tek kayıtta birleşmiyorsa aynı kişi iki kez aranır ya da hiç aranmaz.',
      ],
    },
    {
      id: 'antalya-saglik-turizmi-web-sitesi',
      kicker: 'Web sitesi',
      title: 'Antalya sağlık turizmi web sitesinde neler olmalı?',
      text: [
        'Hastanın hekimi, tedavi adımlarını ve yetki bilgisini kendi dilinde görebileceği sayfalar olmalı. Sağlık turizmi web tasarım Antalya klinikleri için bu bilgilerle başlar, görünüm sonra gelir. Antalya sağlık turizmi web tasarım teklifi alırken bu sırayı sorun.',
        'Çok dilli klinik web sitesi ile reklamdan açılan sayfa aynı şey değildir. Sağlık turizmi landing page Antalya için tek tedaviyi ve tek dili anlatır; Antalya klinik web sitesi ise bütün branşları taşır. Antalya medikal web çalışmasında ikisini birbirine bağlarız. Hizmetin tamamı [web sitesi ve landing page](/hizmetler/web-sitesi-landing-page) sayfasındadır.',
      ],
      table: {
        head: ['Konu', 'Sitede olması gereken'],
        rows: [
          ['Yetki ve mevzuat', 'Kuruluşun tescilli adı, sağlık turizmi yetki bilgisi ve HealthTürkiye logosu; garanti ve indirim iddiası yok'],
          ['Antalya sağlık turizmi SEO', 'Her dil için ayrı adres (/en/, /de/) ve sayfaları birbirine bağlayan hreflang etiketleri'],
          ['Mobil hız', 'Ana içerik için Google’ın önerdiği 2,5 saniye sınırı, kaymayan sayfa düzeni'],
          ['İlk form', 'Ad, ülke, telefon ve ilgilenilen branş; rapor ve hastalık geçmişi istenmez'],
          ['WhatsApp', 'Mesaj nöbetçi tercümana düşer, ilk karşılamada KVKK/GDPR aydınlatma metni verilir'],
        ],
      },
      sources: [['Google: çok dilli sayfalar ve hreflang (İngilizce)', 'https://developers.google.com/search/docs/specialty/international/localized-versions'], ['KVKK', 'https://www.kvkk.gov.tr/']],
    },
    {
      id: 'antalya-saglik-turizmi-danismanligi',
      kicker: 'Danışmanlık',
      title: 'Antalya sağlık turizmi danışmanlığı hangi noktada gerekir?',
      text: [
        'Reklam çalıştığı hâlde teklif kabul edilmiyorsa sorun çoğu zaman tık sayısında değildir. Cevap süresine, teklif metnine ve doktorun incelemesine birlikte bakarız.',
        'Sağlık turizmi danışmanlığı Antalya için üç ayrı işi anlatır. Antalya klinik danışmanlığı alırken hangisini satın aldığınızı sözleşmede yazdırın. Şehrin genel anlatımı [Antalya sağlık turizmi](/antalya-saglik-turizmi) sayfasındadır. Hastanın doğrudan kliniğe mi, acentaya mı gittiğini [klinik mi, acenta mı](/antalya-saglik-turizmi/acenta-klinik) yazısında karşılaştırdık.',
      ],
      table: {
        head: ['Danışmanlık türü', 'Ne yapar?', 'Biz veriyor muyuz?'],
        rows: [
          ['Hukuk ve ruhsat', 'Yetki belgesi başvurusunu hazırlar', 'Hayır'],
          ['Hasta operasyonu', 'Transfer, otel ve karşılamayı düzenler', 'Hayır'],
          ['Sağlık turizmi pazarlama danışmanı', 'Hedef ülke, reklam, SEO, GEO, site ve CRM planını kurar', 'Evet'],
        ],
      },
    },
  ],
};

const ANT_EN = {
  h1: 'Health tourism advertising agency for clinics in Antalya',
  metaDesc: 'Health tourism advertising for Antalya clinics: a season plan for a market full of dental clinics, multilingual website, Google Ads, SEO, GEO and CRM tracking.',
  overview: 'Antalya has many foreign visitors, but not every holidaymaker is a patient. We prepare a plan that reaches people looking for treatment before they travel and fits the appointment into their trip.',
  faq: [
    { q: 'Do you have an office in Antalya?', a: 'We are based in Istanbul. We work with clinics in Antalya online and also visit them on site.' },
    { q: 'Can we show ads to tourists staying in hotels?', a: 'Health tourism promotion may not target Turkey; the target is the person’s home country. For people already on holiday, prepare accurate business information, a site in their language and quick phone replies instead.' },
    { q: 'Will you send us patients?', a: 'No. We set up promotion and tracking. Referring patients is the job of an authorised facilitator and needs a separate contract.' },
    { q: 'Do we need a consultant to get the authorisation?', a: 'No. A clinic can apply with its own team. We do not file applications; our authorisation guide explains how to prepare.' },
    { q: 'Which languages should an Antalya clinic website have?', a: 'No specific language is mandatory. English, German and Russian are usually considered first in Antalya; start with the one you can reply in.' },
    { q: 'What should we ask a consultant or agency?', a: 'Does the report show attended appointments and cost per patient, or only inquiries? Are ads checked against the regulation of 12 November 2025? Is the site prepared for tools such as ChatGPT and Gemini too?' },
  ],
  cta: 'Request a plan for my Antalya clinic',
  sections: [
    {
      id: 'antalya-saglik-turizmi-ajansi',
      kicker: 'Short answer',
      title: 'Is a marketing agency in Antalya the same as a facilitator?',
      text: [
        'No. An advertising agency runs the clinic’s website, ads and measurement. A facilitator holds an authorisation, refers patients to facilities and arranges transport and accommodation.',
        'We belong to the first group; our office and way of working are on the [Istanbul advertising agency](/istanbul-saglik-turizmi-reklam-ajansi) page. If you run an authorised facilitator, see [facilitator marketing](/saglik-turizmi-araci-kurulus-pazarlama). If you are looking for companies in the city, see [Antalya agencies](/antalya-saglik-turizmi/acentalari).',
      ],
    },
    {
      id: 'antalya-yetkili-klinikler',
      kicker: 'City data',
      title: 'Which clinics in Antalya are authorised for health tourism?',
      text: ['We counted 558 Antalya facilities in the ministry’s lists. Most of the 303 entries in the “other” group are dental clinics, which makes dental care the most crowded field in the city.'],
      table: {
        caption: 'Our own count (27 December 2026) of the four lists on the ministry page updated on 25 December 2026.',
        head: ['List', 'Antalya entries', 'First job'],
        rows: [
          ['Other facilities', '303', 'Pick one treatment topic that sets you apart from similar clinics'],
          ['Private practices', '212', 'Put the doctor’s own page and certificates in order'],
          ['Hospitals', '33', 'Open a separate inquiry route for each branch'],
          ['Medical centres', '10', 'Match the authorised procedures with the website'],
        ],
      },
      sources: [LIST_EN],
    },
    {
      id: 'antalya-sezon-plani',
      kicker: 'Calendar',
      title: 'How does the holiday season change the ad plan?',
      text: [
        'Antalya Airport counted 29.5 million international passengers between January and November 2026, 6 percent fewer than a year earlier. The figure includes arrivals and departures and does not show who came for treatment.',
        'It tells us that piling the yearly budget into summer is risky. We measure how long your own patients take to decide and start the ads that far ahead of the treatment date.',
      ],
      steps: [
        ['Before the season', 'Treatment pages, multilingual form and tracking are finished; small tests run.'],
        ['Busy months', 'Ads go up or down with free appointments. If the doctor is fully booked, no new inquiries are bought.'],
        ['After the season', 'We review which countries sent suitable inquiries; check-up questions become new content.'],
      ],
      sources: [DHMI_EN],
    },
    {
      id: 'antalya-dis-klinigi-seyahati',
      kicker: 'Treatment and holiday',
      title: 'How do you present dental care and a holiday on one page?',
      text: [
        'The holiday should not come before the treatment. The page first states the number of visits, the time between them and the restrictions afterwards; hotel details come later.',
        'Sun, sea and flying are covered with the doctor’s approval. See [dental clinic advertising](/dis-klinigi-reklam-ajansi) for details; restrictions for [hair transplants](/sac-ekimi-reklam-ajansi) and [plastic surgery](/plastik-cerrahi-reklam-ajansi) are written separately.',
      ],
    },
    {
      id: 'antalya-saglik-turizmi-dijital-pazarlama',
      kicker: 'Digital marketing',
      title: 'What does the digital marketing plan bring together?',
      text: [
        'Search ads, [SEO](/saglik-turizmi-seo), AI visibility and social media all support the same treatment page. When we plan the website, the first question is not how many languages to add but in which ones you can really reply. More in the [website section](#antalya-saglik-turizmi-web-sitesi) below.',
        'When choosing an agency, ask where incoming messages land. If form, phone and WhatsApp do not share one record, the same person is called twice or not at all.',
      ],
    },
    {
      id: 'antalya-saglik-turizmi-web-sitesi',
      kicker: 'Website',
      title: 'What should an Antalya clinic website include?',
      text: [
        'Pages where patients can see the doctor, the treatment steps and the authorisation in their own language. In web design for Antalya clinics we settle this information first and the look second.',
        'A multilingual clinic website and an ad landing page are different things. A landing page covers one treatment in one language; the website covers every branch. The full service is on the [website and landing page](/hizmetler/web-sitesi-landing-page) page.',
      ],
      table: {
        head: ['Topic', 'What the site needs'],
        rows: [
          ['Authorisation and rules', 'Registered name, health tourism authorisation and the HealthTürkiye logo; no guarantees or discount claims'],
          ['SEO', 'A separate address for each language (/en/, /de/) and hreflang tags that connect the pages'],
          ['Mobile speed', 'Google’s recommended 2.5-second limit for main content and a layout that does not shift'],
          ['First form', 'Name, country, phone and branch of interest; no reports or medical history'],
          ['WhatsApp', 'Messages reach the interpreter on duty, and the first reply includes the KVKK/GDPR privacy notice'],
        ],
      },
      sources: [['Google: localised versions and hreflang', 'https://developers.google.com/search/docs/specialty/international/localized-versions'], ['KVKK, Turkish data protection authority (Turkish)', 'https://www.kvkk.gov.tr/']],
    },
    {
      id: 'antalya-saglik-turizmi-danismanligi',
      kicker: 'Consulting',
      title: 'When does an Antalya clinic need consulting?',
      text: [
        'If ads work but quotes are not accepted, the number of clicks is rarely the problem. We look at reply time, the wording of the quote and the doctor’s review together.',
        'Consulting can mean three different jobs, so have the contract state which one you are buying. A general view of the city is on the [Antalya health tourism](/antalya-saglik-turizmi) page. We compare going straight to the clinic with using an agency in [clinic or agency](/antalya-saglik-turizmi/acenta-klinik).',
      ],
      table: {
        head: ['Type of consulting', 'What it covers', 'Do we offer it?'],
        rows: [
          ['Legal and licensing', 'Prepares the authorisation application', 'No'],
          ['Patient operations', 'Arranges transfers, hotels and reception', 'No'],
          ['Health tourism marketing', 'Plans target countries, ads, SEO, GEO, website and CRM', 'Yes'],
        ],
      },
    },
  ],
};

const IZM_TR = {
  h1: 'İzmir sağlık turizmi reklam ajansı ve dijital pazarlama',
  metaDesc: 'İzmir sağlık turizmi reklam ajansı: 338 yetkili tesisli şehirde tek branşla başlayan plan, dış hat verisi, SEO, GEO, Google Ads ve başvuru raporu.',
  overview: 'İzmir’de yetkili tesis sayısı İstanbul’dan çok daha az. Bu, küçük bütçeyle bile tek bir branşta ve tek bir ülkede tanınmayı denemek için uygun bir başlangıçtır.',
  faq: [
    { q: 'İzmir’deki kliniğe geliyor musunuz?', a: 'İzmir’deki kliniklerle çevrim içi çalışıyoruz. Görüşmeler, raporlar ve onaylar uzaktan yürür. Yüz yüze konuşmak isterseniz sizi İstanbul Kağıthane’deki ofisimizde ağırlarız.' },
    { q: 'Hedef kelimede mutlaka İzmir geçmeli mi?', a: 'Hayır. Yabancı hasta çoğu zaman önce ülkeyi ve tedaviyi arar. İzmir’i ulaşım, konaklama ve hekim bilgisini tamamlayan bölümde anlatırız.' },
    { q: 'Çeşme veya Kuşadası’ndaki kliniğimiz bu sayfaya girer mi?', a: 'Çeşme İzmir’e, Kuşadası Aydın’a bağlıdır. Yetki belgesindeki adres hangisiyse site ve işletme profili de onu göstermelidir.' },
  ],
  cta: 'İzmir kliniğim için plan isteyin',
  sections: [
    {
      id: 'izmir-klinik-reklam-ajansi',
      kicker: 'Kısa cevap',
      title: 'İzmir klinik reklam ajansı ile çalışmaya nereden başlanır?',
      text: [
        'Üç kararla: yetki belgesi hangi işlemleri kapsıyor, hangi branşta boş randevu var, ekip hangi dilde cevap verebiliyor? Bu üçü netleşmeden reklam hesabı açmayız.',
        'İzmir’deki kliniklere [klinik reklam ajansı](/klinik-reklam-ajansi) olarak hizmet veririz. İzmir sağlık turizmi ajansı ararken şehirdeki acentalarla reklam ajanslarını karıştırmayın. Hasta yönlendiren kuruluşlar için [İzmir acentaları](/izmir-saglik-turizmi/acentalari) sayfasına bakabilirsiniz.',
      ],
    },
    {
      id: 'izmir-ihtiyac-analizi',
      kicker: 'İhtiyaç analizi',
      title: 'İzmir’in yetkili sağlık tesisi dağılımı nasıl?',
      text: ['Bakanlık listelerinde İzmir için toplam 338 tesis var. On iki tıp merkezinin bir bölümü göz merkezi, 124 “diğer” kaydın çoğu ise diş polikliniği.'],
      table: {
        caption: 'Kaynak: Sağlık Bakanlığı’nın 25 Aralık 2026 güncellemeli listeleri. Sayım bize aittir, 27 Aralık 2026.',
        head: ['Kuruluş', 'Kayıt', 'Önerilen odak'],
        rows: [
          ['Hekim muayenehanesi', '156', 'Hekimin adıyla aranan bilgi ve tek işlem sayfası'],
          ['Diğer sağlık tesisi', '124', 'Diş tedavisinde ziyaret planı ve yazılı teklif'],
          ['Hastane', '46', 'Yabancı hasta biriminin iletişim akışı'],
          ['Tıp merkezi', '12', 'Göz gibi dar bir alanda ayrıntılı anlatım'],
        ],
      },
      sources: [LIST_TR],
    },
    {
      id: 'izmir-hedef-ulke-ulasim',
      kicker: 'Hedef ülke',
      title: 'İzmir kliniği hangi ülkeyi hedeflemeli?',
      text: [
        'Adnan Menderes Havalimanı’ndan 2026’nın Kasım sonuna kadar 4,76 milyon dış hat yolcusu geçti. İstanbul’daki iki havalimanının toplamı bunun yaklaşık on sekiz katı. Demek ki bazı hastalar aktarmayla gelecek; bunu sayfada açıkça yazmak gerekir.',
        'Aday ülkeyi seçerken doğrudan uçuşun yıl boyu sürüp sürmediğini, hastanın kontrol için geri gelip gelemeyeceğini ve o dilde cevap verecek kişiyi birlikte kontrol ederiz. İlk test için [Almanya](/almanya-saglik-turizmi-reklamlari) veya [Hollanda](/hollanda-saglik-turizmi-reklamlari) sayfalarındaki soru listelerinden yararlanabilirsiniz.',
      ],
      sources: [DHMI_TR],
    },
    {
      id: 'izmir-saglik-turizmi-dijital-pazarlama',
      kicker: 'Büyüme planı',
      title: 'İzmir sağlık turizmi dijital pazarlama planı',
      text: ['Az tesisli pazarda acele edip on sayfa açmak yerine tek branşı eksiksiz anlatmak daha çok şey öğretir.'],
      steps: [
        ['Birinci ay', 'Tek branş, tek dil: tedavi sayfası, hekim sayfası, form ve ölçüm hazırlanır.'],
        ['İkinci ay', 'Küçük bir Google Ads testi açılır. Gereksiz aramalar her hafta ayıklanır.'],
        ['Üçüncü ay', 'Uygun başvuru varsa ikinci dil, yoksa sayfa ve teklif düzeltilir. Bütçe bundan sonra konuşulur.'],
      ],
    },
    {
      id: 'izmir-seo-geo',
      kicker: 'SEO, GEO ve sosyal medya',
      title: 'İzmir SEO ve İzmir sağlık turizmi GEO nasıl birlikte yürür?',
      text: [
        'İzmir SEO çalışmasında klinik adı, adres ve hekim bilgisi her yerde aynı olur. Tedavi sayfaları [sağlık turizmi SEO](/saglik-turizmi-seo) yapısına göre yazılır.',
        'İzmir sağlık turizmi GEO tarafında ise yapay zekâya “İzmir’de bu tedaviyi kim yapıyor?” diye soran kişiye verilecek cevabı kontrol ederiz: klinik anılıyor mu, bilgi doğru mu? Eksik bilgi önce sitede düzeltilir. Yöntem [GEO](/saglik-turizmi-geo) sayfasındadır.',
      ],
    },
    {
      id: 'izmir-rapor',
      kicker: 'Rapor',
      title: 'Her ay hangi raporu görürsünüz?',
      text: [
        'Bir sayfalık özet: harcama, uygun başvuru, doktor incelemesi, kabul edilen teklif ve kayıp nedeni. Az başvurulu dönemde yüzdeler yanıltıcı olabilir; bu yüzden sayıları da yan yana yazarız.',
        'Şehre özgü tanıtım fikirleri için [İzmir sağlık turizmi pazarlama](/izmir-saglik-turizmi/pazarlama) sayfasını, belge şartları için [yetki belgesi rehberini](/saglik-turizmi-yetki-belgesi) okuyabilirsiniz.',
      ],
    },
  ],
};

const IZM_EN = {
  h1: 'Health tourism advertising and digital marketing for Izmir clinics',
  metaDesc: 'Health tourism advertising in Izmir: a plan that starts with one branch in a city with 338 authorised facilities, flight data, SEO, GEO, Google Ads and reports.',
  overview: 'Izmir has far fewer authorised facilities than Istanbul. That makes it a good place to try becoming known in one branch and one country, even with a small budget.',
  faq: [
    { q: 'Do you visit clinics in Izmir?', a: 'We work online with clinics in Izmir. Meetings, reports and approvals are handled remotely. If you would like to talk in person, you are welcome at our office in Kağıthane, Istanbul.' },
    { q: 'Must the target keyword include Izmir?', a: 'No. Foreign patients often search for the country and treatment first. We cover Izmir in the section on travel, accommodation and the doctor.' },
    { q: 'Our clinic is in Çeşme or Kuşadası. Does this page apply?', a: 'Çeşme belongs to Izmir province and Kuşadası to Aydın. Your website and business profile should show the address on the authorisation.' },
  ],
  cta: 'Request a plan for my Izmir clinic',
  sections: [
    {
      id: 'izmir-klinik-reklam-ajansi',
      kicker: 'Short answer',
      title: 'Where does an Izmir clinic begin with an agency?',
      text: [
        'With three decisions: which procedures does the authorisation cover, which branch has free appointments, and in which language can the team reply? We open no ad account before these are clear.',
        'We work with clinics in Izmir as a [clinic advertising agency](/klinik-reklam-ajansi). Do not confuse advertising agencies with companies that refer patients. For the latter, see [Izmir agencies](/izmir-saglik-turizmi/acentalari).',
      ],
    },
    {
      id: 'izmir-ihtiyac-analizi',
      kicker: 'Needs analysis',
      title: 'What kinds of authorised facilities does Izmir have?',
      text: ['The ministry’s lists contain 338 facilities for Izmir. Some of the twelve medical centres are eye centres, and most of the 124 “other” entries are dental clinics.'],
      table: {
        caption: 'Source: Ministry of Health lists updated on 25 December 2026. Counted by us on 27 December 2026.',
        head: ['Provider', 'Entries', 'Suggested focus'],
        rows: [
          ['Doctor’s practice', '156', 'Information searched by the doctor’s name and one procedure page'],
          ['Other health facility', '124', 'Visit plan and written quote for dental care'],
          ['Hospital', '46', 'Contact flow of the international patient unit'],
          ['Medical centre', '12', 'Detailed content in a narrow field such as eye care'],
        ],
      },
      sources: [LIST_EN],
    },
    {
      id: 'izmir-hedef-ulke-ulasim',
      kicker: 'Target country',
      title: 'Which country should an Izmir clinic target?',
      text: [
        'Adnan Menderes Airport handled 4.76 million international passengers up to the end of November 2026. The two Istanbul airports together handled about eighteen times as many. Some patients will need a connecting flight, and the page should say so.',
        'For each candidate country we check whether direct flights run all year, whether the patient can return for a check-up and who will reply in that language. The question lists on our [Germany](/almanya-saglik-turizmi-reklamlari) and [Netherlands](/hollanda-saglik-turizmi-reklamlari) pages help with a first test.',
      ],
      sources: [DHMI_EN],
    },
    {
      id: 'izmir-saglik-turizmi-dijital-pazarlama',
      kicker: 'Growth plan',
      title: 'A digital marketing plan for Izmir',
      text: ['In a market with fewer facilities, describing one branch completely teaches you more than rushing out ten pages.'],
      steps: [
        ['Month one', 'One branch, one language: treatment page, doctor page, form and tracking.'],
        ['Month two', 'A small Google Ads test opens. Irrelevant searches are removed every week.'],
        ['Month three', 'With suitable inquiries we add a second language; without them we fix the page and the quote. Budget is discussed after that.'],
      ],
    },
    {
      id: 'izmir-seo-geo',
      kicker: 'SEO, GEO and social media',
      title: 'How do SEO and GEO work together in Izmir?',
      text: [
        'For SEO, the clinic’s name, address and doctor details are identical everywhere. Treatment pages follow our [health tourism SEO](/saglik-turizmi-seo) structure.',
        'For GEO, we check the answer AI gives to “who performs this treatment in Izmir?”: is the clinic mentioned, and is the information right? Gaps are fixed on the website first. The method is on the [GEO](/saglik-turizmi-geo) page.',
      ],
    },
    {
      id: 'izmir-rapor',
      kicker: 'Report',
      title: 'Which report do you see each month?',
      text: [
        'A one-page summary: spend, suitable inquiries, doctor reviews, accepted quotes and reasons for loss. With few inquiries percentages can mislead, so we always print the numbers next to them.',
        'For local promotion ideas read [health tourism marketing in Izmir](/izmir-saglik-turizmi/pazarlama); for the certificate, read the [authorisation guide](/saglik-turizmi-yetki-belgesi).',
      ],
    },
  ],
};

const ANK_TR = {
  h1: 'Ankara sağlık turizmi reklam ajansı ve hastane pazarlaması',
  metaDesc: 'Ankara sağlık turizmi reklam ajansı: 52 yetkili hastaneli şehirde bölüm bazlı tanıtım, hekim sayfası, onay akışı, SEO, GEO, Google Ads ve CRM planı.',
  overview: 'Ankara’da sağlık turizmi kararı çoğu zaman tek hekimden değil, hastanenin birkaç biriminden geçer. Önce onay ve başvuru akışını düzenler, sonra bölüm bölüm tanıtıma başlarız.',
  faq: [
    { q: 'Ankara’daki kuruma geliyor musunuz?', a: 'Ankara’daki hastane ve kliniklerle çevrim içi çalışıyoruz. Toplantı, onay ve günlük takip uzaktan yapılır. Yüz yüze konuşmak isterseniz sizi İstanbul Kağıthane’deki ofisimizde ağırlarız.' },
    { q: 'Kamu veya üniversite hastanesiyle çalışır mısınız?', a: 'Çalışma biçimi kurumun satın alma ve tanıtım kurallarına bağlıdır. Önce yetkili birimle kapsamı ve onay yolunu yazılı belirleriz.' },
    { q: 'Tüp bebek merkezi için reklam verir misiniz?', a: 'Hayır, tüp bebek reklamı vermeyiz. Merkezler için yönetmelikte ayrı ve sıkı bir tanıtım yasağı vardır. Site düzeni gibi işleri de ancak kurumun hukuk danışmanı uygun bulursa yaparız.' },
    { q: 'Akademik unvan reklamda kullanılabilir mi?', a: 'Unvan ve uzmanlık resmî belgedeki biçimiyle bilgi olarak yazılır. “En iyi” veya “alanında tek” gibi karşılaştırma eklenmez.' },
  ],
  cta: 'Ankara kurumum için plan isteyin',
  sections: [
    {
      id: 'ankara-saglik-turizmi-reklam-ajansi-ne-yapar',
      kicker: 'Kısa cevap',
      title: 'Ankara’da sağlık turizmi reklam ajansı ne yapar?',
      text: [
        'Hastane veya kliniğin yabancı hastaya açık bölümlerini seçer, bunların sayfasını hazırlar, reklamı yönetir ve başvurunun doğru birime ulaştığını kontrol eder.',
        'Ankara’ya [İstanbul’daki ofisimizden](/istanbul-saglik-turizmi-reklam-ajansi) hizmet veririz. Bütün hastaneyi aynı anda tanıtmayız. [Göz](/goz-klinigi-reklam-ajansi), [estetik cerrahi](/plastik-cerrahi-reklam-ajansi) veya [yüz cerrahisi](/yuz-cerrahisi-reklam-ajansi) gibi hekimi, kapasitesi ve yabancı dil desteği hazır olan bir bölümle başlarız.',
      ],
    },
    {
      id: 'ankara-yetkili-hastane-sayisi',
      kicker: 'Şehrin verisi',
      title: 'Ankara’yı diğer şehirlerden ayıran ne?',
      text: ['Yetkili listelerinde Ankara için 334 tesis saydık ve bunların 52’si hastane. Antalya’da toplam tesis daha çok olduğu hâlde hastane sayısı 33. Yani Ankara’da hastane ağırlığı daha yüksek. Hastayı doğru bölüme ulaştırmayı ve refakatçi planını [Ankara sağlık turizmi rehberinde](/ankara-saglik-turizmi), yakındaki Konya’nın durumunu [Konya yazısında](/konya-saglik-turizmi-dernegi) anlattık.'],
      table: {
        caption: 'Hesap: Bakanlık listelerinden kendi sayımımız, 27 Aralık 2026. Oranlar yuvarlandı.',
        head: ['Tür', 'Ankara', 'Şehir içindeki pay', 'Kararı kim verir?'],
        rows: [
          ['Muayenehane', '179', 'yüzde 54', 'Hekimin kendisi'],
          ['Diğer', '88', 'yüzde 26', 'Poliklinik sahibi veya mesul müdür'],
          ['Hastane', '52', 'yüzde 16', 'Yabancı hasta birimi, başhekimlik ve hukuk'],
          ['Tıp merkezi', '15', 'yüzde 4', 'Merkez yönetimi'],
        ],
      },
      sources: [LIST_TR],
    },
    {
      id: 'ankara-onay-akisi',
      kicker: 'Onay akışı',
      title: 'Hastanede reklam metni nasıl onaylanır?',
      text: ['Onay sırası belli değilse kampanya haftalarca bekler. Üç adımı ve sorumlu kişiyi başta yazarız.'],
      steps: [
        ['Hekim', 'İşlem, risk ve iyileşme bilgisini kontrol eder; tıbbi hatayı düzeltir.'],
        ['Hukuk ve yönetim', 'Yetki kapsamını, hasta görüntüsü iznini ve tanıtım sınırlarını inceler.'],
        ['Yabancı hasta birimi', 'Telefon, dil ve çalışma saatlerini doğrular; başvuruyu teslim alacağını onaylar.'],
      ],
      sources: [['Resmî Gazete, 12 Kasım 2025: tanıtım kuralları', RULE]],
    },
    {
      id: 'ankara-ulasim-hedef',
      kicker: 'Ulaşım',
      title: 'Esenboğa verisi hedef ülke seçimine ne söyler?',
      text: [
        'Esenboğa’da dış hat yolcusu 2026’nın on bir ayında yüzde 13 artarak 3,7 milyona çıktı. Artış iyi bir işaret, ama kimin tedavi için geldiğini göstermez.',
        'Hedef ülkeyi hastanenin eski yabancı hasta kayıtlarından başlayarak seçeriz: hangi ülke, hangi bölüm, hangi dil? Kayıt yoksa iki ülkede küçük test yapılır. Hastaya aktarma gerekip gerekmediği ve refakatçi konaklaması ayrıca yazılır.',
      ],
      sources: [DHMI_TR],
    },
    {
      id: 'ankara-hekim-sayfasi-seo',
      kicker: 'SEO ve GEO',
      title: 'Akademik hekim bilgisi aramada nasıl kullanılır?',
      text: [
        'Uzun özgeçmişi PDF olarak yüklemek yetmez. Hekimin uzmanlığını, ilgilendiği hastalıkları, yayınlarının resmî bağlantısını ve çalıştığı bölümü ayrı alanlarda gösteririz. Hasta da arama motoru da aynı bilgiyi bulur.',
        'Bölüm sayfası ile hekim sayfası birbirine bağlanır. [Doktor marka danışmanlığı](/doktor-marka-yonetimi), [SEO](/saglik-turizmi-seo) ve [GEO](/saglik-turizmi-geo) bu yapının üç parçasıdır.',
      ],
    },
    {
      id: 'ankara-tup-bebek-siniri',
      kicker: 'Özel sınır',
      title: 'Tüp bebek merkezleri neden ayrı ele alınır?',
      text: [
        'Üremeye yardımcı tedavi merkezlerinin kendi yönetmeliği vardır ve reklamı bilgilendirme amacıyla da olsa yasaklar. Bu merkezleri diğer bölümlerin kampanyasına eklemeyiz.',
        'Neyin yapılabileceğini [tüp bebek merkezi](/tup-bebek-reklam-ajansi) sayfasında ayrıca anlattık. Son kararı kurumun hukuk danışmanı verir.',
      ],
      sources: [['Üremeye yardımcı tedavi yönetmeliği, 24. madde', IVF]],
    },
    {
      id: 'ankara-crm-rapor',
      kicker: 'Google Ads ve CRM',
      title: 'Başvurunun kaybolmasını nasıl önleriz?',
      text: [
        '[Google Ads](/saglik-turizmi-google-ads) formu santrale değil, ilgili bölümün sorumlusuna düşer. Süresi geçen başvuru için ikinci kişiye uyarı gider.',
        'Yönetim bölüm bazında harcamayı, doktor incelemesini ve kabul edilen teklifi görür. Hekim toplantısında konuşulan sayı da reklam raporundaki sayı da aynı kayıttan gelir.',
      ],
    },
  ],
};

const ANK_EN = {
  h1: 'Health tourism advertising agency for hospitals and clinics in Ankara',
  metaDesc: 'Health tourism advertising in Ankara: department-based promotion in a city with 52 authorised hospitals, doctor pages, approval flow, SEO, GEO, Google Ads, CRM.',
  overview: 'In Ankara a health tourism decision often passes through several hospital units rather than one doctor. We first organise approvals and inquiry handling, then promote one department at a time.',
  faq: [
    { q: 'Do you visit institutions in Ankara?', a: 'We work online with hospitals and clinics in Ankara. Meetings, approvals and daily follow-up are handled remotely. If you would like to talk in person, you are welcome at our office in Kağıthane, Istanbul.' },
    { q: 'Do you work with public or university hospitals?', a: 'That depends on the institution’s purchasing and promotion rules. We first agree the scope and approval route in writing with the responsible unit.' },
    { q: 'Do you run ads for IVF centres?', a: 'No, we do not run IVF ads. A separate regulation sets a strict ban on promotion for these centres. We do work such as site structure only if the institution’s legal adviser agrees.' },
    { q: 'Can academic titles appear in ads?', a: 'Title and specialty are stated as information, exactly as on the official document. We add no comparison such as “the best” or “the only one”.' },
  ],
  cta: 'Request a plan for my institution in Ankara',
  sections: [
    {
      id: 'ankara-saglik-turizmi-reklam-ajansi-ne-yapar',
      kicker: 'Short answer',
      title: 'What does a health tourism agency do in Ankara?',
      text: [
        'It selects the departments open to foreign patients, prepares their pages, runs the ads and checks that each inquiry reaches the right unit.',
        'We serve Ankara from [our Istanbul office](/istanbul-saglik-turizmi-reklam-ajansi). We do not promote the whole hospital at once. We begin with a department whose doctor, capacity and language support are ready, such as [eye care](/goz-klinigi-reklam-ajansi), [plastic surgery](/plastik-cerrahi-reklam-ajansi) or [facial surgery](/yuz-cerrahisi-reklam-ajansi).',
      ],
    },
    {
      id: 'ankara-yetkili-hastane-sayisi',
      kicker: 'City data',
      title: 'What makes Ankara different from other cities?',
      text: ['We counted 334 Ankara facilities in the authorised lists, 52 of them hospitals. Antalya has more facilities in total but 33 hospitals, so hospitals carry more weight in Ankara. Our [Ankara health tourism guide](/ankara-saglik-turizmi) covers reaching the right department and planning for companions; nearby Konya has [its own guide](/konya-saglik-turizmi-dernegi).'],
      table: {
        caption: 'Our own count of the ministry’s lists, 27 December 2026. Shares are rounded.',
        head: ['Type', 'Ankara', 'Share within the city', 'Who decides?'],
        rows: [
          ['Private practice', '179', '54 percent', 'The doctor'],
          ['Other', '88', '26 percent', 'Clinic owner or responsible manager'],
          ['Hospital', '52', '16 percent', 'International patient unit, chief physician and legal team'],
          ['Medical centre', '15', '4 percent', 'Centre management'],
        ],
      },
      sources: [LIST_EN],
    },
    {
      id: 'ankara-onay-akisi',
      kicker: 'Approval flow',
      title: 'How is ad copy approved in a hospital?',
      text: ['Without a clear order of approval a campaign waits for weeks. We write down three steps and the person responsible at the start.'],
      steps: [
        ['Doctor', 'Checks the procedure, risks and recovery, and corrects medical errors.'],
        ['Legal and management', 'Review the scope of authorisation, consent for patient images and promotion limits.'],
        ['International patient unit', 'Confirms phone, languages and hours, and agrees to receive the inquiries.'],
      ],
      sources: [['Official Gazette, 12 November 2025: promotion rules (Turkish)', RULE]],
    },
    {
      id: 'ankara-ulasim-hedef',
      kicker: 'Travel',
      title: 'What does Esenboğa data say about target countries?',
      text: [
        'International passengers at Esenboğa rose 13 percent to 3.7 million in the first eleven months of 2026. That is a good sign, but it does not show who came for treatment.',
        'We choose countries starting from the hospital’s own past foreign patient records: which country, which department, which language? Without records, we run small tests in two countries. Connecting flights and accommodation for a companion are described separately.',
      ],
      sources: [DHMI_EN],
    },
    {
      id: 'ankara-hekim-sayfasi-seo',
      kicker: 'SEO and GEO',
      title: 'How can a doctor’s academic record help in search?',
      text: [
        'Uploading a long CV as a PDF is not enough. We show specialty, conditions treated, official links to publications and department in separate fields, so patients and search engines find the same facts.',
        'Department and doctor pages link to each other. [Doctor branding](/doktor-marka-yonetimi), [SEO](/saglik-turizmi-seo) and [GEO](/saglik-turizmi-geo) are the three parts of this structure.',
      ],
    },
    {
      id: 'ankara-tup-bebek-siniri',
      kicker: 'Special limit',
      title: 'Why are IVF centres handled separately?',
      text: [
        'Assisted reproduction centres have their own regulation, which bans advertising even for information. We do not add them to campaigns for other departments.',
        'Our [IVF centre](/tup-bebek-reklam-ajansi) page explains what may still be done. The institution’s legal adviser has the final word.',
      ],
      sources: [['Turkish assisted reproduction regulation, article 24 (Turkish)', IVF]],
    },
    {
      id: 'ankara-crm-rapor',
      kicker: 'Google Ads and CRM',
      title: 'How do we stop inquiries from getting lost?',
      text: [
        'The [Google Ads](/saglik-turizmi-google-ads) form goes to the person responsible in the department, not to the switchboard. If time runs out, a second person is alerted.',
        'Management sees spend, doctor reviews and accepted quotes per department. The number discussed in the doctors’ meeting and the number in the ad report come from the same record.',
      ],
    },
  ],
};

export const CITY_PAGES = {
  'istanbul-saglik-turizmi-reklam-ajansi': { tr: IST_TR, en: IST_EN },
  'antalya-saglik-turizmi-reklam-ajansi': { tr: ANT_TR, en: ANT_EN },
  'izmir-saglik-turizmi-reklam-ajansi': { tr: IZM_TR, en: IZM_EN },
  'ankara-saglik-turizmi-reklam-ajansi': { tr: ANK_TR, en: ANK_EN },
};
