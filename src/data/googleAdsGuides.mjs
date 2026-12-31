// Google Ads yazılarının tek kaynağı (TR ve EN); healthTourismGuides.mjs listesi üzerinden yayınlanır.
// Konu ayrımı: hizmet kapsamı /saglik-turizmi-google-ads, iki platformlu genel rehber /saglik-turizmi-reklami-nasil-verilir sayfasındadır.
// Burada üç ayrı soru cevaplanır: kampanya nasıl kurulur, hangi kelimeler seçilir ve dışlanır, bütçe nasıl hesaplanır.
// Dayanak (25.12.2026'da okundu): Google Ads yardım sayfaları ve 33075 sayılı Resmî Gazete madde 8.
// Bütçe rehberindeki bütün sayılar varsayımdır ve öyle etiketlenir. Tıklama maliyeti, sektör ortalaması ve arama hacmi yazılmaz.
// Kurulum rehberindeki yeniden pazarlama cümlesi kullanıcı kararıyla durur; sormadan kaldırma.

const PROMOTION = 'https://www.resmigazete.gov.tr/eskiler/2025/11/20251112-2.htm';
const SUPPORT = 'https://ticaret.gov.tr/destekler/hizmet-sektoru-destekleri';
const H = 'https://support.google.com/google-ads/answer';
const LOCATION = `${H}/1722038`;
const LANGUAGE = `${H}/1722078`;
const MATCH = `${H}/7478529`;
const NEGATIVE = `${H}/2453972`;
const TERMS = `${H}/2472708`;
const PLANNER = `${H}/7337243`;
const PMAX = `${H}/10724817`;
const PMAX_NEGATIVE = `${H}/15726455`;
const ENHANCED = `${H}/15713840`;
const CONVERSIONS = `${H}/1722054`;
const LEARNING = `${H}/13020501`;
const DAILY = `${H}/2375423`;
const PAID_ORGANIC = `${H}/3097241`;
const NEED_SEO = 'https://developers.google.com/search/docs/fundamentals/do-i-need-seo';
const CLAIMS = 'https://support.google.com/adspolicy/answer/6020955';
const HEALTH = 'https://support.google.com/adspolicy/answer/176031';

const SETUP = '/blog/saglik-turizmi-icin-google-ads-nasil-yapilir';
const KEYWORDS = '/blog/saglik-turizmi-google-ads-anahtar-kelime-secimi';
const BUDGET = '/blog/saglik-turizmi-reklam-butcesi-nasil-belirlenir';
const COST = '/blog/saglik-turizminde-hasta-kazanma-maliyeti';
const LEADS = '/blog/saglik-turizminde-lead-kalitesi';
const LANDING = '/blog/saglik-turizmi-landing-page-nasil-olmali';
const RULES = '/blog/saglik-turizmi-reklam-mevzuati-2026';
const SERVICE = '/saglik-turizmi-google-ads';
const SEO = '/saglik-turizmi-seo';

const TR = { guide: true, hasEnglish: true, lang: 'tr', serviceCategory: 'Rehber', updated: '2026-12-25', faqTitle: 'Sık sorulan sorular', sourcesTitle: 'Kaynaklar' };
const EN = { guide: true, hasEnglish: true, lang: 'en', serviceCategory: 'Guide', updated: '2026-12-25', faqTitle: 'Frequently asked questions', sourcesTitle: 'Sources' };

const SETUP_GUIDE = {
  path: SETUP,
  tr: {
    ...TR,
    updated: '2026-12-31',
    serviceName: 'Sağlık turizmi için Google Ads kurulumu',
    title: 'Sağlık Turizmi İçin Google Ads Nasıl Yapılır?',
    description: 'Sağlık turizmi Google reklamları kurulumu: ülke, dil ve tedaviye göre kampanya yapısı, konum ayarı, Search ve Performance Max farkı, ölçüm ve ilk dört hafta.',
    h1: 'Sağlık turizmi için Google Ads nasıl yapılır?',
    lede: 'Hesabı kendi kuracak klinik ekipleri için adım adım anlatım. Ajansla çalışıyorsanız hesabınızı aynı sırayla kontrol edebilirsiniz.',
    answer: {
      title: 'Kısa cevap',
      text: 'Tek ülke, tek dil ve tek tedaviyle bir arama ağı kampanyası açın. Konumda yalnız o ülkede bulunan kişileri seçin, reklamı ve açılan sayfayı o dilde hazırlayın. Bütçe açmadan önce form, telefon ve WhatsApp ölçümünü deneyin. İlk haftalarda arama terimlerini okuyup ilgisiz olanları çıkarın.',
    },
    sections: [
      {
        id: 'yapi',
        title: 'Kampanya yapısı nasıl kurulur?',
        intro: 'Ayrımı bütçe ve rapor için yapın. Ayrı bütçe vermek istediğiniz her şey ayrı kampanya olur; aynı sayfaya giden benzer aramalar aynı reklam grubunda kalır.',
        table: {
          head: ['Düzey', 'Neye göre ayrılır?', 'Örnek'],
          rows: [
            ['Kampanya', 'Ülke, dil ve tedavi', 'Birleşik Krallık, İngilizce, diş implantı'],
            ['Reklam grubu', 'Kişinin ne istediği', 'Türkiye’de klinik arayanlar'],
            ['Reklam', 'O sorunun cevabı', 'Tedaviyi, şehri ve ilk görüşmeyi anlatan metin'],
            ['Açılan sayfa', 'Aynı tedavi, aynı dil', 'İngilizce implant sayfası; ana sayfa değil'],
          ],
        },
        outro: `Her ülkeyi ilk gün açmayın. Bir ülkede başvuruyu karşılayabildiğinizi görünce ikincisini ekleyin. Hangi aramalarla başlayacağınızı [anahtar kelime rehberinde](${KEYWORDS}) ayrıca anlattık. Kurulumu kendiniz yapmayacaksanız hangi işleri üstlendiğimiz [sağlık turizmi Google Ads yönetimi](${SERVICE}) sayfasında yazıyor.`,
      },
      {
        id: 'konum-dil',
        title: 'Konum ve dil ayarı nasıl yapılır?',
        steps: [
          ['Hedef ülkeyi seçin', 'Google’ın varsayılan ayarı, hedef yerle yalnız ilgilenen kişileri de kapsar. Bunun yerine o yerde bulunan veya düzenli olarak orada olan kişiler seçeneğini işaretleyin.'],
          ['Türkiye’yi hariç tutun', 'Yurt dışı tanıtım istisnası Türkiye’de yaşayanlara talep oluşturmak için kullanılamaz. Türkiye’yi hariç tutulan konumlara ekleyin.'],
          ['Dili kelimeler ve metinle belirleyin', 'Google, arama kampanyalarındaki dil ayarını Eylül 2026’dan itibaren kaldırdı. Reklam, aramanın diline göre eşleşiyor. Bu yüzden her dilin kelimesini, metnini ve sayfasını ayrı tutun.'],
          ['Saatleri ekibinize göre ayarlayın', 'Hedef ülkenin saat farkını hesaba katın. Telefonu yalnız cevap verebildiğiniz saatlerde öne çıkarın.'],
        ],
        outro: `Türkiye’deki tanıtım kurallarının ayrıntısı [reklam mevzuatı rehberindedir](${RULES}). Hedef ülkenin sağlık reklamı kurallarını ayrıca kontrol edin.`,
      },
      {
        id: 'search-pmax',
        title: 'Search mü, Performance Max mı?',
        intro: 'Search kampanyası Google aramalarında, seçtiğiniz kelimelerle çalışır. Performance Max ise tek kampanyayla arama, YouTube, Görüntülü Reklam Ağı, Discover, Gmail ve Haritalar’da yayınlanır.',
        table: {
          head: ['Soru', 'Search', 'Performance Max'],
          rows: [
            ['Nerede çıkar?', 'Arama sonuçlarında', 'Google’ın bütün reklam alanlarında'],
            ['Kimi hedeflediğinizi ne belirler?', 'Kelimeler ve eşleme türü', 'Hedefiniz, görselleriniz ve Google’ın otomatik seçimi'],
            ['Negatif kelime', 'Eklenebilir', 'Eklenebilir; yalnız arama ve alışveriş alanında geçerlidir'],
            ['Neye ihtiyaç duyar?', 'Doğru kelime ve iyi bir sayfa', 'Güvenilir başvuru ölçümü, görsel ve video'],
          ],
        },
        outro: 'Önerimiz Search ile başlamaktır. Hangi aramanın işe yaradığını görmeden bütçeyi bütün alanlara açarsanız sorunun kelimede mi, sayfada mı yoksa kanalda mı olduğunu ayırmak zorlaşır.',
      },
      {
        id: 'metin-sayfa',
        title: 'Reklam metninde ve sayfada neler olmalı?',
        bullets: [
          'Tedavinin adı, işlemin yapıldığı şehir ve kliniğin adı açıkça yazılsın.',
          'Reklamda söylenen her şey açılan sayfada da bulunsun.',
          'Kesin sonuç, garanti ve gerçekçi olmayan iyileşme sözü vermeyin. Google bu tür iddiaları reddeder.',
          'Reçeteli ilaç adları ülkeye göre kısıtlıdır. Metne ve sayfaya yazmadan önce Google’ın sağlık politikasını kontrol edin.',
          'Fiyat yazacaksanız neyi kapsadığını ve kesin planın muayeneden sonra belli olacağını da yazın.',
        ],
        outro: `Sayfanın bölümleri için [açılış sayfası rehberine](${LANDING}) bakabilirsiniz.`,
      },
      {
        id: 'olcum',
        title: 'Hangi dönüşümler ölçülür?',
        intro: 'Her başvuru yolu için ayrı bir dönüşüm işlemi oluşturun. Hepsini tek satırda toplarsanız hangisinin gerçek görüşmeye dönüştüğünü göremezsiniz.',
        table: {
          head: ['Olay', 'Nerede görülür?', 'Ne anlatır?'],
          rows: [
            ['Form gönderimi', 'Google Ads', 'Kişi iletişim bilgisi bıraktı'],
            ['Telefon araması', 'Google Ads', 'Kişi aradı; konuşmanın sonucu bilinmez'],
            ['WhatsApp tıklaması', 'Google Ads', 'Düğmeye bastı; mesaj attığı kesin değildir'],
            ['Uygun başvuru', 'CRM kaydı', 'Ülke, dil ve tedavi hizmetinize uyuyor'],
            ['Tedaviye gelen hasta', 'CRM kaydı', 'Reklamın iş sonucu'],
          ],
        },
        outro: `Google, sonradan gerçekleşen sonuçları hesaba geri yüklemeye izin verir; bunun için e-posta gibi iletişim bilgilerinin şifrelenmiş hâli kullanılabilir. Bir kişinin kliniğe başvurduğu bilgisi sağlık verisi sayılabilir. Hukuk danışmanınız onaylamadan hasta bilgisi yüklemeyin; tedavi adı, fotoğraf ve tıbbi notu hiç göndermeyin. Uygun başvurunun tanımı için [lead kalitesi rehberini](${LEADS}) kullanabilirsiniz.`,
      },
      {
        id: 'ilk-dort-hafta',
        title: 'İlk dört haftada ne yapılır?',
        steps: [
          ['Yayından önce', 'Formu, telefonu ve WhatsApp’ı hedef dilde kendiniz deneyin. Başvurunun kaynağıyla birlikte kayda düştüğünü görün.'],
          ['Birinci hafta', 'Reklam onaylarını ve arama terimlerini sık kontrol edin. İlgisiz aramaları negatif kelimelere ekleyin.'],
          ['İkinci hafta', 'Tıklama gelip başvuru gelmeyen grupta önce sayfayı kontrol edin. Aynı anda her şeyi değiştirmeyin.'],
          ['Üçüncü ve dördüncü hafta', 'Başvuruların kaçına ulaşıldığını ve kaçının uygun olduğunu ekibinizle sayın. Bütçe kararını bu sayıya göre verin.'],
        ],
        outro: `Ne kadar bütçeyle başlayacağınızı [reklam bütçesi rehberindeki](${BUDGET}) hesapla bulabilirsiniz.`,
      },
    ],
    faq: [
      ['Sağlık turizmi pazarlamasında Google Ads kullanımı ne zaman doğru?', 'Kişi tedaviyi zaten arıyorsa. Henüz aramayan kitle için başka kanallar daha uygundur; kanalların tamamını [sağlık turizmi reklamı nasıl verilir](/saglik-turizmi-reklami-nasil-verilir) rehberinde karşılaştırdık.'],
      ['Google Ads’te Türkiye’deki kişiler hedeflenebilir mi?', 'Yurt dışı tanıtımı için hayır. Kampanyada Türkiye’yi hariç tutun ve yalnız hedef ülkede bulunan kişileri seçin.'],
      ['Performans Maksimum (PMax) kampanyaları sağlık turizminde kullanılır mı?', 'Yeterli negatif kelime kontrolü ve hasta hedefleme hassasiyeti sunmadığı için başlangıçta önerilmez. Temel arama ağı (Search) oturduktan sonra remarketing amacıyla sınırlı kullanılabilir.'],
      ['Sağlık turizmi Google reklamları ne kadar tutar?', `Sabit bir tutar yoktur. Tıklama fiyatını ülke, tedavi ve rekabet belirler. Kaç başvuruyu karşılayabildiğinizden geriye giderek hesaplayın; örnek hesap [reklam bütçesi rehberinde](${BUDGET}).`],
      ['Google Ads hesabı kimin adına açılmalı?', `Kliniğin adına. Ajansla çalışsanız da yönetici erişimi sizde kalmalı; böylece ajans değiştiğinde arama geçmişi ve ölçüm kaybolmaz. Ajanstan isteyeceğiniz rapor [Google Ads ajansı](${SERVICE}) sayfasında.`],
      ['Google Ads için kaç kelimeyle başlamalıyım?', 'Belirli bir sayı yoktur. Bir tedaviyi ve Türkiye’yi birlikte anlatan küçük bir grupla başlayın, listeyi arama terimleri raporuna göre büyütün.'],
      ['Reklamı ana sayfaya yönlendirebilir miyim?', 'Önermeyiz. İmplant arayan kişi ana sayfada aradığını yeniden bulmak zorunda kalır. Reklamdaki tedaviyi anlatan, aynı dildeki sayfaya yönlendirin.'],
      ['Google Ads reklamı ne zaman sonuç verir?', 'İlk tıklamalar reklam onaylandıktan sonra gelebilir. Başvurunun hastaya dönüşmesi tedavinin karar süresine bağlıdır; kesin bir süre söylenemez.'],
    ],
    sources: [
      ['Google: konum hedefleme seçenekleri (İngilizce)', LOCATION],
      ['Google: dil hedefleme (İngilizce)', LANGUAGE],
      ['Google: Performance Max kampanyaları (İngilizce)', PMAX],
      ['Google: Performance Max’te negatif kelimeler (İngilizce)', PMAX_NEGATIVE],
      ['Google: dönüşüm izleme yolları (İngilizce)', CONVERSIONS],
      ['Google: başvurular için gelişmiş dönüşümler (İngilizce)', ENHANCED],
      ['Google: yanıltıcı iddialar politikası (İngilizce)', CLAIMS],
      ['Google: sağlık ve ilaç politikası (İngilizce)', HEALTH],
      ['Resmî Gazete 33075, madde 8: yurt dışına yönelik tanıtım', PROMOTION],
    ],
    related: { title: 'Kurulumu bize bırakmak isterseniz', text: `Hesap kurulumu ve yönetiminde neler yaptığımızı [sağlık turizmi Google Ads](${SERVICE}) sayfasında anlattık. Almanya’ya özel ayrıntılar [Almanya Google Ads rehberindedir](/blog/almanya-saglik-turizmi-google-ads-rehberi).` },
    cta: { title: 'Google Ads hesabınıza birlikte bakalım', text: 'Hedef ülkenizi ve tedavinizi yazın; hesabınız varsa önce konum, ölçüm ve arama terimlerini kontrol edelim.', button: 'Ön Görüşme Al' },
  },
  en: {
    ...EN,
    serviceName: 'Google Ads setup for medical tourism',
    title: 'How to Set Up Google Ads for Medical Tourism',
    description: 'Google Ads setup for clinics: campaigns by country, language and treatment, location settings, Search or Performance Max, tracking and the first four weeks.',
    h1: 'How do you set up Google Ads for medical tourism?',
    lede: 'A step-by-step guide for clinic teams building their own account. If you work with an agency, you can check your account in the same order.',
    answer: {
      title: 'Short answer',
      text: 'Open one Search campaign for one country, one language and one treatment. In the location settings, choose only people present in that country, and prepare the ad and landing page in that language. Test form, phone and WhatsApp tracking before you spend. In the first weeks, read the search terms and exclude the irrelevant ones.',
    },
    sections: [
      {
        id: 'yapi',
        title: 'How should campaigns be structured?',
        intro: 'Split campaigns for budgeting and reporting. Anything that needs its own budget becomes its own campaign. Similar searches that lead to the same page stay in one ad group.',
        table: {
          head: ['Level', 'What separates it?', 'Example'],
          rows: [
            ['Campaign', 'Country, language and treatment', 'United Kingdom, English, dental implants'],
            ['Ad group', 'What the person wants', 'People looking for a clinic in Türkiye'],
            ['Ad', 'The answer to that question', 'Text covering the treatment, city and first consultation'],
            ['Landing page', 'Same treatment, same language', 'The English implant page, not the homepage'],
          ],
        },
        outro: `Do not open every country on the first day. Add a second one once you know you can handle the inquiries from the first. Our [keyword guide](${KEYWORDS}) explains which searches to start with. If you would rather not set it up yourself, our [health tourism Google Ads management](${SERVICE}) page lists what we take on.`,
      },
      {
        id: 'konum-dil',
        title: 'How do you set location and language?',
        steps: [
          ['Choose the target country', 'Google’s default setting also includes people who are only interested in the place. Select the option for people who are in, or regularly in, your targeted location instead.'],
          ['Exclude Türkiye', 'The exception for promotion abroad cannot be used to create demand among people living in Türkiye. Add Türkiye to your excluded locations.'],
          ['Set the language through keywords and text', 'Google removed the language setting from Search campaigns from September 2026. Ads now match the language of the search, so keep the keywords, ads and pages for each language separate.'],
          ['Match hours to your team', 'Allow for the time difference. Promote the phone number only when someone can answer it.'],
        ],
        outro: `Turkish promotion rules are covered in our [advertising regulation guide](${RULES}). Check the health advertising rules of the target country separately.`,
      },
      {
        id: 'search-pmax',
        title: 'Search or Performance Max?',
        intro: 'A Search campaign runs on Google searches using the keywords you choose. Performance Max is a single campaign that runs across Search, YouTube, Display, Discover, Gmail and Maps.',
        table: {
          head: ['Question', 'Search', 'Performance Max'],
          rows: [
            ['Where does it appear?', 'In search results', 'Across all Google ad placements'],
            ['What decides who sees it?', 'Keywords and match types', 'Your goal, your assets and Google’s automation'],
            ['Negative keywords', 'Available', 'Available, but only for Search and Shopping placements'],
            ['What does it need?', 'The right keywords and a good page', 'Reliable inquiry tracking, images and video'],
          ],
        },
        outro: 'We suggest starting with Search. If you spread the budget across every placement before knowing which searches work, it is hard to tell whether the problem lies in the keyword, the page or the channel.',
      },
      {
        id: 'metin-sayfa',
        title: 'What belongs in the ad and on the page?',
        bullets: [
          'State the treatment, the city where it takes place and the name of the clinic.',
          'Everything promised in the ad should also be on the landing page.',
          'Do not promise certain results, guarantees or unrealistic recovery. Google rejects claims of this kind.',
          'Prescription drug names are restricted by country. Check Google’s healthcare policy before using them in ads or on the page.',
          'If you show a price, say what it covers and that the final plan depends on the examination.',
        ],
        outro: `See our [landing page guide](${LANDING}) for the sections the page needs.`,
      },
      {
        id: 'olcum',
        title: 'Which conversions should you track?',
        intro: 'Create a separate conversion action for each contact route. If they are all counted together, you cannot see which one leads to a real conversation.',
        table: {
          head: ['Event', 'Where you see it', 'What it tells you'],
          rows: [
            ['Form sent', 'Google Ads', 'The person left contact details'],
            ['Phone call', 'Google Ads', 'The person called; the outcome is unknown'],
            ['WhatsApp click', 'Google Ads', 'They tapped the button; they may not have sent a message'],
            ['Suitable inquiry', 'CRM record', 'Country, language and treatment fit your service'],
            ['Patient treated', 'CRM record', 'The business result of the ads'],
          ],
        },
        outro: `Google allows later results to be uploaded to the account, using identifiers such as a hashed email address. The fact that someone contacted a clinic can count as health data. Do not upload patient details without approval from your legal adviser, and never send treatment names, photos or medical notes. Our [lead quality guide](${LEADS}) helps you define a suitable inquiry.`,
      },
      {
        id: 'ilk-dort-hafta',
        title: 'What happens in the first four weeks?',
        steps: [
          ['Before launch', 'Test the form, phone and WhatsApp yourself in the target language. Check that the inquiry is recorded together with its source.'],
          ['Week one', 'Check ad approvals and search terms often. Add irrelevant searches as negative keywords.'],
          ['Week two', 'If a group gets clicks but no inquiries, check the page first. Do not change everything at once.'],
          ['Weeks three and four', 'Count with your team how many people were reached and how many were suitable. Base the budget decision on that number.'],
        ],
        outro: `Our [budget guide](${BUDGET}) shows how to calculate a starting amount.`,
      },
    ],
    faq: [
      ['When does Google Ads suit health tourism marketing?', 'When people are already searching for the treatment. Other channels suit audiences who are not searching yet.'],
      ['Can ads target people in Turkey?', 'Not for promotion aimed abroad. Exclude Turkey and choose only people located in the target country.'],
      ['Can Performance Max be used in medical tourism?', 'We do not recommend it at the start, because it does not offer enough control over negative keywords and patient targeting. Once the core Search campaigns are established, it can be used in a limited way for remarketing.'],
      ['How many keywords should I start with?', 'There is no set number. Start with a small group that names both the treatment and Türkiye, then grow the list from the search terms report.'],
      ['Can I send ads to my homepage?', 'We advise against it. Someone looking for implants would have to search again on your homepage. Send them to a page about that treatment in the same language.'],
      ['When do Google Ads produce results?', 'The first clicks can arrive once the ad is approved. How long an inquiry takes to become a patient depends on the treatment, so no fixed period can be promised.'],
    ],
    sources: [
      ['Google: location targeting options', LOCATION],
      ['Google: language targeting', LANGUAGE],
      ['Google: Performance Max campaigns', PMAX],
      ['Google: negative keywords in Performance Max', PMAX_NEGATIVE],
      ['Google: ways to track conversions', CONVERSIONS],
      ['Google: enhanced conversions for leads', ENHANCED],
      ['Google: misleading claims policy', CLAIMS],
      ['Google: healthcare and medicines policy', HEALTH],
      ['Official Gazette 33075, article 8: promotion aimed abroad (in Turkish)', PROMOTION],
    ],
    related: { title: 'If you would rather leave the setup to us', text: `Our [Google Ads service page](${SERVICE}) explains what we do. For Germany, see the [Google Ads guide for Germany](/blog/almanya-saglik-turizmi-google-ads-rehberi).` },
    cta: { title: 'Let us look at your Google Ads account', text: 'Tell us your target country and treatment. If you already have an account, we start with location, tracking and search terms.', button: 'Request a Consultation' },
  },
};

const KEYWORD_GUIDE = {
  path: KEYWORDS,
  tr: {
    ...TR,
    updated: '2026-12-30',
    serviceName: 'Google Ads anahtar kelime seçimi',
    title: 'Sağlık Turizmi Google Ads Anahtar Kelime Seçimi',
    description: 'Sağlık turizmi Google Ads kelimeleri nasıl seçilir? Hedef dilde kelime bulma, eşleme türleri, negatif kelime listesi ve arama terimleri raporunu okuma.',
    h1: 'Sağlık turizmi Google Ads anahtar kelime seçimi ve negatif kelimeler',
    lede: 'Doğru kelime, kişinin ne istediğini gösterir. Bu rehber hangi aramalara reklam vereceğinizi ve hangilerini dışarıda bırakacağınızı seçmenize yardım eder.',
    answer: {
      title: 'Kısa cevap',
      text: 'Tedaviyi ve Türkiye’yi birlikte anlatan aramalarla başlayın. Kelimeleri Türkçeden çevirmeyin; hedef dilde insanların nasıl aradığına bakın. Tam ve sıralı eşlemeyle dar bir grup kurun. İş, eğitim ve ücretsiz tedavi arayanları negatif listeye alın, sonra listeyi arama terimleri raporuyla düzeltin.',
    },
    sections: [
      {
        id: 'kelime-bulma',
        title: 'Anahtar kelimeler nasıl bulunur?',
        steps: [
          ['Hastanın cümlesini yazın', 'Koordinatörünüze gelen mesajlardaki soruları, kişisel bilgi olmadan listeleyin. Hastalar tedaviyi çoğu zaman hekimlerden farklı adlandırır.'],
          ['Hedef dilde doğrulayın', 'Listeyi o dili günlük kullanan birine gösterin. Sözlükte doğru olan kelime, insanların arama kutusuna yazdığı kelime olmayabilir.'],
          ['Anahtar Kelime Planlayıcı’da kontrol edin', 'Hedef ülkeyi seçip tahmini arama sayısına ve maliyete bakın. Bunlar tahmindir; kampanyanın sonucu teklif, sayfa ve konuma göre değişir.'],
          ['Google’da arayın', 'Sonuçlarda klinikler mi, bilgi yazıları mı çıkıyor? Yalnız bilgi yazıları çıkıyorsa kişi büyük olasılıkla henüz klinik seçmiyordur.'],
          ['Her kelimeyi bir sayfaya bağlayın', 'O aramaya cevap veren bir sayfanız yoksa kelimeyi açmayın; önce sayfayı hazırlayın.'],
        ],
      },
      {
        id: 'niyet',
        title: 'Hangi arama ne anlatır?',
        intro: 'Aşağıdaki aramalar örnektir. Arama sayısı ya da başarı garantisi anlamına gelmez; kendi ülkeniz ve diliniz için yeniden kontrol edin.',
        table: {
          head: ['Arama türü', 'Örnek', 'Ne yapmalı?'],
          rows: [
            ['Tedavi ve yer', 'hair transplant in istanbul', 'İlk açılacak grup'],
            ['Tedavi, yer ve fiyat', 'dental implants turkey cost', 'Fiyatın neyi kapsadığını anlatan sayfayla açın'],
            ['Yurt dışında tedavi', 'rhinoplasty abroad', 'Türkiye’yi neden düşüneceğini anlatan sayfa gerekir'],
            ['Yalnız tedavi', 'laser eye surgery', 'Kişi kendi ülkesinde arıyor olabilir; küçük bütçeyle deneyin'],
            ['Bilgi sorusu', 'hair transplant recovery time', 'Reklam yerine rehber yazısı daha uygundur'],
            ['Kendi klinik adınız', 'klinik adı', 'Ayrı kampanyada tutun; yeni talep gibi raporlamayın'],
          ],
        },
        outro: 'Başka bir kliniğin adını kelime olarak kullanmadan önce marka hakkı ve haksız rekabet açısından hukuk danışmanınıza sorun.',
      },
      {
        id: 'esleme',
        title: 'Hangi eşleme türü ne zaman kullanılır?',
        table: {
          head: ['Tür', 'Yazımı', 'Google’a göre ne yapar?', 'Önerimiz'],
          rows: [
            ['Tam', '[dental implants turkey]', 'Aynı anlamdaki veya aynı niyetteki aramalarda çıkabilir', 'En önemli aramalar için'],
            ['Sıralı', '"dental implants turkey"', 'Kelimenin anlamını içeren aramalarda çıkabilir', 'Yeni arama bulmak için'],
            ['Geniş', 'dental implants turkey', 'İlgili aramalarda çıkabilir; doğrudan aynı anlamı taşıması gerekmez', 'Ölçüm güvenilir olduktan sonra'],
          ],
        },
        outro: 'Kelimeyi işaretsiz eklerseniz Google onu geniş eşleme sayar. Google, geniş eşlemenin akıllı teklifle birlikte kullanılmasını ister. Ölçümünüz yanlış başvuruları sayıyorsa otomatik teklif de o başvuruları çoğaltmaya çalışır.',
      },
      {
        id: 'negatif',
        title: 'Hangi aramalar negatif kelime olmalı?',
        intro: 'Hazır bir listeyi olduğu gibi yapıştırmayın. Her satırı hizmetinize göre kontrol edin.',
        table: {
          head: ['Grup', 'Örnek kelimeler', 'Eklemeden önce düşünün'],
          rows: [
            ['İş arayanlar', 'job, jobs, salary, vacancy', 'Genellikle güvenle eklenir'],
            ['Eğitim', 'course, university, training', 'Hekim eğitimi veriyorsanız ayrı tutun'],
            ['Ücretsiz veya kamu tedavisi', 'free, nhs', '“Free consultation” arayan kişi hastanız olabilir'],
            ['Vermediğiniz tedaviler', 'sunmadığınız işlemlerin adları', 'Sayfanızda geçen işlemleri dışlamayın'],
            ['Başka ülkeler', 'mexico, hungary', '“Turkey or Hungary” gibi karşılaştırmaları kaybedebilirsiniz'],
            ['Fiyat arayanlar', 'cost, price', 'Eklemeyin; karar vermek üzere olabilirler'],
          ],
        },
      },
      {
        id: 'negatif-nasil-calisir',
        title: 'Negatif kelimede sık yapılan hata nedir?',
        intro: 'Negatif kelime, normal kelime gibi benzer anlamları kendiliğinden kapsamaz. Eksik liste bu yüzden bütçe harcatır.',
        bullets: [
          'Tekil, çoğul ve eş anlamlı biçimleri ayrı ekleyin: job ve jobs gibi. Büyük harf ve yazım yanlışı için ayrı satır gerekmez.',
          'Geniş negatif, bütün kelimeler aramada geçiyorsa reklamı durdurur. Kelimelerin sırası önemli değildir.',
          'Sıralı negatif, kelimeler aynı sırayla geçiyorsa durdurur.',
          'Tam negatif, yalnız aramanın kendisi birebir aynıysa durdurur.',
          'Bütün kampanyalarda geçerli olacakları hesap düzeyine, tedaviye özel olanları kampanyaya ekleyin.',
        ],
      },
      {
        id: 'arama-terimleri',
        title: 'Arama terimleri raporu nasıl okunur?',
        intro: 'Anahtar kelime sizin seçtiğinizdir; arama terimi kişinin gerçekten yazdığıdır. Google Ads’te Kampanyalar altında “İstatistikler ve raporlar” içindeki “Arama terimleri” bölümünü açın.',
        table: {
          head: ['Gördüğünüz', 'Yapılacak'],
          rows: [
            ['Hizmetinizle ilgisiz arama', 'Negatif kelimelere ekleyin'],
            ['İlgili ama listede olmayan arama', 'Doğru reklam grubuna kelime olarak ekleyin'],
            ['Çok tıklama, hiç başvuru', 'Önce açılan sayfayı ve reklam metnini kontrol edin'],
            ['Başvuru var, uygun kişi yok', 'CRM kaydındaki reddetme nedenine bakın'],
          ],
        },
        outro: `Rapor bütün aramaları göstermez. Google, az kişinin yaptığı aramaları gizlilik nedeniyle listeye koymaz. Kararı yalnız form sayısına göre vermeyin; [uygun başvuru ölçütünüzle](${LEADS}) karşılaştırın.`,
      },
      {
        id: 'seo-ile',
        title: 'SEO ve Google Ads birlikte nasıl çalışır?',
        intro: 'Google Ads ve SEO farkı kısaca şudur: reklam bütçe sürdükçe görünür, organik sayfa her tıklama için ödeme istemez ama yer edinmesi zaman alır. Reklam vermek organik sıranızı yükseltmez; Google bunu açıkça yazar. İki kanalın birbirine faydası, paylaştıkları bilgidir.',
        table: {
          head: ['Gördüğünüz', 'SEO’da yapılacak', 'Google Ads’te yapılacak'],
          rows: [
            ['Reklamda uygun başvuru getiren arama', 'Bu soruya cevap veren kalıcı bir sayfa hazırlayın', 'Kelimeyi ayrı reklam grubunda izleyin'],
            ['Organikte görünen ama tıklanmayan sayfa', 'Başlığı ve açıklamayı aramaya göre düzeltin', 'Aynı aramada farklı reklam başlıkları deneyin'],
            ['İki kanalda da görünen arama', 'Sayfayı güncel tutun', 'Reklamı kısa süre kısıp toplam başvuruyu karşılaştırın'],
            ['Yalnız bilgi arayan kişi', 'Rehber yazısıyla cevaplayın', 'Başvuru getirmiyorsa kelimeyi durdurun'],
          ],
        },
        outro: `Search Console hesabınızı Google Ads’e bağlarsanız ücretli ve organik sonuçları aynı raporda görürsünüz. Organik tarafı nasıl yürüttüğümüz [sağlık turizmi SEO](${SEO}) sayfasındadır.`,
      },
    ],
    faq: [
      ['Sağlık turizmi için en iyi Google Ads kelimesi hangisi?', 'Herkes için geçerli tek bir kelime yoktur. Tedaviyi ve Türkiye’yi birlikte anlatan, sayfanızın cevap verdiği arama iyi bir başlangıçtır.'],
      ['Türkçe kelimelerle yurt dışına reklam verebilir miyim?', 'Yönetmelik yurt dışına yönelik sponsorlu tanıtımın Türkçe dışındaki dillerde yapılmasını ister. Kelimeyi, reklamı ve sayfayı hedef ülkenin dilinde hazırlayın.'],
      ['Negatif kelime listesi ne sıklıkla güncellenir?', 'Yeni kampanyada ilk hafta sık, sonra düzenli aralıklarla bakın. Yeni bir kelime, ülke veya eşleme türü eklediğinizde yeniden sıklaştırın.'],
      ['“Cheap” kelimesini negatif yapmalı mıyım?', 'Hizmetinize bağlıdır. Önce bu aramadan gelen başvuruların uygun olup olmadığına bakın, sonra karar verin.'],
    ],
    sources: [
      ['Google: anahtar kelime eşleme türleri (İngilizce)', MATCH],
      ['Google: negatif anahtar kelimeler (İngilizce)', NEGATIVE],
      ['Google: arama terimleri raporu (İngilizce)', TERMS],
      ['Google: Anahtar Kelime Planlayıcı (İngilizce)', PLANNER],
      ['Google: ücretli ve organik arama raporu (İngilizce)', PAID_ORGANIC],
      ['Google: SEO’ya ihtiyacınız var mı? (İngilizce)', NEED_SEO],
      ['Resmî Gazete 33075, madde 8: yurt dışına yönelik tanıtım', PROMOTION],
    ],
    related: { title: 'Kelimelerden sonra', text: `Kampanyanın geri kalanı için [Google Ads kurulum rehberine](${SETUP}), tutar için [reklam bütçesi hesabına](${BUDGET}) bakın. Bizim çalışma biçimimiz [sağlık turizmi Google Ads](${SERVICE}) sayfasındadır.` },
    cta: { title: 'Kelime listenizi birlikte çıkaralım', text: 'Tedavinizi ve hedef ülkenizi yazın; hangi aramalarla başlanacağını ve hangilerinin dışarıda kalacağını birlikte belirleyelim.', button: 'Ön Görüşme Al' },
  },
  en: {
    ...EN,
    updated: '2026-12-30',
    serviceName: 'Google Ads keyword selection',
    title: 'Google Ads Keywords for Medical Tourism',
    description: 'How to choose Google Ads keywords for medical tourism: finding terms in the target language, match types, negative keywords and the search terms report.',
    h1: 'Choosing Google Ads keywords and negative keywords for medical tourism',
    lede: 'A good keyword shows what the person wants. This guide helps you decide which searches to advertise on and which to leave out.',
    answer: {
      title: 'Short answer',
      text: 'Start with searches that name both the treatment and Türkiye. Do not translate keywords; look at how people search in the target language. Build a narrow group with exact and phrase match. Exclude people looking for jobs, courses and free treatment, then correct the list using the search terms report.',
    },
    sections: [
      {
        id: 'kelime-bulma',
        title: 'How do you find keywords?',
        steps: [
          ['Write down the patient’s words', 'List the questions your coordinators receive, without personal details. Patients often use different names for a treatment than doctors do.'],
          ['Check them in the target language', 'Show the list to someone who uses the language every day. The dictionary term may not be what people type into the search box.'],
          ['Check Keyword Planner', 'Select the target country and look at estimated searches and cost. These are estimates; results depend on your bid, page and location.'],
          ['Search on Google', 'Do clinics or information pages appear? If you only see information pages, the person is probably not choosing a clinic yet.'],
          ['Connect each keyword to a page', 'If no page answers the search, do not open the keyword. Prepare the page first.'],
        ],
      },
      {
        id: 'niyet',
        title: 'What does each search tell you?',
        intro: 'These searches are examples. They do not indicate search volume or guarantee success, so check them again for your own country and language.',
        table: {
          head: ['Type of search', 'Example', 'What to do'],
          rows: [
            ['Treatment and place', 'hair transplant in istanbul', 'The first group to open'],
            ['Treatment, place and price', 'dental implants turkey cost', 'Use a page explaining what the price covers'],
            ['Treatment abroad', 'rhinoplasty abroad', 'Needs a page explaining why to consider Türkiye'],
            ['Treatment only', 'laser eye surgery', 'They may be looking at home; test with a small budget'],
            ['Information question', 'hair transplant recovery time', 'A guide suits this better than an ad'],
            ['Your own clinic name', 'clinic name', 'Keep it in its own campaign and do not report it as new demand'],
          ],
        },
        outro: 'Before using another clinic’s name as a keyword, ask your legal adviser about trademark and unfair competition rules.',
      },
      {
        id: 'esleme',
        title: 'When should you use each match type?',
        table: {
          head: ['Type', 'How it is written', 'What Google says it does', 'Our suggestion'],
          rows: [
            ['Exact', '[dental implants turkey]', 'May show on searches with the same meaning or intent', 'For your most important searches'],
            ['Phrase', '"dental implants turkey"', 'May show on searches that include the meaning of the keyword', 'To discover new searches'],
            ['Broad', 'dental implants turkey', 'May show on related searches, even without the direct meaning', 'Once tracking is reliable'],
          ],
        },
        outro: 'A keyword added without symbols is treated as broad match. Google asks advertisers to use Smart Bidding with broad match. If your tracking counts the wrong inquiries, automated bidding will try to bring more of them.',
      },
      {
        id: 'negatif',
        title: 'Which searches should become negative keywords?',
        intro: 'Do not paste in a ready-made list. Check every line against the services you offer.',
        table: {
          head: ['Group', 'Example words', 'Think before adding'],
          rows: [
            ['Job seekers', 'job, jobs, salary, vacancy', 'Usually safe to add'],
            ['Education', 'course, university, training', 'Keep separate if you train doctors'],
            ['Free or public treatment', 'free, nhs', 'Someone searching “free consultation” may be your patient'],
            ['Treatments you do not offer', 'names of those procedures', 'Do not exclude procedures covered on your page'],
            ['Other countries', 'mexico, hungary', 'You may lose comparisons such as “Turkey or Hungary”'],
            ['Price searches', 'cost, price', 'Do not add; they may be close to a decision'],
          ],
        },
      },
      {
        id: 'negatif-nasil-calisir',
        title: 'What is the common mistake with negative keywords?',
        intro: 'Unlike normal keywords, negative keywords do not cover similar meanings on their own. This is how an incomplete list wastes budget.',
        bullets: [
          'Add singular, plural and synonym forms separately, such as job and jobs. You do not need extra lines for capital letters or misspellings.',
          'A broad negative blocks the ad when all its words appear in the search, in any order.',
          'A phrase negative blocks the ad when the words appear in the same order.',
          'An exact negative blocks the ad only when the search is identical.',
          'Add words that apply everywhere at account level, and treatment-specific ones to the campaign.',
        ],
      },
      {
        id: 'arama-terimleri',
        title: 'How do you read the search terms report?',
        intro: 'A keyword is what you choose; a search term is what the person actually typed. In Google Ads, open “Search terms” within “Insights and reports” under Campaigns.',
        table: {
          head: ['What you see', 'What to do'],
          rows: [
            ['A search unrelated to your service', 'Add it as a negative keyword'],
            ['A relevant search missing from your list', 'Add it as a keyword in the right ad group'],
            ['Many clicks, no inquiries', 'Check the landing page and ad text first'],
            ['Inquiries, but no suitable people', 'Look at the rejection reason in the CRM record'],
          ],
        },
        outro: `The report does not show every search. Google leaves out searches made by few people for privacy reasons. Do not decide on form numbers alone; compare them with [your definition of a suitable inquiry](${LEADS}).`,
      },
      {
        id: 'seo-ile',
        title: 'How do SEO and Google Ads work together?',
        intro: 'The difference in short: an ad shows while the budget lasts, while an organic page costs nothing per click but takes time to earn its place. Advertising does not raise your organic ranking; Google says so plainly. What the two channels give each other is information.',
        table: {
          head: ['What you see', 'What to do in SEO', 'What to do in Google Ads'],
          rows: [
            ['A search that brings suitable enquiries from ads', 'Prepare a lasting page that answers the question', 'Track the keyword in its own ad group'],
            ['A page that shows organically but gets no clicks', 'Rewrite the title and description to match the search', 'Test different ad headlines on the same search'],
            ['A search where both channels show', 'Keep the page up to date', 'Reduce the ad briefly and compare total enquiries'],
            ['People who only want information', 'Answer them with a guide', 'Pause the keyword if it brings no enquiries'],
          ],
        },
        outro: `If you link Search Console to Google Ads, you can see paid and organic results in one report. How we handle the organic side is on our [health tourism SEO](${SEO}) page.`,
      },
    ],
    faq: [
      ['What is the best Google Ads keyword for medical tourism?', 'No single keyword works for everyone. A search that names both the treatment and Türkiye, and that your page answers, is a good place to start.'],
      ['Can I advertise abroad with Turkish keywords?', 'The regulation requires sponsored promotion abroad to be in languages other than Turkish. Prepare the keywords, ads and page in the language of the target country.'],
      ['How often should negative keywords be updated?', 'Check often during the first week of a new campaign, then at regular intervals. Check more often again when you add a keyword, country or match type.'],
      ['Should “cheap” be a negative keyword?', 'It depends on your service. See whether inquiries from that search are suitable before you decide.'],
    ],
    sources: [
      ['Google: keyword match types', MATCH],
      ['Google: negative keywords', NEGATIVE],
      ['Google: search terms report', TERMS],
      ['Google: Keyword Planner', PLANNER],
      ['Google: measuring paid and organic search results', PAID_ORGANIC],
      ['Google: do you need an SEO?', NEED_SEO],
      ['Official Gazette 33075, article 8: promotion aimed abroad (in Turkish)', PROMOTION],
    ],
    related: { title: 'After the keywords', text: `See the [Google Ads setup guide](${SETUP}) for the rest of the campaign and the [budget calculation](${BUDGET}) for the amount. Our [Google Ads service page](${SERVICE}) explains how we work.` },
    cta: { title: 'Let us build your keyword list together', text: 'Tell us your treatment and target country. We will work out which searches to start with and which to leave out.', button: 'Request a Consultation' },
  },
};

const BUDGET_GUIDE = {
  path: BUDGET,
  tr: {
    ...TR,
    updated: '2026-12-30',
    serviceName: 'Sağlık turizmi reklam bütçesi hesaplama',
    title: 'Sağlık Turizmi Reklam Bütçesi Nasıl Belirlenir?',
    description: 'Sağlık turizmi reklam bütçesi hesaplama: hasta hedefinden başvuru sayısına, günlük Google Ads tutarına ve üst sınıra adım adım, örnek sayılarla.',
    h1: 'Sağlık turizmi reklam bütçesi nasıl belirlenir?',
    lede: 'Herkese uyan bir aylık tutar yoktur. Bu rehber, bütçeyi kendi kapasitenizden ve kendi başvuru kayıtlarınızdan hesaplamanız için yazıldı.',
    answer: {
      title: 'Kısa cevap',
      text: 'Önce ayda kaç yeni yabancı hastayı karşılayabileceğinizi yazın. Kendi kayıtlarınızdan, bir hasta için kaç başvuru gerektiğini bulun. Gereken başvuru sayısını başvuru başına reklam maliyetinizle çarpın. Çıkan tutar bir hasta için ödeyebileceğiniz üst sınırı aşıyorsa bütçeyi değil, önce hedefi veya süreci değiştirin.',
    },
    sections: [
      {
        id: 'gereken-bilgiler',
        title: 'Hesap için hangi bilgiler gerekir?',
        table: {
          head: ['Bilgi', 'Nereden alınır?', 'Yoksa ne yapılır?'],
          rows: [
            ['Aylık boş kapasite', 'Hekim ve oda planı', 'Hekimle birlikte yazın; tahminle başlamayın'],
            ['Başvurudan hastaya geçiş', 'Son ayların başvuru kaydı', 'Küçük bir deneme dönemi açıp kendiniz ölçün'],
            ['Başvuru başına maliyet', 'Reklam hesabınız', 'Planlayıcıdaki tıklama tahminiyle başlayın'],
            ['Bir hastadan kalan katkı', 'Muhasebe', 'Tedavi, konaklama ve aracı giderlerini düşerek hesaplayın'],
            ['Cevap verebileceğiniz başvuru', 'Koordinasyon ekibi', 'Ekibin günlük sınırını sorun'],
          ],
        },
        outro: 'İnternette gördüğünüz “sektör ortalaması” rakamlarını bu tabloya yazmayın. Ülke, tedavi ve başvuru tanımı farklıysa sonuç sizi yanıltır.',
      },
      {
        id: 'hesap',
        title: 'Reklam bütçesi adım adım nasıl hesaplanır?',
        intro: 'Aşağıdaki sayıların hepsi varsayımdır. Yalnız hesabın nasıl yapıldığını gösterir; piyasa fiyatı, öneri veya müşteri sonucu değildir.',
        table: {
          head: ['Adım', 'Hesap', 'Varsayımsal sonuç'],
          rows: [
            ['Aylık yeni hasta hedefi', 'Kapasiteden seçilir', '3 hasta'],
            ['Başvurudan hastaya geçiş', 'Kendi kaydınızdan', '100 başvuruda 3 hasta'],
            ['Gereken başvuru', '3 ÷ 0,03', '100 başvuru'],
            ['Başvuru başına reklam maliyeti', 'Reklam hesabından', '600 TL'],
            ['Aylık reklam bütçesi', '100 × 600 TL', '60.000 TL'],
            ['Hasta başına reklam maliyeti', '60.000 TL ÷ 3', '20.000 TL'],
          ],
        },
        outro: `Bu tutar yalnız reklam platformuna ödenen paradır. Yönetim ücreti, içerik, çeviri, yazılım ve koordinasyon giderini de ekleyince tam maliyet ortaya çıkar. O hesabı [hasta kazanma maliyeti rehberinde](${COST}) anlattık.`,
      },
      {
        id: 'ust-sinir',
        title: 'Bir hasta için en fazla ne kadar harcanır?',
        intro: 'Ciroya bakarak karar vermeyin. Tedaviyi sunmanın maliyeti düştükten sonra kalan tutara bakın.',
        steps: [
          ['Katkıyı bulun', 'Hastadan alınan ücretten tedavi, malzeme, konaklama, transfer ve aracı giderini düşün.'],
          ['Kurumda kalması gereken payı ayırın', 'Genel giderler ve kâr için ne kadar kalması gerektiğine yönetim karar verir.'],
          ['Kalanı üst sınır yapın', 'Reklam ve diğer hasta kazanma giderlerinin toplamı bu sınırın altında kalmalıdır.'],
          ['Hesapla karşılaştırın', 'Hasta başına maliyet sınırı aşıyorsa bütçe artırmak zararı büyütür. Önce kelimeyi, sayfayı ve cevap düzenini düzeltin.'],
        ],
      },
      {
        id: 'gunluk-butce',
        title: 'Aylık tutar Google Ads’te günlük bütçeye nasıl çevrilir?',
        intro: 'Aylık tutarı 30,4’e bölün. Yukarıdaki örnekte 60.000 TL ÷ 30,4, günde yaklaşık 1.974 TL eder.',
        bullets: [
          'Google bir günde bu ortalamanın iki katına kadar harcayabilir.',
          'Ay sonunda ödeyeceğiniz tutar ortalama günlük bütçenin 30,4 katını geçmez.',
          'Yoğun bir günü görünce telaşla bütçeyi değiştirmeyin; ayın toplamına bakın.',
          'Ay ortasında bütçeyi değiştirirseniz o ayın üst sınırı da değişir. Değişiklik tarihini not edin.',
        ],
      },
      {
        id: 'ilk-deneme',
        title: 'Hiç verim yoksa deneme bütçesi nasıl seçilir?',
        steps: [
          ['Kapsamı daraltın', 'Küçük bir tutarı üç ülkeye bölmek yerine tek ülke ve tek tedavide kullanın.'],
          ['Tıklama tahminine bakın', 'Anahtar Kelime Planlayıcı’da hedef ülkeyi seçip ortalama tıklama maliyetini not edin. Bu bir tahmindir, garanti değildir.'],
          ['Kaç tıklama alacağınızı hesaplayın', 'Deneme bütçesini tıklama maliyetine bölün. Çıkan sayı size karar verecek kadar başvuru getiremeyecekse kapsamı daha da daraltın.'],
          ['Kaybetmeyi göze aldığınız tutarı yazın', 'Deneme, bilgi satın almaktır ve hasta getirmeyebilir. Durma kuralını yayından önce belirleyin.'],
        ],
      },
      {
        id: 'dagitim',
        title: 'Reklam bütçesi ülkelere ve branşlara nasıl dağıtılır?',
        intro: 'Eşit bölmek adil görünür ama sonucu zayıflatır. Bütçeyi ülke, dil ve tedavi birlikte bir satır olacak biçimde yazın. Her satırı uygun başvuru başına maliyetle karşılaştırın. Tablodaki sayılar varsayımdır.',
        table: {
          head: ['Satır', 'Harcama', 'Başvuru', 'Uygun başvuru', 'Başvuru başına', 'Uygun başvuru başına'],
          rows: [
            ['A ülkesi, saç ekimi', '30.000 TL', '50', '20', '600 TL', '1.500 TL'],
            ['B ülkesi, saç ekimi', '30.000 TL', '75', '15', '400 TL', '2.000 TL'],
          ],
        },
        bullets: [
          'B ülkesinde form daha ucuz, ama uygun başvuru daha pahalı. Yalnız başvuru maliyetine bakan kişi yanlış ülkeyi büyütür.',
          'Dilini konuşan çalışanınız olmayan ülkeye pay ayırmayın.',
          'Branşları kendi içinde karşılaştırın. Hastadan kalan katkı ve karar süresi farklı olduğu için diş ile tüp bebeğin üst sınırı aynı olamaz.',
          'Karar verecek kadar başvuru birikmeden pay değiştirmeyin.',
          'Yeni ülke için ayrı ve küçük bir deneme payı yazın; çalışan satırın parasını kesmeyin.',
        ],
        outro: 'Uygun başvurunun tanımı satırlar arasında aynı olmalıdır. Tanımı [lead kalitesi](/blog/saglik-turizminde-lead-kalitesi) rehberinden alabilirsiniz.',
      },
      {
        id: 'artirma',
        title: 'Bütçe ne zaman artırılır, ne zaman azaltılır?',
        table: {
          head: ['Durum', 'Karar'],
          rows: [
            ['Uygun başvuru geliyor, ekip yetişiyor, maliyet sınırın altında', 'Artırın ve sonucu izleyin'],
            ['Uygun başvuru geliyor ama ekip geç cevap veriyor', 'Önce ekibi güçlendirin'],
            ['Çok form var, uygun kişi az', 'Artırmayın; kelimeyi, metni ve formu düzeltin'],
            ['Hasta kararı henüz çıkmadı', 'Bekleyin; başvuruları geldiği aya göre izleyin'],
            ['Maliyet sınırı düzenli aşılıyor', 'Azaltın veya durdurun, nedenini bulun'],
          ],
        },
        outro: 'Google’a göre bütçe değişikliği akıllı tekliflendirmeyi sıfırlamaz ve “öğreniyor” durumunu başlatmaz. Yine de tutarı adım adım artırın; çünkü her artışta ekibinizin yetişip yetişmediğini ve maliyetin değişip değişmediğini görmeniz gerekir.',
      },
    ],
    faq: [
      ['Sağlık sektörü reklam bütçesi yönetimi neye göre yapılır?', 'Harcamayı, uygun başvuruyu ve gelen hastayı aynı tabloda izleyin; artırma ve azaltma kararını bu üç sayıya göre verin. Bu rehberdeki hesap yurt dışına yönelik reklam içindir. Türkiye’deki hastaya yönelik ücretli sağlık reklamı yasaktır.'], ['Sağlık turizmi reklamı için en az ne kadar bütçe gerekir?', 'Herkes için geçerli bir alt sınır veremeyiz. Tutar ülkeye, tedaviye ve tıklama maliyetine göre değişir. Hedef ülkenin güncel tıklama tahminini alıp kaç başvuru görebileceğinizi hesaplayın.'],
      ['Reklam bütçesi için devlet desteği var mı?', 'Hizmet ihracatı destekleri içinde reklam ve tanıtım başlıkları bulunur. Şartlar, oranlar ve üst sınırlar değişebildiği için burada rakam vermiyoruz. Güncel metni Ticaret Bakanlığından kontrol edin ve bütçenizi destek hiç gelmeyecekmiş gibi kurun.'],
      ['Bütçeyi Google ile Meta arasında nasıl bölmeliyim?', 'Hazır bir oran yoktur. Bütçe küçükse tek kanalla başlayın. İkisi de açıksa payı form sayısına göre değil, uygun başvuru başına maliyete göre değiştirin.'],
      ['Ajans ücreti reklam bütçesine dahil mi?', 'İkisini ayrı yazın. Reklam bütçesi platforma, yönetim ücreti ajansa ödenir. Hasta başına tam maliyeti hesaplarken ikisini toplarsınız. Ücrete ne dahil olmalı, [ajans fiyatları](/blog/saglik-turizmi-reklam-ajansi-fiyatlari) rehberinde.'],
    ],
    sources: [
      ['Google: günlük bütçe ve harcama sınırları (İngilizce)', DAILY],
      ['Google: akıllı teklifte öğrenme durumu (İngilizce)', LEARNING],
      ['Google: Anahtar Kelime Planlayıcı (İngilizce)', PLANNER],
      ['Ticaret Bakanlığı: hizmet sektörü destekleri', SUPPORT],
    ],
    related: { title: 'Bütçeden sonraki adım', text: `Kampanyayı kurmak için [Google Ads kurulum rehberine](${SETUP}), boşa giden tıklamayı azaltmak için [anahtar kelime ve negatif kelime rehberine](${KEYWORDS}) bakın. İki platformu birlikte yönettiğimiz çalışma [reklam yönetimi](/hizmetler/performans-pazarlama) sayfasındadır.` },
    cta: { title: 'Bütçenizi kendi sayılarınızla hesaplayalım', text: 'Hedef ülkenizi, tedavinizi ve aylık kapasitenizi yazın; hesabı birlikte yapalım.', button: 'Ön Görüşme Al' },
  },
  en: {
    ...EN,
    updated: '2026-12-30',
    serviceName: 'Medical tourism advertising budget',
    title: 'How to Set a Medical Tourism Advertising Budget',
    description: 'Work out a medical tourism ad budget step by step: from patient target to inquiries, daily Google Ads budget and spending limit, with example figures.',
    h1: 'How do you set a medical tourism advertising budget?',
    lede: 'No monthly amount suits everyone. This guide helps you calculate a budget from your own capacity and your own inquiry records.',
    answer: {
      title: 'Short answer',
      text: 'First write down how many new international patients you can treat each month. Use your own records to find how many inquiries it takes to gain one patient. Multiply the inquiries you need by your ad cost per inquiry. If the result exceeds the most you can pay for a patient, change the target or the process before the budget.',
    },
    sections: [
      {
        id: 'gereken-bilgiler',
        title: 'What information do you need?',
        table: {
          head: ['Information', 'Where to find it', 'If you do not have it'],
          rows: [
            ['Free capacity per month', 'Doctor and room schedule', 'Write it with the doctor; do not start from a guess'],
            ['Inquiries that become patients', 'Inquiry records from recent months', 'Run a small test period and measure it yourself'],
            ['Cost per inquiry', 'Your ad account', 'Start from the click estimate in Keyword Planner'],
            ['Contribution left per patient', 'Accounting', 'Deduct treatment, accommodation and intermediary costs'],
            ['Inquiries you can answer', 'Coordination team', 'Ask the team for its daily limit'],
          ],
        },
        outro: 'Do not fill this table with “industry averages” found online. If the country, treatment or definition of an inquiry differs, they will mislead you.',
      },
      {
        id: 'hesap',
        title: 'How is the budget calculated step by step?',
        intro: 'All figures below are assumptions. They only show how the calculation works and are not market prices, recommendations or client results.',
        table: {
          head: ['Step', 'Calculation', 'Assumed result'],
          rows: [
            ['New patients per month', 'Chosen from capacity', '3 patients'],
            ['Inquiries that become patients', 'From your own records', '3 patients per 100 inquiries'],
            ['Inquiries needed', '3 ÷ 0.03', '100 inquiries'],
            ['Ad cost per inquiry', 'From the ad account', 'TRY 600'],
            ['Monthly ad budget', '100 × TRY 600', 'TRY 60,000'],
            ['Ad cost per patient', 'TRY 60,000 ÷ 3', 'TRY 20,000'],
          ],
        },
        outro: `This is only the money paid to the ad platform. Management fees, content, translation, software and coordination come on top. Our [patient acquisition cost guide](${COST}) covers the full calculation.`,
      },
      {
        id: 'ust-sinir',
        title: 'What is the most you should spend per patient?',
        intro: 'Do not decide based on revenue. Look at what is left after the cost of providing the treatment.',
        steps: [
          ['Find the contribution', 'Deduct treatment, materials, accommodation, transfers and intermediary costs from the fee.'],
          ['Set aside what the clinic must keep', 'Management decides how much has to remain for overheads and profit.'],
          ['Make the remainder your limit', 'Advertising and all other acquisition costs together must stay below it.'],
          ['Compare it with your calculation', 'If the cost per patient is above the limit, a bigger budget makes the loss bigger. Fix the keywords, page and reply process first.'],
        ],
      },
      {
        id: 'gunluk-butce',
        title: 'How do you turn a monthly amount into a daily budget?',
        intro: 'Divide the monthly amount by 30.4. In the example above, TRY 60,000 ÷ 30.4 is about TRY 1,974 a day.',
        bullets: [
          'Google may spend up to twice this average on a single day.',
          'What you pay for the month will not exceed 30.4 times the average daily budget.',
          'Do not rush to change the budget after one busy day; look at the monthly total.',
          'Changing the budget mid-month also changes the limit for that month. Note the date of the change.',
        ],
      },
      {
        id: 'ilk-deneme',
        title: 'How do you choose a test budget without any data?',
        steps: [
          ['Narrow the scope', 'Use a small amount on one country and one treatment instead of splitting it across three countries.'],
          ['Check the click estimate', 'Select the target country in Keyword Planner and note the average cost per click. It is an estimate, not a guarantee.'],
          ['Work out how many clicks you can buy', 'Divide the test budget by the cost per click. If that cannot bring enough inquiries for a decision, narrow the scope further.'],
          ['Write down what you can afford to lose', 'A test buys information and may not bring patients. Set the rule for stopping before you launch.'],
        ],
      },
      {
        id: 'dagitim',
        title: 'How do you split the ad budget between countries and specialties?',
        intro: 'Equal shares look fair but weaken the result. Write the budget in lines, each combining a country, a language and a treatment. Compare the lines by cost per suitable inquiry. The figures in the table are assumptions.',
        table: {
          head: ['Line', 'Spend', 'Inquiries', 'Suitable inquiries', 'Per inquiry', 'Per suitable inquiry'],
          rows: [
            ['Country A, hair transplant', 'TRY 30,000', '50', '20', 'TRY 600', 'TRY 1,500'],
            ['Country B, hair transplant', 'TRY 30,000', '75', '15', 'TRY 400', 'TRY 2,000'],
          ],
        },
        bullets: [
          'Forms are cheaper in country B, but suitable inquiries cost more. Looking only at cost per inquiry would make you grow the wrong country.',
          'Do not fund a country whose language nobody on your team speaks.',
          'Compare each specialty with itself. What a patient contributes and how long they take to decide differ, so dental care and IVF cannot share one ceiling.',
          'Do not move money until there are enough inquiries to judge by.',
          'Give a new country its own small test share instead of cutting a line that works.',
        ],
        outro: 'Use the same definition of a suitable inquiry in every line. You can take one from our guide to [lead quality](/blog/saglik-turizminde-lead-kalitesi).',
      },
      {
        id: 'artirma',
        title: 'When should the budget go up or down?',
        table: {
          head: ['Situation', 'Decision'],
          rows: [
            ['Suitable inquiries, a team that keeps up, cost below the limit', 'Increase it and watch the result'],
            ['Suitable inquiries, but slow replies', 'Strengthen the team first'],
            ['Many forms, few suitable people', 'Do not increase; fix keywords, text and form'],
            ['Patients have not decided yet', 'Wait, and track inquiries by the month they arrived'],
            ['Cost is regularly above the limit', 'Reduce or pause, and find the reason'],
          ],
        },
        outro: 'According to Google, budget changes do not reset Smart Bidding or trigger the “learning” status. Still, increase the amount in steps, because you need to see whether your team keeps up and whether the cost changes each time.',
      },
    ],
    faq: [
      ['How do you manage a healthcare ad budget month to month?', 'Track spending, suitable inquiries and patients who arrived in one table, and raise or cut the budget by those three numbers. The calculation here is for ads aimed abroad. Paid health advertising to patients in Turkey is banned.'], ['What is the minimum budget for medical tourism advertising?', 'We cannot give a minimum that applies to everyone. It depends on the country, treatment and cost per click. Take the current click estimate for your target country and work out how many inquiries it could bring.'],
      ['Is there government support for advertising costs in Türkiye?', 'Support for service exports includes advertising and promotion. We do not quote figures here, because conditions, rates and limits can change. Check the current text with the Ministry of Trade and plan your budget as if no support will arrive.'],
      ['How should I split the budget between Google and Meta?', 'There is no ready-made ratio. With a small budget, start with one channel. If both are running, adjust the split by cost per suitable inquiry, not by the number of forms.'],
      ['Is the agency fee part of the ad budget?', 'Keep them separate. The ad budget goes to the platform and the management fee to the agency. Add them together when you calculate the full cost per patient. See what a fee should include in our [agency pricing guide](/blog/saglik-turizmi-reklam-ajansi-fiyatlari).'],
    ],
    sources: [
      ['Google: daily budgets and spending limits', DAILY],
      ['Google: Smart Bidding learning status', LEARNING],
      ['Google: Keyword Planner', PLANNER],
      ['Ministry of Trade: support for service sectors (in Turkish)', SUPPORT],
    ],
    related: { title: 'The next step', text: `Use the [Google Ads setup guide](${SETUP}) to build the campaign and the [keyword guide](${KEYWORDS}) to cut wasted clicks. Our [ad management page](/hizmetler/performans-pazarlama) covers both platforms together.` },
    cta: { title: 'Let us calculate it with your own numbers', text: 'Tell us your target country, treatment and monthly capacity, and we will work through the calculation together.', button: 'Request a Consultation' },
  },
};

export const GOOGLE_ADS_GUIDES = [SETUP_GUIDE, KEYWORD_GUIDE, BUDGET_GUIDE];
