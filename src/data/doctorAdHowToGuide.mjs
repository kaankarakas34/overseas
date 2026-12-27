// "Doktor reklamı nasıl yapılır" rehberinin (CNT-12) iki dildeki tek kaynağı; healthTourismGuides.mjs listesi üzerinden yayınlanır.
// Konu ayrımı: bu sayfa uygulama sırasını ve 30 günlük planı anlatır. Neyin yasak olduğu /blog/doktor-reklam-yasagi-2026 ve /doktor-reklam-yonetmeligi,
// yurt dışı istisnası /blog/doktor-yurt-disina-reklam-verebilir-mi sayfasındadır. Hekimin serbestçe reklam verebileceği izlenimi verilmez.
// Dayanak: 12 Kasım 2025 tarihli tanıtım yönetmeliği (RG 33075) ve sitede bu metinden hazırlanmış hekim rehberleri.

const RULE = 'https://www.resmigazete.gov.tr/eskiler/2025/11/20251112-2.htm';
const ANNEX = 'https://www.resmigazete.gov.tr/eskiler/2025/11/20251112-2-1.pdf';
const HELPFUL = 'https://developers.google.com/search/docs/fundamentals/creating-helpful-content';
const PROFILE = 'https://support.google.com/business/answer/3038177';

const BAN = '/blog/doktor-reklam-yasagi-2026';
const REGULATION = '/doktor-reklam-yonetmeligi';
const ABROAD = '/blog/doktor-yurt-disina-reklam-verebilir-mi';
const SEARCH = '/blog/reklam-vermeden-doktor-googleda-nasil-gorunur';
const SEO = '/doktorlar-icin-seo-ve-geo';
const SITE = '/blog/doktor-web-sitesi-nasil-olmali';
const SOCIAL = '/blog/doktor-sosyal-medya-kurallari';
const CALENDAR = '/blog/doktor-sosyal-medya-icerik-takvimi';
const VIDEO = '/doktorlar-icin-youtube-instagram-icerik-pazarlamasi';
const LINKEDIN = '/doktorlar-icin-linkedin-pazarlamasi';
const PR = '/doktor-pr-medya-tanitimi';
const ANALYSIS = '/blog/doktor-dijital-gorunurluk-analizi';
const AGENCY = '/doktor-reklam-ajansi';
const PENALTY = '/doktor-reklam-cezasi';

const HOW_TO = {
  path: '/doktor-reklami-nasil-yapilir',
  tr: {
    guide: true, hasEnglish: true, lang: 'tr', serviceCategory: 'Rehber', updated: '2026-12-27', faqTitle: 'Sık sorulan sorular', sourcesTitle: 'Kaynaklar',
    serviceName: 'Doktor reklamı nasıl yapılır?',
    title: 'Doktor Reklamı Nasıl Yapılır? Kurallara Uygun 10 Adım',
    description: 'Doktor reklamı nasıl yapılır? Yurt içinde reklam yasak, bilgilendirme serbest. Web sitesi, SEO, GEO, YouTube, Instagram, LinkedIn ve PR için 10 adım.',
    h1: 'Doktor reklamı nasıl yapılır? Reklam yasağına takılmadan tanıtım',
    lede: 'Türkiye’de hekim reklam veremez, ama bilgi verebilir. Bu rehber yasağın çevresinden dolaşmayı değil, izin verilen tanıtımı düzenli yapmayı anlatır.',
    answer: {
      title: 'Kısa cevap',
      text: 'Türkiye’deki hastaya yönelik doktor reklamı yapılamaz; ücretli öne çıkarma da buna dahildir. Hekim uzmanlığını, kabul yerini, bilimsel çalışmalarını ve alanındaki koruyucu sağlık bilgisini paylaşabilir. Uygun yol; doğru hekim bilgisi, hasta sorularını cevaplayan bir site, ücretsiz video ve gönderiler ile yayından önce hukuki kontroldür.',
    },
    sections: [
      {
        id: 'verilebilir-mi',
        title: 'Doktor reklamı nasıl verilir, verilebilir mi?',
        table: {
          head: ['Yapmak istediğiniz', 'Durum', 'Bunun yerine'],
          rows: [
            ['Google’da ücretli reklam, yurt içi', 'Yapılamaz', `[Ücretsiz aramada görünmek](${SEARCH})`],
            ['Instagram gönderisini öne çıkarmak', 'Yapılamaz', 'Aynı bilgiyi ücretsiz paylaşmak'],
            ['Hasta teşekkürü yayınlamak', 'Yapılamaz', 'Sık sorulan bir soruyu cevaplamak'],
            ['Fiyat veya kampanya duyurmak', 'Yapılamaz', 'Adres, telefon ve kabul saatleri'],
            ['Yurt dışına sponsorlu tanıtım', 'Yalnız yetki belgeli kuruluş yapar', `[Yurt dışı şartları](${ABROAD})`],
          ],
        },
        outro: `Reklam ile bilgilendirme arasındaki sınır [doktor reklam yasağı](${BAN}) yazısında, maddeler [reklam yönetmeliği](${REGULATION}) sayfasında.`,
      },
      {
        id: 'on-adim',
        title: 'Reklam yasağına takılmadan tanıtımın 10 adımı',
        steps: [
          ['Unvanınızı netleştirin', 'Yalnız tescilli uzmanlığınızı yazın. “Saç ekimi uzmanı” gibi uydurma unvanları her yerden kaldırın.'],
          ['Riskli içeriği ayıklayın', 'Ücretli gönderi, fiyat, hasta teşekkürü, marka ve üstünlük ifadesi içeren eski paylaşımları listeleyin. Silmeden önce kaydını alın.'],
          ['Hasta sorularını toplayın', 'Muayenede en sık duyduğunuz on soruyu hastanın kendi kelimeleriyle yazın. İçerik haritanız budur.'],
          ['Hekim sayfanızı kurun', `Ad, uzmanlık, eğitim, kurum, iletişim, güncelleme tarihi ve editör bilgisi. Örneği [doktor web sitesi](${SITE}) yazısında.`],
          ['Soruları tek tek cevaplayın', 'Cevap ilk paragrafta olsun. Riskleri, uygun olmayan durumları ve kaynağı ekleyin.'],
          ['Google ve yapay zekâ için düzenleyin', `Sayfadaki bilgiyi harita kaydıyla ve kurum sayfanızla eşitleyin. Ayrıntısı [doktorlar için SEO ve GEO](${SEO}) sayfasında.`],
          ['Aynı cevabı videoya çevirin', `YouTube’da uzun, Instagram’da kısa anlatın. Hasta göstermeniz gerekmez; çizim ve maket yeter. [Video ve içerik rehberi](${VIDEO})`],
          ['Meslektaşlarınıza da yazın', `Kongre, makale ve mesleki görüş için [LinkedIn](${LINKEDIN}) uygundur.`],
          ['Basına bilgi verin', `Haber konusu kamu sağlığı olsun, siz değil. Televizyon ve radyoda taahhütname gerekir. [Doktor PR rehberi](${PR})`],
          ['Yayından önce kontrol edin', 'Tıbbi metni hekim onaylar, tereddüt edilen cümleyi avukat okur. Onayın tarihini saklayın.'],
        ],
      },
      {
        id: 'cumleler',
        title: 'Aynı bilgi reklama dönüşmeden nasıl yazılır?',
        table: {
          head: ['Sorunlu cümle', 'Neden?', 'Uygun hâli'],
          rows: [
            ['“Göz ameliyatında bir numara”', 'Üstünlük iddiası', '“Katarakt ameliyatından önce hangi testler yapılır?”'],
            ['“Hemen randevu al, hayatın değişsin”', 'Yönlendirme ve sonuç sözü', 'Yalnız telefon, adres ve kabul saatleri'],
            ['“Ağrısız implant”', 'Kanıtlanamayan vaat', '“İmplanttan sonra ağrı ne kadar sürebilir, ne zaman aranmalı?”'],
            ['“Binlerce mutlu hasta”', 'Memnuniyet üzerinden reklam', 'Eğitim, kurum ve yayın bilgisi'],
          ],
        },
        outro: `Randevu çağrısı yönlendirme sayılabilir; bu yüzden sade iletişim bilgisi daha güvenlidir. Daha çok örnek [sosyal medya kuralları](${SOCIAL}) yazısında.`,
      },
      {
        id: 'otuz-gun',
        title: 'İlk 30 günde ne yapılmalı?',
        table: {
          head: ['Dönem', 'İş', 'Elinizde ne olur?'],
          rows: [
            ['1. hafta', 'Unvan, adres, saat ve eski paylaşımların kontrolü', 'Düzeltilecekler listesi'],
            ['2. hafta', 'Hekim sayfası ve harita kaydı', 'Her yerde aynı bilgi'],
            ['3. hafta', 'İlk üç hasta sorusunun cevabı', 'Hekim onaylı üç sayfa'],
            ['4. hafta', 'Bir video, iki kısa gönderi, ilk ölçüm', 'Sürdürülebilir bir yayın düzeni'],
          ],
        },
        outro: `Bu bir çalışma planıdır, sıralama veya hasta sözü değildir. Sonraki aylar için [içerik takvimini](${CALENDAR}) kullanın.`,
      },
      {
        id: 'olcum',
        title: 'Hekim dijital pazarlama çalışması nasıl ölçülür?',
        bullets: [
          'Adınızı arayan kişi doğru sayfaya ve adrese ulaşıyor mu?',
          'Hangi hasta soruları için aramada göründünüz?',
          'Hangi yazı sonuna kadar okunuyor, hangi video yarıda bırakılıyor?',
          'Yapay zekâ araçları uzmanlığınızı ve kurumunuzu doğru söylüyor mu?',
          'Arayan kişi sizi nereden bulduğunu söylüyor mu?',
        ],
        outro: `Beğeni sayısı bu sorulardan hiçbirini cevaplamaz. Kayıt tablosu [görünürlük analizi](${ANALYSIS}) yazısında.`,
      },
      {
        id: 'ajans',
        title: 'Ajansla çalışırken sorumluluk kimde?',
        intro: 'Ajans siteyi, metni ve yayın düzenini hazırlayabilir. Yasak olan, ajansa reklam yaptırmaktır. İçerik sizin adınıza çıktığı için sorumluluğunuz sürer.',
        bullets: [
          'Onayınız olmadan yayın yapılmayacağını sözleşmeye yazın.',
          'Site, sosyal medya ve harita hesaplarının sahibi siz olun.',
          '“Yasağı aşarız” veya “ceza gelmez” diyen teklifi kabul etmeyin.',
          'Sıralama, takipçi veya hasta sayısı garantisine güvenmeyin.',
        ],
        outro: `Yaptırımlar [doktor reklam cezası](${PENALTY}) sayfasında. Bizim ne yapıp ne yapmadığımızı [doktor reklam ajansı](${AGENCY}) sayfasında yazdık.`,
      },
    ],
    faq: [
      ['Performans reklamı vermeden hasta kazanılabilir mi?', 'Mümkündür, ama garanti edilemez. Belirtileri ve ameliyat sürecini araştıran kişi, sorusunu cevaplayan hekim sayfasına ücretsiz aramadan ulaşabilir.'],
      ['Diş hekimi reklam verebilir mi?', 'Hayır. Yönetmelik diş hekimini de sağlık meslek mensubu sayar; aynı yasak geçerlidir.'],
      ['Kliniğim benim yerime reklam verebilir mi?', 'Yurt içine genel kural olarak veremez. Açılış ayı gibi sınırlı istisnalar ve yetki belgeli kuruluşun yurt dışı tanıtımı ayrı şartlara bağlıdır.'],
      ['Doktor içerik stratejisi haftada kaç paylaşım ister?', 'Sabit bir sayı yoktur. Onaylayabildiğiniz kadar yayınlayın. Ayda iki doğru cevap, her gün paylaşılan boş gönderiden daha yararlıdır.'],
      ['E-E-A-T nedir, puanı var mı?', 'Google’ın deneyim, uzmanlık, otorite ve güven için kullandığı kısaltmadır. Hekime verilen bir puan değildir. Yazarı, kaynağı ve tarihi açık yazmak iyi bir başlangıçtır.'],
    ],
    sources: [
      ['Resmî Gazete 33075, 12 Kasım 2025: Sağlık Hizmetlerinde Tanıtım ve Bilgilendirme Yönetmeliği', RULE],
      ['Yönetmeliğin ekleri: onam formu, yaptırım formu, taahhütname (PDF)', ANNEX],
      ['Google Arama: yararlı ve güvenilir içerik oluşturma (İngilizce)', HELPFUL],
      ['Google İşletme Profili: hekim ve kurum kuralları (İngilizce)', PROFILE],
    ],
    related: { title: 'Devam edin', text: `Bu sayfa hukuki görüş değildir. Önce [neyin yasak olduğunu](${BAN}) okuyun, sonra [Google’da reklamsız görünme](${SEARCH}) adımlarını uygulayın.` },
    cta: { title: 'İlk 30 gününüzü birlikte planlayalım', text: 'Adınızı aratınca çıkan sonuçları ve hesaplarınızı birlikte inceleyelim; önce neyin düzeltileceğini söyleyelim.', button: 'Strateji görüşmesi planla' },
  },
  en: {
    guide: true, hasEnglish: true, lang: 'en', serviceCategory: 'Guide', updated: '2026-12-27', faqTitle: 'Frequently asked questions', sourcesTitle: 'Sources',
    serviceName: 'How can doctors promote themselves?',
    title: 'How Can Doctors in Turkey Advertise? 10 Lawful Steps',
    description: 'How can doctors in Turkey advertise? Advertising at home is banned, information is allowed. 10 steps for website, SEO, GEO, video, LinkedIn and PR.',
    h1: 'How can doctors in Turkey advertise? Promotion within the rules',
    lede: 'Doctors in Turkey may not advertise, but they may inform. This guide is not about getting around the ban. It is about doing what is allowed, and doing it well.',
    answer: {
      title: 'Short answer',
      text: 'Doctors may not advertise to patients in Turkey, and that includes paid boosting. They may share their specialty, place of practice, scientific work and preventive health information in their field. The right route is accurate doctor information, a website that answers patients’ questions, unpaid videos and posts, and a legal check before publishing.',
    },
    sections: [
      {
        id: 'verilebilir-mi',
        title: 'Can a doctor place an ad at all?',
        table: {
          head: ['What you want to do', 'Status', 'Instead'],
          rows: [
            ['Paid Google ads within Turkey', 'Not allowed', `[Appear in unpaid search](${SEARCH})`],
            ['Boost an Instagram post', 'Not allowed', 'Share the same information without payment'],
            ['Publish a patient’s thanks', 'Not allowed', 'Answer a common question'],
            ['Announce prices or offers', 'Not allowed', 'Address, phone and practice hours'],
            ['Sponsored promotion abroad', 'Only authorised organisations may do it', `[Conditions for promotion abroad](${ABROAD})`],
          ],
        },
        outro: `The line between advertising and information is in [the advertising ban for doctors](${BAN}); the articles are on the [advertising regulation](${REGULATION}) page.`,
      },
      {
        id: 'on-adim',
        title: 'Ten steps to promotion within the ban',
        steps: [
          ['Get your title right', 'Use only your registered specialty. Remove invented titles such as “hair transplant specialist” everywhere.'],
          ['Sort out risky content', 'List old posts with paid boosting, prices, patient thanks, brands or claims of superiority. Keep a record before deleting.'],
          ['Collect patients’ questions', 'Write down the ten questions you hear most, in the patients’ own words. This is your content map.'],
          ['Build your doctor page', `Name, specialty, education, workplace, contact, update date and editor. See the [doctor website](${SITE}) guide for an example.`],
          ['Answer the questions one by one', 'Put the answer in the first paragraph. Add risks, unsuitable cases and the source.'],
          ['Organise it for Google and AI', `Match the page with your map listing and your workplace’s page. Details are in [SEO and GEO for doctors](${SEO}).`],
          ['Turn the same answer into video', `Long on YouTube, short on Instagram. You need not show patients; a drawing or model is enough. [Video and content guide](${VIDEO})`],
          ['Write for colleagues too', `[LinkedIn](${LINKEDIN}) suits congresses, papers and professional opinion.`],
          ['Inform the press', `The story should be public health, not you. Television and radio require a signed undertaking. [PR guide for doctors](${PR})`],
          ['Check before publishing', 'The doctor approves the medical text, and a lawyer reads any doubtful sentence. Keep the approval date.'],
        ],
      },
      {
        id: 'cumleler',
        title: 'How do you write information without turning it into an ad?',
        table: {
          head: ['Problem sentence', 'Why?', 'Suitable version'],
          rows: [
            ['“Number one in eye surgery”', 'Claim of superiority', '“Which tests are done before cataract surgery?”'],
            ['“Book now and change your life”', 'Steering patients and promising results', 'Only phone, address and practice hours'],
            ['“Painless implants”', 'A promise that cannot be proven', '“How long can pain last after an implant, and when should I call?”'],
            ['“Thousands of happy patients”', 'Advertising through satisfaction', 'Education, workplace and publications'],
          ],
        },
        outro: `A call to book may count as steering patients, so plain contact details are safer. More examples are in the [social media rules](${SOCIAL}).`,
      },
      {
        id: 'otuz-gun',
        title: 'What should you do in the first 30 days?',
        table: {
          head: ['Period', 'Work', 'What you will have'],
          rows: [
            ['Week 1', 'Check title, address, hours and old posts', 'A list of corrections'],
            ['Week 2', 'Doctor page and map listing', 'The same information everywhere'],
            ['Week 3', 'Answers to the first three patient questions', 'Three pages approved by you'],
            ['Week 4', 'One video, two short posts, first measurement', 'A routine you can keep up'],
          ],
        },
        outro: `This is a work plan, not a promise of rankings or patients. For the following months, use the [content calendar](${CALENDAR}).`,
      },
      {
        id: 'olcum',
        title: 'How do you measure digital marketing for a doctor?',
        bullets: [
          'Do people who search your name reach the right page and address?',
          'For which patient questions did you appear in search?',
          'Which article is read to the end, and which video is abandoned?',
          'Do AI tools state your specialty and workplace correctly?',
          'Do callers say where they found you?',
        ],
        outro: `Likes answer none of these questions. A record sheet is in the [visibility analysis](${ANALYSIS}) guide.`,
      },
      {
        id: 'ajans',
        title: 'Who is responsible when you work with an agency?',
        intro: 'An agency may prepare the site, texts and publishing routine. What is banned is having the agency advertise for you. Content appears in your name, so you remain responsible.',
        bullets: [
          'Write into the contract that nothing is published without your approval.',
          'Own the website, social media and map accounts yourself.',
          'Turn down offers that say “we get around the ban” or “you will not be fined”.',
          'Do not trust guarantees of rankings, followers or patients.',
        ],
        outro: `Penalties are on the [doctor advertising penalties](${PENALTY}) page. What we do and do not do is on our [doctor advertising agency](${AGENCY}) page.`,
      },
    ],
    faq: [
      ['Can doctors win patients without paid ads?', 'It is possible, but not guaranteed. People researching symptoms or surgery can reach a doctor’s page that answers their question through unpaid search.'],
      ['Can dentists in Turkey advertise?', 'No. The regulation counts dentists as health professionals, so the same ban applies.'],
      ['Can my clinic advertise for me?', 'As a general rule, not within Turkey. Limited exceptions, such as the opening month, and promotion abroad by authorised organisations have their own conditions.'],
      ['How many posts a week does a doctor’s content strategy need?', 'There is no fixed number. Publish as much as you can approve. Two accurate answers a month are more useful than an empty post every day.'],
      ['What is E-E-A-T, and is there a score?', 'It is Google’s abbreviation for experience, expertise, authoritativeness and trust. It is not a score given to doctors. Showing the author, source and date is a good start.'],
    ],
    sources: [
      ['Official Gazette 33075, 12 November 2025: Regulation on Promotion and Information in Health Services (Turkish)', RULE],
      ['Annexes: consent form, penalty form and undertaking (Turkish PDF)', ANNEX],
      ['Google Search: creating helpful, reliable content', HELPFUL],
      ['Google Business Profile: rules for practitioners and organisations', PROFILE],
    ],
    related: { title: 'Continue', text: `This page is not legal advice. First read [what is banned](${BAN}), then follow the steps for [appearing on Google without ads](${SEARCH}).` },
    cta: { title: 'Let’s plan your first 30 days', text: 'We will look at your accounts and what appears when people search your name, and tell you what to fix first.', button: 'Plan a strategy call' },
  },
};

export const DOCTOR_AD_HOW_TO_GUIDES = [HOW_TO];
