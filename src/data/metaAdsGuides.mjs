// Meta reklam yazılarının tek kaynağı (TR ve EN); healthTourismGuides.mjs listesi üzerinden yayınlanır.
// Konu ayrımı: hizmet kapsamı /saglik-turizmi-meta-reklamlari, iki platformlu genel rehber /saglik-turizmi-reklami-nasil-verilir sayfasındadır.
// Burada iki soru cevaplanır: Instagram ve Meta reklamı nasıl kurulur; başvuru formla mı WhatsApp ile mi alınır.
// Dayanak: Meta İşletme Yardım Merkezi ve 33075 sayılı Resmî Gazete madde 5, 7, 8 (25.12.2026'da okundu); Meta reklam standartları (24.12.2026'da okundu).
// Kaynağı belirtilmeyen düzenler Overseas önerisidir. Başvuru maliyeti, dönüşüm oranı ve müşteri sonucu yazılmaz.

const PROMOTION = 'https://www.resmigazete.gov.tr/eskiler/2025/11/20251112-2.htm';
const B = 'https://www.facebook.com/business/help';
const LEAD_ADS = `${B}/1481110642181372`;
const INSTANT = `${B}/761812391313386`;
const WHATSAPP = `${B}/447934475640650`;
const AUDIENCE = `${B}/273363992030035`;
const PROHIBITED = `${B}/361948878201809`;
const ATTRIBUTES = 'https://transparency.meta.com/policies/ad-standards/objectionable-content/privacy-violations-personal-attributes/';
const STANDARDS = 'https://transparency.meta.com/policies/ad-standards/';
const HEALTH = 'https://transparency.meta.com/policies/ad-standards/restricted-goods-services/health-wellness/';

const INSTAGRAM = '/blog/saglik-turizmi-icin-instagram-reklamlari-nasil-verilir';
const FORM = '/blog/saglik-turizmi-reklam-lead-formu-ve-whatsapp';
const LEADS = '/blog/saglik-turizminde-lead-kalitesi';
const COST = '/blog/saglik-turizminde-hasta-kazanma-maliyeti';
const BUDGET = '/blog/saglik-turizmi-reklam-butcesi-nasil-belirlenir';
const LANDING = '/blog/saglik-turizmi-landing-page-nasil-olmali';
const RULES = '/blog/saglik-turizmi-reklam-mevzuati-2026';
const SERVICE = '/saglik-turizmi-meta-reklamlari';
const CRM = '/hizmetler/saglik-turizmi-crm-yazilimi';

const TR = { guide: true, hasEnglish: true, lang: 'tr', serviceCategory: 'Rehber', updated: '2026-12-30', faqTitle: 'Sık sorulan sorular', sourcesTitle: 'Kaynaklar' };
const EN = { guide: true, hasEnglish: true, lang: 'en', serviceCategory: 'Guide', updated: '2026-12-30', faqTitle: 'Frequently asked questions', sourcesTitle: 'Sources' };

const INSTAGRAM_GUIDE = {
  path: INSTAGRAM,
  tr: {
    ...TR,
    serviceName: 'Sağlık turizmi Instagram reklamları',
    title: 'Sağlık Turizmi Instagram Reklamları Nasıl Verilir?',
    description: 'Klinikler için Instagram ve Meta reklamı rehberi: yetki, ülke ve kitle ayarı, hekim videosu, reddedilen metinler, deneme sırası ve başvuru ölçümü.',
    h1: 'Sağlık turizmi Instagram ve Meta reklamları nasıl verilir?',
    lede: 'Instagram’daki kişi tedavi aramıyor, akışta geziniyor. Bu rehber, o kişiye kliniğinizi kurallara uygun şekilde nasıl tanıtacağınızı anlatır.',
    answer: {
      title: 'Kısa cevap',
      text: 'Sağlık turizmi yetki belgesi olan kurum, yurt dışına dönük ayrı bir hesap üzerinden, Türkçe dışındaki bir dilde reklam verebilir. Tek ülke seçin, Türkiye’yi hedeflemeyin ve otomatik hedef kitleyi kapatın. Hekimin bir soruyu yanıtladığı kısa videoyla başlayın. Sonucu form sayısıyla değil, ulaşılan uygun kişiyle ölçün.',
    },
    sections: [
      {
        id: 'uygunluk',
        title: 'Reklamdan önce neler hazır olmalı?',
        table: {
          head: ['Kontrol', 'Hazır sayılması için'],
          rows: [
            ['Yetki', 'Sağlık turizmi yetki belgesi geçerli ve sitede veya hesapta yayında'],
            ['Hesap', 'Yurt dışına dönük ayrı hesap var ve sağlık turizmi hizmeti açıkça yazıyor'],
            ['Dil', 'Reklam, hesap ve form hedef ülkenin dilinde'],
            ['Logo', 'Sağlık tesisi tanıtımında HealthTürkiye logosu kullanılıyor'],
            ['Cevap', 'O dilde kimin, hangi saatlerde yanıt vereceği belli'],
          ],
        },
        outro: `Aracı kuruluşlar için ek sınırlar vardır; sağlık tesisi izlenimi veremezler. Ayrıntılar [reklam mevzuatı rehberindedir](${RULES}). Bu yazı hukuki görüş yerine geçmez.`,
      },
      {
        id: 'hedef-kitle',
        title: 'Hedef ülke ve kitle nasıl ayarlanır?',
        steps: [
          ['Tek ülke seçin', 'Ülkeleri ayrı reklam setlerinde tutun. Böylece dil, saat ve maliyet farkı birbirine karışmaz.'],
          ['Türkiye’yi seçmeyin', 'Yönetmelik, sosyal medyada hedef kitle olarak yurt içinin seçilmesini yasaklar.'],
          ['Otomatik kitleyi kapatın', 'Yönetmelik otomatik hedef kitle tanımlamalarının kapatılmasını ister. Meta’daki Advantage+ hedef kitle, kimin göreceğini yapay zekâya seçtirir. Bu ayarı her yeni reklam setinde kontrol edin.'],
          ['Yaş sınırını koyun', 'Meta, kozmetik işlem reklamlarının en az 18 yaşındaki kişilere gösterilmesini ister.'],
          ['Yayından sonra yeniden bakın', 'Reklamı kopyaladığınızda veya düzenlediğinizde ayarların değişmediğini kontrol edin.'],
        ],
      },
      {
        id: 'video',
        title: 'Hangi videolarla başlanır?',
        intro: 'Her video tek soruya cevap versin. Konuşma hedef dilde değilse doğru çevrilmiş altyazı ekleyin.',
        table: {
          head: ['Video', 'Cevapladığı soru', 'Dikkat edilecek nokta'],
          rows: [
            ['Hekim anlatıyor', 'Bu işlemi kim yapıyor, süreç nasıl?', 'Hekimin gerçek unvanı kullanılsın, sonuç vaadi olmasın'],
            ['Süreç videosu', 'İlk görüşmeden dönüşe kadar ne olur?', 'Kesin gün sayısı yerine hekim değerlendirmesini anlatın'],
            ['Klinik turu', 'Nereye geleceğim?', 'Başka hastalar ve kişisel bilgiler görünmesin'],
            ['Hasta anlatımı', 'Benim durumumdaki biri ne yaşadı?', 'Belgeli açık rıza gerekir; karşılığında ödeme, indirim veya hediye verilemez'],
          ],
        },
        outro: 'Öncesi ve sonrası görseli kullanılacaksa iki çekim aynı ortamda ve aynı teknik şartlarda yapılır, tarihler yazılır ve görsel üzerinde düzeltme yapılmaz. Hasta iznini dilediği zaman geri alabilir.',
      },
      {
        id: 'metin',
        title: 'Hangi reklam metinleri reddedilebilir?',
        intro: 'Meta, reklamın kişinin sağlık durumunu bildiğini ima etmesine izin vermez. Kişiyi değil, hizmeti anlatın.',
        table: {
          head: ['Riskli ifade', 'Neden?', 'Daha uygun anlatım'],
          rows: [
            ['“Saçlarınız mı dökülüyor?”', 'Kişinin durumuna gönderme yapar', '“Saç ekimi süreci İstanbul’da nasıl ilerliyor?”'],
            ['“Burnunuzdan memnun değil misiniz?”', 'Kişiyi kötü hissettirir', '“Burun estetiği görüşmesinde neler konuşulur?”'],
            ['“Garantili sonuç”', 'Tedavi sonucu garanti edilemez', '“Hekim kararını muayeneden sonra açıklar”'],
            ['“En iyi klinik”', 'Üstünlük iddiasıdır', 'Hekimin uzmanlığını ve yetki belgesini gösterin'],
          ],
        },
        outro: 'Bu cümleler onay garantisi vermez; kararı Meta verir. Reklam reddedilirse gerekçeyi okuyun, metni ve açılan sayfayı birlikte düzeltin. Aynı reklamı yeni hesapla yeniden göndermeyin.',
      },
      {
        id: 'ret',
        title: 'Instagram reklamı neden reddedildi, ne yapmalı?',
        intro: 'Meta reklamları yayından önce çoğunlukla otomatik inceler. İnceleme genellikle 24 saat içinde biter; yayına giren reklam da sonradan yeniden incelenip reddedilebilir.',
        steps: [
          ['Gerekçeyi okuyun', 'Hangi kuralın ihlal edildiğini Reklam Yöneticisi’nde bulun. Tahminle değişiklik yapmayın.'],
          ['Bütün parçaları kontrol edin', 'Meta yalnız metne bakmaz; görsel, video, hedefleme ve reklamın açtığı sayfa da incelenir. Sorun açılış sayfasındaki bir cümle olabilir.'],
          ['Hata sizdeyse düzeltin', 'Reklamı kurala uygun hâle getirip kaydedin. Düzenlenen reklam yeni reklam sayılır ve yeniden incelenir.'],
          ['Hata Meta’daysa itiraz edin', 'Hesap Kalitesi bölümünden kararın yeniden değerlendirilmesini isteyin.'],
          ['Kaydını tutun', 'Reddedilen cümleyi, gerekçeyi ve kabul edilen hâlini yazın. Aynı hatayı ikinci kez yapmazsınız.'],
        ],
        outro: 'Meta’nın onaylaması reklamın Türkiye’deki yönetmeliğe uygun olduğu anlamına gelmez. İki kontrolü ayrı yapın. Tekrarlayan ihlaller reklam hesabının kısıtlanmasına da yol açabilir.',
      },
      {
        id: 'deneme',
        title: 'Reklamlar hangi sırayla denenir?',
        intro: 'Bir seferde tek şeyi değiştirin. Aksi halde sonucu neyin değiştirdiğini anlayamazsınız.',
        steps: [
          ['Önce konu', 'Aynı biçimde iki farklı soru deneyin: örneğin süreç ve hekim.'],
          ['Sonra ilk cümle', 'İyi çalışan konunun açılışını değiştirin.'],
          ['Sonra biçim', 'Aynı içeriği video ve kaydırmalı görsel olarak karşılaştırın.'],
          ['En son başvuru yolu', 'Form, WhatsApp ve [açılış sayfasını](/saglik-turizmi-landing-page) aynı reklamla karşılaştırın.'],
        ],
        outro: `Hangi başvuru yolunun size uygun olduğunu [form mu, WhatsApp mı](${FORM}) rehberinde anlattık. Web sitesine yönlendirecekseniz [açılış sayfası rehberine](${LANDING}) bakın.`,
      },
      {
        id: 'olcum',
        title: 'Instagram reklamının sonucu nasıl ölçülür?',
        table: {
          head: ['Gördüğünüz', 'Olası neden', 'İlk yapılacak'],
          rows: [
            ['İzlenme var, tıklama yok', 'Video bir sonraki adımı söylemiyor', 'Sonuna tek ve açık bir çağrı ekleyin'],
            ['Tıklama var, başvuru yok', 'Sayfa veya form reklamdan farklı bir şey anlatıyor', 'İkisini telefonda art arda deneyin'],
            ['Başvuru var, ulaşılamıyor', 'Form fazla kolay veya cevap geç', 'Telefon doğrulamasını ve arama saatini ekleyin'],
            ['Ulaşılıyor, uygun değil', 'Reklam yanlış beklenti oluşturuyor', 'Ülkeyi, tedaviyi ve koşulları metinde açık yazın'],
          ],
        },
        outro: `Meta, işletme araçlarıyla sağlık bilgisi paylaşılmasını yasaklar; buna tedavi ve işlem bilgisi de girer. Etkinlik adlarına, özel kitle adlarına ve sayfa adresindeki parametrelere hasta veya tedavi bilgisi yazmayın. Uygunluğu CRM kaydında izleyin. Hesap yöntemi [hasta kazanma maliyeti rehberindedir](${COST}).`,
      },
    ],
    faq: [
      ['Sağlık turizmi reklamında fiyat yazılabilir mi?', 'Yönetmelik genel tanıtımda fiyatı yasaklar. Yetkili kurumların yurt dışına dönük tanıtımında ise fiyat, indirim ve kampanya duyurusuna izin verir. Yazacaksanız fiyatın neyi kapsadığını açıklayın ve hedef ülkenin kurallarını da kontrol edin.'],
      ['Klinik hesabımdaki gönderiyi öne çıkarabilir miyim?', 'Hesap Türkçe ve yurt içine dönükse bunu yapmayın. Sponsorlu tanıtım, yurt dışına yönelik ayrı hesapta ve Türkçe dışındaki bir dilde yapılmalıdır.'],
      ['Instagram reklamı mı, Google Ads mi?', 'Hedef dilde tedaviniz aranıyorsa Google daha anlaşılır bir başlangıçtır. Hekimi ve süreci tanıtmak istiyorsanız Instagram uygundur. Bütçe küçükse önce biriyle başlayın.'],
      ['Reklam için kaç takipçi gerekir?', 'Reklam vermek için belirli bir takipçi sayısı aramayın. Ama reklamı gören kişi hesabınıza bakabilir; güncel bilgi, hekim ve iletişim yolu orada olmalıdır.'],
    ],
    sources: [
      ['Resmî Gazete 33075, madde 5, 7 ve 8', PROMOTION],
      ['Meta: Advantage+ hedef kitle (İngilizce)', AUDIENCE],
      ['Meta: gizlilik ihlalleri ve kişisel nitelikler (İngilizce)', ATTRIBUTES],
      ['Meta: sağlık ve zindelik reklamları (İngilizce)', HEALTH],
      ['Meta: Reklam Standartları, inceleme ve itiraz', STANDARDS],
      ['Meta: paylaşılması yasak bilgiler (İngilizce)', PROHIBITED],
    ],
    related: { title: 'Bundan sonra', text: `Reklamı bizim yönetmemizi isterseniz [sağlık turizmi Meta reklamları](${SERVICE}) sayfasına bakın. Tutarı hesaplamak için [reklam bütçesi rehberini](${BUDGET}) kullanabilirsiniz. Google tarafıyla birlikte bütün sıra [sağlık turizmi reklamları](/saglik-turizmi-reklami-nasil-verilir) rehberinde. Hekimin kendi hesabı için kurallar farklıdır: [doktorlar Instagram’da reklam verebilir mi](/blog/doktor-instagram-reklami-verebilir-mi).` },
    cta: { title: 'İlk videonuzun konusunu birlikte seçelim', text: 'Hedef ülkenizi ve tedavinizi yazın; hangi soruyla başlayacağınızı ve başvuruyu nasıl karşılayacağınızı konuşalım.', button: 'Ön Görüşme Al' },
  },
  en: {
    ...EN,
    serviceName: 'Instagram ads for medical tourism',
    title: 'How to Run Instagram Ads for Medical Tourism',
    description: 'Instagram and Meta ads for clinics in Türkiye: authorisation, country and audience settings, doctor videos, risky wording, testing order and measurement.',
    h1: 'How do you run Instagram and Meta ads for medical tourism?',
    lede: 'People on Instagram are scrolling, not searching for treatment. This guide explains how to introduce your clinic to them within the rules.',
    answer: {
      title: 'Short answer',
      text: 'An organisation with a health tourism authorisation can advertise in a language other than Turkish, through a separate account aimed abroad. Choose one country, do not target Türkiye and switch off automatic audiences. Start with a short video in which a doctor answers one question. Judge results by suitable people reached, not by the number of forms.',
    },
    sections: [
      {
        id: 'uygunluk',
        title: 'What should be ready before you advertise?',
        table: {
          head: ['Check', 'Ready when'],
          rows: [
            ['Authorisation', 'The health tourism certificate is valid and published on the site or account'],
            ['Account', 'There is a separate account aimed abroad that clearly states the health tourism service'],
            ['Language', 'The ad, account and form are in the language of the target country'],
            ['Logo', 'The HealthTürkiye logo is used in the health facility’s promotion'],
            ['Replies', 'You know who answers in that language, and when'],
          ],
        },
        outro: `Intermediary organisations face extra limits and must not appear to be a health facility. Our [regulation guide](${RULES}) has the details. This article is not legal advice.`,
      },
      {
        id: 'hedef-kitle',
        title: 'How do you set the country and audience?',
        steps: [
          ['Choose one country', 'Keep countries in separate ad sets, so that differences in language, time and cost do not get mixed up.'],
          ['Do not select Türkiye', 'The regulation bans selecting a domestic audience on social media.'],
          ['Switch off automatic audiences', 'The regulation requires automatic audience definitions to be disabled. Meta’s Advantage+ audience lets AI choose who sees the ad. Check this setting in every new ad set.'],
          ['Set the age limit', 'Meta requires ads for cosmetic procedures to be shown to people aged 18 or over.'],
          ['Check again after launch', 'When you copy or edit an ad, make sure the settings have not changed.'],
        ],
      },
      {
        id: 'video',
        title: 'Which videos should you start with?',
        intro: 'Each video should answer one question. If the speaker does not use the target language, add accurately translated subtitles.',
        table: {
          head: ['Video', 'Question it answers', 'What to watch for'],
          rows: [
            ['Doctor explains', 'Who performs this, and how does it work?', 'Use the doctor’s real title and do not promise results'],
            ['The process', 'What happens from first contact to going home?', 'Explain the medical assessment instead of promising a number of days'],
            ['Clinic tour', 'Where will I be going?', 'Other patients and personal details must not be visible'],
            ['Patient story', 'What was it like for someone like me?', 'Needs documented consent; no payment, discount or gift in return'],
          ],
        },
        outro: 'If you use before and after images, both must be taken in the same setting and technical conditions, show the dates and remain unedited. Patients can withdraw their permission at any time.',
      },
      {
        id: 'metin',
        title: 'Which ad texts may be rejected?',
        intro: 'Meta does not allow ads to imply that you know about a person’s health. Describe the service, not the person.',
        table: {
          head: ['Risky wording', 'Why?', 'A better approach'],
          rows: [
            ['“Are you losing your hair?”', 'Refers to the person’s condition', '“How does a hair transplant in Istanbul work?”'],
            ['“Unhappy with your nose?”', 'Makes the person feel bad', '“What is discussed in a rhinoplasty consultation?”'],
            ['“Guaranteed results”', 'Treatment results cannot be guaranteed', '“The doctor explains the decision after the examination”'],
            ['“The best clinic”', 'A superiority claim', 'Show the doctor’s specialty and the authorisation'],
          ],
        },
        outro: 'These sentences do not guarantee approval; Meta decides. If an ad is rejected, read the reason and correct both the text and the landing page. Do not resubmit the same ad from a new account.',
      },
      {
        id: 'ret',
        title: 'Why was my Instagram ad rejected, and what should I do?',
        intro: 'Meta reviews ads before they run, mostly automatically. The review usually finishes within 24 hours, and a running ad can be reviewed again and rejected later.',
        steps: [
          ['Read the reason', 'Find out in Ads Manager which rule was broken. Do not make changes by guesswork.'],
          ['Check every part', 'Meta looks beyond the text: the image, video, targeting and the page the ad opens are reviewed too. The problem may be a sentence on the landing page.'],
          ['If the mistake is yours, fix it', 'Bring the ad in line with the rule and save it. An edited ad counts as a new ad and is reviewed again.'],
          ['If the mistake is Meta’s, appeal', 'Ask for the decision to be reviewed in Account Quality.'],
          ['Keep a record', 'Write down the rejected sentence, the reason and the version that was accepted, so the mistake is not repeated.'],
        ],
        outro: 'Approval by Meta does not mean the ad complies with the Turkish regulation. Check the two separately. Repeated violations can also lead to restrictions on the ad account.',
      },
      {
        id: 'deneme',
        title: 'In what order should you test ads?',
        intro: 'Change one thing at a time. Otherwise you cannot tell what made the difference.',
        steps: [
          ['Topic first', 'Try two questions in the same format, such as the process and the doctor.'],
          ['Then the opening line', 'Change the start of the topic that worked.'],
          ['Then the format', 'Compare the same content as a video and as a carousel.'],
          ['Contact route last', 'Compare form, WhatsApp and landing page using the same ad.'],
        ],
        outro: `Our [form or WhatsApp guide](${FORM}) helps you choose the contact route. If you send people to your website, see the [landing page guide](${LANDING}).`,
      },
      {
        id: 'olcum',
        title: 'How do you measure Instagram ads?',
        table: {
          head: ['What you see', 'Possible reason', 'What to do first'],
          rows: [
            ['Views but no clicks', 'The video does not say what to do next', 'End with one clear call to action'],
            ['Clicks but no inquiries', 'The page or form does not match the ad', 'Try both on a phone, one after the other'],
            ['Inquiries nobody can reach', 'The form is too easy or replies are late', 'Add phone verification and a preferred call time'],
            ['People reached but not suitable', 'The ad creates the wrong expectation', 'State the country, treatment and conditions clearly'],
          ],
        },
        outro: `Meta bans sharing health information through its business tools, including treatments and procedures. Keep patient and treatment details out of event names, custom audience names and page address parameters. Track suitability in your CRM. The [patient acquisition cost guide](${COST}) explains the calculation.`,
      },
    ],
    faq: [
      ['Can prices appear in medical tourism ads?', 'The Turkish regulation bans prices in general health promotion, but allows price, discount and campaign announcements in promotion aimed abroad by authorised organisations. If you show a price, explain what it covers and check the rules of the target country too.'],
      ['Can I boost a post from my clinic account?', 'Not if the account is in Turkish and aimed at people in Türkiye. Sponsored promotion must run from a separate account aimed abroad, in a language other than Turkish.'],
      ['Instagram ads or Google Ads?', 'If people search for your treatment in the target language, Google is the clearer place to start. Instagram suits introducing the doctor and the process. With a small budget, begin with one.'],
      ['How many followers do I need to advertise?', 'Do not wait for a certain number. People who see the ad may still visit your account, so it should show current information, the doctor and a way to get in touch.'],
    ],
    sources: [
      ['Official Gazette 33075, articles 5, 7 and 8 (in Turkish)', PROMOTION],
      ['Meta: Advantage+ audience', AUDIENCE],
      ['Meta: privacy violations and personal attributes', ATTRIBUTES],
      ['Meta: Advertising Standards, review and appeal', STANDARDS],
      ['Meta: health and wellness advertising', HEALTH],
      ['Meta: prohibited information', PROHIBITED],
    ],
    related: { title: 'What comes next', text: `If you would like us to run the ads, see our [Meta Ads service](${SERVICE}). To work out the amount, use the [budget guide](${BUDGET}).` },
    cta: { title: 'Let us choose the topic of your first video', text: 'Tell us your target country and treatment. We will discuss which question to start with and how to handle inquiries.', button: 'Request a Consultation' },
  },
};

const FORM_GUIDE = {
  path: FORM,
  tr: {
    ...TR,
    serviceName: 'Lead formu ve WhatsApp karşılaştırması',
    title: 'Sağlık Turizmi Lead Formu mu, WhatsApp mı?',
    description: 'Meta lead formu, WhatsApp ve açılış sayfası hangi kliniğe uyar? Form soruları, telefon doğrulama, kişisel veri sınırı, CRM kaydı ve örnek hesap.',
    h1: 'Sağlık turizmi reklamlarında lead formu mu WhatsApp mı?',
    lede: 'Kararı platforma göre değil, ekibinizin cevap düzenine göre verin. Bu rehber üç başvuru yolunu yan yana koyar.',
    answer: {
      title: 'Kısa cevap',
      text: 'Ekibiniz başvuruyu aynı gün arayabiliyorsa Meta lead formu, hedef dilde anında yazışabiliyorsa WhatsApp uygundur. Tedavi uzun açıklama istiyorsa açılış sayfasını seçin. Hangisini seçerseniz seçin, ilk temasta tıbbi bilgi istemeyin ve her başvuruyu kaynağıyla birlikte CRM’e kaydedin.',
    },
    sections: [
      {
        id: 'karsilastirma',
        title: 'Lead formu, WhatsApp ve açılış sayfası nasıl ayrılır?',
        table: {
          head: ['Soru', 'Meta lead formu', 'WhatsApp', 'Açılış sayfası'],
          rows: [
            ['Kişi ne yapar?', 'Instagram veya Facebook’tan çıkmadan form doldurur', 'Doğrudan yazışma açar', 'Siteyi okur, sonra başvurur'],
            ['Ekip ne yapmalı?', 'Aynı gün aramalı veya yazmalı', 'Mesai içinde hızlı yanıt vermeli', 'Sayfayı güncel tutmalı'],
            ['Güçlü yanı', 'Bilgi düzenli gelir', 'Konuşma hemen başlar', 'Kişi daha çok bilgiyle gelir'],
            ['Zayıf yanı', 'İletişim bilgisi hazır geldiği için düşünmeden gönderilebilir', 'Kaydedilmezse takip kaybolur', 'Sayfa yavaş veya eksikse kişi ayrılır'],
            ['Uygun olduğu durum', 'Arama yapan koordinasyon ekibi varsa', 'Hedef dilde yazışan ekip varsa', 'Tedavi ve süreç açıklama istiyorsa'],
          ],
        },
      },
      {
        id: 'ulke-dil',
        title: 'Hedef ülke ve dil kararı nasıl etkiler?',
        bullets: [
          'Kişilerin o ülkede hangi iletişim yolunu kullandığını varsaymayın; gelen başvurulara tercih ettikleri yolu sorun.',
          'Saat farkını yazın. Sizin geceniz hedef ülkenin mesai saatine denk geliyorsa form daha düzenli ilerler.',
          'WhatsApp’a yazan kişi hemen cevap bekler. Mesai dışı için ne zaman döneceğinizi söyleyen kısa bir mesaj hazırlayın. Bu mesajı hastanın dilinde göndermek için [yapay zekâ otomasyonu](/hizmetler/yapay-zeka-otomasyon) kurulabilir.',
          'Meta, Avrupa’ya verilen reklamlarda bazı mesajlaşma ölçülerinin ve kampanya özelliklerinin kullanılamayacağını yazıyor. Kampanyayı planlamadan önce hesabınızda neyin açık olduğuna bakın.',
        ],
      },
      {
        id: 'form-ayari',
        title: 'Meta lead formu nasıl hazırlanır?',
        steps: [
          ['Form türünü seçin', 'Meta’da varsayılan tür “daha fazla hacim”dir. Daha istekli kişiler için “daha yüksek niyet” türünü deneyin ve ikisini uygun başvuruya göre karşılaştırın.'],
          ['Telefon doğrulamayı açın', 'Kişi numarasını tek kullanımlık şifreyle doğrular. Bu özellikler yalnız Reklam Yöneticisi’nde hazırlanan formlarda bulunur.'],
          ['Bir iki eleme sorusu ekleyin', 'Ne zaman gelmeyi düşündüğünü ve hangi dilde görüşmek istediğini sorun.'],
          ['Gizlilik metnini bağlayın', 'Bilginin ne için, kim tarafından kullanılacağını kişinin dilinde açıklayın.'],
          ['Son ekranda beklentiyi yazın', 'Kimin, hangi yoldan ve ne zaman döneceğini söyleyin.'],
        ],
      },
      {
        id: 'saglik-bilgisi',
        title: 'İlk temasta hangi bilgi istenmez?',
        intro: 'Meta, önceden izin almadan reklam formunda sağlık bilgisi sorulmasına izin vermez; tıbbi tedaviler ve hastalıklar da buna girer. İlk temasın amacı zaten kişiye ulaşmaktır. Tıbbi değerlendirme daha sonra, sağlık ekibinin yönettiği güvenli bir yoldan yapılır.',
        table: {
          head: ['Sorulabilir', 'İlk formda istenmez'],
          rows: [
            ['Ad ve iletişim bilgisi', 'Hastalık geçmişi, istenen tedavi ve kullanılan ilaçlar'],
            ['Ülke ve görüşme dili', 'Röntgen, rapor ve vücut fotoğrafı'],
            ['Düşünülen dönem', 'Pasaport veya kimlik numarası'],
            ['Aranmak istenen saat', 'Ödeme bilgisi'],
          ],
        },
        outro: 'Reklam tek bir tedaviyi anlatıyorsa kişinin ilgilendiği işlem zaten bellidir ve başvuru listesi sağlık bilgisi taşıyabilir. Aydınlatma metnini, saklama süresini ve listeye kimlerin erişeceğini hukuk danışmanınızla belirleyin. WhatsApp’ta kişi kendiliğinden fotoğraf gönderirse onu güvenli yola yönlendirin; ekip telefonlarında biriktirmeyin.',
      },
      {
        id: 'crm',
        title: 'Başvuru CRM’e nasıl aktarılır?',
        steps: [
          ['Kaynağı kaydedin', 'Kampanya, reklam ve başvuru yolu kayıtta görünsün. Kaynağı bilinmeyen başvuru bütçe kararına yardım etmez.'],
          ['Aynı kişiyi birleştirin', 'Formu dolduran kişi WhatsApp’tan da yazabilir. Telefon numarasıyla eşleştirip tek kayıt tutun.'],
          ['Bir kişiye atayın', 'Dili ve çalışma saati uygun koordinatör belli olsun; ikinci kişi aynı hastayı yeniden aramasın.'],
          ['Durumu yazın', 'Ulaşıldı, uygun, uygun değil veya cevap yok gibi az sayıda durum yeter. Uygun değilse nedenini ekleyin.'],
          ['İletişimi durdurmayı kolaylaştırın', 'Kişi istemediğini söylediğinde bütün kanallardan mesajı kesin.'],
        ],
        outro: `Meta, form başvurularının CRM sistemine bağlanmasına izin verir. Küçük bir ekipte düzenli bir tablo da başlangıç için yeterlidir. Daha büyük ekipler için [sağlık turizmi CRM yazılımı](${CRM}) sayfasına bakabilirsiniz.`,
      },
      {
        id: 'kalite',
        title: 'Hangisi daha iyi çalıştı, nasıl anlaşılır?',
        intro: 'Aşağıdaki sayılar varsayımdır ve yalnız hesabı gösterir. Formun veya WhatsApp’ın daha iyi olduğu anlamına gelmez.',
        table: {
          head: ['Ölçü', 'Form', 'WhatsApp'],
          rows: [
            ['Harcama', '10.000 TL', '10.000 TL'],
            ['Başvuru', '50', '25'],
            ['Başvuru başına maliyet', '200 TL', '400 TL'],
            ['Uygun başvuru', '5', '8'],
            ['Uygun başvuru başına maliyet', '2.000 TL', '1.250 TL'],
          ],
        },
        outro: `Bu örnekte form daha ucuz başvuru getirir, ama uygun kişi başına daha pahalıya gelir. Kendi karşılaştırmanızda aynı ülkeyi, aynı reklamı ve aynı dönemi kullanın. “Uygun” tanımını baştan yazın; [lead kalitesi rehberi](${LEADS}) bu konuda yardımcı olur.`,
      },
    ],
    faq: [
      ['Form ve WhatsApp aynı anda kullanılabilir mi?', 'Evet, ekibiniz ikisine de yetişebiliyorsa. Her yolu ayrı reklam setinde tutun ve aynı kişiyi CRM’de birleştirin.'],
      ['Meta formundan gelen kişi neden “ben başvurmadım” diyor?', 'Ad, e-posta ve telefon formda hazır gelebilir; kişi hızlıca gönderip unutmuş olabilir. Telefon doğrulama ve bir iki açık soru bunu azaltmaya yardım edebilir. Kısa sürede dönmek de hatırlamasını kolaylaştırır.'],
      ['WhatsApp tıklaması başvuru sayılır mı?', 'Hayır. Tıklama yalnız konuşmanın açıldığını gösterir. Kişi mesaj gönderdiğinde ve ekip kaydettiğinde başvuru sayın.'],
      ['Başvuruya ne kadar sürede dönülmeli?', 'Herkes için geçerli bir dakika sınırı veremeyiz. Tutabileceğiniz bir süre belirleyin, bunu kişiye yazın ve ekibin bu süreye uyup uymadığını ölçün.'],
    ],
    sources: [
      ['Meta: Reklam Standartları, potansiyel müşteri reklamları', STANDARDS],
      ['Meta: lead reklamları (İngilizce)', LEAD_ADS],
      ['Meta: anlık formlu lead reklamları (İngilizce)', INSTANT],
      ['Meta: WhatsApp’a yönlendiren reklamlar (İngilizce)', WHATSAPP],
      ['Meta: paylaşılması yasak bilgiler (İngilizce)', PROHIBITED],
    ],
    related: { title: 'Reklamın geri kalanı', text: `WhatsApp’ı seçtiyseniz önce [WhatsApp otomasyonunu](/blog/saglik-turizmi-whatsapp-otomasyonu) kurun. Video, metin ve kitle ayarı için [Instagram reklamları rehberine](${INSTAGRAM}) bakın. Kampanyayı bizim yönetmemizi isterseniz [sağlık turizmi Meta reklamları](${SERVICE}) sayfasında kapsamı görebilirsiniz.` },
    cta: { title: 'Başvuru yolunuzu birlikte seçelim', text: 'Hedef ülkenizi, ekibinizin dillerini ve çalışma saatlerini yazın; size uygun yolu birlikte belirleyelim.', button: 'Ön Görüşme Al' },
  },
  en: {
    ...EN,
    serviceName: 'Lead forms and WhatsApp compared',
    title: 'Lead Forms or WhatsApp for Medical Tourism Ads?',
    description: 'Meta lead form, WhatsApp or landing page: which suits your clinic? Form questions, phone verification, personal data limits, CRM records and an example.',
    h1: 'Lead form or WhatsApp for medical tourism ads?',
    lede: 'Decide by how your team replies, not by the platform. This guide puts the three contact routes side by side.',
    answer: {
      title: 'Short answer',
      text: 'A Meta lead form suits teams that can call the same day. WhatsApp suits teams that can chat right away in the target language. If the treatment needs a longer explanation, choose a landing page. Whichever you use, do not ask for medical details at first contact, and record every inquiry in your CRM with its source.',
    },
    sections: [
      {
        id: 'karsilastirma',
        title: 'How do the three routes differ?',
        table: {
          head: ['Question', 'Meta lead form', 'WhatsApp', 'Landing page'],
          rows: [
            ['What does the person do?', 'Fills in a form without leaving Instagram or Facebook', 'Opens a chat directly', 'Reads the site, then gets in touch'],
            ['What must the team do?', 'Call or write the same day', 'Reply quickly during working hours', 'Keep the page up to date'],
            ['Strength', 'Information arrives in order', 'The conversation starts at once', 'People arrive better informed'],
            ['Weakness', 'Contact details are prefilled, so it can be sent without much thought', 'Follow-up is lost if chats are not recorded', 'People leave if the page is slow or incomplete'],
            ['Suits', 'A coordination team that makes calls', 'A team that chats in the target language', 'Treatments that need explaining'],
          ],
        },
      },
      {
        id: 'ulke-dil',
        title: 'How do country and language affect the choice?',
        bullets: [
          'Do not assume which channel people in that country prefer. Ask the people who contact you.',
          'Write down the time difference. If your night falls in their working hours, a form is easier to manage.',
          'People who write on WhatsApp expect a quick answer. Prepare a short out-of-hours message saying when you will reply.',
          'Meta states that some messaging metrics and campaign features are unavailable for ads delivered to Europe. Check what is open in your account before planning.',
        ],
      },
      {
        id: 'form-ayari',
        title: 'How do you prepare a Meta lead form?',
        steps: [
          ['Choose the form type', 'Meta’s default is “more volume”. To find more motivated people, try “higher intent” and compare the two by suitable inquiries.'],
          ['Turn on phone verification', 'People confirm their number with a one-time password. These features are available only for forms created in Ads Manager.'],
          ['Add one or two filter questions', 'Ask when they are thinking of coming and which language they prefer.'],
          ['Link the privacy notice', 'Explain in their language who will use the information, and why.'],
          ['Set expectations on the last screen', 'Say who will reply, how and when.'],
        ],
      },
      {
        id: 'saglik-bilgisi',
        title: 'What should you not ask at first contact?',
        intro: 'Without prior permission, Meta does not allow ad forms to ask for health information, and that includes medical treatments and conditions. First contact is about reaching the person anyway. The medical assessment comes later, through a secure route managed by the medical team.',
        table: {
          head: ['Fine to ask', 'Not on the first form'],
          rows: [
            ['Name and contact details', 'Medical history, the treatment wanted and medication'],
            ['Country and preferred language', 'X-rays, reports and body photos'],
            ['Preferred period', 'Passport or identity number'],
            ['Best time to call', 'Payment details'],
          ],
        },
        outro: 'If the ad covers a single treatment, the person’s interest is already clear and the list of inquiries may contain health information. Agree the privacy notice, retention period and access with your legal adviser. If someone sends photos on WhatsApp unasked, direct them to the secure route and do not keep them on staff phones.',
      },
      {
        id: 'crm',
        title: 'How do inquiries reach the CRM?',
        steps: [
          ['Record the source', 'Show the campaign, ad and contact route. An inquiry without a source does not help with budget decisions.'],
          ['Merge the same person', 'Someone who filled in the form may also write on WhatsApp. Match the phone number and keep one record.'],
          ['Assign one person', 'Choose a coordinator with the right language and hours, so that nobody calls the same patient twice.'],
          ['Write down the status', 'A few are enough: reached, suitable, not suitable, no answer. If not suitable, add the reason.'],
          ['Make it easy to stop', 'When someone opts out, stop messages on every channel.'],
        ],
        outro: `Meta allows form leads to be connected to a CRM system. For a small team, a tidy spreadsheet is enough to begin with. Larger teams can look at our [medical tourism CRM](${CRM}).`,
      },
      {
        id: 'kalite',
        title: 'How do you know which one worked better?',
        intro: 'The figures below are assumptions that only show the calculation. They do not mean that forms or WhatsApp are better.',
        table: {
          head: ['Measure', 'Form', 'WhatsApp'],
          rows: [
            ['Spend', 'TRY 10,000', 'TRY 10,000'],
            ['Inquiries', '50', '25'],
            ['Cost per inquiry', 'TRY 200', 'TRY 400'],
            ['Suitable inquiries', '5', '8'],
            ['Cost per suitable inquiry', 'TRY 2,000', 'TRY 1,250'],
          ],
        },
        outro: `In this example the form brings cheaper inquiries but costs more per suitable person. In your own comparison, use the same country, ad and period. Define “suitable” first; our [lead quality guide](${LEADS}) can help.`,
      },
    ],
    faq: [
      ['Can I use a form and WhatsApp at the same time?', 'Yes, if your team can keep up with both. Keep each route in its own ad set and merge the same person in the CRM.'],
      ['Why do some people say they never sent the form?', 'Name, email and phone can be prefilled, so they may have sent it quickly and forgotten. Phone verification and one or two clear questions can help. Replying soon also makes it easier for them to remember.'],
      ['Does a WhatsApp click count as an inquiry?', 'No. A click only shows that the chat was opened. Count it once the person sends a message and your team records it.'],
      ['How quickly should we reply?', 'We cannot give a number of minutes that suits everyone. Choose a time you can keep, tell the person and measure whether the team meets it.'],
    ],
    sources: [
      ['Meta: Advertising Standards, lead ads', STANDARDS],
      ['Meta: lead ads', LEAD_ADS],
      ['Meta: lead ads with instant form', INSTANT],
      ['Meta: ads that click to WhatsApp', WHATSAPP],
      ['Meta: prohibited information', PROHIBITED],
    ],
    related: { title: 'The rest of the campaign', text: `If you choose WhatsApp, set up [WhatsApp automation](/blog/saglik-turizmi-whatsapp-otomasyonu) first. See the [Instagram ads guide](${INSTAGRAM}) for video, text and audience settings. If you would like us to run the campaign, our [Meta Ads service](${SERVICE}) page shows what is included.` },
    cta: { title: 'Let us choose your contact route together', text: 'Tell us your target country, the languages your team speaks and your working hours.', button: 'Request a Consultation' },
  },
};

export const META_ADS_GUIDES = [INSTAGRAM_GUIDE, FORM_GUIDE];
