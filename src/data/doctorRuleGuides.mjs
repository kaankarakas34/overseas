// Hekim reklam kurallarını tek tek cevaplayan beş rehberin (CNT-12: D11–D15) tek kaynağı; healthTourismGuides.mjs listesi üzerinden yayınlanır.
// Konu ayrımı: yasağın genel anlatımı /blog/doktor-reklam-yasagi-2026, ceza /doktor-reklam-cezasi, tesis kampanyasının kurulumu Google Ads ve Instagram rehberlerindedir.
// Dayanak: 33075 sayılı Resmî Gazete (12.11.2025, madde 4–8) ve Google Ads Yardım; 25.12.2026'da okundu.
// Meta sayfaları otomatik okumaya kapalı olduğundan Meta hakkında yalnız sitedeki Instagram rehberinde daha önce doğrulanan iki kural kullanıldı.

const RULE = 'https://www.resmigazete.gov.tr/eskiler/2025/11/20251112-2.htm';
const AUTH = 'https://www.resmigazete.gov.tr/eskiler/2025/04/20250426-2.htm';
const G_HEALTH = 'https://support.google.com/adspolicy/answer/176031';
const G_LOCATION = 'https://support.google.com/google-ads/answer/1722038';
const M_PERSONAL = 'https://transparency.meta.com/policies/ad-standards/objectionable-content/privacy-violations-personal-attributes/';
const M_HEALTH = 'https://transparency.meta.com/policies/ad-standards/restricted-goods-services/health-wellness/';

const ADS = '/blog/doktor-google-ads-verebilir-mi';
const INSTA = '/blog/doktor-instagram-reklami-verebilir-mi';
const SOCIAL = '/blog/doktor-sosyal-medya-kurallari';
const ABROAD = '/blog/doktor-yurt-disina-reklam-verebilir-mi';
const PHOTO = '/blog/doktor-oncesi-sonrasi-fotograf';
const REVIEW = '/blog/doktor-hasta-yorumu-paylasabilir-mi';
const FREE = '/blog/reklam-vermeden-doktor-googleda-nasil-gorunur';
const PRACTICE = '/blog/muayenehane-dijital-kimlik-yonetimi';
const BAN = '/blog/doktor-reklam-yasagi-2026';
const FINE = '/doktor-reklam-cezasi';
const G_GUIDE = '/blog/saglik-turizmi-icin-google-ads-nasil-yapilir';
const I_GUIDE = '/blog/saglik-turizmi-icin-instagram-reklamlari-nasil-verilir';

const TR = { guide: true, hasEnglish: true, lang: 'tr', serviceCategory: 'Rehber', updated: '2026-12-25', faqTitle: 'Sık sorulan sorular', sourcesTitle: 'Kaynaklar' };
const EN = { guide: true, hasEnglish: true, lang: 'en', serviceCategory: 'Guide', updated: '2026-12-25', faqTitle: 'Frequently asked questions', sourcesTitle: 'Sources' };
const RULE_TR = ['Resmî Gazete 33075: Sağlık Hizmetlerinde Tanıtım ve Bilgilendirme Yönetmeliği', RULE];
const RULE_EN = ['Official Gazette 33075: regulation on health promotion and information (Turkish)', RULE];
const AUTH_TR = ['Resmî Gazete 32882: Uluslararası Sağlık Turizmi ve Turistin Sağlığı Yönetmeliği', AUTH];
const AUTH_EN = ['Official Gazette 32882: regulation on international health tourism (Turkish)', AUTH];
const NOTE_TR = 'Bu yazı hukuki görüş değildir; yayın kararından önce avukatınıza danışın.';
const NOTE_EN = 'This article is not legal advice; consult your lawyer before you publish.';

export const DOCTOR_RULE_GUIDES = [
  {
    path: ADS,
    tr: {
      ...TR, path: ADS,
      serviceName: 'Doktorlar Google Ads Reklamı Verebilir mi?',
      title: 'Doktorlar Google Ads Reklamı Verebilir mi? | Overseas',
      description: 'Doktorlar Google Ads verebilir mi? Yurt içi yasağı, açılış ayı izni, yetki belgeli tesisin yurt dışı reklamı ve Google onayının neden yetmediği.',
      h1: 'Doktorlar Google Ads reklamı verebilir mi?',
      lede: 'Google hesabı açtırır, reklamı da onaylayabilir. Bu, Türkiye’deki kurala uyduğunuz anlamına gelmez.',
      answer: {
        title: 'Doktorlar Google Ads verebilir mi?',
        text: 'Hekim, Türkiye’deki hastaya yönelik ücretli Google reklamı veremez. Yönetmelik arama motorlarında yalnız ücretsiz ve öne çıkmaya yönelik olmayan kayda izin verir. Yurt dışına ücretli reklam, sağlık turizmi yetki belgesi olan sağlık tesisine ve aracı kuruluşa, Türkçe dışındaki dillerde ve ek şartlarla tanınmıştır.',
      },
      sections: [
        {
          id: 'kim',
          title: 'Kim, kime Google reklamı verebilir?',
          table: {
            head: ['Reklamı veren', 'Türkiye’deki hastaya', 'Yurt dışındaki hastaya'],
            rows: [
              ['Hekim, kendi adına', 'Hayır', 'Yetki belgesi istisnası kişiye tanınmamış'],
              ['Yetki belgesi olmayan klinik', 'Hayır; yalnız açılışı izleyen ilk ay sponsorlu tanıtım izni var', 'Hayır'],
              ['Yetki belgeli sağlık tesisi', 'Aynı kural', 'Evet, şartlarla'],
              ['Yetki belgeli aracı kuruluş', 'Hayır', 'Evet, yalnız aracılık hizmetiyle sınırlı'],
            ],
          },
          outro: 'İlk ay izni sağlık tesisleri için yazılmıştır. Muayenehaneyi kapsayıp kapsamadığını il sağlık müdürlüğüne yazılı sorun; ayrıntı [muayenehane rehberinde](' + PRACTICE + ').',
        },
        {
          id: 'google',
          title: 'Google onayı neden yeterli değil?',
          intro: 'Google kendi sağlık politikasını uygular ve hedeflediğiniz yerin yasasını bilmenizi sizden bekler. İki kontrol birbirinin yerine geçmez.',
          items: [
            ['Google neye bakar?', 'İlaç, deneysel tedavi, hücre ve gen tedavisi gibi alanlara özel sınırlar koyar. Kural ülkeye göre değişir.'],
            ['Yönetmelik neye bakar?', 'Reklamı kimin verdiğine, kime gösterildiğine, diline ve içeriğine.'],
            ['Onaylı reklam yasak olabilir mi?', 'Evet. Türkiye’ye gösterilen bir muayene reklamı Google’da yayında kalsa da kurala aykırıdır.'],
          ],
        },
        {
          id: 'sartlar',
          title: 'Yetki belgeli tesis nelere uymalı?',
          bullets: [
            'Reklam, yurt dışı için açılmış ayrı bir siteye gider.',
            'Sitede sağlık turizmi hizmeti verildiği açıkça yazar ve yetki belgesi görünür.',
            'Dil Türkçe olmaz; Türkiye’de yaşayanlarda talep oluşturulmaz.',
            'Google’da “konumda bulunan veya düzenli olarak orada olan kişiler” seçilir. Varsayılan ayar, yalnız ilgilenenleri de kapsar.',
            'Sağlık tesisi HealthTürkiye logosunu kullanır.',
            'Alan adı ruhsattaki unvan ve sahiplik adıyla uyumlu olur.',
          ],
          outro: 'Kampanyanın nasıl kurulacağı [Google Ads rehberinde](' + G_GUIDE + '). Kurulumu bize bırakmak isteyen yetkili tesisler için kapsam [sağlık turizmi Google Ads](/saglik-turizmi-google-ads) sayfasında.',
        },
        {
          id: 'acik-reklam',
          title: 'Şu anda açık bir reklamınız varsa ne yapmalısınız?',
          steps: [
            ['Yayını duraklatın', 'Hesabı silmeyin. Geçmiş kayıt, neyin ne zaman yayımlandığını gösterir.'],
            ['Raporu indirin', 'Tarihler, hedeflenen yerler, reklam metinleri ve anahtar kelimeler.'],
            ['Hesabın sahibine bakın', 'Ajans adına açılmış olabilir. Yönetici erişimini kendinize isteyin.'],
            ['Avukatınıza gösterin', 'Yeniden açma veya kapatma kararını birlikte verin.'],
          ],
        },
        {
          id: 'yerine',
          title: 'Reklam yerine ne yapılabilir?',
          intro: 'Ücretsiz Google kaydı, doğru bir hekim sayfası ve hasta sorularını cevaplayan yazılar. Adımlar [reklam vermeden Google’da görünme](' + FREE + ') yazısında.',
        },
      ],
      faq: [
        ['Doktorlar için Google Ads tamamen kapalı mı?', 'Türkiye’deki hastaya yönelik reklam için evet. Yetki belgeli sağlık tesisi ise yurt dışına, Türkçe dışındaki dillerde ve ek şartlarla reklam verebilir.'], ['Yalnız adımla çıkan bir reklam verebilir miyim?', 'Hayır. Ücretli sonuç, anahtar kelime kendi adınız olsa da ücretli öne çıkmadır.'],
        ['Reklamı ajans verirse sorumluluk kimde?', 'Yönetmelik reklamın yaptırılmasını da yasaklar. Ajans kullanmak hekimin sorumluluğunu kaldırmaz.'],
        ['İngilizce reklamı Türkiye’de gösterebilir miyim?', 'Hayır. Türkiye’de yaşayan kişilerde talep oluşturmak, dil yabancı olsa da yasaktır.'],
        ['Yetkili tesis reklamda indirim yazabilir mi?', 'Yönetmelik, yurt dışına yönelik tanıtımda indirim, kampanya ve rekabetçi fiyat duyurusuna izin verir. Hedef ülkenin kuralı ayrıca kontrol edilmelidir.'],
      ],
      sources: [RULE_TR, ['Google Ads: sağlık ve ilaç politikası (İngilizce)', G_HEALTH], ['Google Ads: konum seçenekleri (İngilizce)', G_LOCATION]],
      related: { title: 'İlgili sayfalar', text: NOTE_TR + ' Yasağın tamamı [doktor reklam yasağı](' + BAN + '), yaptırımlar [doktor reklam cezası](' + FINE + ') sayfasında.' },
      cta: { title: 'Reklamınız kurala uyuyor mu?', text: 'Kurumunuzun türünü, yetki belgesi durumunu ve hedef ülkeyi yazın. Neyin mümkün olduğunu birlikte ayıralım.', button: 'Ön Görüşme Al' },
    },
    en: {
      ...EN, path: ADS,
      serviceName: 'Can Doctors in Turkey Run Google Ads?',
      title: 'Can Doctors in Turkey Run Google Ads? | Overseas',
      description: 'Can doctors in Turkey run Google Ads? The domestic ban, the opening month, ads abroad by authorised facilities and why Google’s approval is not enough.',
      h1: 'Can doctors in Turkey run Google Ads?',
      lede: 'Google may open the account and even approve the ad. That does not mean the ad follows Turkish rules.',
      answer: {
        title: 'Can a doctor in Turkey run Google Ads?',
        text: 'A doctor may not run paid Google ads aimed at patients in Turkey. The regulation allows only free listings in search engines that are not meant to stand out. Paid ads abroad are reserved for health facilities and facilitators with a health tourism authorisation, in languages other than Turkish and under further conditions.',
      },
      sections: [
        {
          id: 'kim',
          title: 'Who can advertise on Google, and to whom?',
          table: {
            head: ['Advertiser', 'To patients in Turkey', 'To patients abroad'],
            rows: [
              ['A doctor, in their own name', 'No', 'The exception is not given to individuals'],
              ['A clinic without the authorisation', 'No; sponsored promotion is allowed only in the first month after opening', 'No'],
              ['An authorised health facility', 'Same rule', 'Yes, with conditions'],
              ['An authorised facilitator', 'No', 'Yes, limited to its facilitation services'],
            ],
          },
          outro: 'The first-month permission is written for health facilities. Ask the provincial health directorate in writing whether it covers a private practice; see our [practice guide](' + PRACTICE + ').',
        },
        {
          id: 'google',
          title: 'Why is Google’s approval not enough?',
          intro: 'Google applies its own healthcare policy and expects you to know the law of the places you target. One check does not replace the other.',
          items: [
            ['What does Google check?', 'It sets specific limits for areas such as medicines, experimental treatment, and cell and gene therapy. Rules vary by country.'],
            ['What does the regulation check?', 'Who is advertising, who sees the ad, its language and its content.'],
            ['Can an approved ad be banned?', 'Yes. An ad for consultations shown in Turkey breaks the rule even if it keeps running on Google.'],
          ],
        },
        {
          id: 'sartlar',
          title: 'What must an authorised facility comply with?',
          bullets: [
            'The ad leads to a separate website made for patients abroad.',
            'The site clearly states that it offers health tourism services and shows the authorisation certificate.',
            'The language is not Turkish, and the ad does not create demand among people living in Turkey.',
            'In Google, choose people in or regularly in the location. The default also includes people who only show interest in it.',
            'The health facility uses the HealthTürkiye logo.',
            'The domain matches the title and owner name on the licence.',
          ],
          outro: 'Our [Google Ads guide](' + G_GUIDE + ') explains how to set up the campaign. For authorised facilities that want us to run it, see [health tourism Google Ads](/saglik-turizmi-google-ads).',
        },
        {
          id: 'acik-reklam',
          title: 'What if you have an ad running now?',
          steps: [
            ['Pause it', 'Do not delete the account. Its history shows what ran and when.'],
            ['Download the report', 'Dates, targeted locations, ad texts and keywords.'],
            ['Check who owns the account', 'It may be in the agency’s name. Ask for administrator access.'],
            ['Show it to your lawyer', 'Decide together whether to restart or close it.'],
          ],
        },
        {
          id: 'yerine',
          title: 'What can you do instead?',
          intro: 'A free Google listing, an accurate doctor page and articles that answer patients’ questions. The steps are in [appearing on Google without ads](' + FREE + ').',
        },
      ],
      faq: [
        ['Is Google Ads completely closed to doctors?', 'For patients in Turkey, yes. An authorised health facility can advertise abroad, in languages other than Turkish and under further conditions.'], ['Can I run an ad that shows only for my name?', 'No. A paid result is paid promotion even when the keyword is your own name.'],
        ['Who is responsible if an agency runs the ad?', 'The regulation also bans having advertising done for you. Using an agency does not remove the doctor’s responsibility.'],
        ['Can I show an ad in English within Turkey?', 'No. Creating demand among people living in Turkey is banned, whatever the language.'],
        ['Can an authorised facility mention a discount?', 'The regulation allows discounts, campaigns and competitive prices in promotion aimed abroad. Check the target country’s rules separately.'],
      ],
      sources: [RULE_EN, ['Google Ads: healthcare and medicines policy', G_HEALTH], ['Google Ads: location options', G_LOCATION]],
      related: { title: 'Related pages', text: NOTE_EN + ' See also the [doctor advertising ban](' + BAN + ') and [penalties](' + FINE + ').' },
      cta: { title: 'Does your ad follow the rules?', text: 'Tell us what kind of facility you have, whether it is authorised and which country you target. We will sort out what is possible.', button: 'Request a Consultation' },
    },
  },
  {
    path: INSTA,
    tr: {
      ...TR, path: INSTA,
      serviceName: 'Doktorlar Instagram’da Reklam Verebilir mi?',
      title: 'Doktorlar Instagram’da Reklam Verebilir mi? | Overseas',
      description: 'Doktor Instagram reklamı yasak mı? Gönderiyi öne çıkarma, iş birliği, fenomen paylaşımı ve yetki belgeli kliniğin yurt dışı reklamı tek tabloda.',
      h1: 'Doktorlar Instagram’da reklam verebilir mi?',
      lede: 'Hesap açmak ve bilgi paylaşmak serbest. “Gönderiyi öne çıkar” düğmesine basmak ise reklamdır.',
      answer: {
        title: 'Doktor Instagram reklamı verebilir mi?',
        text: 'Hekim, Instagram’da ücretsiz hesap açıp uzmanlık alanında bilgi paylaşabilir; gönderiyi ücretle öne çıkaramaz. Görsel içeriğin sponsorlu yayımlanması ayrıca yasaktır. Yurt dışına Instagram reklamı, yetki belgeli sağlık tesisi ve aracı kuruluş için ayrı hesaptan ve Türkçe dışındaki dillerde mümkündür.',
      },
      sections: [
        {
          id: 'islemler',
          title: 'Instagram’da hangi işlem reklam sayılır?',
          table: {
            head: ['İşlem', 'Hekim için', 'Neden?'],
            rows: [
              ['Ücretsiz hesap ve gönderi', 'Olur', 'Bilgilendirme sınırında kalırsa'],
              ['Gönderiyi öne çıkarma', 'Olmaz', 'Ücretli öne çıkma'],
              ['Reklam hesabından kampanya', 'Olmaz', 'Yurt içinde sponsorlu tanıtım'],
              ['Fenomene ücretsiz işlem', 'Olmaz', 'Örtülü reklam ve yönlendirme riski'],
              ['Çekiliş ve hediye', 'Olmaz', 'Açıkça yasak'],
              ['“Randevu için DM” yazısı', 'Kaçının', 'Hastayı hekime yönlendirme'],
            ],
          },
          outro: 'Paylaşan kişi de sorumludur: yönetmelik, aykırı tanıtımı yapanı ve paylaşanı aynı derecede sorumlu tutar.',
        },
        {
          id: 'organik',
          title: 'Reklamsız ne paylaşılabilir?',
          bullets: [
            'Tescilli uzmanlık, akademik unvan, hasta kabul yeri ve saatleri',
            'Uzmanlık alanınızda koruyucu sağlık bilgisi',
            'Bir işlemin kimler için uygun olmayabileceği ve olası riskleri',
            'Yayın, toplantı ve ders bilgisi',
          ],
          outro: 'Paylaşımın bütün kuralları [doktor sosyal medya kuralları](' + SOCIAL + ') yazısında.',
        },
        {
          id: 'yurtdisi',
          title: 'Klinik yurt dışına Instagram reklamı verebilir mi?',
          intro: 'Yetki belgesi varsa verebilir. Reklam hekimin hesabından değil, tesisin yurt dışı için açtığı ayrı hesaptan çıkar.',
          steps: [
            ['Hesabı ayırın', 'Sağlık turizmi hizmeti verildiği ve yetki belgesi hesapta görünür.'],
            ['Dili seçin', 'Türkçe kullanılmaz.'],
            ['Hedefi elle belirleyin', 'Yurt içi seçilmez, otomatik hedef kitle kapatılır. İkisi de yönetmelikte yazılıdır.'],
            ['Meta’nın kuralını kontrol edin', 'Kozmetik işlem reklamı en az 18 yaşa gösterilir. Metin, kişinin sağlık sorununu bildiğinizi ima edemez.'],
            ['Kayıt tutun', 'Ayarların ekran görüntüsünü, metni ve yayın tarihini saklayın.'],
          ],
          outro: 'Kurulumun ayrıntısı [Instagram reklamı rehberinde](' + I_GUIDE + '). Yetkili klinikler için yönetimi [sağlık turizmi Meta reklam ajansı](/saglik-turizmi-meta-reklamlari) olarak üstleniyoruz.',
        },
        {
          id: 'gecmis',
          title: 'Daha önce öne çıkardığınız gönderiler varsa?',
          intro: 'Meta’nın Reklam Yöneticisi’nden geçmiş yayınları açın. Süren yayını durdurun, tarihleri ve harcamayı kaydedin. Gönderiyi silmeden önce avukatınıza danışın; kayıt gerekebilir.',
        },
      ],
      faq: [
        ['Doktor Instagram reklamı yerine ne yapabilir?', 'Ücretsiz hesabında uzmanlık alanıyla ilgili bilgi paylaşabilir. Gönderiyi ücretle öne çıkaramaz.'], ['Doktorlar için Meta reklam yasağı Facebook’ta da geçerli mi?', 'Evet. Yasak platforma göre değişmez; Meta’nın Facebook ve Instagram’daki ücretli yayınlarının ikisi de reklamdır.'], ['Mavi tik almak reklam mıdır?', 'Yönetmelikte ücretli doğrulama rozeti adıyla geçmez. Paket daha fazla görünürlük de vaat ediyorsa ücretli öne çıkma sayılabilir; almadan önce avukatınıza sorun.'],
        ['Hastam beni etiketlerse sorun olur mu?', 'Hastanın kendi paylaşımı ile sizin onu yeniden paylaşmanız farklıdır. Teşekkür içeriğini kendi hesabınıza taşımayın.'],
        ['Reels de aynı kurala mı bağlı?', 'Evet. Biçim değişse de içerik ve ücretli yayın kuralı değişmez.'],
        ['Klinik hesabı hekimi öne çıkarabilir mi?', 'Hekimin uzmanlığı ve unvanı yazılabilir. “En iyi”, “öncü” gibi üstünlük ifadeleri kullanılamaz.'],
      ],
      sources: [RULE_TR, ['Meta: kişisel özellikler kuralı (İngilizce)', M_PERSONAL], ['Meta: sağlık ve zindelik kuralı (İngilizce)', M_HEALTH]],
      related: { title: 'İlgili sayfalar', text: NOTE_TR + ' Teşekkür ve yorum paylaşımı için [hasta yorumu kuralları](' + REVIEW + ') yazısına, hesabı birlikte yönetmek için [YouTube ve Instagram içerikleri](/doktorlar-icin-youtube-instagram-icerik-pazarlamasi) sayfasına bakın.' },
      cta: { title: 'Instagram hesabınıza birlikte bakalım', text: 'Hesap adresinizi ve kurum türünüzü yazın. Riskli gönderileri ve yerine ne yazılacağını konuşalım.', button: 'Ön Görüşme Al' },
    },
    en: {
      ...EN, path: INSTA,
      serviceName: 'Can Doctors in Turkey Advertise on Instagram?',
      title: 'Can Doctors in Turkey Advertise on Instagram? | Overseas',
      description: 'Is Instagram advertising banned for doctors in Turkey? Boosted posts, influencers, giveaways and ads abroad by authorised clinics in one clear table.',
      h1: 'Can doctors in Turkey advertise on Instagram?',
      lede: 'Opening an account and sharing information is allowed. Pressing “Boost post” is advertising.',
      answer: {
        title: 'Can a doctor run Instagram ads?',
        text: 'A doctor may open a free Instagram account and share information within their specialty, but may not pay to promote a post. Sponsored publication of images is banned separately. Instagram ads abroad are possible for authorised health facilities and facilitators, from a separate account and in languages other than Turkish.',
      },
      sections: [
        {
          id: 'islemler',
          title: 'What counts as advertising on Instagram?',
          table: {
            head: ['Action', 'For a doctor', 'Why?'],
            rows: [
              ['Free account and posts', 'Allowed', 'As long as they stay informative'],
              ['Boosting a post', 'Not allowed', 'Paid promotion'],
              ['A campaign from an ad account', 'Not allowed', 'Sponsored promotion within Turkey'],
              ['Free treatment for an influencer', 'Not allowed', 'Risk of hidden advertising and directing patients'],
              ['Giveaways and gifts', 'Not allowed', 'Explicitly banned'],
              ['“DM for an appointment”', 'Avoid', 'Directs patients to a doctor'],
            ],
          },
          outro: 'Sharing counts too: the regulation holds whoever makes the unlawful promotion and whoever shares it equally responsible.',
        },
        {
          id: 'organik',
          title: 'What can you share without ads?',
          bullets: [
            'Registered specialty, academic title, place and hours of consultation',
            'Preventive health information within your specialty',
            'Who a procedure may not suit, and its possible risks',
            'Details of publications, meetings and lectures',
          ],
          outro: 'All the rules for posts are in [social media rules for doctors](' + SOCIAL + ').',
        },
        {
          id: 'yurtdisi',
          title: 'Can a clinic run Instagram ads abroad?',
          intro: 'Yes, if it is authorised. The ad does not run from the doctor’s account but from a separate account the facility opens for patients abroad.',
          steps: [
            ['Keep the account separate', 'It shows the authorisation certificate and states that health tourism services are offered.'],
            ['Choose the language', 'Turkish is not used.'],
            ['Set the audience by hand', 'Do not select Turkey, and turn off automatic audiences. The regulation requires both.'],
            ['Check Meta’s rules', 'Ads for cosmetic procedures are shown only to people aged 18 or over. The text must not imply that you know about someone’s health problem.'],
            ['Keep records', 'Save screenshots of the settings, the text and the dates.'],
          ],
          outro: 'Setup details are in our [Instagram ads guide](' + I_GUIDE + ').',
        },
        {
          id: 'gecmis',
          title: 'What if you have boosted posts before?',
          intro: 'Open your past ads in Meta’s Ads Manager. Stop anything still running and note the dates and spending. Speak to your lawyer before you delete a post; you may need the record.',
        },
      ],
      faq: [
        ['Do the same rules cover Meta ads on Facebook?', 'Yes. The ban does not depend on the platform. Paid posts on both Facebook and Instagram are advertising.'], ['Is the blue tick advertising?', 'The regulation does not mention paid verification by name. If the package also promises more visibility, it may count as paid promotion; ask your lawyer before you buy it.'],
        ['Is it a problem if a patient tags me?', 'A patient’s own post is different from you sharing it again. Do not move thank-you content to your account.'],
        ['Do Reels follow the same rule?', 'Yes. The format changes, but the rules on content and paid promotion do not.'],
        ['Can a clinic’s account feature a doctor?', 'It can state the doctor’s specialty and title. It cannot use claims of superiority such as “best” or “leading”.'],
      ],
      sources: [RULE_EN, ['Meta: personal attributes policy', M_PERSONAL], ['Meta: health and wellness policy', M_HEALTH]],
      related: { title: 'Related pages', text: NOTE_EN + ' For thank-you posts, see [patient reviews](' + REVIEW + '). For help with your account, see [YouTube and Instagram content](/doktorlar-icin-youtube-instagram-icerik-pazarlamasi).' },
      cta: { title: 'Let us look at your Instagram account', text: 'Send us the account and tell us where you work. We will discuss which posts carry a risk and what to write instead.', button: 'Request a Consultation' },
    },
  },
  {
    path: SOCIAL,
    tr: {
      ...TR, path: SOCIAL,
      serviceName: 'Doktor Sosyal Medya Kuralları',
      title: 'Doktor Sosyal Medya Kuralları: Ne Paylaşılır? | Overseas',
      description: 'Doktor sosyal medya kuralları: hangi gönderi serbest, hangisi yasak, video çekerken neye bakılır? Yayından önce sorulacak yedi soru ve örnekler.',
      h1: 'Doktor sosyal medya kuralları: ne paylaşılabilir?',
      lede: 'Tek bir soru çoğu gönderiyi çözer: Bu paylaşım hastaya bir şey mi öğretiyor, yoksa sizi mi övüyor?',
      answer: {
        title: 'Doktorlar sosyal medyada ne paylaşabilir?',
        text: 'Hekim uzmanlığını, unvanını, hasta kabul yerini ve saatlerini, bilimsel çalışmalarını ve alanındaki koruyucu sağlık bilgisini paylaşabilir. Fiyat, kampanya, çekiliş, üstünlük iddiası, hasta teşekkürü, ameliyat anı görüntüsü ve kanıtlanmamış yöntem paylaşamaz. Gönderiyi ücretle öne çıkaramaz.',
      },
      sections: [
        {
          id: 'ornekler',
          title: 'Aynı konu nasıl yazılırsa sorun olur?',
          table: {
            head: ['Riskli hâli', 'Neden?', 'Daha uygun hâli'],
            rows: [
              ['“Ağrısız implantta 1 numarayız”', 'Üstünlük ve sonuç vaadi', '“İmplant sonrası ağrı neden olur, ne zaman hekime başvurulur?”'],
              ['“Bu haftaya özel muayene”', 'Kampanya', 'Çalışma günleri ve saatleri'],
              ['Hastanın sarılıp teşekkür ettiği video', 'Memnuniyet üzerinden reklam', 'Sık sorulan bir soruya cevap'],
              ['“Yeni cihazımız rakipsiz”', 'Cihaz üstünlüğü ve marka tanıtımı', 'Yöntemin kimlere uygun olmadığı'],
              ['“Saç ekimi uzmanı” unvanı', 'Tescilli uzmanlık değil', 'Diplomadaki uzmanlık adı'],
            ],
          },
        },
        {
          id: 'video',
          title: 'Video ve fotoğraf çekerken neye dikkat edilir?',
          bullets: [
            'Hasta görünüyorsa Ek-1 onam formu alınır; hasta görüntüyü önceden görebilir.',
            'Arkadaki ekran, dosya, isimlik ve bekleme salonu da kontrol edilir.',
            'İşlem veya ameliyat sırasındaki hasta görüntüsü paylaşılmaz.',
            'Hasta görseli olan gönderide yorum, beğeni ve yeniden paylaşım kapatılır.',
            'Yurt içi görsel içerikte yönetmeliğin istediği uyarı cümlesi okunur biçimde yer alır.',
          ],
          outro: 'Uyarı cümlesinin tam metni ve onam ayrıntısı [öncesi ve sonrası fotoğraf](' + PHOTO + ') yazısında.',
        },
        {
          id: 'mesaj',
          title: 'Yorumlara ve mesajlara nasıl cevap verilir?',
          items: [
            ['Kişisel sağlık sorusu', 'Açık alanda teşhis koymayın. “Muayene olmadan bir şey söylemek doğru olmaz” cevabı yeterlidir.'],
            ['Fiyat sorusu', 'Gönderi altında ve hikâyede fiyat yazmayın.'],
            ['Kötü yorum', 'Kişinin hastanız olduğunu doğrulamayın; bu bile sağlık bilgisidir.'],
            ['Toplu mesaj', 'Kişinin bilgisi ve rızası olmadan tanıtım mesajı gönderilemez.'],
          ],
        },
        {
          id: 'kontrol',
          title: 'Yayından önce hangi yedi soru sorulmalı?',
          steps: [
            ['Bilgiyi yetkili hekim mi verdi?', 'Metni ekip yazsa da tıbbi içerik hekimden gelir.'],
            ['Kendi uzmanlık alanınızda mı?', 'Değilse paylaşmayın.'],
            ['Kanıtı var mı?', 'Yerleşik olmayan yöntem anlatılmaz.'],
            ['Kendinizi mi öne çıkarıyor?', 'Adınızı çıkarınca gönderi hâlâ işe yarıyorsa doğru yoldasınız.'],
            ['Fiyat, hediye veya marka var mı?', 'Varsa çıkarın.'],
            ['Hasta tanınıyor mu?', 'Yüz kapalı olsa da ses, dövme, tarih veya yer tanıtabilir.'],
            ['Ücretle yayılacak mı?', 'Hekim hesabında cevap hayır olmalı.'],
          ],
          outro: 'Bu listeyi hesabı yöneten herkesle paylaşın. Gönderiyi başkasının yayımlaması hekimin sorumluluğunu kaldırmaz.',
        },
      ],
      faq: [
        ['Ameliyathaneden canlı yayın yapılabilir mi?', 'Hayır. Ameliyat veya girişim sırasındaki hasta görüntüsü paylaşılamaz.'],
        ['Profilime randevu bağlantısı koyabilir miyim?', 'İletişim bilgisi vermek serbesttir. “Hemen randevu al” gibi çağrı ise yönlendirme sayılabilir. Sade iletişim bilgisi kullanın ve tereddütte avukatınıza sorun.'],
        ['Kullandığım ürünün markasını yazabilir miyim?', 'Hayır. Açık veya örtülü firma, ürün ve marka tanıtımı yapılamaz; bağlantı da verilemez.'],
        ['Özel hayatımı paylaşmam yasak mı?', 'Yönetmelik sağlık alanındaki tanıtımı düzenler. Kişisel paylaşımın içine klinik, işlem veya hasta girerse aynı kurallar uygulanır.'],
      ],
      sources: [RULE_TR],
      related: { title: 'İlgili sayfalar', text: NOTE_TR + ' Ücretli reklam için [doktor Instagram reklamı](' + INSTA + '), konu planı için [içerik takvimi örneği](/blog/doktor-sosyal-medya-icerik-takvimi), hesabı birlikte yürütmek için [doktor marka yönetimi](/doktor-marka-yonetimi) sayfasına bakın.' },
      cta: { title: 'Son on gönderinizi birlikte kontrol edelim', text: 'Hesap adresinizi yazın. Riskli olanları ve yerine ne paylaşılabileceğini konuşalım.', button: 'Ön Görüşme Al' },
    },
    en: {
      ...EN, path: SOCIAL,
      serviceName: 'Social Media Rules for Doctors in Turkey',
      title: 'Social Media Rules for Doctors in Turkey | Overseas',
      description: 'Social media rules for doctors in Turkey: which posts are allowed, which are banned, what to watch for in videos and seven questions before you publish.',
      h1: 'Social media rules for doctors in Turkey',
      lede: 'One question settles most posts: does this teach the patient something, or does it praise you?',
      answer: {
        title: 'What can doctors share on social media?',
        text: 'Doctors may share their specialty, title, place and hours of consultation, scientific work and preventive health information in their field. They may not share prices, campaigns, giveaways, claims of superiority, patient thanks, footage of surgery or unproven methods. They may not pay to promote posts.',
      },
      sections: [
        {
          id: 'ornekler',
          title: 'When does wording turn into a problem?',
          table: {
            head: ['Risky version', 'Why?', 'Better version'],
            rows: [
              ['“Number 1 in painless implants”', 'Superiority and promised results', '“Why does pain occur after an implant, and when should you see a doctor?”'],
              ['“This week only: consultations”', 'A campaign', 'Working days and hours'],
              ['A video of a patient hugging and thanking you', 'Advertising through satisfaction', 'An answer to a common question'],
              ['“Our new device has no rival”', 'Superiority of a device and brand promotion', 'Who the method does not suit'],
              ['The title “hair transplant specialist”', 'Not a registered specialty', 'The specialty on your diploma'],
            ],
          },
        },
        {
          id: 'video',
          title: 'What should you watch for in photos and videos?',
          bullets: [
            'If a patient is visible, use the Annex 1 consent form. The patient may see the images first.',
            'Check screens, files, name badges and the waiting room in the background too.',
            'Do not share images of a patient during a procedure or surgery.',
            'Turn off comments, likes and sharing on posts with patient images.',
            'Visual content within Turkey carries the regulation’s warning sentence in readable form.',
          ],
          outro: 'The full warning sentence and consent details are in [before and after photos](' + PHOTO + ').',
        },
        {
          id: 'mesaj',
          title: 'How should you reply to comments and messages?',
          items: [
            ['A personal health question', 'Do not diagnose in public. “It would not be right to comment without an examination” is enough.'],
            ['A price question', 'Do not write prices under posts or in stories.'],
            ['A bad review', 'Do not confirm that the person was your patient; even that is health information.'],
            ['Bulk messages', 'Promotional messages cannot be sent without the person’s knowledge and consent.'],
          ],
        },
        {
          id: 'kontrol',
          title: 'Which seven questions should you ask before publishing?',
          steps: [
            ['Did an authorised doctor provide the information?', 'The team may write the text, but medical content comes from the doctor.'],
            ['Is it within your specialty?', 'If not, do not post it.'],
            ['Is there evidence?', 'Methods that are not established are left out.'],
            ['Does it put you in the spotlight?', 'If the post is still useful without your name, you are on the right track.'],
            ['Does it include a price, gift or brand?', 'If so, take it out.'],
            ['Could the patient be recognised?', 'Even with the face hidden, a voice, tattoo, date or place can identify someone.'],
            ['Will you pay to spread it?', 'On a doctor’s account, the answer should be no.'],
          ],
          outro: 'Share this list with everyone who runs the account. The doctor remains responsible even if someone else publishes the post.',
        },
      ],
      faq: [
        ['Can I stream live from the operating theatre?', 'No. Images of a patient during surgery or a procedure cannot be shared.'],
        ['Can I add a booking link to my profile?', 'Contact details are allowed. A call such as “Book now” may count as directing patients. Keep contact details plain and ask your lawyer if in doubt.'],
        ['Can I name the brand of a product I use?', 'No. Open or hidden promotion of a company, product or brand is banned, and so are links to them.'],
        ['Is sharing my private life banned?', 'The regulation covers promotion in health care. If a personal post includes your clinic, a procedure or a patient, the same rules apply.'],
      ],
      sources: [RULE_EN],
      related: { title: 'Related pages', text: NOTE_EN + ' For paid ads, see [Instagram ads for doctors](' + INSTA + '). To plan topics, use the [sample content calendar](/blog/doktor-sosyal-medya-icerik-takvimi). For help running your account, see [doctor brand management](/doktor-marka-yonetimi).' },
      cta: { title: 'Let us check your last ten posts', text: 'Send us your account. We will discuss which posts carry a risk and what you could share instead.', button: 'Request a Consultation' },
    },
  },
  {
    path: ABROAD,
    tr: {
      ...TR, path: ABROAD,
      serviceName: 'Doktorlar Yurt Dışına Reklam Verebilir mi?',
      title: 'Doktorlar Yurt Dışına Reklam Verebilir mi? | Overseas',
      description: 'Doktorlar yurt dışına reklam verebilir mi? Hekim, yetki belgeli tesis ve aracı kuruluş farkı, on şart ve muayenehane hekiminin önündeki yollar.',
      h1: 'Doktorlar yurt dışına reklam verebilir mi?',
      lede: 'Türkiye’yi hedeflemeden çıkarmak yetmez. Asıl soru, reklamı verenin yetki belgesi olup olmadığıdır.',
      answer: {
        title: 'Doktor yurt dışına reklam verebilir mi?',
        text: 'Hekim kendi adına veremez. Yönetmeliğin 8. maddesi yurt dışına sponsorlu tanıtımı, Sağlık Bakanlığı’ndan uluslararası sağlık turizmi yetki belgesi almış sağlık tesislerine ve aracı kuruluşlara tanır. Yetkili bir tesiste çalışan hekim, tesisin yurt dışı kampanyasında ve sitesinde yer alabilir; reklamı veren yine tesistir.',
      },
      sections: [
        {
          id: 'durum',
          title: 'Hangi durumdasınız?',
          table: {
            head: ['Durumunuz', 'Yurt dışına reklam', 'Sıradaki adım'],
            rows: [
              ['Yetkili hastane veya klinikte çalışıyorum', 'Tesis verir', 'Tesisin yurt dışı sitesindeki hekim sayfanızı tamamlatın'],
              ['Kendi kliniğim var, yetki belgesi yok', 'Hayır', 'Belge şartlarını inceleyin'],
              ['Kendi kliniğim var, yetki belgesi var', 'Klinik verir', 'Aşağıdaki on şartı kontrol edin'],
              ['Muayenehanem var', 'Belge olmadan hayır', 'Belge alıp alamayacağınızı il sağlık müdürlüğüne sorun'],
              ['Aracı kuruluşla çalışıyorum', 'Kuruluş kendi hizmetiyle sınırlı verir', 'Protokolü ve metinleri isteyip okuyun'],
            ],
          },
          outro: 'Belgenin şartları [sağlık turizmi yetki belgesi](/saglik-turizmi-yetki-belgesi) sayfasında.',
        },
        {
          id: 'sartlar',
          title: 'Yetkili kuruluşun uyması gereken on şart nedir?',
          steps: [
            ['Ayrı mecra', 'Yurt dışı için ayrı site veya sosyal medya hesabı.'],
            ['Açık beyan', 'Sağlık turizmi kapsamında hizmet verildiği yazılır.'],
            ['Belge', 'Yetki belgesi sitede veya hesapta yayımlanır.'],
            ['Dil', 'Türkçe dışındaki resmî diller.'],
            ['Hedef', 'Yurt içi seçilmez, otomatik hedef kitle kapatılır.'],
            ['Talep', 'Türkiye’de yaşayan kişilerde talep oluşturulmaz.'],
            ['Logo', 'Sağlık tesisi HealthTürkiye logosunu bütün mecralarda kullanır.'],
            ['Ad', 'Tesisin adı ve alan adı ruhsatla; aracının alan adı ticari unvan veya işletme adıyla uyumlu olur.'],
            ['Hasta içeriği', 'Hikâye ve yorum yalnız sağlık tesisinin yurt dışı mecrasında, belgelenmiş rızayla.'],
            ['Yöntem', 'Türkiye’de yasak veya izni olmayan işlem tanıtılmaz.'],
          ],
          outro: 'Bu maddede yazmayan konularda yönetmeliğin genel kuralları yurt dışında da geçerlidir. Örneğin üstünlük iddiası serbest kalmaz.',
        },
        {
          id: 'hedef-ulke',
          title: 'Hedef ülkenin kuralı da geçerli mi?',
          intro: 'Evet, ayrıca kontrol edilir. Örneğin Almanya’da sağlık reklamına özel bir yasa vardır. Türkiye’de serbest olan indirim duyurusu veya hasta görseli orada sorun olabilir.',
          bullets: [
            '[Almanya için Google Ads rehberi](/blog/almanya-saglik-turizmi-google-ads-rehberi)',
            '[Almanya’da reklam dili](/blog/almanyada-turkce-ve-almanca-saglik-reklami)',
          ],
          outro: 'Google ve Meta’nın kendi sağlık politikaları üçüncü kontroldür.',
        },
        {
          id: 'hekim-yolu',
          title: 'Hekim reklam vermeden yabancı hastaya nasıl ulaşır?', outro: 'Türkiye’deki hastaya dönük kurallar ayrıdır: [doktorlar Google Ads verebilir mi](/blog/doktor-google-ads-verebilir-mi) ve [doktor Instagram reklamı](/blog/doktor-instagram-reklami-verebilir-mi).',
          items: [
            ['Tesisin sayfası', 'Uzmanlık, konuştuğunuz diller ve yayınlar hedef dilde tamamlanır.'],
            ['Mesleki ağ', 'Yabancı meslektaşlarla [LinkedIn](/doktorlar-icin-linkedin-pazarlamasi) ve kongrelerde iletişim kurulur.'],
            ['Ücretsiz bilgi', 'Kendi sitenizde uzmanlık alanınıza ait yabancı dilde bilgilendirme yazısı. Genel tanıtım ilkeleri burada da geçerlidir.'],
          ],
        },
      ],
      faq: [
        ['Yurt dışında şirket kurup oradan reklam versem olur mu?', 'Hizmet Türkiye’de veriliyorsa bunu çözüm saymayın. Sorumluluk hizmeti veren hekim ve tesis için sürebilir; avukatınıza danışın.'],
        ['Almanya’daki Türklere Türkçe reklam verilebilir mi?', 'Sponsorlu tanıtım izni Türkçe dışındaki diller içindir. Hedef kişinin yurt dışında yaşaması bunu değiştirmez.'],
        ['Belge başvurusu sürerken reklam başlatılabilir mi?', 'Hayır. İstisna, belge verilmiş kuruluşlar içindir.'],
        ['Reklam faturası kimin adına olmalı?', 'Yönetmelik fatura için ayrı bir kural yazmaz. Reklam hesabını ve ödemeyi yetkili kuruluşun adına tutmak, reklamı kimin verdiğini açık gösterir.'],
      ],
      sources: [RULE_TR, AUTH_TR],
      related: { title: 'İlgili sayfalar', text: NOTE_TR + ' Yetkili kuruluş için reklam adımları [sağlık turizmi reklamı nasıl verilir](/saglik-turizmi-reklami-nasil-verilir) sayfasında.' },
      cta: { title: 'Yurt dışına reklam verebilecek durumda mısınız?', text: 'Kurum türünüzü, belge durumunuzu ve hedef ülkeyi yazın. Eksikleri birlikte sıralayalım.', button: 'Ön Görüşme Al' },
    },
    en: {
      ...EN, path: ABROAD,
      serviceName: 'Can Doctors in Turkey Advertise Abroad?',
      title: 'Can Doctors in Turkey Advertise Abroad? | Overseas',
      description: 'Can doctors in Turkey advertise abroad? How doctors, authorised facilities and facilitators differ, ten conditions and the options for a private practice.',
      h1: 'Can doctors in Turkey advertise abroad?',
      lede: 'Leaving Turkey out of your targeting is not enough. What matters is whether the advertiser is authorised.',
      answer: {
        title: 'Can a doctor advertise abroad?',
        text: 'Not in their own name. Article 8 of the regulation gives sponsored promotion abroad to health facilities and facilitators authorised by the Ministry of Health for international health tourism. A doctor at an authorised facility may appear on its site and in its campaigns abroad, but the facility is the advertiser.',
      },
      sections: [
        {
          id: 'durum',
          title: 'Which situation are you in?',
          table: {
            head: ['Your situation', 'Ads abroad', 'Next step'],
            rows: [
              ['I work at an authorised hospital or clinic', 'The facility runs them', 'Have your doctor page on its international site completed'],
              ['I own a clinic without the authorisation', 'No', 'Review the requirements'],
              ['I own an authorised clinic', 'The clinic runs them', 'Check the ten conditions below'],
              ['I have a private practice', 'Not without the authorisation', 'Ask the provincial health directorate whether you can obtain it'],
              ['I work with a facilitator', 'It may, limited to its own services', 'Ask for the protocol and texts, and read them'],
            ],
          },
          outro: 'The requirements are on our [health tourism authorisation](/saglik-turizmi-yetki-belgesi) page.',
        },
        {
          id: 'sartlar',
          title: 'Which ten conditions apply to authorised organisations?',
          steps: [
            ['Separate channel', 'A separate website or social media account for abroad.'],
            ['Clear statement', 'It says that services are offered under health tourism.'],
            ['Certificate', 'The authorisation is published on the site or account.'],
            ['Language', 'Official languages other than Turkish.'],
            ['Targeting', 'Turkey is not selected and automatic audiences are turned off.'],
            ['Demand', 'No demand is created among people living in Turkey.'],
            ['Logo', 'Health facilities use the HealthTürkiye logo in every channel.'],
            ['Name', 'A facility’s name and domain match its licence; a facilitator’s domain matches its trade or business name.'],
            ['Patient content', 'Stories and reviews appear only in the health facility’s channel for abroad, with documented consent.'],
            ['Method', 'Procedures banned or not permitted in Turkey are not promoted.'],
          ],
          outro: 'Where the article is silent, the regulation’s general rules apply abroad as well. Claims of superiority, for example, are still not allowed.',
        },
        {
          id: 'hedef-ulke',
          title: 'Do the target country’s rules apply too?',
          intro: 'Yes, and you need to check them separately. Germany, for example, has its own law on health advertising. A discount or patient image permitted in Turkey may cause problems there.',
          bullets: [
            '[Google Ads guide for Germany](/blog/almanya-saglik-turizmi-google-ads-rehberi)',
            '[Which language to advertise in, in Germany](/blog/almanyada-turkce-ve-almanca-saglik-reklami)',
          ],
          outro: 'The health policies of Google and Meta are a third check.',
        },
        {
          id: 'hekim-yolu',
          title: 'How can a doctor reach patients abroad without ads?', outro: 'Rules for patients in Türkiye are separate: see [Google Ads for doctors](/blog/doktor-google-ads-verebilir-mi) and [Instagram ads for doctors](/blog/doktor-instagram-reklami-verebilir-mi).',
          items: [
            ['The facility’s page', 'Complete your specialty, languages and publications in the patient’s language.'],
            ['Professional network', 'Meet colleagues abroad on [LinkedIn](/doktorlar-icin-linkedin-pazarlamasi) and at congresses.'],
            ['Free information', 'Informative articles in another language on your own site, within your specialty. The general rules apply here too.'],
          ],
        },
      ],
      faq: [
        ['Could I set up a company abroad and advertise from there?', 'If the service is provided in Turkey, do not treat this as a solution. The doctor and facility may still be responsible; consult your lawyer.'],
        ['Can I advertise in Turkish to Turks in Germany?', 'The permission for sponsored promotion covers languages other than Turkish. It makes no difference that the person lives abroad.'],
        ['Can I start ads while my application is pending?', 'No. The exception is for organisations that already hold the authorisation.'],
        ['Whose name should be on the ad invoice?', 'The regulation has no separate rule on invoices. Keeping the ad account and payment in the authorised organisation’s name makes it clear who is advertising.'],
      ],
      sources: [RULE_EN, AUTH_EN],
      related: { title: 'Related pages', text: NOTE_EN + ' Steps for authorised organisations are in [how to advertise health tourism](/saglik-turizmi-reklami-nasil-verilir).' },
      cta: { title: 'Are you in a position to advertise abroad?', text: 'Tell us your type of facility, its authorisation status and your target country. We will list what is missing.', button: 'Request a Consultation' },
    },
  },
  {
    path: PHOTO,
    tr: {
      ...TR, path: PHOTO,
      serviceName: 'Doktor Öncesi Sonrası Fotoğraf Paylaşabilir mi?',
      title: 'Doktor Öncesi Sonrası Fotoğraf Paylaşabilir mi?',
      description: 'Doktor öncesi sonrası fotoğraf paylaşabilir mi? Onam formu, çekim kuralı, zorunlu uyarı cümlesi, kapatılacak ayarlar ve yurt dışı farkı.',
      h1: 'Doktor öncesi sonrası fotoğraf paylaşabilir mi?',
      lede: 'Paylaşabilir, ama hastanın “olur” demesi yetmez. Çekimden yorum ayarına kadar her adımın kuralı var.',
      answer: {
        title: 'Öncesi sonrası fotoğraf paylaşmak yasak mı?',
        text: 'Tamamen yasak değildir. Hastanın Ek-1 formuyla açık rızası alınır, iki kare aynı ortam ve teknik şartlarda çekilir, işlem ve çekim tarihleri yazılır. Görsel düzeltilmez, yorum, beğeni ve yeniden paylaşım kapatılır, zorunlu uyarı cümlesi eklenir. Gönderi yurt içinde ücretle yayımlanamaz.',
      },
      sections: [
        {
          id: 'adimlar',
          title: 'Paylaşmadan önce hangi adımlar tamamlanmalı?',
          steps: [
            ['Hastaya anlatın', 'İzin vermezse tedavisinin ve ücretinin değişmeyeceğini söylemek zorunludur.'],
            ['Ek-1 formunu alın', 'Yazılı veya elektronik olabilir. Formdaki onay, kimliğin gizli tutulması şartıyla verilir. Çocuk veya kısıtlı hastada veli ya da vasi imzalar.'],
            ['Aynı şartlarda çekin', 'Işık, açı, mesafe ve arka plan iki karede aynı olur. Yanıltıcı makyaj kullanılmaz.'],
            ['Düzeltme yapmayın', 'Filtre, rötuş ve yapay zekâ ile değişiklik yok.'],
            ['Bilgileri yazın', 'İşlem tarihi, iki çekimin tarihi ve görselin size ait gerçek hastaya mı ait yoksa alıntı mı olduğu.'],
            ['Hastaya gösterin', 'Hastanın görseli yayından önce görme hakkı vardır.'],
            ['Etkileşimi kapatın', 'Yorum, beğeni ve yeniden paylaşım. Platform bunlardan birini kapattırmıyorsa o platformda yayımlamadan önce avukatınıza sorun.'],
          ],
        },
        {
          id: 'uyari',
          title: 'Zorunlu uyarı cümlesi nedir?',
          intro: 'Yurt içi görsel içerikte şu cümle kolay okunur biçimde yer alır:',
          bullets: ['“Her cerrahi veya girişimsel işlemde sonuçlar kişiden kişiye değişiklik gösterebilir. İşlem öncesinde hekiminizden detaylı görüş almanız önerilir.”'],
          outro: 'Cümleyi yalnız açıklamaya değil, görselin üzerine de okunur boyutta koymak daha güvenlidir.',
        },
        {
          id: 'yasak',
          title: 'Hangi görsel rıza olsa da paylaşılamaz?',
          table: {
            head: ['Görsel', 'Kural'],
            rows: [
              ['Ameliyat veya girişim sırasındaki hasta', 'Paylaşılamaz'],
              ['Genel ahlaka aykırı biçimde mahrem bölge', 'Paylaşılamaz'],
              ['İşlemle ilgisi olmayan bölge veya görüntü', 'Görsele eklenemez'],
              ['Teşekkür veya memnuniyet üzerinden reklam', 'Paylaşılamaz'],
              ['İndirim veya hediye karşılığı alınan izin', 'Karşılık verilemez'],
              ['Ücretle öne çıkarılan görsel', 'Yurt içinde yayımlanamaz'],
            ],
          },
        },
        {
          id: 'yurtdisi',
          title: 'Yurt dışına yönelik hesapta ne değişir?',
          intro: 'Yetki belgeli sağlık tesisi, yurt dışı için açtığı ayrı site veya hesapta görsel içeriği Türkçe dışındaki dillerde sponsorlu yayımlayabilir. Hedef yurt dışı seçilir ve otomatik hedef kitle kapatılır. Onam ve doğru çekim kuralları burada da aranır.',
          outro: 'Bu izin hekimin kişisel hesabını kapsamaz. Hedef ülke de öncesi sonrası görseli yasaklıyor olabilir; [Almanya rehberinde](/blog/almanya-saglik-turizmi-google-ads-rehberi) bir örneği var.',
        },
        {
          id: 'geri-cekme',
          title: 'Hasta iznini geri çekerse ne yapılır?',
          intro: 'Hasta izni istediği zaman, gerekçe göstermeden geri çekebilir. Talep hemen işleme alınır.',
          bullets: [
            'Gönderiyi bütün hesaplardan ve siteden kaldırın.',
            'Basılı ve arşivdeki kopyaları listeleyin.',
            'Aynı görseli paylaşan ajans veya klinikten de kaldırmasını isteyin.',
            'Talep ve kaldırma tarihini kaydedip hastaya bildirin.',
          ],
          outro: 'Bunu kolaylaştırmak için her görselin yanında form tarihi ve yayımlandığı adresler yazan bir liste tutun.',
        },
      ],
      faq: [
        ['Hastanın yüzünü kapatmak yeterli mi?', 'Hayır. Kimliği gizlemek zaten formun şartıdır, tek başına yetmez. Hasta görseli olduğu sürece rıza ve diğer kurallar aranır. Kişi dövme, iz veya sesten de tanınabilir.'],
        ['Başka hekimin görselini kullanabilir miyim?', 'Alıntı olduğunu ve kaynağını yazmak zorunludur. Kendi işleminiz gibi gösteremezsiniz; görsel sahibinin izni de gerekir.'],
        ['Yapay zekâ ile örnek sonuç görseli üretebilir miyim?', 'Gerçek hasta sonucu gibi sunmayın. Yanıltıcı görsel yasaktır.'],
        ['Hasta görseli paylaşırsa ben de paylaşabilir miyim?', 'Hastanın kendi paylaşımı size izin vermez. Yeniden paylaşırsanız bütün kurallar sizin için geçerli olur.'],
      ],
      sources: [RULE_TR],
      related: { title: 'İlgili sayfalar', text: NOTE_TR + ' Yorum ve teşekkür için [hasta yorumu kuralları](' + REVIEW + '), diğer paylaşımlar için [doktor sosyal medya kuralları](' + SOCIAL + ') yazısına bakın.' },
      cta: { title: 'Görsel arşiviniz kurala uyuyor mu?', text: 'Hesap adresinizi ve kurum türünüzü yazın; hasta fotoğrafı göndermeyin. Kontrolün nasıl yapılacağını konuşalım.', button: 'Ön Görüşme Al' },
    },
    en: {
      ...EN, path: PHOTO,
      serviceName: 'Can Doctors in Turkey Share Before and After Photos?',
      title: 'Before and After Photos: Rules for Doctors in Turkey',
      description: 'Can doctors in Turkey share before and after photos? The consent form, how to take them, the required warning, settings to turn off and rules abroad.',
      h1: 'Can doctors in Turkey share before and after photos?',
      lede: 'Yes, but the patient saying “fine” is not enough. Every step has a rule, from taking the photo to the comment settings.',
      answer: {
        title: 'Are before and after photos banned?',
        text: 'Not completely. The patient gives explicit consent on the Annex 1 form, both photos are taken in the same setting and technical conditions, and the dates are stated. Images are not retouched, comments, likes and sharing are turned off, and the required warning is added. Within Turkey, the post cannot be paid for.',
      },
      sections: [
        {
          id: 'adimlar',
          title: 'Which steps come before publishing?',
          steps: [
            ['Explain it to the patient', 'You must tell them that refusing will not change their treatment or its price.'],
            ['Get the Annex 1 form', 'It can be on paper or electronic. The consent on it depends on keeping the patient’s identity confidential. For a child or a person under guardianship, the parent or guardian signs.'],
            ['Use the same conditions', 'Light, angle, distance and background match in both photos. No misleading make-up.'],
            ['Do not edit', 'No filters, retouching or changes made with AI.'],
            ['State the details', 'The date of the procedure, the dates of both photos, and whether the image shows your own real patient or is quoted.'],
            ['Show the patient', 'Patients have the right to see the image before it is published.'],
            ['Turn off interaction', 'Comments, likes and sharing. If a platform does not let you turn one of them off, ask your lawyer before posting there.'],
          ],
        },
        {
          id: 'uyari',
          title: 'What is the required warning?',
          intro: 'Visual content within Turkey must carry a set sentence in Turkish that is easy to read. In English, it means:',
          bullets: ['“Results of any surgical or interventional procedure may vary from person to person. You are advised to obtain a detailed opinion from your doctor before the procedure.”'],
          outro: 'Use the official Turkish wording, which appears on the Turkish version of this page. It is safer to put it on the image itself as well as in the caption.',
        },
        {
          id: 'yasak',
          title: 'Which images cannot be shared even with consent?',
          table: {
            head: ['Image', 'Rule'],
            rows: [
              ['A patient during surgery or a procedure', 'Cannot be shared'],
              ['Intimate areas shown against public decency', 'Cannot be shared'],
              ['Body areas or images unrelated to the procedure', 'Cannot be included'],
              ['Advertising through thanks or satisfaction', 'Cannot be shared'],
              ['Consent given in return for a discount or gift', 'Nothing may be given in return'],
              ['Images promoted for a fee', 'Cannot be published within Turkey'],
            ],
          },
        },
        {
          id: 'yurtdisi',
          title: 'What changes on an account aimed abroad?',
          intro: 'An authorised health facility may publish sponsored images in languages other than Turkish on the separate site or account it opens for abroad. The audience is set outside Turkey and automatic audiences are turned off. Consent and honest photography are still required.',
          outro: 'This does not cover a doctor’s personal account. The target country may also ban before and after images; our [guide to Germany](/blog/almanya-saglik-turizmi-google-ads-rehberi) has an example.',
        },
        {
          id: 'geri-cekme',
          title: 'What if the patient withdraws consent?',
          intro: 'Patients can withdraw consent at any time without giving a reason. The request must be handled immediately.',
          bullets: [
            'Remove the post from every account and the website.',
            'List printed and archived copies.',
            'Ask any agency or clinic that shared the image to remove it too.',
            'Record the dates of the request and removal, and tell the patient.',
          ],
          outro: 'To make this easier, keep a list with the date of the form and every address where each image was published.',
        },
      ],
      faq: [
        ['Is hiding the patient’s face enough?', 'No. The form already requires confidentiality, and that alone is not enough. As long as the image shows a patient, consent and the other rules apply. A tattoo, scar or voice can also identify someone.'],
        ['Can I use another doctor’s image?', 'You must state that it is quoted and name the source. You cannot present it as your own work, and you need permission from its owner.'],
        ['Can I create example results with AI?', 'Do not present them as real patient results. Misleading images are banned.'],
        ['If the patient posts the photo, can I share it?', 'The patient’s own post does not give you permission. If you share it, all the rules apply to you.'],
      ],
      sources: [RULE_EN],
      related: { title: 'Related pages', text: NOTE_EN + ' For reviews and thanks, see [patient reviews](' + REVIEW + '). For other posts, see [social media rules for doctors](' + SOCIAL + ').' },
      cta: { title: 'Does your image archive follow the rules?', text: 'Send us your account and tell us where you work, but no patient photos. We will discuss how to check it.', button: 'Request a Consultation' },
    },
  },
];
