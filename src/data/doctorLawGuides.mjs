// CNT-12 mevzuat yazıları: üç blog rehberi (D16, L01, L04) ve iki kök sayfa (/doktor-reklam-yonetmeligi, /doktor-reklam-cezasi).
// Dayanak: 33075 sayılı Resmî Gazete (12.11.2025) madde 4–13 ile Ek-1, Ek-2, Ek-3; 32882 sayılı Resmî Gazete (26.04.2025) madde 5 ve 13. 25.12.2026'da okundu.
// 1219 ve 3359 sayılı kanunların güncel metnine ulaşılamadığı için bu kanunlardaki tutarlar yazılmadı.

const RULE = 'https://www.resmigazete.gov.tr/eskiler/2025/11/20251112-2.htm';
const FORMS = 'https://www.resmigazete.gov.tr/eskiler/2025/11/20251112-2-1.pdf';
const AUTH = 'https://www.resmigazete.gov.tr/eskiler/2025/04/20250426-2.htm';
const G_HEALTH = 'https://support.google.com/adspolicy/answer/176031';
const M_HEALTH = 'https://transparency.meta.com/policies/ad-standards/restricted-goods-services/health-wellness/';

const REVIEW = '/blog/doktor-hasta-yorumu-paylasabilir-mi';
const TOURISM = '/blog/saglik-turizmi-reklam-mevzuati-2026';
const BAN = '/blog/doktor-reklam-yasagi-2026';
const TEXT = '/doktor-reklam-yonetmeligi';
const FINE = '/doktor-reklam-cezasi';
const ADS = '/blog/doktor-google-ads-verebilir-mi';
const INSTA = '/blog/doktor-instagram-reklami-verebilir-mi';
const SOCIAL = '/blog/doktor-sosyal-medya-kurallari';
const ABROAD = '/blog/doktor-yurt-disina-reklam-verebilir-mi';
const PHOTO = '/blog/doktor-oncesi-sonrasi-fotograf';
const FREE = '/blog/reklam-vermeden-doktor-googleda-nasil-gorunur';
const CERT = '/saglik-turizmi-yetki-belgesi';
const HOWTO = '/saglik-turizmi-reklami-nasil-verilir';

const TR = { guide: true, hasEnglish: true, lang: 'tr', serviceCategory: 'Rehber', updated: '2026-12-25', faqTitle: 'Sık sorulan sorular', sourcesTitle: 'Kaynaklar' };
const EN = { guide: true, hasEnglish: true, lang: 'en', serviceCategory: 'Guide', updated: '2026-12-25', faqTitle: 'Frequently asked questions', sourcesTitle: 'Sources' };
const RULE_TR = ['Resmî Gazete 33075: Sağlık Hizmetlerinde Tanıtım ve Bilgilendirme Yönetmeliği', RULE];
const RULE_EN = ['Official Gazette 33075: regulation on health promotion and information (Turkish)', RULE];
const RATE = 'https://www.resmigazete.gov.tr/eskiler/2026/11/20261124-3.htm';
const FORMS_TR = ['Yönetmeliğin ekleri: onam formu, yaptırım formu, taahhütname (PDF)', FORMS];
const FORMS_EN = ['Annexes: consent form, sanctions form, undertaking (Turkish, PDF)', FORMS];
const AUTH_TR = ['Resmî Gazete 32882: Uluslararası Sağlık Turizmi ve Turistin Sağlığı Yönetmeliği', AUTH];
const AUTH_EN = ['Official Gazette 32882: regulation on international health tourism (Turkish)', AUTH];
const NOTE_TR = 'Bu yazı hukuki görüş değildir; karar vermeden önce avukatınıza danışın.';
const NOTE_EN = 'This article is not legal advice; consult your lawyer before you decide.';

export const DOCTOR_LAW_GUIDES = [
  {
    path: REVIEW,
    tr: {
      ...TR, guide: true, path: REVIEW,
      serviceName: 'Doktor Hasta Yorumu Paylaşabilir mi?',
      title: 'Doktor Hasta Yorumu Paylaşabilir mi? | Overseas',
      description: 'Doktor hasta yorumu paylaşabilir mi? Teşekkür mesajı, Google yorumu ve videoda yurt içi yasağı, yurt dışı istisnası ve yoruma cevap verme kuralı.',
      h1: 'Doktorlar hasta yorumlarını paylaşabilir mi?',
      lede: 'Hastanızın teşekkür etmesi serbest. O teşekkürü sizin tanıtım için kullanmanız yasak.',
      answer: {
        title: 'Doktor hasta yorumu paylaşabilir mi?',
        text: 'Hayır. Yönetmelik, hasta veya yakınının teşekkür ve memnuniyet ifadesinin reklam niteliğinde paylaşılmasını yasaklar. Hastanın izin vermesi bunu değiştirmez. Tek istisna, yetki belgeli sağlık tesisinin yurt dışına yönelik ayrı sitesi veya hesabıdır; orada belgelenmiş açık rızayla hasta yorumuna yer verilebilir.',
      },
      sections: [
        {
          id: 'durumlar',
          title: 'Hangi yorum paylaşımı sorun olur?',
          table: {
            head: ['Durum', 'Hekim hesabında', 'Neden?'],
            rows: [
              ['WhatsApp teşekkürünün ekran görüntüsü', 'Paylaşılmaz', 'Memnuniyet üzerinden reklam'],
              ['Hastanın hikâyesini yeniden paylaşma', 'Paylaşılmaz', 'Başka mecrada yayımlanmış olması kuralı değiştirmez'],
              ['Google yorumunu siteye ekleme', 'Eklenmez', 'Yorum sizin tanıtımınıza dönüşür'],
              ['Adı silinmiş teşekkür mesajı', 'Paylaşılmaz', 'Sorun yalnız kimlik değil, övgünün kendisi'],
              ['Hastanın kendi hesabında yazması', 'Hastanın paylaşımı', 'Siz istemediyseniz ve yaymıyorsanız'],
            ],
          },
          outro: 'Yönetmelik aykırı içeriği paylaşanı da sorumlu tutar. Klinik hesabının veya ajansın paylaşması çözüm değildir.',
        },
        {
          id: 'riza',
          title: 'Hastanın yazılı izni neden yetmez?',
          intro: 'İzin ile reklam yasağı iki ayrı konudur. Açık rıza, kişisel sağlık bilgisinin kullanılmasına yöneliktir. Reklam yasağı ise hekimin ne yayımlayabileceğini belirler.',
          bullets: [
            'Bir kişinin sizin hastanız olduğu bilgisi bile sağlık bilgisidir.',
            'Yorum karşılığında indirim, hediye veya ücretsiz kontrol teklif etmeyin.',
            'Hastaya hazır yorum metni vermeyin.',
          ],
        },
        {
          id: 'google',
          title: 'Google’daki hasta yorumlarına ne yapılır?',
          intro: 'Google işletme kaydında yorumları hasta yazar; siz yayımlamış olmazsınız. Dikkat edilecek yer cevabınızdır.',
          table: {
            head: ['Yorum', 'Verilebilecek cevap'],
            rows: [
              ['Olumlu yorum', '“Zaman ayırıp yazdığınız için teşekkür ederiz.”'],
              ['Olumsuz yorum', '“Görüşünüzü önemsiyoruz. Konuşmak için kliniğimizi arayabilirsiniz.”'],
              ['Tedavi ayrıntısı içeren yorum', '“Sağlık bilgilerini burada konuşmamız doğru olmaz.”'],
            ],
          },
          outro: 'Hiçbir cevapta kişinin tedavi gördüğünü doğrulamayın. Yorum gerçek dışıysa Google’a bildirin.',
        },
        {
          id: 'yurtdisi',
          title: 'Sağlık turizminde hasta yorumu ne zaman kullanılabilir?',
          intro: 'İstisna yönetmeliğin 8. maddesindedir ve sağlık tesisine tanınmıştır. Şu şartların hepsi aranır:',
          steps: [
            ['Yetki belgesi', 'Tesisin uluslararası sağlık turizmi yetki belgesi vardır.'],
            ['Ayrı mecra', 'Yorum, yurt dışı için açılmış sitede veya hesapta durur.'],
            ['Belgelenmiş rıza', 'Hastanın açık rızası alınır ve saklanır.'],
            ['Mahremiyet', 'Hasta hakları ve genel ahlak kurallarına uyulur.'],
            ['Doğru hedef', 'İçerik Türkiye’de yaşayanlara yönelmez.'],
          ],
          outro: 'Madde bu izni aracı kuruluş için ayrıca yazmaz. Aracı kuruluş hasta yorumu kullanmadan önce avukatına danışmalıdır. Hedef ülkenin kuralı da ayrıca geçerlidir.',
        },
        {
          id: 'yerine',
          title: 'Yorum kullanmadan güven nasıl verilir?',
          items: [
            ['Doğrulanabilir bilgi', 'Tescilli uzmanlık, eğitim, yayın ve çalıştığınız kurum.'],
            ['Açık süreç', 'İlk muayenede ne olur, kontrol ne zaman yapılır, kime ulaşılır.'],
            ['Dürüst sınır', 'İşlemin kimlere uygun olmadığı ve olası riskleri.'],
          ],
          outro: 'Bunların sayfada nasıl yazılacağı [reklam vermeden Google’da görünme](' + FREE + ') yazısında.',
        },
      ],
      faq: [
        ['Eski teşekkür paylaşımlarımı silmeli miyim?', 'Yayında kalan paylaşım risk oluşturur. Kaldırmadan önce tarihini ve görüntüsünü kaydedin, avukatınıza danışın.'],
        ['Hastadan Google’a yorum yazmasını isteyebilir miyim?', 'Yönetmelikte buna özel bir madde yoktur; ancak yönlendirme ve özendirme yasakları geçerlidir. Karşılık önermeyin ve övgü istemeyin.'],
        ['Yüzde 98 memnuniyet yazabilir miyim?', 'Yazmayın. Hem memnuniyet üzerinden tanıtım hem de istatistiğin yanıltıcı sunulması riski vardır.'],
        ['Hasta teşekkür videosunda yüzünü göstermezse olur mu?', 'Hayır. Yönetmelik teşekkür ve memnuniyet üzerinden reklam niteliğinde görsel paylaşımı da yasaklar.'],
      ],
      sources: [RULE_TR],
      related: { title: 'İlgili sayfalar', text: NOTE_TR + ' Hasta fotoğrafı için [öncesi ve sonrası kuralları](' + PHOTO + '), hekimin genel görünürlüğü için [doktor marka yönetimi](/doktor-marka-yonetimi) sayfasına bakın.' },
      cta: { title: 'Sitenizdeki yorumlar kurala uyuyor mu?', text: 'Site ve hesap adresinizi yazın. Hangi içeriğin kalkması gerektiğini, yerine ne konacağını konuşalım.', button: 'Ön Görüşme Al' },
    },
    en: {
      ...EN, guide: true, path: REVIEW,
      serviceName: 'Can Doctors in Turkey Share Patient Reviews?',
      title: 'Can Doctors in Turkey Share Patient Reviews?',
      description: 'Can doctors in Turkey share patient reviews? Thank-you messages, Google reviews and videos: the domestic ban, the exception abroad and how to reply.',
      h1: 'Can doctors in Turkey share patient reviews?',
      lede: 'Your patient is free to thank you. You are not free to use those thanks as promotion.',
      answer: {
        title: 'Can a doctor share a patient review?',
        text: 'No. The regulation bans sharing thanks or satisfaction from patients or their relatives as advertising. The patient’s permission does not change this. The one exception is the separate site or account that an authorised health facility runs for patients abroad, where reviews may appear with documented explicit consent.',
      },
      sections: [
        {
          id: 'durumlar',
          title: 'Which ways of sharing reviews are a problem?',
          table: {
            head: ['Situation', 'On a doctor’s account', 'Why?'],
            rows: [
              ['Screenshot of a thank-you message', 'Do not share', 'Advertising through satisfaction'],
              ['Resharing a patient’s story', 'Do not share', 'Having appeared elsewhere does not change the rule'],
              ['Adding a Google review to your site', 'Do not add', 'The review becomes your promotion'],
              ['A thank-you message with the name removed', 'Do not share', 'The problem is the praise, not only the identity'],
              ['A patient posting on their own account', 'The patient’s post', 'If you did not ask for it and do not spread it'],
            ],
          },
          outro: 'The regulation also holds whoever shares unlawful content responsible. Posting it from the clinic’s or agency’s account is not a solution.',
        },
        {
          id: 'riza',
          title: 'Why is written permission not enough?',
          intro: 'Consent and the advertising ban are separate matters. Explicit consent covers the use of personal health information. The ban decides what a doctor may publish.',
          bullets: [
            'Even the fact that someone is your patient is health information.',
            'Do not offer a discount, gift or free check-up in return for a review.',
            'Do not give patients a ready-made review.',
          ],
        },
        {
          id: 'google',
          title: 'What should you do about Google reviews?',
          intro: 'Patients write the reviews on your Google listing, so you are not the one publishing them. What needs care is your reply.',
          table: {
            head: ['Review', 'A suitable reply'],
            rows: [
              ['Positive', '“Thank you for taking the time to write.”'],
              ['Negative', '“Your view matters to us. Please call the clinic so we can talk.”'],
              ['Contains treatment details', '“It would not be right for us to discuss health information here.”'],
            ],
          },
          outro: 'Never confirm in a reply that the person was treated. If a review is untrue, report it to Google.',
        },
        {
          id: 'yurtdisi',
          title: 'When can health tourism use patient reviews?',
          intro: 'The exception is in article 8 of the regulation and is given to health facilities. All of these conditions apply:',
          steps: [
            ['Authorisation', 'The facility holds the international health tourism authorisation.'],
            ['Separate channel', 'The review appears on a site or account made for abroad.'],
            ['Documented consent', 'The patient’s explicit consent is obtained and kept.'],
            ['Privacy', 'Patient rights and public decency are respected.'],
            ['Right audience', 'The content is not aimed at people living in Turkey.'],
          ],
          outro: 'The article does not separately grant this to facilitators, so they should ask a lawyer before using reviews. The target country’s rules apply as well.',
        },
        {
          id: 'yerine',
          title: 'How can you build trust without reviews?',
          items: [
            ['Verifiable facts', 'Registered specialty, education, publications and where you work.'],
            ['A clear process', 'What happens at the first visit, when check-ups take place and whom to contact.'],
            ['Honest limits', 'Who the procedure does not suit, and its possible risks.'],
          ],
          outro: 'Our article on [appearing on Google without ads](' + FREE + ') shows how to write these on a page.',
        },
      ],
      faq: [
        ['Should I delete old thank-you posts?', 'Posts that stay online carry a risk. Record the date and take a copy before removing them, and speak to your lawyer.'],
        ['Can I ask patients to review me on Google?', 'The regulation has no specific article on this, but the bans on directing and enticing patients apply. Offer nothing in return and do not ask for praise.'],
        ['Can I write “98 per cent satisfaction”?', 'Do not. It promotes through satisfaction and risks presenting statistics in a misleading way.'],
        ['Is a thank-you video allowed if the face is hidden?', 'No. The regulation also bans sharing images as advertising through thanks or satisfaction.'],
      ],
      sources: [RULE_EN],
      related: { title: 'Related pages', text: NOTE_EN + ' For patient images, see [before and after photos](' + PHOTO + ').' },
      cta: { title: 'Do the reviews on your site follow the rules?', text: 'Send us your site and accounts. We will discuss what needs to go and what to put in its place.', button: 'Request a Consultation' },
    },
  },
  {
    path: TOURISM,
    tr: {
      ...TR, guide: true, path: TOURISM,
      serviceName: 'Sağlık Turizmi Reklam Mevzuatı',
      title: 'Sağlık Turizmi Reklam Mevzuatı: Yurt Dışı Şartları',
      description: 'Sağlık turizmi reklam mevzuatı: kim yurt dışına reklam verebilir, sitede ne bulunur, fiyat yazılır mı, ihlalde ne olur? Madde numaralarıyla.',
      h1: 'Sağlık turizmi reklam mevzuatı: yurt dışı tanıtım şartları',
      lede: 'Yurt dışına reklam tümüyle serbest değil. İzin, belgesi olan kuruluşa ve belirli şartlarla verilir.',
      answer: {
        title: 'Sağlık turizmi reklam mevzuatı ne diyor?',
        text: 'Türkiye’de sağlık hizmeti reklamı yasaktır. Yönetmeliğin 8. maddesi, sağlık turizmi yetki belgesi olan sağlık tesisi ve aracı kuruluşa yurt dışına sponsorlu tanıtım izni verir. Şartlar: ayrı site veya hesap, Türkçe dışında bir dil, yurt dışı hedefleme ve yayımlanmış yetki belgesi.',
      },
      sections: [
        {
          id: 'mevzuat',
          title: 'Hangi iki yönetmelik geçerli?',
          table: {
            head: ['Yönetmelik', 'Neyi düzenler?', 'Reklam için önemi'],
            rows: [
              ['26.04.2025, sayı 32882', 'Sağlık turizmi faaliyeti ve yetki belgesi', 'Kimin yetkili olduğunu ve site zorunluluğunu belirler'],
              ['12.11.2025, sayı 33075', 'Sağlıkta tanıtım ve bilgilendirme', 'Neyin, kime, hangi dilde tanıtılacağını belirler'],
            ],
          },
          outro: 'İlk yönetmelik hâlâ 2023 tarihli eski tanıtım yönetmeliğini anar. Yeni yönetmeliğin 13. maddesine göre bu atıflar yeni metne yapılmış sayılır. 25.12.2026’da yaptığımız aramada 2025 metninde bir değişiklik bulmadık.',
        },
        {
          id: 'kim',
          title: 'Hekim, tesis ve aracı kuruluş ne yapabilir?',
          table: {
            head: ['Konu', 'Yetkili sağlık tesisi', 'Yetkili aracı kuruluş'],
            rows: [
              ['Belgeyi veren', 'Sağlık Bakanlığı', 'USHAŞ'],
              ['Yurt dışına sponsorlu tanıtım', 'Yapabilir', 'Yapabilir, aracılık hizmetiyle sınırlı'],
              ['İndirim ve fiyat duyurusu', 'Yapabilir', 'Yapabilir'],
              ['Hasta hikâyesi ve yorumu', 'Belgelenmiş rızayla', 'Maddede ayrıca izin yazmaz'],
              ['HealthTürkiye logosu', 'Zorunlu', 'Maddede tesis için yazılı'],
              ['Alan adı', 'Ruhsattaki unvan ve sahiplik adıyla uyumlu', 'Ticari unvanı, işletme adını veya kısaltmasını taşır'],
            ],
          },
          outro: 'Hekimin kendi adına yurt dışı reklam hakkı yoktur; ayrıntısı [doktorlar yurt dışına reklam verebilir mi](' + ABROAD + ') yazısında. Belge şartları [yetki belgesi](' + CERT + ') sayfasında.',
        },
        {
          id: 'site',
          title: 'Sitede ve sosyal medyada neler bulunmalı?',
          bullets: [
            'Yurt dışına yönelik, Türkçe dışında dilde ayrı mecra',
            'Sağlık turizmi kapsamında hizmet verildiği bilgisi',
            'Yetki belgesinin kendisi',
            'Tesisin aldığı akreditasyon belgesi veya sertifika',
            'Son güncelleme tarihi ve site editörünün iletişim bilgisi',
            'Aracı kuruluşta: sağlık hizmetini tesisin verdiği ve kendisinin tesis olmadığı bilgisi',
          ],
          outro: 'Reklam hedefinde yurt içi seçilmez, otomatik hedef kitle kapatılır. Yurt dışında yaşayan Türklere de Türkçe sponsorlu tanıtım bu izne girmez.',
        },
        {
          id: 'icerik',
          title: 'Yurt dışında da yasak kalan içerikler neler?',
          intro: '8. maddede yazmayan her konuda genel kurallar geçerlidir.',
          bullets: [
            'Üstünlük iddiası ve başka kuruluşu kötüleme',
            'Kanıtlanmamış yöntem veya Türkiye’de izni olmayan işlem',
            'Tescilli olmayan uzmanlık unvanı',
            'Değiştirilmiş veya yanıltıcı görsel, ameliyat anı görüntüsü',
            'Kişinin rızası olmadan tanıtım mesajı ve araması',
          ],
        },
        {
          id: 'platform',
          title: 'Google ve Meta kuralı mevzuatın yerine geçer mi?',
          intro: 'Hayır. Üç ayrı kontrol vardır ve hepsi geçilmelidir.',
          steps: [
            ['Türkiye mevzuatı', 'Yetki, mecra, dil, hedef ve içerik.'],
            ['Hedef ülkenin hukuku', 'Örneğin Almanya’da sağlık reklamına özel yasa vardır.'],
            ['Platform politikası', 'Google ve Meta’nın sağlık kuralları. Değişebilir; kampanyadan önce yeniden okunur.'],
          ],
          outro: 'Uygulama adımları [sağlık turizmi reklamı nasıl verilir](' + HOWTO + ') sayfasında. Kanal kanal cevaplar: [doktorlar için Google Ads](/blog/doktor-google-ads-verebilir-mi), [doktorlar için Instagram reklamı](/blog/doktor-instagram-reklami-verebilir-mi) ve [sağlık turizminde ChatGPT reklamı](/blog/saglik-turizminde-chatgpt-reklami-verilebilir-mi).',
        },
        {
          id: 'kontrol',
          title: 'Kampanyadan önce dosyada ne olmalı?',
          steps: [
            ['Belge', 'Yetki belgesinin geçerli kopyası ve ruhsat.'],
            ['Mecra', 'Yurt dışı sitesinin adresi ve belgenin göründüğü sayfa.'],
            ['Metin', 'Reklam ve sayfa metninin onaylı hâli, onaylayan hekimin adı.'],
            ['Görsel', 'Her hasta görseli için onam formu.'],
            ['Ayar', 'Ülke, dil ve kitle ayarının ekran görüntüsü.'],
            ['Tarih', 'Yayının başladığı ve bittiği gün.'],
          ],
          outro: 'İhlalde para cezasıyla başlayan ve yetki belgesinin iptaline varan yaptırımlar vardır; [ceza tablosuna](' + FINE + ') bakın.',
        },
      ],
      faq: [
        ['2023 tarihli tanıtım yönetmeliği hâlâ geçerli mi?', 'Hayır. 12 Kasım 2025’te yürürlükten kaldırıldı.'],
        ['Yurt dışına fiyatlı reklam verilebilir mi?', 'Yönetmelik yetkili kuruluşa indirim, kampanya ve rekabetçi fiyat duyurusu izni verir. Hedef ülke ve platform kuralı ayrıca kontrol edilir.'],
        ['Tek site Türkçe ve İngilizce olabilir mi?', 'Yönetmelik yurt dışına yönelik ayrı bir mecra ister. Dil seçeneği eklemenin yeterli sayılıp sayılmayacağını avukatınıza sorun; ayrı alan adı veya ayrı site daha açık bir çözümdür.'],
        ['Belge almadan yalnız site açabilir miyiz?', 'Sağlık turizmi hizmeti vermek için yetki belgesi zorunludur. Belgesiz sağlık turizmi tanıtımına başlamayın.'],
      ],
      sources: [RULE_TR, AUTH_TR, ['Google Ads: sağlık ve ilaç politikası (İngilizce)', G_HEALTH], ['Meta: sağlık ve zindelik kuralı (İngilizce)', M_HEALTH]],
      related: { title: 'İlgili sayfalar', text: NOTE_TR + ' Yönetmeliğin madde madde açıklaması [doktor reklam yönetmeliği](' + TEXT + ') sayfasında.' },
      cta: { title: 'Kampanyanız bu şartlara uyuyor mu?', text: 'Belge durumunuzu, sitenizi ve hedef ülkenizi yazın. Eksikleri birlikte çıkaralım.', button: 'Ön Görüşme Al' },
    },
    en: {
      ...EN, guide: true, path: TOURISM,
      serviceName: 'Health Tourism Advertising Law in Turkey',
      title: 'Health Tourism Advertising Law in Turkey | Overseas',
      description: 'Health tourism advertising law in Turkey: who may advertise abroad, what the website must show, whether prices are allowed and what happens on a breach.',
      h1: 'Health tourism advertising law in Turkey: conditions for promotion abroad',
      lede: 'Advertising abroad is not entirely free. It is allowed for authorised organisations, under set conditions.',
      answer: {
        title: 'What does the law say about health tourism ads?',
        text: 'Advertising health services is banned in Turkey. Article 8 of the regulation lets health facilities and facilitators with a health tourism authorisation run sponsored promotion abroad. Conditions include a separate site or account, a language other than Turkish, targeting outside Turkey and publishing the authorisation.',
      },
      sections: [
        {
          id: 'mevzuat',
          title: 'Which two regulations apply?',
          table: {
            head: ['Regulation', 'What does it cover?', 'Why it matters for ads'],
            rows: [
              ['26.04.2025, no. 32882', 'Health tourism activity and authorisation', 'Sets who is authorised and requires a website'],
              ['12.11.2025, no. 33075', 'Promotion and information in health care', 'Sets what may be promoted, to whom and in which language'],
            ],
          },
          outro: 'The first regulation still refers to the old 2023 promotion rules. Under article 13 of the new one, those references count as references to the new text. Our search on 25 December 2026 found no amendment to the 2025 text.',
        },
        {
          id: 'kim',
          title: 'What can doctors, facilities and facilitators do?',
          table: {
            head: ['Topic', 'Authorised health facility', 'Authorised facilitator'],
            rows: [
              ['Who authorises', 'Ministry of Health', 'USHAŞ'],
              ['Sponsored promotion abroad', 'Allowed', 'Allowed, limited to facilitation'],
              ['Discounts and prices', 'Allowed', 'Allowed'],
              ['Patient stories and reviews', 'With documented consent', 'Not separately granted in the article'],
              ['HealthTürkiye logo', 'Required', 'The article names facilities'],
              ['Domain name', 'Matches the title and owner on the licence', 'Carries the trade name, business name or its abbreviation'],
            ],
          },
          outro: 'Doctors have no right to advertise abroad in their own name; see [can doctors advertise abroad](' + ABROAD + '). Requirements are on the [authorisation](' + CERT + ') page.',
        },
        {
          id: 'site',
          title: 'What must the website and accounts show?',
          bullets: [
            'A separate channel for abroad, in a language other than Turkish',
            'A statement that services are offered under health tourism',
            'The authorisation certificate itself',
            'The facility’s accreditation document or certificate',
            'The date of the last update and contact details for the site editor',
            'For facilitators: that the facility provides the care and that they are not a health facility',
          ],
          outro: 'Turkey is not selected as a target and automatic audiences are turned off. Sponsored promotion in Turkish to Turks living abroad is not covered by this permission.',
        },
        {
          id: 'icerik',
          title: 'What stays banned abroad as well?',
          intro: 'The general rules apply to everything article 8 does not mention.',
          bullets: [
            'Claims of superiority and running down others',
            'Unproven methods, or procedures not permitted in Turkey',
            'Specialty titles that are not registered',
            'Altered or misleading images, and footage of surgery',
            'Promotional messages and calls without consent',
          ],
        },
        {
          id: 'platform',
          title: 'Do Google’s and Meta’s rules replace the law?',
          intro: 'No. There are three separate checks, and a campaign must pass them all.',
          steps: [
            ['Turkish law', 'Authorisation, channel, language, audience and content.'],
            ['The target country’s law', 'Germany, for example, has its own law on health advertising.'],
            ['Platform policy', 'The health rules of Google and Meta. They can change, so read them again before each campaign.'],
          ],
          outro: 'The practical steps are in [how to advertise health tourism](' + HOWTO + '). Answers by channel: [Google Ads for doctors](/blog/doktor-google-ads-verebilir-mi), [Instagram ads for doctors](/blog/doktor-instagram-reklami-verebilir-mi) and [ChatGPT ads in health tourism](/blog/saglik-turizminde-chatgpt-reklami-verilebilir-mi).',
        },
        {
          id: 'kontrol',
          title: 'What should be on file before a campaign?',
          steps: [
            ['Certificate', 'A valid copy of the authorisation and the licence.'],
            ['Channel', 'The address of the site for abroad and the page showing the certificate.'],
            ['Text', 'The approved ad and page texts, with the name of the approving doctor.'],
            ['Images', 'A consent form for every patient image.'],
            ['Settings', 'Screenshots of the country, language and audience settings.'],
            ['Dates', 'The day the campaign started and ended.'],
          ],
          outro: 'Sanctions start with a fine and can end in the loss of the authorisation; see the [table of penalties](' + FINE + ').',
        },
      ],
      faq: [
        ['Is the 2023 promotion regulation still in force?', 'No. It was repealed on 12 November 2025.'],
        ['Can ads abroad include prices?', 'The regulation allows authorised organisations to announce discounts, campaigns and competitive prices. Check the target country’s and platform’s rules separately.'],
        ['Can one website be in Turkish and English?', 'The regulation asks for a separate channel aimed abroad. Ask your lawyer whether a language option is enough; a separate domain or site is a clearer solution.'],
        ['Can we open a website before we are authorised?', 'The authorisation is required to provide health tourism services. Do not start promoting health tourism without it.'],
      ],
      sources: [RULE_EN, AUTH_EN, ['Google Ads: healthcare and medicines policy', G_HEALTH], ['Meta: health and wellness policy', M_HEALTH]],
      related: { title: 'Related pages', text: NOTE_EN + ' For an article-by-article summary, see the [doctor advertising regulation](' + TEXT + ').' },
      cta: { title: 'Does your campaign meet these conditions?', text: 'Tell us your authorisation status, website and target country. We will list what is missing.', button: 'Request a Consultation' },
    },
  },
  {
    path: BAN,
    tr: {
      ...TR, guide: true, path: BAN,
      serviceName: 'Doktor Reklam Yasağı',
      title: 'Doktor Reklam Yasağı: Hekimler Ne Yapabilir? | Overseas',
      description: 'Doktor reklam yasağı neyi kapsar? Hekimin sitede, Google’da, sosyal medyada ve basında neyi yapıp neyi yapamayacağı tek tabloda, kaynağıyla.',
      h1: 'Doktor reklam yasağı: hekimler neyi paylaşabilir?',
      lede: 'Yasak olan reklamdır, görünür olmak değil. Aradaki çizgiyi bilirseniz rahatça bilgi paylaşabilirsiniz.',
      answer: {
        title: 'Doktor reklamı yasak mı?',
        text: 'Evet. Türkiye’de sağlık hizmetinde açık veya örtülü reklam yapmak ve yaptırmak yasaktır. Hekim yine de uzmanlığını, unvanını, hasta kabul yerini ve saatlerini, bilimsel çalışmalarını ve alanındaki koruyucu sağlık bilgisini paylaşabilir. Paylaşım ücretle öne çıkarılamaz ve hastayı hekime yönlendiremez.',
      },
      sections: [
        {
          id: 'sinir',
          title: 'Reklam ile bilgilendirme nasıl ayrılır?',
          intro: 'Yönetmelik reklamı, bir hizmeti veya kişiyi öne çıkaran ve bilgilendirme sınırını aşan her faaliyet olarak tanımlar.',
          table: {
            head: ['Bilgilendirme', 'Reklam'],
            rows: [
              ['“Göz hastalıkları uzmanı, hafta içi 09.00–17.00”', '“Şehrin en iyi göz doktoru”'],
              ['“Katarakt belirtileri nelerdir?”', '“Katarakttan bizimle kurtulun”'],
              ['“Bu işlem kimlere uygun değildir?”', '“Garantili sonuç”'],
              ['Yayımlanmış makalenin künyesi', 'Hasta teşekkür videosu'],
              ['Muayenehane adresi ve telefonu', '“Bu aya özel fiyat”'],
            ],
          },
        },
        {
          id: 'mecralar',
          title: 'Hangi mecrada ne yapılabilir?',
          table: {
            head: ['Mecra', 'Yapılabilir', 'Yapılamaz'],
            rows: [
              ['Web sitesi', 'Hekim bilgisi, kaynaklı sağlık yazısı, güncelleme tarihi', 'Fiyat, kampanya, marka bağlantısı'],
              ['Google', 'Ücretsiz kayıt ve arama sonucunda çıkmak', 'Ücretli reklam'],
              ['Sosyal medya', 'Ücretsiz hesap, bilgilendirici gönderi', 'Öne çıkarma, çekiliş, hasta teşekkürü'],
              ['Televizyon ve radyo', 'Taahhütname imzalayıp bilgi vermek', 'Kendine hasta yönlendirmek'],
              ['Mesaj ve telefon', 'Kişinin bilgisi ve rızasıyla iletişim', 'İzinsiz tanıtım mesajı veya araması'],
            ],
          },
          outro: 'Ayrıntılar: [Google Ads](' + ADS + '), [Instagram reklamı](' + INSTA + '), [sosyal medya kuralları](' + SOCIAL + ').',
        },
        {
          id: 'gorsel',
          title: 'Fotoğraf, yorum ve fiyat için kural ne?',
          items: [
            ['Hasta fotoğrafı', 'Onam formu, aynı çekim şartları, tarihler ve zorunlu uyarı cümlesiyle. [Fotoğraf kuralları](' + PHOTO + ')'],
            ['Hasta yorumu', 'Teşekkür ve memnuniyet tanıtımda kullanılamaz. [Yorum kuralları](' + REVIEW + ')'],
            ['Fiyat', 'Ücret, indirim, kampanya ve promosyon bilgisi yazılamaz.'],
          ],
        },
        {
          id: 'istisna',
          title: 'Yasağın istisnası var mı?',
          intro: 'Yönetmelik iki durumda sponsorlu tanıtıma izin verir. İkisi de hekime değil kuruluşa yöneliktir.',
          items: [
            ['Açılış ayı', 'Sağlık tesisi, açılışını izleyen ilk bir ay kurallara uyarak sponsorlu tanıtım yapabilir. Bakanlıkça kabul edilen yeni tıp teknolojisi ve yöntemleri için de izin verilebilir.'],
            ['Sağlık turizmi', 'Yetki belgeli tesis ve aracı kuruluş, yurt dışına şartlı tanıtım yapabilir. [Sağlık turizmi mevzuatı](' + TOURISM + ')'],
          ],
        },
        {
          id: 'plan',
          title: 'Hekim nereden başlamalı?',
          steps: [
            ['Bilgiyi düzeltin', 'Unvan, uzmanlık, adres ve saat her yerde aynı olsun.'],
            ['Riskli içeriği ayıklayın', 'Ücretli gönderi, teşekkür, fiyat ve üstünlük ifadesi.'],
            ['Soruları toplayın', 'Hastaların muayenede en sık sorduğu on soru.'],
            ['Cevapları yazın', 'Uzmanlık alanınızda, kaynağıyla ve risklerini söyleyerek.'],
            ['Tarih koyun', 'Sitede son güncelleme tarihi ve editör iletişimi bulunsun.'],
          ],
          outro: 'Google ve yapay zekâ cevaplarında bulunmak için reklam şart değildir: [doktorlar için SEO ve GEO](/doktorlar-icin-seo-ve-geo). Kısa cevap için [doktor reklamı yasak mı](/doktor-reklam-yasagi), on adımlık liste için [doktor reklamı nasıl yapılır](/doktor-reklami-nasil-yapilir) sayfasına bakın.',
        },
      ],
      faq: [
        ['Diş hekimleri de bu yasağa tabi mi?', 'Evet. Yönetmelik sağlık meslek mensubu tanımında diş hekimini de sayar. Kliniğe göre ayrıntı [diş hekimi reklam yasağı](/dis-hekimi-reklam-yasagi) sayfasında.'],
        ['Ajansla çalışmak yasak mı?', 'Hayır. Ajans içerik, site ve hesap düzeninde destek verebilir. Yasak olan, ajansa reklam yaptırmaktır.'],
        ['Doktorun kendi adıyla sitesi olabilir mi?', 'Evet. Bilgiler tanıtım kurallarına uymalı, güncelleme tarihi ve editör iletişimi görünmelidir.'],
        ['Bir gönderi şikâyet edilirse ne olur?', 'İl sağlık müdürlüğü inceler, dosya il komisyonunda en geç 45 günde karara bağlanır.'],
      ],
      sources: [RULE_TR, FORMS_TR],
      related: { title: 'İlgili sayfalar', text: NOTE_TR + ' Madde açıklamaları [doktor reklam yönetmeliği](' + TEXT + '), yaptırımlar [doktor reklam cezası](' + FINE + ') sayfasında.' },
      cta: { title: 'Kurala uygun nasıl görünür olursunuz?', text: 'Sitenizi veya hesabınızı yazın. Neyin kalacağını, neyin değişeceğini birlikte belirleyelim.', button: 'Ön Görüşme Al' },
    },
    en: {
      ...EN, guide: true, path: BAN,
      serviceName: 'Doctor Advertising Ban in Turkey',
      title: 'Doctor Advertising Ban in Turkey: What Is Allowed?',
      description: 'What does Turkey’s advertising ban for doctors cover? What a doctor may and may not do on a website, Google, social media and in the press, with sources.',
      h1: 'The advertising ban for doctors in Turkey: what can they share?',
      lede: 'Advertising is banned; being visible is not. Once you know where the line is, you can share information with confidence.',
      answer: {
        title: 'Is advertising banned for doctors in Turkey?',
        text: 'Yes. Open or hidden advertising of health services is banned in Turkey, and so is having it done for you. Doctors may still share their specialty, title, place and hours of consultation, scientific work and preventive health information in their field. Posts may not be paid for or direct patients to the doctor.',
      },
      sections: [
        {
          id: 'sinir',
          title: 'How do you tell advertising from information?',
          intro: 'The regulation defines advertising as any activity that puts a service or person in the foreground and goes beyond informing.',
          table: {
            head: ['Information', 'Advertising'],
            rows: [
              ['“Ophthalmologist, weekdays 09:00–17:00”', '“The best eye doctor in town”'],
              ['“What are the symptoms of a cataract?”', '“Get rid of your cataract with us”'],
              ['“Who is this procedure not suitable for?”', '“Guaranteed results”'],
              ['Details of a published paper', 'A patient’s thank-you video'],
              ['The practice’s address and phone number', '“Special price this month”'],
            ],
          },
        },
        {
          id: 'mecralar',
          title: 'What is allowed on each channel?',
          table: {
            head: ['Channel', 'Allowed', 'Not allowed'],
            rows: [
              ['Website', 'Doctor details, sourced health articles, date of update', 'Prices, campaigns, links to brands'],
              ['Google', 'A free listing and appearing in search results', 'Paid ads'],
              ['Social media', 'A free account and informative posts', 'Boosting, giveaways, patient thanks'],
              ['Television and radio', 'Informing the public after signing the undertaking', 'Directing patients to yourself'],
              ['Messages and calls', 'Contact with the person’s knowledge and consent', 'Promotion without consent'],
            ],
          },
          outro: 'More detail: [Google Ads](' + ADS + '), [Instagram ads](' + INSTA + ') and [social media rules](' + SOCIAL + ').',
        },
        {
          id: 'gorsel',
          title: 'What are the rules on photos, reviews and prices?',
          items: [
            ['Patient photos', 'With the consent form, matching conditions, dates and the required warning. [Photo rules](' + PHOTO + ')'],
            ['Patient reviews', 'Thanks and satisfaction cannot be used in promotion. [Review rules](' + REVIEW + ')'],
            ['Prices', 'Fees, discounts, campaigns and promotions cannot be mentioned.'],
          ],
        },
        {
          id: 'istisna',
          title: 'Are there exceptions to the ban?',
          intro: 'The regulation allows sponsored promotion in two cases. Both are for organisations, not individual doctors.',
          items: [
            ['Opening month', 'A health facility may run sponsored promotion within the rules for the first month after opening. Permission may also be given for new medical technology and methods accepted by the Ministry.'],
            ['Health tourism', 'Authorised facilities and facilitators may promote abroad under conditions. [Health tourism law](' + TOURISM + ')'],
          ],
        },
        {
          id: 'plan',
          title: 'Where should a doctor start?',
          steps: [
            ['Correct your details', 'Title, specialty, address and hours should match everywhere.'],
            ['Remove risky content', 'Paid posts, patient thanks, prices and claims of superiority.'],
            ['Collect questions', 'The ten questions patients ask you most often.'],
            ['Write the answers', 'Within your specialty, with sources and the risks.'],
            ['Add dates', 'Show the last update and contact details for the site’s editor.'],
          ],
          outro: 'You do not need ads to appear on Google and in AI answers: [SEO and GEO for doctors](/doktorlar-icin-seo-ve-geo). For the order of work, see our [ten-step list](/doktor-reklami-nasil-yapilir). There is also a [short answer on the ban](/doktor-reklam-yasagi).',
        },
      ],
      faq: [
        ['Does the ban apply to dentists?', 'Yes. The regulation includes dentists in its definition of health professionals.'],
        ['Is it banned to work with an agency?', 'No. An agency can help with content, your website and your accounts. What is banned is having it advertise for you.'],
        ['Can a doctor have a website in their own name?', 'Yes. It must follow the promotion rules and show the date of the last update and contact details for the editor.'],
        ['What happens if someone reports a post?', 'The provincial health directorate examines it, and the provincial commission decides within 45 days of receiving the file.'],
      ],
      sources: [RULE_EN, FORMS_EN],
      related: { title: 'Related pages', text: NOTE_EN + ' See also the [regulation, article by article](' + TEXT + ') and the [penalties](' + FINE + ').' },
      cta: { title: 'How can you be visible within the rules?', text: 'Send us your website or account. We will decide together what stays and what changes.', button: 'Request a Consultation' },
    },
  },
];

export const DOCTOR_REGULATION_TR = {
  ...TR, path: TEXT,
  serviceName: 'Doktor Reklam Yönetmeliği',
  title: 'Doktor Reklam Yönetmeliği: Madde Madde Özet | Overseas',
  description: 'Doktor reklam yönetmeliği madde madde: tanıtım ilkeleri, hasta görseli, sağlık turizmi, TV programı, denetim ve yaptırım. Resmî metne bağlantılı.',
  h1: 'Doktor reklam yönetmeliği: madde madde sade anlatım',
  lede: 'Resmî metin 15 madde ve üç ekten oluşur. Hangi soruda hangi maddeye bakacağınızı burada bulursunuz.',
  answer: {
    title: 'Doktor reklam yönetmeliği hangisidir?',
    text: 'Resmî adı Sağlık Hizmetlerinde Tanıtım ve Bilgilendirme Faaliyetleri Hakkında Yönetmelik’tir. 12 Kasım 2025’te 33075 sayılı Resmî Gazete’de yayımlandı ve aynı gün yürürlüğe girdi. Sağlık meslek mensuplarını, özel sağlık kuruluşlarını ve sağlık turizmi aracı kuruluşlarını kapsar.',
  },
  sections: [
    {
      id: 'maddeler',
      title: 'Hangi madde neyi düzenler?',
      table: {
        head: ['Madde', 'Konu', 'Kısaca'],
        rows: [
          ['2', 'Kapsam', 'Meslek mensubu, özel kuruluş, aracı kuruluş'],
          ['4', 'Tanımlar', 'Reklamın ve bilgilendirmenin tanımı'],
          ['5', 'Temel ilkeler', 'Reklam yasağı ve paylaşım kuralları'],
          ['6', 'Mahremiyet', 'Hasta hakları ve kişisel sağlık verisi'],
          ['7', 'Görsel içerik', 'Hasta fotoğrafı ve videosu'],
          ['8', 'Sağlık turizmi', 'Yurt dışına tanıtımın şartları'],
          ['9', 'Radyo ve TV', 'Program öncesi taahhütname'],
          ['10–11', 'Komisyon ve denetim', 'Tarama, şikâyet, 45 günlük karar süresi'],
          ['12', 'Yaptırımlar', 'Kime hangi yaptırımın uygulanacağı'],
          ['13', 'Eski yönetmelik', '29.07.2023 tarihli metin kaldırıldı'],
        ],
      },
    },
    {
      id: 'madde-5',
      title: '5. madde hekime ne söyler?',
      items: [
        ['Kim bilgi verebilir?', 'Yalnız konusunda yetkili sağlık meslek mensubu.'],
        ['Hangi yöntem anlatılamaz?', 'Bilimsel olarak kanıtlanmamış, yerleşmemiş veya Bakanlıkça tıbbi işlem olarak tanımlanmamış yöntem.'],
        ['Hangi unvan yazılamaz?', 'Sertifikaya dayalı uzmanlık unvanı. Tescilli uzmanlık alanındaki eğitim, yayın ve üyelikler ise yazılabilir.'],
        ['Site için ne gerekir?', 'Son güncelleme tarihi ve editöre ulaşılacak iletişim bilgisi.'],
        ['Google ve sosyal medya?', 'Ücretsiz ve öne çıkmaya yönelik olmayan kayıt. Anahtar kelimeler de ilkelere uymalıdır.'],
        ['Kesin yasaklar?', 'Fiyat, indirim, kampanya, çekiliş, hediye, marka tanıtımı ve rızasız mesaj.'],
      ],
      outro: 'Günlük örnekleri [doktor reklam yasağı](' + BAN + ') yazısında topladık.',
    },
    {
      id: 'madde-7',
      title: '7. maddede hasta görseli için ne istenir?',
      bullets: [
        'Ek-1 formuyla açık rıza ve kimliğin gizli tutulması',
        'Aynı ortam ve teknik şartlarda çekim, işlem ve çekim tarihleri',
        'Üzerinde değişiklik yapılmamış görüntü',
        'Yorum, beğeni ve yeniden paylaşıma kapalı gönderi',
        'Yurt içinde ücretsiz yayın ve zorunlu uyarı cümlesi',
      ],
      outro: 'Adım adım anlatım: [öncesi ve sonrası fotoğraf](' + PHOTO + ').',
    },
    {
      id: 'madde-8',
      title: '8. madde kimlere istisna tanır?',
      intro: 'Uluslararası sağlık turizmi yetki belgesi olan sağlık tesisi ve aracı kuruluşa. Tanıtım ayrı mecrada, Türkçe dışında bir dilde ve yurt dışına yapılır. Bu madde hekimin kişisel hesabını kapsamaz.',
      outro: 'Şartların tamamı [sağlık turizmi reklam mevzuatı](' + TOURISM + ') yazısında.',
    },
    {
      id: 'denetim',
      title: 'Denetim nasıl işler?',
      steps: [
        ['Tespit', 'Bakanlık ve il müdürlükleri siteleri ve hesapları düzenli tarar. İhbar ve şikâyet de inceleme başlatır.'],
        ['Tutanak', 'Tarihli görüntü, sayfa adresi ve aykırı görülen ifadeler dosyaya girer.'],
        ['Komisyon', 'İl komisyonu yedi üyelidir, en az beş üyeyle toplanır.'],
        ['Karar', 'Dosya komisyona gelişinden itibaren en geç 45 günde karara bağlanır.'],
        ['Yaptırım', 'Sağlık tesisi ve aracı kuruluşa Ek-2 formu, hekime durumuna göre ilgili kanun uygulanır.'],
      ],
      outro: 'Oranlar ve süreler [doktor reklam cezası](' + FINE + ') sayfasında.',
    },
    {
      id: 'ekler',
      title: 'Üç ek form ne işe yarar?',
      table: {
        head: ['Form', 'Kim kullanır?', 'Ne zaman?'],
        rows: [
          ['Ek-1 Onam formu', 'Hasta ve hekim', 'Hasta görseli kaydedilmeden önce'],
          ['Ek-2 Yaptırım formu', 'Sağlık müdürlüğü', 'Tesis veya aracı kuruluşta aykırılık bulununca'],
          ['Ek-3 Taahhütname', 'Programa katılan sağlıkçı', 'Radyo veya TV programından önce, iki nüsha'],
        ],
      },
    },
  ],
  faq: [
    ['Yönetmelik 2026’da değişti mi?', '25.12.2026’da yaptığımız aramada bir değişiklik bulmadık. Yayından önce Resmî Gazete’deki metni yeniden kontrol edin.'],
    ['Kamu hastanesinde çalışan hekim kapsamda mı?', 'Yönetmelik sağlık meslek mensuplarını kapsar. Serbest çalışmayan hekim için ayrıca görev yaptığı kuruma ve meslek kuruluşuna bildirim öngörür.'],
    ['Resmî metne nereden ulaşırım?', 'Aşağıdaki kaynaklarda Resmî Gazete bağlantısı ve ekleri var. Arada fark görürseniz resmî metin geçerlidir.'],
  ],
  sources: [RULE_TR, FORMS_TR],
  related: { title: 'İlgili sayfalar', text: NOTE_TR + ' Kurala uygun iletişim planı için [doktor marka yönetimi](/doktor-marka-yonetimi) sayfasına bakın.' },
  cta: { title: 'Siteniz yönetmeliğe uyuyor mu?', text: 'Site adresinizi yazın. Madde madde bakıp düzeltilecek yerleri söyleyelim.', button: 'Ön Görüşme Al' },
};

export const DOCTOR_REGULATION_EN = {
  ...EN, path: TEXT,
  serviceName: 'Doctor Advertising Regulation in Turkey',
  title: 'Doctor Advertising Regulation in Turkey, Explained',
  description: 'Turkey’s advertising regulation for doctors, article by article: principles, patient images, health tourism, TV, inspection and sanctions, with sources.',
  h1: 'Turkey’s advertising regulation for doctors, article by article',
  lede: 'The official text has 15 articles and three annexes. Here you can see which article answers which question.',
  answer: {
    title: 'Which regulation covers doctors’ advertising?',
    text: 'It is the Regulation on Promotion and Information Activities in Health Services. It was published in Official Gazette no. 33075 on 12 November 2025 and took effect the same day. It covers health professionals, private health organisations and health tourism facilitators.',
  },
  sections: [
    {
      id: 'maddeler',
      title: 'What does each article cover?',
      table: {
        head: ['Article', 'Topic', 'In short'],
        rows: [
          ['2', 'Scope', 'Professionals, private organisations, facilitators'],
          ['4', 'Definitions', 'What advertising and information mean'],
          ['5', 'Basic principles', 'The advertising ban and rules on sharing'],
          ['6', 'Privacy', 'Patient rights and personal health data'],
          ['7', 'Visual content', 'Patient photos and videos'],
          ['8', 'Health tourism', 'Conditions for promotion abroad'],
          ['9', 'Radio and TV', 'An undertaking before the programme'],
          ['10–11', 'Commission and inspection', 'Monitoring, complaints, decision within 45 days'],
          ['12', 'Sanctions', 'Which sanction applies to whom'],
          ['13', 'Old regulation', 'The text of 29.07.2023 was repealed'],
        ],
      },
    },
    {
      id: 'madde-5',
      title: 'What does article 5 tell doctors?',
      items: [
        ['Who may give information?', 'Only a health professional authorised in the subject.'],
        ['Which methods are off limits?', 'Those not proven scientifically, not established or not defined by the Ministry as a medical procedure.'],
        ['Which titles cannot be used?', 'Specialist titles based on a certificate. Training, publications and memberships within your registered specialty may be listed.'],
        ['What does a website need?', 'The date of the last update and contact details for the editor.'],
        ['Google and social media?', 'Free registration that is not meant to stand out. Keywords must follow the principles too.'],
        ['What is banned outright?', 'Prices, discounts, campaigns, giveaways, gifts, brand promotion and messages without consent.'],
      ],
      outro: 'Everyday examples are in our article on the [doctor advertising ban](' + BAN + ').',
    },
    {
      id: 'madde-7',
      title: 'What does article 7 require for patient images?',
      bullets: [
        'Explicit consent on the Annex 1 form, with the patient’s identity kept confidential',
        'The same setting and technical conditions, with the dates of the procedure and photos',
        'Images that have not been altered',
        'Posts closed to comments, likes and sharing',
        'Within Turkey, unpaid publication and the required warning',
      ],
      outro: 'Step by step: [before and after photos](' + PHOTO + ').',
    },
    {
      id: 'madde-8',
      title: 'Who gets the exception in article 8?',
      intro: 'Health facilities and facilitators authorised for international health tourism. They promote on a separate channel, in a language other than Turkish and outside Turkey. The article does not cover a doctor’s personal account.',
      outro: 'All the conditions are in [health tourism advertising law](' + TOURISM + ').',
    },
    {
      id: 'denetim',
      title: 'How does inspection work?',
      steps: [
        ['Detection', 'The Ministry and provincial directorates monitor sites and accounts regularly. Reports and complaints also start an inspection.'],
        ['Record', 'Dated images, page addresses and the wording in question go into the file.'],
        ['Commission', 'The provincial commission has seven members and meets with at least five.'],
        ['Decision', 'The file is decided within 45 days of reaching the commission.'],
        ['Sanction', 'Facilities and facilitators fall under the Annex 2 form; for doctors, the relevant law depends on how they work.'],
      ],
      outro: 'Rates and periods are on the [penalties](' + FINE + ') page.',
    },
    {
      id: 'ekler',
      title: 'What are the three annexes for?',
      table: {
        head: ['Form', 'Who uses it?', 'When?'],
        rows: [
          ['Annex 1: consent form', 'Patient and doctor', 'Before a patient image is recorded'],
          ['Annex 2: sanctions form', 'Health directorate', 'When a facility or facilitator is in breach'],
          ['Annex 3: undertaking', 'The professional taking part', 'Before a radio or TV programme, in two copies'],
        ],
      },
    },
  ],
  faq: [
    ['Did the regulation change in 2026?', 'Our search on 25 December 2026 found no amendment. Check the text in the Official Gazette again before you publish.'],
    ['Does it cover doctors in public hospitals?', 'It covers health professionals. For doctors who are not self-employed, it also provides for notifying their institution and professional body.'],
    ['Where can I read the official text?', 'The sources below link to the Official Gazette and its annexes, in Turkish. If you notice a difference, the official text prevails.'],
  ],
  sources: [RULE_EN, FORMS_EN],
  related: { title: 'Related pages', text: NOTE_EN + ' For a communication plan within the rules, see [doctor brand management](/doktor-marka-yonetimi).' },
  cta: { title: 'Does your website follow the regulation?', text: 'Send us the address. We will go through it article by article and tell you what to correct.', button: 'Request a Consultation' },
};

export const DOCTOR_PENALTY_TR = {
  ...TR, updated: '2026-12-30', path: FINE,
  serviceName: 'Doktor Reklam Cezası',
  title: 'Doktor Reklam Cezası Ne Kadar? Resmî Tablo | Overseas',
  description: 'Doktor reklam cezası ne kadar? Resmî yaptırım formundaki oranlar, ikinci ve üçüncü tespit, muayenehane ve kurum farkı, tebligat gelince yapılacaklar.',
  h1: 'Doktor reklam cezası: kime, ne kadar?',
  lede: 'Ceza, reklamı kimin yaptığına ve kaçıncı tespit olduğuna göre değişir. Rakamlar yönetmeliğin kendi formundan.',
  answer: {
    title: 'Doktor reklam cezası ne kadar?',
    text: 'Sağlık tesisinde ilk tespitte ceza, bir önceki ayın brüt hizmet gelirinin yüzde 1’i veya yüzde 2’sidir; Kasım 2025 tarihli formda alt sınır 100.000 TL’dir ve bu tutar her yıl başında artar. İkinci tespitte ceza bir kat artar, üçüncüsünde poliklinik durdurulur. Serbest çalışmayan hekime 1219 sayılı Kanun uygulanır.',
  },
  sections: [
    {
      id: 'tablo',
      title: 'Sağlık tesisine hangi ihlalde ne uygulanır?',
      table: {
        head: ['İhlal', '1. tespit', '2. tespit', '3. tespit'],
        rows: [
          ['Reklam yasağı ve temel ilkeler (madde 5)', 'Gelirin %1’i, 30 gün süre', 'Ceza bir kat artar, 15 gün süre', 'Poliklinik 2 gün durur'],
          ['Hasta mahremiyeti (madde 6)', 'Gelirin %1’i, 30 gün süre', 'Ceza bir kat artar, 15 gün süre', 'Poliklinik 1 gün durur'],
          ['Hasta görseli (madde 7)', 'Gelirin %2’si, 30 gün süre', 'Ceza bir kat artar, 15 gün süre', 'Poliklinik 2 gün durur'],
          ['Sağlık turizmi tanıtımı (madde 8)', 'Gelirin %2’si, 30 gün süre', 'Ceza bir kat artar, 15 gün süre', 'Poliklinik 2 gün durur; 4. tespitte yetki belgesi iptal'],
          ['Aracı kuruluşun tanıtımı (madde 8)', 'Gelirin %2’si, 30 gün süre', 'Ceza bir kat artar, 15 gün süre', 'Yetki belgesi iptal'],
        ],
      },
      outro: 'Oranlar bir önceki ayın brüt hizmet geliri üzerinden hesaplanır. Süre, aykırılığı gidermek içindir; para cezasını ortadan kaldırmaz.',
    },
    {
      id: 'hesap',
      title: 'Ceza nasıl hesaplanır?',
      intro: 'Aşağıdaki gelirler yalnız örnektir. Hesapta formdaki 100.000 TL alt sınır kullanıldı.',
      table: {
        head: ['Önceki ayın geliri', 'Madde 5 ihlali (%1)', 'Madde 7 ihlali (%2)'],
        rows: [
          ['3.000.000 TL', '30.000 değil, alt sınır 100.000 TL', '60.000 değil, alt sınır 100.000 TL'],
          ['10.000.000 TL', '100.000 TL', '200.000 TL'],
          ['40.000.000 TL', '400.000 TL', '800.000 TL'],
        ],
      },
      outro: '100.000 TL, formun yayımlandığı Kasım 2025’teki tutardır. Alt sınır her takvim yılının başında yeniden değerleme oranında artar; bu yüzden bugün uygulanan tutar daha yüksektir. 1 Ocak 2027’den önce ilan edilen son oran yüzde 27,83’tür. Güncel tutarı il sağlık müdürlüğünden veya avukatınızdan öğrenin.',
    },
    {
      id: 'hekim',
      title: 'Hekimin kendisine ne uygulanır?',
      items: [
        ['Kurumda çalışan hekim', '1219 sayılı Kanun’un 27. maddesi, diş hekimi için 44. maddesi uygulanır. Ayrıca görev yapılan kamu kurumuna ve bağlı meslek kuruluşuna bildirim yapılır; disiplin işlemi başlayabilir.'],
        ['Muayenehane hekimi', 'Yönetmelik, kanun maddesini “mesleğini serbest icra etmeyen” hekim için yazar. Muayenehanenin Ek-2 formuna girip girmediğini avukatınızla netleştirin.'],
        ['Hekim dışındaki sağlıkçı', 'Kurumda çalışıyorsa dosya, Reklam Kurulu’nda değerlendirilmek üzere Ticaret Bakanlığı’na bildirilir.'],
        ['Yetkisiz veya ruhsatsız kişi', 'Reklam Kurulu’na bildirimle birlikte savcılığa suç duyurusu yapılır.'],
      ],
    },
    {
      id: 'diger',
      title: 'Aynı paylaşım başka yaptırım da doğurur mu?',
      bullets: [
        'Hasta bilgisi izinsiz paylaşıldıysa Kişisel Verilerin Korunması Kanunu’nun 17. ve 18. maddeleri uygulanır.',
        'İnsan sağlığını tehlikeye atan internet içeriği için erişim engeli istenebilir.',
        'Televizyon yayınında yayın kuruluşu ayrıca RTÜK’e bildirilir.',
      ],
    },
    {
      id: 'tebligat',
      title: 'Tutanak veya tebligat gelirse ne yapılır?',
      steps: [
        ['Tarihi yazın', 'Tebliğ günü itiraz ve düzeltme sürelerini başlatabilir.'],
        ['Avukatınızı arayın', 'İtiraz yeri ve süresi için kararın üzerindeki bilgiye birlikte bakın.'],
        ['Kanıtı saklayın', 'Gönderinin görüntüsü, tarihi, reklam hesabı raporu ve onam formu.'],
        ['Aykırılığı giderin', 'İçeriği bütün kopyalarıyla kaldırın veya düzeltin, yaptığınızı belgeleyin.'],
        ['Kalan içeriği tarayın', 'Aynı ifade başka sayfada duruyorsa ikinci tespit çıkabilir.'],
      ],
    },
  ],
  faq: [
    ['Gönderiyi silersem ceza kalkar mı?', 'Yönetmelikte böyle bir hüküm yoktur. Silmek aykırılığı giderir, yapılmış tespiti ortadan kaldırmaz.'],
    ['Paylaşımı ajans yaptıysa ceza kime gelir?', 'Hasta görsellerinde yönetmelik açıktır: başkasının paylaşması tesisin veya hekimin sorumluluğunu kaldırmaz. Reklamın yaptırılması da yasaktır.'],
    ['Şikâyet kaç günde sonuçlanır?', 'Dosya komisyona ulaştıktan sonra en geç 45 gün içinde karara bağlanır. Komisyon öncesindeki inceleme için maddede süre yazmaz.'],
    ['Hekim meslekten men edilir mi?', 'Yönetmelik meslek kuruluşuna bildirim yapılacağını söyler, disiplin cezasının türünü yazmaz. Bunu tabip odası veya avukatınızla görüşün.'],
  ],
  sources: [FORMS_TR, RULE_TR, ['Resmî Gazete 33440, 24 Kasım 2026: yeniden değerleme oranı yüzde 27,83', RATE]],
  related: { title: 'İlgili sayfalar', text: NOTE_TR + ' Kuralların özeti [doktor reklam yasağı](' + BAN + '), madde açıklamaları [doktor reklam yönetmeliği](' + TEXT + ') sayfasında.' },
  cta: { title: 'Riskli içeriği önceden bulalım', text: 'Site ve hesap adresinizi yazın. Kurala aykırı görünebilecek yerleri listeleyelim.', button: 'Ön Görüşme Al' },
};

export const DOCTOR_PENALTY_EN = {
  ...EN, updated: '2026-12-30', path: FINE,
  serviceName: 'Penalties for Doctor Advertising in Turkey',
  title: 'Penalties for Doctor Advertising in Turkey | Overseas',
  description: 'How much is the fine for medical advertising in Turkey? Rates from the official form, repeat breaches, employed doctors and what to do after a notice.',
  h1: 'Penalties for doctor advertising in Turkey: who pays, and how much?',
  lede: 'The penalty depends on who advertised and how many breaches have been found. The figures come from the regulation’s own form.',
  answer: {
    title: 'How much is the fine?',
    text: 'For a first breach, a health facility pays 1 or 2 per cent of its gross service income in the previous month. The form of November 2025 sets a minimum of TRY 100,000, which rises at the start of each year. The fine doubles for a second breach, and the outpatient clinic is closed after a third. Law no. 1219 applies to doctors who are not self-employed.',
  },
  sections: [
    {
      id: 'tablo',
      title: 'What does a health facility face for each breach?',
      table: {
        head: ['Breach', '1st finding', '2nd finding', '3rd finding'],
        rows: [
          ['Advertising ban and principles (article 5)', '1% of income, 30 days to correct', 'Fine doubles, 15 days', 'Outpatient clinic closed for 2 days'],
          ['Patient privacy (article 6)', '1% of income, 30 days to correct', 'Fine doubles, 15 days', 'Outpatient clinic closed for 1 day'],
          ['Patient images (article 7)', '2% of income, 30 days to correct', 'Fine doubles, 15 days', 'Outpatient clinic closed for 2 days'],
          ['Health tourism promotion (article 8)', '2% of income, 30 days to correct', 'Fine doubles, 15 days', 'Closed for 2 days; authorisation cancelled at the 4th'],
          ['Promotion by a facilitator (article 8)', '2% of income, 30 days to correct', 'Fine doubles, 15 days', 'Authorisation cancelled'],
        ],
      },
      outro: 'Rates apply to gross service income in the previous month. The period is for correcting the breach; it does not remove the fine.',
    },
    {
      id: 'hesap',
      title: 'How is the fine calculated?',
      intro: 'The income figures below are only examples. The calculation uses the form’s minimum of TRY 100,000.',
      table: {
        head: ['Income in the previous month', 'Article 5 breach (1%)', 'Article 7 breach (2%)'],
        rows: [
          ['TRY 3,000,000', 'Not 30,000 but the minimum, TRY 100,000', 'Not 60,000 but the minimum, TRY 100,000'],
          ['TRY 10,000,000', 'TRY 100,000', 'TRY 200,000'],
          ['TRY 40,000,000', 'TRY 400,000', 'TRY 800,000'],
        ],
      },
      outro: 'TRY 100,000 is the amount from November 2025, when the form was published. The minimum rises at the start of each calendar year by the official revaluation rate, so the amount applied today is higher. The last rate announced before 1 January 2027 is 27.83 per cent. Ask the provincial health directorate or your lawyer for the current amount.',
    },
    {
      id: 'hekim',
      title: 'What applies to the doctor personally?',
      items: [
        ['A doctor employed by an institution', 'Article 27 of Law no. 1219 applies, or article 44 for dentists. The public institution and professional body are also notified, which may lead to disciplinary action.'],
        ['A doctor with a private practice', 'The regulation applies those articles to doctors who are “not self-employed”. Clarify with your lawyer whether your practice falls under the Annex 2 form.'],
        ['Other health professionals', 'If employed, their file is sent to the Ministry of Trade for the Advertising Board to assess.'],
        ['Unauthorised or unlicensed persons', 'The Advertising Board is notified and a criminal complaint is filed.'],
      ],
    },
    {
      id: 'diger',
      title: 'Can one post lead to other sanctions?',
      bullets: [
        'If patient information was shared without permission, articles 17 and 18 of the Personal Data Protection Law apply.',
        'Access to online content that endangers health may be blocked.',
        'For television, the broadcaster is also reported to the broadcasting authority, RTÜK.',
      ],
    },
    {
      id: 'tebligat',
      title: 'What should you do if you receive a notice?',
      steps: [
        ['Write down the date', 'The day of notification may start the periods for appeal and correction.'],
        ['Call your lawyer', 'Check together what the decision says about where and when to appeal.'],
        ['Keep the evidence', 'A copy of the post, its date, the ad account report and the consent form.'],
        ['Correct the breach', 'Remove or correct every copy of the content and document what you did.'],
        ['Check everything else', 'If the same wording remains on another page, it may lead to a second finding.'],
      ],
    },
  ],
  faq: [
    ['Does deleting the post cancel the fine?', 'The regulation has no such provision. Deleting corrects the breach but does not undo a finding already made.'],
    ['Who is fined if the agency posted it?', 'For patient images the regulation is clear: someone else sharing them does not remove the facility’s or doctor’s responsibility. Having advertising done for you is banned as well.'],
    ['How long does a complaint take?', 'The commission decides within 45 days of receiving the file. The article sets no period for the inspection before that.'],
    ['Can a doctor be suspended?', 'The regulation says the professional body is notified but does not list disciplinary penalties. Ask your medical chamber or lawyer.'],
  ],
  sources: [FORMS_EN, RULE_EN, ['Official Gazette 33440, 24 November 2026: revaluation rate of 27.83 per cent (Turkish)', RATE]],
  related: { title: 'Related pages', text: NOTE_EN + ' The rules are summarised in [the doctor advertising ban](' + BAN + ') and [the regulation, article by article](' + TEXT + ').' },
  cta: { title: 'Let us find risky content first', text: 'Send us your site and accounts. We will list what might appear to break the rules.', button: 'Request a Consultation' },
};
