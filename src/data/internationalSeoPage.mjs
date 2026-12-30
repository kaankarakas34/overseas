// /hizmetler/uluslararasi-seo-hizmeti sayfasının Türkçe ve İngilizce gövde metni (ServiceSections.tsx ve scripts/prerender.js).
// Sınır: yalnız çok ülkeli ve çok dilli SEO. Kliniğe özel hasta araması /saglik-turizmi-seo, yapay zekâ araması GEO sayfalarınındır.

export const INTERNATIONAL_SEO_TR = {
  cta: 'Hedef ülkeleriniz için SEO görüşmesi planlayın',
  sections: [
    {
      id: 'uluslararasi-seo-nedir',
      kicker: 'Kapsam',
      title: 'Uluslararası SEO hizmeti neyi çözer?',
      image: 'international_seo_analytics',
      alt: 'Ülkelere göre arama sıralaması ve teknik SEO sonuçlarını gösteren örnek SEO paneli',
      text: [
        'Uluslararası SEO, bir sitenin birden çok ülkede veya dilde doğru sayfayla bulunması için yapılan çalışmadır. Hangi ülkeye hangi dilde sayfa açılacağını, adres yapısını, dil sürümlerinin birbirine bağlanmasını ve sonucun ülke ülke ölçülmesini kapsar.',
        'Türkiye’de iyi sıralanan bir sayfa, Almanya’da aynı sonucu kendiliğinden vermez. Orada arama ifadesi de rakip de farklıdır.',
        'Tek ülkeye odaklanan bir klinik veya hastaneyseniz [sağlık turizmi SEO ajansı](/saglik-turizmi-seo) sayfası size daha uygundur. Bu sayfa, birden çok ülke ve dilin aynı sitede yönetilmesini anlatır. Konuya yeni giriyorsanız [yurtdışı SEO nedir](/blog/yurtdisi-seo-nedir) rehberiyle başlayın.',
      ],
    },
    {
      id: 'yurtdisi-seo-stratejisi',
      kicker: 'Strateji',
      title: 'Yurtdışı SEO stratejisi nasıl kurulur?',
      image: 'hero_health_tech',
      alt: 'Hekim ve sağlık turizmi ekibi, dijital dünya haritası üzerinde hedef ülkeleri inceliyor',
      text: [
        'Yurtdışı SEO çalışmasına bütün dilleri aynı anda açarak başlamayız. Bakımı yapılamayan on dil yerine, güncel tutulan iki dil daha kullanışlıdır.',
      ],
      steps: [
        ['Ülke ve dili ayırırız', 'Almanca bir sayfa Almanya, Avusturya ve İsviçre’ye yetebilir. İngiltere ile ABD’nin ise para birimi, sorusu ve rakibi farklı olabilir.'],
        ['Yerel aramaya bakarız', 'Kelimeyi çevirmeyiz; o ülkede ne yazıldığını, sonuçlarda hangi tür sayfaların çıktığını ve rakiplerin neyi eksik bıraktığını inceleriz.'],
        ['Sayfa planını yazarız', 'Hangi sayfa hangi dilde açılacak, hangisi yalnız Türkçe kalacak ve kim güncelleyecek, baştan belli olur.'],
      ],
    },
    {
      id: 'adres-yapisi',
      kicker: 'Site yapısı',
      title: 'Ülke ve dil için hangi adres yapısı seçilmeli?',
      text: ['Üç yapı da çalışabilir. Doğru seçim, ülke sayısına ve siteyi yönetecek ekibin gücüne bağlıdır. Çalışan bir yapıyı yalnız moda olduğu için değiştirmeyi önermeyiz.'],
      table: {
        head: ['Yapı', 'Örnek', 'Güçlü yanı', 'Zor yanı'],
        rows: [
          ['Klasör', 'ornek.com/de/', 'Tek site yönetilir, kurulumu kolaydır', 'Ülke hedefi adresten daha az anlaşılır'],
          ['Alt alan adı', 'de.ornek.com', 'Ayrı sunucu veya ekip kullanılabilir', 'Ayrı takip ve bakım ister'],
          ['Ülke alan adı', 'ornek.de', 'Hangi ülke için olduğu açıktır', 'Her alan adı için ayrı emek ve maliyet gerekir'],
        ],
      },
    },
    {
      id: 'hreflang',
      kicker: 'Dil sürümleri',
      title: 'Çok dilli SEO’da hreflang ve yerelleştirme',
      image: 'crm_ai_dashboard',
      alt: 'Ülkelere göre başvuruları, aday hunisini ve kanal dağılımını gösteren örnek sağlık turizmi CRM paneli',
      text: [
        'Hreflang, aynı sayfanın diğer dil ve ülke sürümlerini Google’a bildiren işarettir. Her sürüm kendisini ve diğer sürümleri listelemelidir; karşılıklı olmayan işaret dikkate alınmayabilir. Hreflang sıralama yükseltmez, doğru dildeki sayfanın gösterilmesine yardım eder.',
        'Sık yapılan hatalar yanlış ülke kodu (İngiltere için “en-UK” değil “en-GB” yazılır), yönlendirilen adresin listelenmesi ve bütün dillerin canonical etiketinde Türkçe sayfayı göstermesidir.',
        'Yerelleştirme ise metnin işidir. Ölçü, para birimi, örnek ve soru o ülkeye göre yazılır. Makine çevirisi taslak olabilir; o dili bilen biri okumadan yayına çıkmamalıdır. Klinik siteleri için ayrıntı [çok dilli web sitesi rehberinde](/saglik-turizmi/cok-dilli-web-sitesi), etiketlerin yazımı [hreflang rehberinde](/blog/saglik-sitelerinde-hreflang-canonical).',
      ],
      sources: [
        ['Google Arama Merkezi: Çok bölgeli ve çok dilli siteler', 'https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites'],
        ['Google Arama Merkezi: Sayfanın yerelleştirilmiş sürümleri', 'https://developers.google.com/search/docs/specialty/international/localized-versions'],
      ],
    },
    {
      id: 'ulke-ornekleri',
      kicker: 'Pazar örnekleri',
      title: 'İngiltere, Almanya ve Fransa için sayfa planı nasıl değişir?',
      text: [
        'Aynı hizmet için üç ülkede üç ayrı sayfa planı çıkabilir. Pazarların genel özelliklerini [İngiltere](/ingiltere-saglik-turizmi-reklamlari), [Almanya](/almanya-saglik-turizmi-reklamlari) ve [Fransa](/fransa-saglik-turizmi-reklamlari) sayfalarında bulabilirsiniz.',
        'Yeni dil sayfaları dizine girene kadar [reklam yönetimi](/hizmetler/performans-pazarlama) ile küçük bir arama kampanyası açmak, hangi ifadelerin başvuru getirdiğini görmeye yardım eder. ChatGPT gibi araçlardaki görünürlük ayrı bir iştir; onu [GEO hizmeti](/hizmetler/geo-generative-engine-optimization) sayfasında anlattık.',
      ],
      table: {
        caption: 'Temsili örnek. Arama hacmi veya sonuç göstermez; gerçek plan yerel araştırmadan sonra yazılır.',
        head: ['Ülke ve dil', 'Kim arıyor?', 'Örnek arama', 'Gereken sayfa'],
        rows: [
          ['İngiltere, İngilizce', 'Tedaviyi yurt dışında araştıran kişi', 'dental implants abroad', 'Süreç ve ziyaret planını anlatan tedavi sayfası'],
          ['Almanya, Almanca', 'Hekimi ve yöntemi karşılaştıran kişi', 'Haartransplantation Türkei Ablauf', 'Hekim ve yöntem bilgisi olan tedavi sayfası'],
          ['Fransa, Fransızca', 'Kurum veya iş ortağı arayan şirket', 'clinique partenaire Turquie', 'Kurumsal iş birliği sayfası'],
        ],
      },
    },
    {
      id: 'danismanlik-sureci',
      kicker: 'Çalışma biçimi',
      title: 'Uluslararası SEO danışmanlığı nasıl ilerler?',
      image: 'aesthetic_case_visual',
      alt: 'Estetik klinik ekibi dijital masada tedavi planı üzerinde çalışıyor',
      text: [
        'Önce mevcut sitede hangi dillerin dizine girdiğini ve hangi ülkelerde göründüğünü kaydederiz. Ardından düzeltilecek teknik sorunları, birleşecek sayfaları ve ilk açılacak dili tek listede sıralarız.',
        'Sayfaları biz hazırlayabilir ya da kendi ekibinize yazım ve kontrol listesi verebiliriz. Tıbbi, hukuki veya teknik uzmanlık gereken metni sizin uzmanınız onaylar. Site yenilenecekse eski adreslerin yönlendirme planını [web sitesi tasarımı](/hizmetler/web-sitesi-landing-page) ile birlikte çıkarırız.',
      ],
    },
    {
      id: 'olcum',
      kicker: 'Ölçüm',
      title: 'Uluslararası SEO performansı nasıl ölçülür?',
      image: 'dental_case_visual',
      alt: 'Diş hekimi muayenehanede hastaya tablet üzerinden tedavi planını anlatıyor',
      text: ['Bütün ülkelerin toplam trafiği yanıltabilir: Türkiye büyürken hedef ülke düşebilir. Bu yüzden hedef ülke SEO sonuçlarını ayrı ayrı okuruz.'],
      table: {
        head: ['Soru', 'Nereden bakılır?', 'Sorun varsa ilk kontrol'],
        rows: [
          ['Dil sürümü dizinde mi?', 'Search Console, sayfa raporu', 'Canonical ve yönlendirme'],
          ['Doğru ülkede görünüyor mu?', 'Search Console, ülke filtresi', 'Dil, içerik ve hreflang'],
          ['Yanlış dildeki sayfa mı çıkıyor?', 'Ülke ve sayfa birlikte filtrelenir', 'Karşılıklı hreflang'],
          ['Ziyaret başvuruya dönüyor mu?', 'Analytics ve başvuru kaydı', 'O dilde iletişim ve cevap düzeni'],
        ],
      },
    },
  ],
};

export const INTERNATIONAL_SEO_EN = {
  cta: 'Plan an SEO call for your target countries',
  sections: [
    {
      id: 'uluslararasi-seo-nedir',
      kicker: 'Scope',
      title: 'What does an international SEO service solve?',
      image: 'international_seo_analytics',
      text: [
        'International SEO helps a website be found in more than one country or language with the right page. It covers which country gets which language, the URL structure, how language versions are connected and how results are measured country by country.',
        'A page that ranks well in Türkiye does not automatically do the same in Germany. Search terms and competitors are different there.',
        'If you are a clinic or hospital focused on a single market, our [medical tourism SEO](/saglik-turizmi-seo) page is a better starting point. This page covers managing several countries and languages on one website. If the subject is new to you, start with [what international SEO is](/blog/yurtdisi-seo-nedir).',
      ],
    },
    {
      id: 'yurtdisi-seo-stratejisi',
      kicker: 'Strategy',
      title: 'How is an international SEO strategy built?',
      image: 'hero_health_tech',
      text: ['We do not start by launching every language at once. Two languages that are kept up to date are more useful than ten that nobody maintains.'],
      steps: [
        ['Separate country and language', 'One German page may be enough for Germany, Austria and Switzerland. The United Kingdom and the United States may need different currencies, answers and competitor research.'],
        ['Study local searches', 'We do not translate keywords. We look at what people type in that country, which types of pages rank and what competitors leave out.'],
        ['Write the page plan', 'It states which page opens in which language, which stays in Turkish only and who keeps it up to date.'],
      ],
    },
    {
      id: 'adres-yapisi',
      kicker: 'Site structure',
      title: 'Which URL structure suits your countries and languages?',
      text: ['All three structures can work. The right one depends on the number of countries and the team that will run the site. We do not suggest changing a structure that works just to follow a trend.'],
      table: {
        head: ['Structure', 'Example', 'Strength', 'Difficulty'],
        rows: [
          ['Folder', 'example.com/de/', 'One site to manage and easy to set up', 'The target country is less obvious from the address'],
          ['Subdomain', 'de.example.com', 'Can use a separate server or team', 'Needs separate tracking and maintenance'],
          ['Country domain', 'example.de', 'The target country is clear', 'Each domain needs its own work and budget'],
        ],
      },
    },
    {
      id: 'hreflang',
      kicker: 'Language versions',
      title: 'Hreflang and localisation in multilingual SEO',
      image: 'crm_ai_dashboard',
      text: [
        'Hreflang tells Google about the other language and country versions of a page. Each version should list itself and all the others; annotations that do not point back may be ignored. Hreflang does not raise rankings. It helps the right language version appear.',
        'Common errors are a wrong country code (the United Kingdom is “en-GB”, not “en-UK”), listing a redirected address and pointing the canonical tag of every language to the Turkish page.',
        'Localisation is about the text itself. Units, currency, examples and questions are written for that country. Machine translation can be a draft, but someone who knows the language should read it before it goes live. Our [hreflang guide](/blog/saglik-sitelerinde-hreflang-canonical) shows how to write the tags.',
      ],
      sources: [
        ['Google Search Central: Managing multi-regional and multilingual sites', 'https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites'],
        ['Google Search Central: Localized versions of your pages', 'https://developers.google.com/search/docs/specialty/international/localized-versions'],
      ],
    },
    {
      id: 'ulke-ornekleri',
      kicker: 'Market examples',
      title: 'How does the page plan change for the UK, Germany and France?',
      text: [
        'The same service can need three different page plans in three countries. See our pages on the [United Kingdom](/ingiltere-saglik-turizmi-reklamlari), [Germany](/almanya-saglik-turizmi-reklamlari) and [France](/fransa-saglik-turizmi-reklamlari) for the general picture.',
        'While new language pages are being indexed, a small search campaign through our [advertising management](/hizmetler/performans-pazarlama) can show which terms bring inquiries. Visibility in tools such as ChatGPT is separate work, covered on our [GEO](/hizmetler/geo-generative-engine-optimization) page.',
      ],
      table: {
        caption: 'Illustrative example. It does not show search volume or results; the real plan follows local research.',
        head: ['Country and language', 'Who is searching?', 'Example search', 'Page needed'],
        rows: [
          ['United Kingdom, English', 'A person researching treatment abroad', 'dental implants abroad', 'Treatment page with the process and visit plan'],
          ['Germany, German', 'A person comparing physicians and methods', 'Haartransplantation Türkei Ablauf', 'Treatment page with physician and method details'],
          ['France, French', 'A company looking for a partner', 'clinique partenaire Turquie', 'Corporate partnership page'],
        ],
      },
    },
    {
      id: 'danismanlik-sureci',
      kicker: 'How we work',
      title: 'How does international SEO consulting work?',
      image: 'aesthetic_case_visual',
      text: [
        'We first record which languages are indexed and in which countries the site appears. Then we put technical fixes, pages to merge and the first language to launch in one ordered list.',
        'We can prepare the pages or give your team a writing and review checklist. Text that needs medical, legal or technical expertise is approved by your specialist. If the site is being rebuilt, we plan redirects from the old addresses together with the [website design](/hizmetler/web-sitesi-landing-page).',
      ],
    },
    {
      id: 'olcum',
      kicker: 'Measurement',
      title: 'How is international SEO performance measured?',
      image: 'dental_case_visual',
      text: ['Total traffic can mislead: Türkiye may grow while the target country falls. That is why we read each country separately.'],
      table: {
        head: ['Question', 'Where to look', 'First check if there is a problem'],
        rows: [
          ['Is the language version indexed?', 'Search Console, page report', 'Canonical and redirects'],
          ['Does it appear in the right country?', 'Search Console, country filter', 'Language, content and hreflang'],
          ['Is the wrong language showing?', 'Filter by country and page together', 'Return hreflang links'],
          ['Do visits become inquiries?', 'Analytics and inquiry records', 'Contact options and replies in that language'],
        ],
      },
    },
  ],
};
