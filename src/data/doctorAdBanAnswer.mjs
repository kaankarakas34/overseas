// "Doktor reklamı yasak mı?" kısa cevap sayfasının (CNT-12) iki dildeki tek kaynağı; healthTourismGuides.mjs listesi üzerinden yayınlanır.
// Konu ayrımı: bu sayfa "kim, nerede reklam verebilir" sorusuna evet/hayır cevabı verir. Mecra ve örnekler /blog/doktor-reklam-yasagi-2026,
// maddeler /doktor-reklam-yonetmeligi, yaptırımlar /doktor-reklam-cezasi, uygulama adımları /doktor-reklami-nasil-yapilir sayfasındadır.
// Dayanak: 12 Kasım 2025 tarihli tanıtım yönetmeliği (RG 33075) ve sitede bu metinden hazırlanmış hekim rehberleri.

const RULE = 'https://www.resmigazete.gov.tr/eskiler/2025/11/20251112-2.htm';
const ANNEX = 'https://www.resmigazete.gov.tr/eskiler/2025/11/20251112-2-1.pdf';

const LONG = '/blog/doktor-reklam-yasagi-2026';
const HOW = '/doktor-reklami-nasil-yapilir';
const REGULATION = '/doktor-reklam-yonetmeligi';
const PENALTY = '/doktor-reklam-cezasi';
const ABROAD = '/blog/doktor-yurt-disina-reklam-verebilir-mi';
const GOOGLE = '/blog/doktor-google-ads-verebilir-mi';
const INSTAGRAM = '/blog/doktor-instagram-reklami-verebilir-mi';
const PHOTO = '/blog/doktor-oncesi-sonrasi-fotograf';
const REVIEW = '/blog/doktor-hasta-yorumu-paylasabilir-mi';
const AGENCY = '/doktor-reklam-ajansi';

export const DOCTOR_AD_BAN_ANSWER = {
  path: '/doktor-reklam-yasagi',
  tr: {
    guide: true, hasEnglish: true, lang: 'tr', serviceCategory: 'Rehber', updated: '2026-12-27', faqTitle: 'Sık sorulan sorular', sourcesTitle: 'Kaynaklar',
    serviceName: 'Doktor reklamı yasak mı?',
    title: 'Doktor Reklamı Yasak mı? Doktorlar Reklam Verebilir mi?',
    description: 'Doktor reklamı yasak mı? Evet, yurt içinde yasak; bilgilendirme serbest. Doktor, diş hekimi, klinik ve sağlık turizmi için kısa ve net cevaplar.',
    h1: 'Doktor reklamı yasak mı? Doktorlar reklam verebilir mi?',
    lede: 'Uzun bir hukuk metni okumadan önce sorunuzun kısa cevabını buradan alın. Her cevabın ayrıntısı bağlantılı rehberde.',
    answer: {
      title: 'Kısa cevap',
      text: 'Evet, yasak. Türkiye’de sağlık hizmetinin açık veya örtülü reklamını yapmak da yaptırmak da yasaktır. Doktorlar reklam veremez, ama bilgi verebilir: uzmanlık, unvan, çalışma yeri ve saatleri, bilimsel çalışmalar ve koruyucu sağlık bilgisi. Yurt dışına reklam izni ise hekime değil, yetki belgeli kuruluşa tanınır.',
    },
    sections: [
      {
        id: 'kim',
        title: 'Kim reklam verebilir, kim veremez?',
        table: {
          head: ['Soru', 'Yurt içi', 'Yurt dışı'],
          rows: [
            ['Doktor reklam verebilir mi?', 'Hayır', `Kendi adına hayır. [Ayrıntı](${ABROAD})`],
            ['Diş hekimi reklam verebilir mi?', 'Hayır', 'Kendi adına hayır'],
            ['Klinik veya hastane reklam verebilir mi?', 'Genel kural hayır; ilk açılış ayı gibi sınırlı istisna var', 'Sağlık turizmi yetki belgesi varsa, şartlara uyarak evet. Kurumsal kapsam: [hastane reklam ajansı](/hastane-reklam-ajansi)'],
            ['Aracı kuruluş reklam verebilir mi?', 'Hayır', 'Yetki belgesi varsa, kendi hizmetiyle sınırlı evet'],
            ['Ajans doktorun yerine verebilir mi?', 'Hayır; reklam yaptırmak da yasak', 'Yalnız yetkili kuruluş adına'],
          ],
        },
      },
      {
        id: 'yasak-ne',
        title: 'Hekim reklam yasağı var mı, neyi kapsar?',
        intro: 'Evet, var. Doktorlar için reklam yasağı, hastanın tedaviye satış diliyle yönlendirilmesini önlemek içindir. Güncel dayanağı 12 Kasım 2025 tarihli ve 33075 sayılı Resmî Gazete’deki yönetmeliktir; 29 Temmuz 2023 tarihli eski metni yürürlükten kaldırdı.',
        outro: `Yasak, hekimin internette susması anlamına gelmez. Sağlık tanıtım kurallarını madde madde okumak için [doktor reklam yönetmeliği](${REGULATION}) sayfasına bakın.`,
      },
      {
        id: 'evet-hayir',
        title: 'Doktor tanıtımı yasal mı? Evet ve hayır listesi',
        table: {
          head: ['Yapmak istediğiniz', 'Cevap', 'Not'],
          rows: [
            ['Kendi adıma [doktor web sitesi](/doktor-web-sitesi-tasarimi) açmak', 'Evet', 'Güncelleme tarihi ve editör iletişimi görünmeli'],
            ['Hastalık belirtilerini anlatmak', 'Evet', 'Kendi uzmanlık alanınızda ve kaynağıyla'],
            ['Adres, telefon ve kabul saatini yazmak', 'Evet', 'Kampanya veya fiyat eklemeden'],
            ['Google’da ücretsiz aramada çıkmak', 'Evet', 'Başlık ve metin de kurala uymalı'],
            ['Google Ads açmak', 'Hayır', `[Google Ads kuralları](${GOOGLE})`],
            ['Instagram gönderisini öne çıkarmak', 'Hayır', `[Instagram reklamı](${INSTAGRAM})`],
            ['Ameliyat öncesi ve sonrası fotoğraf koymak', 'Şartlı', `Onam formu ve zorunlu uyarı gerekir. [Kurallar](${PHOTO})`],
            ['Hasta teşekkürü paylaşmak', 'Hayır', `[Yorum kuralları](${REVIEW})`],
            ['Fiyat, indirim veya ücretsiz muayene duyurmak', 'Hayır', '“İlk muayene ücretsiz” de buna girer'],
            ['Kanıtlanmamış bir yöntemi tanıtmak', 'Hayır', 'Bilimsel olarak yerleşik olmalı'],
          ],
        },
      },
      {
        id: 'test',
        title: 'Paylaşımım reklam sayılır mı?',
        intro: 'Kesin kararı denetim komisyonu verir. Yayından önce şu dört soruyu sorun; birine “evet” diyorsanız metni düzeltin.',
        steps: [
          ['Hastayı bana mı yönlendiriyor?', '“Hemen randevu alın” gibi çağrılar bilgi değil, davettir.'],
          ['Beni başkasından üstün mü gösteriyor?', '“En iyi”, “bir numara” ve “garantili” sözlerini çıkarın.'],
          ['Para, hediye veya marka geçiyor mu?', 'Fiyat, çekiliş ve ürün tanıtımı yazılmaz.'],
          ['Yayılması için ödeme yapacak mıyım?', 'Yurt içinde ücretli öne çıkarma yapılmaz.'],
        ],
        outro: `Reklam ve bilgilendirme örneklerini yan yana görmek için [doktor reklam yasağı rehberini](${LONG}) okuyun.`,
      },
      {
        id: 'ihlal',
        title: 'Yasak bir paylaşım yaptıysanız ne yapmalısınız?',
        steps: [
          ['Kaydını alın', 'Yayın tarihini, adresini ve ekran görüntüsünü saklayın.'],
          ['Ücretli yayını durdurun', 'Açık bir reklam varsa önce onu kapatın.'],
          ['Avukatınıza danışın', 'Kaldırma, düzeltme veya resmî yazıya cevap için birlikte karar verin.'],
          ['Benzerlerini arayın', 'Aynı görsel klinik hesabında ve eski sitede de kalmış olabilir.'],
        ],
        outro: `Uygulanabilecek yaptırımlar [doktor reklam cezası](${PENALTY}) sayfasında.`,
      },
    ],
    faq: [
      ['Doktor sosyal medya yasağı var mı?', 'Hesap açmak yasak değil. Yasak olan, hesabı reklam için kullanmaktır. Aynı kurallar web sitesi, Instagram, YouTube, TikTok ve LinkedIn için de geçerlidir.'],
      ['Reklam yasağı kamu hastanesindeki hekim için de geçerli mi?', 'Evet. Yönetmelik sağlık meslek mensuplarını kapsar. Kamuda çalışan hekimin ayrıca kurumunun kurallarına bakması gerekir.'],
      ['Yurt dışından hasta getirmek için reklam vermek yasak mı?', 'Yetki belgesi olan sağlık tesisi ve aracı kuruluş için şartlı olarak serbesttir. Türkçe dışında bir dil, ayrı mecra ve Türkiye dışını hedeflemek şartların bir bölümüdür.'],
      ['Reklam yasağı 2026’da kalktı mı?', 'Hayır. 25 Aralık 2026’da yaptığımız aramada yönetmelikte bir değişiklik bulmadık. Yayından önce Resmî Gazete’yi yeniden kontrol edin.'],
    ],
    sources: [
      ['Resmî Gazete 33075, 12 Kasım 2025: Sağlık Hizmetlerinde Tanıtım ve Bilgilendirme Yönetmeliği', RULE],
      ['Yönetmeliğin ekleri: onam formu, yaptırım formu, taahhütname (PDF)', ANNEX],
    ],
    related: { title: 'Peki ne yapabilirsiniz?', text: `Bu sayfa hukuki görüş değildir. İzin verilen tanıtımı sırayla kurmak için [doktor reklamı nasıl yapılır](${HOW}) rehberini, bizimle çalışmak için [doktor reklam ajansı](${AGENCY}) sayfasını açın.` },
    cta: { title: 'Hesabınızda riskli paylaşım var mı?', text: 'Sitenizin ve hesaplarınızın adresini getirin; hangi içeriğin gözden geçirilmesi gerektiğini birlikte işaretleyelim.', button: 'Strateji görüşmesi planla' },
  },
  en: {
    guide: true, hasEnglish: true, lang: 'en', serviceCategory: 'Guide', updated: '2026-12-27', faqTitle: 'Frequently asked questions', sourcesTitle: 'Sources',
    serviceName: 'Is doctor advertising banned in Turkey?',
    title: 'Is Doctor Advertising Banned in Turkey? Short Answers',
    description: 'Is doctor advertising banned in Turkey? Yes at home, while sharing information is allowed. Clear answers for doctors, dentists, clinics and facilitators.',
    h1: 'Is doctor advertising banned in Turkey?',
    lede: 'Get the short answer here before you read a long legal text. Each answer links to a guide with the details.',
    answer: {
      title: 'Short answer',
      text: 'Yes. In Turkey it is banned to advertise health services, openly or covertly, or to have them advertised. Doctors cannot place ads, but they can share information: specialty, title, workplace and hours, scientific work and preventive health advice. Permission to advertise abroad belongs to authorised organisations, not to individual doctors.',
    },
    sections: [
      {
        id: 'kim',
        title: 'Who can advertise, and who cannot?',
        table: {
          head: ['Question', 'Within Turkey', 'Abroad'],
          rows: [
            ['Can a doctor advertise?', 'No', `Not in their own name. [Details](${ABROAD})`],
            ['Can a dentist advertise?', 'No', 'Not in their own name'],
            ['Can a clinic or hospital advertise?', 'As a rule, no; there are limited exceptions such as the opening month', 'Yes, with health tourism authorisation and under conditions'],
            ['Can a facilitator advertise?', 'No', 'Yes if authorised, limited to its own services'],
            ['Can an agency advertise for a doctor?', 'No; having someone advertise is banned too', 'Only on behalf of an authorised organisation'],
          ],
        },
      },
      {
        id: 'yasak-ne',
        title: 'What is the advertising ban for doctors?',
        intro: 'The ban exists so that patients are not steered into treatment by sales language. Its current basis is the regulation in Official Gazette no. 33075 of 12 November 2025, which repealed the earlier text of 29 July 2023.',
        outro: `The ban does not mean doctors must stay silent online. To read the rules one by one, see the [doctor advertising regulation](${REGULATION}).`,
      },
      {
        id: 'evet-hayir',
        title: 'Is it legal for doctors to promote themselves? A yes and no list',
        table: {
          head: ['What you want to do', 'Answer', 'Note'],
          rows: [
            ['Open a website in my own name', 'Yes', 'The update date and editor’s contact details must be visible'],
            ['Explain symptoms of a disease', 'Yes', 'Within your own specialty, with sources'],
            ['Give address, phone and hours', 'Yes', 'Without offers or prices'],
            ['Appear in unpaid Google results', 'Yes', 'Titles and texts must follow the rules too'],
            ['Run Google Ads', 'No', `[Google Ads rules](${GOOGLE})`],
            ['Boost an Instagram post', 'No', `[Instagram advertising](${INSTAGRAM})`],
            ['Publish before and after photos', 'Conditional', `A consent form and mandatory warning are needed. [Rules](${PHOTO})`],
            ['Share a patient’s thanks', 'No', `[Rules on reviews](${REVIEW})`],
            ['Announce prices, discounts or a free examination', 'No', '“First visit free” counts as well'],
            ['Promote an unproven method', 'No', 'It must be scientifically established'],
          ],
        },
      },
      {
        id: 'test',
        title: 'Does my post count as advertising?',
        intro: 'The inspection commission decides. Before publishing, ask these four questions; if any answer is “yes”, rewrite the text.',
        steps: [
          ['Does it steer the patient to me?', 'Calls such as “book now” are invitations, not information.'],
          ['Does it place me above others?', 'Remove “best”, “number one” and “guaranteed”.'],
          ['Does it mention money, gifts or brands?', 'Prices, giveaways and product promotion are not allowed.'],
          ['Will I pay to spread it?', 'Paid boosting is not allowed within Turkey.'],
        ],
        outro: `For side-by-side examples of advertising and information, read our [guide to the advertising ban](${LONG}).`,
      },
      {
        id: 'ihlal',
        title: 'What should you do if you have already published a banned post?',
        steps: [
          ['Keep a record', 'Save the publication date, address and a screenshot.'],
          ['Stop paid distribution', 'If an ad is running, switch it off first.'],
          ['Consult your lawyer', 'Decide together on removal, correction or a reply to an official letter.'],
          ['Look for copies', 'The same image may remain on the clinic’s account or an old website.'],
        ],
        outro: `Possible sanctions are listed on the [doctor advertising penalties](${PENALTY}) page.`,
      },
    ],
    faq: [
      ['Is social media banned for doctors?', 'Having an account is not banned. Using it for advertising is. The same rules apply to websites, Instagram, YouTube, TikTok and LinkedIn.'],
      ['Does the ban cover doctors in public hospitals?', 'Yes. The regulation covers health professionals. Doctors in public service must also check their institution’s rules.'],
      ['Is it banned to advertise for patients from abroad?', 'It is allowed under conditions for authorised health facilities and facilitators. The conditions include a language other than Turkish, a separate channel and targeting outside Turkey.'],
      ['Was the ban lifted in 2026?', 'No. Our search on 25 December 2026 found no amendment. Check the Official Gazette again before you publish.'],
    ],
    sources: [
      ['Official Gazette 33075, 12 November 2025: Regulation on Promotion and Information in Health Services (Turkish)', RULE],
      ['Annexes: consent form, penalty form and undertaking (Turkish PDF)', ANNEX],
    ],
    related: { title: 'So what can you do?', text: `This page is not legal advice. To build permitted promotion step by step, read [how doctors can promote themselves](${HOW}). To work with us, see our [doctor advertising agency](${AGENCY}) page.` },
    cta: { title: 'Are there risky posts on your account?', text: 'Bring the addresses of your website and accounts, and we will mark together which content needs review.', button: 'Plan a strategy call' },
  },
};
