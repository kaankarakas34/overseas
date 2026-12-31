// Web sitesi ve açılış sayfası rehberlerinin tek kaynağı (TR ve EN); healthTourismGuides.mjs listesi üzerinden yayınlanır.
// Konu ayrımı: hizmetler /hizmetler/web-sitesi-landing-page ve /saglik-turizmi-landing-page sayfalarındadır; burada kurumun kendi başına uygulayacağı bilgi var.
// Dayanak: 33075 sayılı Resmî Gazete madde 5, 7, 8; Google Arama Merkezi (site testi, çok dilli siteler) ve web.dev LCP (25.12.2026'da okundu).
// Dönüşüm oranı, "kaç saniyede çıkar" gibi kaynaksız sayı yazılmaz.

const PROMOTION = 'https://www.resmigazete.gov.tr/eskiler/2025/11/20251112-2.htm';
const LCP = 'https://web.dev/articles/lcp';
const TESTING = 'https://developers.google.com/search/docs/crawling-indexing/website-testing';
const MULTI = 'https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites';
const HREFLANG = 'https://developers.google.com/search/docs/specialty/international/localized-versions';

const LANDING = '/blog/saglik-turizmi-landing-page-nasil-olmali';
const SITE = '/saglik-turizmi-web-sitesi';
const LANGUAGES = '/saglik-turizmi/cok-dilli-web-sitesi';
const FORM = '/blog/saglik-turizmi-reklam-lead-formu-ve-whatsapp';
const LEADS = '/blog/saglik-turizminde-lead-kalitesi';
const RULES = '/blog/saglik-turizmi-reklam-mevzuati-2026';
const WEB_SERVICE = '/hizmetler/web-sitesi-landing-page';
const LANDING_SERVICE = '/saglik-turizmi-landing-page';
const SEO_SERVICE = '/hizmetler/uluslararasi-seo-hizmeti';

const TR = { guide: true, hasEnglish: true, lang: 'tr', serviceCategory: 'Rehber', updated: '2026-12-25', faqTitle: 'Sık sorulan sorular', sourcesTitle: 'Kaynaklar' };
const EN = { guide: true, hasEnglish: true, lang: 'en', serviceCategory: 'Guide', updated: '2026-12-25', faqTitle: 'Frequently asked questions', sourcesTitle: 'Sources' };

const LANDING_GUIDE = {
  path: LANDING,
  tr: {
    ...TR,
    serviceName: 'Sağlık turizmi landing page rehberi',
    title: 'Sağlık Turizmi Landing Page Nasıl Olmalı?',
    description: 'Klinik landing page kontrol listesi: ilk ekran, hekim ve yetki bilgisi, form alanları, sayfa hızı, A/B testi ve başvurunun CRM ile ölçülmesi.',
    h1: 'Sağlık turizmi landing page nasıl olmalı?',
    lede: 'Reklama tıklayan kişi tek bir sorunun cevabı için gelir. Bu kontrol listesi, sayfanın o cevabı verip vermediğini görmenize yardım eder.',
    answer: {
      title: 'Kısa cevap',
      text: 'Sağlık turizmi landing page tek tedaviyi, tek dilde ve tek iletişim yoluyla anlatır. İlk ekranda reklamdaki konu, kurumun adı ve başvuru yolu görünür. Devamında süreç, hekim, riskler ve yetki bilgisi gelir. Form yalnız geri dönmek için gereken bilgiyi ister. Başarı, uygun başvuruyla ölçülür.',
    },
    sections: [
      {
        id: 'kontrol-listesi',
        title: 'Klinik landing page kontrol listesi',
        intro: 'Sayfayı telefonda açın ve sırayla işaretleyin.',
        table: {
          head: ['Bölüm', 'Olması gereken', 'Sık görülen hata'],
          rows: [
            ['İlk ekran', 'Reklamdaki tedavi, şehir ve kurum adı', 'Genel bir slogan ve büyük bir görsel'],
            ['Süreç', 'İlk görüşmeden kontrole kadar adımlar', 'Herkes için kesin gün ve sonuç yazmak'],
            ['Hekim', 'Ad, uzmanlık ve gerçek fotoğraf', '“Uzman kadromuz” deyip isim vermemek'],
            ['Riskler', 'Hekimin onayladığı kısa bilgi', 'Riskten hiç söz etmemek'],
            ['Yetki', 'Yetki belgesi ve HealthTürkiye logosu', 'Doğrulanamayan rozetler'],
            ['Başvuru', 'Kısa form, kimin ne zaman döneceği', 'Aynı ekranda dört ayrı düğme'],
          ],
        },
      },
      {
        id: 'ana-sayfadan-farki',
        title: 'Reklam neden ana sayfaya gitmemeli?',
        intro: 'Ana sayfa kurumu tanıtır, landing page ise reklamdaki konuyu sürdürür. Kişi diş implantı reklamına tıklayıp bütün branşların listesini görürse aradığını yeniden bulmak zorunda kalır.',
        bullets: [
          'Reklamdaki tedavi ve vaat, sayfanın başlığında aynı sözcüklerle görünsün.',
          'Menüyü kısaltabilirsiniz, ama kurum bilgisi, iletişim ve gizlilik metni ulaşılabilir kalsın.',
          'Her ülke için ayrı sayfa gerekmez. Dil, süreç veya sorular değişiyorsa ayırın.',
        ],
        outro: `Kurumun bütün sitesini planlıyorsanız [sağlık turizmi web sitesi rehberine](${SITE}) bakın.`,
      },
      {
        id: 'form',
        title: 'Formda hangi alanlar olmalı?',
        table: {
          head: ['Alan', 'Neden?'],
          rows: [
            ['Ad', 'Kişiye nasıl hitap edileceğini bilmek için'],
            ['Telefon veya e-posta', 'Geri dönmek için; ülke kodu seçilebilsin'],
            ['Ülke ve görüşme dili', 'Doğru koordinatöre yönlendirmek için'],
            ['Uygun saat', 'Saat farkında boşa aramamak için'],
          ],
        },
        outro: `Rapor, röntgen ve fotoğrafı bu formda istemeyin. Hata mesajları ve teşekkür ekranı da sayfanın dilinde olsun. Form ile WhatsApp arasında kararsızsanız [iki yolu karşılaştırdık](${FORM}).`,
      },
      {
        id: 'hiz',
        title: 'Sayfa ne kadar hızlı açılmalı?',
        intro: 'Google, ana içeriğin 2,5 saniye veya daha kısa sürede görünmesini önerir. Bu süre, ziyaretlerin dörtte üçünde tutturulmalıdır ve telefonla bilgisayar ayrı ölçülür.',
        bullets: [
          'İlk ekrandaki görseli küçültün; videoyu otomatik başlatmayın.',
          'Kullanmadığınız sohbet, ısı haritası ve reklam kodlarını kaldırın.',
          'Sayfayı hedef ülkeden ve gerçek bir telefondan deneyin.',
        ],
      },
      {
        id: 'ab-testi',
        title: 'Klinik landing page A/B testi nasıl yapılır?',
        steps: [
          ['Önce engeli bulun', 'Formu açıp göndermeyenlere ve ekibe gelen sorulara bakın.'],
          ['Tek şeyi değiştirin', 'Başlık, form uzunluğu veya bölüm sırası. İkisini birden değiştirirseniz sonucu açıklayamazsınız.'],
          ['Yeterli veri toplayın', 'Google da testin süresinin trafiğe ve dönüşüme göre değiştiğini söyler. Az ziyaretle kazanan ilan etmeyin.'],
          ['Arama motorunu yanıltmayın', 'Test ayrı adresteyse geçici (302) yönlendirme ve asıl sayfayı gösteren canonical etiketi kullanın.'],
          ['Testi kapatın', 'Karar verince eski kodu ve deneme adreslerini kaldırın.'],
        ],
        outro: 'Ayda birkaç başvuru alan bir sayfada A/B testi çoğu zaman sonuç vermez. O durumda beş kişiye sayfayı okutup nerede takıldıklarını dinlemek daha hızlıdır.',
      },
      {
        id: 'olcum',
        title: 'Landing page dönüşüm oranı nasıl okunur?',
        intro: 'Landing page dönüşüm oranı, başvuru sayısının ziyaret sayısına bölünmesidir. Tek başına yetmez: kolay bir form oranı yükseltip uygun başvuruyu düşürebilir.',
        table: {
          head: ['Ölçü', 'Nerede bakılır?'],
          rows: [
            ['Ziyaret ve form gönderimi', 'Web analitiği'],
            ['Ulaşılan kişi', 'CRM kaydı'],
            ['Uygun başvuru', 'CRM’de ekibin işaretlediği durum'],
            ['Uygun olmama nedeni', 'CRM’de kısa not'],
          ],
        },
        outro: `CRM form entegrasyonunu yayından önce gerçek bir deneme başvurusuyla sınayın; kampanya bilgisi kayda düşmeli. “Uygun” tanımını [lead kalitesi rehberiyle](${LEADS}) yazabilirsiniz.`,
      },
    ],
    faq: [
      ['Landing page’e fiyat yazılır mı?', 'Yetkili kurumlar yurt dışına dönük tanıtımda fiyat ve indirim duyurabilir; genel tanıtımda bu yasaktır. Yazacaksanız fiyatın neyi kapsadığını ve hekim değerlendirmesiyle değişebileceğini de belirtin.'],
      ['İyi bir dönüşüm oranı yüzde kaçtır?', 'Ülke, tedavi, reklam ve form değiştikçe oran da değişir. Başkasının oranı yerine kendi sayfanızın geçen ayını ölçü alın.'],
      ['Hasta yorumu ve öncesi-sonrası görseli konabilir mi?', 'Yetki belgeli tesisin yurt dışına dönük sitesinde, belgelenmiş açık rızayla kullanılabilir. Görsele düzeltme yapılmaz, çekim koşulları aynı olur ve tarihler yazılır.'],
      ['Landing page Google aramasında çıkmalı mı?', 'Yalnız reklam için hazırlanmış kısa sayfanın çıkması gerekmez. Aynı konuyu anlatan asıl tedavi sayfanız varsa aramada o görünmelidir.'],
    ],
    sources: [
      ['web.dev: Largest Contentful Paint (İngilizce)', LCP],
      ['Google Arama Merkezi: site testleri (İngilizce)', TESTING],
      ['Resmî Gazete 33075, madde 5, 7 ve 8', PROMOTION],
    ],
    related: { title: 'Sayfayı biz hazırlayalım isterseniz', text: `Kapsamı [sağlık turizmi landing page hizmetinde](${LANDING_SERVICE}) anlattık. Reklam tarafı için [Google Ads](/saglik-turizmi-google-ads) ve [Meta reklamları](/saglik-turizmi-meta-reklamlari) sayfalarına bakabilirsiniz.` },
    cta: { title: 'Sayfanızı birlikte kontrol edelim', text: 'Reklamınızı ve açtığı sayfayı gönderin; kişinin nerede durduğuna birlikte bakalım.', button: 'Ön Görüşme Al' },
  },
  en: {
    ...EN,
    serviceName: 'Medical tourism landing page guide',
    title: 'What Makes a Good Medical Tourism Landing Page?',
    description: 'A landing page checklist for clinics: first screen, doctor and authorisation details, form fields, page speed, A/B tests and measuring inquiries in a CRM.',
    h1: 'What makes a good medical tourism landing page?',
    lede: 'People who click an ad come for one answer. This checklist helps you see whether your page gives it.',
    answer: {
      title: 'Short answer',
      text: 'A medical tourism landing page covers one treatment, in one language, with one way to get in touch. The first screen shows the topic of the ad, the name of the clinic and how to apply. The process, doctor, risks and authorisation follow. The form asks only for what you need to reply. Success is measured by suitable inquiries.',
    },
    sections: [
      {
        id: 'kontrol-listesi',
        title: 'Landing page checklist for clinics',
        intro: 'Open the page on a phone and go through the list.',
        table: {
          head: ['Part', 'What it needs', 'Common mistake'],
          rows: [
            ['First screen', 'The treatment in the ad, the city and the clinic’s name', 'A general slogan and a large image'],
            ['Process', 'Steps from first contact to follow-up', 'Promising everyone an exact number of days or a result'],
            ['Doctor', 'Name, specialty and a real photo', 'Saying “our expert team” without naming anyone'],
            ['Risks', 'Short information approved by the doctor', 'Not mentioning risks at all'],
            ['Authorisation', 'The certificate and the HealthTürkiye logo', 'Badges nobody can verify'],
            ['Inquiry', 'A short form, who will reply and when', 'Four different buttons on one screen'],
          ],
        },
      },
      {
        id: 'ana-sayfadan-farki',
        title: 'Why shouldn’t ads lead to the homepage?',
        intro: 'The homepage introduces the organisation; the landing page continues the ad. If someone clicks an ad about dental implants and sees a list of every department, they have to start looking again.',
        bullets: [
          'Repeat the treatment and message of the ad in the page heading.',
          'You can shorten the menu, but keep company details, contact information and the privacy notice within reach.',
          'You do not need a page for every country. Separate them when the language, process or questions differ.',
        ],
        outro: `If you are planning the whole site, see our [medical tourism website guide](${SITE}).`,
      },
      {
        id: 'form',
        title: 'Which form fields do you need?',
        table: {
          head: ['Field', 'Why?'],
          rows: [
            ['Name', 'To know how to address the person'],
            ['Phone or email', 'To reply; let people choose a country code'],
            ['Country and preferred language', 'To reach the right coordinator'],
            ['Best time to call', 'To avoid wasted calls across time zones'],
          ],
        },
        outro: `Do not ask for reports, X-rays or photos here. Error messages and the thank-you screen should be in the language of the page. If you are unsure between a form and WhatsApp, we [compared the two](${FORM}).`,
      },
      {
        id: 'hiz',
        title: 'How fast should the page load?',
        intro: 'Google recommends that the main content appears within 2.5 seconds. This should hold for three quarters of visits, measured separately for phones and computers.',
        bullets: [
          'Compress the image on the first screen and do not start videos automatically.',
          'Remove chat, heatmap and ad scripts you no longer use.',
          'Test the page from the target country on a real phone.',
        ],
      },
      {
        id: 'ab-testi',
        title: 'How do you A/B test a clinic landing page?',
        steps: [
          ['Find the obstacle first', 'Look at people who open the form but do not send it, and at the questions your team receives.'],
          ['Change one thing', 'The heading, form length or section order. If you change two, you cannot explain the result.'],
          ['Collect enough data', 'Google also notes that the time needed depends on traffic and conversions. Do not declare a winner after a few visits.'],
          ['Do not mislead search engines', 'If the test uses another address, use a temporary (302) redirect and a canonical tag pointing to the original.'],
          ['Close the test', 'Once you decide, remove the old code and test addresses.'],
        ],
        outro: 'A page with a few inquiries a month is usually too small for an A/B test. Asking five people to read it and listening to where they get stuck is quicker.',
      },
      {
        id: 'olcum',
        title: 'How do you read the conversion rate?',
        intro: 'The conversion rate is the number of inquiries divided by the number of visits. It is not enough by itself: an easy form can raise the rate and lower the number of suitable inquiries.',
        table: {
          head: ['Measure', 'Where to look'],
          rows: [
            ['Visits and forms sent', 'Web analytics'],
            ['People reached', 'CRM record'],
            ['Suitable inquiries', 'Status set by your team in the CRM'],
            ['Reason for not being suitable', 'A short note in the CRM'],
          ],
        },
        outro: `Test the CRM connection with a real trial inquiry before launch; the campaign should appear in the record. Our [lead quality guide](${LEADS}) helps you define “suitable”.`,
      },
    ],
    faq: [
      ['Can a landing page show prices?', 'Authorised organisations may announce prices and discounts in promotion aimed abroad; general promotion may not. If you show a price, explain what it covers and that the medical assessment may change it.'],
      ['What is a good conversion rate?', 'It changes with the country, treatment, ad and form. Compare your page with its own previous month, not with somebody else’s figure.'],
      ['Can I use patient reviews and before and after photos?', 'An authorised facility can use them on its site aimed abroad, with documented consent. Images must be unedited, taken under the same conditions and dated.'],
      ['Should a landing page appear in Google Search?', 'A short page made only for ads does not have to. If you have a main treatment page on the same topic, that is the one that should appear.'],
    ],
    sources: [
      ['web.dev: Largest Contentful Paint', LCP],
      ['Google Search Central: website testing', TESTING],
      ['Official Gazette 33075, articles 5, 7 and 8 (in Turkish)', PROMOTION],
    ],
    related: { title: 'If you would like us to build it', text: `Our [landing page service](${LANDING_SERVICE}) explains what is included. For the ads, see [Google Ads](/saglik-turizmi-google-ads) and [Meta Ads](/saglik-turizmi-meta-reklamlari).` },
    cta: { title: 'Let us check your page together', text: 'Send us your ad and the page it opens. We will look at where people stop.', button: 'Request a Consultation' },
  },
};

const SITE_GUIDE = {
  path: SITE,
  tr: {
    ...TR,
    serviceName: 'Sağlık turizmi web sitesi rehberi',
    title: 'Sağlık Turizmi Web Sitesi Nasıl Olmalı?',
    description: 'Sağlık turizmi web sitesinde hangi sayfalar olmalı, yönetmelik neyi ister, hasta neye bakarak güvenir ve site yenilenirken neler korunur?',
    h1: 'Sağlık turizmi web sitesi nasıl olmalı?',
    lede: 'Yurt dışındaki hasta kliniğinizi önce sitenizden tanır. Bu rehber hangi sayfaların gerektiğini, kuralları ve yenileme sırasını anlatır.',
    answer: {
      title: 'Kısa cevap',
      text: 'Sağlık turizmi web sitesi yurt dışına dönük ayrı bir site olmalı; hedef dilde tedaviyi, hekimi, süreci ve iletişimi anlatmalıdır. Yetki belgesi ve HealthTürkiye logosu görünmelidir. Her önemli tedavinin kendi sayfası olur. Tıbbi metni hekim onaylar. Site yayına çıkınca iş bitmez; bilgiler düzenli yenilenir.',
    },
    sections: [
      {
        id: 'sayfalar',
        title: 'Hangi sayfalar gerekir?',
        table: {
          head: ['Sayfa', 'Cevapladığı soru', 'Kim onaylar?'],
          rows: [
            ['Ana sayfa', 'Bu kurum ne yapıyor, nerede?', 'Yönetim'],
            ['Tedavi sayfaları', 'Bana uygun mu, süreç nasıl, riskler neler?', 'İlgili hekim'],
            ['Hekim sayfaları', 'Beni kim tedavi edecek?', 'Hekimin kendisi'],
            ['Seyahat ve takip', 'Ne kadar kalacağım, dönünce kime yazacağım?', 'Hasta koordinasyonu'],
            ['Kurum ve yetki', 'Bu kurum gerçek ve yetkili mi?', 'Yönetim ve hukuk'],
            ['İletişim ve gizlilik', 'Nasıl ulaşırım, bilgim ne olur?', 'Hukuk'],
          ],
        },
        outro: 'Az sayıda dolu sayfa, onlarca boş sayfadan iyidir. Yalnız gerçekten sunduğunuz tedaviler için sayfa açın.',
      },
      {
        id: 'mevzuat',
        title: 'Yönetmelik sitede ne ister?',
        bullets: [
          'Yurt dışına dönük tanıtım, sağlık turizmi hizmetini açıkça belirten ayrı bir sitede veya hesapta yapılır.',
          'Sağlık turizmi yetki belgesi bu sitede yayınlanır.',
          'Sağlık tesisi tanıtımında HealthTürkiye logosu kullanılır.',
          'Sitenin adı ve adresi kurumun kendi adıyla uyumlu olur.',
          'Hasta anlatımı ve görseli için belgelenmiş açık rıza gerekir; karşılığında ödeme veya indirim verilmez.',
        ],
        outro: `Kuralların tamamı [reklam mevzuatı rehberindedir](${RULES}). Yayından önce sitenizi hukuk danışmanınıza gösterin.`,
      },
      {
        id: 'guven',
        title: 'Uluslararası hasta neye bakarak güvenir?',
        intro: 'Güven, kişinin kontrol edebildiği bilgiyle oluşur.',
        table: {
          head: ['Zayıf', 'Daha iyi'],
          rows: [
            ['“Dünya standartlarında hizmet”', 'Belgenin adı, tarihi ve doğrulama bağlantısı'],
            ['“Uzman ekibimiz”', 'Hekimin adı, uzmanlığı ve eğitimi'],
            ['Hazır stok hasta fotoğrafı', 'Kliniğin kendi fotoğrafı'],
            ['“Binlerce mutlu hasta”', 'Kaynağı gösterilebilen bilgi; yoksa hiç yazmamak'],
            ['Yalnız form', 'Açık adres, telefon ve çalışma saatleri'],
          ],
        },
      },
      {
        id: 'yenileme',
        title: 'Eski siteyi yenilerken ne korunmalı?',
        steps: [
          ['Adresleri listeleyin', 'Hangi sayfa ziyaret, başvuru veya bağlantı alıyor, bilin.'],
          ['İyi metni taşıyın', 'Çalışan sayfayı yeni tasarım için silmeyin.'],
          ['Yönlendirme planı yazın', 'Adresi değişen her sayfa kendi karşılığına kalıcı olarak yönlensin; hepsi ana sayfaya gitmesin.'],
          ['Formu ve ölçümü deneyin', 'Her dilde gerçek bir deneme başvurusu gönderin.'],
          ['Yayından sonra izleyin', 'İlk haftalarda bulunamayan sayfaları ve düşen başvuruları kontrol edin.'],
        ],
        outro: `Yenilemeyi bir ajansa verecekseniz [sağlık turizmi web sitesi tasarımı](${WEB_SERVICE}) sayfasındaki beş soruyla başlayın.`,
      },
      {
        id: 'bakim',
        title: 'Siteyi kim, ne sıklıkla güncellemeli?',
        intro: 'Aşağıdaki düzen bir öneridir. Hekim ayrılır veya tedavi değişirse beklemeden güncelleyin.',
        table: {
          head: ['Ne zaman?', 'Ne kontrol edilir?'],
          rows: [
            ['Her ay', 'Form, telefon, WhatsApp ve bozuk bağlantılar'],
            ['Üç ayda bir', 'Hekim listesi, süreç bilgisi ve sık sorulan sorular'],
            ['Yılda bir', 'Yetki belgesi, gizlilik metni ve tıbbi içeriklerin hekim onayı'],
          ],
        },
      },
    ],
    faq: [
      ['Mevcut Türkçe sitemize İngilizce ekleyebilir miyiz?', 'Türkiye’deki hastaya bilgi veren siteyle yurt dışına dönük tanıtımı ayırın. Yönetmelik yurt dışı tanıtımı için ayrı site veya hesap ister. Yapıyı kurmadan önce hukuk danışmanınızla netleştirin.'],
      ['Sağlık turizmi web sitesi kaça mal olur?', 'Sayfa sayısı, dil sayısı, özel tasarım, CRM bağlantısı ve metin üretimi tutarı değiştirir. Teklifleri karşılaştırırken bu kalemlerin ve sitenin sahipliğinin yazılı olmasını isteyin.'],
      ['Hazır tema kullanılabilir mi?', 'Evet. Hız, çok dilli yapı, form ve düzenleme kolaylığı yeterliyse hazır tema iş görür. Önemli olan içeriğin ve hesapların size ait olmasıdır.'],
      ['Siteye canlı sohbet gerekli mi?', 'Ekibiniz o dilde ve o saatlerde cevap verebiliyorsa yararlıdır. Cevapsız kalan sohbet yerine dönüş saatini yazan kısa bir form koyun.'],
    ],
    sources: [
      ['Resmî Gazete 33075, madde 5, 7 ve 8', PROMOTION],
      ['Google Arama Merkezi: site taşıma (İngilizce)', 'https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes'],
    ],
    related: { title: 'Sıradaki adım', text: `Birden çok dilde yayın yapacaksanız [çok dilli site planını](${LANGUAGES}), reklam sayfası hazırlayacaksanız [landing page kontrol listesini](${LANDING}) okuyun. Siteyi bizim kurmamızı isterseniz kapsam [web sitesi tasarımı](${WEB_SERVICE}) sayfasındadır.` },
    cta: { title: 'Sitenizi birlikte inceleyelim', text: 'Adresinizi ve hedef ülkenizi yazın; önce hangi sayfanın düzeltilmesi gerektiğini konuşalım.', button: 'Ön Görüşme Al' },
  },
  en: {
    ...EN,
    serviceName: 'Medical tourism website guide',
    title: 'What Should a Medical Tourism Website Include?',
    description: 'Which pages a medical tourism website needs, what the Turkish regulation requires, what builds patient trust and what to keep when you redesign the site.',
    h1: 'What should a medical tourism website include?',
    lede: 'Patients abroad first meet your clinic through its website. This guide covers the pages you need, the rules and the order of a redesign.',
    answer: {
      title: 'Short answer',
      text: 'A medical tourism website should be a separate site aimed abroad that explains the treatment, doctor, process and contact details in the target language. The authorisation certificate and HealthTürkiye logo should be visible. Each important treatment gets its own page, and a doctor approves medical text. The work continues after launch: information needs regular updates.',
    },
    sections: [
      {
        id: 'sayfalar',
        title: 'Which pages do you need?',
        table: {
          head: ['Page', 'Question it answers', 'Who approves it?'],
          rows: [
            ['Homepage', 'What does this organisation do, and where?', 'Management'],
            ['Treatment pages', 'Is it suitable for me, how does it work, what are the risks?', 'The relevant doctor'],
            ['Doctor pages', 'Who will treat me?', 'The doctor'],
            ['Travel and follow-up', 'How long will I stay, and who do I contact at home?', 'Patient coordination'],
            ['Company and authorisation', 'Is this organisation real and authorised?', 'Management and legal'],
            ['Contact and privacy', 'How do I get in touch, and what happens to my data?', 'Legal'],
          ],
        },
        outro: 'A few complete pages are better than dozens of empty ones. Only create pages for treatments you really offer.',
      },
      {
        id: 'mevzuat',
        title: 'What does the Turkish regulation require?',
        bullets: [
          'Promotion aimed abroad runs on a separate site or account that clearly states the health tourism service.',
          'The health tourism authorisation certificate is published on that site.',
          'The HealthTürkiye logo is used in the health facility’s promotion.',
          'The name and address of the site match the organisation’s own name.',
          'Patient stories and images need documented consent, with no payment or discount in return.',
        ],
        outro: `Our [regulation guide](${RULES}) covers the rules in full. Show the site to your legal adviser before launch.`,
      },
      {
        id: 'guven',
        title: 'What makes international patients trust a clinic?',
        intro: 'Trust comes from information people can check.',
        table: {
          head: ['Weak', 'Better'],
          rows: [
            ['“World-class service”', 'The name and date of the certificate, with a link to verify it'],
            ['“Our expert team”', 'The doctor’s name, specialty and education'],
            ['Stock photos of patients', 'Photos of your own clinic'],
            ['“Thousands of happy patients”', 'Information with a source, or nothing at all'],
            ['Only a form', 'Full address, phone number and opening hours'],
          ],
        },
      },
      {
        id: 'yenileme',
        title: 'What should you keep during a redesign?',
        steps: [
          ['List the addresses', 'Know which pages receive visits, inquiries or links.'],
          ['Carry over good text', 'Do not delete a page that works for the sake of a new design.'],
          ['Write a redirect plan', 'Permanently redirect every changed address to its own equivalent, not all to the homepage.'],
          ['Test forms and tracking', 'Send a real trial inquiry in every language.'],
          ['Watch the site after launch', 'Check missing pages and falling inquiries in the first weeks.'],
        ],
      },
      {
        id: 'bakim',
        title: 'Who should update the site, and how often?',
        intro: 'The schedule below is a suggestion. If a doctor leaves or a treatment changes, update the site right away.',
        table: {
          head: ['When?', 'What to check'],
          rows: [
            ['Monthly', 'Form, phone, WhatsApp and broken links'],
            ['Every three months', 'Doctor list, process details and common questions'],
            ['Yearly', 'Authorisation certificate, privacy notice and doctors’ approval of medical content'],
          ],
        },
      },
    ],
    faq: [
      ['Can we add English to our Turkish site?', 'Keep information for patients in Türkiye separate from promotion aimed abroad. The regulation asks for a separate site or account for the latter. Settle the structure with your legal adviser first.'],
      ['How much does a medical tourism website cost?', 'The number of pages and languages, custom design, CRM connection and writing all change the price. When comparing offers, ask for these items and the ownership of the site in writing.'],
      ['Can we use a ready-made theme?', 'Yes, if its speed, languages, forms and editing are good enough. What matters is that the content and accounts belong to you.'],
      ['Do we need live chat?', 'It helps if your team can answer in that language at those hours. Otherwise, use a short form that says when you will reply.'],
    ],
    sources: [
      ['Official Gazette 33075, articles 5, 7 and 8 (in Turkish)', PROMOTION],
      ['Google Search Central: site moves', 'https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes'],
    ],
    related: { title: 'What comes next', text: `If you will publish in several languages, read the [multilingual site plan](${LANGUAGES}). For ad pages, use the [landing page checklist](${LANDING}). If you would like us to build the site, see [website design](${WEB_SERVICE}).` },
    cta: { title: 'Let us review your site together', text: 'Tell us your address and target country. We will discuss which page to fix first.', button: 'Request a Consultation' },
  },
};

const LANGUAGE_GUIDE = {
  path: LANGUAGES,
  tr: {
    ...TR,
    serviceName: 'Çok dilli web sitesi planı',
    title: 'Çok Dilli Sağlık Turizmi Web Sitesi Nasıl Kurulur?',
    description: 'Çok dilli sağlık turizmi web sitesi planı: hangi dille başlanır, adres yapısı nasıl seçilir, çeviriyi kim onaylar, hreflang nasıl eklenir?',
    h1: 'Çok dilli sağlık turizmi web sitesi nasıl planlanır?',
    lede: 'Dil eklemek düğme eklemek değildir; o dilde cevap verecek ekip de gerekir. Bu plan, dili, adresi ve çeviriyi hangi sırayla ele alacağınızı gösterir.',
    answer: {
      title: 'Kısa cevap',
      text: 'Önce ekibinizin yazışabildiği tek dille başlayın. Her dile ayrı adres verin; alt klasör çoğu klinik için en kolay yoldur. Önce en önemli tedavi sayfalarını çevirin ve tıbbi metni o dili bilen bir sağlık uzmanına okutun. Dil sürümlerini hreflang ile birbirine bağlayın, ziyaretçiyi otomatik yönlendirmeyin.',
    },
    sections: [
      {
        id: 'dil-secimi',
        title: 'Hangi dille başlanmalı?',
        table: {
          head: ['Soru', 'Evetse', 'Hayırsa'],
          rows: [
            ['O dilde başvuru geliyor mu?', 'Önceliği yükseltin', 'Talebi küçük bir reklamla deneyin'],
            ['O dilde yazışacak biri var mı?', 'Sayfaları hazırlayın', 'Önce ekibi veya tercümanı ayarlayın'],
            ['Tıbbi metni kontrol edecek biri var mı?', 'Tedavi sayfalarını çevirin', 'Yalnız kurum ve iletişim bilgisiyle başlayın'],
            ['O ülkenin reklam kurallarını biliyor musunuz?', 'Yayına hazırlayın', 'Yerel hukuk desteği alın'],
          ],
        },
        outro: 'Beş yarım dil yerine iki tamamlanmış dil yayınlayın. Yarım kalan dil, hastayı ortada bırakır.',
      },
      {
        id: 'adres',
        title: 'Alt klasör mü, ayrı alan adı mı?',
        table: {
          head: ['Yapı', 'Örnek', 'Ne zaman uygun?', 'Zorluğu'],
          rows: [
            ['Alt klasör', 'ornek.com/de/', 'Tek ekip ve tek site yönetiliyorsa', 'Ülke ayrımı adresten her zaman anlaşılmaz'],
            ['Alt alan adı', 'de.ornek.com', 'Dilleri ayrı ekipler yönetiyorsa', 'Ek kurulum gerekir'],
            ['Ülke alan adı', 'ornek.de', 'O ülkeye uzun süreli yatırım varsa', 'Her site ayrı bakım ve bütçe ister'],
          ],
        },
        outro: 'Google her dil için ayrı adres kullanılmasını önerir. Dili “?loc=de” gibi bir parametreyle ayırmayı önermez.',
      },
      {
        id: 'sira',
        title: 'Hangi sayfalar önce çevrilir?',
        steps: [
          ['Başvuru yolu', 'İletişim, form, hata mesajları, teşekkür ekranı ve gizlilik metni.'],
          ['En çok sorulan tedavi', 'Tek bir tedavi sayfası, süreç ve hekim bilgisiyle birlikte.'],
          ['Kurum bilgisi', 'Adres, yetki belgesi ve hekim sayfaları.'],
          ['Diğer tedaviler', 'Başvuru ve arama verisine göre sırayla.'],
          ['Rehber yazıları', 'O ülkedeki hastaların gerçekten sorduğu konular.'],
        ],
      },
      {
        id: 'yerellestirme',
        title: 'Çeviri ile yerelleştirme arasındaki fark nedir?',
        intro: 'Çeviri cümleyi aktarır. Yerelleştirme, o ülkedeki hastanın sorusuna cevap verir.',
        table: {
          head: ['Konu', 'Yalnız çeviri', 'Yerelleştirme'],
          rows: [
            ['Tedavi adı', 'Sözlük karşılığı', 'Hastaların arattığı ad'],
            ['Seyahat', '“Havaalanından alıyoruz”', 'O ülkeden ulaşım ve dönüş sonrası takip'],
            ['Tarih ve saat', 'Türkiye biçimi', 'O ülkenin biçimi ve saat farkı'],
            ['Kurallar', 'Türkiye’deki metin', 'Hedef ülkenin sağlık reklamı kuralları'],
          ],
        },
        outro: 'Yapay zekâ ilk taslağı hazırlayabilir. Tıbbi terimi, dozu, riski ve hukuki cümleyi o dili bilen yetkili bir kişi onaylamadan yayınlamayın.',
      },
      {
        id: 'hreflang',
        title: 'Hreflang nasıl eklenir?',
        bullets: [
          'Aynı sayfanın bütün dil sürümleri birbirini ve kendisini göstersin.',
          'Yalnız dili hedefliyorsanız “de”, belirli bir ülkeyi hedefliyorsanız “de-AT” gibi yazın.',
          'Her dil sürümünün canonical etiketi kendi adresini göstersin; hepsi Türkçe sayfayı göstermesin.',
          'Ziyaretçiyi konumuna veya tarayıcı diline göre otomatik yönlendirmeyin. Dil seçimini görünür bir bağlantıyla kişiye bırakın.',
        ],
        outro: `Karşılığı olmayan sayfaya hreflang eklemeyin. Arama tarafını bizim yönetmemizi isterseniz [uluslararası SEO](${SEO_SERVICE}) sayfasına bakın. Sık hatalar ve kontrol sırası [sağlık sitelerinde hreflang ve canonical](/blog/saglik-sitelerinde-hreflang-canonical) rehberinde.`,
      },
    ],
    faq: [
      ['Otomatik çeviri eklentisi yeterli mi?', 'Sayfayı anlamaya yardım eder ama sağlık bilgisinde tek başına yeterli değildir. Yanlış çevrilen bir risk veya ilaç adı hastayı yanıltabilir. Yayınlanan her tıbbi metni bir insan kontrol etmelidir.'],
      ['Arapça sayfada ne değişir?', 'Metin sağdan sola akar. Menü, form, oklar ve tablolar da buna göre düzenlenmeli; telefonda ayrıca denenmelidir.'],
      ['Türkçe sayfaları yurt dışı sitesinde bırakabilir miyiz?', 'Yurt dışına dönük sponsorlu tanıtım Türkçe dışındaki dillerde yapılmalıdır. Türkçe bilgilendirme ile yurt dışı tanıtımını nasıl ayıracağınızı hukuk danışmanınıza sorun.'],
      ['Yeni dil ne zaman başvuru getirir?', 'Belirli bir süre söyleyemeyiz. Arama görünürlüğü zamanla oluşur. Talebi daha erken görmek için o dilde küçük bir reklam denemesi yapabilirsiniz.'],
    ],
    sources: [
      ['Google Arama Merkezi: çok bölgeli ve çok dilli siteler (İngilizce)', MULTI],
      ['Google Arama Merkezi: hreflang (İngilizce)', HREFLANG],
      ['Resmî Gazete 33075, madde 8', PROMOTION],
    ],
    related: { title: 'Sitenin geri kalanı', text: `Hangi sayfaların gerektiğini [web sitesi rehberinde](${SITE}) anlattık. Kurulum desteği için [web sitesi tasarımı](${WEB_SERVICE}) sayfasına bakabilirsiniz.` },
    cta: { title: 'İlk dilinizi birlikte seçelim', text: 'Başvurularınızın geldiği ülkeleri ve ekibinizin dillerini yazın; sıralamayı birlikte yapalım.', button: 'Ön Görüşme Al' },
  },
  en: {
    ...EN,
    serviceName: 'Multilingual website plan',
    title: 'How to Plan a Multilingual Medical Tourism Site',
    description: 'A plan for multilingual medical tourism websites: which language to start with, how to structure addresses, who approves translations and how hreflang works.',
    h1: 'How do you plan a multilingual medical tourism website?',
    lede: 'Adding a language is more than adding a button: you also need someone who can reply in it. This plan covers languages, addresses and translation in order.',
    answer: {
      title: 'Short answer',
      text: 'Start with one language your team can write in. Give each language its own address; subfolders are the easiest option for most clinics. Translate the most important treatment pages first, and have a health professional who knows the language read the medical text. Connect the versions with hreflang and do not redirect visitors automatically.',
    },
    sections: [
      {
        id: 'dil-secimi',
        title: 'Which language should you start with?',
        table: {
          head: ['Question', 'If yes', 'If no'],
          rows: [
            ['Do you receive inquiries in that language?', 'Give it a higher priority', 'Test demand with a small ad'],
            ['Can someone reply in it?', 'Prepare the pages', 'Arrange a team member or interpreter first'],
            ['Can someone check the medical text?', 'Translate treatment pages', 'Start with company and contact details only'],
            ['Do you know that country’s advertising rules?', 'Prepare to publish', 'Get local legal advice'],
          ],
        },
        outro: 'Publish two finished languages rather than five half-finished ones. An incomplete language leaves patients stranded.',
      },
      {
        id: 'adres',
        title: 'Subfolder or separate domain?',
        table: {
          head: ['Structure', 'Example', 'When it fits', 'Drawback'],
          rows: [
            ['Subfolder', 'example.com/de/', 'One team runs one site', 'The address does not always show the country'],
            ['Subdomain', 'de.example.com', 'Separate teams run the languages', 'Needs extra setup'],
            ['Country domain', 'example.de', 'Long-term investment in that country', 'Every site needs its own upkeep and budget'],
          ],
        },
        outro: 'Google recommends a separate address for each language. It does not recommend separating languages with a parameter such as “?loc=de”.',
      },
      {
        id: 'sira',
        title: 'Which pages should be translated first?',
        steps: [
          ['The contact route', 'Contact page, form, error messages, thank-you screen and privacy notice.'],
          ['The most requested treatment', 'One treatment page with its process and doctor.'],
          ['Company details', 'Address, authorisation certificate and doctor pages.'],
          ['Other treatments', 'In order of inquiries and search data.'],
          ['Guides', 'Topics that patients in that country really ask about.'],
        ],
      },
      {
        id: 'yerellestirme',
        title: 'What is the difference between translation and localisation?',
        intro: 'Translation carries over the sentence. Localisation answers the question of a patient in that country.',
        table: {
          head: ['Topic', 'Translation only', 'Localisation'],
          rows: [
            ['Treatment name', 'The dictionary term', 'The name patients search for'],
            ['Travel', '“We collect you from the airport”', 'Travel from that country and follow-up at home'],
            ['Date and time', 'Turkish format', 'Local format and the time difference'],
            ['Rules', 'The text used in Türkiye', 'The target country’s health advertising rules'],
          ],
        },
        outro: 'AI can prepare a first draft. Do not publish medical terms, doses, risks or legal sentences until a qualified person who knows the language approves them.',
      },
      {
        id: 'hreflang',
        title: 'How do you add hreflang?',
        bullets: [
          'Every language version of a page should point to all the others and to itself.',
          'Use “de” if you target only a language, or a code such as “de-AT” for a specific country.',
          'The canonical tag of each version should point to its own address, not to the Turkish page.',
          'Do not redirect visitors automatically by location or browser language. Let people choose with a visible link.',
        ],
        outro: `Do not add hreflang to pages without an equivalent. If you would like us to manage search, see [international SEO](${SEO_SERVICE}). Common errors and the checking order are in [hreflang and canonical on health sites](/blog/saglik-sitelerinde-hreflang-canonical).`,
      },
    ],
    faq: [
      ['Is an automatic translation plugin enough?', 'It helps people get the idea, but it is not enough for health information. A mistranslated risk or medicine name can mislead patients. A person should check every medical text you publish.'],
      ['What changes on an Arabic page?', 'Text runs from right to left. Menus, forms, arrows and tables must follow, and the page should be tested separately on a phone.'],
      ['Can we leave Turkish pages on the site aimed abroad?', 'Sponsored promotion aimed abroad must be in languages other than Turkish. Ask your legal adviser how to separate it from information in Turkish.'],
      ['When will a new language bring inquiries?', 'We cannot name a fixed period. Search visibility takes time. To see demand sooner, you can run a small ad test in that language.'],
    ],
    sources: [
      ['Google Search Central: multi-regional and multilingual sites', MULTI],
      ['Google Search Central: hreflang', HREFLANG],
      ['Official Gazette 33075, article 8 (in Turkish)', PROMOTION],
    ],
    related: { title: 'The rest of the site', text: `The [website guide](${SITE}) explains which pages you need. For help with the build, see [website design](${WEB_SERVICE}).` },
    cta: { title: 'Let us choose your first language', text: 'Tell us which countries your inquiries come from and which languages your team speaks.', button: 'Request a Consultation' },
  },
};

export const WEB_GUIDES = [LANDING_GUIDE, SITE_GUIDE, LANGUAGE_GUIDE];
