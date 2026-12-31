// /hizmetler/web-sitesi-landing-page sayfasının Türkçe ve İngilizce gövde metni (ServiceSections.tsx ve scripts/prerender.js).
// Sınır: sitenin bütünü. Tek kampanya sayfasının ayrıntısı /saglik-turizmi-landing-page adresindedir.
// Mevzuat cümlesinin dayanağı: 12.11.2025 tarihli ve 33075 sayılı Resmî Gazete, madde 5, 7 ve 8.

export const WEB_DESIGN_TR = {
  cta: 'Siteniz için ihtiyaç görüşmesi planlayın',
  sections: [
    {
      id: 'saglik-turizmi-web-sitesi',
      kicker: 'Kapsam',
      title: 'Sağlık turizmi web sitesi neyi başarmalı?',
      image: 'web_landing_page_design',
      alt: 'Dizüstü bilgisayar ve telefonda açık örnek sağlık turizmi web sitesi tasarımı',
      text: [
        'Sağlık turizmi web sitesi, yurt dışındaki bir hastanın tedaviyi, hekimi ve süreci kendi dilinde anlayıp kuruma ulaşabildiği sitedir. Görünüm önemlidir ama tek başına yetmez; hasta aradığı cevabı bulamazsa çıkar.',
        'Sağlık turizmi web sitesi tasarımı hizmetimiz sayfa planını, tasarımı, kodlamayı, çok dilli yapıyı, form bağlantısını ve ölçümü kapsar. Tıbbi metni kurumunuzun hekimi onaylar. Yalnız kendi adınıza bir site istiyorsanız [doktor web sitesi tasarımı](/doktor-web-sitesi-tasarimi) sayfasına bakın. Sitede hangi sayfaların bulunması gerektiğini [sağlık turizmi web sitesi nasıl olmalı](/saglik-turizmi-web-sitesi) rehberinde sıraladık.',
      ],
    },
    {
      id: 'site-mi-landing-page-mi',
      kicker: 'Doğru sayfa',
      title: 'Web sitesi mi, landing page mi gerekiyor?',
      text: [
        'Web sitesi kurumun bütününü anlatır. Landing page ise tek bir reklamdan gelen kişiye tek bir konuda cevap verir. Çoğu klinikte ikisi birlikte kullanılır.',
        'Yalnız kampanya sayfasına ihtiyacınız varsa [sağlık turizmi landing page](/saglik-turizmi-landing-page) hizmetine bakın. Reklam tarafını [reklam yönetimi](/hizmetler/performans-pazarlama) sayfasında anlattık.',
      ],
      table: {
        head: ['', 'Web sitesi', 'Landing page'],
        rows: [
          ['Kime seslenir?', 'Kurumu araştıran herkese', 'Belirli bir reklama tıklayan kişiye'],
          ['Ne anlatır?', 'Bütün tedaviler, hekimler, kurum bilgisi', 'Tek tedavi, tek ülke, tek dil'],
          ['Nereden ziyaret alır?', 'Arama, öneri, doğrudan giriş', 'Çoğunlukla reklam'],
          ['Ne zaman yenilenir?', 'Bilgi değiştikçe, sürekli', 'Kampanya veya mesaj değişince'],
        ],
      },
    },
    {
      id: 'klinik-web-sitesi',
      kicker: 'İçerik',
      title: 'Klinik web sitesinde hangi bilgiler bulunmalı?',
      image: 'dental_case_visual',
      alt: 'Diş hekimi muayenehanede hastaya tablet üzerinden tedavi planını anlatıyor',
      text: ['Hastanın güveni rozetlerden değil, kontrol edebildiği bilgiden gelir. Klinik web sitesi planını bu sorulara göre kurarız.'],
      table: {
        head: ['Hastanın sorusu', 'Sitedeki karşılığı'],
        rows: [
          ['Beni kim tedavi edecek?', 'Uzmanlığı ve eğitimi yazılı hekim profili'],
          ['Süreç nasıl ilerliyor?', 'Uygunluk, işlem, riskler ve iyileşmeyi anlatan tedavi sayfası'],
          ['Kaç gün kalmalıyım?', 'Ziyaret ve kontrol takvimi'],
          ['Kurum gerçek mi, yetkili mi?', 'Açık adres, kurum adı ve yetki bilgisi'],
          ['Eve dönünce kime yazacağım?', 'Takip düzeni ve iletişim kanalı'],
        ],
      },
    },
    {
      id: 'kurum-turune-gore',
      kicker: 'Kurum türü',
      title: 'Diş, saç ekimi, estetik ve hastane sitesi nasıl farklılaşır?',
      text: ['Aynı şablonu her kuruma giydirmeyiz. Hastanın ilk sorusu branşa göre değişir; ana sayfanın ve ilk tedavi sayfasının konusu da buna göre seçilir.'],
      table: {
        head: ['Site türü', 'Hastanın ilk sorusu', 'Önce hazırlanan sayfa'],
        rows: [
          ['Diş kliniği web sitesi', 'Kaç kez gelmem gerekiyor?', 'Ziyaret sayısını ve kontrolleri anlatan tedavi sayfası'],
          ['Saç ekimi web sitesi', 'İşlemi kim yapıyor?', 'Ekibi, hekimin rolünü ve ilk ayları anlatan sayfa'],
          ['Estetik klinik web sitesi', 'Cerrahım kim, riskler neler?', 'Hekim profili ile işlem sayfasının birlikte kurgusu'],
          ['Göz kliniği web sitesi', 'Bana uygun mu?', 'Ön muayenede nelere bakıldığını anlatan sayfa'],
          ['Tüp bebek merkezi web sitesi', 'Süreç kaç adım, bilgim gizli mi?', 'Takvim ve mahremiyet sayfası'],
          ['Hastane web sitesi', 'Hangi bölüme başvuracağım?', 'Bölüm, hekim ve başvuru yönlendirmesi'],
          ['Aracı kuruluş ve acente sitesi', 'Tedaviyi kim veriyor?', '[Acente web sitesi](/saglik-turizmi-araci-kurulus-pazarlama) için rol ve anlaşmalı tesis sayfası'],
        ],
      },
    },
    {
      id: 'web-tasarim-ajansi-secimi',
      kicker: 'Ajans seçimi',
      title: 'Sağlık turizmi web tasarım ajansı seçerken ne sorulmalı?',
      text: ['Güzel görünen örnekler ajansı tanımaya yetmez. Teklif almadan önce şu soruların yazılı cevabını isteyin; aynı soruları bize de sorun.'],
      steps: [
        ['Site kimin olacak?', 'Alan adı, barındırma, site yönetimi ve ölçüm hesapları kurumunuzun adına açılmalıdır. Ajans değişince site sizde kalır.'],
        ['Metni kim yazacak, kim onaylayacak?', 'Tasarım boş metinle biter, site ise bitmez. Her dilin yazarı ve tıbbi onayı veren hekim teklifte görünsün.'],
        ['Eski adresler ne olacak?', 'Yenilenen sitede kapanan her sayfanın nereye yönleneceği listelenmelidir.'],
        ['Tanıtım kurallarına kim bakacak?', 'Yurt dışına dönük site ile Türkiye’deki hastaya dönük site aynı kurala bağlı değildir. Ajans bu ayrımı bilmelidir.'],
        ['Yayından sonra ne kadar ilgilenecek?', 'Güncelleme, yedek ve arıza işlerinin kimde olduğu yazılsın.'],
      ],
    },
    {
      id: 'cok-dilli-site',
      kicker: 'Dil ve ülke',
      title: 'Klinik ve hastaneler için çok dilli web sitesi',
      image: 'international_seo_analytics',
      alt: 'Ülkelere göre arama sıralaması ve teknik SEO sonuçlarını gösteren örnek SEO paneli',
      text: [
        'Çok dilli web sitesinde her dilin kendi adresi olur; başlık, form ve hata mesajı da o dilde yazılır. Çevrilmemiş tek bir form alanı bile başvuruyu yarıda bırakabilir. Dilleri nasıl seçeceğinizi [çok dilli web sitesi rehberinde](/saglik-turizmi/cok-dilli-web-sitesi), arama tarafını [uluslararası SEO](/hizmetler/uluslararasi-seo-hizmeti) sayfasında bulabilirsiniz.',
        'Yurt dışına yönelik tanıtımın Türkiye’deki tanıtımdan ayrı kuralları vardır: Türkçe dışındaki diller, ayrı site veya hesap ve Türkiye’yi hedeflememe gibi. Site yapısını kurmadan önce bu ayrımı kurumunuzun hukuk danışmanıyla netleştiririz.',
      ],
      sources: [
        ['Resmî Gazete, 12 Kasım 2025, sayı 33075: Sağlık Hizmetlerinde Tanıtım ve Bilgilendirme Faaliyetleri Hakkında Yönetmelik', 'https://www.resmigazete.gov.tr/eskiler/2025/11/20251112-2.htm'],
      ],
    },
    {
      id: 'surec',
      kicker: 'Çalışma biçimi',
      title: 'Sağlık turizmi web tasarım süreci nasıl ilerler?',
      text: ['Mevcut siteniz varsa önce hangi sayfaların ziyaret ve başvuru aldığına bakarız. Çalışan sayfayı yenilemek için silmeyiz.'],
      steps: [
        ['Planlarız', 'Sayfa listesini, dilleri, onay verecek kişileri ve eski adreslerin gideceği yeni adresleri yazarız.'],
        ['Tasarlar ve kodlarız', 'Önce telefondaki görünümü hazırlarız. Metin ve tasarım onayınızdan sonra kodlamaya geçeriz.'],
        ['Kontrol edip yayınlarız', 'Formu, dilleri, yönlendirmeleri ve ölçümü deneriz. Yayından sonra hata veren sayfaları izleriz.'],
      ],
    },
    {
      id: 'form-crm',
      kicker: 'Başvuru',
      title: 'Form ve CRM bağlantısı nasıl kurulur?',
      image: 'crm_software_dashboard',
      alt: 'Uluslararası hasta sürecini, konuşma özetlerini ve otomatik takibi gösteren örnek CRM ekranı',
      text: [
        'İlk formda yalnız geri dönmek için gereken bilgi istenir: ad, iletişim, ülke ve ilgilenilen tedavi. Sağlık raporu ve fotoğraf gibi hassas bilgileri açık formda toplamayız.',
        'Başvuru, geldiği sayfa ve kampanya bilgisiyle ekibinizin kullandığı sisteme aktarılır. Takip düzenini [sağlık turizmi CRM](/hizmetler/saglik-turizmi-crm-yazilimi) sayfasında görebilirsiniz.',
      ],
    },
    {
      id: 'olcum',
      kicker: 'Hız ve ölçüm',
      title: 'Hız ve dönüşüm optimizasyonu nasıl ölçülür?',
      image: 'crm_ai_dashboard',
      alt: 'Ülkelere göre başvuruları, aday hunisini ve kanal dağılımını gösteren örnek sağlık turizmi CRM paneli',
      text: [
        'Dönüşüm optimizasyonu, sayfayı tahminle değil kayıtla iyileştirmektir. Az ziyaret alan bir sayfada iki tasarımı yarıştırmak yanıltabilir; o durumda önce belirgin engelleri gideririz.',
        'Site yenilemenin bir diş kliniğinde nasıl ölçüldüğünü [bu müşteri çalışmasında](/basari-hikayeleri#cevredent) okuyabilirsiniz.',
      ],
      table: {
        caption: 'Hız eşiği Google’ın Core Web Vitals önerisidir; sayfa açılışlarının %75’i için geçerlidir. Her sayfa için hedeftir, garanti değildir.',
        head: ['Ne ölçülür?', 'Nasıl okunur?', 'Sorun varsa ilk bakılan yer'],
        rows: [
          ['Ana içeriğin açılması (LCP)', 'Hedef 2,5 saniye veya altı', 'Büyük görseller ve sunucu yanıtı'],
          ['Formun tamamlanması', 'Formu açan ve gönderen kişi sayısı', 'Alan sayısı, dil ve hata mesajı'],
          ['İletişim başlatma', 'Telefon ve WhatsApp tıklamaları', 'Düğmenin yeri ve açıklaması'],
          ['Nitelikli başvuru', 'CRM’deki başvuru sonucu', 'Reklam sözü ile sayfanın uyumu'],
        ],
      },
      sources: [
        ['web.dev: Web Vitals', 'https://web.dev/articles/vitals'],
        ['Google Arama Merkezi: Core Web Vitals', 'https://developers.google.com/search/docs/appearance/core-web-vitals'],
      ],
    },
  ],
};

export const WEB_DESIGN_EN = {
  cta: 'Plan a call about your website',
  sections: [
    {
      id: 'saglik-turizmi-web-sitesi',
      kicker: 'Scope',
      title: 'What should a medical tourism website achieve?',
      image: 'web_landing_page_design',
      text: [
        'A medical tourism website lets a patient abroad understand the treatment, the physician and the process in their own language and contact the clinic. Looks matter, but they are not enough: visitors leave if they cannot find their answer.',
        'Our service covers the page plan, design, development, multilingual structure, form connection and measurement. Your own physician approves the medical text. For a site in a doctor’s own name, see [doctor website design](/doktor-web-sitesi-tasarimi). Our guide to [health tourism websites](/saglik-turizmi-web-sitesi) lists the pages a site needs.',
      ],
    },
    {
      id: 'site-mi-landing-page-mi',
      kicker: 'The right page',
      title: 'Do you need a website or a landing page?',
      text: [
        'A website presents the whole organisation. A landing page answers one topic for a person who clicked one ad. Most clinics use both.',
        'If you only need a campaign page, see our [medical tourism landing page](/saglik-turizmi-landing-page) service. The advertising side is covered under [advertising management](/hizmetler/performans-pazarlama).',
      ],
      table: {
        head: ['', 'Website', 'Landing page'],
        rows: [
          ['Who is it for?', 'Anyone researching the organisation', 'A person who clicked a specific ad'],
          ['What does it cover?', 'All treatments, physicians and company details', 'One treatment, one country, one language'],
          ['Where do visits come from?', 'Search, referrals and direct visits', 'Mostly ads'],
          ['When is it updated?', 'Whenever information changes', 'When the campaign or message changes'],
        ],
      },
    },
    {
      id: 'klinik-web-sitesi',
      kicker: 'Content',
      title: 'What information does a clinic website need?',
      image: 'dental_case_visual',
      text: ['Trust comes from information patients can check, not from badges. We plan the site around these questions.'],
      table: {
        head: ['The patient’s question', 'Where the site answers it'],
        rows: [
          ['Who will treat me?', 'Physician profile with specialty and education'],
          ['How does the process work?', 'Treatment page covering suitability, procedure, risks and recovery'],
          ['How many days should I stay?', 'Visit and check-up schedule'],
          ['Is the clinic real and authorised?', 'Full address, legal name and authorisation details'],
          ['Who do I contact at home?', 'Follow-up plan and contact channel'],
        ],
      },
    },
    {
      id: 'cok-dilli-site',
      kicker: 'Language and country',
      title: 'Multilingual websites for clinics and hospitals',
      image: 'international_seo_analytics',
      text: [
        'On a multilingual website each language has its own address, and titles, forms and error messages are written in that language too. A single untranslated form field can stop an inquiry. The search side is covered on our [international SEO](/hizmetler/uluslararasi-seo-hizmeti) page.',
        'In Türkiye, health promotion aimed abroad follows separate rules, such as languages other than Turkish, a separate site or account and no targeting of Türkiye. We clarify this with your legal adviser before building the structure.',
      ],
      sources: [
        ['Official Gazette of Türkiye, 12 November 2025, no. 33075 (in Turkish)', 'https://www.resmigazete.gov.tr/eskiler/2025/11/20251112-2.htm'],
      ],
    },
    {
      id: 'surec',
      kicker: 'How we work',
      title: 'How does the web design process work?',
      text: ['If you already have a site, we first check which pages bring visits and inquiries. We do not delete a working page just to renew it.'],
      steps: [
        ['Plan', 'We write down the pages, languages, approvers and the new address for every old one.'],
        ['Design and build', 'We design the phone view first. Development starts after you approve the text and design.'],
        ['Check and publish', 'We test forms, languages, redirects and tracking, then watch for pages with errors after launch.'],
      ],
    },
    {
      id: 'form-crm',
      kicker: 'Inquiries',
      title: 'How are forms connected to a CRM?',
      image: 'crm_software_dashboard',
      text: [
        'The first form asks only for what is needed to reply: name, contact details, country and treatment of interest. We do not collect sensitive items such as medical reports and photos in an open form.',
        'The inquiry reaches the system your team uses, together with its page and campaign. See our [medical tourism CRM](/hizmetler/saglik-turizmi-crm-yazilimi) page for the follow-up side.',
      ],
    },
    {
      id: 'olcum',
      kicker: 'Speed and measurement',
      title: 'How are speed and conversion measured?',
      image: 'crm_ai_dashboard',
      text: ['Conversion optimisation means improving a page from records, not guesses. Comparing two designs on a page with few visits can mislead, so there we remove the obvious obstacles first.'],
      table: {
        caption: 'The speed threshold is Google’s Core Web Vitals recommendation for 75% of page loads. It is a target, not a guarantee.',
        head: ['What is measured?', 'How is it read?', 'Where we look first'],
        rows: [
          ['Main content loading (LCP)', 'Target of 2.5 seconds or less', 'Large images and server response'],
          ['Form completion', 'People who open and submit the form', 'Number of fields, language and error messages'],
          ['Contact started', 'Phone and WhatsApp clicks', 'Button position and wording'],
          ['Qualified inquiry', 'Inquiry result in the CRM', 'Match between the ad and the page'],
        ],
      },
      sources: [
        ['web.dev: Web Vitals', 'https://web.dev/articles/vitals'],
        ['Google Search Central: Core Web Vitals', 'https://developers.google.com/search/docs/appearance/core-web-vitals'],
      ],
    },
  ],
};
