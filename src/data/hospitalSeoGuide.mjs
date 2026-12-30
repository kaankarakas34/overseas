// /blog/hastane-seo-geo-stratejisi rehberinin tek kaynağı (TR ve EN); healthTourismGuides.mjs listesi üzerinden yayınlanır.
// Konu ayrımı: hizmet kapsamı /hastane-reklam-ajansi sayfasındadır; burada hastane ekibinin kendi uygulayacağı site ve ölçüm düzeni anlatılır.
// Dayanak: Google Arama Merkezi ve İşletme Profili yardım sayfaları (25.12.2026'da okundu); 12.11.2025 tarihli ve 33075 sayılı Resmî Gazete, madde 5 ve 8;
// 26.04.2025 tarihli ve 32882 sayılı Resmî Gazete, madde 13. Kaynağı belirtilmeyen düzenler Overseas önerisidir.

const G = 'https://developers.google.com/search/docs';
const PROMOTION = 'https://www.resmigazete.gov.tr/eskiler/2025/11/20251112-2.htm';
const REGULATION = 'https://www.resmigazete.gov.tr/eskiler/2025/04/20250426-2.htm';
const PROFILE = 'https://support.google.com/business/answer/3038177';

export const HOSPITAL_SEO_GUIDE = {
  path: '/blog/hastane-seo-geo-stratejisi',
  tr: {
    guide: true, hasEnglish: true, lang: 'tr', serviceCategory: 'Rehber', updated: '2026-12-25',
    serviceName: 'Hastane SEO ve GEO stratejisi',
    title: 'Hastane SEO ve GEO Stratejisi: Site Yapısından Ölçüme',
    description: 'Hastane SEO ve GEO için branş, tedavi ve hekim sayfaları, yabancı dil düzeni, Google İşletme Profili, yapay zekâ ölçümü ve 90 günlük çalışma sırası.',
    h1: 'Hastaneler için SEO ve GEO stratejisi nasıl kurulur?',
    lede: 'Çok branşlı hastanelerin dijital ekipleri için uygulama rehberi. Google’ın ve yönetmeliğin istediğini kaynağıyla, kendi önerimizi ayrıca yazdık.',
    answer: {
      title: 'Kısa cevap',
      text: 'Hastane SEO çalışması yeni yazı üretmekle değil, düzenle başlar: her tedavi için tek ana sayfa, her hekim için güncel bir profil, her dil için ayrı adres. GEO, yani yapay zekâ yanıtlarında doğru yer alma, aynı temele dayanır. Google, yapay zekâ özelliklerinde görünmek için özel dosya veya işaretleme istemez. Sayfanın dizinde olması, arama sonucunda metin önizlemesiyle gösterilebilmesi ve sitenin Search Console’da bu özelliklere dahil olması gerekir.',
    },
    sections: [
      {
        id: 'site-yapisi',
        title: 'Hastane sitesinde hangi sayfa neyi anlatmalı?',
        intro: 'Hastane sitelerinde aynı tedavi çoğu zaman branş sayfasında, hekim sayfasında ve blogda ayrı ayrı anlatılır. Her sayfa türüne tek görev vermek bu tekrarı önler.',
        table: {
          head: ['Sayfa türü', 'Cevapladığı soru', 'Burada olmaması gereken'],
          rows: [
            ['Branş', 'Bu hastanede hangi tedaviler var, kim yapıyor?', 'Her tedavinin uzun anlatımı'],
            ['Tedavi', 'Bu işlem nedir, kime uygundur, süreç nasıl ilerler?', 'Başka tedavilerin tekrarı'],
            ['Hekim', 'Bu hekim kimdir, hangi alanda çalışır?', 'Tedavi metninin kopyası'],
            ['Şube', 'Nerede, hangi branşlar var, nasıl ulaşılır?', 'Yalnız şehir adı değişen metin'],
            ['Uluslararası hasta', 'Yurt dışından nasıl başvurulur, kim karşılar?', 'Türkiye’deki hastaya ait randevu bilgisi'],
          ],
        },
        outro: 'Branş sayfası tedavilere, tedavi sayfası o işlemi yapan hekimlere, hekim sayfası da kendi tedavilerine bağlantı versin. Google yalnız sıralama için çoğaltılan ve ziyaretçiyi başka sayfaya taşıyan şehir sayfalarını spam sayar.',
      },
      {
        id: 'hekim-sayfalari',
        title: 'Hekim sayfaları ve tıbbi içerik nasıl güven verir?',
        intro: 'Google sağlık konularında güvenilirliğe daha çok ağırlık verdiğini söyler ve içeriği kimin, nasıl hazırladığının görünmesini önerir.',
        items: [
          ['Unvan', 'Diplomada yazan uzmanlık dışında unvan kullanılamaz (madde 5/1-d). Hekim sayfasındaki unvanı insan kaynakları kaydıyla karşılaştırın.'],
          ['Yazan ve onaylayan', 'Tıbbi metinde yazarın ve kontrol eden hekimin gerçek adı bulunsun. Kontrol yapılmadıysa isim yazmayın.'],
          ['Güncelleme tarihi', 'Son güncelleme tarihi ve site editörünün iletişim bilgisi yönetmelikte zorunludur (madde 5/1-ı). Metin değişmeden tarihi yenilemeyin.'],
          ['Ayrılan hekim', 'Profili aynı gün düzenleyin ve bağlı tedavi sayfalarından çıkarın. Bunu insan kaynaklarının çıkış listesine ekletmek en kolay yoldur.'],
        ],
      },
      {
        id: 'diller',
        title: 'Yabancı dildeki sayfalar nasıl düzenlenmeli?',
        intro: 'Burada hem Google’ın hem de tanıtım yönetmeliğinin kuralları geçerlidir. İkisini birlikte planlamazsanız siteyi iki kez kurmanız gerekebilir.',
        table: {
          head: ['Konu', 'Yapılması gereken', 'Dayanak'],
          rows: [
            ['Dil adresi', 'Her dil kendi adresinde dursun; dil yalnız çerezle değişmesin', 'Google önerisi'],
            ['Yönlendirme', 'Ziyaretçiyi tahmin edilen dile otomatik göndermeyin, dil bağlantısı gösterin', 'Google önerisi'],
            ['hreflang', 'Her sürüm kendisini ve diğer bütün sürümleri göstersin; bağlantı karşılıklı olsun', 'Google kuralı'],
            ['Yurt dışı sitesi', 'Sponsorlu tanıtım, yurt dışına yönelik ayrı bir site veya hesapta ve Türkçe dışında yapılır', 'Yönetmelik 8/1-a'],
            ['Yetki belgesi', 'Belge sitede veya sosyal medya hesabında yayınlanır, HealthTürkiye logosu kullanılır', 'Yönetmelik 8/1-b ve e'],
            ['Site adresi', 'Alan adı ruhsattaki unvan ve sahiplik adıyla uyumlu olur', 'Yönetmelik 8/1-f'],
          ],
        },
        outro: 'Bütün siteyi çevirerek başlamayın. Uluslararası hasta biriminizin yanıt verebildiği dilleri ve öncelikli tedavileri seçin. Birimin kendisi için [uluslararası hasta departmanı](/blog/uluslararasi-hasta-departmani-nasil-kurulur) rehberine bakabilirsiniz.',
      },
      {
        id: 'isletme-profili',
        title: 'Google İşletme Profili hastanede nasıl açılır?',
        bullets: [
          'Hastanenin her şubesi için bir ana profil bulunur.',
          'Halka açık ve ayrı bir birim gibi çalışan bölüm kendi profilini alabilir. Adı ve kategorisi ana profilden farklı olmalıdır.',
          'Hekim, o adreste belirtilen saatlerde doğrudan ulaşılabiliyorsa kendi profiline sahip olabilir. Her uzmanlık alanı için ayrı profil açamaz.',
          'Hasta kabul etmeyen destek personeli için profil açılmaz.',
        ],
        outro: 'Bu kurallar Google’ın işletme profili yönergelerinden alındı. Profillerin sahipliğini kişisel bir hesapta değil, kurum hesabında tutun; hekim veya çalışan ayrıldığında erişim kaybolmasın.',
      },
      {
        id: 'geo',
        title: 'Hastane GEO çalışmasında ne yapılır?',
        intro: 'Yapay zekâ araçları hastaneyi farklı kaynaklardan toplanan bilgiyle anlatır. Hedefimiz, bu bilginin doğru ve sitenizde kolay bulunur olmasıdır.',
        steps: [
          ['Tek bilgi kaydı oluşturun', 'Resmî unvan, şube adresleri, branşlar, hekimler, akreditasyonlar ve diller tek listede dursun. Site ve profiller bu listeden güncellensin.'],
          ['Soruyu açık metinle yanıtlayın', 'Hangi dilde hizmet verildiği veya bir işlemi hangi birimin yaptığı, resim ya da PDF içinde değil, sayfa metninde yazsın.'],
          ['Tarayıcı erişimini kontrol edin', 'Güvenlik duvarının arama ve yapay zekâ tarayıcılarını engelleyip engellemediğini bilgi işlemle birlikte bakın. Hangi tarayıcının ne işe yaradığını [GEO hizmeti](/hizmetler/geo-generative-engine-optimization) sayfasında yazdık.'],
          ['Yanlış bilgiyi kaynağında düzeltin', 'Araç eski hekimi söylüyorsa önce kendi sitenizi, sonra gösterdiği kaynağı kontrol edin.'],
        ],
        outro: 'Google, llms.txt dosyasını veya yapay zekâ için özel işaretlemeyi Arama’da kullanmadığını açıklıyor. Bunları tek başına GEO çalışması olarak satın almayın.',
      },
      {
        id: 'olcum',
        title: 'Hastane SEO ve GEO nasıl ölçülür?',
        intro: 'Bütün hastane için tek bir trafik sayısı karar vermeye yetmez. Raporu branş ve dil bazında ayırın.',
        table: {
          head: ['Soru', 'Nereden bakılır?', 'Karar'],
          rows: [
            ['Hangi branş görünür?', 'Search Console, sayfa grubuna göre', 'Eksik sayfayı tamamla'],
            ['Aynı aramada iki sayfamız mı çıkıyor?', 'Search Console, sorgu ve sayfa birlikte', 'Ana sayfayı seç'],
            ['Yapay zekâ bizi doğru anlatıyor mu?', 'Her ay aynı 20–30 soru, tarih ve yanıtla', 'Yanlış bilginin kaynağını düzelt'],
            ['Google’ın yapay zekâ özelliklerinde yer alıyor muyuz?', 'Search Console’daki üretken yapay zekâ raporu', 'Görünen sayfaları güncel tut'],
            ['Başvuru doğru birime ulaştı mı?', 'CRM veya çağrı kaydı', 'Yönlendirmeyi düzelt'],
          ],
        },
        outro: 'Yapay zekâ araçları aynı soruya farklı yanıt verebilir. Tek ekran görüntüsü yerine listenin tamamını karşılaştırın. Yanıtların nasıl kaydedileceğini [sağlık turizmi GEO](/saglik-turizmi-geo) sayfasındaki ölçüm tablosunda yazdık.',
      },
      {
        id: 'ilk-90-gun',
        title: 'İlk 90 günde hangi sıra izlenmeli?',
        intro: 'Bu sıra bizim önerimizdir. Hastanenin büyüklüğüne ve onay hızına göre uzayabilir; sıralama veya hasta sayısı vaadi içermez.',
        steps: [
          ['1–30. gün: envanter', 'Bütün adresleri, dilleri ve hekim profillerini listeleyin. Hatalı, tekrar eden ve sahipsiz sayfaları işaretleyin.'],
          ['31–60. gün: tek branş', 'Onaylayan hekimi hazır olan bir branş seçin. Branş, tedavi ve hekim sayfalarını birlikte yenileyin.'],
          ['61–90. gün: ölçüm ve ikinci dil', 'İlk veriyi okuyun, takılan onay adımını düzeltin. Karşılayabildiğiniz bir dilde aynı branşı yayınlayın.'],
        ],
        outro: 'Eski adresleri silmeden önce trafiğini ve bağlantılarını kontrol edin. Taşınan sayfayı en yakın karşılığına kalıcı olarak yönlendirin.',
      },
    ],
    faqTitle: 'Sık sorulan sorular',
    faq: [
      ['Hastane SEO çalışması ne kadar sürede sonuç verir?', 'Kesin süre verilemez. Sitenin geçmişi, rekabet, teknik sorunlar ve hekim onayının hızı sonucu değiştirir. İlk aylarda hatalı sayfaların azalması ve doğru sayfanın görünmesi izlenebilir.'],
      ['Her hekim için ayrı internet sitesi gerekir mi?', 'Hastane SEO çalışması için gerekmez. Hastane sitesinde eksiksiz bir hekim profili iyi bir başlangıçtır. [Hekimin kendi sitesi](/doktor-web-sitesi-tasarimi) varsa unvan ve çalışma yeri iki tarafta aynı olmalıdır.'],
      ['Yapay zekâ ile yazılmış tıbbi içerik yayınlanabilir mi?', 'Google yapay zekâ kullanımını tek başına yasaklamaz, değer katmadan çok sayıda sayfa üretilmesini spam sayar. Tıbbi metni yayından önce alanında yetkili hekim kontrol etmelidir.'],
      ['Hastane Türkiye’de Google reklamı verebilir mi?', 'Tanıtım yönetmeliği ücretli ve öne çıkarmaya yönelik tanıtımı sınırlar; açılıştan sonraki ilk bir ay gibi istisnalar vardır. Organik arama kaydı ise ilkelere uymak şartıyla mümkündür (madde 5/1-i ve j).'],
      ['Yurt dışı sitesi ayrı alan adında olursa SEO bozulur mu?', 'Farklı alan adları hreflang ile birbirine bağlanabilir. Ayrı sitenin bakımı ve içeriği de ayrı emek ister. Yapıyı seçmeden önce hukuk, bilgi işlem ve pazarlama birlikte karar vermelidir.'],
    ],
    sourcesTitle: 'Kaynaklar',
    sources: [
      ['Google: yapay zekâ özellikleri ve siteniz', `${G}/appearance/ai-features`],
      ['Google: sayfaların dil sürümleri ve hreflang', `${G}/specialty/international/localized-versions`],
      ['Google: çok bölgeli ve çok dilli siteler', `${G}/specialty/international/managing-multi-regional-sites`],
      ['Google: yararlı ve güvenilir içerik', `${G}/fundamentals/creating-helpful-content`],
      ['Google: spam politikaları', `${G}/essentials/spam-policies`],
      ['Google İşletme Profili yönergeleri', PROFILE],
      ['Resmî Gazete, 12 Kasım 2025, sayı 33075: Sağlık Hizmetlerinde Tanıtım ve Bilgilendirme Faaliyetleri Hakkında Yönetmelik', PROMOTION],
      ['Resmî Gazete, 26 Nisan 2025, sayı 32882: Uluslararası Sağlık Turizmi ve Turistin Sağlığı Hakkında Yönetmelik', REGULATION],
    ],
    related: {
      title: 'Konuyu derinleştirin',
      text: 'Bu işi bizimle yürütmek isterseniz kapsamı [hastane reklam ajansı](/hastane-reklam-ajansi) sayfasındadır. Yurt dışından hasta arayanlar için [sağlık turizmi SEO](/saglik-turizmi-seo) hizmetini, kurum bilgisinin tutarlılığı için [klinik entity SEO](/blog/klinik-entity-seo-nedir) yazısını okuyabilirsiniz. Mevzuat bölümleri genel bilgidir, hukuki görüş yerine geçmez.',
    },
    cta: { title: 'İlk branşı birlikte seçelim', text: 'Görüşmeye site adresinizi, branş listenizi ve hasta biriminizin yanıt verdiği dilleri getirin.', button: 'Strateji görüşmesi planla' },
  },
  en: {
    guide: true, hasEnglish: true, lang: 'en', serviceCategory: 'Guide', updated: '2026-12-25',
    serviceName: 'Hospital SEO and GEO strategy',
    title: 'Hospital SEO and GEO Strategy: From Structure to Metrics',
    description: 'A hospital SEO and GEO guide: department, treatment and doctor pages, languages, Google Business Profile, AI visibility checks and a 90-day work order.',
    h1: 'How to build an SEO and GEO strategy for a hospital',
    lede: 'A working guide for digital teams in hospitals with many departments. Google’s and the Turkish regulation’s requirements carry their source; our own advice is marked as such.',
    answer: {
      title: 'Short answer',
      text: 'Hospital SEO starts with order, not with more articles: one main page per treatment, one current profile per doctor and a separate address per language. GEO, being described correctly in AI answers, rests on the same base. Google asks for no special file or markup to appear in its AI features. The page must be indexed and able to show a text snippet, and the site must be included in these features in Search Console.',
    },
    sections: [
      {
        id: 'site-yapisi',
        title: 'What should each page on a hospital site do?',
        intro: 'Hospital sites often describe the same treatment on the department page, the doctor page and the blog. Giving each page type one job prevents this.',
        table: {
          head: ['Page type', 'Question it answers', 'What does not belong'],
          rows: [
            ['Department', 'Which treatments are offered here, and by whom?', 'Long text on every treatment'],
            ['Treatment', 'What is it, who is it for, how does it proceed?', 'Repeats of other treatments'],
            ['Doctor', 'Who is this doctor and what is their field?', 'A copy of the treatment text'],
            ['Branch', 'Where is it, what is offered, how do I get there?', 'Text where only the city name changes'],
            ['International patients', 'How do I apply from abroad and who answers?', 'Appointment details for local patients'],
          ],
        },
        outro: 'Link departments to treatments, treatments to the doctors who perform them, and doctors back to their treatments. Google treats city pages that are multiplied only for ranking and pass visitors on to another page as spam.',
      },
      {
        id: 'hekim-sayfalari',
        title: 'How do doctor pages and medical content earn trust?',
        intro: 'Google says it gives more weight to trustworthiness on health topics, and recommends showing who made the content and how.',
        items: [
          ['Title', 'Turkish rules allow only the specialty written in the diploma (Article 5/1-d). Compare the title on the page with the staff record.'],
          ['Author and reviewer', 'Show the real names of the author and the doctor who checked the text. If nobody checked it, do not add a name.'],
          ['Update date', 'The last update date and contact details of the site editor are mandatory (Article 5/1-ı). Do not renew the date without changing the text.'],
          ['Doctors who leave', 'Edit the profile the same day and remove it from linked treatment pages. The easiest way is to add this to the staff exit checklist.'],
        ],
      },
      {
        id: 'diller',
        title: 'How should foreign-language pages be organised?',
        intro: 'Both Google’s guidance and the Turkish promotion regulation apply. Plan them together, or you may have to build the site twice.',
        table: {
          head: ['Subject', 'What to do', 'Basis'],
          rows: [
            ['Language address', 'Give each language its own address; do not switch language by cookie only', 'Google advice'],
            ['Redirects', 'Do not send visitors to a guessed language; show a language link', 'Google advice'],
            ['hreflang', 'Each version lists itself and all others, and the links are mutual', 'Google rule'],
            ['Site for abroad', 'Sponsored promotion runs on a separate site or account for audiences abroad, not in Turkish', 'Regulation 8/1-a'],
            ['Authorisation', 'The certificate is published on the site or social account, and the HealthTürkiye logo is used', 'Regulation 8/1-b and e'],
            ['Domain', 'The address matches the name and owner in the hospital licence', 'Regulation 8/1-f'],
          ],
        },
        outro: 'Do not start by translating everything. Choose the languages your international team can answer in, and your priority treatments. For the team itself, see [how to set up an international patient department](/blog/uluslararasi-hasta-departmani-nasil-kurulur).',
      },
      {
        id: 'isletme-profili',
        title: 'How does a hospital use Google Business Profile?',
        bullets: [
          'Each hospital branch has one main profile.',
          'A public department that operates as a distinct unit can have its own profile, with a different name and category.',
          'A doctor who can be contacted directly at that address during stated hours can have a profile, but not one per specialty.',
          'Support staff who do not see patients do not get a profile.',
        ],
        outro: 'These rules come from Google’s Business Profile guidelines. Keep ownership in a hospital account, not a personal one, so access is not lost when someone leaves.',
      },
      {
        id: 'geo',
        title: 'What does GEO work involve for a hospital?',
        intro: 'AI tools describe a hospital with information gathered from different sources. The aim is for that information to be correct and easy to find on your site.',
        steps: [
          ['Create one record of facts', 'Keep the official name, addresses, departments, doctors, accreditations and languages in one list. Update the site and profiles from it.'],
          ['Answer in plain text', 'State which languages you serve and which unit performs a procedure in the page text, not inside an image or PDF.'],
          ['Check crawler access', 'Ask IT whether the firewall blocks search and AI crawlers. Our [GEO service](/hizmetler/geo-generative-engine-optimization) page explains what each crawler does.'],
          ['Correct errors at the source', 'If a tool names a doctor who has left, check your own site first and then the source it shows.'],
        ],
        outro: 'Google says it does not use llms.txt or special AI markup in Search. Do not buy these alone as GEO work.',
      },
      {
        id: 'olcum',
        title: 'How do you measure hospital SEO and GEO?',
        intro: 'One traffic number for the whole hospital does not support decisions. Split the report by department and language.',
        table: {
          head: ['Question', 'Where to look', 'Decision'],
          rows: [
            ['Which department is visible?', 'Search Console, by page group', 'Complete the missing page'],
            ['Do two of our pages appear for one search?', 'Search Console, query and page together', 'Choose the main page'],
            ['Does AI describe us correctly?', 'The same 20–30 questions each month, with date and answer', 'Correct the source'],
            ['Do we appear in Google’s AI features?', 'Generative AI report in Search Console', 'Keep those pages current'],
            ['Did the enquiry reach the right unit?', 'CRM or call record', 'Fix the routing'],
          ],
        },
        outro: 'AI tools can answer the same question differently each time. Compare the whole list, not one screenshot. How to record the answers is shown on our [health tourism GEO](/saglik-turizmi-geo) page.',
      },
      {
        id: 'ilk-90-gun',
        title: 'What order should the first 90 days follow?',
        intro: 'This order is our recommendation. It can take longer depending on hospital size and approval speed, and it promises no ranking or patient numbers.',
        steps: [
          ['Days 1–30: inventory', 'List every address, language and doctor profile. Mark pages that are wrong, repeated or have no owner.'],
          ['Days 31–60: one department', 'Choose a department whose approving doctor is ready. Renew its department, treatment and doctor pages together.'],
          ['Days 61–90: measure and add a language', 'Read the first data and fix the approval step that got stuck. Publish the same department in one language you can answer in.'],
        ],
        outro: 'Check traffic and links before removing old addresses. Redirect a moved page permanently to its closest match.',
      },
    ],
    faqTitle: 'Frequently asked questions',
    faq: [
      ['How long does hospital SEO take?', 'No fixed time can be given. Site history, competition, technical problems and approval speed all matter. In the first months you can track fewer faulty pages and whether the right page appears.'],
      ['Does every doctor need a separate website?', 'Not for hospital SEO. A complete profile on the hospital site is a good start. If a [doctor has their own site](/doktor-web-sitesi-tasarimi), title and workplace must match in both places.'],
      ['Can we publish medical content written with AI?', 'Google does not ban AI use as such, but treats producing many pages without added value as spam. A doctor qualified in the field should check medical text before publication.'],
      ['Can a hospital run Google Ads inside Turkey?', 'The promotion regulation restricts paid and sponsored promotion, with exceptions such as the first month after opening. Unpaid search listings are possible if they follow its principles (Article 5/1-i and j).'],
      ['Does a separate domain for abroad harm SEO?', 'Different domains can be connected with hreflang. A separate site also needs its own content and upkeep. Legal, IT and marketing should decide together.'],
    ],
    sourcesTitle: 'Sources',
    sources: [
      ['Google: AI features and your website', `${G}/appearance/ai-features`],
      ['Google: localized versions and hreflang', `${G}/specialty/international/localized-versions`],
      ['Google: multi-regional and multilingual sites', `${G}/specialty/international/managing-multi-regional-sites`],
      ['Google: helpful, reliable content', `${G}/fundamentals/creating-helpful-content`],
      ['Google: spam policies', `${G}/essentials/spam-policies`],
      ['Google Business Profile guidelines', PROFILE],
      ['Official Gazette, 12 November 2025, no. 33075: Regulation on Promotion and Information in Health Services (in Turkish)', PROMOTION],
      ['Official Gazette, 26 April 2025, no. 32882: Regulation on International Health Tourism and Tourist Health (in Turkish)', REGULATION],
    ],
    related: {
      title: 'Read more',
      text: 'If you want to run this work with us, the scope is on our [hospital advertising agency](/hastane-reklam-ajansi) page. For patients from abroad, see [health tourism SEO](/saglik-turizmi-seo). The legal parts are general information, not legal advice.',
    },
    cta: { title: 'Let us choose the first department together', text: 'Bring your website address, department list and the languages your patient team answers in.', button: 'Plan a strategy call' },
  },
};
