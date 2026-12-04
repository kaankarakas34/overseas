export interface SeoArticleSection {
  heading: string;
  subheading?: string;
  paragraphs: string[];
  bulletPoints?: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
  callout?: {
    title: string;
    text: string;
    type?: 'info' | 'warning' | 'tip';
  };
}

export interface SeoArticleItem {
  id: string; // e.g. K001
  slug: string;
  url: string;
  category: string;
  title: string;
  h1: string;
  seoTitle: string;
  metaDesc: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  searchIntent: string;
  funnel: 'BOFU' | 'MOFU' | 'TOFU';
  readTime: string;
  publishedDate: string;
  author: string;
  reviewer: string;
  quickAnswer: string;
  sections: SeoArticleSection[];
  faqs: { q: string; a: string }[];
  officialSources: { title: string; url: string }[];
  internalLinks: { title: string; url: string }[];
}

export const SEO_ARTICLES: SeoArticleItem[] = [
  {
    "id": "REG01",
    "slug": "saglik-turizmi-reklam-mevzuati-2026",
    "url": "/blog/saglik-turizmi-reklam-mevzuati-2026",
    "category": "Mevzuat & Tanıtım İlkeleri",
    "title": "Sağlık Turizmi Reklam Mevzuatı 2026: Yurt Dışına Tanıtım Şartları",
    "h1": "Sağlık turizmi reklamları nasıl planlanır? 2026 tanıtım kuralları",
    "seoTitle": "Sağlık Turizmi Reklam Mevzuatı 2026 | Yurt Dışı Tanıtım Şartları | Overseas",
    "metaDesc": "2026 sağlık turizmi reklam mevzuatı: 12 Kasım 2025 tanıtım yönetmeliği md. 5-8, yetki belgesi şartları, HealthTürkiye logosu, hasta rızası ve yasal kontrol matrisi.",
    "primaryKeyword": "sağlık turizmi reklam mevzuatı",
    "secondaryKeywords": [
      "sağlık turizmi reklam yasağı",
      "yurt dışına sağlık turizmi reklamı",
      "sağlık turizmi yetki belgesi tanıtım",
      "uluslararası sağlık turizmi yönetmeliği"
    ],
    "searchIntent": "Ticari / Hukuki Bilgilendirici",
    "funnel": "BOFU",
    "readTime": "12 dk okuma",
    "publishedDate": "19 Ekim 2026",
    "author": "Overseas Marketing Mevzuat Masası",
    "reviewer": "Mevzuat Uyum Danışmanı",
    "quickAnswer": "Türkiye’de 12 Kasım 2025 tarihli ve 33075 sayılı Resmî Gazete’de yayımlanan yönetmelik uyarınca sağlık hizmetlerinde doğrudan veya örtülü reklam yapılması yasaktır. Ancak uluslararası sağlık turizmi yetki belgesine sahip kurumlar; hedef ülkenin dilinde, HealthTürkiye portalı bağlantısıyla ve bilimsel kanıta dayalı olarak yurt dışına yönelik tanıtım yapabilir. 29 Temmuz 2023 tarihli eski yönetmelik tamamen yürürlükten kalkmıştır.",
    "sections": [
      {
        "heading": "Hangi Kuruluşun Hangi Yetkisi Gerekir?",
        "paragraphs": [
          "Yurt dışına yönelik sağlık turizmi tanıtımı yapabilmek için sağlık tesisinin Sağlık Bakanlığı'ndan EK-3/A yetki belgesine, aracı kuruluşun ise USHAŞ'tan EK-3/B yetki belgesine sahip olması şarttır.",
          "Yetki belgesi olmayan kurumların yurt dışına dahi olsa sağlık hizmeti tanıtımı yapması idari para cezası ve faaliyet durdurma yaptırımına tabidir."
        ]
      },
      {
        "heading": "12 Kasım 2025 Tanıtım Yönetmeliğinin Genel Çerçevesi",
        "paragraphs": [
          "12 Kasım 2025 tarihli Resmî Gazete'de yayımlanan 'Sağlık Hizmetlerinde Tanıtım ve Bilgilendirme Faaliyetleri Hakkında Yönetmelik', 2023 tarihli eski yönetmeliği ilga etmiştir.",
          "Yönetmeliğin 5. maddesi yurt içi sağlık reklamını kesin olarak yasaklarken; 7. ve 8. maddeleri sağlık turizmi kapsamındaki yurt dışı tanıtımların şartlarını belirlemiştir."
        ]
      },
      {
        "heading": "Hedef Ülke, Dil ve Coğrafi Hedefleme Kuralları",
        "paragraphs": [
          "Uluslararası sağlık turizmi reklamlarında Google Ads ve Meta panellerinde coğrafi hedefleme kesinlikle Türkiye dışındaki ülkelere ayarlanmalıdır. Türkiye içindeki kullanıcılara yönelik tanıtım yapılması mevzuat ihlalidir.",
          "Reklam metinleri hedef ülkenin resmî dilinde hazırlanmalı, Türkiye'deki vatandaşlara hitap eden Türkçe sağlık turizmi reklamlarından kaçınılmalıdır."
        ]
      },
      {
        "heading": "HealthTürkiye Logosu ve Kurumsal URL Zorunluluğu",
        "paragraphs": [
          "Yurt dışı tanıtımlarında açılış sayfasında ve dijital materyallerde HealthTürkiye logosu ve doğrulanabilir kurumsal URL yer almalıdır.",
          "Hastaya sunulan bilgilerde 'en iyi', 'mucizevi', 'garantili' gibi üstünlük belirten ifadeler kullanılamaz; sadece tescilli hekim unvanları ve kanıta dayalı tıbbi bilgiler verilebilir."
        ]
      }
    ],
    "faqs": [
      {
        "q": "2023 tarihli tanıtım yönetmeliği hâlâ yürürlükte midir?",
        "a": "Hayır. 12 Kasım 2025 tarihli yeni yönetmelik ile 29 Temmuz 2023 tarihli eski yönetmelik tamamen yürürlükten kaldırılmıştır."
      },
      {
        "q": "Yurt dışına fiyatlı reklam verilebilir mi?",
        "a": "Tedavi fiyatları değişkenlik gösterdiğinden yanıltıcı sabit fiyat veya kampanya/indirim vaatleri yurt dışı tanıtımlarında da yasaktır."
      }
    ],
    "officialSources": [
      {
        "title": "12 Kasım 2025 Tarihli ve 33075 Sayılı Tanıtım Yönetmeliği",
        "url": "https://antalyaism.saglik.gov.tr/TR-366500/saglik-hizmetlerinde-tanitim-ve-bilgilendirme--faaliyetleri-hakkinda-yonetmelik.html"
      },
      {
        "title": "26 Nisan 2025 Uluslararası Sağlık Turizmi Yönetmeliği",
        "url": "https://resmigazete.gov.tr/eskiler/2025/04/20250426-2.htm"
      }
    ],
    "internalLinks": [
      {
        "title": "Sağlık Bakanlığı Sağlık Turizmi Mevzuatı 2026",
        "url": "/blog/saglik-bakanligi-saglik-turizmi-mevzuati-2026"
      },
      {
        "title": "Sağlık Turizmi Yetki Belgesi Ana Rehberi",
        "url": "/saglik-turizmi-yetki-belgesi"
      },
      {
        "title": "Sağlık Turizmi Performans Pazarlama Hizmeti",
        "url": "/hizmetler/performans-pazarlama"
      }
    ]
  },
  {
    "id": "GPT01",
    "slug": "saglik-turizminde-chatgpt-reklami-verilebilir-mi",
    "url": "/blog/saglik-turizminde-chatgpt-reklami-verilebilir-mi",
    "category": "Yapay Zekâ & Politika",
    "title": "Sağlık Turizminde ChatGPT Reklamı Verilebilir mi? 2026 Politika Rehberi",
    "h1": "Sağlık turizmi klinikleri ChatGPT'de reklam verebilir mi?",
    "seoTitle": "Sağlık Turizminde ChatGPT Reklamı Verilebilir mi? 2026 | Overseas",
    "metaDesc": "Sağlık turizminde ChatGPT reklamı verilebilir mi? OpenAI reklam politikaları, sağlık kısıtlamaları, GEO (organik yapay zekâ görünürlüğü) ve klinik stratejileri.",
    "primaryKeyword": "sağlık turizmi ChatGPT reklam",
    "secondaryKeywords": [
      "chatgpt reklamı sağlık",
      "chatgptde klinik görünürlüğü",
      "sağlık turizmi geo",
      "openai sağlık politikası"
    ],
    "searchIntent": "AI Politika ve Strateji Rehberi",
    "funnel": "MOFU",
    "readTime": "9 dk okuma",
    "publishedDate": "19 Ekim 2026",
    "author": "Overseas Marketing Yapay Zekâ Ekibi",
    "reviewer": "AI Politika Masası",
    "quickAnswer": "OpenAI platform politikaları uyarınca tıbbi tedaviler, reçeteli ilaçlar ve cerrahi işlemler için doğrudan sponsorlu reklam vermek katı kısıtlamalara tabidir. Ancak klinikler ve hekimler Generative Engine Optimization (GEO) stratejileriyle, ChatGPT ve benzeri yapay zekâ sistemlerinin organik bilgi tabanında güvenilir kaynak ve otorite olarak doğal biçimde yer alabilir.",
    "sections": [
      {
        "heading": "OpenAI Reklam Politikaları ve Sağlık Kısıtlamaları",
        "paragraphs": [
          "Yapay zekâ platformlarında sağlık iletişimi en hassas alandır. OpenAI, kullanıcıların sağlık kararlarını manipüle edebilecek doğrudan ticari reklam modellerine izin vermemektedir.",
          "Saç ekimi, diş implantı veya plastik cerrahi klinikleri için 'ChatGPT'ye para verip birinci sırada sponsorlu çıkmak' gibi bir reklam modeli söz konusu değildir."
        ]
      },
      {
        "heading": "GEO ile Sponsorlu Reklam Arasındaki Temel Fark",
        "paragraphs": [
          "Sponsorlu reklam bir platforma para ödeyerek banner veya metin göstermektir. GEO (Generative Engine Optimization) ise web sitenizin içeriğini, hekiminizin vaka çalışmalarını ve klinik otoritenizi yapay zekâ botlarının anlayacağı semantik biçimde optimize etmektir.",
          "Kullanıcı ChatGPT'ye 'Antalya'da diş implantı için hangi standartlara bakmalıyım?' diye sorduğunda sistemin kliniğinizin makalesini kaynak göstermesi bir reklam değil, organik GEO başarısıdır."
        ]
      },
      {
        "heading": "Klinikler Bugün Hangi Çalışmaları Yapabilir?",
        "paragraphs": [
          "1. E-E-A-T Otoritesi: Hekimlerin uzmanlık alanlarını ve bilimsel makalelerini web sitesinde yapılandırılmış veriyle sunmak.",
          "2. Şeffaf Vaka Analizleri: Tedavi süreçlerini, komplikasyon risklerini ve iyileşme sürelerini detaylı açıklamak.",
          "3. Dijital PR ve Brand Mention: Sektörel yayınlarda klinik adının kaliteli referanslarla geçmesini sağlamak."
        ]
      }
    ],
    "faqs": [
      {
        "q": "ChatGPT'de kesin olarak birinci çıkmak mümkün müdür?",
        "a": "Hayır. Yapay zekâ sistemleri dinamik prompt mantığıyla çalışır; kesin bir sıralama garantisi vermek teknik olarak yanıltıcıdır."
      },
      {
        "q": "GEO için web sitesine özel bir şema kodu gerekir mi?",
        "a": "Özel bir 'GEO şeması' yoktur; Google ve Schema.org'un standart Article, Physician ve Organization şemalarını doğru kullanmak yeterlidir."
      }
    ],
    "officialSources": [
      {
        "title": "OpenAI Usage Policies — Health and Safety",
        "url": "https://openai.com/policies/usage-policies"
      },
      {
        "title": "Google Search Central — AI Optimization Guide",
        "url": "https://developers.google.com/search/docs/fundamentals/ai-optimization-guide"
      }
    ],
    "internalLinks": [
      {
        "title": "Generative Engine Optimization (GEO) Hizmeti",
        "url": "/hizmetler/geo-generative-engine-optimization"
      },
      {
        "title": "Sağlık Turizminde Chatbot ve AI Entegrasyonu",
        "url": "/blog/saglik-turizminde-chatbot"
      },
      {
        "title": "Uluslararası SEO Hizmeti",
        "url": "/hizmetler/uluslararasi-seo-hizmeti"
      }
    ]
  },
  {
    "id": "DOC26-01",
    "slug": "doktor-reklam-yasagi-2026",
    "url": "/blog/doktor-reklam-yasagi-2026",
    "category": "Doktor Reklam Mevzuatı",
    "title": "Doktor Reklam Yasağı 2026: Hekimler Neler Yapabilir?",
    "h1": "Doktor Reklam Yasağı 2026: Hekimler İnternette Neler Yapabilir?",
    "seoTitle": "Doktor Reklam Yasağı 2026: Hekimler Neler Yapabilir? | Overseas Marketing",
    "metaDesc": "Doktor reklam yasağının kapsamını, web sitesi, Google ve sosyal medya tanıtım sınırlarını ve yurt dışı sağlık turizmi ayrımını güncel mevzuatla öğrenin.",
    "primaryKeyword": "doktor reklam yasağı",
    "secondaryKeywords": [
      "hekim reklam yasağı",
      "doktorlar reklam verebilir mi",
      "doktor tanıtım yönetmeliği",
      "12 kasım 2025 sağlık tanıtım yönetmeliği"
    ],
    "searchIntent": "Ana referans rehberi",
    "funnel": "MOFU",
    "readTime": "8 dk okuma",
    "publishedDate": "29 Eylül 2026",
    "author": "Overseas Hukuk ve Medikal İçerik Kurulu",
    "reviewer": "Sağlık Mevzuatı Danışma Masası",
    "quickAnswer": "Türkiye'de doktorların dijital ortamda hiç görünemeyeceği düşüncesi de, isteyen hekimin istediği reklamı verebileceği düşüncesi de doğru bir başlangıç noktası değildir. 12 Kasım 2025 tarihli Sağlık Hizmetlerinde Tanıtım ve Bilgilendirme Faaliyetleri Hakkında Yönetmelik, sağlık hizmetinde örtülü ve açık reklamı yasaklarken, tanıtım ve bilgilendirmeyi belirli sınırlar içinde düzenlemektedir. Hekimler tescilli unvanlarını, çalışma yeri ve saatlerini, bilimsel ve koruyucu sağlık bilgilerini mevzuat sınırları içinde paylaşabilir; ancak talep yaratıcı ve üstünlük iddialı reklamlardan kaçınmalıdır.",
    "sections": [
      {
        "heading": "Reklam ile bilgilendirme arasındaki fark nedir?",
        "subheading": "Mevzuata göre tanıtım, talep yaratma ve üstünlük iddiası ayrımı",
        "paragraphs": [
          "Yönetmeliğe göre hekimin uzmanlık alanı, akademik unvanı, hasta kabul ettiği yer ve zaman gibi doğrulanabilir mesleki bilgileri ile sunduğu sağlık alanına ilişkin koruyucu ve geliştirici bilgiler tanıtım ve bilgilendirme kapsamındadır. İçerik bir hekime veya sağlık tesisine talep yaratmak, onu üstün göstermek ya da hastayı belirli bir yere yönlendirmek için tasarlandığında sınır aşılabilir.",
          "Örneğin “Bu işlemin olası riskleri ve hekime sorulacak sorular nelerdir?” başlığıyla kaynaklı, dengeli bir açıklama farklıdır; “En başarılı ameliyatı biz yapıyoruz, hemen randevu alın” iddiası farklıdır. Metindeki bütün unsurlar birlikte değerlendirilir: başlık, görsel, çağrı, ücret, bağlantı ve yayımlandığı mecra. İçeriği “bilgilendirme” diye adlandırmak tek başına yeterli olmaz."
        ],
        "table": {
          "headers": [
            "Değerlendirme Kriteri",
            "Yasak Reklam Faaliyeti",
            "Yasal Tanıtım ve Bilgilendirme"
          ],
          "rows": [
            [
              "Temel Amaç",
              "Sağlık hizmetine talep yaratmak, hastayı belirli hekime yönlendirmek",
              "Hastayı doğru bilgilendirmek, koruyucu sağlık bilinci sağlamak"
            ],
            [
              "Dil ve Üslup",
              "'En başarılı cerrah', 'garantili operasyon', 'sıfır risk vaadi'",
              "Kanıta dayalı, olası riskleri ve sınırları açıklayan tarafsız dil"
            ],
            [
              "Fiyat ve Kampanya",
              "İndirim sayaçları, ücretsiz muayene, paket kampanyalar",
              "Her türlü indirim, kampanya, promosyon ve hediye yasaktır"
            ],
            [
              "Görsel Kullanımı",
              "Filtreli, abartılı, etkileşime açık veya sponsorlu",
              "Açık rızalı, manipülasyonsuz, etkileşime kapalı, sponsorsuz"
            ]
          ]
        }
      },
      {
        "heading": "Doktorun web sitesi ve sosyal medya hesabı olabilir mi?",
        "subheading": "Dijital varlıkta yasal künye, kaynak denetimi ve rıza şartları",
        "paragraphs": [
          "Olabilir; ancak hesapta veya sitede yer alan içerikler yönetmelikteki sınırları taşımalıdır. Hekim kimliği, gerçek uzmanlık ve çalışma bilgileri açık yazılabilir. Sağlık bilgileri konusunda yetkili sağlık meslek mensubunun katkısı ve bilimsel kaynak denetimi önemlidir. İnternet sitesindeki bilgilerin son güncelleme tarihi ve editöre ulaşma bilgisi de görünür olmalıdır.",
          "Sosyal medyada “organik gönderi” etiketi içeriği kendiliğinden uygun hale getirmez. Hasta memnuniyeti paylaşımı, abartılı başarı iddiası, yanıltıcı cihaz üstünlüğü, kampanya veya indirim dili; metin sponsorlu olmasa da sorun doğurabilir. Hasta görseli kullanımı için ayrı görsel ve rıza hükümleri vardır."
        ],
        "callout": {
          "title": "Editoryal ve Hukuki Kural",
          "text": "Başlıktaki 'reklam' kelimesi arama sorgusunu karşılar; metinler hekime yasağı dolanma yöntemi vaat etmez. Hekim içeriği daima bilimsel kanıt ve tıp deontolojisi çerçevesinde kalmalıdır.",
          "type": "warning"
        }
      },
      {
        "heading": "Google'da görünmek ile Google Ads vermek aynı mı?",
        "subheading": "Organik arama motoru kaydı ile ücretli sponsorlu öne çıkarma farkı",
        "paragraphs": [
          "Hayır. Arama motorunda ücretsiz bir profil kaydı veya hekimin sitesinin organik sonuçta bulunması ile ücret ödeyerek üstte gösterilmesi farklı faaliyetlerdir. Yönetmelik, sağlık meslek mensuplarının arama motoru ve sosyal platformlara <strong>ücretli sponsorlu ve öne çıkmaya yönelik olmadan</strong> kayıt yaptırabileceğini düzenler. Profilde kullanılan kelimeler ve görünen bilgiler de uygun olmalıdır. Ücretli reklam için yalnız platformun onayı değil, Türkiye'deki kural ve hedef ülke koşulları da dikkate alınır."
        ]
      },
      {
        "heading": "Yurt dışındaki hastalar için kural değişir mi?",
        "subheading": "Bakanlık yetkili sağlık tesisleri ve aracı kuruluşlar için sınır ötesi tanıtım",
        "paragraphs": [
          "Yönetmeliğin uluslararası sağlık turizmi bölümü, <strong>Bakanlıkça yetkilendirilmiş sağlık tesisleri ve aracı kuruluşlar</strong> için özel tanıtım koşulları öngörür. Ayrı yabancı dilde site/hesap, yetki belgesinin gösterilmesi, yurt dışı hedefleme ve diğer yükümlülükler söz konusudur. Bu hüküm, herhangi bir hekimin kişisel hesabından sınırsız sponsorlu tedavi reklamı verebileceği anlamına gelmez. Hekimin bağlı olduğu kuruluşun hukuki statüsü ve kampanyanın kimin adına yayımlandığı belirleyicidir."
        ]
      },
      {
        "heading": "Nasıl bir dijital plan kurulur?",
        "subheading": "Hekim kimliği, nitelikli sağlık içeriği ve yasal kurum tanıtımı",
        "paragraphs": [
          "Önce hekimin unvan, çalışma ve uzmanlık bilgilerinin doğruluğunu kontrol edin. Ardından web sitesindeki hizmet sayfalarını bilgilendirici bir dille hazırlayın; sık hasta sorularını dengeli, güncel ve mesleki incelemeden geçmiş içeriklerle yanıtlayın. Google'daki ücretsiz kurumsal kayıtları tutarlı tutun. Sağlık turizmi düşünülüyorsa yetkili sağlık tesisi veya aracı kuruluş düzeyinde ayrı bir uygunluk çalışması yapın.",
          "<strong>Sonuç:</strong> Reklam yasağı dijital görünürlüğün bittiği anlamına gelmez. Görünürlük, hekim kimliğini doğrulayan bilgiler, nitelikli sağlık içeriği ve kurallara uygun kurum tanıtımı üzerinden planlanmalıdır. Overseas Marketing, hekimin ve kuruluşun mevcut dijital varlığını bu çerçevede değerlendiren bir içerik ve görünürlük planı hazırlayabilir."
        ],
        "bulletPoints": [
          "Hekim tescilli uzmanlık ve akademik unvanlarını tüm dijital kanallarda net ve tutarlı tutun.",
          "Tedavi sonuçlarına dair garanti veren veya üstünlük ima eden iddialardan kaçının.",
          "Hasta görseli paylaşımlarında yazılı açık rıza ve etkileşime kapatma şartlarını eksiksiz uygulayın.",
          "Sağlık turizmi tanıtımlarını yetkili sağlık tesisi veya aracı kuruluş çatısı altında organize edin."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Doktor reklam yasağı neleri kapsar?",
        "a": "12 Kasım 2025 tarihli yönetmelik uyarınca sağlık hizmetinde talep yaratıcı, yönlendirici veya yanıltıcı açık ya da örtülü her türlü reklam yasaktır. Ancak hekimler tescilli unvanlarını, çalışma yeri ve saatlerini ve koruyucu sağlık bilgilerini bilgilendirme amacıyla paylaşabilir."
      },
      {
        "q": "Doktorlar sosyal medyada hesap açabilir mi?",
        "a": "Evet, hekimler adlarına sosyal medya hesabı açabilir. Ancak içeriklerin koruyucu ve geliştirici sağlık bilgileri sınırında kalması, ticari kampanya veya yönlendirici çağrı içermemesi ve hasta görsellerinde yönetmelik şartlarına uyulması zorunludur."
      },
      {
        "q": "Yurt dışındaki hastalar için doktor reklam verebilir mi?",
        "a": "Yurt dışına yönelik tanıtım hakkı şahsi hekim hesaplarına değil; Sağlık Bakanlığı'ndan Uluslararası Sağlık Turizmi Yetki Belgesi almış sağlık tesisleri ve aracı kuruluşlara ayrı yabancı dilde hesap ve Türkiye dışı hedefleme şartıyla tanınmıştır."
      }
    ],
    "officialSources": [
      {
        "title": "Sağlık Bakanlığı — 2025 Yönetmeliği (md. 5, 7, 8)",
        "url": "https://antalyaism.saglik.gov.tr/TR-366500/saglik-hizmetlerinde-tanitim-ve-bilgilendirme--faaliyetleri-hakkinda-yonetmelik.html"
      },
      {
        "title": "TTB Tanıtım ve Bilgilendirme Kılavuzu",
        "url": "https://ttb.org.tr/mevzuat_goster.php?Guid=b49dd386-5e58-11f0-8892-211508e979a1"
      }
    ],
    "internalLinks": [
      {
        "title": "Doktorlar Google Ads Verebilir mi?",
        "url": "/blog/doktor-google-ads-verebilir-mi"
      },
      {
        "title": "Doktorların Sosyal Medya Kuralları",
        "url": "/blog/doktor-sosyal-medya-kurallari"
      },
      {
        "title": "Doktor Marka Yönetimi",
        "url": "/doktor-marka-yonetimi"
      },
      {
        "title": "Doktor Reklam Ajansı",
        "url": "/doktor-reklam-ajansi"
      }
    ]
  },
  {
    "id": "DOC26-02",
    "slug": "doktor-google-ads-verebilir-mi",
    "url": "/blog/doktor-google-ads-verebilir-mi",
    "category": "Arama Motoru Reklamcılığı",
    "title": "Doktorlar Google Ads Reklamı Verebilir mi?",
    "h1": "Doktorlar Google Ads Reklamı Verebilir mi? 2026 Reklam Kuralları",
    "seoTitle": "Doktorlar Google Ads Verebilir mi? 2026 Reklam Kuralları | Overseas Marketing",
    "metaDesc": "Hekimlerin Google Ads, organik arama ve ücretsiz Google kayıtları arasındaki farkı; sağlık turizmi için özel koşulları öğrenin.",
    "primaryKeyword": "doktor Google Ads verebilir mi",
    "secondaryKeywords": [
      "hekim Google reklamı",
      "doktor reklam yasağı Google",
      "doktor Google'da nasıl çıkar",
      "doktor arama ağı reklamı"
    ],
    "searchIntent": "Platform sorusu",
    "funnel": "MOFU",
    "readTime": "7 dk okuma",
    "publishedDate": "29 Eylül 2026",
    "author": "Overseas Dijital Reklam ve Mevzuat Masası",
    "reviewer": "Sağlık Mevzuatı Danışma Masası",
    "quickAnswer": "Google'ın bir reklamı teknik olarak onaylaması, o reklamın Türkiye'deki sağlık tanıtım kurallarına uygun olduğu anlamına gelmez. Türkiye'de sağlık hizmetlerinde örtülü ve açık reklam yasaktır; hekimler arama motorlarına ücretli ve öne çıkarmaya yönelik olmadan kayıt yaptırabilir. Yurt dışı sağlık turizminde ise yalnızca Bakanlıkça yetkilendirilmiş sağlık tesisleri ve aracı kuruluşlar, hedef ülke politikalarına ve Türk mevzuatına uyarak sponsorlu Google Ads kampanyası yürütebilir.",
    "sections": [
      {
        "heading": "Türkiye'deki temel kural ve Google onayı ayrımı",
        "subheading": "Teknik reklam onayı ile yasal mevzuat uygunluğu aynı şey değildir",
        "paragraphs": [
          "“Google Ads hesabı açabiliyorum; o halde doktor olarak reklam verebilir miyim?” sorusunda iki farklı onay birbirine karışıyor. <strong>Google'ın bir reklamı teknik olarak kabul etmesi, o reklamın Türkiye'deki sağlık tanıtım kurallarına uygun olduğunu kanıtlamaz.</strong> Tersi de geçerlidir: Yerel çerçevede planlanan bir kampanya, Google'ın sağlık politikalarından ayrıca geçmek zorundadır.",
          "Sağlık hizmeti için örtülü veya açık reklam yasaktır; belirli koşullarda bilgilendirme yapılabilir. Yönetmelik, hekimlerin arama motorlarında ücretsiz ve öne çıkarma amacı taşımayan kayıt oluşturmasına imkân tanırken, kayıtta görünen bilgilerin de tanıtım ilkelerine uygun olmasını ister. Bu hükmü “doktor Google Ads açabilir” biçiminde okumamak gerekir.",
          "Bir hekimin adının, gerçek uzmanlığının, çalışma yerinin ve kabul saatlerinin organik aramada bulunması ayrı bir konudur. Sponsorlu arama sonucunda “Şehrin en iyi cerrahı”, “garantili sonuç” veya “bu hafta indirim” gibi ifadelerle hasta çekmeye çalışmak ayrı bir konudur. Başlık, reklam metni ve tıklama sonrası sayfa birlikte incelenir."
        ]
      },
      {
        "heading": "Google'ın politikası neye bakar?",
        "subheading": "Google Healthcare and Medicines kısıtlamaları ve doğrulama süreçleri",
        "paragraphs": [
          "Google Ads'in sağlık ve ilaç politikası, reklamın ve açılış sayfasının ilgili yasa ve sektör standartlarına uymasını bekler. Bazı sağlık kategorileri yasaktır; bazıları yalnız belirli ülkelerde ve uygun onaylarla sunulabilir. Bu yüzden “Google sağlık reklamlarına genel izin veriyor” veya “Google bütün doktor reklamlarını yasaklıyor” cümlelerinin ikisi de eksiktir. Ürün, hizmet, reklamveren ve hedef ülke ayrı değerlendirilmelidir."
        ]
      },
      {
        "heading": "Sağlık turizmi için bir istisna var mı?",
        "subheading": "Yetkili sağlık tesisi ve aracı kuruluşların yurt dışı Google Ads hakları",
        "paragraphs": [
          "2025 yönetmeliğinin uluslararası sağlık turizmi maddesi, Bakanlıkça yetkilendirilmiş <strong>sağlık tesisi ve aracı kuruluşlara</strong> yurt dışına yönelik ayrı yabancı dilde site veya sosyal medya hesabı üzerinden belirli şartlarla sponsorlu tanıtım olanağı tanır. Yetki belgesi, hedef ülke, Türkçe dışındaki dil, Türkiye'de yaşayanlara talep oluşturmama ve diğer yükümlülükler kontrol edilmelidir. Bu statü, hekimin şahsi Google Ads hesabına otomatik olarak taşınmaz. Ayrıca Google'ın hedef ülkedeki politika onayı gerekir."
        ]
      },
      {
        "heading": "Reklam vermeden Google'da ne yapılabilir?",
        "subheading": "Organik SEO, doğru profil optimizasyonu ve bilgilendirici içerik",
        "paragraphs": [
          "Hekim ve çalışma yeri bilgilerini doğru ve tutarlı tutun. Yetki ve unvanı belgelenen bir profil oluşturun. Web sitesinde “tedavi garantisi” yerine işlemin kapsamı, olası riskleri ve hekime sorulacak sorular hakkında kaynaklı içerik yayımlayın. Arama sonuçlarındaki başlık ve açıklamaların da metnin içeriğiyle tutarlı olmasına dikkat edin. Organik SEO'nun sonuç sırası garantisi yoktur; fakat ücretli reklamdan farklı bir çalışma alanıdır.",
          "<strong>Pratik karar:</strong> Her kampanya için “reklamveren kim, yetkisi ne, hedef ülke hangisi, hangi hizmet tanıtılıyor, açılış sayfası kime ait?” sorularını yazılı yanıtlayın. Cevaplar netleşmeden bütçe ve anahtar kelime listesine geçmeyin."
        ],
        "bulletPoints": [
          "Reklamveren yetki belgesini doğrulayın.",
          "Arama ağı reklam metinlerinde 'en iyi', 'indirim', 'garanti' ifadelerini tamamen kaldırın.",
          "Açılış sayfasının hekime/tesise ait yasal künyeyi içerdiğini teyit edin.",
          "Yurt dışı kampanyalarında Türkiye IP'lerini coğrafi olarak hariç tutun."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Doktor Türkiye'de Google Ads reklamı verebilir mi?",
        "a": "Türkiye'de sağlık hizmetlerinde açık ve örtülü reklam yasaktır. Yönetmelik yalnızca arama motorlarında ücretli öne çıkarma amacı taşımayan ücretsiz kurumsal kayıtlara izin vermektedir."
      },
      {
        "q": "Google Ads hesabı onaylanırsa ceza alma riski biter mi?",
        "a": "Hayır. Google platformunun teknik onayı Türkiye Cumhuriyeti mevzuatına ve Sağlık Bakanlığı denetimlerine karşı koruma sağlamaz; yerel hukuk kuralları bağlayıcıdır."
      },
      {
        "q": "Yurt dışına Google Ads reklamını kimler verebilir?",
        "a": "Yalnızca Sağlık Bakanlığı'ndan Uluslararası Sağlık Turizmi Yetki Belgesi almış sağlık tesisleri ve aracı kuruluşlar, hedef ülkenin dilinde ve Türkiye dışlanarak Google Ads verebilir."
      }
    ],
    "officialSources": [
      {
        "title": "Sağlık Bakanlığı — 2025 Yönetmeliği, md. 5 ve 8",
        "url": "https://antalyaism.saglik.gov.tr/TR-366500/saglik-hizmetlerinde-tanitim-ve-bilgilendirme--faaliyetleri-hakkinda-yonetmelik.html"
      },
      {
        "title": "Google Ads Sağlık ve İlaç Politikası",
        "url": "https://support.google.com/adspolicy/answer/176031?hl=tr"
      }
    ],
    "internalLinks": [
      {
        "title": "Doktor Reklam Yasağı 2026",
        "url": "/blog/doktor-reklam-yasagi-2026"
      },
      {
        "title": "Doktorlar Yurt Dışına Reklam Verebilir mi?",
        "url": "/blog/doktor-yurt-disina-reklam-verebilir-mi"
      },
      {
        "title": "Sağlık Turizmi Performans Pazarlama",
        "url": "/hizmetler/performans-pazarlama"
      },
      {
        "title": "Reklam Vermeden Doktor Google'da Nasıl Görünür?",
        "url": "/blog/reklam-vermeden-doktor-googleda-nasil-gorunur"
      }
    ]
  },
  {
    "id": "DOC26-03",
    "slug": "doktor-instagram-reklami-verebilir-mi",
    "url": "/blog/doktor-instagram-reklami-verebilir-mi",
    "category": "Sosyal Medya & Meta Reklamları",
    "title": "Doktorlar Instagram'da Reklam Verebilir mi?",
    "h1": "Doktorlar Instagram'da Reklam Verebilir mi? 2026 Kuralları",
    "seoTitle": "Doktorlar Instagram'da Reklam Verebilir mi? 2026 Kuralları | Overseas Marketing",
    "metaDesc": "Doktor Instagram hesabı, gönderi paylaşımı, sponsorlu içerik ve yurt dışı sağlık turizmi tanıtımı arasındaki farkları inceleyin.",
    "primaryKeyword": "doktor Instagram reklamı",
    "secondaryKeywords": [
      "hekim Instagram reklam yasağı",
      "doktor sponsorlu gönderi",
      "doktor Meta reklamı",
      "doktor Instagram reels kuralları"
    ],
    "searchIntent": "Platform sorusu",
    "funnel": "MOFU",
    "readTime": "7 dk okuma",
    "publishedDate": "29 Eylül 2026",
    "author": "Overseas Sosyal Medya & Hukuk Masası",
    "reviewer": "Sağlık Mevzuatı Danışma Masası",
    "quickAnswer": "Doktorlar Instagram hesabı açabilir ve bilimsel sınırlar içinde koruyucu sağlık bilgilendirmesi yapabilir; ancak Türkiye'de yurt içi kitleye yönelik gönderi öne çıkarma veya sponsorlu reklam verilmesi yasaktır. Ayrıca Meta'nın sağlık politikaları kişisel sağlık durumunu ima eden reklamları engeller. Yurt dışı sağlık turizmi için ise yalnızca yetki belgeli sağlık tesisleri ve aracı kuruluşlar, yabancı dilde ve Türkiye dışı hedeflemeyle şartlı tanıtım yapabilir.",
    "sections": [
      {
        "heading": "Organik paylaşım hangi sınırlar içinde değerlendirilir?",
        "subheading": "Hesap açmak, içerik üretmek ve bilgilendirme ilkeleri",
        "paragraphs": [
          "Instagram'da bir doktor hesabı açmak, bir gönderi yayımlamak ve o gönderiyi ücret ödeyerek öne çıkarmak aynı işlem değildir. Hekimlerin en sık yaşadığı karışıklık burada başlıyor: “Bu yazı tıbben doğru, o zaman reklamını da verebilirim.” İçeriğin bilimsel doğruluğu önemli olsa da sponsorlu dağıtım için tek ölçüt değildir.",
          "Hekim kimliği, tescilli uzmanlık, çalışma yeri ve saatleri gibi doğrulanabilir bilgiler; ayrıca yetkili sağlık meslek mensubunca hazırlanan koruyucu ve geliştirici sağlık bilgileri yönetmelikte tanımlanan bilgilendirme çerçevesine girer. Buna karşılık sonuç garantisi, başka hekimlerle üstünlük karşılaştırması, hastayı belirli hekime yönlendiren bir çağrı, yanıltıcı teknoloji iddiası ve genel kapsamda fiyat/indirim/kampanya anlatımı risk oluşturur.",
          "“Organik” sözcüğünü serbest alan olarak görmeyin. Gönderinin metni, görseli, yorum ve beğeni ayarları, hastanın görüntüsü ve içerikteki bağlantılar birlikte ele alınmalıdır. Görsel içeriğe ilişkin yönetmelik, hasta rızası, gerçek görüntü kullanımı, bazı görsellerde uyarı metni ve etkileşime kapatma gibi ayrıntılı yükümlülükler düzenler."
        ]
      },
      {
        "heading": "Gönderiyi öne çıkarmak neden farklı?",
        "subheading": "Sponsorlu dağıtım kısıtı ve Meta reklam standartları",
        "paragraphs": [
          "Ücretli dağıtım, içeriğin sponsorlu biçimde hedef kitleye gösterilmesidir. Yönetmeliğin genel kuralında hekim ve sağlık tesislerinin ücretli öne çıkarma konusunda sınırları vardır; görsel içeriklerin sponsorlu yayımlanmasına dair ayrıca hüküm bulunur. Meta'nın kendi reklam standartları da devreye girer: reklam, kişinin sağlık durumu gibi kişisel bir özelliğini bildiğini ima edemez. “Saç dökülmen yüzünden utanıyor musun?” gibi bir kurgu, bu nedenle platform açısından da sorunludur."
        ],
        "callout": {
          "title": "Meta Reklam İlkesi Uyarısı",
          "text": "Meta, kullanıcının fiziksel veya zihinsel sağlık durumuna atıfta bulunarak utanç, kaygı veya yetersizlik hissi yaratan kreatifleri otomatik olarak reddeder.",
          "type": "warning"
        }
      },
      {
        "heading": "Yurt dışındaki hastalara yönelik sayfa açılabilir mi?",
        "subheading": "Uluslararası sağlık turizmi için ayrı yabancı dilde hesap şartı",
        "paragraphs": [
          "Uluslararası sağlık turizmi için özel düzenleme, Bakanlık yetki belgesine sahip sağlık tesisi veya aracı kuruluşun <strong>yurt dışına yönelik ayrı hesap veya site</strong> kullanması, sağlık turizmi hizmetini açıkça belirtmesi, yetki belgesini yayımlaması, Türkçe dışındaki resmî diller ve yurt dışı hedefleme gibi şartlar koyar. Sosyal mecrada yurt içi hedefleme seçilemez; otomatik hedef kitle tanımlamalarına ilişkin koşullar da uygulanır. Kişisel hekim hesabı ile yetkili kuruluş hesabını birbirine karıştırmamak gerekir."
        ]
      },
      {
        "heading": "İçerik ekibi nasıl çalışmalı?",
        "subheading": "Yayımdan önce 5 soruluk editoryal denetim",
        "paragraphs": [
          "Her gönderiyi yayımlamadan önce beş soru sorun: Bilgiyi hangi yetkili meslek mensubu kontrol etti? Hangi iddia hangi kaynakla doğrulandı? Hasta görseli veya yorumu var mı? Bu içerik hangi hesaptan ve hangi ülkeye gösterilecek? Ücretli gösterim planlanıyor mu? Böylece sadece “güzel kreatif” değil, yayımlanabilir içerik hazırlanır."
        ],
        "bulletPoints": [
          "Bilgiyi yetkili hekim kontrol etti mi?",
          "İddia bilimsel kaynakla destekleniyor mu?",
          "Hasta görseli varsa yazılı açık rıza ve etkileşim ayarı yapıldı mı?",
          "Yurt içi kitleye sponsorlu reklam çıkılmadığından emin olundu mu?",
          "Kuruluş ve hesap tipi mevzuata uygun mu?"
        ]
      }
    ],
    "faqs": [
      {
        "q": "Doktor Instagram Reels videolarını öne çıkarabilir mi?",
        "a": "Türkiye'deki kitleye yönelik sağlık hizmeti içeriklerinin sponsorlu olarak öne çıkarılması yönetmelik uyarınca yasaktır. Paylaşımlar organik bilgilendirme niteliğinde kalmalıdır."
      },
      {
        "q": "Instagram'da hekim hesabında hasta fotoğrafı paylaşılabilir mi?",
        "a": "Yurt içinde cerrahi ve girişimsel fotoğraflar için açık rıza, filtre yasağı, standart çekim koşulu, uyarı metni ve yorum/beğeni etkileşimlerinin kapatılması zorunludur."
      },
      {
        "q": "Kişisel hekim hesabı yurt dışına Instagram reklamı açabilir mi?",
        "a": "Yurt dışı tanıtım hakkı şahsi hekim hesaplarına değil, Bakanlıkça yetkilendirilmiş sağlık tesisi ve aracı kuruluşlara ayrı yabancı dilde hesap üzerinden tanınmıştır."
      }
    ],
    "officialSources": [
      {
        "title": "Sağlık Bakanlığı — 2025 Yönetmeliği, md. 5, 7, 8",
        "url": "https://antalyaism.saglik.gov.tr/TR-366500/saglik-hizmetlerinde-tanitim-ve-bilgilendirme--faaliyetleri-hakkinda-yonetmelik.html"
      },
      {
        "title": "Meta Reklam Standartları",
        "url": "https://transparency.meta.com/policies/ad-standards/"
      },
      {
        "title": "Meta Kişisel Özellikler Politikası",
        "url": "https://transparency.meta.com/policies/ad-standards/objectionable-content/privacy-violations-personal-attributes/"
      }
    ],
    "internalLinks": [
      {
        "title": "Doktorların Sosyal Medya Kuralları",
        "url": "/blog/doktor-sosyal-medya-kurallari"
      },
      {
        "title": "Öncesi–Sonrası Fotoğraf Kuralları",
        "url": "/blog/doktor-oncesi-sonrasi-fotograf"
      },
      {
        "title": "Doktorlar Yurt Dışına Reklam Verebilir mi?",
        "url": "/blog/doktor-yurt-disina-reklam-verebilir-mi"
      },
      {
        "title": "Doktor Reklam Yasağı 2026",
        "url": "/blog/doktor-reklam-yasagi-2026"
      }
    ]
  },
  {
    "id": "DOC26-04",
    "slug": "reklam-vermeden-doktor-googleda-nasil-gorunur",
    "url": "/blog/reklam-vermeden-doktor-googleda-nasil-gorunur",
    "category": "Medikal SEO & Organik Görünürlük",
    "title": "Reklam Vermeden Doktor Google'da Nasıl Görünür?",
    "h1": "Reklam Vermeden Doktor Google'da Nasıl Görünür? 2026 Rehberi",
    "seoTitle": "Reklam Vermeden Doktor Google'da Nasıl Görünür? | Overseas Marketing",
    "metaDesc": "Hekimler için organik arama, doğru mesleki bilgiler, web sitesi ve bilgilendirici içerik üzerinden sürdürülebilir görünürlük planı.",
    "primaryKeyword": "reklam vermeden doktor tanıtımı",
    "secondaryKeywords": [
      "doktor Google'da nasıl görünür",
      "doktor SEO",
      "hekim web sitesi SEO",
      "doktor organik arama"
    ],
    "searchIntent": "Organik görünürlük",
    "funnel": "MOFU",
    "readTime": "8 dk okuma",
    "publishedDate": "29 Eylül 2026",
    "author": "Overseas Medikal SEO Ekibi",
    "reviewer": "Sağlık Mevzuatı Danışma Masası",
    "quickAnswer": "Doktorlar reklam bütçesi harcamadan; tescilli uzmanlık ve akademik unvanlarını doğru göstererek, kullanıcıların tedavi ve semptom sorularına kanıta dayalı bilgilendirici makalelerle yanıt vererek, Google profil kayıtlarını güncel tutarak ve teknik SEO altyapısını güçlendirerek Google arama sonuçlarında organik olarak üst sıralarda yer alabilir.",
    "sections": [
      {
        "heading": "İlk adım: Hekim kimliğini ve mesleki profili netleştirin",
        "subheading": "Farklı mecralarda tutarlı unvan, adres ve kabul bilgileri",
        "paragraphs": [
          "Doktor reklam yasağı nedeniyle Google görünürlüğü yalnız ücretli reklamlardan ibaretmiş gibi düşünülmemeli. Bir hekimin adının arama motorunda bulunması, mesleki bilgilerinin doğru gösterilmesi ve sağlık sorularına nitelikli içeriklerle yanıt vermesi ayrı bir organik çalışmadır. Buradaki amaç arama sonucunu “satın almak” değil, doğrulanabilir bilgiyi erişilebilir kılmaktır.",
          "Ad ve soyadı, tescilli uzmanlık alanı, akademik unvan, hasta kabul yeri, çalışma günleri ve kuruma bağlılık farklı sayfalarda birbiriyle çelişmemeli. Doktorun kendi sitesi, çalıştığı kurumun hekim profili ve ücretsiz platform kayıtları tutarlı olmalıdır. Hekimin sahip olmadığı bir uzmanlığı ima etmek veya bir sertifikayı tescilli uzmanlık gibi göstermek görünürlük hedefiyle savunulamaz.",
          "Bu aşamada “her yere kayıt açalım” yaklaşımı yerine, gerçekten yönetilebilen hesapları seçin. Yönetmelik, arama motoru ve sosyal medya kaydının ücretli ve öne çıkmaya yönelik olmadan yapılabileceğini, arama sonuçlarında kullanılan bilgilerin de tanıtım ilkelerine uygun olmasını düzenler."
        ]
      },
      {
        "heading": "Web sitesindeki sayfalar neyi anlatmalı?",
        "subheading": "Hizmet değil, hastalık ve süreç bilgilendirmesi mimarisi",
        "paragraphs": [
          "Hekim profili; gerçek mesleki geçmişi, unvanı, yayınları ve hasta kabul bilgilerini açıklayabilir. Hizmet alanındaki bilgilendirme sayfaları ise “kimler için değerlendirilir, olası yararlar ve riskler nedir, hangi sorular sorulmalı?” gibi dengeli sorulara yanıt vermelidir. İçerik, hastaya kişisel tanı koymamalı veya sonucu garanti etmemelidir.",
          "Her yazıda yazar/mesleki inceleyen, tarih, kaynak ve ilgili kurum bilgisi görünür olmalı. Eski bilgiyi yeni tarih atarak taze göstermeyin; gerçekten güncellendiğinde neyin değiştiğini not edin. Birinci el klinik bilgi kullanılıyorsa hasta mahremiyetini koruyun."
        ]
      },
      {
        "heading": "Teknik SEO burada nasıl yardımcı olur?",
        "subheading": "Hız, mobil uyumluluk, iç bağlantı kurgusu ve indeksleme",
        "paragraphs": [
          "Hızlı ve mobil uyumlu sayfa, mantıklı başlık yapısı, indekslenebilir URL, düzgün iç bağlantılar ve aynı içeriğin birden fazla adreste tekrar etmemesi temel altyapıdır. Her uzmanlık başlığı için yüzlerce birbirinin aynı şehir sayfası üretmek yerine, hekimin gerçekten yetkili olduğu alanlarda kapsamlı ve anlaşılır sayfalar hazırlayın. Google'da kaçıncı sıraya çıkılacağı garanti edilemez; ölçülmesi gereken şey ilgili aramalarda gösterim, tıklama ve doğru sayfanın bulunmasıdır."
        ]
      },
      {
        "heading": "ChatGPT ve diğer yapay zekâ aramaları için katkısı",
        "subheading": "Generative Engine Optimization (GEO) ve güvenilir kaynak referansı",
        "paragraphs": [
          "Tutarlı hekim kimliği, erişilebilir kaynaklar ve iyi açıklanmış kurum ilişkisi, yapay zekâ destekli aramalarda bilgilerin anlaşılmasına da yardımcı olabilir. Bunun belirli bir modelin hekimi önereceği anlamına geldiği söylenemez. Ayrı bir GEO değerlendirmesinde İngilizce ve Almanca gibi hedef dillerde örnek sorgularla kaynak gösterimi ölçülebilir."
        ],
        "bulletPoints": [
          "Tescilli uzmanlık ve akademik unvanları tüm dizinlerde eşitleyin.",
          "Tedavi süreçlerini, riskleri ve hazırlık aşamalarını tarafsız dille anlatın.",
          "Sayfalarda yayın tarihi, editör ve bilimsel kaynak referanslarını açık tutun.",
          "Yapılandırılmış veri (Schema.org Physician/MedicalWebPage) işaretlemelerini kurun."
        ]
      }
    ],
    "faqs": [
      {
        "q": "SEO çalışmaları doktor reklam yasağına girer mi?",
        "a": "Hayır. Doğrulanabilir mesleki bilgilerin, koruyucu sağlık rehberlerinin ve hekim künyesinin arama motorlarında indekslenmesi tanıtım ve bilgilendirme kapsamındadır; ticari reklam niteliği taşımaz."
      },
      {
        "q": "Bir doktor web sitesinde nelere yer veremez?",
        "a": "Fiyat, indirim, promosyon, 'en iyi cerrah' gibi üstünlük iddiaları, kesin tedavi garantisi ve izinsiz hasta verilerine web sitesinde yer verilemez."
      },
      {
        "q": "Organik SEO ile Google'da ilk sıraya çıkmak garanti midir?",
        "a": "Hiçbir profesyonel ajans arama motorlarında kesin sıra garantisi veremez. Başarı; kullanıcı sorgularına verilen doğru ve kaynaklı yanıtların niteliği ve teknik uyum ile ölçülür."
      }
    ],
    "officialSources": [
      {
        "title": "Sağlık Bakanlığı — 2025 Yönetmeliği, md. 5",
        "url": "https://antalyaism.saglik.gov.tr/TR-366500/saglik-hizmetlerinde-tanitim-ve-bilgilendirme--faaliyetleri-hakkinda-yonetmelik.html"
      },
      {
        "title": "Google Arama Kalite İlkeleri (E-E-A-T)",
        "url": "https://developers.google.com/search/docs/fundamentals/creating-helpful-content"
      }
    ],
    "internalLinks": [
      {
        "title": "Doktor Reklam Yasağı 2026",
        "url": "/blog/doktor-reklam-yasagi-2026"
      },
      {
        "title": "Doktor Marka Yönetimi",
        "url": "/doktor-marka-yonetimi"
      },
      {
        "title": "GEO Hizmeti",
        "url": "/hizmetler/geo-generative-engine-optimization"
      },
      {
        "title": "Doktor ChatGPT'de Nasıl Görünür?",
        "url": "/blog/doktor-chatgptde-nasil-gorunur"
      }
    ]
  },
  {
    "id": "DOC26-05",
    "slug": "doktor-sosyal-medya-kurallari",
    "url": "/blog/doktor-sosyal-medya-kurallari",
    "category": "Sosyal Medya Yönetimi",
    "title": "Doktorların Sosyal Medyada Paylaşabileceği ve Paylaşamayacağı İçerikler",
    "h1": "Doktorların Sosyal Medya Kuralları: Ne Paylaşılabilir?",
    "seoTitle": "Doktorların Sosyal Medya Kuralları: Ne Paylaşılabilir? | Overseas Marketing",
    "metaDesc": "Hekim sosyal medya hesabında mesleki bilgi, hasta görseli, yorum, tedavi anlatımı ve sponsorlu içerik için temel sınırları öğrenin.",
    "primaryKeyword": "doktor sosyal medya kuralları",
    "secondaryKeywords": [
      "hekim Instagram paylaşımı",
      "doktor tanıtım bilgilendirme",
      "doktor içerik örnekleri",
      "doktor sosyal medya yasağı"
    ],
    "searchIntent": "İçerik planlama",
    "funnel": "MOFU",
    "readTime": "8 dk okuma",
    "publishedDate": "29 Eylül 2026",
    "author": "Overseas İçerik ve Mevzuat Masası",
    "reviewer": "Sağlık Mevzuatı Danışma Masası",
    "quickAnswer": "Doktorlar sosyal medyada; tescilli uzmanlıklarını, akademik yayınlarını, çalışma yerini ve genel koruyucu sağlık önerilerini paylaşabilir. Ancak kesin tedavi garantisi, başka hekimlerle üstünlük karşılaştırması, yönlendirici çağrılar, fiyat/indirim duyuruları ve izinsiz hasta hikâyeleri paylaşamazlar.",
    "sections": [
      {
        "heading": "Mesleki kimlik ve uzmanlık nasıl anlatılır?",
        "subheading": "Tescilli unvanlar, çalışma yerleri ve abartısız iletişim",
        "paragraphs": [
          "Bir doktorun sosyal medya hesabında sık sık paylaşım yapması tek başına sorun değildir; içeriğin amacı ve sunuluşu önemlidir. 2025 yönetmeliği hekimin tanıtım ve bilgilendirme yapabileceği alanları tanımlar, sağlık hizmeti reklamına sınır koyar ve görseller için ayrıca ayrıntılı kurallar getirir. Bu nedenle içerik takvimi, önce “haftada kaç gönderi?” sorusuyla değil, “hangi bilgi hangi koşulla paylaşılabilir?” sorusuyla kurulmalı.",
          "Gerçek uzmanlık alanı, akademik unvan, hasta kabul yeri ve zamanı, doğrulanabilir eğitim ve bilimsel yayın bilgileri sade biçimde açıklanabilir. Bir cihazı veya sertifikayı hekimden üstün sonuç garantisi çıkaracak biçimde sunmayın. “Türkiye'nin bir numarası”, “tek seansta kesin çözüm” gibi üstünlük ve sonuç iddiaları yerine hangi alanlarda çalışıldığını açıklayın."
        ]
      },
      {
        "heading": "Sağlık bilgisini kim hazırlamalı?",
        "subheading": "Tıbbi yorum yetkisi ve ajans-hekim iş birliği",
        "paragraphs": [
          "Bir hastalığın belirtileri, bir işlemin olası riskleri veya korunma yolları hakkında içerik hazırlanabilir. Ancak sağlık hizmetiyle ilgili bilgilendirme yetkili sağlık meslek mensubunca yapılmalı; ajansın editörü tıbbi yorumu hekimin yerine üretmemelidir. Kısa video formatı da bu sorumluluğu değiştirmez. Bir dakikalık açıklamada önemli riskleri çıkarıp yalnız cazip sonucu bırakmak, metin teknik olarak doğru olsa bile yanıltıcı izlenim yaratabilir."
        ]
      },
      {
        "heading": "Hasta hikâyesi ve teşekkür paylaşımı serbest mi?",
        "subheading": "Memnuniyet ifadeleri ve hasta mahremiyeti sınırları",
        "paragraphs": [
          "Genel tanıtım çerçevesinde hasta veya yakınının teşekkür ve memnuniyet ifadesini reklam mahiyetinde kullanmak uygun değildir. Hastanın görüntüsünün kullanılması ise ayrıca açık rıza ve görsel kurallarına bağlıdır; rıza belgesi bütün reklam sorunlarını otomatik çözmez. Yurt dışı sağlık turizmine ilişkin özel hüküm, <strong>yetkili sağlık tesisinin ayrı yabancı dildeki hesabı</strong> için şartlı bir düzenleme içerir. Hekimin kişisel hesabı ile tesis hesabının ayrımı korunmalıdır."
        ]
      },
      {
        "heading": "Örnek içerik takvimi ve yayımdan önce kısa kontrol",
        "subheading": "Aylık 4 temel içerik sütunu ve editoryal denetim",
        "paragraphs": [
          "Bir ayda dört tür içerik dengelenebilir: doğrulanmış hekim/çalışma bilgisi güncellemesi; yaygın hasta sorusunun kaynaklı yanıtı; işlem öncesi hekime sorulabilecek sorular; ilgili alandaki bilimsel gelişmenin sınırlarıyla açıklanması. Bunlar birer içerik fikridir, otomatik yayımlanabilir şablon değildir. Her gönderi için metin, görsel, yorum ayarı, bağlantı ve olası sponsorlu kullanım ayrı kontrolden geçmelidir.",
          "<strong>Yayımdan önce kısa kontrol:</strong> Uzmanlık doğru mu? Sonuç iddiası var mı? Hasta verisi var mı? Görselin rızası ve gerekli bilgileri mevcut mu? Gönderi belirli hekime yönlendirme amacı taşıyor mu? Hedef ülke ve hesap tipi doğru mu?"
        ],
        "table": {
          "headers": [
            "İçerik Türü",
            "Paylaşılabilir Durum",
            "Yasak Olan Kurgu"
          ],
          "rows": [
            [
              "Hastalık & Belirti",
              "Semptomların bilimsel açıklaması ve risk faktörleri",
              "'Bu belirti varsa hemen bana gelin' çağrısı"
            ],
            [
              "Cerrahi / İşlem",
              "Operasyonun aşamaları, olası riskler, iyileşme süreci",
              "'Ağrısız, sıfır riskli, 1 günde ayağa kaldıran ameliyat'"
            ],
            [
              "Teknoloji / Cihaz",
              "Kullanılan cihazın teknik özellikleri ve tıp literatürü",
              "'Şehrin tek mucize cihazı ile gençleşin'"
            ],
            [
              "Hasta İletişimi",
              "Randevu kanalları ve hasta kabul saatleri",
              "İndirimli ilk seans, çekiliş, bedava muayene duyurusu"
            ]
          ]
        }
      }
    ],
    "faqs": [
      {
        "q": "Doktor sosyal medyada ameliyathaneden canlı yayın yapabilir mi?",
        "a": "Hayır. Yönetmelik, ameliyat veya tıbbi girişim sırasında hastanın görüntüsünün genel ahlaka ve hasta haklarına aykırı biçimde yayımlanmasını ve gösteri haline getirilmesini kesinlikle yasaklar."
      },
      {
        "q": "Hasta doktoruna yazdığı teşekkür mesajını paylaşabilir mi?",
        "a": "Hastanın kendi profilinde paylaşması kişisel hakkıdır; ancak hekimin bu teşekkür mesajını alıp kendi profilinde reklam ve yönlendirme amacıyla yayımlaması tanıtım kurallarına aykırıdır."
      },
      {
        "q": "Sosyal medyada hekim unvanları nasıl kullanılmalıdır?",
        "a": "Yalnızca Sağlık Bakanlığı ve YÖK tarafından tescil edilmiş resmi uzmanlık ve akademik unvanlar kullanılabilir; kurs veya sertifikalardan türetilmiş unvanlar kullanılamaz."
      }
    ],
    "officialSources": [
      {
        "title": "Sağlık Bakanlığı — 2025 Yönetmeliği, md. 5, 7 ve 8",
        "url": "https://antalyaism.saglik.gov.tr/TR-366500/saglik-hizmetlerinde-tanitim-ve-bilgilendirme--faaliyetleri-hakkinda-yonetmelik.html"
      }
    ],
    "internalLinks": [
      {
        "title": "Doktorlar Instagram'da Reklam Verebilir mi?",
        "url": "/blog/doktor-instagram-reklami-verebilir-mi"
      },
      {
        "title": "Doktor Hasta Yorumlarını Paylaşabilir mi?",
        "url": "/blog/doktor-hasta-yorumu-paylasabilir-mi"
      },
      {
        "title": "Öncesi–Sonrası Fotoğraf Kuralları",
        "url": "/blog/doktor-oncesi-sonrasi-fotograf"
      },
      {
        "title": "Doktor Reklam Yasağı 2026",
        "url": "/blog/doktor-reklam-yasagi-2026"
      }
    ]
  },
  {
    "id": "DOC26-06",
    "slug": "doktor-oncesi-sonrasi-fotograf",
    "url": "/blog/doktor-oncesi-sonrasi-fotograf",
    "category": "Görsel Mevzuatı & KVKK",
    "title": "Doktor Öncesi–Sonrası Fotoğraf Paylaşabilir mi?",
    "h1": "Doktor Öncesi–Sonrası Fotoğraf Paylaşabilir mi? 2026 Görsel Kuralları",
    "seoTitle": "Doktor Öncesi–Sonrası Fotoğraf Paylaşabilir mi? 2026 | Overseas Marketing",
    "metaDesc": "Doktorların işlem öncesi ve sonrası hasta görsellerinde rıza, çekim koşulları, tarihler, etkileşim ve sponsorlu kullanım kurallarını öğrenin.",
    "primaryKeyword": "doktor önce sonra fotoğrafı",
    "secondaryKeywords": [
      "doktor önce sonra fotoğrafı yasak mı",
      "hekim öncesi sonrası paylaşımı",
      "estetik doktoru görsel kuralları",
      "before after hasta rızası"
    ],
    "searchIntent": "Görsel politika sorusu",
    "funnel": "MOFU",
    "readTime": "8 dk okuma",
    "publishedDate": "29 Eylül 2026",
    "author": "Overseas KVKK & Medikal Görsel Masası",
    "reviewer": "Sağlık Mevzuatı Danışma Masası",
    "quickAnswer": "Öncesi–sonrası fotoğraflarının paylaşımı katı kurallara tabidir. Hastadan özel yazılı açık rıza alınmalı, fotoğraflar aynı ortam/açı/ışıkta çekilmeli, filtre veya dijital rötuş kullanılmamalı, işlem ve çekim tarihleri belirtilmeli, yorum ve beğeni etkileşimleri kapatılmalı ve sponsorlu olarak yayınlanmamalıdır. Uluslararası sağlık turizminde ise yetkili sağlık tesisleri yabancı dildeki hesaplarında rızalı görselleri belirli şartlarla sunabilir.",
    "sections": [
      {
        "heading": "Hastanın rızası neyi kapsamalı?",
        "subheading": "Görsel içerik onam formu, haklar ve rızayı geri çekme",
        "paragraphs": [
          "Öncesi–sonrası fotoğrafları, estetik cerrahi, dermatoloji, diş hekimliği ve saç ekimi alanlarında çok aranıyor. Fakat hasta görüntüsünü paylaşma izni ile o görüntüyü dilediğiniz biçimde kullanma hakkı aynı şey değildir. 2025 yönetmeliği görsel içerikte açık rızadan çekim koşullarına, tarihlerden etkileşim ayarlarına kadar ayrı şartlar getirir. Üstelik genel tanıtım kuralları ile uluslararası sağlık turizmine yönelik özel hükümler birlikte değerlendirilmelidir.",
          "Hastaya ait görsel için hastanın; küçük veya kısıtlıysa ilgili veli ya da vasinin açık rızası gerekir. Yönetmelik bu rızanın kaydedilmesi için görsel içerik onam formunu düzenler. Hasta, paylaşılacak görseli önceden görebilmeli ve paylaşım iznini geri çekebilmelidir. İzin vermeyen hastanın tedavisi veya ücretlendirmesi bundan etkilenemez; izin karşılığında ödeme, indirim veya hediye de verilemez.",
          "Bu kurallar, görsel arşivini yalnız “çekim izni alındı” dosyası olarak tutmanın neden yetersiz olduğunu gösterir. Hangi görselin, hangi mecrada, hangi amaçla, hangi tarihte paylaşılabileceği takip edilmelidir. Hasta iznini geri çektiğinde içeriğin yayımlandığı yerler bulunup işlem yapılabilmelidir."
        ]
      },
      {
        "heading": "Fotoğraflar nasıl hazırlanmalı?",
        "subheading": "Standart çekim koşulu, manipülasyon yasağı ve etkileşime kapatma",
        "paragraphs": [
          "Yönetmelik, görüntünün yanıltıcı biçimde düzenlenmemesini ve öncesi–sonrası görsellerinin aynı ortam ve teknik koşullarda çekilmesini ister. İşlemin ve görüntü çekiminin tarihleri belirtilmelidir. Makyaj, ışık, açı veya dijital düzeltme ile gerçekte olmayan bir fark yaratmak hem hastayı yanıltır hem de karşılaştırmayı anlamsızlaştırır. Fotoğraftaki kişinin gerçek hasta olup olmadığı ve görselin kaynağı açıklanmalıdır.",
          "Ameliyat veya tıbbi girişim sırasında hastanın görüntüsünün paylaşılması, mahrem bölgenin genel ahlaka aykırı biçimde sunulması ve işlemle ilgisiz görüntülerin eklenmesi konusunda da açık sınırlar vardır. Görsel gönderilerde yorum, beğeni ve yeniden paylaşım ayarlarına ilişkin hüküm dikkate alınmalıdır. Yurt içi cerrahi veya girişimsel görselinde yönetmelikte öngörülen sonuç değişkenliği uyarısı da ayrıca değerlendirilir."
        ],
        "callout": {
          "title": "Zorunlu Uyarı Metni",
          "text": "Cerrahi veya girişimsel görsellerde 'Tedavi sonuçları kişiden kişiye değişkenlik gösterebilir' uyarısının açıkça yer alması ve gönderinin yoruma kapatılması mevzuat gereğidir.",
          "type": "info"
        }
      },
      {
        "heading": "Rıza varsa gönderiyi sponsorlu yapabilir miyiz?",
        "subheading": "Sponsorlu yayım yasağı ve sağlık turizmi istisnasının sınırları",
        "paragraphs": [
          "Rıza, sponsorlu yayıma otomatik izin değildir. Yönetmeliğin genel görsel hükmü sponsorlu veya ücretli yayına sınır koyar. Uluslararası sağlık turizmine ilişkin ayrı düzenleme ise yetki belgeli <strong>sağlık tesislerinin</strong> yurt dışına yönelik ayrı site veya sosyal medya hesaplarında, hedefleme ve diğer koşulları karşılayarak görsel sponsorlu tanıtımına dair özel hükümler içerir. Kampanya kimin hesabından açılacak, tesise ait yetki belgesi ve hastanın rızası nasıl belgelenecek, hedef ülkenin platform kuralları ne diye tek tek bakılmalıdır.",
          "<strong>Sonuç:</strong> Öncesi–sonrası içerik, yalnızca iki fotoğrafı yan yana koyma işi değildir. Onam, çekim standardı, yayın kaydı, metin, hesap sahibi ve dağıtım yöntemi birlikte planlanmalıdır. Overseas Marketing bu tür bir görsel içerik çalışmasında hekim/tesis onayı ve yayın kontrol listesiyle ilerlemelidir."
        ],
        "bulletPoints": [
          "Fotoğraf çekim izni için yazılı Görsel İçerik Onam Formu düzenleyin.",
          "Öncesi ve sonrası karelerde ışık, açı ve mesafeyi birebir eşitleyin; Photoshop kullanmayın.",
          "İşlem tarihini ve fotoğraf çekim tarihini net olarak yazın.",
          "Paylaşımın altındaki yorum ve beğeni özelliklerini kapatın.",
          "Türkiye içindeki kullanıcılara sponsorlu reklam olarak çıkmayın."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Önce-sonra fotoğrafında hastanın yüzünü buzlamak yeterli mi?",
        "a": "Yalnızca yüzü gizlemek yeterli değildir; hastadan özel yazılı açık rıza alınması, çekim standartlarına uyulması ve etkileşimin kapatılması zorunludur."
      },
      {
        "q": "Fotoğraf izni veren hastaya indirim yapılabilir mi?",
        "a": "Hayır. Yönetmelik uyarınca görsel paylaşım izni karşılığında hastaya ücret indirimi, hediye veya maddi menfaat sağlanması kesinlikle yasaktır."
      },
      {
        "q": "Hasta daha sonra fotoğrafının silinmesini isterse ne yapılır?",
        "a": "Hasta rızasını dilediği an geri çekebilir. Bildirim yapıldığında hekim ve ajans ilgili görseli web sitesinden ve sosyal medya hesaplarından derhal silmekle yükümlüdür."
      }
    ],
    "officialSources": [
      {
        "title": "Sağlık Bakanlığı — 2025 Yönetmeliği, md. 7 ve 8",
        "url": "https://antalyaism.saglik.gov.tr/TR-366500/saglik-hizmetlerinde-tanitim-ve-bilgilendirme--faaliyetleri-hakkinda-yonetmelik.html"
      },
      {
        "title": "KVKK Sağlık Verileri Rehberi",
        "url": "https://www.kvkk.gov.tr"
      }
    ],
    "internalLinks": [
      {
        "title": "Doktorların Sosyal Medya Kuralları",
        "url": "/blog/doktor-sosyal-medya-kurallari"
      },
      {
        "title": "Doktor Hasta Yorumlarını Paylaşabilir mi?",
        "url": "/blog/doktor-hasta-yorumu-paylasabilir-mi"
      },
      {
        "title": "Doktorlar Yurt Dışına Reklam Verebilir mi?",
        "url": "/blog/doktor-yurt-disina-reklam-verebilir-mi"
      },
      {
        "title": "Doktor Reklam Yasağı 2026",
        "url": "/blog/doktor-reklam-yasagi-2026"
      }
    ]
  },
  {
    "id": "DOC26-07",
    "slug": "doktor-hasta-yorumu-paylasabilir-mi",
    "url": "/blog/doktor-hasta-yorumu-paylasabilir-mi",
    "category": "Hasta Yorumları & İtibar",
    "title": "Doktor Hasta Yorumlarını Paylaşabilir mi?",
    "h1": "Doktor Hasta Yorumlarını Paylaşabilir mi? 2026 Kuralları",
    "seoTitle": "Doktor Hasta Yorumlarını Paylaşabilir mi? 2026 Kuralları | Overseas Marketing",
    "metaDesc": "Hekimlerin hasta teşekkürlerini, yorumlarını ve videolarını paylaşmasında genel tanıtım kuralı ile yurt dışı sağlık turizmi ayrımını öğrenin.",
    "primaryKeyword": "doktor hasta yorumu paylaşımı",
    "secondaryKeywords": [
      "doktor hasta yorumları paylaşabilir mi",
      "doktor teşekkür paylaşımı",
      "hekim hasta videosu",
      "hasta referansı sağlık turizmi"
    ],
    "searchIntent": "Yorum ve rıza sorusu",
    "funnel": "MOFU",
    "readTime": "7 dk okuma",
    "publishedDate": "29 Eylül 2026",
    "author": "Overseas Hasta İletişimi Masası",
    "reviewer": "Sağlık Mevzuatı Danışma Masası",
    "quickAnswer": "Türkiye'deki genel tanıtım kurallarına göre hasta ve yakınlarının memnuniyet, teşekkür ve övgü ifadelerinin hekim tarafından reklam ve talep yaratma amacıyla paylaşılması yasaktır. Hasta izin vermiş veya ekran görüntüsü alınmış olsa dahi bu kural geçerlidir. Yurt dışı sağlık turizminde ise yetki belgeli sağlık tesisleri, açık rızası alınmış hastaların deneyimlerini ayrı yabancı dildeki mecralarında şartlı olarak paylaşabilir.",
    "sections": [
      {
        "heading": "Genel tanıtım kuralı ne diyor?",
        "subheading": "Teşekkür mesajları, ekran görüntüleri ve üçüncü taraf paylaşımları",
        "paragraphs": [
          "Bir hastanın doktora teşekkür etmesi olağandır. Ancak teşekkür mesajının bir klinik hesabında, doktorun Instagram sayfasında veya ücretli tanıtımda kullanılması başka bir faaliyettir. “Hasta zaten kendi isteğiyle yazdı” veya “paylaşıma izin verdi” cümleleri, reklam ve bilgilendirme kurallarını tek başına karşılamaz.",
          "2025 yönetmeliği, hasta veya yakınının sağlık hizmetine yönelik teşekkür ve memnuniyet ifadelerinin reklam mahiyetinde paylaşılmasına sınır koyar. Yasağı aşmak için yorumu ekran görüntüsü yapmak, hikâyede yeniden paylaşmak veya bir influencer aracılığıyla yayımlamak güvenli bir yöntem değildir. İçeriğin ilk olarak başka bir hesapta yayımlanmış olması da sağlık tesisi veya hekimin sorumluluğunu kendiliğinden ortadan kaldırmaz.",
          "Örneğin “Bu doktor hayatımı kurtardı, herkes ona gitsin” cümlesi bir tedavi bilgisi sunmaktan çok belirli bir hekime yönlendirme işlevi taşır. Bir yorumun gerçek olması, reklam mahiyetini yok etmez. Hastanın kimliği, tıbbi öyküsü ve görseli açığa çıkıyorsa ayrıca mahremiyet ve veri koruma yükümlülükleri doğar."
        ]
      },
      {
        "heading": "Yurt dışı sağlık turizmi için ayrı düzenleme var mı?",
        "subheading": "Uluslararası hasta deneyimi ve aracı kuruluş sınırları",
        "paragraphs": [
          "Var. Yönetmeliğin uluslararası sağlık turizmi maddesi, yetki belgeli sağlık tesisinin yurt dışına yönelik oluşturduğu ayrı site veya sosyal medya hesabında, hastanın açık rızası belgelenmiş ve hakları gözetilmişse hasta hikâyesi, yorum veya teşekkür ifadesine yer verilmesine ilişkin özel düzenleme içerir. Bu hükmün hesabın sahibine, hedef kitleye ve içeriğin dağıtımına bağlı koşulları vardır. Bir doktorun kişisel hesabı veya Türkiye'ye yönelik paylaşımı aynı kapsamdaymış gibi sunulmamalıdır.",
          "Aracı kuruluş açısından da kendi faaliyet alanı ve sağlık tesisi izlenimi yaratmama şartları ayrıca incelenmelidir. Hastanın “X hastanesinde tedavi gördüm” anlatısını hangi kuruluşun, hangi sayfada, hangi amaçla kullandığı sonucu değiştirebilir."
        ]
      },
      {
        "heading": "Yorumları hiç kullanmadan güven nasıl kurulur?",
        "subheading": "Doğrulanabilir mesleki geçmiş, süreç şeffaflığı ve bilimsel otorite",
        "paragraphs": [
          "Hekimin doğrulanabilir eğitimi ve tescilli uzmanlığı, kurumun yetki ve ruhsat bilgileri, açıklanmış hasta iletişim süreci, güncel sağlık bilgileri ve gerçek ekip tanıtımı daha sağlam bir temel oluşturur. “Yüzlerce mutlu hasta” gibi ispatlanmamış sayıların yerine süreç ve yetki şeffaflığı sağlayın. Yurt dışı hasta içeriğinde gerçek hastaya ait hikâye kullanılacaksa önce rıza, mahremiyet, yayın mecrası ve ülke hedeflemesi doğrulansın.",
          "<strong>Sonuç:</strong> Hasta yorumu aynı anda bir güven kanıtı, kişisel sağlık verisi ve reklam mesajı olabilir. Hekim hesabına gelen yorumu pazarlama varlığına çevirmeden önce hangi hukuki çerçevenin geçerli olduğunu belirlemek gerekir."
        ],
        "bulletPoints": [
          "WhatsApp veya DM teşekkür ekran görüntülerini hekim profilinde paylaşmayın.",
          "Üçüncü taraf hesaplarda yayınlanan hasta övgülerini hekim hesabından repost yapmayın.",
          "Güven inşasını hasta yorumu yerine hekimin bilimsel yayınları ve süreç şeffaflığıyla kurun.",
          "Yurt dışı hasta videolarında uluslararası sağlık turizmi yetki belgesi ve açık rıza şartlarını sağlayın."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Google Haritalar'daki hasta yorumlarını doktor sitesine ekleyebilir mi?",
        "a": "Google Business profilindeki yorumlar platformun kendi alanında kalmalıdır; hekimin bunları web sitesine veya sosyal medyasına 'referans/övgü' olarak taşıması reklam yasağı kapsamına girer."
      },
      {
        "q": "Hasta kendi isteğiyle teşekkür videosu çekerse paylaşılabilir mi?",
        "a": "Yurt içi hastalara yönelik teşekkür ve övgü videolarının hekim veya klinik tarafından yayınlanması mevzuata aykırıdır; yalnızca yetkili sağlık tesislerinin yurt dışı sağlık turizmi hesaplarında özel rıza ile mümkündür."
      },
      {
        "q": "Yorum yasağını ihlal etmenin yaptırımı nedir?",
        "a": "İl Sağlık Müdürlükleri ve Ticaret Bakanlığı Reklam Kurulu tarafından idari para cezası ve içerik durdurma yaptırımları uygulanabilmektedir."
      }
    ],
    "officialSources": [
      {
        "title": "Sağlık Bakanlığı — 2025 Yönetmeliği, md. 5, 7 ve 8",
        "url": "https://antalyaism.saglik.gov.tr/TR-366500/saglik-hizmetlerinde-tanitim-ve-bilgilendirme--faaliyetleri-hakkinda-yonetmelik.html"
      }
    ],
    "internalLinks": [
      {
        "title": "Doktor Reklam Yasağı 2026",
        "url": "/blog/doktor-reklam-yasagi-2026"
      },
      {
        "title": "Öncesi–Sonrası Fotoğraf Kuralları",
        "url": "/blog/doktor-oncesi-sonrasi-fotograf"
      },
      {
        "title": "Doktorlar Yurt Dışına Reklam Verebilir mi?",
        "url": "/blog/doktor-yurt-disina-reklam-verebilir-mi"
      },
      {
        "title": "Doktorların Sosyal Medya Kuralları",
        "url": "/blog/doktor-sosyal-medya-kurallari"
      }
    ]
  },
  {
    "id": "DOC26-08",
    "slug": "doktor-yurt-disina-reklam-verebilir-mi",
    "url": "/blog/doktor-yurt-disina-reklam-verebilir-mi",
    "category": "Sağlık Turizmi & Mevzuat",
    "title": "Doktorlar Yurt Dışına Reklam Verebilir mi?",
    "h1": "Doktorlar Yurt Dışına Reklam Verebilir mi? 2026 Sağlık Turizmi Kuralları",
    "seoTitle": "Doktorlar Yurt Dışına Reklam Verebilir mi? 2026 Sağlık Turizmi Kuralları | Overseas Marketing",
    "metaDesc": "Hekimlerin kişisel tanıtımı ile yetkili sağlık tesisi ve aracı kuruluşların yurt dışına yönelik sponsorlu tanıtım şartlarını karşılaştırın.",
    "primaryKeyword": "doktor yurt dışına reklam",
    "secondaryKeywords": [
      "doktor yurt dışına reklam verebilir mi",
      "hekim sağlık turizmi reklamı",
      "doktor İngiltere reklamı",
      "muayenehane sağlık turizmi reklamı"
    ],
    "searchIntent": "Hekim/tesis ayrımı",
    "funnel": "BOFU",
    "readTime": "9 dk okuma",
    "publishedDate": "29 Eylül 2026",
    "author": "Overseas Sağlık Turizmi Mevzuat Masası",
    "reviewer": "Hukuk ve Sağlık İletişimi Kurulu",
    "quickAnswer": "Yurt dışına hedefleme yapmak tek başına reklam serbestliği sağlamaz. 12 Kasım 2025 yönetmeliğinin 8. maddesi ve 26 Nisan 2025 Uluslararası Sağlık Turizmi Yönetmeliği uyarınca; sponsorlu yurt dışı tanıtım hakkı yalnızca Bakanlıkça yetkilendirilmiş sağlık tesislerine ve yetkili aracı kuruluşlara tanınmıştır. Bireysel muayenehane hekiminin şahsi hesabından kontrolsüz tedavi reklamı çıkması hukuken geçersizdir.",
    "sections": [
      {
        "heading": "Yönetmeliğin özel hükmü kimlere yönelik?",
        "subheading": "Yetkili sağlık tesisleri ve aracı kuruluşların tanıtım statüsü",
        "paragraphs": [
          "“Reklamı Türkiye'ye göstermeyeceğiz; yalnız İngiltere'yi hedefleyeceğiz” cümlesi sağlık turizmi kampanyası için yeterli bir izin değildir. Türkiye'deki tanıtım kuralları, <strong>reklamı kimin yayımladığına</strong> ve o kuruluşun uluslararası sağlık turizmi yetkisine de bakar. Hekim, sağlık tesisi ve aracı kuruluş aynı tüzel/hukuki rolü taşımaz.",
          "12 Kasım 2025 yönetmeliğinin uluslararası sağlık turizmi maddesi, 26 Nisan 2025 tarihli sağlık turizmi düzenlemesi uyarınca Bakanlıkça yetki belgesi verilmiş <strong>sağlık tesisleri ve aracı kuruluşların</strong> tanıtım faaliyetlerini ele alır. Bu kuruluşlar için yurt dışına yönelik ayrı site veya sosyal hesap, sağlık turizmi hizmetinin açıkça belirtilmesi, yetki belgesinin yayımlanması ve Türkçe dışındaki resmî dillerde içerik gibi şartlar tanımlanır.",
          "Sosyal medyada yurt içi hedef kitle seçilemez ve otomatik hedef kitle tanımlamalarına ilişkin kısıt uygulanır. Sağlık tesisi için HealthTürkiye logosu ve kurum adı/URL ile ruhsat bilgisi uyumu gibi ek kurallar vardır. Aracı kuruluş yalnız kendi aracılık hizmeti çerçevesinde tanıtım yapmalı ve sağlık tesisi izlenimi vermemelidir."
        ]
      },
      {
        "heading": "Doktorun şahsi hesabı bu hakka sahip mi?",
        "subheading": "Bağımsız muayenehane, kurum hekimi ve aracı kuruluş ayrımı",
        "paragraphs": [
          "Hekimin yabancı dilde bir kişisel profil açması, yetki belgeli sağlık tesisi statüsünü otomatik olarak kazandırmaz. Kampanyanın reklamvereni, ödeyeni, yönlendirdiği site ve sunduğu hizmetin sahibi net olmalıdır. Hekim bir yetkili tesiste çalışıyor olabilir; fakat bu, kişisel hesabından doğrudan her tedavi reklamını yayımlayabileceği şeklinde yorumlanamaz. Özellikle bağımsız muayenehane, tesis bünyesindeki hekim ve aracı kuruluş adına görünen hekim arasında ayrıca inceleme gerekir."
        ]
      },
      {
        "heading": "Hedef ülkedeki platform politikası neden önemlidir?",
        "subheading": "Google, Meta ve OpenAI Ads sağlık kısıtlamaları",
        "paragraphs": [
          "Türk mevzuatının özel koşullarını sağlamak yalnızca ilk kapıdır. Google ve Meta reklamın hedef ülkesini, sağlık kategorisini, kullanılan görüntüyü, iddiayı ve açılış sayfasını kendi politikalarına göre inceler. Bir ülkede yayımlanabilen format diğerinde kısıtlanabilir. ChatGPT Ads ise başka bir platformdur; OpenAI'ın güncel tablosunda tıbbi işlemler tüm ülkelerde izin dışı görünmektedir. Google/Meta için hazırlanmış kampanyayı oraya kopyalayamazsınız."
        ]
      },
      {
        "heading": "Kampanya öncesi dosyada ne olmalı?",
        "subheading": "Yasal denetim klasörü ve kampanya kontrol bileşenleri",
        "paragraphs": [
          "Kuruluşun yetki belgesi ve ruhsat bilgisi; reklam hesabının ve domainin gerçek sahibi; hedef ülke ve dil; yurt dışına özel sayfa; görsel ve hasta rızaları; hekim unvanları; platform politika kontrolü; kampanya yayına alınmadan sorumlu kişinin onayı. Böyle bir dosya, yalnız reklam reddini azaltmak için değil, kampanya gerekçesini sonradan açıklayabilmek için de gereklidir.",
          "<strong>Sonuç:</strong> Yurt dışı hedefleme bir pazarlama seçeneğidir; tek başına bir hukuki statü değildir. Doğru soru “doktor reklam verebilir mi?” kadar “hangi yetkili kuruluş, hangi hizmeti, hangi hesapla ve hangi ülkeye tanıtıyor?” sorusudur."
        ],
        "bulletPoints": [
          "Sağlık Bakanlığı Uluslararası Sağlık Turizmi Yetki Belgesi doğrulanmalıdır.",
          "Yurt dışına özel ayrı web sitesi veya yabancı dilde sosyal medya hesabı açılmalıdır.",
          "Açılış sayfasında HealthTürkiye logosu ve Bakanlık ruhsat numaraları bulunmalıdır.",
          "Türkiye IP adresleri reklam panellerinden coğrafi olarak tamamen hariç tutulmalıdır.",
          "Reklamveren faturası ve hesap sahipliği yetkili tüzel kişiliğe ait olmalıdır."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Muayenehanesi olan bir doktor yurt dışına reklam verebilir mi?",
        "a": "Bağımsız muayenehaneler tek başlarına sağlık turizmi yetki belgesi alamadıklarından, doğrudan kendi adlarına yurt dışına sponsorlu tedavi reklamı çıkamazlar; yetkili bir sağlık tesisi veya aracı kuruluş protokolü gerekir."
      },
      {
        "q": "Yurt dışı reklamlarında Türkçe kullanılabilir mi?",
        "a": "Hayır. Yönetmelik uyarınca yurt dışı tanıtımlar hedef ülkenin resmî dilinde veya İngilizce hazırlanmalıdır; Türkiye'de yaşayanlara talep oluşturacak Türkçe reklamlar yasaktır."
      },
      {
        "q": "HealthTürkiye logosu kullanmak zorunlu mu?",
        "a": "Evet. 12 Kasım 2025 yönetmeliğinin 8. maddesi uyarınca yetkili sağlık tesislerinin yurt dışı web sitelerinde ve açılış sayfalarında HealthTürkiye logosuna yer verilmesi zorunludur."
      }
    ],
    "officialSources": [
      {
        "title": "Sağlık Bakanlığı — 2025 Yönetmeliği, md. 8",
        "url": "https://antalyaism.saglik.gov.tr/TR-366500/saglik-hizmetlerinde-tanitim-ve-bilgilendirme--faaliyetleri-hakkinda-yonetmelik.html"
      },
      {
        "title": "26 Nisan 2025 Uluslararası Sağlık Turizmi Yönetmeliği",
        "url": "https://resmigazete.gov.tr/eskiler/2025/04/20250426-2.htm"
      },
      {
        "title": "OpenAI Sağlık Reklam Uygunluğu",
        "url": "https://help.openai.com/en/articles/20001534-troubleshooting-common-onboarding-and-policy-issues"
      }
    ],
    "internalLinks": [
      {
        "title": "Doktor Reklam Yasağı 2026",
        "url": "/blog/doktor-reklam-yasagi-2026"
      },
      {
        "title": "Doktorlar Google Ads Verebilir mi?",
        "url": "/blog/doktor-google-ads-verebilir-mi"
      },
      {
        "title": "Sağlık Turizmi Performans Pazarlama",
        "url": "/hizmetler/performans-pazarlama"
      },
      {
        "title": "Sağlık Turizmi Reklam Mevzuatı 2026",
        "url": "/blog/saglik-turizmi-reklam-mevzuati-2026"
      }
    ]
  },
  {
    "id": "DOC26-09",
    "slug": "doktor-kisisel-marka-reklam-yasagi",
    "url": "/blog/doktor-kisisel-marka-reklam-yasagi",
    "category": "Doktor Marka Yönetimi",
    "title": "Reklam Yasağı İçinde Doktor Kişisel Markası Nasıl Kurulur?",
    "h1": "Doktor Kişisel Markası: Reklam Yasağı İçinde Görünürlük",
    "seoTitle": "Doktor Kişisel Markası: Reklam Yasağı İçinde Görünürlük | Overseas Marketing",
    "metaDesc": "Hekimin mesleki kimliği, web sitesi, bilimsel içerik, dijital itibar ve uluslararası görünürlüğü reklam iddiası kurmadan nasıl planlanır?",
    "primaryKeyword": "doktor marka yönetimi",
    "secondaryKeywords": [
      "doktor kişisel marka",
      "doktor dijital itibar",
      "hekim SEO ajansı",
      "doktor itibar yönetimi"
    ],
    "searchIntent": "Hizmet talebi",
    "funnel": "BOFU",
    "readTime": "8 dk okuma",
    "publishedDate": "29 Eylül 2026",
    "author": "Overseas Doktor Marka Masası",
    "reviewer": "Sağlık Mevzuatı Danışma Masası",
    "quickAnswer": "Doktor kişisel marka yönetimi; yasak reklamların yerine alternatif aramak değil, tescilli uzmanlık, doğrulanabilir akademik geçmiş, bilimsel içerik üretimi ve kurumsal ilişkilerin şeffaf biçimde dijital ortama aktarılmasıdır. Satın alınmış övgüler veya garanti vaatleri yerine; hastaların sorularını yanıtlayan kaliteli içerik mimarisi ve teknik SEO ile kalıcı itibar inşa edilir.",
    "sections": [
      {
        "heading": "Başlangıç noktası: Gerçek mesleki profil ve E-E-A-T",
        "subheading": "Tescilli uzmanlık, akademik yayınlar ve doğrulanabilir bilgi",
        "paragraphs": [
          "Bir doktorun dijital dünyada tanınması yalnız reklam vermesiyle mümkün değildir. Mesleki kimliğinin anlaşılması, doğru ve erişilebilir bilgi sunması, gerçek uzmanlık alanında bilimsel katkılarının görünmesi daha uzun vadeli bir itibar oluşturur. Doktor marka yönetimi, “yasak reklamın yerine başka bir reklam kanalı” olarak değil, <strong>doğrulanabilir mesleki bilginin tutarlı sunumu</strong> olarak kurulmalıdır.",
          "Hekimin tescilli uzmanlık alanı, akademik unvanları, çalıştığı kurum, hasta kabul bilgileri, yayınları ve üyelikleri bir ana profil üzerinden kontrol edilir. Farklı platformlarda farklı unvanlar, güncel olmayan çalışma adresleri veya kanıtlanamayan “uluslararası uzman” gibi ifadeler güven kaybettirir. Profildeki her iddianın belgeyle desteklenmesi önemlidir.",
          "Örneğin bir cerrahın “hangi durumlarda cerrahi seçenek değerlendirilebilir?” sorusunu açıklayan uzmanlık içeriği, “en iyi cerrah benim” iddiasından daha değerlidir. İçerik üretimi hekimle birlikte yapılmalı; ajans tıbbi kanaat icat etmemeli veya belirli bir sonucun herkeste oluşacağını söylememelidir."
        ]
      },
      {
        "heading": "Web sitesi ve içerik mimarisi nasıl olmalı?",
        "subheading": "Hasta karar yolculuğuna uygun bilgi mimarisi",
        "paragraphs": [
          "Hekim profili, çalışma yeri, uzmanlık alanına ilişkin tarafsız bilgilendirme, sık sorulan sorular ve iletişim bilgileri temel yapıdır. Yazıların tarihi, kaynağı ve mesleki incelemesi görünür olmalıdır. İşlem sayfalarında yalnız olumlu sonuçlardan söz etmek yerine kapsam, değerlendirme gerekliliği ve olası sınırlardan bahsedilmelidir. Hekimin yetkisi dışındaki branşları trafik için eklemeyin.",
          "Hastanın araması genellikle “en iyi doktor” gibi bir ifadeyle bitmez. İnsanlar süreç, uygunluk, iyileşme, risk ve ikinci görüş soruları sorar. Marka çalışmasının değeri, bu sorulara anlaşılır, dikkatli ve doğru yanıt veren bir bilgi yapısı kurmaktır. Bu içerik arama motorları tarafından bulunabilir; ancak organik sıralama sözü verilemez."
        ]
      },
      {
        "heading": "Basın, sosyal medya ve yapay zekâ görünürlüğü",
        "subheading": "Doğrulanabilir bilimsel itibar ve yapay zekâda anlaşılabilirlik",
        "paragraphs": [
          "Bilimsel yayınlar, gerçek konferans katılımı, doğrulanabilir röportajlar ve uzmanlık açıklamaları hekim profilini destekleyebilir. Bir haber sitesine ücret karşılığı övgü yazısı yerleştirip bunu bağımsız gazetecilik gibi sunmak doğru bir yöntem değildir. Sosyal içeriklerde sağlık tanıtım sınırları, hasta görselleri ve yorumlar ayrıca incelenir.",
          "ChatGPT gibi sistemlerde hekim hakkında görünen bilgilerin doğruluğu ve kaynakları da ölçülebilir. Ancak hiçbir ajans modelin belirli hekimi tavsiye edeceğini garanti edemez; sponsorlu ChatGPT reklamı ile organik kaynak görünürlüğü farklı mekanizmalardır."
        ]
      },
      {
        "heading": "Başarıyı neyle ölçeriz?",
        "subheading": "Metrikler: Takipçi sayısı değil, doğru hasta ve itibar kalitesi",
        "paragraphs": [
          "Hekim adıyla yapılan aramalarda güncel profilin bulunması, ilgili bilgilendirme sayfalarının görünürlüğü, yanlış bilgilerin düzeltilmesi, doğru kaynak bağlantıları ve gelen başvuruların niteliği izlenebilir. Sağlık turizmi varsa dil ve ülkeye göre ayrı ölçüm yapılır. Tek başına takipçi sayısı veya görüntülenme sayısı mesleki itibarın yeterli ölçüsü değildir.",
          "<strong>Sonuç:</strong> Hekim kişisel markası, satın alınmış övgü ve tedavi garantisi değil; doğrulanabilir uzmanlık, açık kurum ilişkisi ve tutarlı bilgi üretimidir. Overseas Marketing'in <a href=\"/doktor-marka-yonetimi\">doktor marka yönetimi</a> hizmeti bu kapsamda somut bir denetim, içerik ve ölçüm planı sunmalıdır."
        ],
        "bulletPoints": [
          "Doğrulanabilir akademik ve mesleki künyeyi tek merkezden yönetin.",
          "Tıbbi bilgi içeren tüm sayfaları hekim incelemesi ve güncelleme tarihiyle yayınlayın.",
          "Yapay zekâ ve arama motorlarında hekimin otoritesini E-E-A-T sinyalleriyle güçlendirin.",
          "Hukuki risk taşıyan yanıltıcı övgü ve reklam kurgularından uzak durun."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Doktor marka yönetimi ile reklam ajansı hizmeti arasındaki fark nedir?",
        "a": "Reklam ajansı genellikle hızlı ve doğrudan talep yaratıcı ücretli kampanyalara odaklanır; doktor marka yönetimi ise mevzuat sınırlarında kalarak hekimin bilimsel otoritesini, dijital itibarını ve organik bulunabilirliğini inşa eder."
      },
      {
        "q": "Doktor hakkında basında çıkan haberler mevzuata aykırı olabilir mi?",
        "a": "Evet. Haber görüntüsü altında ücret karşılığı yayınlanan, üstünlük iddiaları ve talep yaratıcı ifadeler içeren örtülü reklamlar Bakanlık ve Reklam Kurulu tarafından cezalandırılmaktadır."
      },
      {
        "q": "Kişisel marka çalışması ne kadar sürede sonuç verir?",
        "a": "Kalıcı dijital itibar ve organik SEO görünürlüğü sabır gerektiren bir süreçtir; düzenli içerik üretimi ve teknik optimizasyon ile genellikle 3 ila 6 ay içinde güçlü bir otorite oluşur."
      }
    ],
    "officialSources": [
      {
        "title": "Sağlık Bakanlığı — 2025 Yönetmeliği",
        "url": "https://antalyaism.saglik.gov.tr/TR-366500/saglik-hizmetlerinde-tanitim-ve-bilgilendirme--faaliyetleri-hakkinda-yonetmelik.html"
      }
    ],
    "internalLinks": [
      {
        "title": "Doktor Reklam Yasağı 2026",
        "url": "/blog/doktor-reklam-yasagi-2026"
      },
      {
        "title": "Reklam Vermeden Doktor Google'da Nasıl Görünür?",
        "url": "/blog/reklam-vermeden-doktor-googleda-nasil-gorunur"
      },
      {
        "title": "Doktor Marka Yönetimi Hizmet Sayfası",
        "url": "/doktor-marka-yonetimi"
      },
      {
        "title": "GEO Hizmeti",
        "url": "/hizmetler/geo-generative-engine-optimization"
      }
    ]
  },
  {
    "id": "DOC26-10",
    "slug": "doktor-chatgptde-nasil-gorunur",
    "url": "/blog/doktor-chatgptde-nasil-gorunur",
    "category": "GEO & Yapay Zekâ Aramaları",
    "title": "Doktor ChatGPT'de Nasıl Görünür? Reklam ve Organik Kaynak Farkı",
    "h1": "Doktor ChatGPT'de Nasıl Görünür? Reklam mı GEO mu?",
    "seoTitle": "Doktor ChatGPT'de Nasıl Görünür? Reklam mı GEO mu? | Overseas Marketing",
    "metaDesc": "Hekimin ChatGPT'de organik olarak anlaşılması ile sponsorlu ChatGPT reklamı arasındaki farkı ve sağlık reklamı sınırlarını öğrenin.",
    "primaryKeyword": "doktor ChatGPT görünürlük",
    "secondaryKeywords": [
      "doktor ChatGPT'de nasıl görünür",
      "ChatGPT doktor reklamı",
      "hekim GEO",
      "ChatGPT'de doktor önerilmek"
    ],
    "searchIntent": "GEO ve Ads ayrımı",
    "funnel": "MOFU",
    "readTime": "8 dk okuma",
    "publishedDate": "29 Eylül 2026",
    "author": "Overseas GEO & Yapay Zekâ Masası",
    "reviewer": "Sağlık Mevzuatı Danışma Masası",
    "quickAnswer": "ChatGPT reklamları organik yanıtlardan bağımsız ve etiketli olarak sunulur; reklam vererek organik yanıtta önerilmek teknik olarak mümkün değildir. Ayrıca OpenAI'ın 29 Eylül 2026 güncel uygunluk tablosunda tıbbi işlemler tüm ülkelerde izin dışıdır. Hekimlerin ChatGPT ve üretken yapay zekâ motorlarında doğru anlaşılması için tutarlı mesleki profil, bilimsel kaynak bağlantıları ve Generative Engine Optimization (GEO) ilkeleri uygulanmalıdır.",
    "sections": [
      {
        "heading": "Sponsorlu reklam organik cevabı değiştirir mi?",
        "subheading": "ChatGPT reklamları ve organik kaynak mimarisinin bağımsızlığı",
        "paragraphs": [
          "Bir hasta ChatGPT'ye belirli bir tedavi hakkında soru sorduğunda, hekimin amacı yalnızca adının bir yanıtta görünmesi olmamalıdır. Daha temel mesele, internetteki mesleki bilgilerinin doğru, güncel ve güvenilir kaynaklarla doğrulanabilir olmasıdır. <strong>ChatGPT'de sponsorlu reklam vermek</strong> ile bir hekim hakkında <strong>organik yanıtlarda bilgi bulunması</strong> farklı konulardır.",
          "OpenAI, ChatGPT reklamlarının cevaplardan ayrı ve sponsorlu etiketle gösterildiğini; reklamverenlerin organik yanıtı satın alamadığını söylüyor. Dolayısıyla “ChatGPT'ye reklam verelim, model sizi en iyi doktor olarak önersin” vaadi doğru değil. Ücretli alanın gösterimi ile modelin bir web kaynağını kullanması birbirinden ayrıdır."
        ]
      },
      {
        "heading": "Doktorlar ChatGPT Ads ile tedavi reklamı verebilir mi?",
        "subheading": "OpenAI küresel sağlık politikası ve izin verilmeyen tıbbi kategoriler",
        "paragraphs": [
          "29 Eylül 2026'da kontrol edilen OpenAI uygunluk tablosunda “medical procedures and experimental care” kategorisi bütün ülkelerde izin dışı; “hospitals and urgent care” ise ABD dışındaki ülkelerde izin dışı görünüyor. Bir işletmenin Ads Manager hesabı açabilmesi, tıbbi prosedür reklamının onaylandığı anlamına gelmez. Diş implantı, saç ekimi veya cerrahi tedavi için ChatGPT reklamı vaat eden tekliflere güncel politika üzerinden yaklaşılmalıdır. Politikaların ileride değişmesi mümkündür; bu nedenle yayımlanan sayfada son kontrol tarihi bulunmalıdır."
        ],
        "callout": {
          "title": "OpenAI Resmî Politika Notu (29 Eylül 2026 Kontrolü)",
          "text": "'Medical procedures and experimental care' kategorisi ChatGPT reklamlarında küresel olarak izin dışıdır. Saç ekimi, plastik cerrahi veya diş implantı gibi tıbbi tedaviler için doğrudan ChatGPT Ads verilemez.",
          "type": "warning"
        }
      },
      {
        "heading": "Organik görünürlük için ne yapılabilir?",
        "subheading": "GEO stratejisi: Yapılandırılmış veri, akademik kaynak ve tutarlı hekim künyesi",
        "paragraphs": [
          "Öncelikle hekimin gerçek adı, tescilli uzmanlığı, çalıştığı kurum ve hasta kabul bilgileri farklı kaynaklarda tutarlı olmalı. Kurumun yetkisi ve hekim profili açıkça birbirine bağlanmalı. Hastanın sık sorduğu sorular, yalnız satış odaklı bir landing page'de değil, dengeli ve kaynaklı bilgilendirme sayfalarında yanıtlanmalı. Sağlık içeriğini yetkili meslek mensubu gözden geçirmeli ve güncelleme tarihi görünür olmalı.",
          "Yurt dışı sağlık turizmi hedefleniyorsa İngilizce ve Almanca sayfalarda çeviri doğruluğu ve yerel bağlam ayrıca kontrol edilir. Aynı Türkçe metni otomatik çevirip yüzlerce sayfaya dağıtmak hekim kimliğini güçlendirmez. Hekimin gerçekte sunmadığı bir hizmeti veya sahip olmadığı bir yetkiyi yabancı dilde eklemek de uygun değildir."
        ]
      },
      {
        "heading": "GEO çalışması nasıl ölçülür?",
        "subheading": "Sorgu testleri, kaynak referans takibi ve semantik görünürlük",
        "paragraphs": [
          "Farklı ülkelerden hastaların sorabileceği örnek sorular listelenir; belirlenen aralıklarda cevaplarda hangi kaynakların yer aldığı, kurum/hekim bilgilerinin doğru aktarılıp aktarılmadığı ve rakiplerin hangi kanıtlardan beslendiği incelenir. Sonuçlar örneklem ve tarihle birlikte raporlanır. Bir defa kaynak gösterilmek kalıcı sıralama değildir; model yanıtları sorguya, bağlama ve zamana göre değişebilir.",
          "<strong>Sonuç:</strong> Doktorlar için ChatGPT stratejisinin ilk işi, platformun reklam panelini açmak değil, mesleki kimliği ve yetkili kurum bağını doğru sunmak ve görünürlüğü ölçmektir. Sponsorlu sağlık reklamının uygunluğu ayrıca ve güncel politika ile değerlendirilir."
        ],
        "bulletPoints": [
          "Yapay zekâ modellerinin tarayabileceği açık, kaynaklı ve tarafsız tıbbi rehberler yayınlayın.",
          "Hekim ve klinik künyesini Schema.org standartlarıyla yapılandırın.",
          "ChatGPT Ads vaatlerine karşı OpenAI'ın güncel sağlık politikalarını referans alın.",
          "GEO performansını çok dilli hasta sorguları üzerinden periyodik olarak test edin."
        ]
      }
    ],
    "faqs": [
      {
        "q": "ChatGPT'de doktor olarak reklam vermek mümkün mü?",
        "a": "29 Eylül 2026 itibarıyla OpenAI politikalarına göre cerrahi, diş ve medikal prosedürlerin reklamları tüm ülkelerde yasaktır; hastane ve acil servis reklamları ise yalnızca ABD içinde kısıtlı onaylara tabidir."
      },
      {
        "q": "Generative Engine Optimization (GEO) doktorlar için ne sağlar?",
        "a": "GEO, hekimin uzmanlık alanındaki doğrulanmış bilimsel içeriklerinin ChatGPT, Perplexity ve Google Gemini gibi yapay zekâ sistemleri tarafından güvenilir kaynak olarak taranmasını ve atıfta bulunulmasını sağlar."
      },
      {
        "q": "ChatGPT'de hekim tavsiyesi satın alınabilir mi?",
        "a": "Hayır. Yapay zekâ cevapları bağımsız dil modelleri tarafından üretilir; organik cevaplar ücret karşılığında satın alınamaz veya manipüle edilemez."
      }
    ],
    "officialSources": [
      {
        "title": "OpenAI Sağlık Reklamı Uygunluk Tablosu",
        "url": "https://help.openai.com/en/articles/20001534-troubleshooting-common-onboarding-and-policy-issues"
      },
      {
        "title": "OpenAI — Reklamların Cevaplardan Bağımsızlığı",
        "url": "https://help.openai.com/en/articles/20001047-ads-in-chatgpt"
      },
      {
        "title": "Sağlık Bakanlığı — 2025 Yönetmeliği",
        "url": "https://antalyaism.saglik.gov.tr/TR-366500/saglik-hizmetlerinde-tanitim-ve-bilgilendirme--faaliyetleri-hakkinda-yonetmelik.html"
      }
    ],
    "internalLinks": [
      {
        "title": "Doktor Marka Yönetimi",
        "url": "/doktor-marka-yonetimi"
      },
      {
        "title": "GEO Hizmeti",
        "url": "/hizmetler/geo-generative-engine-optimization"
      },
      {
        "title": "Doktorlar Yurt Dışına Reklam Verebilir mi?",
        "url": "/blog/doktor-yurt-disina-reklam-verebilir-mi"
      },
      {
        "title": "Sağlık Turizminde ChatGPT Reklamı Verilebilir mi?",
        "url": "/blog/saglik-turizminde-chatgpt-reklami-verilebilir-mi"
      }
    ]
  },
  {
    "id": "K001",
    "slug": "saglik-turizmi-nedir",
    "url": "/saglik-turizmi/nedir",
    "category": "Temel kavramlar ve sektör",
    "title": "Sağlık Turizmi Nedir? Kapsamı, Türleri ve İşleyişi",
    "h1": "Sağlık Turizmi Nedir? Kapsamı, Türleri ve İşleyişi",
    "seoTitle": "Sağlık Turizmi Nedir? Kapsamı, Türleri ve İşleyişi | Overseas Marketing",
    "metaDesc": "Sağlık Turizmi Nedir? Kapsamı, Türleri ve İşleyişi. sağlık turizmi nedir hakkında 2026 güncel mevzuatı, süreç analizleri, resmi başvuru kriterleri ve uzman stratejileri.",
    "primaryKeyword": "sağlık turizmi nedir",
    "secondaryKeywords": [
      "sağlık turizmi",
      "dünyada sağlık turizmi",
      "sağlık turizmi çeşitleri"
    ],
    "searchIntent": "Bilgilendirici",
    "funnel": "TOFU",
    "readTime": "6-8 dk okuma",
    "publishedDate": "2026",
    "author": "Overseas Medikal SEO Ekibi",
    "reviewer": "Sağlık Turizmi Mevzuat Masası",
    "quickAnswer": "Sağlık turizmi; bireylerin sağlığını korumak, iyileştirmek, cerrahi operasyon geçirmek veya rehabilite olmak amacıyla ikamet ettikleri ülkeden başka bir ülkeye seyahat ederek sağlık ve turizm hizmetlerini birlikte almasıdır. Medikal turizm, termal turizm ve ileri yaş/engelli turizmi olmak üzere üç temel kategoride incelenir.",
    "sections": [
      {
        "heading": "Sağlık Turizminin Tanımı ve Üç Temel Türü",
        "subheading": "Uluslararası Sağlık Örgütü ve Bakanlık Standartları",
        "paragraphs": [
          "Sağlık turizmi; bir kişinin planlı olarak kendi ülkesi dışındaki bir sağlık kuruluşuna başvurarak tıbbi muayene, tetkik, cerrahi operasyon, estetik girişim veya rehabilitasyon hizmeti almasını ifade eder.",
          "Dünya Sağlık Örgütü (WHO) ve T.C. Sağlık Bakanlığı sınıflandırmasına göre sağlık turizmi üç ana dala ayrılır: 1) Medikal Turizm (Cerrahi, diş, saç ekimi, onkoloji, tüp bebek), 2) Termal ve Spa Turizmi (Kaplıca ve hidroterapi tedavileri), 3) İleri Yaş ve Engelli Bakım Turizmi."
        ],
        "bulletPoints": [
          "Medikal Turizm: Hastane ve kliniklerde uzman hekimlerce gerçekleştirilen cerrahi ve invaziv tedaviler.",
          "Termal Turizm: Türkiye’nin zengin jeotermal kaynaklarıyla sunulan fizik tedavi ve rehabilitasyon uygulamaları.",
          "Yaşlı ve Engelli Turizmi: Uzun dönemli bakım, geriatri ve refakat hizmetleri."
        ]
      },
      {
        "heading": "Sağlık Turizmi Ekosisteminin Temel Aktörleri",
        "subheading": "Hizmet Sunucuları ve Yasal Süreç Ortakları",
        "paragraphs": [
          "Sağlık turizmi yalnızca hastane ile hasta arasındaki bir işlem değildir; regüle edilmiş bir uluslararası süreçtir. Ekosistemin temel bileşenleri şunlardır: Akredite Sağlık Tesisleri (Hastaneler, Tıp Merkezleri, Poliklinikler), T.C. Sağlık Bakanlığı Yetkili Uluslararası Sağlık Turizmi Aracı Kuruluşları (A Grubu Seyahat Acentaları), USHAŞ (Uluslararası Sağlık Hizmetleri A.Ş.) ve dijital büyüme/iletişim ajansları."
        ],
        "table": {
          "headers": [
            "Aktör / Kuruluş",
            "Sorumluluk Alanı",
            "Zorunlu Belge / Standart"
          ],
          "rows": [
            [
              "Sağlık Tesisleri",
              "Tıbbi teşhis, cerrahi tedavi ve klinik takip",
              "Uluslararası Sağlık Turizmi Yetki Belgesi & Ruhsat"
            ],
            [
              "Yetkili Aracı Kuruluşlar",
              "Ulaşım, konaklama, tercüme ve refakat",
              "TÜRSAB A Grubu Belgesi & Sağlık Bakanlığı Yetki Belgesi"
            ],
            [
              "USHAŞ & HealthTürkiye",
              "Devlet koordinasyonu ve uluslararası tanıtım",
              "Kamu ve Bakanlık Denetimi"
            ],
            [
              "Sağlık Turizmi Reklam Ajansı",
              "Çok dilli reklam, SEO, CRM ve hasta iletişimi",
              "Sağlık Tanıtım Mevzuatı & KVKK/GDPR Uyumu"
            ]
          ]
        },
        "callout": {
          "title": "Resmî Mevzuat Notu",
          "text": "Türkiye’de uluslararası hasta kabul edebilmek için sağlık kuruluşunun T.C. Sağlık Bakanlığı Uluslararası Sağlık Turizmi Yetki Belgesi’ne sahip olması yasal zorunluluktur.",
          "type": "info"
        }
      }
    ],
    "faqs": [
      {
        "q": "Sağlık Turizmi Nedir? Kapsamı, Türleri ve İşleyişi konusunda dikkat edilmesi gereken en önemli husus nedir?",
        "a": "En önemli husus, tüm süreçlerin T.C. Sağlık Bakanlığı mevzuatına, uluslararası hasta haklarına ve etik tanıtım kurallarına tam uyumlu olarak yürütülmesidir."
      },
      {
        "q": "sağlık turizmi nedir ile ilgili resmi bilgilere nereden ulaşılabilir?",
        "a": "Sağlık Turizmi Daire Başkanlığı (shgmturizmdb.saglik.gov.tr) ve Türkiye'nin resmî sağlık portalı HealthTürkiye (healthturkiye.gov.tr) üzerinden doğrulanmış verilere ulaşılabilir."
      },
      {
        "q": "Bu alanda ajans desteği veya danışmanlık ne sağlar?",
        "a": "Doğru strateji, mevzuata uygun çok dilli dijital varlık yönetimi ve uluslararası hasta adaylarının güvenini kazanan sürdürülebilir bir büyüme altyapısı sağlar."
      }
    ],
    "officialSources": [
      {
        "title": "Sağlık Turizmi Daire Başkanlığı",
        "url": "https://shgmturizmdb.saglik.gov.tr/"
      },
      {
        "title": "HealthTürkiye ana sayfa",
        "url": "https://healthturkiye.gov.tr/tr/homepage"
      }
    ],
    "internalLinks": [
      {
        "title": "Sağlık Turizmi Nasıl Yapılır? Başlangıçtan Hasta Kabulüne Süreç",
        "url": "/saglik-turizmi/nasil-yapilir"
      },
      {
        "title": "Sağlık Turizmi Yapmak İsteyenler İçin Başlangıç Rehberi",
        "url": "/saglik-turizmi/baslangic-rehberi"
      },
      {
        "title": "A’dan Z’ye Sağlık Turizmi Rehberi",
        "url": "/saglik-turizmi/a-dan-zye-rehber"
      }
    ]
  },
  {
    "id": "K002",
    "slug": "saglik-turizmi-nasil-yapilir",
    "url": "/saglik-turizmi/nasil-yapilir",
    "category": "Temel kavramlar ve sektör",
    "title": "Sağlık Turizmi Nasıl Yapılır? Başlangıçtan Hasta Kabulüne Süreç",
    "h1": "Sağlık Turizmi Nasıl Yapılır? Başlangıçtan Hasta Kabulüne Süreç",
    "seoTitle": "Sağlık Turizmi Nasıl Yapılır? Başlangıçtan Hasta Kabulüne Süreç | Overseas Marketing",
    "metaDesc": "Sağlık Turizmi Nasıl Yapılır? Başlangıçtan Hasta Kabulüne Süreç. sağlık turizmi nasıl yapılır hakkında 2026 güncel mevzuatı, süreç analizleri, resmi başvuru kriterleri ve uzman stratejileri.",
    "primaryKeyword": "sağlık turizmi nasıl yapılır",
    "secondaryKeywords": [
      "sağlık turizmi yapmak",
      "sağlık turizmi yapmak istiyorum",
      "a dan z ye sağlık turizmi"
    ],
    "searchIntent": "Bilgilendirici",
    "funnel": "TOFU",
    "readTime": "6-8 dk okuma",
    "publishedDate": "2026",
    "author": "Overseas Medikal SEO Ekibi",
    "reviewer": "Sağlık Turizmi Mevzuat Masası",
    "quickAnswer": "Sağlık Turizmi Nasıl Yapılır? Başlangıçtan Hasta Kabulüne Süreç, uluslararası sağlık turizmi sektöründe faaliyet gösteren klinik, hastane, aracı kurum ve hekimler için kritik bir konudur. Bu rehber; sağlık turizmi nasıl yapılır konusundaki yasal gereklilikleri, uygulama adımlarını ve dijital hasta kazanımı dinamiklerini en güncel veriler ışığında sunar.",
    "sections": [
      {
        "heading": "Sağlık Turizmi Nasıl Yapılır? Başlangıçtan Hasta Kabulüne Süreç Genel Bakış ve Kapsamı",
        "subheading": "2026 Mevzuat ve Pazar Standartları",
        "paragraphs": [
          "Sağlık Turizmi Nasıl Yapılır? Başlangıçtan Hasta Kabulüne Süreç, sağlık turizmi ekosisteminde hem hizmet sunucuları (hastaneler ve klinikler) hem de hizmet arayan uluslararası hastalar açısından temel bir dinamiktir.",
          "Türkiye, sahip olduğu güçlü hekim kadrosu, modern teknolojik altyapısı ve akredite sağlık tesisleriyle sağlık turizmi nasıl yapılır alanında küresel ölçekte lider destinasyonlardan biridir. Bu süreçte doğru bilgilendirme ve şeffaf hasta iletişimi esastır."
        ],
        "bulletPoints": [
          "sağlık turizmi nasıl yapılır kapsamında sunulan hizmetlerin uluslararası standartlara (JCI, TEMOS, SKS) uygunluğu.",
          "Yabancı hasta adaylarının kendi ana dillerinde doğru bilgilendirilmesi ve E-E-A-T güven ilkeleri.",
          "Mevzuata uygun, kanıtsız garanti içermeyen profesyonel bilgilendirme ve şeffaf süreç yönetimi."
        ]
      },
      {
        "heading": "Süreç ve Uygulama Kriterleri",
        "paragraphs": [
          "Sağlık Turizmi Nasıl Yapılır? Başlangıçtan Hasta Kabulüne Süreç sürecinde kurumsal başarı elde etmek için operasyonel, hukuki ve dijital pazarlama adımlarının entegre biçimde yürütülmesi gerekir."
        ],
        "table": {
          "headers": [
            "Süreç Adımı",
            "Temel Gereksinim",
            "Beklenen Çıktı"
          ],
          "rows": [
            [
              "Stratejik Planlama",
              "Hedef pazar & branş analizi",
              "Doğru hasta profili belirleme"
            ],
            [
              "Yasal Uygunluk",
              "Sağlık Bakanlığı & ilgili mevzuat",
              "Yetkili ve güvenli hizmet sunumu"
            ],
            [
              "Dijital Entegrasyon",
              "Çok dilli web & CRM altyapısı",
              "Hızlı ve nitelikli hasta karşılama"
            ],
            [
              "Hasta Deneyimi",
              "Uçtan uca refakat & takip",
              "Yüksek hasta memnuniyeti ve tavsiye"
            ]
          ]
        },
        "callout": {
          "title": "Mevzuat ve Kalite Notu",
          "text": "Sağlık turizmi kapsamındaki tüm faaliyetler T.C. Sağlık Bakanlığı Sağlık Hizmetleri Genel Müdürlüğü ve ilgili resmî yönetmelik hükümleri doğrultusunda yürütülmelidir.",
          "type": "info"
        }
      }
    ],
    "faqs": [
      {
        "q": "Sağlık Turizmi Nasıl Yapılır? Başlangıçtan Hasta Kabulüne Süreç konusunda dikkat edilmesi gereken en önemli husus nedir?",
        "a": "En önemli husus, tüm süreçlerin T.C. Sağlık Bakanlığı mevzuatına, uluslararası hasta haklarına ve etik tanıtım kurallarına tam uyumlu olarak yürütülmesidir."
      },
      {
        "q": "sağlık turizmi nasıl yapılır ile ilgili resmi bilgilere nereden ulaşılabilir?",
        "a": "Sağlık Turizmi Daire Başkanlığı (shgmturizmdb.saglik.gov.tr) ve Türkiye'nin resmî sağlık portalı HealthTürkiye (healthturkiye.gov.tr) üzerinden doğrulanmış verilere ulaşılabilir."
      },
      {
        "q": "Bu alanda ajans desteği veya danışmanlık ne sağlar?",
        "a": "Doğru strateji, mevzuata uygun çok dilli dijital varlık yönetimi ve uluslararası hasta adaylarının güvenini kazanan sürdürülebilir bir büyüme altyapısı sağlar."
      }
    ],
    "officialSources": [
      {
        "title": "Sağlık Turizmi Daire Başkanlığı",
        "url": "https://shgmturizmdb.saglik.gov.tr/"
      },
      {
        "title": "HealthTürkiye ana sayfa",
        "url": "https://healthturkiye.gov.tr/tr/homepage"
      }
    ],
    "internalLinks": [
      {
        "title": "Sağlık Turizmi Nedir? Kapsamı, Türleri ve İşleyişi",
        "url": "/saglik-turizmi/nedir"
      },
      {
        "title": "Sağlık Turizmi Yapmak İsteyenler İçin Başlangıç Rehberi",
        "url": "/saglik-turizmi/baslangic-rehberi"
      },
      {
        "title": "A’dan Z’ye Sağlık Turizmi Rehberi",
        "url": "/saglik-turizmi/a-dan-zye-rehber"
      }
    ]
  },
  {
    "id": "K003",
    "slug": "saglik-turizmi-baslangic-rehberi",
    "url": "/saglik-turizmi/baslangic-rehberi",
    "category": "Temel kavramlar ve sektör",
    "title": "Sağlık Turizmi Yapmak İsteyenler İçin Başlangıç Rehberi",
    "h1": "Sağlık Turizmi Yapmak İsteyenler İçin Başlangıç Rehberi",
    "seoTitle": "Sağlık Turizmi Yapmak İsteyenler İçin Başlangıç Rehberi | Overseas Marketing",
    "metaDesc": "Sağlık Turizmi Yapmak İsteyenler İçin Başlangıç Rehberi. sağlık turizmi yapmak istiyorum hakkında 2026 güncel mevzuatı, süreç analizleri, resmi başvuru kriterleri ve uzman stratejileri.",
    "primaryKeyword": "sağlık turizmi yapmak istiyorum",
    "secondaryKeywords": [
      "sağlık turizmi yapmak",
      "sağlık turizmi için gerekli belgeler",
      "sağlık turizmi yapmak için gerekli şartlar"
    ],
    "searchIntent": "Bilgilendirici",
    "funnel": "MOFU",
    "readTime": "6-8 dk okuma",
    "publishedDate": "2026",
    "author": "Overseas Medikal SEO Ekibi",
    "reviewer": "Sağlık Turizmi Mevzuat Masası",
    "quickAnswer": "Sağlık turizmine başlamak isteyen klinik ve hekimlerin izlemesi gereken sıralı yol haritası; yetki belgesi şartlarını sağlamak, hedef branş ve ülke odağını belirlemek, çok dilli landing page ve WhatsApp CRM sistemini kurmak ve Ticaret Bakanlığı teşviklerinden yararlanmaktır.",
    "sections": [
      {
        "heading": "Kuruluş Türüne Göre Sıralı Başlangıç Adımları",
        "subheading": "Muayenehane, Klinik ve Hastaneler İçin Yol Haritası",
        "paragraphs": [
          "Sağlık turizmine giriş yaparken en sık yapılan hata doğrudan reklama bütçe ayırmaktır. Oysa operasyonel hazırlık ve mevzuat gereksinimleri tamamlanmadan gelen yabancı hasta adayları dönüştürülemez.",
          "İlk adım yasal yetkilendirmedir: Muayenehane veya poliklinikler en az iki dilde B2/C1 personeli istihdam etmeli, uluslararası hasta birimini tescil ettirmeli ve Sağlık Bakanlığı yetki belgesini almalıdır."
        ],
        "bulletPoints": [
          "Adım 1: Sağlık Bakanlığı Uluslararası Sağlık Turizmi Yetki Belgesi Başvurusu.",
          "Adım 2: İngiltere, Almanya veya Körfez ülkeleri arasından branşa uygun birincil hedef pazarın seçimi.",
          "Adım 3: Yabancı hastanın ana dilinde güven veren, hekim otoritesini (E-E-A-T) öne çıkaran web sitesi.",
          "Adım 4: Gece ve hafta sonu gelen lead’leri kaybetmeyen WhatsApp & CRM takip sistemi kurulumu.",
          "Adım 5: Ticaret Bakanlığı 5448 sayılı Döviz Kazandırıcı Hizmet Teşviklerine başvuru."
        ]
      },
      {
        "heading": "Kuruluş Türlerine Göre Karar Matrisi",
        "subheading": "Hangi Yapı Hangi İhtiyaçlarla Başlamalı?",
        "paragraphs": [
          "Kuruluşunuzun ölçeğine göre başlangıç bütçesi, personel ihtiyacı ve yetkilendirme modeli değişiklik gösterir:"
        ],
        "table": {
          "headers": [
            "Kuruluş Türü",
            "Zorunlu Asgari Şart",
            "Önerilen İlk Pazar",
            "Kritik Başarı Faktörü"
          ],
          "rows": [
            [
              "Muayenehane / Hekim",
              "Yetki belgesi veya yetkili aracı kurum protokolü",
              "İngiltere / Avrupa (Niş branş)",
              "Doktor marka otoritesi & vaka sunumu"
            ],
            [
              "Diş / Saç Kliniği",
              "Klinik yetki belgesi, 2 dilde hasta danışmanı",
              "İngiltere / İrlanda / Almanya",
              "Hızlı WhatsApp karşılama & şeffaf fiyat"
            ],
            [
              "A Plus Hastane",
              "JCI/TEMOS akreditasyonu, 7/24 çağrı merkezi",
              "Balkanlar / Körfez / Avrupa",
              "Kompleks cerrahi branş gücü & sigorta anlaşmaları"
            ],
            [
              "Aracı Kuruluş",
              "TÜRSAB A grubu belge & en az 3 hastane protokolü",
              "Tüm hedef ülkeler",
              "B2B acente ağı ve kapsamlı refakat paketi"
            ]
          ]
        }
      }
    ],
    "faqs": [
      {
        "q": "Sağlık Turizmi Yapmak İsteyenler İçin Başlangıç Rehberi konusunda dikkat edilmesi gereken en önemli husus nedir?",
        "a": "En önemli husus, tüm süreçlerin T.C. Sağlık Bakanlığı mevzuatına, uluslararası hasta haklarına ve etik tanıtım kurallarına tam uyumlu olarak yürütülmesidir."
      },
      {
        "q": "sağlık turizmi yapmak istiyorum ile ilgili resmi bilgilere nereden ulaşılabilir?",
        "a": "Sağlık Turizmi Daire Başkanlığı (shgmturizmdb.saglik.gov.tr) ve Türkiye'nin resmî sağlık portalı HealthTürkiye (healthturkiye.gov.tr) üzerinden doğrulanmış verilere ulaşılabilir."
      },
      {
        "q": "Bu alanda ajans desteği veya danışmanlık ne sağlar?",
        "a": "Doğru strateji, mevzuata uygun çok dilli dijital varlık yönetimi ve uluslararası hasta adaylarının güvenini kazanan sürdürülebilir bir büyüme altyapısı sağlar."
      }
    ],
    "officialSources": [
      {
        "title": "Sağlık Turizmi Daire Başkanlığı",
        "url": "https://shgmturizmdb.saglik.gov.tr/"
      },
      {
        "title": "HealthTürkiye ana sayfa",
        "url": "https://healthturkiye.gov.tr/tr/homepage"
      }
    ],
    "internalLinks": [
      {
        "title": "Sağlık Turizmi Nedir? Kapsamı, Türleri ve İşleyişi",
        "url": "/saglik-turizmi/nedir"
      },
      {
        "title": "Sağlık Turizmi Nasıl Yapılır? Başlangıçtan Hasta Kabulüne Süreç",
        "url": "/saglik-turizmi/nasil-yapilir"
      },
      {
        "title": "A’dan Z’ye Sağlık Turizmi Rehberi",
        "url": "/saglik-turizmi/a-dan-zye-rehber"
      }
    ]
  },
  {
    "id": "K004",
    "slug": "saglik-turizmi-a-dan-zye-rehber",
    "url": "/saglik-turizmi/a-dan-zye-rehber",
    "category": "Temel kavramlar ve sektör",
    "title": "A’dan Z’ye Sağlık Turizmi Rehberi",
    "h1": "A’dan Z’ye Sağlık Turizmi Rehberi",
    "seoTitle": "A’dan Z’ye Sağlık Turizmi Rehberi | Overseas Marketing",
    "metaDesc": "A’dan Z’ye Sağlık Turizmi Rehberi. a dan z ye sağlık turizmi hakkında 2026 güncel mevzuatı, süreç analizleri, resmi başvuru kriterleri ve uzman stratejileri.",
    "primaryKeyword": "a dan z ye sağlık turizmi",
    "secondaryKeywords": [
      "sağlık turizmi nedir",
      "sağlık turizmi nasıl yapılır",
      "medikal sağlık turizmi",
      "dental sağlık turizmi"
    ],
    "searchIntent": "Bilgilendirici",
    "funnel": "TOFU",
    "readTime": "6-8 dk okuma",
    "publishedDate": "2026",
    "author": "Overseas Medikal SEO Ekibi",
    "reviewer": "Sağlık Turizmi Mevzuat Masası",
    "quickAnswer": "A’dan Z’ye Sağlık Turizmi Rehberi, uluslararası sağlık turizmi sektöründe faaliyet gösteren klinik, hastane, aracı kurum ve hekimler için kritik bir konudur. Bu rehber; a dan z ye sağlık turizmi konusundaki yasal gereklilikleri, uygulama adımlarını ve dijital hasta kazanımı dinamiklerini en güncel veriler ışığında sunar.",
    "sections": [
      {
        "heading": "A’dan Z’ye Sağlık Turizmi Rehberi Genel Bakış ve Kapsamı",
        "subheading": "2026 Mevzuat ve Pazar Standartları",
        "paragraphs": [
          "A’dan Z’ye Sağlık Turizmi Rehberi, sağlık turizmi ekosisteminde hem hizmet sunucuları (hastaneler ve klinikler) hem de hizmet arayan uluslararası hastalar açısından temel bir dinamiktir.",
          "Türkiye, sahip olduğu güçlü hekim kadrosu, modern teknolojik altyapısı ve akredite sağlık tesisleriyle a dan z ye sağlık turizmi alanında küresel ölçekte lider destinasyonlardan biridir. Bu süreçte doğru bilgilendirme ve şeffaf hasta iletişimi esastır."
        ],
        "bulletPoints": [
          "a dan z ye sağlık turizmi kapsamında sunulan hizmetlerin uluslararası standartlara (JCI, TEMOS, SKS) uygunluğu.",
          "Yabancı hasta adaylarının kendi ana dillerinde doğru bilgilendirilmesi ve E-E-A-T güven ilkeleri.",
          "Mevzuata uygun, kanıtsız garanti içermeyen profesyonel bilgilendirme ve şeffaf süreç yönetimi."
        ]
      },
      {
        "heading": "Süreç ve Uygulama Kriterleri",
        "paragraphs": [
          "A’dan Z’ye Sağlık Turizmi Rehberi sürecinde kurumsal başarı elde etmek için operasyonel, hukuki ve dijital pazarlama adımlarının entegre biçimde yürütülmesi gerekir."
        ],
        "table": {
          "headers": [
            "Süreç Adımı",
            "Temel Gereksinim",
            "Beklenen Çıktı"
          ],
          "rows": [
            [
              "Stratejik Planlama",
              "Hedef pazar & branş analizi",
              "Doğru hasta profili belirleme"
            ],
            [
              "Yasal Uygunluk",
              "Sağlık Bakanlığı & ilgili mevzuat",
              "Yetkili ve güvenli hizmet sunumu"
            ],
            [
              "Dijital Entegrasyon",
              "Çok dilli web & CRM altyapısı",
              "Hızlı ve nitelikli hasta karşılama"
            ],
            [
              "Hasta Deneyimi",
              "Uçtan uca refakat & takip",
              "Yüksek hasta memnuniyeti ve tavsiye"
            ]
          ]
        },
        "callout": {
          "title": "Mevzuat ve Kalite Notu",
          "text": "Sağlık turizmi kapsamındaki tüm faaliyetler T.C. Sağlık Bakanlığı Sağlık Hizmetleri Genel Müdürlüğü ve ilgili resmî yönetmelik hükümleri doğrultusunda yürütülmelidir.",
          "type": "info"
        }
      }
    ],
    "faqs": [
      {
        "q": "A’dan Z’ye Sağlık Turizmi Rehberi konusunda dikkat edilmesi gereken en önemli husus nedir?",
        "a": "En önemli husus, tüm süreçlerin T.C. Sağlık Bakanlığı mevzuatına, uluslararası hasta haklarına ve etik tanıtım kurallarına tam uyumlu olarak yürütülmesidir."
      },
      {
        "q": "a dan z ye sağlık turizmi ile ilgili resmi bilgilere nereden ulaşılabilir?",
        "a": "Sağlık Turizmi Daire Başkanlığı (shgmturizmdb.saglik.gov.tr) ve Türkiye'nin resmî sağlık portalı HealthTürkiye (healthturkiye.gov.tr) üzerinden doğrulanmış verilere ulaşılabilir."
      },
      {
        "q": "Bu alanda ajans desteği veya danışmanlık ne sağlar?",
        "a": "Doğru strateji, mevzuata uygun çok dilli dijital varlık yönetimi ve uluslararası hasta adaylarının güvenini kazanan sürdürülebilir bir büyüme altyapısı sağlar."
      }
    ],
    "officialSources": [
      {
        "title": "Sağlık Turizmi Daire Başkanlığı",
        "url": "https://shgmturizmdb.saglik.gov.tr/"
      },
      {
        "title": "HealthTürkiye ana sayfa",
        "url": "https://healthturkiye.gov.tr/tr/homepage"
      }
    ],
    "internalLinks": [
      {
        "title": "Sağlık Turizmi Nedir? Kapsamı, Türleri ve İşleyişi",
        "url": "/saglik-turizmi/nedir"
      },
      {
        "title": "Sağlık Turizmi Nasıl Yapılır? Başlangıçtan Hasta Kabulüne Süreç",
        "url": "/saglik-turizmi/nasil-yapilir"
      },
      {
        "title": "Sağlık Turizmi Yapmak İsteyenler İçin Başlangıç Rehberi",
        "url": "/saglik-turizmi/baslangic-rehberi"
      }
    ]
  },
  {
    "id": "K005",
    "slug": "saglik-turizmi-cesitleri",
    "url": "/saglik-turizmi/cesitleri",
    "category": "Temel kavramlar ve sektör",
    "title": "Sağlık Turizmi Çeşitleri Nelerdir?",
    "h1": "Sağlık Turizmi Çeşitleri Nelerdir?",
    "seoTitle": "Sağlık Turizmi Çeşitleri Nelerdir? | Overseas Marketing",
    "metaDesc": "Sağlık Turizmi Çeşitleri Nelerdir?. sağlık turizmi çeşitleri hakkında 2026 güncel mevzuatı, süreç analizleri, resmi başvuru kriterleri ve uzman stratejileri.",
    "primaryKeyword": "sağlık turizmi çeşitleri",
    "secondaryKeywords": [
      "medikal sağlık turizmi",
      "dental sağlık turizmi",
      "sağlık turizmi ve termal turizm"
    ],
    "searchIntent": "Bilgilendirici",
    "funnel": "TOFU",
    "readTime": "6-8 dk okuma",
    "publishedDate": "2026",
    "author": "Overseas Medikal SEO Ekibi",
    "reviewer": "Sağlık Turizmi Mevzuat Masası",
    "quickAnswer": "Sağlık Turizmi Çeşitleri Nelerdir?, uluslararası sağlık turizmi sektöründe faaliyet gösteren klinik, hastane, aracı kurum ve hekimler için kritik bir konudur. Bu rehber; sağlık turizmi çeşitleri konusundaki yasal gereklilikleri, uygulama adımlarını ve dijital hasta kazanımı dinamiklerini en güncel veriler ışığında sunar.",
    "sections": [
      {
        "heading": "Sağlık Turizmi Çeşitleri Nelerdir? Genel Bakış ve Kapsamı",
        "subheading": "2026 Mevzuat ve Pazar Standartları",
        "paragraphs": [
          "Sağlık Turizmi Çeşitleri Nelerdir?, sağlık turizmi ekosisteminde hem hizmet sunucuları (hastaneler ve klinikler) hem de hizmet arayan uluslararası hastalar açısından temel bir dinamiktir.",
          "Türkiye, sahip olduğu güçlü hekim kadrosu, modern teknolojik altyapısı ve akredite sağlık tesisleriyle sağlık turizmi çeşitleri alanında küresel ölçekte lider destinasyonlardan biridir. Bu süreçte doğru bilgilendirme ve şeffaf hasta iletişimi esastır."
        ],
        "bulletPoints": [
          "sağlık turizmi çeşitleri kapsamında sunulan hizmetlerin uluslararası standartlara (JCI, TEMOS, SKS) uygunluğu.",
          "Yabancı hasta adaylarının kendi ana dillerinde doğru bilgilendirilmesi ve E-E-A-T güven ilkeleri.",
          "Mevzuata uygun, kanıtsız garanti içermeyen profesyonel bilgilendirme ve şeffaf süreç yönetimi."
        ]
      },
      {
        "heading": "Süreç ve Uygulama Kriterleri",
        "paragraphs": [
          "Sağlık Turizmi Çeşitleri Nelerdir? sürecinde kurumsal başarı elde etmek için operasyonel, hukuki ve dijital pazarlama adımlarının entegre biçimde yürütülmesi gerekir."
        ],
        "table": {
          "headers": [
            "Süreç Adımı",
            "Temel Gereksinim",
            "Beklenen Çıktı"
          ],
          "rows": [
            [
              "Stratejik Planlama",
              "Hedef pazar & branş analizi",
              "Doğru hasta profili belirleme"
            ],
            [
              "Yasal Uygunluk",
              "Sağlık Bakanlığı & ilgili mevzuat",
              "Yetkili ve güvenli hizmet sunumu"
            ],
            [
              "Dijital Entegrasyon",
              "Çok dilli web & CRM altyapısı",
              "Hızlı ve nitelikli hasta karşılama"
            ],
            [
              "Hasta Deneyimi",
              "Uçtan uca refakat & takip",
              "Yüksek hasta memnuniyeti ve tavsiye"
            ]
          ]
        },
        "callout": {
          "title": "Mevzuat ve Kalite Notu",
          "text": "Sağlık turizmi kapsamındaki tüm faaliyetler T.C. Sağlık Bakanlığı Sağlık Hizmetleri Genel Müdürlüğü ve ilgili resmî yönetmelik hükümleri doğrultusunda yürütülmelidir.",
          "type": "info"
        }
      }
    ],
    "faqs": [
      {
        "q": "Sağlık Turizmi Çeşitleri Nelerdir? konusunda dikkat edilmesi gereken en önemli husus nedir?",
        "a": "En önemli husus, tüm süreçlerin T.C. Sağlık Bakanlığı mevzuatına, uluslararası hasta haklarına ve etik tanıtım kurallarına tam uyumlu olarak yürütülmesidir."
      },
      {
        "q": "sağlık turizmi çeşitleri ile ilgili resmi bilgilere nereden ulaşılabilir?",
        "a": "Sağlık Turizmi Daire Başkanlığı (shgmturizmdb.saglik.gov.tr) ve Türkiye'nin resmî sağlık portalı HealthTürkiye (healthturkiye.gov.tr) üzerinden doğrulanmış verilere ulaşılabilir."
      },
      {
        "q": "Bu alanda ajans desteği veya danışmanlık ne sağlar?",
        "a": "Doğru strateji, mevzuata uygun çok dilli dijital varlık yönetimi ve uluslararası hasta adaylarının güvenini kazanan sürdürülebilir bir büyüme altyapısı sağlar."
      }
    ],
    "officialSources": [
      {
        "title": "Sağlık Turizmi Daire Başkanlığı",
        "url": "https://shgmturizmdb.saglik.gov.tr/"
      },
      {
        "title": "HealthTürkiye ana sayfa",
        "url": "https://healthturkiye.gov.tr/tr/homepage"
      }
    ],
    "internalLinks": [
      {
        "title": "Sağlık Turizmi Nedir? Kapsamı, Türleri ve İşleyişi",
        "url": "/saglik-turizmi/nedir"
      },
      {
        "title": "Sağlık Turizmi Nasıl Yapılır? Başlangıçtan Hasta Kabulüne Süreç",
        "url": "/saglik-turizmi/nasil-yapilir"
      },
      {
        "title": "Sağlık Turizmi Yapmak İsteyenler İçin Başlangıç Rehberi",
        "url": "/saglik-turizmi/baslangic-rehberi"
      }
    ]
  },
  {
    "id": "K006",
    "slug": "saglik-turizmi-medikal",
    "url": "/saglik-turizmi/medikal",
    "category": "Temel kavramlar ve sektör",
    "title": "Medikal Sağlık Turizmi Nedir? Hizmet Alanları ve Süreç",
    "h1": "Medikal Sağlık Turizmi Nedir? Hizmet Alanları ve Süreç",
    "seoTitle": "Medikal Sağlık Turizmi Nedir? Hizmet Alanları ve Süreç | Overseas Marketing",
    "metaDesc": "Medikal Sağlık Turizmi Nedir? Hizmet Alanları ve Süreç. medikal sağlık turizmi hakkında 2026 güncel mevzuatı, süreç analizleri, resmi başvuru kriterleri ve uzman stratejileri.",
    "primaryKeyword": "medikal sağlık turizmi",
    "secondaryKeywords": [
      "sağlık turizmi çeşitleri",
      "sağlık turizmi nasıl yapılır",
      "sağlık turizmi fiyat listesi"
    ],
    "searchIntent": "Bilgilendirici",
    "funnel": "MOFU",
    "readTime": "6-8 dk okuma",
    "publishedDate": "2026",
    "author": "Overseas Medikal SEO Ekibi",
    "reviewer": "Sağlık Turizmi Mevzuat Masası",
    "quickAnswer": "Medikal Sağlık Turizmi Nedir? Hizmet Alanları ve Süreç, uluslararası sağlık turizmi sektöründe faaliyet gösteren klinik, hastane, aracı kurum ve hekimler için kritik bir konudur. Bu rehber; medikal sağlık turizmi konusundaki yasal gereklilikleri, uygulama adımlarını ve dijital hasta kazanımı dinamiklerini en güncel veriler ışığında sunar.",
    "sections": [
      {
        "heading": "Medikal Sağlık Turizmi Nedir? Hizmet Alanları ve Süreç Genel Bakış ve Kapsamı",
        "subheading": "2026 Mevzuat ve Pazar Standartları",
        "paragraphs": [
          "Medikal Sağlık Turizmi Nedir? Hizmet Alanları ve Süreç, sağlık turizmi ekosisteminde hem hizmet sunucuları (hastaneler ve klinikler) hem de hizmet arayan uluslararası hastalar açısından temel bir dinamiktir.",
          "Türkiye, sahip olduğu güçlü hekim kadrosu, modern teknolojik altyapısı ve akredite sağlık tesisleriyle medikal sağlık turizmi alanında küresel ölçekte lider destinasyonlardan biridir. Bu süreçte doğru bilgilendirme ve şeffaf hasta iletişimi esastır."
        ],
        "bulletPoints": [
          "medikal sağlık turizmi kapsamında sunulan hizmetlerin uluslararası standartlara (JCI, TEMOS, SKS) uygunluğu.",
          "Yabancı hasta adaylarının kendi ana dillerinde doğru bilgilendirilmesi ve E-E-A-T güven ilkeleri.",
          "Mevzuata uygun, kanıtsız garanti içermeyen profesyonel bilgilendirme ve şeffaf süreç yönetimi."
        ]
      },
      {
        "heading": "Süreç ve Uygulama Kriterleri",
        "paragraphs": [
          "Medikal Sağlık Turizmi Nedir? Hizmet Alanları ve Süreç sürecinde kurumsal başarı elde etmek için operasyonel, hukuki ve dijital pazarlama adımlarının entegre biçimde yürütülmesi gerekir."
        ],
        "table": {
          "headers": [
            "Süreç Adımı",
            "Temel Gereksinim",
            "Beklenen Çıktı"
          ],
          "rows": [
            [
              "Stratejik Planlama",
              "Hedef pazar & branş analizi",
              "Doğru hasta profili belirleme"
            ],
            [
              "Yasal Uygunluk",
              "Sağlık Bakanlığı & ilgili mevzuat",
              "Yetkili ve güvenli hizmet sunumu"
            ],
            [
              "Dijital Entegrasyon",
              "Çok dilli web & CRM altyapısı",
              "Hızlı ve nitelikli hasta karşılama"
            ],
            [
              "Hasta Deneyimi",
              "Uçtan uca refakat & takip",
              "Yüksek hasta memnuniyeti ve tavsiye"
            ]
          ]
        },
        "callout": {
          "title": "Mevzuat ve Kalite Notu",
          "text": "Sağlık turizmi kapsamındaki tüm faaliyetler T.C. Sağlık Bakanlığı Sağlık Hizmetleri Genel Müdürlüğü ve ilgili resmî yönetmelik hükümleri doğrultusunda yürütülmelidir.",
          "type": "info"
        }
      }
    ],
    "faqs": [
      {
        "q": "Medikal Sağlık Turizmi Nedir? Hizmet Alanları ve Süreç konusunda dikkat edilmesi gereken en önemli husus nedir?",
        "a": "En önemli husus, tüm süreçlerin T.C. Sağlık Bakanlığı mevzuatına, uluslararası hasta haklarına ve etik tanıtım kurallarına tam uyumlu olarak yürütülmesidir."
      },
      {
        "q": "medikal sağlık turizmi ile ilgili resmi bilgilere nereden ulaşılabilir?",
        "a": "Sağlık Turizmi Daire Başkanlığı (shgmturizmdb.saglik.gov.tr) ve Türkiye'nin resmî sağlık portalı HealthTürkiye (healthturkiye.gov.tr) üzerinden doğrulanmış verilere ulaşılabilir."
      },
      {
        "q": "Bu alanda ajans desteği veya danışmanlık ne sağlar?",
        "a": "Doğru strateji, mevzuata uygun çok dilli dijital varlık yönetimi ve uluslararası hasta adaylarının güvenini kazanan sürdürülebilir bir büyüme altyapısı sağlar."
      }
    ],
    "officialSources": [
      {
        "title": "Sağlık Turizmi Daire Başkanlığı",
        "url": "https://shgmturizmdb.saglik.gov.tr/"
      },
      {
        "title": "HealthTürkiye ana sayfa",
        "url": "https://healthturkiye.gov.tr/tr/homepage"
      }
    ],
    "internalLinks": [
      {
        "title": "Sağlık Turizmi Nedir? Kapsamı, Türleri ve İşleyişi",
        "url": "/saglik-turizmi/nedir"
      },
      {
        "title": "Sağlık Turizmi Nasıl Yapılır? Başlangıçtan Hasta Kabulüne Süreç",
        "url": "/saglik-turizmi/nasil-yapilir"
      },
      {
        "title": "Sağlık Turizmi Yapmak İsteyenler İçin Başlangıç Rehberi",
        "url": "/saglik-turizmi/baslangic-rehberi"
      }
    ]
  },
  {
    "id": "K007",
    "slug": "saglik-turizmi-dental",
    "url": "/saglik-turizmi/dental",
    "category": "Temel kavramlar ve sektör",
    "title": "Dental Sağlık Turizmi Nedir? Türkiye’de Tedavi Süreci",
    "h1": "Dental Sağlık Turizmi Nedir? Türkiye’de Tedavi Süreci",
    "seoTitle": "Dental Sağlık Turizmi Nedir? Türkiye’de Tedavi Süreci | Overseas Marketing",
    "metaDesc": "Dental Sağlık Turizmi Nedir? Türkiye’de Tedavi Süreci. dental sağlık turizmi hakkında 2026 güncel mevzuatı, süreç analizleri, resmi başvuru kriterleri ve uzman stratejileri.",
    "primaryKeyword": "dental sağlık turizmi",
    "secondaryKeywords": [
      "diş sağlık turizmi",
      "sağlık turizmi diş hekimliği",
      "sağlık turizmi yapan diş klinikleri"
    ],
    "searchIntent": "Bilgilendirici",
    "funnel": "MOFU",
    "readTime": "6-8 dk okuma",
    "publishedDate": "2026",
    "author": "Overseas Medikal SEO Ekibi",
    "reviewer": "Sağlık Turizmi Mevzuat Masası",
    "quickAnswer": "Dental Sağlık Turizmi Nedir? Türkiye’de Tedavi Süreci, uluslararası sağlık turizmi sektöründe faaliyet gösteren klinik, hastane, aracı kurum ve hekimler için kritik bir konudur. Bu rehber; dental sağlık turizmi konusundaki yasal gereklilikleri, uygulama adımlarını ve dijital hasta kazanımı dinamiklerini en güncel veriler ışığında sunar.",
    "sections": [
      {
        "heading": "Dental Sağlık Turizmi Nedir? Türkiye’de Tedavi Süreci Genel Bakış ve Kapsamı",
        "subheading": "2026 Mevzuat ve Pazar Standartları",
        "paragraphs": [
          "Dental Sağlık Turizmi Nedir? Türkiye’de Tedavi Süreci, sağlık turizmi ekosisteminde hem hizmet sunucuları (hastaneler ve klinikler) hem de hizmet arayan uluslararası hastalar açısından temel bir dinamiktir.",
          "Türkiye, sahip olduğu güçlü hekim kadrosu, modern teknolojik altyapısı ve akredite sağlık tesisleriyle dental sağlık turizmi alanında küresel ölçekte lider destinasyonlardan biridir. Bu süreçte doğru bilgilendirme ve şeffaf hasta iletişimi esastır."
        ],
        "bulletPoints": [
          "dental sağlık turizmi kapsamında sunulan hizmetlerin uluslararası standartlara (JCI, TEMOS, SKS) uygunluğu.",
          "Yabancı hasta adaylarının kendi ana dillerinde doğru bilgilendirilmesi ve E-E-A-T güven ilkeleri.",
          "Mevzuata uygun, kanıtsız garanti içermeyen profesyonel bilgilendirme ve şeffaf süreç yönetimi."
        ]
      },
      {
        "heading": "Süreç ve Uygulama Kriterleri",
        "paragraphs": [
          "Dental Sağlık Turizmi Nedir? Türkiye’de Tedavi Süreci sürecinde kurumsal başarı elde etmek için operasyonel, hukuki ve dijital pazarlama adımlarının entegre biçimde yürütülmesi gerekir."
        ],
        "table": {
          "headers": [
            "Süreç Adımı",
            "Temel Gereksinim",
            "Beklenen Çıktı"
          ],
          "rows": [
            [
              "Stratejik Planlama",
              "Hedef pazar & branş analizi",
              "Doğru hasta profili belirleme"
            ],
            [
              "Yasal Uygunluk",
              "Sağlık Bakanlığı & ilgili mevzuat",
              "Yetkili ve güvenli hizmet sunumu"
            ],
            [
              "Dijital Entegrasyon",
              "Çok dilli web & CRM altyapısı",
              "Hızlı ve nitelikli hasta karşılama"
            ],
            [
              "Hasta Deneyimi",
              "Uçtan uca refakat & takip",
              "Yüksek hasta memnuniyeti ve tavsiye"
            ]
          ]
        },
        "callout": {
          "title": "Mevzuat ve Kalite Notu",
          "text": "Sağlık turizmi kapsamındaki tüm faaliyetler T.C. Sağlık Bakanlığı Sağlık Hizmetleri Genel Müdürlüğü ve ilgili resmî yönetmelik hükümleri doğrultusunda yürütülmelidir.",
          "type": "info"
        }
      }
    ],
    "faqs": [
      {
        "q": "Dental Sağlık Turizmi Nedir? Türkiye’de Tedavi Süreci konusunda dikkat edilmesi gereken en önemli husus nedir?",
        "a": "En önemli husus, tüm süreçlerin T.C. Sağlık Bakanlığı mevzuatına, uluslararası hasta haklarına ve etik tanıtım kurallarına tam uyumlu olarak yürütülmesidir."
      },
      {
        "q": "dental sağlık turizmi ile ilgili resmi bilgilere nereden ulaşılabilir?",
        "a": "Sağlık Turizmi Daire Başkanlığı (shgmturizmdb.saglik.gov.tr) ve Türkiye'nin resmî sağlık portalı HealthTürkiye (healthturkiye.gov.tr) üzerinden doğrulanmış verilere ulaşılabilir."
      },
      {
        "q": "Bu alanda ajans desteği veya danışmanlık ne sağlar?",
        "a": "Doğru strateji, mevzuata uygun çok dilli dijital varlık yönetimi ve uluslararası hasta adaylarının güvenini kazanan sürdürülebilir bir büyüme altyapısı sağlar."
      }
    ],
    "officialSources": [
      {
        "title": "Sağlık Turizmi Daire Başkanlığı",
        "url": "https://shgmturizmdb.saglik.gov.tr/"
      },
      {
        "title": "HealthTürkiye ana sayfa",
        "url": "https://healthturkiye.gov.tr/tr/homepage"
      }
    ],
    "internalLinks": [
      {
        "title": "Sağlık Turizmi Nedir? Kapsamı, Türleri ve İşleyişi",
        "url": "/saglik-turizmi/nedir"
      },
      {
        "title": "Sağlık Turizmi Nasıl Yapılır? Başlangıçtan Hasta Kabulüne Süreç",
        "url": "/saglik-turizmi/nasil-yapilir"
      },
      {
        "title": "Sağlık Turizmi Yapmak İsteyenler İçin Başlangıç Rehberi",
        "url": "/saglik-turizmi/baslangic-rehberi"
      }
    ]
  },
  {
    "id": "K008",
    "slug": "saglik-turizmi-dis-saglik-turizmi",
    "url": "/saglik-turizmi/dis-saglik-turizmi",
    "category": "Temel kavramlar ve sektör",
    "title": "Diş Sağlık Turizmi İçin Hasta Yolculuğu Rehberi",
    "h1": "Diş Sağlık Turizmi İçin Hasta Yolculuğu Rehberi",
    "seoTitle": "Diş Sağlık Turizmi İçin Hasta Yolculuğu Rehberi | Overseas Marketing",
    "metaDesc": "Diş Sağlık Turizmi İçin Hasta Yolculuğu Rehberi. diş sağlık turizmi hakkında 2026 güncel mevzuatı, süreç analizleri, resmi başvuru kriterleri ve uzman stratejileri.",
    "primaryKeyword": "diş sağlık turizmi",
    "secondaryKeywords": [
      "dental sağlık turizmi",
      "sağlık turizmi diş hekimliği",
      "sağlık turizmi fiyat listesi"
    ],
    "searchIntent": "Bilgilendirici",
    "funnel": "MOFU",
    "readTime": "6-8 dk okuma",
    "publishedDate": "2026",
    "author": "Overseas Medikal SEO Ekibi",
    "reviewer": "Sağlık Turizmi Mevzuat Masası",
    "quickAnswer": "Diş Sağlık Turizmi İçin Hasta Yolculuğu Rehberi, uluslararası sağlık turizmi sektöründe faaliyet gösteren klinik, hastane, aracı kurum ve hekimler için kritik bir konudur. Bu rehber; diş sağlık turizmi konusundaki yasal gereklilikleri, uygulama adımlarını ve dijital hasta kazanımı dinamiklerini en güncel veriler ışığında sunar.",
    "sections": [
      {
        "heading": "Diş Sağlık Turizmi İçin Hasta Yolculuğu Rehberi Genel Bakış ve Kapsamı",
        "subheading": "2026 Mevzuat ve Pazar Standartları",
        "paragraphs": [
          "Diş Sağlık Turizmi İçin Hasta Yolculuğu Rehberi, sağlık turizmi ekosisteminde hem hizmet sunucuları (hastaneler ve klinikler) hem de hizmet arayan uluslararası hastalar açısından temel bir dinamiktir.",
          "Türkiye, sahip olduğu güçlü hekim kadrosu, modern teknolojik altyapısı ve akredite sağlık tesisleriyle diş sağlık turizmi alanında küresel ölçekte lider destinasyonlardan biridir. Bu süreçte doğru bilgilendirme ve şeffaf hasta iletişimi esastır."
        ],
        "bulletPoints": [
          "diş sağlık turizmi kapsamında sunulan hizmetlerin uluslararası standartlara (JCI, TEMOS, SKS) uygunluğu.",
          "Yabancı hasta adaylarının kendi ana dillerinde doğru bilgilendirilmesi ve E-E-A-T güven ilkeleri.",
          "Mevzuata uygun, kanıtsız garanti içermeyen profesyonel bilgilendirme ve şeffaf süreç yönetimi."
        ]
      },
      {
        "heading": "Süreç ve Uygulama Kriterleri",
        "paragraphs": [
          "Diş Sağlık Turizmi İçin Hasta Yolculuğu Rehberi sürecinde kurumsal başarı elde etmek için operasyonel, hukuki ve dijital pazarlama adımlarının entegre biçimde yürütülmesi gerekir."
        ],
        "table": {
          "headers": [
            "Süreç Adımı",
            "Temel Gereksinim",
            "Beklenen Çıktı"
          ],
          "rows": [
            [
              "Stratejik Planlama",
              "Hedef pazar & branş analizi",
              "Doğru hasta profili belirleme"
            ],
            [
              "Yasal Uygunluk",
              "Sağlık Bakanlığı & ilgili mevzuat",
              "Yetkili ve güvenli hizmet sunumu"
            ],
            [
              "Dijital Entegrasyon",
              "Çok dilli web & CRM altyapısı",
              "Hızlı ve nitelikli hasta karşılama"
            ],
            [
              "Hasta Deneyimi",
              "Uçtan uca refakat & takip",
              "Yüksek hasta memnuniyeti ve tavsiye"
            ]
          ]
        },
        "callout": {
          "title": "Mevzuat ve Kalite Notu",
          "text": "Sağlık turizmi kapsamındaki tüm faaliyetler T.C. Sağlık Bakanlığı Sağlık Hizmetleri Genel Müdürlüğü ve ilgili resmî yönetmelik hükümleri doğrultusunda yürütülmelidir.",
          "type": "info"
        }
      }
    ],
    "faqs": [
      {
        "q": "Diş Sağlık Turizmi İçin Hasta Yolculuğu Rehberi konusunda dikkat edilmesi gereken en önemli husus nedir?",
        "a": "En önemli husus, tüm süreçlerin T.C. Sağlık Bakanlığı mevzuatına, uluslararası hasta haklarına ve etik tanıtım kurallarına tam uyumlu olarak yürütülmesidir."
      },
      {
        "q": "diş sağlık turizmi ile ilgili resmi bilgilere nereden ulaşılabilir?",
        "a": "Sağlık Turizmi Daire Başkanlığı (shgmturizmdb.saglik.gov.tr) ve Türkiye'nin resmî sağlık portalı HealthTürkiye (healthturkiye.gov.tr) üzerinden doğrulanmış verilere ulaşılabilir."
      },
      {
        "q": "Bu alanda ajans desteği veya danışmanlık ne sağlar?",
        "a": "Doğru strateji, mevzuata uygun çok dilli dijital varlık yönetimi ve uluslararası hasta adaylarının güvenini kazanan sürdürülebilir bir büyüme altyapısı sağlar."
      }
    ],
    "officialSources": [
      {
        "title": "Sağlık Turizmi Daire Başkanlığı",
        "url": "https://shgmturizmdb.saglik.gov.tr/"
      },
      {
        "title": "HealthTürkiye ana sayfa",
        "url": "https://healthturkiye.gov.tr/tr/homepage"
      }
    ],
    "internalLinks": [
      {
        "title": "Sağlık Turizmi Nedir? Kapsamı, Türleri ve İşleyişi",
        "url": "/saglik-turizmi/nedir"
      },
      {
        "title": "Sağlık Turizmi Nasıl Yapılır? Başlangıçtan Hasta Kabulüne Süreç",
        "url": "/saglik-turizmi/nasil-yapilir"
      },
      {
        "title": "Sağlık Turizmi Yapmak İsteyenler İçin Başlangıç Rehberi",
        "url": "/saglik-turizmi/baslangic-rehberi"
      }
    ]
  },
  {
    "id": "K009",
    "slug": "saglik-turizmi-dunyada",
    "url": "/saglik-turizmi/dunyada",
    "category": "Temel kavramlar ve sektör",
    "title": "Dünyada Sağlık Turizmi: Öne Çıkan Pazarlar ve Modeller",
    "h1": "Dünyada Sağlık Turizmi: Öne Çıkan Pazarlar ve Modeller",
    "seoTitle": "Dünyada Sağlık Turizmi: Öne Çıkan Pazarlar ve Modeller | Overseas Marketing",
    "metaDesc": "Dünyada Sağlık Turizmi: Öne Çıkan Pazarlar ve Modeller. dünyada sağlık turizmi hakkında 2026 güncel mevzuatı, süreç analizleri, resmi başvuru kriterleri ve uzman stratejileri.",
    "primaryKeyword": "dünyada sağlık turizmi",
    "secondaryKeywords": [
      "dünyada sağlık turizmi istatistikleri",
      "sağlık turizmi için gelen turist sayısı",
      "sağlık turizmi çeşitleri"
    ],
    "searchIntent": "Araştırma",
    "funnel": "TOFU",
    "readTime": "6-8 dk okuma",
    "publishedDate": "2026",
    "author": "Overseas Medikal SEO Ekibi",
    "reviewer": "Sağlık Turizmi Mevzuat Masası",
    "quickAnswer": "Dünyada Sağlık Turizmi: Öne Çıkan Pazarlar ve Modeller, uluslararası sağlık turizmi sektöründe faaliyet gösteren klinik, hastane, aracı kurum ve hekimler için kritik bir konudur. Bu rehber; dünyada sağlık turizmi konusundaki yasal gereklilikleri, uygulama adımlarını ve dijital hasta kazanımı dinamiklerini en güncel veriler ışığında sunar.",
    "sections": [
      {
        "heading": "Dünyada Sağlık Turizmi: Öne Çıkan Pazarlar ve Modeller Genel Bakış ve Kapsamı",
        "subheading": "2026 Mevzuat ve Pazar Standartları",
        "paragraphs": [
          "Dünyada Sağlık Turizmi: Öne Çıkan Pazarlar ve Modeller, sağlık turizmi ekosisteminde hem hizmet sunucuları (hastaneler ve klinikler) hem de hizmet arayan uluslararası hastalar açısından temel bir dinamiktir.",
          "Türkiye, sahip olduğu güçlü hekim kadrosu, modern teknolojik altyapısı ve akredite sağlık tesisleriyle dünyada sağlık turizmi alanında küresel ölçekte lider destinasyonlardan biridir. Bu süreçte doğru bilgilendirme ve şeffaf hasta iletişimi esastır."
        ],
        "bulletPoints": [
          "dünyada sağlık turizmi kapsamında sunulan hizmetlerin uluslararası standartlara (JCI, TEMOS, SKS) uygunluğu.",
          "Yabancı hasta adaylarının kendi ana dillerinde doğru bilgilendirilmesi ve E-E-A-T güven ilkeleri.",
          "Mevzuata uygun, kanıtsız garanti içermeyen profesyonel bilgilendirme ve şeffaf süreç yönetimi."
        ]
      },
      {
        "heading": "Süreç ve Uygulama Kriterleri",
        "paragraphs": [
          "Dünyada Sağlık Turizmi: Öne Çıkan Pazarlar ve Modeller sürecinde kurumsal başarı elde etmek için operasyonel, hukuki ve dijital pazarlama adımlarının entegre biçimde yürütülmesi gerekir."
        ],
        "table": {
          "headers": [
            "Süreç Adımı",
            "Temel Gereksinim",
            "Beklenen Çıktı"
          ],
          "rows": [
            [
              "Stratejik Planlama",
              "Hedef pazar & branş analizi",
              "Doğru hasta profili belirleme"
            ],
            [
              "Yasal Uygunluk",
              "Sağlık Bakanlığı & ilgili mevzuat",
              "Yetkili ve güvenli hizmet sunumu"
            ],
            [
              "Dijital Entegrasyon",
              "Çok dilli web & CRM altyapısı",
              "Hızlı ve nitelikli hasta karşılama"
            ],
            [
              "Hasta Deneyimi",
              "Uçtan uca refakat & takip",
              "Yüksek hasta memnuniyeti ve tavsiye"
            ]
          ]
        },
        "callout": {
          "title": "Mevzuat ve Kalite Notu",
          "text": "Sağlık turizmi kapsamındaki tüm faaliyetler T.C. Sağlık Bakanlığı Sağlık Hizmetleri Genel Müdürlüğü ve ilgili resmî yönetmelik hükümleri doğrultusunda yürütülmelidir.",
          "type": "info"
        }
      }
    ],
    "faqs": [
      {
        "q": "Dünyada Sağlık Turizmi: Öne Çıkan Pazarlar ve Modeller konusunda dikkat edilmesi gereken en önemli husus nedir?",
        "a": "En önemli husus, tüm süreçlerin T.C. Sağlık Bakanlığı mevzuatına, uluslararası hasta haklarına ve etik tanıtım kurallarına tam uyumlu olarak yürütülmesidir."
      },
      {
        "q": "dünyada sağlık turizmi ile ilgili resmi bilgilere nereden ulaşılabilir?",
        "a": "Sağlık Turizmi Daire Başkanlığı (shgmturizmdb.saglik.gov.tr) ve Türkiye'nin resmî sağlık portalı HealthTürkiye (healthturkiye.gov.tr) üzerinden doğrulanmış verilere ulaşılabilir."
      },
      {
        "q": "Bu alanda ajans desteği veya danışmanlık ne sağlar?",
        "a": "Doğru strateji, mevzuata uygun çok dilli dijital varlık yönetimi ve uluslararası hasta adaylarının güvenini kazanan sürdürülebilir bir büyüme altyapısı sağlar."
      }
    ],
    "officialSources": [
      {
        "title": "Sağlık Turizmi Daire Başkanlığı",
        "url": "https://shgmturizmdb.saglik.gov.tr/"
      },
      {
        "title": "HealthTürkiye ana sayfa",
        "url": "https://healthturkiye.gov.tr/tr/homepage"
      }
    ],
    "internalLinks": [
      {
        "title": "Sağlık Turizmi Nedir? Kapsamı, Türleri ve İşleyişi",
        "url": "/saglik-turizmi/nedir"
      },
      {
        "title": "Sağlık Turizmi Nasıl Yapılır? Başlangıçtan Hasta Kabulüne Süreç",
        "url": "/saglik-turizmi/nasil-yapilir"
      },
      {
        "title": "Sağlık Turizmi Yapmak İsteyenler İçin Başlangıç Rehberi",
        "url": "/saglik-turizmi/baslangic-rehberi"
      }
    ]
  },
  {
    "id": "K010",
    "slug": "saglik-turizmi-istatistikler",
    "url": "/saglik-turizmi/istatistikler",
    "category": "Temel kavramlar ve sektör",
    "title": "Dünyada Sağlık Turizmi İstatistikleri ve Pazar Karşılaştırması",
    "h1": "Dünyada Sağlık Turizmi İstatistikleri ve Pazar Karşılaştırması",
    "seoTitle": "Dünyada Sağlık Turizmi İstatistikleri ve Pazar Karşılaştırması | Overseas Marketing",
    "metaDesc": "Dünyada Sağlık Turizmi İstatistikleri ve Pazar Karşılaştırması. dünyada sağlık turizmi istatistikleri hakkında 2026 güncel mevzuatı, süreç analizleri, resmi başvuru kriterleri ve uzman stratejileri.",
    "primaryKeyword": "dünyada sağlık turizmi istatistikleri",
    "secondaryKeywords": [
      "dünyada sağlık turizmi",
      "sağlık turizmi için gelen turist sayısı",
      "sağlık turizmi teşvikleri"
    ],
    "searchIntent": "Araştırma",
    "funnel": "TOFU",
    "readTime": "6-8 dk okuma",
    "publishedDate": "2026",
    "author": "Overseas Medikal SEO Ekibi",
    "reviewer": "Sağlık Turizmi Mevzuat Masası",
    "quickAnswer": "Dünyada Sağlık Turizmi İstatistikleri ve Pazar Karşılaştırması, uluslararası sağlık turizmi sektöründe faaliyet gösteren klinik, hastane, aracı kurum ve hekimler için kritik bir konudur. Bu rehber; dünyada sağlık turizmi istatistikleri konusundaki yasal gereklilikleri, uygulama adımlarını ve dijital hasta kazanımı dinamiklerini en güncel veriler ışığında sunar.",
    "sections": [
      {
        "heading": "Dünyada Sağlık Turizmi İstatistikleri ve Pazar Karşılaştırması Genel Bakış ve Kapsamı",
        "subheading": "2026 Mevzuat ve Pazar Standartları",
        "paragraphs": [
          "Dünyada Sağlık Turizmi İstatistikleri ve Pazar Karşılaştırması, sağlık turizmi ekosisteminde hem hizmet sunucuları (hastaneler ve klinikler) hem de hizmet arayan uluslararası hastalar açısından temel bir dinamiktir.",
          "Türkiye, sahip olduğu güçlü hekim kadrosu, modern teknolojik altyapısı ve akredite sağlık tesisleriyle dünyada sağlık turizmi istatistikleri alanında küresel ölçekte lider destinasyonlardan biridir. Bu süreçte doğru bilgilendirme ve şeffaf hasta iletişimi esastır."
        ],
        "bulletPoints": [
          "dünyada sağlık turizmi istatistikleri kapsamında sunulan hizmetlerin uluslararası standartlara (JCI, TEMOS, SKS) uygunluğu.",
          "Yabancı hasta adaylarının kendi ana dillerinde doğru bilgilendirilmesi ve E-E-A-T güven ilkeleri.",
          "Mevzuata uygun, kanıtsız garanti içermeyen profesyonel bilgilendirme ve şeffaf süreç yönetimi."
        ]
      },
      {
        "heading": "Süreç ve Uygulama Kriterleri",
        "paragraphs": [
          "Dünyada Sağlık Turizmi İstatistikleri ve Pazar Karşılaştırması sürecinde kurumsal başarı elde etmek için operasyonel, hukuki ve dijital pazarlama adımlarının entegre biçimde yürütülmesi gerekir."
        ],
        "table": {
          "headers": [
            "Süreç Adımı",
            "Temel Gereksinim",
            "Beklenen Çıktı"
          ],
          "rows": [
            [
              "Stratejik Planlama",
              "Hedef pazar & branş analizi",
              "Doğru hasta profili belirleme"
            ],
            [
              "Yasal Uygunluk",
              "Sağlık Bakanlığı & ilgili mevzuat",
              "Yetkili ve güvenli hizmet sunumu"
            ],
            [
              "Dijital Entegrasyon",
              "Çok dilli web & CRM altyapısı",
              "Hızlı ve nitelikli hasta karşılama"
            ],
            [
              "Hasta Deneyimi",
              "Uçtan uca refakat & takip",
              "Yüksek hasta memnuniyeti ve tavsiye"
            ]
          ]
        },
        "callout": {
          "title": "Mevzuat ve Kalite Notu",
          "text": "Sağlık turizmi kapsamındaki tüm faaliyetler T.C. Sağlık Bakanlığı Sağlık Hizmetleri Genel Müdürlüğü ve ilgili resmî yönetmelik hükümleri doğrultusunda yürütülmelidir.",
          "type": "info"
        }
      }
    ],
    "faqs": [
      {
        "q": "Dünyada Sağlık Turizmi İstatistikleri ve Pazar Karşılaştırması konusunda dikkat edilmesi gereken en önemli husus nedir?",
        "a": "En önemli husus, tüm süreçlerin T.C. Sağlık Bakanlığı mevzuatına, uluslararası hasta haklarına ve etik tanıtım kurallarına tam uyumlu olarak yürütülmesidir."
      },
      {
        "q": "dünyada sağlık turizmi istatistikleri ile ilgili resmi bilgilere nereden ulaşılabilir?",
        "a": "Sağlık Turizmi Daire Başkanlığı (shgmturizmdb.saglik.gov.tr) ve Türkiye'nin resmî sağlık portalı HealthTürkiye (healthturkiye.gov.tr) üzerinden doğrulanmış verilere ulaşılabilir."
      },
      {
        "q": "Bu alanda ajans desteği veya danışmanlık ne sağlar?",
        "a": "Doğru strateji, mevzuata uygun çok dilli dijital varlık yönetimi ve uluslararası hasta adaylarının güvenini kazanan sürdürülebilir bir büyüme altyapısı sağlar."
      }
    ],
    "officialSources": [
      {
        "title": "Sağlık Turizmi Daire Başkanlığı",
        "url": "https://shgmturizmdb.saglik.gov.tr/"
      },
      {
        "title": "HealthTürkiye ana sayfa",
        "url": "https://healthturkiye.gov.tr/tr/homepage"
      }
    ],
    "internalLinks": [
      {
        "title": "Sağlık Turizmi Nedir? Kapsamı, Türleri ve İşleyişi",
        "url": "/saglik-turizmi/nedir"
      },
      {
        "title": "Sağlık Turizmi Nasıl Yapılır? Başlangıçtan Hasta Kabulüne Süreç",
        "url": "/saglik-turizmi/nasil-yapilir"
      },
      {
        "title": "Sağlık Turizmi Yapmak İsteyenler İçin Başlangıç Rehberi",
        "url": "/saglik-turizmi/baslangic-rehberi"
      }
    ]
  },
  {
    "id": "K011",
    "slug": "saglik-turizmi-gelen-turist-sayisi",
    "url": "/saglik-turizmi/gelen-turist-sayisi",
    "category": "Temel kavramlar ve sektör",
    "title": "Türkiye’ye Sağlık Turizmi İçin Gelen Turist Sayısı",
    "h1": "Türkiye’ye Sağlık Turizmi İçin Gelen Turist Sayısı",
    "seoTitle": "Türkiye’ye Sağlık Turizmi İçin Gelen Turist Sayısı | Overseas Marketing",
    "metaDesc": "Türkiye’ye Sağlık Turizmi İçin Gelen Turist Sayısı. sağlık turizmi için gelen turist sayısı hakkında 2026 güncel mevzuatı, süreç analizleri, resmi başvuru kriterleri ve uzman stratejileri.",
    "primaryKeyword": "sağlık turizmi için gelen turist sayısı",
    "secondaryKeywords": [
      "dünyada sağlık turizmi istatistikleri",
      "sağlık turizmi",
      "sağlık turizmi istatistikleri"
    ],
    "searchIntent": "Araştırma",
    "funnel": "TOFU",
    "readTime": "6-8 dk okuma",
    "publishedDate": "2026",
    "author": "Overseas Medikal SEO Ekibi",
    "reviewer": "Sağlık Turizmi Mevzuat Masası",
    "quickAnswer": "Türkiye’ye Sağlık Turizmi İçin Gelen Turist Sayısı, uluslararası sağlık turizmi sektöründe faaliyet gösteren klinik, hastane, aracı kurum ve hekimler için kritik bir konudur. Bu rehber; sağlık turizmi için gelen turist sayısı konusundaki yasal gereklilikleri, uygulama adımlarını ve dijital hasta kazanımı dinamiklerini en güncel veriler ışığında sunar.",
    "sections": [
      {
        "heading": "Türkiye’ye Sağlık Turizmi İçin Gelen Turist Sayısı Genel Bakış ve Kapsamı",
        "subheading": "2026 Mevzuat ve Pazar Standartları",
        "paragraphs": [
          "Türkiye’ye Sağlık Turizmi İçin Gelen Turist Sayısı, sağlık turizmi ekosisteminde hem hizmet sunucuları (hastaneler ve klinikler) hem de hizmet arayan uluslararası hastalar açısından temel bir dinamiktir.",
          "Türkiye, sahip olduğu güçlü hekim kadrosu, modern teknolojik altyapısı ve akredite sağlık tesisleriyle sağlık turizmi için gelen turist sayısı alanında küresel ölçekte lider destinasyonlardan biridir. Bu süreçte doğru bilgilendirme ve şeffaf hasta iletişimi esastır."
        ],
        "bulletPoints": [
          "sağlık turizmi için gelen turist sayısı kapsamında sunulan hizmetlerin uluslararası standartlara (JCI, TEMOS, SKS) uygunluğu.",
          "Yabancı hasta adaylarının kendi ana dillerinde doğru bilgilendirilmesi ve E-E-A-T güven ilkeleri.",
          "Mevzuata uygun, kanıtsız garanti içermeyen profesyonel bilgilendirme ve şeffaf süreç yönetimi."
        ]
      },
      {
        "heading": "Süreç ve Uygulama Kriterleri",
        "paragraphs": [
          "Türkiye’ye Sağlık Turizmi İçin Gelen Turist Sayısı sürecinde kurumsal başarı elde etmek için operasyonel, hukuki ve dijital pazarlama adımlarının entegre biçimde yürütülmesi gerekir."
        ],
        "table": {
          "headers": [
            "Süreç Adımı",
            "Temel Gereksinim",
            "Beklenen Çıktı"
          ],
          "rows": [
            [
              "Stratejik Planlama",
              "Hedef pazar & branş analizi",
              "Doğru hasta profili belirleme"
            ],
            [
              "Yasal Uygunluk",
              "Sağlık Bakanlığı & ilgili mevzuat",
              "Yetkili ve güvenli hizmet sunumu"
            ],
            [
              "Dijital Entegrasyon",
              "Çok dilli web & CRM altyapısı",
              "Hızlı ve nitelikli hasta karşılama"
            ],
            [
              "Hasta Deneyimi",
              "Uçtan uca refakat & takip",
              "Yüksek hasta memnuniyeti ve tavsiye"
            ]
          ]
        },
        "callout": {
          "title": "Mevzuat ve Kalite Notu",
          "text": "Sağlık turizmi kapsamındaki tüm faaliyetler T.C. Sağlık Bakanlığı Sağlık Hizmetleri Genel Müdürlüğü ve ilgili resmî yönetmelik hükümleri doğrultusunda yürütülmelidir.",
          "type": "info"
        }
      }
    ],
    "faqs": [
      {
        "q": "Türkiye’ye Sağlık Turizmi İçin Gelen Turist Sayısı konusunda dikkat edilmesi gereken en önemli husus nedir?",
        "a": "En önemli husus, tüm süreçlerin T.C. Sağlık Bakanlığı mevzuatına, uluslararası hasta haklarına ve etik tanıtım kurallarına tam uyumlu olarak yürütülmesidir."
      },
      {
        "q": "sağlık turizmi için gelen turist sayısı ile ilgili resmi bilgilere nereden ulaşılabilir?",
        "a": "Sağlık Turizmi Daire Başkanlığı (shgmturizmdb.saglik.gov.tr) ve Türkiye'nin resmî sağlık portalı HealthTürkiye (healthturkiye.gov.tr) üzerinden doğrulanmış verilere ulaşılabilir."
      },
      {
        "q": "Bu alanda ajans desteği veya danışmanlık ne sağlar?",
        "a": "Doğru strateji, mevzuata uygun çok dilli dijital varlık yönetimi ve uluslararası hasta adaylarının güvenini kazanan sürdürülebilir bir büyüme altyapısı sağlar."
      }
    ],
    "officialSources": [
      {
        "title": "Sağlık Turizmi Daire Başkanlığı",
        "url": "https://shgmturizmdb.saglik.gov.tr/"
      },
      {
        "title": "HealthTürkiye ana sayfa",
        "url": "https://healthturkiye.gov.tr/tr/homepage"
      }
    ],
    "internalLinks": [
      {
        "title": "Sağlık Turizmi Nedir? Kapsamı, Türleri ve İşleyişi",
        "url": "/saglik-turizmi/nedir"
      },
      {
        "title": "Sağlık Turizmi Nasıl Yapılır? Başlangıçtan Hasta Kabulüne Süreç",
        "url": "/saglik-turizmi/nasil-yapilir"
      },
      {
        "title": "Sağlık Turizmi Yapmak İsteyenler İçin Başlangıç Rehberi",
        "url": "/saglik-turizmi/baslangic-rehberi"
      }
    ]
  },
  {
    "id": "K012",
    "slug": "saglik-turizmi-termal-turizm",
    "url": "/saglik-turizmi/termal-turizm",
    "category": "Temel kavramlar ve sektör",
    "title": "Sağlık Turizmi ile Termal Turizm Arasındaki Farklar",
    "h1": "Sağlık Turizmi ile Termal Turizm Arasındaki Farklar",
    "seoTitle": "Sağlık Turizmi ile Termal Turizm Arasındaki Farklar | Overseas Marketing",
    "metaDesc": "Sağlık Turizmi ile Termal Turizm Arasındaki Farklar. sağlık turizmi ve termal turizm hakkında 2026 güncel mevzuatı, süreç analizleri, resmi başvuru kriterleri ve uzman stratejileri.",
    "primaryKeyword": "sağlık turizmi ve termal turizm",
    "secondaryKeywords": [
      "sağlık turizmi çeşitleri",
      "medikal sağlık turizmi",
      "sağlık turizmi nedir"
    ],
    "searchIntent": "Karşılaştırma",
    "funnel": "TOFU",
    "readTime": "6-8 dk okuma",
    "publishedDate": "2026",
    "author": "Overseas Medikal SEO Ekibi",
    "reviewer": "Sağlık Turizmi Mevzuat Masası",
    "quickAnswer": "Sağlık Turizmi ile Termal Turizm Arasındaki Farklar, uluslararası sağlık turizmi sektöründe faaliyet gösteren klinik, hastane, aracı kurum ve hekimler için kritik bir konudur. Bu rehber; sağlık turizmi ve termal turizm konusundaki yasal gereklilikleri, uygulama adımlarını ve dijital hasta kazanımı dinamiklerini en güncel veriler ışığında sunar.",
    "sections": [
      {
        "heading": "Sağlık Turizmi ile Termal Turizm Arasındaki Farklar Genel Bakış ve Kapsamı",
        "subheading": "2026 Mevzuat ve Pazar Standartları",
        "paragraphs": [
          "Sağlık Turizmi ile Termal Turizm Arasındaki Farklar, sağlık turizmi ekosisteminde hem hizmet sunucuları (hastaneler ve klinikler) hem de hizmet arayan uluslararası hastalar açısından temel bir dinamiktir.",
          "Türkiye, sahip olduğu güçlü hekim kadrosu, modern teknolojik altyapısı ve akredite sağlık tesisleriyle sağlık turizmi ve termal turizm alanında küresel ölçekte lider destinasyonlardan biridir. Bu süreçte doğru bilgilendirme ve şeffaf hasta iletişimi esastır."
        ],
        "bulletPoints": [
          "sağlık turizmi ve termal turizm kapsamında sunulan hizmetlerin uluslararası standartlara (JCI, TEMOS, SKS) uygunluğu.",
          "Yabancı hasta adaylarının kendi ana dillerinde doğru bilgilendirilmesi ve E-E-A-T güven ilkeleri.",
          "Mevzuata uygun, kanıtsız garanti içermeyen profesyonel bilgilendirme ve şeffaf süreç yönetimi."
        ]
      },
      {
        "heading": "Süreç ve Uygulama Kriterleri",
        "paragraphs": [
          "Sağlık Turizmi ile Termal Turizm Arasındaki Farklar sürecinde kurumsal başarı elde etmek için operasyonel, hukuki ve dijital pazarlama adımlarının entegre biçimde yürütülmesi gerekir."
        ],
        "table": {
          "headers": [
            "Süreç Adımı",
            "Temel Gereksinim",
            "Beklenen Çıktı"
          ],
          "rows": [
            [
              "Stratejik Planlama",
              "Hedef pazar & branş analizi",
              "Doğru hasta profili belirleme"
            ],
            [
              "Yasal Uygunluk",
              "Sağlık Bakanlığı & ilgili mevzuat",
              "Yetkili ve güvenli hizmet sunumu"
            ],
            [
              "Dijital Entegrasyon",
              "Çok dilli web & CRM altyapısı",
              "Hızlı ve nitelikli hasta karşılama"
            ],
            [
              "Hasta Deneyimi",
              "Uçtan uca refakat & takip",
              "Yüksek hasta memnuniyeti ve tavsiye"
            ]
          ]
        },
        "callout": {
          "title": "Mevzuat ve Kalite Notu",
          "text": "Sağlık turizmi kapsamındaki tüm faaliyetler T.C. Sağlık Bakanlığı Sağlık Hizmetleri Genel Müdürlüğü ve ilgili resmî yönetmelik hükümleri doğrultusunda yürütülmelidir.",
          "type": "info"
        }
      }
    ],
    "faqs": [
      {
        "q": "Sağlık Turizmi ile Termal Turizm Arasındaki Farklar konusunda dikkat edilmesi gereken en önemli husus nedir?",
        "a": "En önemli husus, tüm süreçlerin T.C. Sağlık Bakanlığı mevzuatına, uluslararası hasta haklarına ve etik tanıtım kurallarına tam uyumlu olarak yürütülmesidir."
      },
      {
        "q": "sağlık turizmi ve termal turizm ile ilgili resmi bilgilere nereden ulaşılabilir?",
        "a": "Sağlık Turizmi Daire Başkanlığı (shgmturizmdb.saglik.gov.tr) ve Türkiye'nin resmî sağlık portalı HealthTürkiye (healthturkiye.gov.tr) üzerinden doğrulanmış verilere ulaşılabilir."
      },
      {
        "q": "Bu alanda ajans desteği veya danışmanlık ne sağlar?",
        "a": "Doğru strateji, mevzuata uygun çok dilli dijital varlık yönetimi ve uluslararası hasta adaylarının güvenini kazanan sürdürülebilir bir büyüme altyapısı sağlar."
      }
    ],
    "officialSources": [
      {
        "title": "Sağlık Turizmi Daire Başkanlığı",
        "url": "https://shgmturizmdb.saglik.gov.tr/"
      },
      {
        "title": "HealthTürkiye ana sayfa",
        "url": "https://healthturkiye.gov.tr/tr/homepage"
      }
    ],
    "internalLinks": [
      {
        "title": "Sağlık Turizmi Nedir? Kapsamı, Türleri ve İşleyişi",
        "url": "/saglik-turizmi/nedir"
      },
      {
        "title": "Sağlık Turizmi Nasıl Yapılır? Başlangıçtan Hasta Kabulüne Süreç",
        "url": "/saglik-turizmi/nasil-yapilir"
      },
      {
        "title": "Sağlık Turizmi Yapmak İsteyenler İçin Başlangıç Rehberi",
        "url": "/saglik-turizmi/baslangic-rehberi"
      }
    ]
  },
  {
    "id": "K013",
    "slug": "saglik-turizmi-isletmeciligi-nedir",
    "url": "/saglik-turizmi-isletmeciligi/nedir",
    "category": "İşletmecilik, acenta ve danışmanlık",
    "title": "Sağlık Turizmi İşletmeciliği Nedir?",
    "h1": "Sağlık Turizmi İşletmeciliği Nedir?",
    "seoTitle": "Sağlık Turizmi İşletmeciliği Nedir? | Overseas Marketing",
    "metaDesc": "Sağlık Turizmi İşletmeciliği Nedir?. sağlık turizmi işletmeciliği nedir hakkında 2026 güncel mevzuatı, süreç analizleri, resmi başvuru kriterleri ve uzman stratejileri.",
    "primaryKeyword": "sağlık turizmi işletmeciliği nedir",
    "secondaryKeywords": [
      "sağlık turizmi işletmeciliği",
      "sağlık turizmi işletmeciliği ne iş yapar",
      "sağlık turizmi maaşları"
    ],
    "searchIntent": "Bilgilendirici",
    "funnel": "TOFU",
    "readTime": "6-8 dk okuma",
    "publishedDate": "2026",
    "author": "Overseas Medikal SEO Ekibi",
    "reviewer": "Sağlık Turizmi Mevzuat Masası",
    "quickAnswer": "Sağlık Turizmi İşletmeciliği Nedir?, uluslararası sağlık turizmi sektöründe faaliyet gösteren klinik, hastane, aracı kurum ve hekimler için kritik bir konudur. Bu rehber; sağlık turizmi işletmeciliği nedir konusundaki yasal gereklilikleri, uygulama adımlarını ve dijital hasta kazanımı dinamiklerini en güncel veriler ışığında sunar.",
    "sections": [
      {
        "heading": "Sağlık Turizmi İşletmeciliği Nedir? Genel Bakış ve Kapsamı",
        "subheading": "2026 Mevzuat ve Pazar Standartları",
        "paragraphs": [
          "Sağlık Turizmi İşletmeciliği Nedir?, sağlık turizmi ekosisteminde hem hizmet sunucuları (hastaneler ve klinikler) hem de hizmet arayan uluslararası hastalar açısından temel bir dinamiktir.",
          "Türkiye, sahip olduğu güçlü hekim kadrosu, modern teknolojik altyapısı ve akredite sağlık tesisleriyle sağlık turizmi işletmeciliği nedir alanında küresel ölçekte lider destinasyonlardan biridir. Bu süreçte doğru bilgilendirme ve şeffaf hasta iletişimi esastır."
        ],
        "bulletPoints": [
          "sağlık turizmi işletmeciliği nedir kapsamında sunulan hizmetlerin uluslararası standartlara (JCI, TEMOS, SKS) uygunluğu.",
          "Yabancı hasta adaylarının kendi ana dillerinde doğru bilgilendirilmesi ve E-E-A-T güven ilkeleri.",
          "Mevzuata uygun, kanıtsız garanti içermeyen profesyonel bilgilendirme ve şeffaf süreç yönetimi."
        ]
      },
      {
        "heading": "Süreç ve Uygulama Kriterleri",
        "paragraphs": [
          "Sağlık Turizmi İşletmeciliği Nedir? sürecinde kurumsal başarı elde etmek için operasyonel, hukuki ve dijital pazarlama adımlarının entegre biçimde yürütülmesi gerekir."
        ],
        "table": {
          "headers": [
            "Süreç Adımı",
            "Temel Gereksinim",
            "Beklenen Çıktı"
          ],
          "rows": [
            [
              "Stratejik Planlama",
              "Hedef pazar & branş analizi",
              "Doğru hasta profili belirleme"
            ],
            [
              "Yasal Uygunluk",
              "Sağlık Bakanlığı & ilgili mevzuat",
              "Yetkili ve güvenli hizmet sunumu"
            ],
            [
              "Dijital Entegrasyon",
              "Çok dilli web & CRM altyapısı",
              "Hızlı ve nitelikli hasta karşılama"
            ],
            [
              "Hasta Deneyimi",
              "Uçtan uca refakat & takip",
              "Yüksek hasta memnuniyeti ve tavsiye"
            ]
          ]
        },
        "callout": {
          "title": "Mevzuat ve Kalite Notu",
          "text": "Sağlık turizmi kapsamındaki tüm faaliyetler T.C. Sağlık Bakanlığı Sağlık Hizmetleri Genel Müdürlüğü ve ilgili resmî yönetmelik hükümleri doğrultusunda yürütülmelidir.",
          "type": "info"
        }
      }
    ],
    "faqs": [
      {
        "q": "Sağlık Turizmi İşletmeciliği Nedir? konusunda dikkat edilmesi gereken en önemli husus nedir?",
        "a": "En önemli husus, tüm süreçlerin T.C. Sağlık Bakanlığı mevzuatına, uluslararası hasta haklarına ve etik tanıtım kurallarına tam uyumlu olarak yürütülmesidir."
      },
      {
        "q": "sağlık turizmi işletmeciliği nedir ile ilgili resmi bilgilere nereden ulaşılabilir?",
        "a": "Sağlık Turizmi Daire Başkanlığı (shgmturizmdb.saglik.gov.tr) ve Türkiye'nin resmî sağlık portalı HealthTürkiye (healthturkiye.gov.tr) üzerinden doğrulanmış verilere ulaşılabilir."
      },
      {
        "q": "Bu alanda ajans desteği veya danışmanlık ne sağlar?",
        "a": "Doğru strateji, mevzuata uygun çok dilli dijital varlık yönetimi ve uluslararası hasta adaylarının güvenini kazanan sürdürülebilir bir büyüme altyapısı sağlar."
      }
    ],
    "officialSources": [
      {
        "title": "Sağlık Turizmi Daire Başkanlığı",
        "url": "https://shgmturizmdb.saglik.gov.tr/"
      },
      {
        "title": "HealthTürkiye yetkili acentalar",
        "url": "https://healthturkiye.gov.tr/tr/agency"
      },
      {
        "title": "Yetkili sağlık tesisleri",
        "url": "https://shgmturizmdb.saglik.gov.tr/TR-76664/yetkili-saglik-tesisleri.html"
      }
    ],
    "internalLinks": [
      {
        "title": "Sağlık Turizmi İşletmeciliği Ne İş Yapar?",
        "url": "/saglik-turizmi-isletmeciligi/ne-is-yapar"
      },
      {
        "title": "Sağlık Turizmi İşletmeciliği Bölümü ve Kariyer Olanakları",
        "url": "/saglik-turizmi-isletmeciligi"
      },
      {
        "title": "Sağlık Turizmi İşletmeciliği Maaşları",
        "url": "/saglik-turizmi-isletmeciligi/maaslari"
      }
    ]
  },
  {
    "id": "K014",
    "slug": "saglik-turizmi-isletmeciligi-ne-is-yapar",
    "url": "/saglik-turizmi-isletmeciligi/ne-is-yapar",
    "category": "İşletmecilik, acenta ve danışmanlık",
    "title": "Sağlık Turizmi İşletmeciliği Ne İş Yapar?",
    "h1": "Sağlık Turizmi İşletmeciliği Ne İş Yapar?",
    "seoTitle": "Sağlık Turizmi İşletmeciliği Ne İş Yapar? | Overseas Marketing",
    "metaDesc": "Sağlık Turizmi İşletmeciliği Ne İş Yapar?. sağlık turizmi işletmeciliği ne iş yapar hakkında 2026 güncel mevzuatı, süreç analizleri, resmi başvuru kriterleri ve uzman stratejileri.",
    "primaryKeyword": "sağlık turizmi işletmeciliği ne iş yapar",
    "secondaryKeywords": [
      "sağlık turizmi işletmeciliği",
      "sağlık turizmi iş ilanları",
      "sağlık turizmi maaşları"
    ],
    "searchIntent": "Bilgilendirici",
    "funnel": "TOFU",
    "readTime": "6-8 dk okuma",
    "publishedDate": "2026",
    "author": "Overseas Medikal SEO Ekibi",
    "reviewer": "Sağlık Turizmi Mevzuat Masası",
    "quickAnswer": "Sağlık Turizmi İşletmeciliği Ne İş Yapar?, uluslararası sağlık turizmi sektöründe faaliyet gösteren klinik, hastane, aracı kurum ve hekimler için kritik bir konudur. Bu rehber; sağlık turizmi işletmeciliği ne iş yapar konusundaki yasal gereklilikleri, uygulama adımlarını ve dijital hasta kazanımı dinamiklerini en güncel veriler ışığında sunar.",
    "sections": [
      {
        "heading": "Sağlık Turizmi İşletmeciliği Ne İş Yapar? Genel Bakış ve Kapsamı",
        "subheading": "2026 Mevzuat ve Pazar Standartları",
        "paragraphs": [
          "Sağlık Turizmi İşletmeciliği Ne İş Yapar?, sağlık turizmi ekosisteminde hem hizmet sunucuları (hastaneler ve klinikler) hem de hizmet arayan uluslararası hastalar açısından temel bir dinamiktir.",
          "Türkiye, sahip olduğu güçlü hekim kadrosu, modern teknolojik altyapısı ve akredite sağlık tesisleriyle sağlık turizmi işletmeciliği ne iş yapar alanında küresel ölçekte lider destinasyonlardan biridir. Bu süreçte doğru bilgilendirme ve şeffaf hasta iletişimi esastır."
        ],
        "bulletPoints": [
          "sağlık turizmi işletmeciliği ne iş yapar kapsamında sunulan hizmetlerin uluslararası standartlara (JCI, TEMOS, SKS) uygunluğu.",
          "Yabancı hasta adaylarının kendi ana dillerinde doğru bilgilendirilmesi ve E-E-A-T güven ilkeleri.",
          "Mevzuata uygun, kanıtsız garanti içermeyen profesyonel bilgilendirme ve şeffaf süreç yönetimi."
        ]
      },
      {
        "heading": "Süreç ve Uygulama Kriterleri",
        "paragraphs": [
          "Sağlık Turizmi İşletmeciliği Ne İş Yapar? sürecinde kurumsal başarı elde etmek için operasyonel, hukuki ve dijital pazarlama adımlarının entegre biçimde yürütülmesi gerekir."
        ],
        "table": {
          "headers": [
            "Süreç Adımı",
            "Temel Gereksinim",
            "Beklenen Çıktı"
          ],
          "rows": [
            [
              "Stratejik Planlama",
              "Hedef pazar & branş analizi",
              "Doğru hasta profili belirleme"
            ],
            [
              "Yasal Uygunluk",
              "Sağlık Bakanlığı & ilgili mevzuat",
              "Yetkili ve güvenli hizmet sunumu"
            ],
            [
              "Dijital Entegrasyon",
              "Çok dilli web & CRM altyapısı",
              "Hızlı ve nitelikli hasta karşılama"
            ],
            [
              "Hasta Deneyimi",
              "Uçtan uca refakat & takip",
              "Yüksek hasta memnuniyeti ve tavsiye"
            ]
          ]
        },
        "callout": {
          "title": "Mevzuat ve Kalite Notu",
          "text": "Sağlık turizmi kapsamındaki tüm faaliyetler T.C. Sağlık Bakanlığı Sağlık Hizmetleri Genel Müdürlüğü ve ilgili resmî yönetmelik hükümleri doğrultusunda yürütülmelidir.",
          "type": "info"
        }
      }
    ],
    "faqs": [
      {
        "q": "Sağlık Turizmi İşletmeciliği Ne İş Yapar? konusunda dikkat edilmesi gereken en önemli husus nedir?",
        "a": "En önemli husus, tüm süreçlerin T.C. Sağlık Bakanlığı mevzuatına, uluslararası hasta haklarına ve etik tanıtım kurallarına tam uyumlu olarak yürütülmesidir."
      },
      {
        "q": "sağlık turizmi işletmeciliği ne iş yapar ile ilgili resmi bilgilere nereden ulaşılabilir?",
        "a": "Sağlık Turizmi Daire Başkanlığı (shgmturizmdb.saglik.gov.tr) ve Türkiye'nin resmî sağlık portalı HealthTürkiye (healthturkiye.gov.tr) üzerinden doğrulanmış verilere ulaşılabilir."
      },
      {
        "q": "Bu alanda ajans desteği veya danışmanlık ne sağlar?",
        "a": "Doğru strateji, mevzuata uygun çok dilli dijital varlık yönetimi ve uluslararası hasta adaylarının güvenini kazanan sürdürülebilir bir büyüme altyapısı sağlar."
      }
    ],
    "officialSources": [
      {
        "title": "Sağlık Turizmi Daire Başkanlığı",
        "url": "https://shgmturizmdb.saglik.gov.tr/"
      },
      {
        "title": "HealthTürkiye yetkili acentalar",
        "url": "https://healthturkiye.gov.tr/tr/agency"
      },
      {
        "title": "Yetkili sağlık tesisleri",
        "url": "https://shgmturizmdb.saglik.gov.tr/TR-76664/yetkili-saglik-tesisleri.html"
      }
    ],
    "internalLinks": [
      {
        "title": "Sağlık Turizmi İşletmeciliği Nedir?",
        "url": "/saglik-turizmi-isletmeciligi/nedir"
      },
      {
        "title": "Sağlık Turizmi İşletmeciliği Bölümü ve Kariyer Olanakları",
        "url": "/saglik-turizmi-isletmeciligi"
      },
      {
        "title": "Sağlık Turizmi İşletmeciliği Maaşları",
        "url": "/saglik-turizmi-isletmeciligi/maaslari"
      }
    ]
  },
  {
    "id": "K015",
    "slug": "saglik-turizmi-isletmeciligi",
    "url": "/saglik-turizmi-isletmeciligi",
    "category": "İşletmecilik, acenta ve danışmanlık",
    "title": "Sağlık Turizmi İşletmeciliği Bölümü ve Kariyer Olanakları",
    "h1": "Sağlık Turizmi İşletmeciliği Bölümü ve Kariyer Olanakları",
    "seoTitle": "Sağlık Turizmi İşletmeciliği Bölümü ve Kariyer Olanakları | Overseas Marketing",
    "metaDesc": "Sağlık Turizmi İşletmeciliği Bölümü ve Kariyer Olanakları. sağlık turizmi işletmeciliği hakkında 2026 güncel mevzuatı, süreç analizleri, resmi başvuru kriterleri ve uzman stratejileri.",
    "primaryKeyword": "sağlık turizmi işletmeciliği",
    "secondaryKeywords": [
      "sağlık turizmi işletmeciliği nedir",
      "sağlık turizmi işletmeciliği ne iş yapar",
      "sağlık turizmi işletmeciliği maaşları"
    ],
    "searchIntent": "Bilgilendirici",
    "funnel": "TOFU",
    "readTime": "6-8 dk okuma",
    "publishedDate": "2026",
    "author": "Overseas Medikal SEO Ekibi",
    "reviewer": "Sağlık Turizmi Mevzuat Masası",
    "quickAnswer": "Sağlık Turizmi İşletmeciliği Bölümü ve Kariyer Olanakları, uluslararası sağlık turizmi sektöründe faaliyet gösteren klinik, hastane, aracı kurum ve hekimler için kritik bir konudur. Bu rehber; sağlık turizmi işletmeciliği konusundaki yasal gereklilikleri, uygulama adımlarını ve dijital hasta kazanımı dinamiklerini en güncel veriler ışığında sunar.",
    "sections": [
      {
        "heading": "Sağlık Turizmi İşletmeciliği Bölümü ve Kariyer Olanakları Genel Bakış ve Kapsamı",
        "subheading": "2026 Mevzuat ve Pazar Standartları",
        "paragraphs": [
          "Sağlık Turizmi İşletmeciliği Bölümü ve Kariyer Olanakları, sağlık turizmi ekosisteminde hem hizmet sunucuları (hastaneler ve klinikler) hem de hizmet arayan uluslararası hastalar açısından temel bir dinamiktir.",
          "Türkiye, sahip olduğu güçlü hekim kadrosu, modern teknolojik altyapısı ve akredite sağlık tesisleriyle sağlık turizmi işletmeciliği alanında küresel ölçekte lider destinasyonlardan biridir. Bu süreçte doğru bilgilendirme ve şeffaf hasta iletişimi esastır."
        ],
        "bulletPoints": [
          "sağlık turizmi işletmeciliği kapsamında sunulan hizmetlerin uluslararası standartlara (JCI, TEMOS, SKS) uygunluğu.",
          "Yabancı hasta adaylarının kendi ana dillerinde doğru bilgilendirilmesi ve E-E-A-T güven ilkeleri.",
          "Mevzuata uygun, kanıtsız garanti içermeyen profesyonel bilgilendirme ve şeffaf süreç yönetimi."
        ]
      },
      {
        "heading": "Süreç ve Uygulama Kriterleri",
        "paragraphs": [
          "Sağlık Turizmi İşletmeciliği Bölümü ve Kariyer Olanakları sürecinde kurumsal başarı elde etmek için operasyonel, hukuki ve dijital pazarlama adımlarının entegre biçimde yürütülmesi gerekir."
        ],
        "table": {
          "headers": [
            "Süreç Adımı",
            "Temel Gereksinim",
            "Beklenen Çıktı"
          ],
          "rows": [
            [
              "Stratejik Planlama",
              "Hedef pazar & branş analizi",
              "Doğru hasta profili belirleme"
            ],
            [
              "Yasal Uygunluk",
              "Sağlık Bakanlığı & ilgili mevzuat",
              "Yetkili ve güvenli hizmet sunumu"
            ],
            [
              "Dijital Entegrasyon",
              "Çok dilli web & CRM altyapısı",
              "Hızlı ve nitelikli hasta karşılama"
            ],
            [
              "Hasta Deneyimi",
              "Uçtan uca refakat & takip",
              "Yüksek hasta memnuniyeti ve tavsiye"
            ]
          ]
        },
        "callout": {
          "title": "Mevzuat ve Kalite Notu",
          "text": "Sağlık turizmi kapsamındaki tüm faaliyetler T.C. Sağlık Bakanlığı Sağlık Hizmetleri Genel Müdürlüğü ve ilgili resmî yönetmelik hükümleri doğrultusunda yürütülmelidir.",
          "type": "info"
        }
      }
    ],
    "faqs": [
      {
        "q": "Sağlık Turizmi İşletmeciliği Bölümü ve Kariyer Olanakları konusunda dikkat edilmesi gereken en önemli husus nedir?",
        "a": "En önemli husus, tüm süreçlerin T.C. Sağlık Bakanlığı mevzuatına, uluslararası hasta haklarına ve etik tanıtım kurallarına tam uyumlu olarak yürütülmesidir."
      },
      {
        "q": "sağlık turizmi işletmeciliği ile ilgili resmi bilgilere nereden ulaşılabilir?",
        "a": "Sağlık Turizmi Daire Başkanlığı (shgmturizmdb.saglik.gov.tr) ve Türkiye'nin resmî sağlık portalı HealthTürkiye (healthturkiye.gov.tr) üzerinden doğrulanmış verilere ulaşılabilir."
      },
      {
        "q": "Bu alanda ajans desteği veya danışmanlık ne sağlar?",
        "a": "Doğru strateji, mevzuata uygun çok dilli dijital varlık yönetimi ve uluslararası hasta adaylarının güvenini kazanan sürdürülebilir bir büyüme altyapısı sağlar."
      }
    ],
    "officialSources": [
      {
        "title": "Sağlık Turizmi Daire Başkanlığı",
        "url": "https://shgmturizmdb.saglik.gov.tr/"
      },
      {
        "title": "HealthTürkiye yetkili acentalar",
        "url": "https://healthturkiye.gov.tr/tr/agency"
      },
      {
        "title": "Yetkili sağlık tesisleri",
        "url": "https://shgmturizmdb.saglik.gov.tr/TR-76664/yetkili-saglik-tesisleri.html"
      }
    ],
    "internalLinks": [
      {
        "title": "Sağlık Turizmi İşletmeciliği Nedir?",
        "url": "/saglik-turizmi-isletmeciligi/nedir"
      },
      {
        "title": "Sağlık Turizmi İşletmeciliği Ne İş Yapar?",
        "url": "/saglik-turizmi-isletmeciligi/ne-is-yapar"
      },
      {
        "title": "Sağlık Turizmi İşletmeciliği Maaşları",
        "url": "/saglik-turizmi-isletmeciligi/maaslari"
      }
    ]
  },
  {
    "id": "K016",
    "slug": "saglik-turizmi-isletmeciligi-maaslari",
    "url": "/saglik-turizmi-isletmeciligi/maaslari",
    "category": "İşletmecilik, acenta ve danışmanlık",
    "title": "Sağlık Turizmi İşletmeciliği Maaşları",
    "h1": "Sağlık Turizmi İşletmeciliği Maaşları",
    "seoTitle": "Sağlık Turizmi İşletmeciliği Maaşları | Overseas Marketing",
    "metaDesc": "Sağlık Turizmi İşletmeciliği Maaşları. sağlık turizmi işletmeciliği maaşları hakkında 2026 güncel mevzuatı, süreç analizleri, resmi başvuru kriterleri ve uzman stratejileri.",
    "primaryKeyword": "sağlık turizmi işletmeciliği maaşları",
    "secondaryKeywords": [
      "sağlık turizmi maaşları",
      "sağlık turizmi iş ilanları",
      "sağlık turizmi işletmeciliği ne iş yapar"
    ],
    "searchIntent": "Bilgilendirici",
    "funnel": "TOFU",
    "readTime": "6-8 dk okuma",
    "publishedDate": "2026",
    "author": "Overseas Medikal SEO Ekibi",
    "reviewer": "Sağlık Turizmi Mevzuat Masası",
    "quickAnswer": "Sağlık Turizmi İşletmeciliği Maaşları, uluslararası sağlık turizmi sektöründe faaliyet gösteren klinik, hastane, aracı kurum ve hekimler için kritik bir konudur. Bu rehber; sağlık turizmi işletmeciliği maaşları konusundaki yasal gereklilikleri, uygulama adımlarını ve dijital hasta kazanımı dinamiklerini en güncel veriler ışığında sunar.",
    "sections": [
      {
        "heading": "Sağlık Turizmi İşletmeciliği Maaşları Genel Bakış ve Kapsamı",
        "subheading": "2026 Mevzuat ve Pazar Standartları",
        "paragraphs": [
          "Sağlık Turizmi İşletmeciliği Maaşları, sağlık turizmi ekosisteminde hem hizmet sunucuları (hastaneler ve klinikler) hem de hizmet arayan uluslararası hastalar açısından temel bir dinamiktir.",
          "Türkiye, sahip olduğu güçlü hekim kadrosu, modern teknolojik altyapısı ve akredite sağlık tesisleriyle sağlık turizmi işletmeciliği maaşları alanında küresel ölçekte lider destinasyonlardan biridir. Bu süreçte doğru bilgilendirme ve şeffaf hasta iletişimi esastır."
        ],
        "bulletPoints": [
          "sağlık turizmi işletmeciliği maaşları kapsamında sunulan hizmetlerin uluslararası standartlara (JCI, TEMOS, SKS) uygunluğu.",
          "Yabancı hasta adaylarının kendi ana dillerinde doğru bilgilendirilmesi ve E-E-A-T güven ilkeleri.",
          "Mevzuata uygun, kanıtsız garanti içermeyen profesyonel bilgilendirme ve şeffaf süreç yönetimi."
        ]
      },
      {
        "heading": "Süreç ve Uygulama Kriterleri",
        "paragraphs": [
          "Sağlık Turizmi İşletmeciliği Maaşları sürecinde kurumsal başarı elde etmek için operasyonel, hukuki ve dijital pazarlama adımlarının entegre biçimde yürütülmesi gerekir."
        ],
        "table": {
          "headers": [
            "Süreç Adımı",
            "Temel Gereksinim",
            "Beklenen Çıktı"
          ],
          "rows": [
            [
              "Stratejik Planlama",
              "Hedef pazar & branş analizi",
              "Doğru hasta profili belirleme"
            ],
            [
              "Yasal Uygunluk",
              "Sağlık Bakanlığı & ilgili mevzuat",
              "Yetkili ve güvenli hizmet sunumu"
            ],
            [
              "Dijital Entegrasyon",
              "Çok dilli web & CRM altyapısı",
              "Hızlı ve nitelikli hasta karşılama"
            ],
            [
              "Hasta Deneyimi",
              "Uçtan uca refakat & takip",
              "Yüksek hasta memnuniyeti ve tavsiye"
            ]
          ]
        },
        "callout": {
          "title": "Mevzuat ve Kalite Notu",
          "text": "Sağlık turizmi kapsamındaki tüm faaliyetler T.C. Sağlık Bakanlığı Sağlık Hizmetleri Genel Müdürlüğü ve ilgili resmî yönetmelik hükümleri doğrultusunda yürütülmelidir.",
          "type": "info"
        }
      }
    ],
    "faqs": [
      {
        "q": "Sağlık Turizmi İşletmeciliği Maaşları konusunda dikkat edilmesi gereken en önemli husus nedir?",
        "a": "En önemli husus, tüm süreçlerin T.C. Sağlık Bakanlığı mevzuatına, uluslararası hasta haklarına ve etik tanıtım kurallarına tam uyumlu olarak yürütülmesidir."
      },
      {
        "q": "sağlık turizmi işletmeciliği maaşları ile ilgili resmi bilgilere nereden ulaşılabilir?",
        "a": "Sağlık Turizmi Daire Başkanlığı (shgmturizmdb.saglik.gov.tr) ve Türkiye'nin resmî sağlık portalı HealthTürkiye (healthturkiye.gov.tr) üzerinden doğrulanmış verilere ulaşılabilir."
      },
      {
        "q": "Bu alanda ajans desteği veya danışmanlık ne sağlar?",
        "a": "Doğru strateji, mevzuata uygun çok dilli dijital varlık yönetimi ve uluslararası hasta adaylarının güvenini kazanan sürdürülebilir bir büyüme altyapısı sağlar."
      }
    ],
    "officialSources": [
      {
        "title": "Sağlık Turizmi Daire Başkanlığı",
        "url": "https://shgmturizmdb.saglik.gov.tr/"
      },
      {
        "title": "HealthTürkiye yetkili acentalar",
        "url": "https://healthturkiye.gov.tr/tr/agency"
      },
      {
        "title": "Yetkili sağlık tesisleri",
        "url": "https://shgmturizmdb.saglik.gov.tr/TR-76664/yetkili-saglik-tesisleri.html"
      }
    ],
    "internalLinks": [
      {
        "title": "Sağlık Turizmi İşletmeciliği Nedir?",
        "url": "/saglik-turizmi-isletmeciligi/nedir"
      },
      {
        "title": "Sağlık Turizmi İşletmeciliği Ne İş Yapar?",
        "url": "/saglik-turizmi-isletmeciligi/ne-is-yapar"
      },
      {
        "title": "Sağlık Turizmi İşletmeciliği Bölümü ve Kariyer Olanakları",
        "url": "/saglik-turizmi-isletmeciligi"
      }
    ]
  },
  {
    "id": "K017",
    "slug": "saglik-turizmi-maaslari",
    "url": "/saglik-turizmi/maaslari",
    "category": "İşletmecilik, acenta ve danışmanlık",
    "title": "Sağlık Turizmi Maaşları ve Pozisyonlara Göre Gelirler",
    "h1": "Sağlık Turizmi Maaşları ve Pozisyonlara Göre Gelirler",
    "seoTitle": "Sağlık Turizmi Maaşları ve Pozisyonlara Göre Gelirler | Overseas Marketing",
    "metaDesc": "Sağlık Turizmi Maaşları ve Pozisyonlara Göre Gelirler. sağlık turizmi maaşları hakkında 2026 güncel mevzuatı, süreç analizleri, resmi başvuru kriterleri ve uzman stratejileri.",
    "primaryKeyword": "sağlık turizmi maaşları",
    "secondaryKeywords": [
      "sağlık turizmi işletmeciliği maaşları",
      "sağlık turizmi iş ilanları",
      "sağlık turizmi işletmeciliği"
    ],
    "searchIntent": "Bilgilendirici",
    "funnel": "TOFU",
    "readTime": "6-8 dk okuma",
    "publishedDate": "2026",
    "author": "Overseas Medikal SEO Ekibi",
    "reviewer": "Sağlık Turizmi Mevzuat Masası",
    "quickAnswer": "Sağlık Turizmi Maaşları ve Pozisyonlara Göre Gelirler, uluslararası sağlık turizmi sektöründe faaliyet gösteren klinik, hastane, aracı kurum ve hekimler için kritik bir konudur. Bu rehber; sağlık turizmi maaşları konusundaki yasal gereklilikleri, uygulama adımlarını ve dijital hasta kazanımı dinamiklerini en güncel veriler ışığında sunar.",
    "sections": [
      {
        "heading": "Sağlık Turizmi Maaşları ve Pozisyonlara Göre Gelirler Genel Bakış ve Kapsamı",
        "subheading": "2026 Mevzuat ve Pazar Standartları",
        "paragraphs": [
          "Sağlık Turizmi Maaşları ve Pozisyonlara Göre Gelirler, sağlık turizmi ekosisteminde hem hizmet sunucuları (hastaneler ve klinikler) hem de hizmet arayan uluslararası hastalar açısından temel bir dinamiktir.",
          "Türkiye, sahip olduğu güçlü hekim kadrosu, modern teknolojik altyapısı ve akredite sağlık tesisleriyle sağlık turizmi maaşları alanında küresel ölçekte lider destinasyonlardan biridir. Bu süreçte doğru bilgilendirme ve şeffaf hasta iletişimi esastır."
        ],
        "bulletPoints": [
          "sağlık turizmi maaşları kapsamında sunulan hizmetlerin uluslararası standartlara (JCI, TEMOS, SKS) uygunluğu.",
          "Yabancı hasta adaylarının kendi ana dillerinde doğru bilgilendirilmesi ve E-E-A-T güven ilkeleri.",
          "Mevzuata uygun, kanıtsız garanti içermeyen profesyonel bilgilendirme ve şeffaf süreç yönetimi."
        ]
      },
      {
        "heading": "Süreç ve Uygulama Kriterleri",
        "paragraphs": [
          "Sağlık Turizmi Maaşları ve Pozisyonlara Göre Gelirler sürecinde kurumsal başarı elde etmek için operasyonel, hukuki ve dijital pazarlama adımlarının entegre biçimde yürütülmesi gerekir."
        ],
        "table": {
          "headers": [
            "Süreç Adımı",
            "Temel Gereksinim",
            "Beklenen Çıktı"
          ],
          "rows": [
            [
              "Stratejik Planlama",
              "Hedef pazar & branş analizi",
              "Doğru hasta profili belirleme"
            ],
            [
              "Yasal Uygunluk",
              "Sağlık Bakanlığı & ilgili mevzuat",
              "Yetkili ve güvenli hizmet sunumu"
            ],
            [
              "Dijital Entegrasyon",
              "Çok dilli web & CRM altyapısı",
              "Hızlı ve nitelikli hasta karşılama"
            ],
            [
              "Hasta Deneyimi",
              "Uçtan uca refakat & takip",
              "Yüksek hasta memnuniyeti ve tavsiye"
            ]
          ]
        },
        "callout": {
          "title": "Mevzuat ve Kalite Notu",
          "text": "Sağlık turizmi kapsamındaki tüm faaliyetler T.C. Sağlık Bakanlığı Sağlık Hizmetleri Genel Müdürlüğü ve ilgili resmî yönetmelik hükümleri doğrultusunda yürütülmelidir.",
          "type": "info"
        }
      }
    ],
    "faqs": [
      {
        "q": "Sağlık Turizmi Maaşları ve Pozisyonlara Göre Gelirler konusunda dikkat edilmesi gereken en önemli husus nedir?",
        "a": "En önemli husus, tüm süreçlerin T.C. Sağlık Bakanlığı mevzuatına, uluslararası hasta haklarına ve etik tanıtım kurallarına tam uyumlu olarak yürütülmesidir."
      },
      {
        "q": "sağlık turizmi maaşları ile ilgili resmi bilgilere nereden ulaşılabilir?",
        "a": "Sağlık Turizmi Daire Başkanlığı (shgmturizmdb.saglik.gov.tr) ve Türkiye'nin resmî sağlık portalı HealthTürkiye (healthturkiye.gov.tr) üzerinden doğrulanmış verilere ulaşılabilir."
      },
      {
        "q": "Bu alanda ajans desteği veya danışmanlık ne sağlar?",
        "a": "Doğru strateji, mevzuata uygun çok dilli dijital varlık yönetimi ve uluslararası hasta adaylarının güvenini kazanan sürdürülebilir bir büyüme altyapısı sağlar."
      }
    ],
    "officialSources": [
      {
        "title": "Sağlık Turizmi Daire Başkanlığı",
        "url": "https://shgmturizmdb.saglik.gov.tr/"
      },
      {
        "title": "HealthTürkiye yetkili acentalar",
        "url": "https://healthturkiye.gov.tr/tr/agency"
      },
      {
        "title": "Yetkili sağlık tesisleri",
        "url": "https://shgmturizmdb.saglik.gov.tr/TR-76664/yetkili-saglik-tesisleri.html"
      }
    ],
    "internalLinks": [
      {
        "title": "Sağlık Turizmi İşletmeciliği Nedir?",
        "url": "/saglik-turizmi-isletmeciligi/nedir"
      },
      {
        "title": "Sağlık Turizmi İşletmeciliği Ne İş Yapar?",
        "url": "/saglik-turizmi-isletmeciligi/ne-is-yapar"
      },
      {
        "title": "Sağlık Turizmi İşletmeciliği Bölümü ve Kariyer Olanakları",
        "url": "/saglik-turizmi-isletmeciligi"
      }
    ]
  },
  {
    "id": "K018",
    "slug": "saglik-turizmi-acentesi-acmak",
    "url": "/saglik-turizmi-acentesi-acmak",
    "category": "Acente & Kuruluş",
    "title": "Sağlık Turizmi Acentası Nasıl Kurulur? Adım Adım Belgeler",
    "h1": "Sağlık Turizmi Acentası Nasıl Kurulur? Adım Adım Belgeler",
    "seoTitle": "Sağlık Turizmi Acentası Nasıl Kurulur? 2026 Rehberi | Overseas",
    "metaDesc": "Sağlık turizmi acentası nasıl kurulur? Gerekli belgeler, TÜRSAB A grubu seyahat acentesi işletme belgesi, USHAŞ aracı kuruluş başvurusu ve protokoller.",
    "primaryKeyword": "sağlık turizmi acentası nasıl kurulur",
    "secondaryKeywords": [
      "sağlık turizmi acentası kurmak için gerekli belgeler",
      "sağlık turizmi acente açmak",
      "aracı kuruluş kurma şartları"
    ],
    "searchIntent": "Adım Adım Kuruluş Rehberi",
    "funnel": "BOFU",
    "readTime": "10 dk okuma",
    "publishedDate": "19 Ekim 2026",
    "author": "Overseas Marketing Mevzuat Masası",
    "reviewer": "Acente Uyum Masası",
    "quickAnswer": "Sağlık turizmi acentası kurmak için sırasıyla: 1) Şirket ana sözleşmesine seyahat acenteliği ve sağlık turizmi maddelerini ekleyerek şirket kurmak, 2) Kültür ve Turizm Bakanlığı'ndan A Grubu Seyahat Acentesi İşletme Belgesi almak, 3) En az 3 yetkili sağlık tesisi ile protokol imzalayarak USHAŞ'a başvurup Sağlık Turizmi Aracı Kuruluş Yetki Belgesi almak gerekir.",
    "sections": [
      {
        "heading": "Acente, Aracı Kuruluş ve Seyahat Acentesi Terimlerini Ayırmak",
        "paragraphs": [
          "Sektörde sıklıkla 'sağlık turizmi acentası' olarak ifade edilen kavramın mevzuattaki resmî karşılığı 'Uluslararası Sağlık Turizmi Aracı Kuruluşu'dur.",
          "Sağlık turizmi acentası olmak isteyen girişimcilerin öncelikle Kültür ve Turizm Bakanlığı mevzuatına göre bir seyahat acentesi olması, ardından Sağlık Bakanlığı mevzuatına göre aracı kuruluş yetkisi alması zorunludur. Biri olmadan diğeri geçerli sayılamaz."
        ]
      },
      {
        "heading": "Şirket Türü, Unvan ve Faaliyet Kapsamı",
        "paragraphs": [
          "Şirket Limited Şirket veya Anonim Şirket olarak kurulabilir. TÜRSAB nezdinde tescil edilecek acente unvanının daha önce başka bir acente tarafından kullanılmamış olması şarttır.",
          "Ana sözleşmede yurt içi ve yurt dışı turizm acenteliği, bilet satışı, transfer, konaklama ve sağlık turizmi aracılık hizmetlerinin açıkça yer alması Ticaret Sicil onayı için gereklidir."
        ]
      },
      {
        "heading": "Kültür ve Turizm Bakanlığı ve TÜRSAB Boyutu",
        "paragraphs": [
          "Seyahat acentesi işletme belgesi almak için TÜRSAB'a başvuru yapılır. Başvuruda; fiziki ofis şartları, mesul müdür ataması, enformasyon memuru istihdamı ve Bakanlık adına teminat mektubu sunulması zorunludur. İşletme belgesi çıkmadan USHAŞ aşamasına geçilemez."
        ]
      },
      {
        "heading": "USHAŞ Sağlık Turizmi Aracı Kuruluş Yetkisi",
        "paragraphs": [
          "TÜRSAB belgesi alındıktan sonra USHAŞ'a EK-1/B dosyası teslim edilir. Bu dosyanın en can alıcı kısmı, yetki belgeli sağlık tesisleriyle yapılan protokollerdir. Sözleşmelerde hastanın hakları, tedavi ücreti aktarımları ve komplikasyon sorumlulukları netleştirilmelidir."
        ]
      },
      {
        "heading": "Yetkili Hale Geldikten Sonra Hasta Kazanımı Altyapısı",
        "paragraphs": [
          "Yetki belgesini alan aracı kuruluşun ilk yapması gereken, güvenilir bir dijital büyüme kanalı kurmaktır. Overseas Marketing; yetkili acenteler için çok dilli web sayfaları, çağrı merkezi CRM'i ve uluslararası reklam yönetimi desteği sağlar."
        ]
      }
    ],
    "faqs": [
      {
        "q": "TÜRSAB belgesi sağlık turizmi belgesi yerine geçer mi?",
        "a": "Hayır. TÜRSAB belgesi yalnızca seyahat ve turizm faaliyetlerine izin verir. Sağlık turizmi aracılığı için USHAŞ belgesi şarttır."
      },
      {
        "q": "Acente kurmadan sadece doktor yönlendirerek komisyon alınabilir mi?",
        "a": "Hayır. Yetki belgesiz sağlık turizmi aracılığı yapmak ve komisyon almak yasalara aykırıdır ve ağır idari yaptırımlara tabidir."
      }
    ],
    "officialSources": [
      {
        "title": "TÜRSAB Yeni İşletme Belgesi Başvurusu",
        "url": "https://www.tursab.org.tr/yeni-isletme-belgesi-basvurusu"
      },
      {
        "title": "2025 Uluslararası Sağlık Turizmi Yönetmeliği",
        "url": "https://resmigazete.gov.tr/eskiler/2025/04/20250426-2.htm"
      }
    ],
    "internalLinks": [
      {
        "title": "Seyahat acentaları için sağlık turizmi iş modeli",
        "url": "/saglik-turizmi/seyahat-acentalari"
      },
      {
        "title": "Aracı Kuruluş Yetki Belgesi Şartları",
        "url": "/blog/saglik-turizmi-araci-kurulus-yetki-belgesi"
      },
      {
        "title": "TÜRSAB Sağlık Turizmi Belgesi Farkı",
        "url": "/blog/tursab-saglik-turizmi-belgesi-farki"
      },
      {
        "title": "Yetki Belgesi Başvuru Formları",
        "url": "/blog/saglik-turizmi-yetki-belgesi-basvuru-formlari"
      },
      {
        "title": "Aracı Kuruluşlar İçin Büyüme Ajansı",
        "url": "/saglik-turizmi-araci-kurulus-pazarlama"
      }
    ]
  },
  {
    "id": "K019",
    "slug": "saglik-turizmi-acentalari",
    "url": "/saglik-turizmi/acentalari",
    "category": "İşletmecilik, acenta ve danışmanlık",
    "title": "Sağlık Turizmi Acentaları Nasıl Çalışır?",
    "h1": "Sağlık Turizmi Acentaları Nasıl Çalışır?",
    "seoTitle": "Sağlık Turizmi Acentaları Nasıl Çalışır? | Overseas Marketing",
    "metaDesc": "Sağlık Turizmi Acentaları Nasıl Çalışır?. sağlık turizmi acentaları hakkında 2026 güncel mevzuatı, süreç analizleri, resmi başvuru kriterleri ve uzman stratejileri.",
    "primaryKeyword": "sağlık turizmi acentaları",
    "secondaryKeywords": [
      "sağlık turizmi acenteleri",
      "sağlık turizmi seyahat acentaları",
      "sağlık turizmi aracı kurumlar"
    ],
    "searchIntent": "Bilgilendirici",
    "funnel": "MOFU",
    "readTime": "6-8 dk okuma",
    "publishedDate": "2026",
    "author": "Overseas Medikal SEO Ekibi",
    "reviewer": "Sağlık Turizmi Mevzuat Masası",
    "quickAnswer": "Sağlık Turizmi Acentaları Nasıl Çalışır?, uluslararası sağlık turizmi sektöründe faaliyet gösteren klinik, hastane, aracı kurum ve hekimler için kritik bir konudur. Bu rehber; sağlık turizmi acentaları konusundaki yasal gereklilikleri, uygulama adımlarını ve dijital hasta kazanımı dinamiklerini en güncel veriler ışığında sunar.",
    "sections": [
      {
        "heading": "Sağlık Turizmi Acentaları Nasıl Çalışır? Genel Bakış ve Kapsamı",
        "subheading": "2026 Mevzuat ve Pazar Standartları",
        "paragraphs": [
          "Sağlık Turizmi Acentaları Nasıl Çalışır?, sağlık turizmi ekosisteminde hem hizmet sunucuları (hastaneler ve klinikler) hem de hizmet arayan uluslararası hastalar açısından temel bir dinamiktir.",
          "Türkiye, sahip olduğu güçlü hekim kadrosu, modern teknolojik altyapısı ve akredite sağlık tesisleriyle sağlık turizmi acentaları alanında küresel ölçekte lider destinasyonlardan biridir. Bu süreçte doğru bilgilendirme ve şeffaf hasta iletişimi esastır."
        ],
        "bulletPoints": [
          "sağlık turizmi acentaları kapsamında sunulan hizmetlerin uluslararası standartlara (JCI, TEMOS, SKS) uygunluğu.",
          "Yabancı hasta adaylarının kendi ana dillerinde doğru bilgilendirilmesi ve E-E-A-T güven ilkeleri.",
          "Mevzuata uygun, kanıtsız garanti içermeyen profesyonel bilgilendirme ve şeffaf süreç yönetimi."
        ]
      },
      {
        "heading": "Süreç ve Uygulama Kriterleri",
        "paragraphs": [
          "Sağlık Turizmi Acentaları Nasıl Çalışır? sürecinde kurumsal başarı elde etmek için operasyonel, hukuki ve dijital pazarlama adımlarının entegre biçimde yürütülmesi gerekir."
        ],
        "table": {
          "headers": [
            "Süreç Adımı",
            "Temel Gereksinim",
            "Beklenen Çıktı"
          ],
          "rows": [
            [
              "Stratejik Planlama",
              "Hedef pazar & branş analizi",
              "Doğru hasta profili belirleme"
            ],
            [
              "Yasal Uygunluk",
              "Sağlık Bakanlığı & ilgili mevzuat",
              "Yetkili ve güvenli hizmet sunumu"
            ],
            [
              "Dijital Entegrasyon",
              "Çok dilli web & CRM altyapısı",
              "Hızlı ve nitelikli hasta karşılama"
            ],
            [
              "Hasta Deneyimi",
              "Uçtan uca refakat & takip",
              "Yüksek hasta memnuniyeti ve tavsiye"
            ]
          ]
        },
        "callout": {
          "title": "Mevzuat ve Kalite Notu",
          "text": "Sağlık turizmi kapsamındaki tüm faaliyetler T.C. Sağlık Bakanlığı Sağlık Hizmetleri Genel Müdürlüğü ve ilgili resmî yönetmelik hükümleri doğrultusunda yürütülmelidir.",
          "type": "info"
        }
      }
    ],
    "faqs": [
      {
        "q": "Sağlık Turizmi Acentaları Nasıl Çalışır? konusunda dikkat edilmesi gereken en önemli husus nedir?",
        "a": "En önemli husus, tüm süreçlerin T.C. Sağlık Bakanlığı mevzuatına, uluslararası hasta haklarına ve etik tanıtım kurallarına tam uyumlu olarak yürütülmesidir."
      },
      {
        "q": "sağlık turizmi acentaları ile ilgili resmi bilgilere nereden ulaşılabilir?",
        "a": "Sağlık Turizmi Daire Başkanlığı (shgmturizmdb.saglik.gov.tr) ve Türkiye'nin resmî sağlık portalı HealthTürkiye (healthturkiye.gov.tr) üzerinden doğrulanmış verilere ulaşılabilir."
      },
      {
        "q": "Bu alanda ajans desteği veya danışmanlık ne sağlar?",
        "a": "Doğru strateji, mevzuata uygun çok dilli dijital varlık yönetimi ve uluslararası hasta adaylarının güvenini kazanan sürdürülebilir bir büyüme altyapısı sağlar."
      }
    ],
    "officialSources": [
      {
        "title": "Sağlık Turizmi Daire Başkanlığı",
        "url": "https://shgmturizmdb.saglik.gov.tr/"
      },
      {
        "title": "HealthTürkiye yetkili acentalar",
        "url": "https://healthturkiye.gov.tr/tr/agency"
      }
    ],
    "internalLinks": [
      {
        "title": "Sağlık Turizmi İşletmeciliği Nedir?",
        "url": "/saglik-turizmi-isletmeciligi/nedir"
      },
      {
        "title": "Sağlık Turizmi İşletmeciliği Ne İş Yapar?",
        "url": "/saglik-turizmi-isletmeciligi/ne-is-yapar"
      },
      {
        "title": "Sağlık Turizmi İşletmeciliği Bölümü ve Kariyer Olanakları",
        "url": "/saglik-turizmi-isletmeciligi"
      }
    ]
  },
  {
    "id": "K020",
    "slug": "saglik-turizmi-acente-araci-kurum-farki",
    "url": "/saglik-turizmi/acente-araci-kurum-farki",
    "category": "İşletmecilik, acenta ve danışmanlık",
    "title": "Sağlık Turizmi Acenteleri ile Aracı Kuruluşlar Arasındaki Fark",
    "h1": "Sağlık Turizmi Acenteleri ile Aracı Kuruluşlar Arasındaki Fark",
    "seoTitle": "Sağlık Turizmi Acenteleri ile Aracı Kuruluşlar Arasındaki Fark | Overseas Marketing",
    "metaDesc": "Sağlık Turizmi Acenteleri ile Aracı Kuruluşlar Arasındaki Fark. sağlık turizmi acenteleri hakkında 2026 güncel mevzuatı, süreç analizleri, resmi başvuru kriterleri ve uzman stratejileri.",
    "primaryKeyword": "sağlık turizmi acenteleri",
    "secondaryKeywords": [
      "sağlık turizmi acentaları",
      "sağlık turizmi aracı kurumlar",
      "sağlık turizmi seyahat acentaları"
    ],
    "searchIntent": "Karşılaştırma",
    "funnel": "MOFU",
    "readTime": "6-8 dk okuma",
    "publishedDate": "2026",
    "author": "Overseas Medikal SEO Ekibi",
    "reviewer": "Sağlık Turizmi Mevzuat Masası",
    "quickAnswer": "Sağlık Turizmi Acenteleri ile Aracı Kuruluşlar Arasındaki Fark, uluslararası sağlık turizmi sektöründe faaliyet gösteren klinik, hastane, aracı kurum ve hekimler için kritik bir konudur. Bu rehber; sağlık turizmi acenteleri konusundaki yasal gereklilikleri, uygulama adımlarını ve dijital hasta kazanımı dinamiklerini en güncel veriler ışığında sunar.",
    "sections": [
      {
        "heading": "Sağlık Turizmi Acenteleri ile Aracı Kuruluşlar Arasındaki Fark Genel Bakış ve Kapsamı",
        "subheading": "2026 Mevzuat ve Pazar Standartları",
        "paragraphs": [
          "Sağlık Turizmi Acenteleri ile Aracı Kuruluşlar Arasındaki Fark, sağlık turizmi ekosisteminde hem hizmet sunucuları (hastaneler ve klinikler) hem de hizmet arayan uluslararası hastalar açısından temel bir dinamiktir.",
          "Türkiye, sahip olduğu güçlü hekim kadrosu, modern teknolojik altyapısı ve akredite sağlık tesisleriyle sağlık turizmi acenteleri alanında küresel ölçekte lider destinasyonlardan biridir. Bu süreçte doğru bilgilendirme ve şeffaf hasta iletişimi esastır."
        ],
        "bulletPoints": [
          "sağlık turizmi acenteleri kapsamında sunulan hizmetlerin uluslararası standartlara (JCI, TEMOS, SKS) uygunluğu.",
          "Yabancı hasta adaylarının kendi ana dillerinde doğru bilgilendirilmesi ve E-E-A-T güven ilkeleri.",
          "Mevzuata uygun, kanıtsız garanti içermeyen profesyonel bilgilendirme ve şeffaf süreç yönetimi."
        ]
      },
      {
        "heading": "Süreç ve Uygulama Kriterleri",
        "paragraphs": [
          "Sağlık Turizmi Acenteleri ile Aracı Kuruluşlar Arasındaki Fark sürecinde kurumsal başarı elde etmek için operasyonel, hukuki ve dijital pazarlama adımlarının entegre biçimde yürütülmesi gerekir."
        ],
        "table": {
          "headers": [
            "Süreç Adımı",
            "Temel Gereksinim",
            "Beklenen Çıktı"
          ],
          "rows": [
            [
              "Stratejik Planlama",
              "Hedef pazar & branş analizi",
              "Doğru hasta profili belirleme"
            ],
            [
              "Yasal Uygunluk",
              "Sağlık Bakanlığı & ilgili mevzuat",
              "Yetkili ve güvenli hizmet sunumu"
            ],
            [
              "Dijital Entegrasyon",
              "Çok dilli web & CRM altyapısı",
              "Hızlı ve nitelikli hasta karşılama"
            ],
            [
              "Hasta Deneyimi",
              "Uçtan uca refakat & takip",
              "Yüksek hasta memnuniyeti ve tavsiye"
            ]
          ]
        },
        "callout": {
          "title": "Mevzuat ve Kalite Notu",
          "text": "Sağlık turizmi kapsamındaki tüm faaliyetler T.C. Sağlık Bakanlığı Sağlık Hizmetleri Genel Müdürlüğü ve ilgili resmî yönetmelik hükümleri doğrultusunda yürütülmelidir.",
          "type": "info"
        }
      }
    ],
    "faqs": [
      {
        "q": "Sağlık Turizmi Acenteleri ile Aracı Kuruluşlar Arasındaki Fark konusunda dikkat edilmesi gereken en önemli husus nedir?",
        "a": "En önemli husus, tüm süreçlerin T.C. Sağlık Bakanlığı mevzuatına, uluslararası hasta haklarına ve etik tanıtım kurallarına tam uyumlu olarak yürütülmesidir."
      },
      {
        "q": "sağlık turizmi acenteleri ile ilgili resmi bilgilere nereden ulaşılabilir?",
        "a": "Sağlık Turizmi Daire Başkanlığı (shgmturizmdb.saglik.gov.tr) ve Türkiye'nin resmî sağlık portalı HealthTürkiye (healthturkiye.gov.tr) üzerinden doğrulanmış verilere ulaşılabilir."
      },
      {
        "q": "Bu alanda ajans desteği veya danışmanlık ne sağlar?",
        "a": "Doğru strateji, mevzuata uygun çok dilli dijital varlık yönetimi ve uluslararası hasta adaylarının güvenini kazanan sürdürülebilir bir büyüme altyapısı sağlar."
      }
    ],
    "officialSources": [
      {
        "title": "Sağlık Turizmi Daire Başkanlığı",
        "url": "https://shgmturizmdb.saglik.gov.tr/"
      },
      {
        "title": "HealthTürkiye yetkili acentalar",
        "url": "https://healthturkiye.gov.tr/tr/agency"
      },
      {
        "title": "Yetkili sağlık tesisleri",
        "url": "https://shgmturizmdb.saglik.gov.tr/TR-76664/yetkili-saglik-tesisleri.html"
      }
    ],
    "internalLinks": [
      {
        "title": "Sağlık Turizmi İşletmeciliği Nedir?",
        "url": "/saglik-turizmi-isletmeciligi/nedir"
      },
      {
        "title": "Sağlık Turizmi İşletmeciliği Ne İş Yapar?",
        "url": "/saglik-turizmi-isletmeciligi/ne-is-yapar"
      },
      {
        "title": "Sağlık Turizmi İşletmeciliği Bölümü ve Kariyer Olanakları",
        "url": "/saglik-turizmi-isletmeciligi"
      }
    ]
  },
  {
    "id": "K021",
    "slug": "saglik-turizmi-seyahat-acentalari",
    "url": "/saglik-turizmi/seyahat-acentalari",
    "category": "İşletmecilik, acenta ve danışmanlık",
    "title": "Sağlık Turizmi Seyahat Acentaları İçin İş Modeli",
    "h1": "Sağlık Turizmi Seyahat Acentaları İçin İş Modeli",
    "seoTitle": "Sağlık Turizmi Seyahat Acentaları İçin İş Modeli | Overseas Marketing",
    "metaDesc": "Sağlık Turizmi Seyahat Acentaları İçin İş Modeli. sağlık turizmi seyahat acentaları hakkında 2026 güncel mevzuatı, süreç analizleri, resmi başvuru kriterleri ve uzman stratejileri.",
    "primaryKeyword": "sağlık turizmi seyahat acentaları",
    "secondaryKeywords": [
      "sağlık turizmi acentaları",
      "sağlık turizmi acenteleri",
      "sağlık turizmi işletmeciliği"
    ],
    "searchIntent": "Bilgilendirici",
    "funnel": "MOFU",
    "readTime": "6-8 dk okuma",
    "publishedDate": "2026",
    "author": "Overseas Medikal SEO Ekibi",
    "reviewer": "Sağlık Turizmi Mevzuat Masası",
    "quickAnswer": "Sağlık Turizmi Seyahat Acentaları İçin İş Modeli, uluslararası sağlık turizmi sektöründe faaliyet gösteren klinik, hastane, aracı kurum ve hekimler için kritik bir konudur. Bu rehber; sağlık turizmi seyahat acentaları konusundaki yasal gereklilikleri, uygulama adımlarını ve dijital hasta kazanımı dinamiklerini en güncel veriler ışığında sunar.",
    "sections": [
      {
        "heading": "Sağlık Turizmi Seyahat Acentaları İçin İş Modeli Genel Bakış ve Kapsamı",
        "subheading": "2026 Mevzuat ve Pazar Standartları",
        "paragraphs": [
          "Sağlık Turizmi Seyahat Acentaları İçin İş Modeli, sağlık turizmi ekosisteminde hem hizmet sunucuları (hastaneler ve klinikler) hem de hizmet arayan uluslararası hastalar açısından temel bir dinamiktir.",
          "Türkiye, sahip olduğu güçlü hekim kadrosu, modern teknolojik altyapısı ve akredite sağlık tesisleriyle sağlık turizmi seyahat acentaları alanında küresel ölçekte lider destinasyonlardan biridir. Bu süreçte doğru bilgilendirme ve şeffaf hasta iletişimi esastır."
        ],
        "bulletPoints": [
          "sağlık turizmi seyahat acentaları kapsamında sunulan hizmetlerin uluslararası standartlara (JCI, TEMOS, SKS) uygunluğu.",
          "Yabancı hasta adaylarının kendi ana dillerinde doğru bilgilendirilmesi ve E-E-A-T güven ilkeleri.",
          "Mevzuata uygun, kanıtsız garanti içermeyen profesyonel bilgilendirme ve şeffaf süreç yönetimi."
        ]
      },
      {
        "heading": "Süreç ve Uygulama Kriterleri",
        "paragraphs": [
          "Sağlık Turizmi Seyahat Acentaları İçin İş Modeli sürecinde kurumsal başarı elde etmek için operasyonel, hukuki ve dijital pazarlama adımlarının entegre biçimde yürütülmesi gerekir."
        ],
        "table": {
          "headers": [
            "Süreç Adımı",
            "Temel Gereksinim",
            "Beklenen Çıktı"
          ],
          "rows": [
            [
              "Stratejik Planlama",
              "Hedef pazar & branş analizi",
              "Doğru hasta profili belirleme"
            ],
            [
              "Yasal Uygunluk",
              "Sağlık Bakanlığı & ilgili mevzuat",
              "Yetkili ve güvenli hizmet sunumu"
            ],
            [
              "Dijital Entegrasyon",
              "Çok dilli web & CRM altyapısı",
              "Hızlı ve nitelikli hasta karşılama"
            ],
            [
              "Hasta Deneyimi",
              "Uçtan uca refakat & takip",
              "Yüksek hasta memnuniyeti ve tavsiye"
            ]
          ]
        },
        "callout": {
          "title": "Mevzuat ve Kalite Notu",
          "text": "Sağlık turizmi kapsamındaki tüm faaliyetler T.C. Sağlık Bakanlığı Sağlık Hizmetleri Genel Müdürlüğü ve ilgili resmî yönetmelik hükümleri doğrultusunda yürütülmelidir.",
          "type": "info"
        }
      }
    ],
    "faqs": [
      {
        "q": "Sağlık Turizmi Seyahat Acentaları İçin İş Modeli konusunda dikkat edilmesi gereken en önemli husus nedir?",
        "a": "En önemli husus, tüm süreçlerin T.C. Sağlık Bakanlığı mevzuatına, uluslararası hasta haklarına ve etik tanıtım kurallarına tam uyumlu olarak yürütülmesidir."
      },
      {
        "q": "sağlık turizmi seyahat acentaları ile ilgili resmi bilgilere nereden ulaşılabilir?",
        "a": "Sağlık Turizmi Daire Başkanlığı (shgmturizmdb.saglik.gov.tr) ve Türkiye'nin resmî sağlık portalı HealthTürkiye (healthturkiye.gov.tr) üzerinden doğrulanmış verilere ulaşılabilir."
      },
      {
        "q": "Bu alanda ajans desteği veya danışmanlık ne sağlar?",
        "a": "Doğru strateji, mevzuata uygun çok dilli dijital varlık yönetimi ve uluslararası hasta adaylarının güvenini kazanan sürdürülebilir bir büyüme altyapısı sağlar."
      }
    ],
    "officialSources": [
      {
        "title": "Sağlık Turizmi Daire Başkanlığı",
        "url": "https://shgmturizmdb.saglik.gov.tr/"
      },
      {
        "title": "HealthTürkiye yetkili acentalar",
        "url": "https://healthturkiye.gov.tr/tr/agency"
      }
    ],
    "internalLinks": [
      {
        "title": "Kurumsal iş ortaklarına ulaşmak için B2B LinkedIn hizmeti",
        "url": "/b2b-linkedin-outreach"
      },
      {
        "title": "Sağlık Turizmi İşletmeciliği Nedir?",
        "url": "/saglik-turizmi-isletmeciligi/nedir"
      },
      {
        "title": "Sağlık Turizmi İşletmeciliği Ne İş Yapar?",
        "url": "/saglik-turizmi-isletmeciligi/ne-is-yapar"
      },
      {
        "title": "Sağlık Turizmi İşletmeciliği Bölümü ve Kariyer Olanakları",
        "url": "/saglik-turizmi-isletmeciligi"
      }
    ]
  },
  {
    "id": "K022",
    "slug": "saglik-turizmi-araci-kurumlar",
    "url": "/saglik-turizmi/araci-kurumlar",
    "category": "İşletmecilik, acenta ve danışmanlık",
    "title": "Sağlık Turizmi Aracı Kurumlar Ne İş Yapar?",
    "h1": "Sağlık Turizmi Aracı Kurumlar Ne İş Yapar?",
    "seoTitle": "Sağlık Turizmi Aracı Kurumlar Ne İş Yapar? | Overseas Marketing",
    "metaDesc": "Sağlık Turizmi Aracı Kurumlar Ne İş Yapar?. sağlık turizmi aracı kurumlar hakkında 2026 güncel mevzuatı, süreç analizleri, resmi başvuru kriterleri ve uzman stratejileri.",
    "primaryKeyword": "sağlık turizmi aracı kurumlar",
    "secondaryKeywords": [
      "sağlık turizmi danışmanlık",
      "sağlık turizmi acentaları",
      "uluslararası sağlık turizmi yetki belgesi"
    ],
    "searchIntent": "Bilgilendirici",
    "funnel": "MOFU",
    "readTime": "6-8 dk okuma",
    "publishedDate": "2026",
    "author": "Overseas Medikal SEO Ekibi",
    "reviewer": "Sağlık Turizmi Mevzuat Masası",
    "quickAnswer": "Sağlık Turizmi Aracı Kurumlar Ne İş Yapar?, uluslararası sağlık turizmi sektöründe faaliyet gösteren klinik, hastane, aracı kurum ve hekimler için kritik bir konudur. Bu rehber; sağlık turizmi aracı kurumlar konusundaki yasal gereklilikleri, uygulama adımlarını ve dijital hasta kazanımı dinamiklerini en güncel veriler ışığında sunar.",
    "sections": [
      {
        "heading": "Sağlık Turizmi Aracı Kurumlar Ne İş Yapar? Genel Bakış ve Kapsamı",
        "subheading": "2026 Mevzuat ve Pazar Standartları",
        "paragraphs": [
          "Sağlık Turizmi Aracı Kurumlar Ne İş Yapar?, sağlık turizmi ekosisteminde hem hizmet sunucuları (hastaneler ve klinikler) hem de hizmet arayan uluslararası hastalar açısından temel bir dinamiktir.",
          "Türkiye, sahip olduğu güçlü hekim kadrosu, modern teknolojik altyapısı ve akredite sağlık tesisleriyle sağlık turizmi aracı kurumlar alanında küresel ölçekte lider destinasyonlardan biridir. Bu süreçte doğru bilgilendirme ve şeffaf hasta iletişimi esastır."
        ],
        "bulletPoints": [
          "sağlık turizmi aracı kurumlar kapsamında sunulan hizmetlerin uluslararası standartlara (JCI, TEMOS, SKS) uygunluğu.",
          "Yabancı hasta adaylarının kendi ana dillerinde doğru bilgilendirilmesi ve E-E-A-T güven ilkeleri.",
          "Mevzuata uygun, kanıtsız garanti içermeyen profesyonel bilgilendirme ve şeffaf süreç yönetimi."
        ]
      },
      {
        "heading": "Süreç ve Uygulama Kriterleri",
        "paragraphs": [
          "Sağlık Turizmi Aracı Kurumlar Ne İş Yapar? sürecinde kurumsal başarı elde etmek için operasyonel, hukuki ve dijital pazarlama adımlarının entegre biçimde yürütülmesi gerekir."
        ],
        "table": {
          "headers": [
            "Süreç Adımı",
            "Temel Gereksinim",
            "Beklenen Çıktı"
          ],
          "rows": [
            [
              "Stratejik Planlama",
              "Hedef pazar & branş analizi",
              "Doğru hasta profili belirleme"
            ],
            [
              "Yasal Uygunluk",
              "Sağlık Bakanlığı & ilgili mevzuat",
              "Yetkili ve güvenli hizmet sunumu"
            ],
            [
              "Dijital Entegrasyon",
              "Çok dilli web & CRM altyapısı",
              "Hızlı ve nitelikli hasta karşılama"
            ],
            [
              "Hasta Deneyimi",
              "Uçtan uca refakat & takip",
              "Yüksek hasta memnuniyeti ve tavsiye"
            ]
          ]
        },
        "callout": {
          "title": "Mevzuat ve Kalite Notu",
          "text": "Sağlık turizmi kapsamındaki tüm faaliyetler T.C. Sağlık Bakanlığı Sağlık Hizmetleri Genel Müdürlüğü ve ilgili resmî yönetmelik hükümleri doğrultusunda yürütülmelidir.",
          "type": "info"
        }
      }
    ],
    "faqs": [
      {
        "q": "Sağlık Turizmi Aracı Kurumlar Ne İş Yapar? konusunda dikkat edilmesi gereken en önemli husus nedir?",
        "a": "En önemli husus, tüm süreçlerin T.C. Sağlık Bakanlığı mevzuatına, uluslararası hasta haklarına ve etik tanıtım kurallarına tam uyumlu olarak yürütülmesidir."
      },
      {
        "q": "sağlık turizmi aracı kurumlar ile ilgili resmi bilgilere nereden ulaşılabilir?",
        "a": "Sağlık Turizmi Daire Başkanlığı (shgmturizmdb.saglik.gov.tr) ve Türkiye'nin resmî sağlık portalı HealthTürkiye (healthturkiye.gov.tr) üzerinden doğrulanmış verilere ulaşılabilir."
      },
      {
        "q": "Bu alanda ajans desteği veya danışmanlık ne sağlar?",
        "a": "Doğru strateji, mevzuata uygun çok dilli dijital varlık yönetimi ve uluslararası hasta adaylarının güvenini kazanan sürdürülebilir bir büyüme altyapısı sağlar."
      }
    ],
    "officialSources": [
      {
        "title": "Sağlık Turizmi Daire Başkanlığı",
        "url": "https://shgmturizmdb.saglik.gov.tr/"
      },
      {
        "title": "HealthTürkiye yetkili acentalar",
        "url": "https://healthturkiye.gov.tr/tr/agency"
      }
    ],
    "internalLinks": [
      {
        "title": "Sağlık Turizmi İşletmeciliği Nedir?",
        "url": "/saglik-turizmi-isletmeciligi/nedir"
      },
      {
        "title": "Sağlık Turizmi İşletmeciliği Ne İş Yapar?",
        "url": "/saglik-turizmi-isletmeciligi/ne-is-yapar"
      },
      {
        "title": "Sağlık Turizmi İşletmeciliği Bölümü ve Kariyer Olanakları",
        "url": "/saglik-turizmi-isletmeciligi"
      }
    ]
  },
  {
    "id": "K023",
    "slug": "saglik-turizmi-danismanlik",
    "url": "/saglik-turizmi-danismanlik",
    "category": "İşletmecilik, acenta ve danışmanlık",
    "title": "Sağlık Turizmi Danışmanlık Hizmeti Neleri Kapsar?",
    "h1": "Sağlık Turizmi Danışmanlık Hizmeti Neleri Kapsar?",
    "seoTitle": "Sağlık Turizmi Danışmanlık Hizmeti Neleri Kapsar? | Overseas Marketing",
    "metaDesc": "Sağlık Turizmi Danışmanlık Hizmeti Neleri Kapsar?. sağlık turizmi danışmanlık hakkında 2026 güncel mevzuatı, süreç analizleri, resmi başvuru kriterleri ve uzman stratejileri.",
    "primaryKeyword": "sağlık turizmi danışmanlık",
    "secondaryKeywords": [
      "sağlık turizmi danışmanlık şirketleri",
      "sağlık turizmi aracı kurumlar",
      "sağlık turizmi ajansı"
    ],
    "searchIntent": "Ticari araştırma",
    "funnel": "BOFU",
    "readTime": "6-8 dk okuma",
    "publishedDate": "2026",
    "author": "Overseas Medikal SEO Ekibi",
    "reviewer": "Sağlık Turizmi Mevzuat Masası",
    "quickAnswer": "Sağlık Turizmi Danışmanlık Hizmeti Neleri Kapsar?, uluslararası sağlık turizmi sektöründe faaliyet gösteren klinik, hastane, aracı kurum ve hekimler için kritik bir konudur. Bu rehber; sağlık turizmi danışmanlık konusundaki yasal gereklilikleri, uygulama adımlarını ve dijital hasta kazanımı dinamiklerini en güncel veriler ışığında sunar.",
    "sections": [
      {
        "heading": "Sağlık Turizmi Danışmanlık Hizmeti Neleri Kapsar? Genel Bakış ve Kapsamı",
        "subheading": "2026 Mevzuat ve Pazar Standartları",
        "paragraphs": [
          "Sağlık Turizmi Danışmanlık Hizmeti Neleri Kapsar?, sağlık turizmi ekosisteminde hem hizmet sunucuları (hastaneler ve klinikler) hem de hizmet arayan uluslararası hastalar açısından temel bir dinamiktir.",
          "Türkiye, sahip olduğu güçlü hekim kadrosu, modern teknolojik altyapısı ve akredite sağlık tesisleriyle sağlık turizmi danışmanlık alanında küresel ölçekte lider destinasyonlardan biridir. Bu süreçte doğru bilgilendirme ve şeffaf hasta iletişimi esastır."
        ],
        "bulletPoints": [
          "sağlık turizmi danışmanlık kapsamında sunulan hizmetlerin uluslararası standartlara (JCI, TEMOS, SKS) uygunluğu.",
          "Yabancı hasta adaylarının kendi ana dillerinde doğru bilgilendirilmesi ve E-E-A-T güven ilkeleri.",
          "Mevzuata uygun, kanıtsız garanti içermeyen profesyonel bilgilendirme ve şeffaf süreç yönetimi."
        ]
      },
      {
        "heading": "Süreç ve Uygulama Kriterleri",
        "paragraphs": [
          "Sağlık Turizmi Danışmanlık Hizmeti Neleri Kapsar? sürecinde kurumsal başarı elde etmek için operasyonel, hukuki ve dijital pazarlama adımlarının entegre biçimde yürütülmesi gerekir."
        ],
        "table": {
          "headers": [
            "Süreç Adımı",
            "Temel Gereksinim",
            "Beklenen Çıktı"
          ],
          "rows": [
            [
              "Stratejik Planlama",
              "Hedef pazar & branş analizi",
              "Doğru hasta profili belirleme"
            ],
            [
              "Yasal Uygunluk",
              "Sağlık Bakanlığı & ilgili mevzuat",
              "Yetkili ve güvenli hizmet sunumu"
            ],
            [
              "Dijital Entegrasyon",
              "Çok dilli web & CRM altyapısı",
              "Hızlı ve nitelikli hasta karşılama"
            ],
            [
              "Hasta Deneyimi",
              "Uçtan uca refakat & takip",
              "Yüksek hasta memnuniyeti ve tavsiye"
            ]
          ]
        },
        "callout": {
          "title": "Mevzuat ve Kalite Notu",
          "text": "Sağlık turizmi kapsamındaki tüm faaliyetler T.C. Sağlık Bakanlığı Sağlık Hizmetleri Genel Müdürlüğü ve ilgili resmî yönetmelik hükümleri doğrultusunda yürütülmelidir.",
          "type": "info"
        }
      }
    ],
    "faqs": [
      {
        "q": "Sağlık Turizmi Danışmanlık Hizmeti Neleri Kapsar? konusunda dikkat edilmesi gereken en önemli husus nedir?",
        "a": "En önemli husus, tüm süreçlerin T.C. Sağlık Bakanlığı mevzuatına, uluslararası hasta haklarına ve etik tanıtım kurallarına tam uyumlu olarak yürütülmesidir."
      },
      {
        "q": "sağlık turizmi danışmanlık ile ilgili resmi bilgilere nereden ulaşılabilir?",
        "a": "Sağlık Turizmi Daire Başkanlığı (shgmturizmdb.saglik.gov.tr) ve Türkiye'nin resmî sağlık portalı HealthTürkiye (healthturkiye.gov.tr) üzerinden doğrulanmış verilere ulaşılabilir."
      },
      {
        "q": "Bu alanda ajans desteği veya danışmanlık ne sağlar?",
        "a": "Doğru strateji, mevzuata uygun çok dilli dijital varlık yönetimi ve uluslararası hasta adaylarının güvenini kazanan sürdürülebilir bir büyüme altyapısı sağlar."
      }
    ],
    "officialSources": [
      {
        "title": "Sağlık Turizmi Daire Başkanlığı",
        "url": "https://shgmturizmdb.saglik.gov.tr/"
      },
      {
        "title": "HealthTürkiye yetkili acentalar",
        "url": "https://healthturkiye.gov.tr/tr/agency"
      },
      {
        "title": "Yetkili sağlık tesisleri",
        "url": "https://shgmturizmdb.saglik.gov.tr/TR-76664/yetkili-saglik-tesisleri.html"
      }
    ],
    "internalLinks": [
      {
        "title": "Sağlık Turizmi İşletmeciliği Nedir?",
        "url": "/saglik-turizmi-isletmeciligi/nedir"
      },
      {
        "title": "Sağlık Turizmi İşletmeciliği Ne İş Yapar?",
        "url": "/saglik-turizmi-isletmeciligi/ne-is-yapar"
      },
      {
        "title": "Sağlık Turizmi İşletmeciliği Bölümü ve Kariyer Olanakları",
        "url": "/saglik-turizmi-isletmeciligi"
      }
    ]
  },
  {
    "id": "K024",
    "slug": "saglik-turizmi-danismanlik-sirketleri",
    "url": "/saglik-turizmi/danismanlik-sirketleri",
    "category": "İşletmecilik, acenta ve danışmanlık",
    "title": "Sağlık Turizmi Danışmanlık Şirketleri Nasıl Seçilir?",
    "h1": "Sağlık Turizmi Danışmanlık Şirketleri Nasıl Seçilir?",
    "seoTitle": "Sağlık Turizmi Danışmanlık Şirketleri Nasıl Seçilir? | Overseas Marketing",
    "metaDesc": "Sağlık Turizmi Danışmanlık Şirketleri Nasıl Seçilir?. sağlık turizmi danışmanlık şirketleri hakkında 2026 güncel mevzuatı, süreç analizleri, resmi başvuru kriterleri ve uzman stratejileri.",
    "primaryKeyword": "sağlık turizmi danışmanlık şirketleri",
    "secondaryKeywords": [
      "sağlık turizmi danışmanlık",
      "sağlık turizmi firmaları",
      "sağlık turizmi aracı kurumlar"
    ],
    "searchIntent": "Ticari araştırma",
    "funnel": "BOFU",
    "readTime": "6-8 dk okuma",
    "publishedDate": "2026",
    "author": "Overseas Medikal SEO Ekibi",
    "reviewer": "Sağlık Turizmi Mevzuat Masası",
    "quickAnswer": "Sağlık Turizmi Danışmanlık Şirketleri Nasıl Seçilir?, uluslararası sağlık turizmi sektöründe faaliyet gösteren klinik, hastane, aracı kurum ve hekimler için kritik bir konudur. Bu rehber; sağlık turizmi danışmanlık şirketleri konusundaki yasal gereklilikleri, uygulama adımlarını ve dijital hasta kazanımı dinamiklerini en güncel veriler ışığında sunar.",
    "sections": [
      {
        "heading": "Sağlık Turizmi Danışmanlık Şirketleri Nasıl Seçilir? Genel Bakış ve Kapsamı",
        "subheading": "2026 Mevzuat ve Pazar Standartları",
        "paragraphs": [
          "Sağlık Turizmi Danışmanlık Şirketleri Nasıl Seçilir?, sağlık turizmi ekosisteminde hem hizmet sunucuları (hastaneler ve klinikler) hem de hizmet arayan uluslararası hastalar açısından temel bir dinamiktir.",
          "Türkiye, sahip olduğu güçlü hekim kadrosu, modern teknolojik altyapısı ve akredite sağlık tesisleriyle sağlık turizmi danışmanlık şirketleri alanında küresel ölçekte lider destinasyonlardan biridir. Bu süreçte doğru bilgilendirme ve şeffaf hasta iletişimi esastır."
        ],
        "bulletPoints": [
          "sağlık turizmi danışmanlık şirketleri kapsamında sunulan hizmetlerin uluslararası standartlara (JCI, TEMOS, SKS) uygunluğu.",
          "Yabancı hasta adaylarının kendi ana dillerinde doğru bilgilendirilmesi ve E-E-A-T güven ilkeleri.",
          "Mevzuata uygun, kanıtsız garanti içermeyen profesyonel bilgilendirme ve şeffaf süreç yönetimi."
        ]
      },
      {
        "heading": "Süreç ve Uygulama Kriterleri",
        "paragraphs": [
          "Sağlık Turizmi Danışmanlık Şirketleri Nasıl Seçilir? sürecinde kurumsal başarı elde etmek için operasyonel, hukuki ve dijital pazarlama adımlarının entegre biçimde yürütülmesi gerekir."
        ],
        "table": {
          "headers": [
            "Süreç Adımı",
            "Temel Gereksinim",
            "Beklenen Çıktı"
          ],
          "rows": [
            [
              "Stratejik Planlama",
              "Hedef pazar & branş analizi",
              "Doğru hasta profili belirleme"
            ],
            [
              "Yasal Uygunluk",
              "Sağlık Bakanlığı & ilgili mevzuat",
              "Yetkili ve güvenli hizmet sunumu"
            ],
            [
              "Dijital Entegrasyon",
              "Çok dilli web & CRM altyapısı",
              "Hızlı ve nitelikli hasta karşılama"
            ],
            [
              "Hasta Deneyimi",
              "Uçtan uca refakat & takip",
              "Yüksek hasta memnuniyeti ve tavsiye"
            ]
          ]
        },
        "callout": {
          "title": "Mevzuat ve Kalite Notu",
          "text": "Sağlık turizmi kapsamındaki tüm faaliyetler T.C. Sağlık Bakanlığı Sağlık Hizmetleri Genel Müdürlüğü ve ilgili resmî yönetmelik hükümleri doğrultusunda yürütülmelidir.",
          "type": "info"
        }
      }
    ],
    "faqs": [
      {
        "q": "Sağlık Turizmi Danışmanlık Şirketleri Nasıl Seçilir? konusunda dikkat edilmesi gereken en önemli husus nedir?",
        "a": "En önemli husus, tüm süreçlerin T.C. Sağlık Bakanlığı mevzuatına, uluslararası hasta haklarına ve etik tanıtım kurallarına tam uyumlu olarak yürütülmesidir."
      },
      {
        "q": "sağlık turizmi danışmanlık şirketleri ile ilgili resmi bilgilere nereden ulaşılabilir?",
        "a": "Sağlık Turizmi Daire Başkanlığı (shgmturizmdb.saglik.gov.tr) ve Türkiye'nin resmî sağlık portalı HealthTürkiye (healthturkiye.gov.tr) üzerinden doğrulanmış verilere ulaşılabilir."
      },
      {
        "q": "Bu alanda ajans desteği veya danışmanlık ne sağlar?",
        "a": "Doğru strateji, mevzuata uygun çok dilli dijital varlık yönetimi ve uluslararası hasta adaylarının güvenini kazanan sürdürülebilir bir büyüme altyapısı sağlar."
      }
    ],
    "officialSources": [
      {
        "title": "Sağlık Turizmi Daire Başkanlığı",
        "url": "https://shgmturizmdb.saglik.gov.tr/"
      },
      {
        "title": "HealthTürkiye yetkili acentalar",
        "url": "https://healthturkiye.gov.tr/tr/agency"
      },
      {
        "title": "Yetkili sağlık tesisleri",
        "url": "https://shgmturizmdb.saglik.gov.tr/TR-76664/yetkili-saglik-tesisleri.html"
      }
    ],
    "internalLinks": [
      {
        "title": "Sağlık Turizmi İşletmeciliği Nedir?",
        "url": "/saglik-turizmi-isletmeciligi/nedir"
      },
      {
        "title": "Sağlık Turizmi İşletmeciliği Ne İş Yapar?",
        "url": "/saglik-turizmi-isletmeciligi/ne-is-yapar"
      },
      {
        "title": "Sağlık Turizmi İşletmeciliği Bölümü ve Kariyer Olanakları",
        "url": "/saglik-turizmi-isletmeciligi"
      }
    ]
  },
  {
    "id": "K025",
    "slug": "saglik-turizmi-firmalari",
    "url": "/saglik-turizmi/firmalari",
    "category": "İşletmecilik, acenta ve danışmanlık",
    "title": "Sağlık Turizmi Firmaları Nasıl Karşılaştırılır?",
    "h1": "Sağlık Turizmi Firmaları Nasıl Karşılaştırılır?",
    "seoTitle": "Sağlık Turizmi Firmaları Nasıl Karşılaştırılır? | Overseas Marketing",
    "metaDesc": "Sağlık Turizmi Firmaları Nasıl Karşılaştırılır?. sağlık turizmi firmaları hakkında 2026 güncel mevzuatı, süreç analizleri, resmi başvuru kriterleri ve uzman stratejileri.",
    "primaryKeyword": "sağlık turizmi firmaları",
    "secondaryKeywords": [
      "sağlık turizmi acentaları",
      "sağlık turizmi danışmanlık şirketleri",
      "sağlık turizmi yetki belgesi"
    ],
    "searchIntent": "Karşılaştırma",
    "funnel": "MOFU",
    "readTime": "6-8 dk okuma",
    "publishedDate": "2026",
    "author": "Overseas Medikal SEO Ekibi",
    "reviewer": "Sağlık Turizmi Mevzuat Masası",
    "quickAnswer": "Sağlık Turizmi Firmaları Nasıl Karşılaştırılır?, uluslararası sağlık turizmi sektöründe faaliyet gösteren klinik, hastane, aracı kurum ve hekimler için kritik bir konudur. Bu rehber; sağlık turizmi firmaları konusundaki yasal gereklilikleri, uygulama adımlarını ve dijital hasta kazanımı dinamiklerini en güncel veriler ışığında sunar.",
    "sections": [
      {
        "heading": "Sağlık Turizmi Firmaları Nasıl Karşılaştırılır? Genel Bakış ve Kapsamı",
        "subheading": "2026 Mevzuat ve Pazar Standartları",
        "paragraphs": [
          "Sağlık Turizmi Firmaları Nasıl Karşılaştırılır?, sağlık turizmi ekosisteminde hem hizmet sunucuları (hastaneler ve klinikler) hem de hizmet arayan uluslararası hastalar açısından temel bir dinamiktir.",
          "Türkiye, sahip olduğu güçlü hekim kadrosu, modern teknolojik altyapısı ve akredite sağlık tesisleriyle sağlık turizmi firmaları alanında küresel ölçekte lider destinasyonlardan biridir. Bu süreçte doğru bilgilendirme ve şeffaf hasta iletişimi esastır."
        ],
        "bulletPoints": [
          "sağlık turizmi firmaları kapsamında sunulan hizmetlerin uluslararası standartlara (JCI, TEMOS, SKS) uygunluğu.",
          "Yabancı hasta adaylarının kendi ana dillerinde doğru bilgilendirilmesi ve E-E-A-T güven ilkeleri.",
          "Mevzuata uygun, kanıtsız garanti içermeyen profesyonel bilgilendirme ve şeffaf süreç yönetimi."
        ]
      },
      {
        "heading": "Süreç ve Uygulama Kriterleri",
        "paragraphs": [
          "Sağlık Turizmi Firmaları Nasıl Karşılaştırılır? sürecinde kurumsal başarı elde etmek için operasyonel, hukuki ve dijital pazarlama adımlarının entegre biçimde yürütülmesi gerekir."
        ],
        "table": {
          "headers": [
            "Süreç Adımı",
            "Temel Gereksinim",
            "Beklenen Çıktı"
          ],
          "rows": [
            [
              "Stratejik Planlama",
              "Hedef pazar & branş analizi",
              "Doğru hasta profili belirleme"
            ],
            [
              "Yasal Uygunluk",
              "Sağlık Bakanlığı & ilgili mevzuat",
              "Yetkili ve güvenli hizmet sunumu"
            ],
            [
              "Dijital Entegrasyon",
              "Çok dilli web & CRM altyapısı",
              "Hızlı ve nitelikli hasta karşılama"
            ],
            [
              "Hasta Deneyimi",
              "Uçtan uca refakat & takip",
              "Yüksek hasta memnuniyeti ve tavsiye"
            ]
          ]
        },
        "callout": {
          "title": "Mevzuat ve Kalite Notu",
          "text": "Sağlık turizmi kapsamındaki tüm faaliyetler T.C. Sağlık Bakanlığı Sağlık Hizmetleri Genel Müdürlüğü ve ilgili resmî yönetmelik hükümleri doğrultusunda yürütülmelidir.",
          "type": "info"
        }
      }
    ],
    "faqs": [
      {
        "q": "Sağlık Turizmi Firmaları Nasıl Karşılaştırılır? konusunda dikkat edilmesi gereken en önemli husus nedir?",
        "a": "En önemli husus, tüm süreçlerin T.C. Sağlık Bakanlığı mevzuatına, uluslararası hasta haklarına ve etik tanıtım kurallarına tam uyumlu olarak yürütülmesidir."
      },
      {
        "q": "sağlık turizmi firmaları ile ilgili resmi bilgilere nereden ulaşılabilir?",
        "a": "Sağlık Turizmi Daire Başkanlığı (shgmturizmdb.saglik.gov.tr) ve Türkiye'nin resmî sağlık portalı HealthTürkiye (healthturkiye.gov.tr) üzerinden doğrulanmış verilere ulaşılabilir."
      },
      {
        "q": "Bu alanda ajans desteği veya danışmanlık ne sağlar?",
        "a": "Doğru strateji, mevzuata uygun çok dilli dijital varlık yönetimi ve uluslararası hasta adaylarının güvenini kazanan sürdürülebilir bir büyüme altyapısı sağlar."
      }
    ],
    "officialSources": [
      {
        "title": "Sağlık Turizmi Daire Başkanlığı",
        "url": "https://shgmturizmdb.saglik.gov.tr/"
      },
      {
        "title": "HealthTürkiye yetkili acentalar",
        "url": "https://healthturkiye.gov.tr/tr/agency"
      },
      {
        "title": "Yetkili sağlık tesisleri",
        "url": "https://shgmturizmdb.saglik.gov.tr/TR-76664/yetkili-saglik-tesisleri.html"
      }
    ],
    "internalLinks": [
      {
        "title": "Sağlık Turizmi İşletmeciliği Nedir?",
        "url": "/saglik-turizmi-isletmeciligi/nedir"
      },
      {
        "title": "Sağlık Turizmi İşletmeciliği Ne İş Yapar?",
        "url": "/saglik-turizmi-isletmeciligi/ne-is-yapar"
      },
      {
        "title": "Sağlık Turizmi İşletmeciliği Bölümü ve Kariyer Olanakları",
        "url": "/saglik-turizmi-isletmeciligi"
      }
    ]
  },
  {
    "id": "K026",
    "slug": "saglik-turizmi-yetki-belgesi",
    "url": "/saglik-turizmi-yetki-belgesi",
    "category": "Yetki Belgesi & Mevzuat",
    "title": "Sağlık Turizmi Yetki Belgesi Nasıl Alınır? 2026 Başvuru Rehberi",
    "h1": "Sağlık Turizmi Yetki Belgesi Nasıl Alınır? 2026 Başvuru Rehberi",
    "seoTitle": "Sağlık Turizmi Yetki Belgesi Nasıl Alınır? 2026 Başvuru Rehberi | Overseas",
    "metaDesc": "2026 uluslararası sağlık turizmi yetki belgesi başvuru rehberi: Sağlık tesisi ve aracı kuruluş şartları, EKİP ve USHAŞ başvuru adımları, denetim ve belgeler.",
    "primaryKeyword": "sağlık turizmi yetki belgesi",
    "secondaryKeywords": [
      "sağlık turizm belgesi nasıl alınır",
      "sağlık turizmi yetki belgesi şartları",
      "uluslararası sağlık turizmi yetki belgesi",
      "sağlık tesisi yetki belgesi",
      "aracı kuruluş yetki belgesi",
      "EKİP başvurusu",
      "USHAŞ yetki belgesi"
    ],
    "searchIntent": "Hukuki / Kurumsal Bilgilendirici (YMYL)",
    "funnel": "BOFU",
    "readTime": "12 dk okuma",
    "publishedDate": "19 Ekim 2026",
    "author": "Overseas Marketing Mevzuat Masası",
    "reviewer": "Sağlık Mevzuatı Danışma Masası",
    "quickAnswer": "Uluslararası sağlık turizmi yetki belgesi; Türkiye’de yabancı hastalara yasal olarak sağlık hizmeti sunmak veya bu hizmete aracılık etmek isteyen kurumlar için zorunlu resmî izin belgesidir. 26 Nisan 2025 tarihli Resmî Gazete’de yayımlanan yönetmelik uyarınca sağlık tesisleri başvurularını EK-1/A formuyla EKİP üzerinden Sağlık Bakanlığı'na; aracı kuruluşlar (seyahat acenteleri) ise EK-1/B formuyla doğrudan USHAŞ’a yapar.",
    "sections": [
      {
        "heading": "Yetki Belgesi Nedir ve Hangi Kuruluşlar İçin Zorunludur?",
        "paragraphs": [
          "Uluslararası sağlık turizmi yetki belgesi, Türkiye Cumhuriyeti sınırları içinde yerleşik sağlık tesislerinin ve aracı kuruluşların yurt dışından gelen hastalara yönelik yasal hizmet sunabilmesini sağlayan ruhsatlandırıcı belgedir. 26 Nisan 2025 tarihli ve 32882 sayılı Resmî Gazete’de yayımlanan Uluslararası Sağlık Turizmi Yönetmeliği ile 2017 tarihli eski yönetmelik tamamen yürürlükten kaldırılmıştır.",
          "Yeni yasal çerçevede yetki belgesi olmaksızın yurt dışından hasta kabul etmek, yabancı dilde sağlık tanıtımı yapmak veya sağlık turizmi aracılığı faaliyeti yürütmek kesin olarak yasaklanmış ve ağır idari para cezaları ile faaliyet durdurma yaptırımlarına bağlanmıştır.",
          "Önemli kurumsal ayrım: Overseas Marketing bir sağlık tesisi ya da yetkili aracı kuruluş değildir; yetki belgeli klinik ve aracı kuruluşlara uluslararası dijital pazarlama, SEO, GEO ve teknoloji danışmanlığı sağlar."
        ],
        "callout": {
          "title": "Resmî Mevzuat Uyarısı",
          "text": "2017 tarihli Sağlık Turizmi Yönetmeliği mülga olmuştur. 2026 yılındaki tüm başvurular 26 Nisan 2025 tarihli 32882 sayılı Resmî Gazete yönetmeliği ve eklerindeki güncel kriterlere göre değerlendirilir.",
          "type": "warning"
        }
      },
      {
        "heading": "Sağlık Tesisi ve Aracı Kuruluş Başvuru Makamları Karşılaştırması",
        "paragraphs": [
          "Sağlık turizmi ekosisteminde iki temel aktör bulunur: Sağlık hizmetini bizzat veren 'Sağlık Tesisleri' (hastane, tıp merkezi, poliklinik, muayenehane) ve organizasyonu yürüten 'Aracı Kuruluşlar' (A grubu seyahat acenteleri). Her iki kurumun başvurduğu resmî makam ve mevzuat yükümlülükleri tamamen farklıdır."
        ],
        "table": {
          "headers": [
            "Kriter / Alan",
            "Sağlık Tesisi (Klinik / Hastane)",
            "Aracı Kuruluş (Acente)"
          ],
          "rows": [
            [
              "Başvuru Makamı",
              "İl Sağlık Müdürlüğü / EKİP Sistemi",
              "USHAŞ (Uluslararası Sağlık Hizmetleri A.Ş.)"
            ],
            [
              "Kullanılan Başvuru Formu",
              "EK-1/A Başvuru Evrakı",
              "EK-1/B Başvuru Evrakı"
            ],
            [
              "Temel Ön Koşul",
              "Ruhsatlı sağlık tesisi + Sağlıkta Kalite Standartları (en az 85 puan)",
              "Kültür ve Turizm Bakanlığı A Grubu Seyahat Acentesi İşletme Belgesi"
            ],
            [
              "Düzenlenen Belge Örneği",
              "EK-3/A Sağlık Tesisi Yetki Belgesi",
              "EK-3/B Aracı Kuruluş Yetki Belgesi"
            ],
            [
              "Yabancı Dil Şartı",
              "Yetkili sağlık turizmi biriminde en az 2 dilde yetkin personel",
              "7/24 kesintisiz hizmet veren çok dilli çağrı merkezi ve personel"
            ],
            [
              "Portal Kaydı",
              "HealthTürkiye sistemine zorunlu kayıt ve entegrasyon",
              "HealthTürkiye sistemine zorunlu kayıt ve sözleşmeli tesis listesi"
            ]
          ]
        }
      },
      {
        "heading": "Sağlık Tesisi İçin Yetki Belgesi Başvuru Süreci: EKİP ve EK-1/A",
        "paragraphs": [
          "Sağlık tesisleri başvurularını Entegre Kurumsal İşlem Platformu (EKİP) üzerinden dijital ortamda gerçekleştirir. Başvuru dosyasına EK-1/A belgesinde sıralanan evraklar eksiksiz yüklenir.",
          "Sürecin ilk aşamasında sağlık tesisinin Sağlıkta Kalite Standartları (SKS) denetiminden en az 85 puan almış olması şartı aranır. Muayenehaneler için ise SKS puanı yerine yönetmelikte belirtilen asgari fiziki ve teknik kriterler esas alınır.",
          "İl Sağlık Müdürlüğü bünyesindeki denetim komisyonu tesisi yerinde inceler. Yabancı hasta kayıt sistemi, komplikasyon ve acil durum protokolleri, tercüman istihdamı ve aydınlatılmış onam formlarının hedef dillerdeki mevcudiyeti denetlenir. Uygun bulunan dosya Sağlık Bakanlığı Sağlık Hizmetleri Genel Müdürlüğü onayıyla EK-3/A yetki belgesine bağlanır."
        ]
      },
      {
        "heading": "Aracı Kuruluş İçin Başvuru: USHAŞ ve EK-1/B İnceleme Akışı",
        "paragraphs": [
          "Sağlık turizmi aracı kuruluşu olmak isteyen şirketlerin öncelikle 1618 sayılı Kanun kapsamında Kültür ve Turizm Bakanlığı’ndan alınmış A Grubu Seyahat Acentesi İşletme Belgesi’ne sahip olması şarttır.",
          "Başvuru doğrudan USHAŞ’a EK-1/B formu ve ekleriyle yapılır. Başvuru dosyasında; en az 3 yetkili sağlık tesisi ile akdedilmiş uluslararası sağlık turizmi protokolleri, 7/24 hizmet veren yabancı dil çağrı altyapısı, transfer ve konaklama sigorta poliçeleri ve KVKK uyumlu hasta veri saklama taahhütnamesi yer alır.",
          "USHAŞ tarafından yapılan dosya ve yerinde inceleme neticesinde uygun görülen acentelere EK-3/B Aracı Kuruluş Yetki Belgesi tanzim edilir ve kuruluş HealthTürkiye portalında listelenir."
        ]
      },
      {
        "heading": "Başvuru Sonrası Denetim, HealthTürkiye Entegrasyonu ve Belge Kontrolü",
        "paragraphs": [
          "Yetki belgesi almak süreci tamamlamaz; sürdürülebilir denetim sürecini başlatır. Yetki alan tüm kurumlar HealthTürkiye resmî portalına entegre olmak ve sisteme gelen hasta taleplerini, tedavi süreçlerini ve şikayet mekanizmalarını şeffafça yönetmek zorundadır.",
          "Bakanlık ve USHAŞ yılda en az bir kez olağan, şikayet üzerine ise habersiz yerinde denetimler gerçekleştirir. Yabancı dildeki tanıtımların 12 Kasım 2025 tarihli Tanıtım Yönetmeliği'ne uygunluğu, yanıltıcı fiyat ve tedavi garantisi verilip verilmediği taranır.",
          "Eksiklik tespit edilen kurumlara eksikliği gidermesi için süre verilir; halk sağlığını veya ülke itibarını zedeleyen ağır ihlallerde yetki belgesi doğrudan iptal edilir."
        ]
      },
      {
        "heading": "Yetki Belgesi Başvurusunda Sık Yapılan 7 Hata",
        "paragraphs": [
          "1. TÜRSAB seyahat belgesini sağlık turizmi yetki belgesi ile aynı sanmak ve USHAŞ başvurusu yapmadan hasta kabul etmeye çalışmak.",
          "2. EK-3 formunu bir başvuru evrakı sanarak Bakanlığa EK-3 doldurmaya çalışmak (EK-3 başvuru formu değil, düzenlenen belgenin örneğidir; başvuru formu EK-1'dir).",
          "3. SKS kalite puanı 85'in altındayken klinik adına başvuru yaparak harç ve zaman kaybetmek.",
          "4. Tercüman istihdamını yalnızca sözlü beyanla sunup noter onaylı diploma veya dil yeterlilik belgesi eklememek.",
          "5. Anlaşmalı hastane protokollerini 2025 yönetmeliğinin zorunlu tuttuğu asgari teminat maddelerini içermeden alelade sözleşmelerle hazırlamak.",
          "6. Yabancı hasta aydınlatılmış onam formlarını hedef ülke diline profesyonel hukuki çeviri yaptırmadan Google Translate ile oluşturmak.",
          "7. Belge onaylanmadan önce yurt dışına yönelik sponsorlu reklam kampanyaları başlatarak ceza riskine girmek."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Sağlık turizmi yetki belgesi kimlere zorunludur?",
        "a": "Türkiye'de yabancı uyruklu hastalara tıbbi teşhis, tedavi veya cerrahi müdahale sunan tüm ruhsatlı sağlık tesislerine (hastane, tıp merkezi, poliklinik, muayenehane) ve bu hastalara ulaşım, konaklama ve tedavi organizasyonu sağlayan seyahat acentelerine zorunludur."
      },
      {
        "q": "Klinik yetki belgesi ile aracı kuruluş belgesi aynı mıdır?",
        "a": "Hayır. Klinik yetki belgesi EK-3/A koduyla Sağlık Bakanlığı tarafından yalnızca tıbbi tesislere verilir. Aracı kuruluş yetki belgesi ise EK-3/B koduyla USHAŞ tarafından A grubu seyahat acentelerine verilir."
      },
      {
        "q": "Sağlık turizmi yetki belgesi hangi durumlarda iptal edilir?",
        "a": "Yıllık denetimlerde aranan şartların kaybedilmesi, HealthTürkiye portalına bildirim yapılmaması, 12 Kasım 2025 tanıtım mevzuatına aykırı örtülü reklam ve yanıltıcı vaatte bulunulması veya aracı kuruluşun A grubu acente ruhsatının iptal edilmesi durumunda belge iptal edilir."
      }
    ],
    "officialSources": [
      {
        "title": "Resmî Gazete 26.04.2025 / Sayı 32882 — Uluslararası Sağlık Turizmi Yönetmeliği",
        "url": "https://resmigazete.gov.tr/eskiler/2025/04/20250426-2.htm"
      },
      {
        "title": "T.C. Sağlık Bakanlığı Sağlık Turizmi Dairesi Başkanlığı",
        "url": "https://shgmturizmdb.saglik.gov.tr/TR-108367/yeni-saglik-turizmi-yonetmeligi.html"
      },
      {
        "title": "USHAŞ Uluslararası Sağlık Turizmi Yetkilendirme Kriterleri",
        "url": "https://www.ushas.gov.tr/saglik-turizmi-mevzuati/"
      },
      {
        "title": "HealthTürkiye Resmî Portalı",
        "url": "https://healthturkiye.gov.tr/certificated-health-service-providers"
      }
    ],
    "internalLinks": [
      {
        "title": "Aracı Kuruluş Yetki Belgesi Şartları",
        "url": "/blog/saglik-turizmi-araci-kurulus-yetki-belgesi"
      },
      {
        "title": "Sağlık Turizmi Gerekli Şartlar ve Belgeler",
        "url": "/saglik-turizmi/gerekli-belgeler"
      },
      {
        "title": "Sağlık Turizmi Yetki Belgesi Başvuru Formları",
        "url": "/blog/saglik-turizmi-yetki-belgesi-basvuru-formlari"
      },
      {
        "title": "Yetki Belgesi Ücretleri ve Maliyet Analizi",
        "url": "/blog/saglik-turizmi-yetki-belgesi-ucreti"
      },
      {
        "title": "Sağlık Bakanlığı 2026 Mevzuatı",
        "url": "/blog/saglik-bakanligi-saglik-turizmi-mevzuati-2026"
      },
      {
        "title": "Yetkili Aracı Kuruluşlar İçin Büyüme Ajansı",
        "url": "/saglik-turizmi-araci-kurulus-pazarlama"
      }
    ]
  },
  {
    "id": "K027",
    "slug": "saglik-turizmi-yetki-belgesi-nasil-alinir",
    "url": "/saglik-turizmi-yetki-belgesi/nasil-alinir",
    "category": "Yetki belgesi, yönetmelik ve hukuk",
    "title": "Sağlık Turizmi Yetki Belgesi Nasıl Alınır?",
    "h1": "Sağlık Turizmi Yetki Belgesi Nasıl Alınır?",
    "seoTitle": "Sağlık Turizmi Yetki Belgesi Nasıl Alınır? | Overseas Marketing",
    "metaDesc": "Sağlık Turizmi Yetki Belgesi Nasıl Alınır?. sağlık turizmi yetki belgesi nasıl alınır hakkında 2026 güncel mevzuatı, süreç analizleri, resmi başvuru kriterleri ve uzman stratejileri.",
    "primaryKeyword": "sağlık turizmi yetki belgesi nasıl alınır",
    "secondaryKeywords": [
      "uluslararası sağlık turizmi yetki belgesi nasıl alınır",
      "sağlık turizmi için gerekli belgeler",
      "sağlık turizmi yetki belgesi şartları"
    ],
    "searchIntent": "İşlem araştırması",
    "funnel": "BOFU",
    "readTime": "6-8 dk okuma",
    "publishedDate": "2026",
    "author": "Overseas Medikal SEO Ekibi",
    "reviewer": "Sağlık Turizmi Mevzuat Masası",
    "quickAnswer": "Uluslararası Sağlık Turizmi Yetki Belgesi; Türkiye’de yabancı hastalara sağlık hizmeti sunmak veya aracı kurum olarak faaliyet göstermek isteyen kurumların T.C. Sağlık Bakanlığı Sağlık Hizmetleri Genel Müdürlüğü’nden almak zorunda olduğu resmî izin belgesidir. Sağlık tesisleri için Ek-1, aracı kuruluşlar için Ek-2 kriterlerine tam uyum zorunludur.",
    "sections": [
      {
        "heading": "Sağlık Turizmi Yetki Belgesi Alım Şartları ve Kriterleri",
        "subheading": "Sağlık Bakanlığı Yönetmeliği Kapsamında Zorunlu Kriterler",
        "paragraphs": [
          "Yetki belgesi olmadan yabancı hastalara yönelik tanıtım, reklam veya hasta kabul faaliyeti yürütmek idari para cezası ve faaliyet durdurma yaptırımlarına tabidir.",
          "Yetki belgesi iki ayrı kategoriye ayrılır: Sağlık Tesisleri (Hastaneler, Tıp Merkezleri, Muayenehaneler) ve Aracı Kuruluşlar (Seyahat Acentaları)."
        ],
        "table": {
          "headers": [
            "Gereksinim",
            "Sağlık Tesisi İçin Şart",
            "Aracı Kuruluş İçin Şart"
          ],
          "rows": [
            [
              "Yabancı Dil Personeli",
              "En az 2 yabancı dilde B2/C1 yeterlilik belgesi",
              "En az 2 dilde B2/C1 düzeyinde istihdam"
            ],
            [
              "Çağrı / İletişim",
              "7/24 kesintisiz çok dilli iletişim hattı",
              "7/24 kesintisiz çok dilli çağrı ve kriz yönetimi"
            ],
            [
              "Mesleki İzin",
              "Ruhsatlı sağlık tesisi / muayenehane",
              "TÜRSAB A Grubu Seyahat Acentası İşletme Belgesi"
            ],
            [
              "Protokol Zorunluluğu",
              "Kendi sağlık ruhsatı esastır",
              "En az 3 yetkili sağlık tesisiyle imzalanmış protokol"
            ],
            [
              "Web Sitesi Şartları",
              "Hekim yetkinliği, KVKK/GDPR, çok dilli altyapı",
              "Paket içeriği, acente unvanı ve şeffaf bilgilendirme"
            ]
          ]
        },
        "callout": {
          "title": "Yasal Uyum Kuralı",
          "text": "Aracı kuruluşların TÜRSAB A Grubu Seyahat Acentası Belgesi bulunması kanuni zorunluluktur. B veya C grubu acentalar sağlık turizmi aracı kurumu olamaz.",
          "type": "warning"
        }
      }
    ],
    "faqs": [
      {
        "q": "Sağlık Turizmi Yetki Belgesi Nasıl Alınır? konusunda dikkat edilmesi gereken en önemli husus nedir?",
        "a": "En önemli husus, tüm süreçlerin T.C. Sağlık Bakanlığı mevzuatına, uluslararası hasta haklarına ve etik tanıtım kurallarına tam uyumlu olarak yürütülmesidir."
      },
      {
        "q": "sağlık turizmi yetki belgesi nasıl alınır ile ilgili resmi bilgilere nereden ulaşılabilir?",
        "a": "Sağlık Turizmi Daire Başkanlığı (shgmturizmdb.saglik.gov.tr) ve Türkiye'nin resmî sağlık portalı HealthTürkiye (healthturkiye.gov.tr) üzerinden doğrulanmış verilere ulaşılabilir."
      },
      {
        "q": "Bu alanda ajans desteği veya danışmanlık ne sağlar?",
        "a": "Doğru strateji, mevzuata uygun çok dilli dijital varlık yönetimi ve uluslararası hasta adaylarının güvenini kazanan sürdürülebilir bir büyüme altyapısı sağlar."
      }
    ],
    "officialSources": [
      {
        "title": "Sağlık Turizmi Daire Başkanlığı",
        "url": "https://shgmturizmdb.saglik.gov.tr/"
      },
      {
        "title": "Yetkili sağlık tesisleri",
        "url": "https://shgmturizmdb.saglik.gov.tr/TR-76664/yetkili-saglik-tesisleri.html"
      }
    ],
    "internalLinks": [
      {
        "title": "Sağlık Turizmi Yetki Belgesi Nedir?",
        "url": "/saglik-turizmi-yetki-belgesi"
      },
      {
        "title": "Sağlık Turizmi Yetki Belgesi Şartları",
        "url": "/saglik-turizmi-yetki-belgesi/sartlari"
      },
      {
        "title": "Uluslararası Sağlık Turizmi Yetki Belgesi Başvuru Rehberi",
        "url": "/uluslararasi-saglik-turizmi-yetki-belgesi"
      }
    ]
  },
  {
    "id": "K028",
    "slug": "saglik-turizmi-yetki-belgesi-sartlari",
    "url": "/saglik-turizmi-yetki-belgesi/sartlari",
    "category": "Yetki belgesi, yönetmelik ve hukuk",
    "title": "Sağlık Turizmi Yetki Belgesi Şartları",
    "h1": "Sağlık Turizmi Yetki Belgesi Şartları",
    "seoTitle": "Sağlık Turizmi Yetki Belgesi Şartları | Overseas Marketing",
    "metaDesc": "Sağlık Turizmi Yetki Belgesi Şartları. sağlık turizmi yetki belgesi şartları hakkında 2026 güncel mevzuatı, süreç analizleri, resmi başvuru kriterleri ve uzman stratejileri.",
    "primaryKeyword": "sağlık turizmi yetki belgesi şartları",
    "secondaryKeywords": [
      "sağlık turizmi yetki belgesi",
      "sağlık turizmi için gerekli belgeler",
      "sağlık turizmi yapmak için gerekli şartlar"
    ],
    "searchIntent": "İşlem araştırması",
    "funnel": "BOFU",
    "readTime": "6-8 dk okuma",
    "publishedDate": "2026",
    "author": "Overseas Medikal SEO Ekibi",
    "reviewer": "Sağlık Turizmi Mevzuat Masası",
    "quickAnswer": "Uluslararası Sağlık Turizmi Yetki Belgesi; Türkiye’de yabancı hastalara sağlık hizmeti sunmak veya aracı kurum olarak faaliyet göstermek isteyen kurumların T.C. Sağlık Bakanlığı Sağlık Hizmetleri Genel Müdürlüğü’nden almak zorunda olduğu resmî izin belgesidir. Sağlık tesisleri için Ek-1, aracı kuruluşlar için Ek-2 kriterlerine tam uyum zorunludur.",
    "sections": [
      {
        "heading": "Sağlık Turizmi Yetki Belgesi Alım Şartları ve Kriterleri",
        "subheading": "Sağlık Bakanlığı Yönetmeliği Kapsamında Zorunlu Kriterler",
        "paragraphs": [
          "Yetki belgesi olmadan yabancı hastalara yönelik tanıtım, reklam veya hasta kabul faaliyeti yürütmek idari para cezası ve faaliyet durdurma yaptırımlarına tabidir.",
          "Yetki belgesi iki ayrı kategoriye ayrılır: Sağlık Tesisleri (Hastaneler, Tıp Merkezleri, Muayenehaneler) ve Aracı Kuruluşlar (Seyahat Acentaları)."
        ],
        "table": {
          "headers": [
            "Gereksinim",
            "Sağlık Tesisi İçin Şart",
            "Aracı Kuruluş İçin Şart"
          ],
          "rows": [
            [
              "Yabancı Dil Personeli",
              "En az 2 yabancı dilde B2/C1 yeterlilik belgesi",
              "En az 2 dilde B2/C1 düzeyinde istihdam"
            ],
            [
              "Çağrı / İletişim",
              "7/24 kesintisiz çok dilli iletişim hattı",
              "7/24 kesintisiz çok dilli çağrı ve kriz yönetimi"
            ],
            [
              "Mesleki İzin",
              "Ruhsatlı sağlık tesisi / muayenehane",
              "TÜRSAB A Grubu Seyahat Acentası İşletme Belgesi"
            ],
            [
              "Protokol Zorunluluğu",
              "Kendi sağlık ruhsatı esastır",
              "En az 3 yetkili sağlık tesisiyle imzalanmış protokol"
            ],
            [
              "Web Sitesi Şartları",
              "Hekim yetkinliği, KVKK/GDPR, çok dilli altyapı",
              "Paket içeriği, acente unvanı ve şeffaf bilgilendirme"
            ]
          ]
        },
        "callout": {
          "title": "Yasal Uyum Kuralı",
          "text": "Aracı kuruluşların TÜRSAB A Grubu Seyahat Acentası Belgesi bulunması kanuni zorunluluktur. B veya C grubu acentalar sağlık turizmi aracı kurumu olamaz.",
          "type": "warning"
        }
      }
    ],
    "faqs": [
      {
        "q": "Sağlık Turizmi Yetki Belgesi Şartları konusunda dikkat edilmesi gereken en önemli husus nedir?",
        "a": "En önemli husus, tüm süreçlerin T.C. Sağlık Bakanlığı mevzuatına, uluslararası hasta haklarına ve etik tanıtım kurallarına tam uyumlu olarak yürütülmesidir."
      },
      {
        "q": "sağlık turizmi yetki belgesi şartları ile ilgili resmi bilgilere nereden ulaşılabilir?",
        "a": "Sağlık Turizmi Daire Başkanlığı (shgmturizmdb.saglik.gov.tr) ve Türkiye'nin resmî sağlık portalı HealthTürkiye (healthturkiye.gov.tr) üzerinden doğrulanmış verilere ulaşılabilir."
      },
      {
        "q": "Bu alanda ajans desteği veya danışmanlık ne sağlar?",
        "a": "Doğru strateji, mevzuata uygun çok dilli dijital varlık yönetimi ve uluslararası hasta adaylarının güvenini kazanan sürdürülebilir bir büyüme altyapısı sağlar."
      }
    ],
    "officialSources": [
      {
        "title": "Sağlık Turizmi Daire Başkanlığı",
        "url": "https://shgmturizmdb.saglik.gov.tr/"
      },
      {
        "title": "Yetkili sağlık tesisleri",
        "url": "https://shgmturizmdb.saglik.gov.tr/TR-76664/yetkili-saglik-tesisleri.html"
      }
    ],
    "internalLinks": [
      {
        "title": "Sağlık Turizmi Yetki Belgesi Nedir?",
        "url": "/saglik-turizmi-yetki-belgesi"
      },
      {
        "title": "Sağlık Turizmi Yetki Belgesi Nasıl Alınır?",
        "url": "/saglik-turizmi-yetki-belgesi/nasil-alinir"
      },
      {
        "title": "Uluslararası Sağlık Turizmi Yetki Belgesi Başvuru Rehberi",
        "url": "/uluslararasi-saglik-turizmi-yetki-belgesi"
      }
    ]
  },
  {
    "id": "K029",
    "slug": "uluslararasi-saglik-turizmi-yetki-belgesi",
    "url": "/uluslararasi-saglik-turizmi-yetki-belgesi",
    "category": "Yetki belgesi, yönetmelik ve hukuk",
    "title": "Uluslararası Sağlık Turizmi Yetki Belgesi Başvuru Rehberi",
    "h1": "Uluslararası Sağlık Turizmi Yetki Belgesi Başvuru Rehberi",
    "seoTitle": "Uluslararası Sağlık Turizmi Yetki Belgesi Başvuru Rehberi | Overseas Marketing",
    "metaDesc": "Uluslararası Sağlık Turizmi Yetki Belgesi Başvuru Rehberi. uluslararası sağlık turizmi yetki belgesi hakkında 2026 güncel mevzuatı, süreç analizleri, resmi başvuru kriterleri ve uzman stratejileri.",
    "primaryKeyword": "uluslararası sağlık turizmi yetki belgesi",
    "secondaryKeywords": [
      "uluslararası sağlık turizmi yetki belgesi nasıl alınır",
      "sağlık turizmi yetki belgesi",
      "sağlık bakanlığı sağlık turizmi yetki belgesi"
    ],
    "searchIntent": "İşlem araştırması",
    "funnel": "BOFU",
    "readTime": "6-8 dk okuma",
    "publishedDate": "2026",
    "author": "Overseas Medikal SEO Ekibi",
    "reviewer": "Sağlık Turizmi Mevzuat Masası",
    "quickAnswer": "Uluslararası Sağlık Turizmi Yetki Belgesi; Türkiye’de yabancı hastalara sağlık hizmeti sunmak veya aracı kurum olarak faaliyet göstermek isteyen kurumların T.C. Sağlık Bakanlığı Sağlık Hizmetleri Genel Müdürlüğü’nden almak zorunda olduğu resmî izin belgesidir. Sağlık tesisleri için Ek-1, aracı kuruluşlar için Ek-2 kriterlerine tam uyum zorunludur.",
    "sections": [
      {
        "heading": "Sağlık Turizmi Yetki Belgesi Alım Şartları ve Kriterleri",
        "subheading": "Sağlık Bakanlığı Yönetmeliği Kapsamında Zorunlu Kriterler",
        "paragraphs": [
          "Yetki belgesi olmadan yabancı hastalara yönelik tanıtım, reklam veya hasta kabul faaliyeti yürütmek idari para cezası ve faaliyet durdurma yaptırımlarına tabidir.",
          "Yetki belgesi iki ayrı kategoriye ayrılır: Sağlık Tesisleri (Hastaneler, Tıp Merkezleri, Muayenehaneler) ve Aracı Kuruluşlar (Seyahat Acentaları)."
        ],
        "table": {
          "headers": [
            "Gereksinim",
            "Sağlık Tesisi İçin Şart",
            "Aracı Kuruluş İçin Şart"
          ],
          "rows": [
            [
              "Yabancı Dil Personeli",
              "En az 2 yabancı dilde B2/C1 yeterlilik belgesi",
              "En az 2 dilde B2/C1 düzeyinde istihdam"
            ],
            [
              "Çağrı / İletişim",
              "7/24 kesintisiz çok dilli iletişim hattı",
              "7/24 kesintisiz çok dilli çağrı ve kriz yönetimi"
            ],
            [
              "Mesleki İzin",
              "Ruhsatlı sağlık tesisi / muayenehane",
              "TÜRSAB A Grubu Seyahat Acentası İşletme Belgesi"
            ],
            [
              "Protokol Zorunluluğu",
              "Kendi sağlık ruhsatı esastır",
              "En az 3 yetkili sağlık tesisiyle imzalanmış protokol"
            ],
            [
              "Web Sitesi Şartları",
              "Hekim yetkinliği, KVKK/GDPR, çok dilli altyapı",
              "Paket içeriği, acente unvanı ve şeffaf bilgilendirme"
            ]
          ]
        },
        "callout": {
          "title": "Yasal Uyum Kuralı",
          "text": "Aracı kuruluşların TÜRSAB A Grubu Seyahat Acentası Belgesi bulunması kanuni zorunluluktur. B veya C grubu acentalar sağlık turizmi aracı kurumu olamaz.",
          "type": "warning"
        }
      }
    ],
    "faqs": [
      {
        "q": "Uluslararası Sağlık Turizmi Yetki Belgesi Başvuru Rehberi konusunda dikkat edilmesi gereken en önemli husus nedir?",
        "a": "En önemli husus, tüm süreçlerin T.C. Sağlık Bakanlığı mevzuatına, uluslararası hasta haklarına ve etik tanıtım kurallarına tam uyumlu olarak yürütülmesidir."
      },
      {
        "q": "uluslararası sağlık turizmi yetki belgesi ile ilgili resmi bilgilere nereden ulaşılabilir?",
        "a": "Sağlık Turizmi Daire Başkanlığı (shgmturizmdb.saglik.gov.tr) ve Türkiye'nin resmî sağlık portalı HealthTürkiye (healthturkiye.gov.tr) üzerinden doğrulanmış verilere ulaşılabilir."
      },
      {
        "q": "Bu alanda ajans desteği veya danışmanlık ne sağlar?",
        "a": "Doğru strateji, mevzuata uygun çok dilli dijital varlık yönetimi ve uluslararası hasta adaylarının güvenini kazanan sürdürülebilir bir büyüme altyapısı sağlar."
      }
    ],
    "officialSources": [
      {
        "title": "Sağlık Turizmi Daire Başkanlığı",
        "url": "https://shgmturizmdb.saglik.gov.tr/"
      },
      {
        "title": "Yetkili sağlık tesisleri",
        "url": "https://shgmturizmdb.saglik.gov.tr/TR-76664/yetkili-saglik-tesisleri.html"
      }
    ],
    "internalLinks": [
      {
        "title": "Sağlık Turizmi Yetki Belgesi Nedir?",
        "url": "/saglik-turizmi-yetki-belgesi"
      },
      {
        "title": "Sağlık Turizmi Yetki Belgesi Nasıl Alınır?",
        "url": "/saglik-turizmi-yetki-belgesi/nasil-alinir"
      },
      {
        "title": "Sağlık Turizmi Yetki Belgesi Şartları",
        "url": "/saglik-turizmi-yetki-belgesi/sartlari"
      }
    ]
  },
  {
    "id": "K030",
    "slug": "uluslararasi-saglik-turizmi-yetki-belgesi-nasil-alinir",
    "url": "/uluslararasi-saglik-turizmi-yetki-belgesi/nasil-alinir",
    "category": "Yetki belgesi, yönetmelik ve hukuk",
    "title": "Uluslararası Sağlık Turizmi Yetki Belgesi Nasıl Alınır?",
    "h1": "Uluslararası Sağlık Turizmi Yetki Belgesi Nasıl Alınır?",
    "seoTitle": "Uluslararası Sağlık Turizmi Yetki Belgesi Nasıl Alınır? | Overseas Marketing",
    "metaDesc": "Uluslararası Sağlık Turizmi Yetki Belgesi Nasıl Alınır?. uluslararası sağlık turizmi yetki belgesi nasıl alınır hakkında 2026 güncel mevzuatı, süreç analizleri, resmi başvuru kriterleri ve uzman stratejileri.",
    "primaryKeyword": "uluslararası sağlık turizmi yetki belgesi nasıl alınır",
    "secondaryKeywords": [
      "uluslararası sağlık turizmi yetki belgesi",
      "sağlık turizmi yetki belgesi şartları",
      "sağlık turizmi için gerekli belgeler"
    ],
    "searchIntent": "İşlem araştırması",
    "funnel": "BOFU",
    "readTime": "6-8 dk okuma",
    "publishedDate": "2026",
    "author": "Overseas Medikal SEO Ekibi",
    "reviewer": "Sağlık Turizmi Mevzuat Masası",
    "quickAnswer": "Uluslararası Sağlık Turizmi Yetki Belgesi; Türkiye’de yabancı hastalara sağlık hizmeti sunmak veya aracı kurum olarak faaliyet göstermek isteyen kurumların T.C. Sağlık Bakanlığı Sağlık Hizmetleri Genel Müdürlüğü’nden almak zorunda olduğu resmî izin belgesidir. Sağlık tesisleri için Ek-1, aracı kuruluşlar için Ek-2 kriterlerine tam uyum zorunludur.",
    "sections": [
      {
        "heading": "Sağlık Turizmi Yetki Belgesi Alım Şartları ve Kriterleri",
        "subheading": "Sağlık Bakanlığı Yönetmeliği Kapsamında Zorunlu Kriterler",
        "paragraphs": [
          "Yetki belgesi olmadan yabancı hastalara yönelik tanıtım, reklam veya hasta kabul faaliyeti yürütmek idari para cezası ve faaliyet durdurma yaptırımlarına tabidir.",
          "Yetki belgesi iki ayrı kategoriye ayrılır: Sağlık Tesisleri (Hastaneler, Tıp Merkezleri, Muayenehaneler) ve Aracı Kuruluşlar (Seyahat Acentaları)."
        ],
        "table": {
          "headers": [
            "Gereksinim",
            "Sağlık Tesisi İçin Şart",
            "Aracı Kuruluş İçin Şart"
          ],
          "rows": [
            [
              "Yabancı Dil Personeli",
              "En az 2 yabancı dilde B2/C1 yeterlilik belgesi",
              "En az 2 dilde B2/C1 düzeyinde istihdam"
            ],
            [
              "Çağrı / İletişim",
              "7/24 kesintisiz çok dilli iletişim hattı",
              "7/24 kesintisiz çok dilli çağrı ve kriz yönetimi"
            ],
            [
              "Mesleki İzin",
              "Ruhsatlı sağlık tesisi / muayenehane",
              "TÜRSAB A Grubu Seyahat Acentası İşletme Belgesi"
            ],
            [
              "Protokol Zorunluluğu",
              "Kendi sağlık ruhsatı esastır",
              "En az 3 yetkili sağlık tesisiyle imzalanmış protokol"
            ],
            [
              "Web Sitesi Şartları",
              "Hekim yetkinliği, KVKK/GDPR, çok dilli altyapı",
              "Paket içeriği, acente unvanı ve şeffaf bilgilendirme"
            ]
          ]
        },
        "callout": {
          "title": "Yasal Uyum Kuralı",
          "text": "Aracı kuruluşların TÜRSAB A Grubu Seyahat Acentası Belgesi bulunması kanuni zorunluluktur. B veya C grubu acentalar sağlık turizmi aracı kurumu olamaz.",
          "type": "warning"
        }
      }
    ],
    "faqs": [
      {
        "q": "Uluslararası Sağlık Turizmi Yetki Belgesi Nasıl Alınır? konusunda dikkat edilmesi gereken en önemli husus nedir?",
        "a": "En önemli husus, tüm süreçlerin T.C. Sağlık Bakanlığı mevzuatına, uluslararası hasta haklarına ve etik tanıtım kurallarına tam uyumlu olarak yürütülmesidir."
      },
      {
        "q": "uluslararası sağlık turizmi yetki belgesi nasıl alınır ile ilgili resmi bilgilere nereden ulaşılabilir?",
        "a": "Sağlık Turizmi Daire Başkanlığı (shgmturizmdb.saglik.gov.tr) ve Türkiye'nin resmî sağlık portalı HealthTürkiye (healthturkiye.gov.tr) üzerinden doğrulanmış verilere ulaşılabilir."
      },
      {
        "q": "Bu alanda ajans desteği veya danışmanlık ne sağlar?",
        "a": "Doğru strateji, mevzuata uygun çok dilli dijital varlık yönetimi ve uluslararası hasta adaylarının güvenini kazanan sürdürülebilir bir büyüme altyapısı sağlar."
      }
    ],
    "officialSources": [
      {
        "title": "Sağlık Turizmi Daire Başkanlığı",
        "url": "https://shgmturizmdb.saglik.gov.tr/"
      },
      {
        "title": "Yetkili sağlık tesisleri",
        "url": "https://shgmturizmdb.saglik.gov.tr/TR-76664/yetkili-saglik-tesisleri.html"
      }
    ],
    "internalLinks": [
      {
        "title": "Sağlık Turizmi Yetki Belgesi Nedir?",
        "url": "/saglik-turizmi-yetki-belgesi"
      },
      {
        "title": "Sağlık Turizmi Yetki Belgesi Nasıl Alınır?",
        "url": "/saglik-turizmi-yetki-belgesi/nasil-alinir"
      },
      {
        "title": "Sağlık Turizmi Yetki Belgesi Şartları",
        "url": "/saglik-turizmi-yetki-belgesi/sartlari"
      }
    ]
  },
  {
    "id": "K031",
    "slug": "saglik-bakanligi-saglik-turizmi-yetki-belgesi",
    "url": "/saglik-bakanligi-saglik-turizmi-yetki-belgesi",
    "category": "Yetki belgesi, yönetmelik ve hukuk",
    "title": "Sağlık Bakanlığı Sağlık Turizmi Yetki Belgesi Başvurusu",
    "h1": "Sağlık Bakanlığı Sağlık Turizmi Yetki Belgesi Başvurusu",
    "seoTitle": "Sağlık Bakanlığı Sağlık Turizmi Yetki Belgesi Başvurusu | Overseas Marketing",
    "metaDesc": "Sağlık Bakanlığı Sağlık Turizmi Yetki Belgesi Başvurusu. sağlık bakanlığı sağlık turizmi yetki belgesi hakkında 2026 güncel mevzuatı, süreç analizleri, resmi başvuru kriterleri ve uzman stratejileri.",
    "primaryKeyword": "sağlık bakanlığı sağlık turizmi yetki belgesi",
    "secondaryKeywords": [
      "sağlık turizmi yetki belgesi",
      "uluslararası sağlık turizmi yetki belgesi",
      "sağlık turizmi daire başkanlığı"
    ],
    "searchIntent": "İşlem araştırması",
    "funnel": "BOFU",
    "readTime": "6-8 dk okuma",
    "publishedDate": "2026",
    "author": "Overseas Medikal SEO Ekibi",
    "reviewer": "Sağlık Turizmi Mevzuat Masası",
    "quickAnswer": "Uluslararası Sağlık Turizmi Yetki Belgesi; Türkiye’de yabancı hastalara sağlık hizmeti sunmak veya aracı kurum olarak faaliyet göstermek isteyen kurumların T.C. Sağlık Bakanlığı Sağlık Hizmetleri Genel Müdürlüğü’nden almak zorunda olduğu resmî izin belgesidir. Sağlık tesisleri için Ek-1, aracı kuruluşlar için Ek-2 kriterlerine tam uyum zorunludur.",
    "sections": [
      {
        "heading": "Sağlık Turizmi Yetki Belgesi Alım Şartları ve Kriterleri",
        "subheading": "Sağlık Bakanlığı Yönetmeliği Kapsamında Zorunlu Kriterler",
        "paragraphs": [
          "Yetki belgesi olmadan yabancı hastalara yönelik tanıtım, reklam veya hasta kabul faaliyeti yürütmek idari para cezası ve faaliyet durdurma yaptırımlarına tabidir.",
          "Yetki belgesi iki ayrı kategoriye ayrılır: Sağlık Tesisleri (Hastaneler, Tıp Merkezleri, Muayenehaneler) ve Aracı Kuruluşlar (Seyahat Acentaları)."
        ],
        "table": {
          "headers": [
            "Gereksinim",
            "Sağlık Tesisi İçin Şart",
            "Aracı Kuruluş İçin Şart"
          ],
          "rows": [
            [
              "Yabancı Dil Personeli",
              "En az 2 yabancı dilde B2/C1 yeterlilik belgesi",
              "En az 2 dilde B2/C1 düzeyinde istihdam"
            ],
            [
              "Çağrı / İletişim",
              "7/24 kesintisiz çok dilli iletişim hattı",
              "7/24 kesintisiz çok dilli çağrı ve kriz yönetimi"
            ],
            [
              "Mesleki İzin",
              "Ruhsatlı sağlık tesisi / muayenehane",
              "TÜRSAB A Grubu Seyahat Acentası İşletme Belgesi"
            ],
            [
              "Protokol Zorunluluğu",
              "Kendi sağlık ruhsatı esastır",
              "En az 3 yetkili sağlık tesisiyle imzalanmış protokol"
            ],
            [
              "Web Sitesi Şartları",
              "Hekim yetkinliği, KVKK/GDPR, çok dilli altyapı",
              "Paket içeriği, acente unvanı ve şeffaf bilgilendirme"
            ]
          ]
        },
        "callout": {
          "title": "Yasal Uyum Kuralı",
          "text": "Aracı kuruluşların TÜRSAB A Grubu Seyahat Acentası Belgesi bulunması kanuni zorunluluktur. B veya C grubu acentalar sağlık turizmi aracı kurumu olamaz.",
          "type": "warning"
        }
      }
    ],
    "faqs": [
      {
        "q": "Sağlık Bakanlığı Sağlık Turizmi Yetki Belgesi Başvurusu konusunda dikkat edilmesi gereken en önemli husus nedir?",
        "a": "En önemli husus, tüm süreçlerin T.C. Sağlık Bakanlığı mevzuatına, uluslararası hasta haklarına ve etik tanıtım kurallarına tam uyumlu olarak yürütülmesidir."
      },
      {
        "q": "sağlık bakanlığı sağlık turizmi yetki belgesi ile ilgili resmi bilgilere nereden ulaşılabilir?",
        "a": "Sağlık Turizmi Daire Başkanlığı (shgmturizmdb.saglik.gov.tr) ve Türkiye'nin resmî sağlık portalı HealthTürkiye (healthturkiye.gov.tr) üzerinden doğrulanmış verilere ulaşılabilir."
      },
      {
        "q": "Bu alanda ajans desteği veya danışmanlık ne sağlar?",
        "a": "Doğru strateji, mevzuata uygun çok dilli dijital varlık yönetimi ve uluslararası hasta adaylarının güvenini kazanan sürdürülebilir bir büyüme altyapısı sağlar."
      }
    ],
    "officialSources": [
      {
        "title": "Sağlık Turizmi Daire Başkanlığı",
        "url": "https://shgmturizmdb.saglik.gov.tr/"
      },
      {
        "title": "Yetkili sağlık tesisleri",
        "url": "https://shgmturizmdb.saglik.gov.tr/TR-76664/yetkili-saglik-tesisleri.html"
      }
    ],
    "internalLinks": [
      {
        "title": "Sağlık Turizmi Yetki Belgesi Nedir?",
        "url": "/saglik-turizmi-yetki-belgesi"
      },
      {
        "title": "Sağlık Turizmi Yetki Belgesi Nasıl Alınır?",
        "url": "/saglik-turizmi-yetki-belgesi/nasil-alinir"
      },
      {
        "title": "Sağlık Turizmi Yetki Belgesi Şartları",
        "url": "/saglik-turizmi-yetki-belgesi/sartlari"
      }
    ]
  },
  {
    "id": "K032",
    "slug": "saglik-turizmi-belgesi",
    "url": "/saglik-turizmi-belgesi",
    "category": "Yetki belgesi, yönetmelik ve hukuk",
    "title": "Sağlık Turizmi Belgesi ile Yetki Belgesi Arasındaki Fark",
    "h1": "Sağlık Turizmi Belgesi ile Yetki Belgesi Arasındaki Fark",
    "seoTitle": "Sağlık Turizmi Belgesi ile Yetki Belgesi Arasındaki Fark | Overseas Marketing",
    "metaDesc": "Sağlık Turizmi Belgesi ile Yetki Belgesi Arasındaki Fark. sağlık turizmi belgesi hakkında 2026 güncel mevzuatı, süreç analizleri, resmi başvuru kriterleri ve uzman stratejileri.",
    "primaryKeyword": "sağlık turizmi belgesi",
    "secondaryKeywords": [
      "sağlık turizmi yetki belgesi",
      "sağlık turizmi sertifikası nasıl alınır",
      "sağlık turizmi akreditasyon"
    ],
    "searchIntent": "Karşılaştırma",
    "funnel": "MOFU",
    "readTime": "6-8 dk okuma",
    "publishedDate": "2026",
    "author": "Overseas Medikal SEO Ekibi",
    "reviewer": "Sağlık Turizmi Mevzuat Masası",
    "quickAnswer": "Sağlık Turizmi Belgesi ile Yetki Belgesi Arasındaki Fark, uluslararası sağlık turizmi sektöründe faaliyet gösteren klinik, hastane, aracı kurum ve hekimler için kritik bir konudur. Bu rehber; sağlık turizmi belgesi konusundaki yasal gereklilikleri, uygulama adımlarını ve dijital hasta kazanımı dinamiklerini en güncel veriler ışığında sunar.",
    "sections": [
      {
        "heading": "Sağlık Turizmi Belgesi ile Yetki Belgesi Arasındaki Fark Genel Bakış ve Kapsamı",
        "subheading": "2026 Mevzuat ve Pazar Standartları",
        "paragraphs": [
          "Sağlık Turizmi Belgesi ile Yetki Belgesi Arasındaki Fark, sağlık turizmi ekosisteminde hem hizmet sunucuları (hastaneler ve klinikler) hem de hizmet arayan uluslararası hastalar açısından temel bir dinamiktir.",
          "Türkiye, sahip olduğu güçlü hekim kadrosu, modern teknolojik altyapısı ve akredite sağlık tesisleriyle sağlık turizmi belgesi alanında küresel ölçekte lider destinasyonlardan biridir. Bu süreçte doğru bilgilendirme ve şeffaf hasta iletişimi esastır."
        ],
        "bulletPoints": [
          "sağlık turizmi belgesi kapsamında sunulan hizmetlerin uluslararası standartlara (JCI, TEMOS, SKS) uygunluğu.",
          "Yabancı hasta adaylarının kendi ana dillerinde doğru bilgilendirilmesi ve E-E-A-T güven ilkeleri.",
          "Mevzuata uygun, kanıtsız garanti içermeyen profesyonel bilgilendirme ve şeffaf süreç yönetimi."
        ]
      },
      {
        "heading": "Süreç ve Uygulama Kriterleri",
        "paragraphs": [
          "Sağlık Turizmi Belgesi ile Yetki Belgesi Arasındaki Fark sürecinde kurumsal başarı elde etmek için operasyonel, hukuki ve dijital pazarlama adımlarının entegre biçimde yürütülmesi gerekir."
        ],
        "table": {
          "headers": [
            "Süreç Adımı",
            "Temel Gereksinim",
            "Beklenen Çıktı"
          ],
          "rows": [
            [
              "Stratejik Planlama",
              "Hedef pazar & branş analizi",
              "Doğru hasta profili belirleme"
            ],
            [
              "Yasal Uygunluk",
              "Sağlık Bakanlığı & ilgili mevzuat",
              "Yetkili ve güvenli hizmet sunumu"
            ],
            [
              "Dijital Entegrasyon",
              "Çok dilli web & CRM altyapısı",
              "Hızlı ve nitelikli hasta karşılama"
            ],
            [
              "Hasta Deneyimi",
              "Uçtan uca refakat & takip",
              "Yüksek hasta memnuniyeti ve tavsiye"
            ]
          ]
        },
        "callout": {
          "title": "Mevzuat ve Kalite Notu",
          "text": "Sağlık turizmi kapsamındaki tüm faaliyetler T.C. Sağlık Bakanlığı Sağlık Hizmetleri Genel Müdürlüğü ve ilgili resmî yönetmelik hükümleri doğrultusunda yürütülmelidir.",
          "type": "info"
        }
      }
    ],
    "faqs": [
      {
        "q": "Sağlık Turizmi Belgesi ile Yetki Belgesi Arasındaki Fark konusunda dikkat edilmesi gereken en önemli husus nedir?",
        "a": "En önemli husus, tüm süreçlerin T.C. Sağlık Bakanlığı mevzuatına, uluslararası hasta haklarına ve etik tanıtım kurallarına tam uyumlu olarak yürütülmesidir."
      },
      {
        "q": "sağlık turizmi belgesi ile ilgili resmi bilgilere nereden ulaşılabilir?",
        "a": "Sağlık Turizmi Daire Başkanlığı (shgmturizmdb.saglik.gov.tr) ve Türkiye'nin resmî sağlık portalı HealthTürkiye (healthturkiye.gov.tr) üzerinden doğrulanmış verilere ulaşılabilir."
      },
      {
        "q": "Bu alanda ajans desteği veya danışmanlık ne sağlar?",
        "a": "Doğru strateji, mevzuata uygun çok dilli dijital varlık yönetimi ve uluslararası hasta adaylarının güvenini kazanan sürdürülebilir bir büyüme altyapısı sağlar."
      }
    ],
    "officialSources": [
      {
        "title": "Sağlık Turizmi Daire Başkanlığı",
        "url": "https://shgmturizmdb.saglik.gov.tr/"
      },
      {
        "title": "Yetkili sağlık tesisleri",
        "url": "https://shgmturizmdb.saglik.gov.tr/TR-76664/yetkili-saglik-tesisleri.html"
      }
    ],
    "internalLinks": [
      {
        "title": "Sağlık Turizmi Yetki Belgesi Nedir?",
        "url": "/saglik-turizmi-yetki-belgesi"
      },
      {
        "title": "Sağlık Turizmi Yetki Belgesi Nasıl Alınır?",
        "url": "/saglik-turizmi-yetki-belgesi/nasil-alinir"
      },
      {
        "title": "Sağlık Turizmi Yetki Belgesi Şartları",
        "url": "/saglik-turizmi-yetki-belgesi/sartlari"
      }
    ]
  },
  {
    "id": "K033",
    "slug": "gerekli-belgeler",
    "url": "/saglik-turizmi/gerekli-belgeler",
    "category": "Yetki Belgesi & Evraklar",
    "title": "Sağlık Turizmi Yapmak İçin Gerekli Şartlar ve Belgeler (2026)",
    "h1": "Sağlık Turizmi Yapmak İçin Gerekli Şartlar ve Belgeler (2026)",
    "seoTitle": "Sağlık Turizmi İçin Gerekli Şartlar ve Belgeler 2026 | Overseas",
    "metaDesc": "2026 sağlık turizmi için gerekli şartlar ve evraklar: Klinik, hastane ve acenteler için başvuru belgeleri, personel kriterleri, dil yeterliliği ve SKS standartları.",
    "primaryKeyword": "sağlık turizmi için gerekli belgeler",
    "secondaryKeywords": [
      "sağlık turizmi için gerekli şartlar",
      "sağlık turizmi yetki belgesi şartları",
      "sağlık turizmi evrakları",
      "sağlık turizmi yapmak için şartlar"
    ],
    "searchIntent": "Kontrol Listesi / Bilgilendirici",
    "funnel": "MOFU",
    "readTime": "9 dk okuma",
    "publishedDate": "19 Ekim 2026",
    "author": "Overseas Marketing Mevzuat Masası",
    "reviewer": "Uluslararası Sağlık Uyum Masası",
    "quickAnswer": "Sağlık turizmi yapmak için gerekli şartlar kurum türüne göre değişir. Sağlık tesisleri için ruhsat, Sağlıkta Kalite Standartları'ndan (SKS) en az 85 puan, en az iki yabancı dilde yetkin personel ve aydınlatılmış onam formları zorunludur. Aracı kuruluşlar için ise A grubu seyahat acentesi işletme belgesi, en az 3 yetkili sağlık tesisi ile protokol ve 7/24 çağrı merkezi şarttır.",
    "sections": [
      {
        "heading": "Kurum Türüne Göre Şartları Belirleme",
        "paragraphs": [
          "Sağlık turizmi mevzuatında evrak hazırlığına başlamadan önce ilk adım kuruluşun tüzel statüsünü doğru tanımlamaktır. Sağlık hizmeti bizzat sunulacaksa 'Sağlık Tesisi' şartları; yabancı hastaya transfer, konaklama ve tedavi organizasyonu yapılacaksa 'Aracı Kuruluş' şartları geçerlidir."
        ]
      },
      {
        "heading": "Sağlık Tesisleri İçin Belge ve Standart Matrisi",
        "paragraphs": [
          "T.C. Sağlık Bakanlığı tarafından yetkilendirilecek hastane, tıp merkezi ve poliklinikler için zorunlu evraklar:"
        ],
        "table": {
          "headers": [
            "Belge / Kriter",
            "Açıklama",
            "Resmî Dayanak"
          ],
          "rows": [
            [
              "Faaliyet İzin Belgesi & Ruhsat",
              "Bakanlıkça tescil edilmiş geçerli sağlık tesisi ruhsatı",
              "2025 Yönetmelik md. 5"
            ],
            [
              "SKS Kalite Puanı Belgesi",
              "Bakanlık Sağlıkta Kalite Standartları denetiminden asgari 85 puan (muayenehaneler muaftır)",
              "EK-1/A Kriterleri"
            ],
            [
              "Yabancı Dil Yeterlilik Belgeleri",
              "Sağlık turizmi birim sorumlusu ve personelin en az 2 dilde B2/C1 düzeyinde dil belgesi",
              "Yönetmelik md. 8"
            ],
            [
              "Çok Dilli Hasta Onam Formları",
              "Tedavi riskleri ve KVKK haklarını açıklayan hedef dillerdeki aydınlatılmış onamlar",
              "Yönetmelik md. 11"
            ],
            [
              "Komplikasyon Güvence Protokolü",
              "Yurt dışından gelen hastalar için acil müdahale ve komplikasyon yönetim planı",
              "EK-2 Standartları"
            ]
          ]
        }
      },
      {
        "heading": "Aracı Kuruluşlar İçin Belge ve Standart Matrisi",
        "paragraphs": [
          "USHAŞ üzerinden yetki alacak seyahat acenteleri için zorunlu evraklar:",
          "1. Kültür ve Turizm Bakanlığı A Grubu Seyahat Acentesi İşletme Belgesi aslı ve sureti.",
          "2. En az 3 adet yetki belgeli sağlık tesisiyle imzalanmış ıslak imzalı/e-imzalı uluslararası sağlık turizmi protokolleri.",
          "3. 7 gün 24 saat yabancı dilde çağrı karşılama altyapısı ve personel bordro/sözleşme kayıtları.",
          "4. Ulaşım, transfer ve konaklama acente sigorta poliçesi teminatları.",
          "5. HealthTürkiye portalına veri aktarımı ve KVKK uyumlu bilişim altyapısı taahhütnamesi."
        ]
      },
      {
        "heading": "Personel ve Yabancı Dil Gereksinimleri",
        "paragraphs": [
          "Her iki kurum türünde de en çok eksiklik çıkan alan personel dil yeterliliğidir. ÖSYM tarafından yapılan YDS/YÖKDİL sınavlarından en az 65 puan veya uluslararası denkliği kabul edilen TOEFL/IELTS belgeleri geçerlidir. Yabancı uyruklu veya mütercim tercümanlık mezunu personelin diploma denklikleri başvuru dosyasına eklenmelidir."
        ]
      },
      {
        "heading": "Kayıt, Veri Güvenliği ve Denetim Yükümlülükleri",
        "paragraphs": [
          "Başvuru sürecinde bilişim güvenliği ve 6698 sayılı KVKK standartları denetlenir. Yurt dışı hastalarının tıbbi raporları, pasaport bilgileri ve fotoğrafları genel e-posta veya kişisel WhatsApp hesaplarında tutulamaz; yetkili CRM ve klinik yönetim sistemlerinde şifreli olarak barındırılmalıdır."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Muayenehane hekimleri için de 85 SKS kalite puanı zorunlu mudur?",
        "a": "Hayır. 2025 yönetmeliği muayenehaneleri kurumsal SKS denetim puanından muaf tutmuş; ancak muayenehaneler için özel fiziki ve dil kriterleri getirmiştir."
      },
      {
        "q": "Yetki belgesi için hangi yabancı diller kabul edilir?",
        "a": "Öncelikli olarak İngilizce, Almanca, Fransızca, Rusça ve Arapça dilleri kabul edilir. Kurumun hedef pazarına göre farklı diller de belgelendirilebilir."
      }
    ],
    "officialSources": [
      {
        "title": "Uluslararası Sağlık Turizmi Yönetmeliği EK-1/A ve EK-1/B Ekleri",
        "url": "https://resmigazete.gov.tr/eskiler/2025/04/20250426-2.htm"
      },
      {
        "title": "Sağlık Bakanlığı Sağlık Hizmetleri Genel Müdürlüğü",
        "url": "https://shgmturizmdb.saglik.gov.tr/"
      }
    ],
    "internalLinks": [
      {
        "title": "Sağlık Turizmi Yetki Belgesi Ana Rehberi",
        "url": "/saglik-turizmi-yetki-belgesi"
      },
      {
        "title": "Aracı Kuruluş Yetki Şartları",
        "url": "/blog/saglik-turizmi-araci-kurulus-yetki-belgesi"
      },
      {
        "title": "Başvuru Formları (EK-1 ve EK-3 Ayrımı)",
        "url": "/blog/saglik-turizmi-yetki-belgesi-basvuru-formlari"
      },
      {
        "title": "Yetki Belgesi Ücretleri ve Maliyet Kalemleri",
        "url": "/blog/saglik-turizmi-yetki-belgesi-ucreti"
      }
    ]
  },
  {
    "id": "K034",
    "slug": "saglik-turizmi-gerekli-sartlar",
    "url": "/saglik-turizmi/gerekli-sartlar",
    "category": "Yetki belgesi, yönetmelik ve hukuk",
    "title": "Sağlık Turizmi Yapmak İçin Gerekli Şartlar",
    "h1": "Sağlık Turizmi Yapmak İçin Gerekli Şartlar",
    "seoTitle": "Sağlık Turizmi Yapmak İçin Gerekli Şartlar | Overseas Marketing",
    "metaDesc": "Sağlık Turizmi Yapmak İçin Gerekli Şartlar. sağlık turizmi yapmak için gerekli şartlar hakkında 2026 güncel mevzuatı, süreç analizleri, resmi başvuru kriterleri ve uzman stratejileri.",
    "primaryKeyword": "sağlık turizmi yapmak için gerekli şartlar",
    "secondaryKeywords": [
      "sağlık turizmi için gerekli belgeler",
      "sağlık turizmi yetki belgesi şartları",
      "sağlık turizmi yönetmeliği"
    ],
    "searchIntent": "İşlem araştırması",
    "funnel": "BOFU",
    "readTime": "6-8 dk okuma",
    "publishedDate": "2026",
    "author": "Overseas Medikal SEO Ekibi",
    "reviewer": "Sağlık Turizmi Mevzuat Masası",
    "quickAnswer": "Sağlık Turizmi Yapmak İçin Gerekli Şartlar, uluslararası sağlık turizmi sektöründe faaliyet gösteren klinik, hastane, aracı kurum ve hekimler için kritik bir konudur. Bu rehber; sağlık turizmi yapmak için gerekli şartlar konusundaki yasal gereklilikleri, uygulama adımlarını ve dijital hasta kazanımı dinamiklerini en güncel veriler ışığında sunar.",
    "sections": [
      {
        "heading": "Sağlık Turizmi Yapmak İçin Gerekli Şartlar Genel Bakış ve Kapsamı",
        "subheading": "2026 Mevzuat ve Pazar Standartları",
        "paragraphs": [
          "Sağlık Turizmi Yapmak İçin Gerekli Şartlar, sağlık turizmi ekosisteminde hem hizmet sunucuları (hastaneler ve klinikler) hem de hizmet arayan uluslararası hastalar açısından temel bir dinamiktir.",
          "Türkiye, sahip olduğu güçlü hekim kadrosu, modern teknolojik altyapısı ve akredite sağlık tesisleriyle sağlık turizmi yapmak için gerekli şartlar alanında küresel ölçekte lider destinasyonlardan biridir. Bu süreçte doğru bilgilendirme ve şeffaf hasta iletişimi esastır."
        ],
        "bulletPoints": [
          "sağlık turizmi yapmak için gerekli şartlar kapsamında sunulan hizmetlerin uluslararası standartlara (JCI, TEMOS, SKS) uygunluğu.",
          "Yabancı hasta adaylarının kendi ana dillerinde doğru bilgilendirilmesi ve E-E-A-T güven ilkeleri.",
          "Mevzuata uygun, kanıtsız garanti içermeyen profesyonel bilgilendirme ve şeffaf süreç yönetimi."
        ]
      },
      {
        "heading": "Süreç ve Uygulama Kriterleri",
        "paragraphs": [
          "Sağlık Turizmi Yapmak İçin Gerekli Şartlar sürecinde kurumsal başarı elde etmek için operasyonel, hukuki ve dijital pazarlama adımlarının entegre biçimde yürütülmesi gerekir."
        ],
        "table": {
          "headers": [
            "Süreç Adımı",
            "Temel Gereksinim",
            "Beklenen Çıktı"
          ],
          "rows": [
            [
              "Stratejik Planlama",
              "Hedef pazar & branş analizi",
              "Doğru hasta profili belirleme"
            ],
            [
              "Yasal Uygunluk",
              "Sağlık Bakanlığı & ilgili mevzuat",
              "Yetkili ve güvenli hizmet sunumu"
            ],
            [
              "Dijital Entegrasyon",
              "Çok dilli web & CRM altyapısı",
              "Hızlı ve nitelikli hasta karşılama"
            ],
            [
              "Hasta Deneyimi",
              "Uçtan uca refakat & takip",
              "Yüksek hasta memnuniyeti ve tavsiye"
            ]
          ]
        },
        "callout": {
          "title": "Mevzuat ve Kalite Notu",
          "text": "Sağlık turizmi kapsamındaki tüm faaliyetler T.C. Sağlık Bakanlığı Sağlık Hizmetleri Genel Müdürlüğü ve ilgili resmî yönetmelik hükümleri doğrultusunda yürütülmelidir.",
          "type": "info"
        }
      }
    ],
    "faqs": [
      {
        "q": "Sağlık Turizmi Yapmak İçin Gerekli Şartlar konusunda dikkat edilmesi gereken en önemli husus nedir?",
        "a": "En önemli husus, tüm süreçlerin T.C. Sağlık Bakanlığı mevzuatına, uluslararası hasta haklarına ve etik tanıtım kurallarına tam uyumlu olarak yürütülmesidir."
      },
      {
        "q": "sağlık turizmi yapmak için gerekli şartlar ile ilgili resmi bilgilere nereden ulaşılabilir?",
        "a": "Sağlık Turizmi Daire Başkanlığı (shgmturizmdb.saglik.gov.tr) ve Türkiye'nin resmî sağlık portalı HealthTürkiye (healthturkiye.gov.tr) üzerinden doğrulanmış verilere ulaşılabilir."
      },
      {
        "q": "Bu alanda ajans desteği veya danışmanlık ne sağlar?",
        "a": "Doğru strateji, mevzuata uygun çok dilli dijital varlık yönetimi ve uluslararası hasta adaylarının güvenini kazanan sürdürülebilir bir büyüme altyapısı sağlar."
      }
    ],
    "officialSources": [
      {
        "title": "Sağlık Turizmi Daire Başkanlığı",
        "url": "https://shgmturizmdb.saglik.gov.tr/"
      },
      {
        "title": "Yetkili sağlık tesisleri",
        "url": "https://shgmturizmdb.saglik.gov.tr/TR-76664/yetkili-saglik-tesisleri.html"
      }
    ],
    "internalLinks": [
      {
        "title": "Sağlık Turizmi Yetki Belgesi Nedir?",
        "url": "/saglik-turizmi-yetki-belgesi"
      },
      {
        "title": "Sağlık Turizmi Yetki Belgesi Nasıl Alınır?",
        "url": "/saglik-turizmi-yetki-belgesi/nasil-alinir"
      },
      {
        "title": "Sağlık Turizmi Yetki Belgesi Şartları",
        "url": "/saglik-turizmi-yetki-belgesi/sartlari"
      }
    ]
  },
  {
    "id": "K035",
    "slug": "saglik-turizmi-sertifikasi",
    "url": "/saglik-turizmi-sertifikasi",
    "category": "Eğitim & Akreditasyon",
    "title": "Sağlık Turizmi Sertifikası ile Yetki Belgesi Aynı mı? Belgelerin Farkı",
    "h1": "Sağlık Turizmi Sertifikası ile Yetki Belgesi Aynı mı? Belgelerin Farkı",
    "seoTitle": "Sağlık Turizmi Sertifikası ile Yetki Belgesi Farkı 2026 | Overseas",
    "metaDesc": "Sağlık turizmi sertifikası nasıl alınır? Eğitim sertifikaları, TÜSKA akreditasyonu ile Sağlık Bakanlığı yetki belgesi arasındaki yasal farklar.",
    "primaryKeyword": "sağlık turizmi sertifikası nasıl alınır",
    "secondaryKeywords": [
      "sağlık turizmi sertifikası",
      "sağlık turizmi yetki belgesi farkı",
      "türkiye sağlık turizmi sertifikası",
      "tüska akreditasyon"
    ],
    "searchIntent": "Kavram Ayrımı / Bilgilendirici",
    "funnel": "MOFU",
    "readTime": "7 dk okuma",
    "publishedDate": "19 Ekim 2026",
    "author": "Overseas Marketing Eğitim Masası",
    "reviewer": "Mevzuat Masası",
    "quickAnswer": "Hayır, sağlık turizmi sertifikası ile yetki belgesi aynı şey DEĞİLDİR. Üniversitelerden veya eğitim kurumlarından alınan sertifikalar kişisel mesleki eğitim belgesidir ve tek başına sağlık turizmi yapma yetkisi VERMEZ. Sağlık turizmi faaliyeti yürütebilmek için kurum adına T.C. Sağlık Bakanlığı veya USHAŞ tarafından düzenlenen Uluslararası Sağlık Turizmi Yetki Belgesi şarttır.",
    "sections": [
      {
        "heading": "Sertifika, Akreditasyon ve Yetki Belgesi Nedir?",
        "paragraphs": [
          "Sektöre yeni girenlerin en sık karıştırdığı üç terim: Sertifika, Akreditasyon ve Yetki Belgesi'dir.",
          "Sertifika kişiye verilir (örneğin sağlık turizmi uzmanlığı eğitim sertifikası). Akreditasyon kurumsal kalite seviyesini belgeler (örneğin TÜSKA veya JCI akreditasyonu). Yetki Belgesi ise kuruma devlete bağlı olarak ticari ve tıbbi faaliyet yürütme izni veren tek yasal ruhsattır."
        ]
      },
      {
        "heading": "TÜSKA ve Bakanlık Görev Ayrımı",
        "paragraphs": [
          "Türkiye Sağlık Hizmetleri Kalite ve Akreditasyon Enstitüsü (TÜSKA), sağlık kuruluşlarının klinik ve operasyonel kalite standartlarını denetler ve akredite eder. TÜSKA akreditasyonuna sahip olmak büyük bir prestij ve kalite göstergesidir; ancak Sağlık Bakanlığı'ndan ayrıca yetki belgesi alma zorunluluğunu ortadan kaldırmaz."
        ]
      },
      {
        "heading": "Eğitim Sertifikası ile Acente veya Klinik Açılabilir mi?",
        "paragraphs": [
          "Herhangi bir eğitim kurumundan veya özel kuruluştan alınan 'Sağlık Turizmi Sertifikası' ile klinik açılamaz veya sağlık turizmi acentesi kurulamaz. Bu sertifikalar yalnızca personelin özgeçmişinde mesleki bilgi göstergesi olarak değerlendirilebilir."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Bir kurs bitirme sertifikasıyla acente açılabilir mi?",
        "a": "Hayır. Acente açmak için Kültür ve Turizm Bakanlığı A grubu işletme belgesi ve USHAŞ aracı kuruluş yetki belgesi şarttır."
      },
      {
        "q": "JCI veya TÜSKA akreditasyonu yetki belgesi yerine geçer mi?",
        "a": "Geçmez. Akreditasyon kalite belgesidir; yasal faaliyet için Sağlık Bakanlığı yetki belgesi zorunludur."
      }
    ],
    "officialSources": [
      {
        "title": "TÜSKA Türkiye Sağlık Hizmetleri Kalite ve Akreditasyon Enstitüsü",
        "url": "https://tuska.saglik.gov.tr/"
      },
      {
        "title": "2025 Uluslararası Sağlık Turizmi Yönetmeliği",
        "url": "https://resmigazete.gov.tr/eskiler/2025/04/20250426-2.htm"
      }
    ],
    "internalLinks": [
      {
        "title": "Sağlık Turizmi Yetki Belgesi Ana Rehberi",
        "url": "/saglik-turizmi-yetki-belgesi"
      },
      {
        "title": "Gerekli Şartlar ve Belgeler",
        "url": "/saglik-turizmi/gerekli-belgeler"
      },
      {
        "title": "Sağlık Bakanlığı 2026 Mevzuatı",
        "url": "/blog/saglik-bakanligi-saglik-turizmi-mevzuati-2026"
      }
    ]
  },
  {
    "id": "K036",
    "slug": "saglik-turizmi-akreditasyon",
    "url": "/saglik-turizmi/akreditasyon",
    "category": "Yetki belgesi, yönetmelik ve hukuk",
    "title": "Sağlık Turizmi Akreditasyon Süreci ve Sertifikasyon Kriterleri",
    "h1": "Sağlık Turizmi Akreditasyon Süreci ve Sertifikasyon Kriterleri",
    "seoTitle": "Sağlık Turizmi Akreditasyon Süreci ve Sertifikasyon Kriterleri | Overseas Marketing",
    "metaDesc": "Sağlık Turizmi Akreditasyon Süreci ve Sertifikasyon Kriterleri. sağlık turizmi akreditasyon hakkında 2026 güncel mevzuatı, süreç analizleri, resmi başvuru kriterleri ve uzman stratejileri.",
    "primaryKeyword": "sağlık turizmi akreditasyon",
    "secondaryKeywords": [
      "sağlık turizmi sertifikası nasıl alınır",
      "sağlık turizmi belgesi",
      "sağlık turizmi yönetmeliği"
    ],
    "searchIntent": "İşlem araştırması",
    "funnel": "BOFU",
    "readTime": "6-8 dk okuma",
    "publishedDate": "2026",
    "author": "Overseas Medikal SEO Ekibi",
    "reviewer": "Sağlık Turizmi Mevzuat Masası",
    "quickAnswer": "Sağlık Turizmi Akreditasyon Süreci ve Sertifikasyon Kriterleri, uluslararası sağlık turizmi sektöründe faaliyet gösteren klinik, hastane, aracı kurum ve hekimler için kritik bir konudur. Bu rehber; sağlık turizmi akreditasyon konusundaki yasal gereklilikleri, uygulama adımlarını ve dijital hasta kazanımı dinamiklerini en güncel veriler ışığında sunar.",
    "sections": [
      {
        "heading": "Sağlık Turizmi Akreditasyon Süreci ve Sertifikasyon Kriterleri Genel Bakış ve Kapsamı",
        "subheading": "2026 Mevzuat ve Pazar Standartları",
        "paragraphs": [
          "Sağlık Turizmi Akreditasyon Süreci ve Sertifikasyon Kriterleri, sağlık turizmi ekosisteminde hem hizmet sunucuları (hastaneler ve klinikler) hem de hizmet arayan uluslararası hastalar açısından temel bir dinamiktir.",
          "Türkiye, sahip olduğu güçlü hekim kadrosu, modern teknolojik altyapısı ve akredite sağlık tesisleriyle sağlık turizmi akreditasyon alanında küresel ölçekte lider destinasyonlardan biridir. Bu süreçte doğru bilgilendirme ve şeffaf hasta iletişimi esastır."
        ],
        "bulletPoints": [
          "sağlık turizmi akreditasyon kapsamında sunulan hizmetlerin uluslararası standartlara (JCI, TEMOS, SKS) uygunluğu.",
          "Yabancı hasta adaylarının kendi ana dillerinde doğru bilgilendirilmesi ve E-E-A-T güven ilkeleri.",
          "Mevzuata uygun, kanıtsız garanti içermeyen profesyonel bilgilendirme ve şeffaf süreç yönetimi."
        ]
      },
      {
        "heading": "Süreç ve Uygulama Kriterleri",
        "paragraphs": [
          "Sağlık Turizmi Akreditasyon Süreci ve Sertifikasyon Kriterleri sürecinde kurumsal başarı elde etmek için operasyonel, hukuki ve dijital pazarlama adımlarının entegre biçimde yürütülmesi gerekir."
        ],
        "table": {
          "headers": [
            "Süreç Adımı",
            "Temel Gereksinim",
            "Beklenen Çıktı"
          ],
          "rows": [
            [
              "Stratejik Planlama",
              "Hedef pazar & branş analizi",
              "Doğru hasta profili belirleme"
            ],
            [
              "Yasal Uygunluk",
              "Sağlık Bakanlığı & ilgili mevzuat",
              "Yetkili ve güvenli hizmet sunumu"
            ],
            [
              "Dijital Entegrasyon",
              "Çok dilli web & CRM altyapısı",
              "Hızlı ve nitelikli hasta karşılama"
            ],
            [
              "Hasta Deneyimi",
              "Uçtan uca refakat & takip",
              "Yüksek hasta memnuniyeti ve tavsiye"
            ]
          ]
        },
        "callout": {
          "title": "Mevzuat ve Kalite Notu",
          "text": "Sağlık turizmi kapsamındaki tüm faaliyetler T.C. Sağlık Bakanlığı Sağlık Hizmetleri Genel Müdürlüğü ve ilgili resmî yönetmelik hükümleri doğrultusunda yürütülmelidir.",
          "type": "info"
        }
      }
    ],
    "faqs": [
      {
        "q": "Sağlık Turizmi Akreditasyon Süreci ve Sertifikasyon Kriterleri konusunda dikkat edilmesi gereken en önemli husus nedir?",
        "a": "En önemli husus, tüm süreçlerin T.C. Sağlık Bakanlığı mevzuatına, uluslararası hasta haklarına ve etik tanıtım kurallarına tam uyumlu olarak yürütülmesidir."
      },
      {
        "q": "sağlık turizmi akreditasyon ile ilgili resmi bilgilere nereden ulaşılabilir?",
        "a": "Sağlık Turizmi Daire Başkanlığı (shgmturizmdb.saglik.gov.tr) ve Türkiye'nin resmî sağlık portalı HealthTürkiye (healthturkiye.gov.tr) üzerinden doğrulanmış verilere ulaşılabilir."
      },
      {
        "q": "Bu alanda ajans desteği veya danışmanlık ne sağlar?",
        "a": "Doğru strateji, mevzuata uygun çok dilli dijital varlık yönetimi ve uluslararası hasta adaylarının güvenini kazanan sürdürülebilir bir büyüme altyapısı sağlar."
      }
    ],
    "officialSources": [
      {
        "title": "Sağlık Turizmi Daire Başkanlığı",
        "url": "https://shgmturizmdb.saglik.gov.tr/"
      },
      {
        "title": "Yetkili sağlık tesisleri",
        "url": "https://shgmturizmdb.saglik.gov.tr/TR-76664/yetkili-saglik-tesisleri.html"
      }
    ],
    "internalLinks": [
      {
        "title": "Sağlık Turizmi Yetki Belgesi Nedir?",
        "url": "/saglik-turizmi-yetki-belgesi"
      },
      {
        "title": "Sağlık Turizmi Yetki Belgesi Nasıl Alınır?",
        "url": "/saglik-turizmi-yetki-belgesi/nasil-alinir"
      },
      {
        "title": "Sağlık Turizmi Yetki Belgesi Şartları",
        "url": "/saglik-turizmi-yetki-belgesi/sartlari"
      }
    ]
  },
  {
    "id": "K037",
    "slug": "saglik-turizmi-yonetmeligi",
    "url": "/saglik-turizmi-yonetmeligi",
    "category": "Yetki belgesi, yönetmelik ve hukuk",
    "title": "Sağlık Turizmi Yönetmeliği: Kurumların Bilmesi Gerekenler",
    "h1": "Sağlık Turizmi Yönetmeliği: Kurumların Bilmesi Gerekenler",
    "seoTitle": "Sağlık Turizmi Yönetmeliği: Kurumların Bilmesi Gerekenler | Overseas Marketing",
    "metaDesc": "Sağlık Turizmi Yönetmeliği: Kurumların Bilmesi Gerekenler. sağlık turizmi yönetmeliği hakkında 2026 güncel mevzuatı, süreç analizleri, resmi başvuru kriterleri ve uzman stratejileri.",
    "primaryKeyword": "sağlık turizmi yönetmeliği",
    "secondaryKeywords": [
      "uluslararası sağlık turizmi ve turistin sağlığı hakkında yönetmelik",
      "sağlık turizmi hukuku",
      "sağlık turizmi yetki belgesi"
    ],
    "searchIntent": "Bilgilendirici",
    "funnel": "MOFU",
    "readTime": "6-8 dk okuma",
    "publishedDate": "2026",
    "author": "Overseas Medikal SEO Ekibi",
    "reviewer": "Sağlık Turizmi Mevzuat Masası",
    "quickAnswer": "Sağlık Turizmi Yönetmeliği: Kurumların Bilmesi Gerekenler, uluslararası sağlık turizmi sektöründe faaliyet gösteren klinik, hastane, aracı kurum ve hekimler için kritik bir konudur. Bu rehber; sağlık turizmi yönetmeliği konusundaki yasal gereklilikleri, uygulama adımlarını ve dijital hasta kazanımı dinamiklerini en güncel veriler ışığında sunar.",
    "sections": [
      {
        "heading": "Sağlık Turizmi Yönetmeliği: Kurumların Bilmesi Gerekenler Genel Bakış ve Kapsamı",
        "subheading": "2026 Mevzuat ve Pazar Standartları",
        "paragraphs": [
          "Sağlık Turizmi Yönetmeliği: Kurumların Bilmesi Gerekenler, sağlık turizmi ekosisteminde hem hizmet sunucuları (hastaneler ve klinikler) hem de hizmet arayan uluslararası hastalar açısından temel bir dinamiktir.",
          "Türkiye, sahip olduğu güçlü hekim kadrosu, modern teknolojik altyapısı ve akredite sağlık tesisleriyle sağlık turizmi yönetmeliği alanında küresel ölçekte lider destinasyonlardan biridir. Bu süreçte doğru bilgilendirme ve şeffaf hasta iletişimi esastır."
        ],
        "bulletPoints": [
          "sağlık turizmi yönetmeliği kapsamında sunulan hizmetlerin uluslararası standartlara (JCI, TEMOS, SKS) uygunluğu.",
          "Yabancı hasta adaylarının kendi ana dillerinde doğru bilgilendirilmesi ve E-E-A-T güven ilkeleri.",
          "Mevzuata uygun, kanıtsız garanti içermeyen profesyonel bilgilendirme ve şeffaf süreç yönetimi."
        ]
      },
      {
        "heading": "Süreç ve Uygulama Kriterleri",
        "paragraphs": [
          "Sağlık Turizmi Yönetmeliği: Kurumların Bilmesi Gerekenler sürecinde kurumsal başarı elde etmek için operasyonel, hukuki ve dijital pazarlama adımlarının entegre biçimde yürütülmesi gerekir."
        ],
        "table": {
          "headers": [
            "Süreç Adımı",
            "Temel Gereksinim",
            "Beklenen Çıktı"
          ],
          "rows": [
            [
              "Stratejik Planlama",
              "Hedef pazar & branş analizi",
              "Doğru hasta profili belirleme"
            ],
            [
              "Yasal Uygunluk",
              "Sağlık Bakanlığı & ilgili mevzuat",
              "Yetkili ve güvenli hizmet sunumu"
            ],
            [
              "Dijital Entegrasyon",
              "Çok dilli web & CRM altyapısı",
              "Hızlı ve nitelikli hasta karşılama"
            ],
            [
              "Hasta Deneyimi",
              "Uçtan uca refakat & takip",
              "Yüksek hasta memnuniyeti ve tavsiye"
            ]
          ]
        },
        "callout": {
          "title": "Mevzuat ve Kalite Notu",
          "text": "Sağlık turizmi kapsamındaki tüm faaliyetler T.C. Sağlık Bakanlığı Sağlık Hizmetleri Genel Müdürlüğü ve ilgili resmî yönetmelik hükümleri doğrultusunda yürütülmelidir.",
          "type": "info"
        }
      }
    ],
    "faqs": [
      {
        "q": "Sağlık Turizmi Yönetmeliği: Kurumların Bilmesi Gerekenler konusunda dikkat edilmesi gereken en önemli husus nedir?",
        "a": "En önemli husus, tüm süreçlerin T.C. Sağlık Bakanlığı mevzuatına, uluslararası hasta haklarına ve etik tanıtım kurallarına tam uyumlu olarak yürütülmesidir."
      },
      {
        "q": "sağlık turizmi yönetmeliği ile ilgili resmi bilgilere nereden ulaşılabilir?",
        "a": "Sağlık Turizmi Daire Başkanlığı (shgmturizmdb.saglik.gov.tr) ve Türkiye'nin resmî sağlık portalı HealthTürkiye (healthturkiye.gov.tr) üzerinden doğrulanmış verilere ulaşılabilir."
      },
      {
        "q": "Bu alanda ajans desteği veya danışmanlık ne sağlar?",
        "a": "Doğru strateji, mevzuata uygun çok dilli dijital varlık yönetimi ve uluslararası hasta adaylarının güvenini kazanan sürdürülebilir bir büyüme altyapısı sağlar."
      }
    ],
    "officialSources": [
      {
        "title": "Sağlık Turizmi Daire Başkanlığı",
        "url": "https://shgmturizmdb.saglik.gov.tr/"
      },
      {
        "title": "Yetkili sağlık tesisleri",
        "url": "https://shgmturizmdb.saglik.gov.tr/TR-76664/yetkili-saglik-tesisleri.html"
      }
    ],
    "internalLinks": [
      {
        "title": "Sağlık Turizmi Yetki Belgesi Nedir?",
        "url": "/saglik-turizmi-yetki-belgesi"
      },
      {
        "title": "Sağlık Turizmi Yetki Belgesi Nasıl Alınır?",
        "url": "/saglik-turizmi-yetki-belgesi/nasil-alinir"
      },
      {
        "title": "Sağlık Turizmi Yetki Belgesi Şartları",
        "url": "/saglik-turizmi-yetki-belgesi/sartlari"
      }
    ]
  },
  {
    "id": "K038",
    "slug": "uluslararasi-saglik-turizmi-yonetmeligi",
    "url": "/uluslararasi-saglik-turizmi-yonetmeligi",
    "category": "Yetki belgesi, yönetmelik ve hukuk",
    "title": "Uluslararası Sağlık Turizmi ve Turistin Sağlığı Hakkında Yönetmelik Rehberi",
    "h1": "Uluslararası Sağlık Turizmi ve Turistin Sağlığı Hakkında Yönetmelik Rehberi",
    "seoTitle": "Uluslararası Sağlık Turizmi ve Turistin Sağlığı Hakkında Yönetmelik Rehberi | Overseas Marketing",
    "metaDesc": "Uluslararası Sağlık Turizmi ve Turistin Sağlığı Hakkında Yönetmelik Rehberi. uluslararası sağlık turizmi ve turistin sağlığı hakkında yönetmelik hakkında 2026 güncel mevzuatı, süreç analizleri, resmi başvuru kriterleri ve uzman stratejileri.",
    "primaryKeyword": "uluslararası sağlık turizmi ve turistin sağlığı hakkında yönetmelik",
    "secondaryKeywords": [
      "sağlık turizmi yönetmeliği",
      "sağlık turizmi yetki belgesi",
      "sağlık turizmi akreditasyon"
    ],
    "searchIntent": "Bilgilendirici",
    "funnel": "MOFU",
    "readTime": "6-8 dk okuma",
    "publishedDate": "2026",
    "author": "Overseas Medikal SEO Ekibi",
    "reviewer": "Sağlık Turizmi Mevzuat Masası",
    "quickAnswer": "Uluslararası Sağlık Turizmi ve Turistin Sağlığı Hakkında Yönetmelik Rehberi, uluslararası sağlık turizmi sektöründe faaliyet gösteren klinik, hastane, aracı kurum ve hekimler için kritik bir konudur. Bu rehber; uluslararası sağlık turizmi ve turistin sağlığı hakkında yönetmelik konusundaki yasal gereklilikleri, uygulama adımlarını ve dijital hasta kazanımı dinamiklerini en güncel veriler ışığında sunar.",
    "sections": [
      {
        "heading": "Uluslararası Sağlık Turizmi ve Turistin Sağlığı Hakkında Yönetmelik Rehberi Genel Bakış ve Kapsamı",
        "subheading": "2026 Mevzuat ve Pazar Standartları",
        "paragraphs": [
          "Uluslararası Sağlık Turizmi ve Turistin Sağlığı Hakkında Yönetmelik Rehberi, sağlık turizmi ekosisteminde hem hizmet sunucuları (hastaneler ve klinikler) hem de hizmet arayan uluslararası hastalar açısından temel bir dinamiktir.",
          "Türkiye, sahip olduğu güçlü hekim kadrosu, modern teknolojik altyapısı ve akredite sağlık tesisleriyle uluslararası sağlık turizmi ve turistin sağlığı hakkında yönetmelik alanında küresel ölçekte lider destinasyonlardan biridir. Bu süreçte doğru bilgilendirme ve şeffaf hasta iletişimi esastır."
        ],
        "bulletPoints": [
          "uluslararası sağlık turizmi ve turistin sağlığı hakkında yönetmelik kapsamında sunulan hizmetlerin uluslararası standartlara (JCI, TEMOS, SKS) uygunluğu.",
          "Yabancı hasta adaylarının kendi ana dillerinde doğru bilgilendirilmesi ve E-E-A-T güven ilkeleri.",
          "Mevzuata uygun, kanıtsız garanti içermeyen profesyonel bilgilendirme ve şeffaf süreç yönetimi."
        ]
      },
      {
        "heading": "Süreç ve Uygulama Kriterleri",
        "paragraphs": [
          "Uluslararası Sağlık Turizmi ve Turistin Sağlığı Hakkında Yönetmelik Rehberi sürecinde kurumsal başarı elde etmek için operasyonel, hukuki ve dijital pazarlama adımlarının entegre biçimde yürütülmesi gerekir."
        ],
        "table": {
          "headers": [
            "Süreç Adımı",
            "Temel Gereksinim",
            "Beklenen Çıktı"
          ],
          "rows": [
            [
              "Stratejik Planlama",
              "Hedef pazar & branş analizi",
              "Doğru hasta profili belirleme"
            ],
            [
              "Yasal Uygunluk",
              "Sağlık Bakanlığı & ilgili mevzuat",
              "Yetkili ve güvenli hizmet sunumu"
            ],
            [
              "Dijital Entegrasyon",
              "Çok dilli web & CRM altyapısı",
              "Hızlı ve nitelikli hasta karşılama"
            ],
            [
              "Hasta Deneyimi",
              "Uçtan uca refakat & takip",
              "Yüksek hasta memnuniyeti ve tavsiye"
            ]
          ]
        },
        "callout": {
          "title": "Mevzuat ve Kalite Notu",
          "text": "Sağlık turizmi kapsamındaki tüm faaliyetler T.C. Sağlık Bakanlığı Sağlık Hizmetleri Genel Müdürlüğü ve ilgili resmî yönetmelik hükümleri doğrultusunda yürütülmelidir.",
          "type": "info"
        }
      }
    ],
    "faqs": [
      {
        "q": "Uluslararası Sağlık Turizmi ve Turistin Sağlığı Hakkında Yönetmelik Rehberi konusunda dikkat edilmesi gereken en önemli husus nedir?",
        "a": "En önemli husus, tüm süreçlerin T.C. Sağlık Bakanlığı mevzuatına, uluslararası hasta haklarına ve etik tanıtım kurallarına tam uyumlu olarak yürütülmesidir."
      },
      {
        "q": "uluslararası sağlık turizmi ve turistin sağlığı hakkında yönetmelik ile ilgili resmi bilgilere nereden ulaşılabilir?",
        "a": "Sağlık Turizmi Daire Başkanlığı (shgmturizmdb.saglik.gov.tr) ve Türkiye'nin resmî sağlık portalı HealthTürkiye (healthturkiye.gov.tr) üzerinden doğrulanmış verilere ulaşılabilir."
      },
      {
        "q": "Bu alanda ajans desteği veya danışmanlık ne sağlar?",
        "a": "Doğru strateji, mevzuata uygun çok dilli dijital varlık yönetimi ve uluslararası hasta adaylarının güvenini kazanan sürdürülebilir bir büyüme altyapısı sağlar."
      }
    ],
    "officialSources": [
      {
        "title": "Sağlık Turizmi Daire Başkanlığı",
        "url": "https://shgmturizmdb.saglik.gov.tr/"
      },
      {
        "title": "Yetkili sağlık tesisleri",
        "url": "https://shgmturizmdb.saglik.gov.tr/TR-76664/yetkili-saglik-tesisleri.html"
      }
    ],
    "internalLinks": [
      {
        "title": "Sağlık Turizmi Yetki Belgesi Nedir?",
        "url": "/saglik-turizmi-yetki-belgesi"
      },
      {
        "title": "Sağlık Turizmi Yetki Belgesi Nasıl Alınır?",
        "url": "/saglik-turizmi-yetki-belgesi/nasil-alinir"
      },
      {
        "title": "Sağlık Turizmi Yetki Belgesi Şartları",
        "url": "/saglik-turizmi-yetki-belgesi/sartlari"
      }
    ]
  },
  {
    "id": "K039",
    "slug": "saglik-turizmi-hukuku",
    "url": "/saglik-turizmi-hukuku",
    "category": "Yetki belgesi, yönetmelik ve hukuk",
    "title": "Sağlık Turizmi Hukuku: Reklam, Hasta Hakları ve Sorumluluklar",
    "h1": "Sağlık Turizmi Hukuku: Reklam, Hasta Hakları ve Sorumluluklar",
    "seoTitle": "Sağlık Turizmi Hukuku: Reklam, Hasta Hakları ve Sorumluluklar | Overseas Marketing",
    "metaDesc": "Sağlık Turizmi Hukuku: Reklam, Hasta Hakları ve Sorumluluklar. sağlık turizmi hukuku hakkında 2026 güncel mevzuatı, süreç analizleri, resmi başvuru kriterleri ve uzman stratejileri.",
    "primaryKeyword": "sağlık turizmi hukuku",
    "secondaryKeywords": [
      "sağlık turizmi reklam",
      "sağlık turizmi yönetmeliği",
      "sağlık turizmi yetki belgesi"
    ],
    "searchIntent": "Bilgilendirici",
    "funnel": "MOFU",
    "readTime": "6-8 dk okuma",
    "publishedDate": "2026",
    "author": "Overseas Medikal SEO Ekibi",
    "reviewer": "Sağlık Turizmi Mevzuat Masası",
    "quickAnswer": "Sağlık Turizmi Hukuku: Reklam, Hasta Hakları ve Sorumluluklar, uluslararası sağlık turizmi sektöründe faaliyet gösteren klinik, hastane, aracı kurum ve hekimler için kritik bir konudur. Bu rehber; sağlık turizmi hukuku konusundaki yasal gereklilikleri, uygulama adımlarını ve dijital hasta kazanımı dinamiklerini en güncel veriler ışığında sunar.",
    "sections": [
      {
        "heading": "Sağlık Turizmi Hukuku: Reklam, Hasta Hakları ve Sorumluluklar Genel Bakış ve Kapsamı",
        "subheading": "2026 Mevzuat ve Pazar Standartları",
        "paragraphs": [
          "Sağlık Turizmi Hukuku: Reklam, Hasta Hakları ve Sorumluluklar, sağlık turizmi ekosisteminde hem hizmet sunucuları (hastaneler ve klinikler) hem de hizmet arayan uluslararası hastalar açısından temel bir dinamiktir.",
          "Türkiye, sahip olduğu güçlü hekim kadrosu, modern teknolojik altyapısı ve akredite sağlık tesisleriyle sağlık turizmi hukuku alanında küresel ölçekte lider destinasyonlardan biridir. Bu süreçte doğru bilgilendirme ve şeffaf hasta iletişimi esastır."
        ],
        "bulletPoints": [
          "sağlık turizmi hukuku kapsamında sunulan hizmetlerin uluslararası standartlara (JCI, TEMOS, SKS) uygunluğu.",
          "Yabancı hasta adaylarının kendi ana dillerinde doğru bilgilendirilmesi ve E-E-A-T güven ilkeleri.",
          "Mevzuata uygun, kanıtsız garanti içermeyen profesyonel bilgilendirme ve şeffaf süreç yönetimi."
        ]
      },
      {
        "heading": "Süreç ve Uygulama Kriterleri",
        "paragraphs": [
          "Sağlık Turizmi Hukuku: Reklam, Hasta Hakları ve Sorumluluklar sürecinde kurumsal başarı elde etmek için operasyonel, hukuki ve dijital pazarlama adımlarının entegre biçimde yürütülmesi gerekir."
        ],
        "table": {
          "headers": [
            "Süreç Adımı",
            "Temel Gereksinim",
            "Beklenen Çıktı"
          ],
          "rows": [
            [
              "Stratejik Planlama",
              "Hedef pazar & branş analizi",
              "Doğru hasta profili belirleme"
            ],
            [
              "Yasal Uygunluk",
              "Sağlık Bakanlığı & ilgili mevzuat",
              "Yetkili ve güvenli hizmet sunumu"
            ],
            [
              "Dijital Entegrasyon",
              "Çok dilli web & CRM altyapısı",
              "Hızlı ve nitelikli hasta karşılama"
            ],
            [
              "Hasta Deneyimi",
              "Uçtan uca refakat & takip",
              "Yüksek hasta memnuniyeti ve tavsiye"
            ]
          ]
        },
        "callout": {
          "title": "Mevzuat ve Kalite Notu",
          "text": "Sağlık turizmi kapsamındaki tüm faaliyetler T.C. Sağlık Bakanlığı Sağlık Hizmetleri Genel Müdürlüğü ve ilgili resmî yönetmelik hükümleri doğrultusunda yürütülmelidir.",
          "type": "info"
        }
      }
    ],
    "faqs": [
      {
        "q": "Sağlık Turizmi Hukuku: Reklam, Hasta Hakları ve Sorumluluklar konusunda dikkat edilmesi gereken en önemli husus nedir?",
        "a": "En önemli husus, tüm süreçlerin T.C. Sağlık Bakanlığı mevzuatına, uluslararası hasta haklarına ve etik tanıtım kurallarına tam uyumlu olarak yürütülmesidir."
      },
      {
        "q": "sağlık turizmi hukuku ile ilgili resmi bilgilere nereden ulaşılabilir?",
        "a": "Sağlık Turizmi Daire Başkanlığı (shgmturizmdb.saglik.gov.tr) ve Türkiye'nin resmî sağlık portalı HealthTürkiye (healthturkiye.gov.tr) üzerinden doğrulanmış verilere ulaşılabilir."
      },
      {
        "q": "Bu alanda ajans desteği veya danışmanlık ne sağlar?",
        "a": "Doğru strateji, mevzuata uygun çok dilli dijital varlık yönetimi ve uluslararası hasta adaylarının güvenini kazanan sürdürülebilir bir büyüme altyapısı sağlar."
      }
    ],
    "officialSources": [
      {
        "title": "Sağlık Turizmi Daire Başkanlığı",
        "url": "https://shgmturizmdb.saglik.gov.tr/"
      },
      {
        "title": "Yetkili sağlık tesisleri",
        "url": "https://shgmturizmdb.saglik.gov.tr/TR-76664/yetkili-saglik-tesisleri.html"
      }
    ],
    "internalLinks": [
      {
        "title": "Sağlık Turizmi Yetki Belgesi Nedir?",
        "url": "/saglik-turizmi-yetki-belgesi"
      },
      {
        "title": "Sağlık Turizmi Yetki Belgesi Nasıl Alınır?",
        "url": "/saglik-turizmi-yetki-belgesi/nasil-alinir"
      },
      {
        "title": "Sağlık Turizmi Yetki Belgesi Şartları",
        "url": "/saglik-turizmi-yetki-belgesi/sartlari"
      }
    ]
  },
  {
    "id": "K040",
    "slug": "saglik-turizmi-daire-baskanligi",
    "url": "/saglik-turizmi-daire-baskanligi",
    "category": "Yetki belgesi, yönetmelik ve hukuk",
    "title": "Sağlık Turizmi Daire Başkanlığı Ne İş Yapar?",
    "h1": "Sağlık Turizmi Daire Başkanlığı Ne İş Yapar?",
    "seoTitle": "Sağlık Turizmi Daire Başkanlığı Ne İş Yapar? | Overseas Marketing",
    "metaDesc": "Sağlık Turizmi Daire Başkanlığı Ne İş Yapar?. sağlık turizmi daire başkanlığı hakkında 2026 güncel mevzuatı, süreç analizleri, resmi başvuru kriterleri ve uzman stratejileri.",
    "primaryKeyword": "sağlık turizmi daire başkanlığı",
    "secondaryKeywords": [
      "sağlık turizmi dairesi başkanlığı",
      "sağlık bakanlığı sağlık turizmi yetki belgesi",
      "sağlık turizmi yönetmeliği"
    ],
    "searchIntent": "Bilgilendirici",
    "funnel": "TOFU",
    "readTime": "6-8 dk okuma",
    "publishedDate": "2026",
    "author": "Overseas Medikal SEO Ekibi",
    "reviewer": "Sağlık Turizmi Mevzuat Masası",
    "quickAnswer": "Sağlık Turizmi Daire Başkanlığı Ne İş Yapar?, uluslararası sağlık turizmi sektöründe faaliyet gösteren klinik, hastane, aracı kurum ve hekimler için kritik bir konudur. Bu rehber; sağlık turizmi daire başkanlığı konusundaki yasal gereklilikleri, uygulama adımlarını ve dijital hasta kazanımı dinamiklerini en güncel veriler ışığında sunar.",
    "sections": [
      {
        "heading": "Sağlık Turizmi Daire Başkanlığı Ne İş Yapar? Genel Bakış ve Kapsamı",
        "subheading": "2026 Mevzuat ve Pazar Standartları",
        "paragraphs": [
          "Sağlık Turizmi Daire Başkanlığı Ne İş Yapar?, sağlık turizmi ekosisteminde hem hizmet sunucuları (hastaneler ve klinikler) hem de hizmet arayan uluslararası hastalar açısından temel bir dinamiktir.",
          "Türkiye, sahip olduğu güçlü hekim kadrosu, modern teknolojik altyapısı ve akredite sağlık tesisleriyle sağlık turizmi daire başkanlığı alanında küresel ölçekte lider destinasyonlardan biridir. Bu süreçte doğru bilgilendirme ve şeffaf hasta iletişimi esastır."
        ],
        "bulletPoints": [
          "sağlık turizmi daire başkanlığı kapsamında sunulan hizmetlerin uluslararası standartlara (JCI, TEMOS, SKS) uygunluğu.",
          "Yabancı hasta adaylarının kendi ana dillerinde doğru bilgilendirilmesi ve E-E-A-T güven ilkeleri.",
          "Mevzuata uygun, kanıtsız garanti içermeyen profesyonel bilgilendirme ve şeffaf süreç yönetimi."
        ]
      },
      {
        "heading": "Süreç ve Uygulama Kriterleri",
        "paragraphs": [
          "Sağlık Turizmi Daire Başkanlığı Ne İş Yapar? sürecinde kurumsal başarı elde etmek için operasyonel, hukuki ve dijital pazarlama adımlarının entegre biçimde yürütülmesi gerekir."
        ],
        "table": {
          "headers": [
            "Süreç Adımı",
            "Temel Gereksinim",
            "Beklenen Çıktı"
          ],
          "rows": [
            [
              "Stratejik Planlama",
              "Hedef pazar & branş analizi",
              "Doğru hasta profili belirleme"
            ],
            [
              "Yasal Uygunluk",
              "Sağlık Bakanlığı & ilgili mevzuat",
              "Yetkili ve güvenli hizmet sunumu"
            ],
            [
              "Dijital Entegrasyon",
              "Çok dilli web & CRM altyapısı",
              "Hızlı ve nitelikli hasta karşılama"
            ],
            [
              "Hasta Deneyimi",
              "Uçtan uca refakat & takip",
              "Yüksek hasta memnuniyeti ve tavsiye"
            ]
          ]
        },
        "callout": {
          "title": "Mevzuat ve Kalite Notu",
          "text": "Sağlık turizmi kapsamındaki tüm faaliyetler T.C. Sağlık Bakanlığı Sağlık Hizmetleri Genel Müdürlüğü ve ilgili resmî yönetmelik hükümleri doğrultusunda yürütülmelidir.",
          "type": "info"
        }
      }
    ],
    "faqs": [
      {
        "q": "Sağlık Turizmi Daire Başkanlığı Ne İş Yapar? konusunda dikkat edilmesi gereken en önemli husus nedir?",
        "a": "En önemli husus, tüm süreçlerin T.C. Sağlık Bakanlığı mevzuatına, uluslararası hasta haklarına ve etik tanıtım kurallarına tam uyumlu olarak yürütülmesidir."
      },
      {
        "q": "sağlık turizmi daire başkanlığı ile ilgili resmi bilgilere nereden ulaşılabilir?",
        "a": "Sağlık Turizmi Daire Başkanlığı (shgmturizmdb.saglik.gov.tr) ve Türkiye'nin resmî sağlık portalı HealthTürkiye (healthturkiye.gov.tr) üzerinden doğrulanmış verilere ulaşılabilir."
      },
      {
        "q": "Bu alanda ajans desteği veya danışmanlık ne sağlar?",
        "a": "Doğru strateji, mevzuata uygun çok dilli dijital varlık yönetimi ve uluslararası hasta adaylarının güvenini kazanan sürdürülebilir bir büyüme altyapısı sağlar."
      }
    ],
    "officialSources": [
      {
        "title": "Sağlık Turizmi Daire Başkanlığı",
        "url": "https://shgmturizmdb.saglik.gov.tr/"
      },
      {
        "title": "Yetkili sağlık tesisleri",
        "url": "https://shgmturizmdb.saglik.gov.tr/TR-76664/yetkili-saglik-tesisleri.html"
      }
    ],
    "internalLinks": [
      {
        "title": "Sağlık Turizmi Yetki Belgesi Nedir?",
        "url": "/saglik-turizmi-yetki-belgesi"
      },
      {
        "title": "Sağlık Turizmi Yetki Belgesi Nasıl Alınır?",
        "url": "/saglik-turizmi-yetki-belgesi/nasil-alinir"
      },
      {
        "title": "Sağlık Turizmi Yetki Belgesi Şartları",
        "url": "/saglik-turizmi-yetki-belgesi/sartlari"
      }
    ]
  },
  {
    "id": "K041",
    "slug": "saglik-turizmi-dairesi-baskanligi",
    "url": "/saglik-turizmi-dairesi-baskanligi",
    "category": "Yetki belgesi, yönetmelik ve hukuk",
    "title": "Sağlık Turizmi Dairesi Başkanlığı ve Yetki Belgesi Süreci",
    "h1": "Sağlık Turizmi Dairesi Başkanlığı ve Yetki Belgesi Süreci",
    "seoTitle": "Sağlık Turizmi Dairesi Başkanlığı ve Yetki Belgesi Süreci | Overseas Marketing",
    "metaDesc": "Sağlık Turizmi Dairesi Başkanlığı ve Yetki Belgesi Süreci. sağlık turizmi dairesi başkanlığı hakkında 2026 güncel mevzuatı, süreç analizleri, resmi başvuru kriterleri ve uzman stratejileri.",
    "primaryKeyword": "sağlık turizmi dairesi başkanlığı",
    "secondaryKeywords": [
      "sağlık turizmi daire başkanlığı",
      "sağlık turizmi yetki belgesi",
      "uluslararası sağlık turizmi yetki belgesi"
    ],
    "searchIntent": "Bilgilendirici",
    "funnel": "TOFU",
    "readTime": "6-8 dk okuma",
    "publishedDate": "2026",
    "author": "Overseas Medikal SEO Ekibi",
    "reviewer": "Sağlık Turizmi Mevzuat Masası",
    "quickAnswer": "Sağlık Turizmi Dairesi Başkanlığı ve Yetki Belgesi Süreci, uluslararası sağlık turizmi sektöründe faaliyet gösteren klinik, hastane, aracı kurum ve hekimler için kritik bir konudur. Bu rehber; sağlık turizmi dairesi başkanlığı konusundaki yasal gereklilikleri, uygulama adımlarını ve dijital hasta kazanımı dinamiklerini en güncel veriler ışığında sunar.",
    "sections": [
      {
        "heading": "Sağlık Turizmi Dairesi Başkanlığı ve Yetki Belgesi Süreci Genel Bakış ve Kapsamı",
        "subheading": "2026 Mevzuat ve Pazar Standartları",
        "paragraphs": [
          "Sağlık Turizmi Dairesi Başkanlığı ve Yetki Belgesi Süreci, sağlık turizmi ekosisteminde hem hizmet sunucuları (hastaneler ve klinikler) hem de hizmet arayan uluslararası hastalar açısından temel bir dinamiktir.",
          "Türkiye, sahip olduğu güçlü hekim kadrosu, modern teknolojik altyapısı ve akredite sağlık tesisleriyle sağlık turizmi dairesi başkanlığı alanında küresel ölçekte lider destinasyonlardan biridir. Bu süreçte doğru bilgilendirme ve şeffaf hasta iletişimi esastır."
        ],
        "bulletPoints": [
          "sağlık turizmi dairesi başkanlığı kapsamında sunulan hizmetlerin uluslararası standartlara (JCI, TEMOS, SKS) uygunluğu.",
          "Yabancı hasta adaylarının kendi ana dillerinde doğru bilgilendirilmesi ve E-E-A-T güven ilkeleri.",
          "Mevzuata uygun, kanıtsız garanti içermeyen profesyonel bilgilendirme ve şeffaf süreç yönetimi."
        ]
      },
      {
        "heading": "Süreç ve Uygulama Kriterleri",
        "paragraphs": [
          "Sağlık Turizmi Dairesi Başkanlığı ve Yetki Belgesi Süreci sürecinde kurumsal başarı elde etmek için operasyonel, hukuki ve dijital pazarlama adımlarının entegre biçimde yürütülmesi gerekir."
        ],
        "table": {
          "headers": [
            "Süreç Adımı",
            "Temel Gereksinim",
            "Beklenen Çıktı"
          ],
          "rows": [
            [
              "Stratejik Planlama",
              "Hedef pazar & branş analizi",
              "Doğru hasta profili belirleme"
            ],
            [
              "Yasal Uygunluk",
              "Sağlık Bakanlığı & ilgili mevzuat",
              "Yetkili ve güvenli hizmet sunumu"
            ],
            [
              "Dijital Entegrasyon",
              "Çok dilli web & CRM altyapısı",
              "Hızlı ve nitelikli hasta karşılama"
            ],
            [
              "Hasta Deneyimi",
              "Uçtan uca refakat & takip",
              "Yüksek hasta memnuniyeti ve tavsiye"
            ]
          ]
        },
        "callout": {
          "title": "Mevzuat ve Kalite Notu",
          "text": "Sağlık turizmi kapsamındaki tüm faaliyetler T.C. Sağlık Bakanlığı Sağlık Hizmetleri Genel Müdürlüğü ve ilgili resmî yönetmelik hükümleri doğrultusunda yürütülmelidir.",
          "type": "info"
        }
      }
    ],
    "faqs": [
      {
        "q": "Sağlık Turizmi Dairesi Başkanlığı ve Yetki Belgesi Süreci konusunda dikkat edilmesi gereken en önemli husus nedir?",
        "a": "En önemli husus, tüm süreçlerin T.C. Sağlık Bakanlığı mevzuatına, uluslararası hasta haklarına ve etik tanıtım kurallarına tam uyumlu olarak yürütülmesidir."
      },
      {
        "q": "sağlık turizmi dairesi başkanlığı ile ilgili resmi bilgilere nereden ulaşılabilir?",
        "a": "Sağlık Turizmi Daire Başkanlığı (shgmturizmdb.saglik.gov.tr) ve Türkiye'nin resmî sağlık portalı HealthTürkiye (healthturkiye.gov.tr) üzerinden doğrulanmış verilere ulaşılabilir."
      },
      {
        "q": "Bu alanda ajans desteği veya danışmanlık ne sağlar?",
        "a": "Doğru strateji, mevzuata uygun çok dilli dijital varlık yönetimi ve uluslararası hasta adaylarının güvenini kazanan sürdürülebilir bir büyüme altyapısı sağlar."
      }
    ],
    "officialSources": [
      {
        "title": "Sağlık Turizmi Daire Başkanlığı",
        "url": "https://shgmturizmdb.saglik.gov.tr/"
      },
      {
        "title": "Yetkili sağlık tesisleri",
        "url": "https://shgmturizmdb.saglik.gov.tr/TR-76664/yetkili-saglik-tesisleri.html"
      }
    ],
    "internalLinks": [
      {
        "title": "Sağlık Turizmi Yetki Belgesi Nedir?",
        "url": "/saglik-turizmi-yetki-belgesi"
      },
      {
        "title": "Sağlık Turizmi Yetki Belgesi Nasıl Alınır?",
        "url": "/saglik-turizmi-yetki-belgesi/nasil-alinir"
      },
      {
        "title": "Sağlık Turizmi Yetki Belgesi Şartları",
        "url": "/saglik-turizmi-yetki-belgesi/sartlari"
      }
    ]
  },
  {
    "id": "K042",
    "slug": "saglik-turizmi-tesvikleri",
    "url": "/saglik-turizmi-tesvikleri",
    "category": "Teşvikler, destekler ve vergi",
    "title": "Sağlık Turizmi Teşvikleri Nelerdir?",
    "h1": "Sağlık Turizmi Teşvikleri Nelerdir?",
    "seoTitle": "Sağlık Turizmi Teşvikleri Nelerdir? | Overseas Marketing",
    "metaDesc": "Sağlık Turizmi Teşvikleri Nelerdir?. sağlık turizmi teşvikleri nelerdir hakkında 2026 güncel mevzuatı, süreç analizleri, resmi başvuru kriterleri ve uzman stratejileri.",
    "primaryKeyword": "sağlık turizmi teşvikleri nelerdir",
    "secondaryKeywords": [
      "sağlık turizmi teşvikleri",
      "sağlık turizmi devlet teşvikleri",
      "sağlık turizmi devlet destekleri"
    ],
    "searchIntent": "Bilgilendirici",
    "funnel": "MOFU",
    "readTime": "6-8 dk okuma",
    "publishedDate": "2026",
    "author": "Overseas Medikal SEO Ekibi",
    "reviewer": "Sağlık Turizmi Mevzuat Masası",
    "quickAnswer": "Sağlık Turizmi Teşvikleri Nelerdir?, uluslararası sağlık turizmi sektöründe faaliyet gösteren klinik, hastane, aracı kurum ve hekimler için kritik bir konudur. Bu rehber; sağlık turizmi teşvikleri nelerdir konusundaki yasal gereklilikleri, uygulama adımlarını ve dijital hasta kazanımı dinamiklerini en güncel veriler ışığında sunar.",
    "sections": [
      {
        "heading": "Sağlık Turizmi Teşvikleri Nelerdir? Genel Bakış ve Kapsamı",
        "subheading": "2026 Mevzuat ve Pazar Standartları",
        "paragraphs": [
          "Sağlık Turizmi Teşvikleri Nelerdir?, sağlık turizmi ekosisteminde hem hizmet sunucuları (hastaneler ve klinikler) hem de hizmet arayan uluslararası hastalar açısından temel bir dinamiktir.",
          "Türkiye, sahip olduğu güçlü hekim kadrosu, modern teknolojik altyapısı ve akredite sağlık tesisleriyle sağlık turizmi teşvikleri nelerdir alanında küresel ölçekte lider destinasyonlardan biridir. Bu süreçte doğru bilgilendirme ve şeffaf hasta iletişimi esastır."
        ],
        "bulletPoints": [
          "sağlık turizmi teşvikleri nelerdir kapsamında sunulan hizmetlerin uluslararası standartlara (JCI, TEMOS, SKS) uygunluğu.",
          "Yabancı hasta adaylarının kendi ana dillerinde doğru bilgilendirilmesi ve E-E-A-T güven ilkeleri.",
          "Mevzuata uygun, kanıtsız garanti içermeyen profesyonel bilgilendirme ve şeffaf süreç yönetimi."
        ]
      },
      {
        "heading": "Süreç ve Uygulama Kriterleri",
        "paragraphs": [
          "Sağlık Turizmi Teşvikleri Nelerdir? sürecinde kurumsal başarı elde etmek için operasyonel, hukuki ve dijital pazarlama adımlarının entegre biçimde yürütülmesi gerekir."
        ],
        "table": {
          "headers": [
            "Süreç Adımı",
            "Temel Gereksinim",
            "Beklenen Çıktı"
          ],
          "rows": [
            [
              "Stratejik Planlama",
              "Hedef pazar & branş analizi",
              "Doğru hasta profili belirleme"
            ],
            [
              "Yasal Uygunluk",
              "Sağlık Bakanlığı & ilgili mevzuat",
              "Yetkili ve güvenli hizmet sunumu"
            ],
            [
              "Dijital Entegrasyon",
              "Çok dilli web & CRM altyapısı",
              "Hızlı ve nitelikli hasta karşılama"
            ],
            [
              "Hasta Deneyimi",
              "Uçtan uca refakat & takip",
              "Yüksek hasta memnuniyeti ve tavsiye"
            ]
          ]
        },
        "callout": {
          "title": "Mevzuat ve Kalite Notu",
          "text": "Sağlık turizmi kapsamındaki tüm faaliyetler T.C. Sağlık Bakanlığı Sağlık Hizmetleri Genel Müdürlüğü ve ilgili resmî yönetmelik hükümleri doğrultusunda yürütülmelidir.",
          "type": "info"
        }
      }
    ],
    "faqs": [
      {
        "q": "Sağlık Turizmi Teşvikleri Nelerdir? konusunda dikkat edilmesi gereken en önemli husus nedir?",
        "a": "En önemli husus, tüm süreçlerin T.C. Sağlık Bakanlığı mevzuatına, uluslararası hasta haklarına ve etik tanıtım kurallarına tam uyumlu olarak yürütülmesidir."
      },
      {
        "q": "sağlık turizmi teşvikleri nelerdir ile ilgili resmi bilgilere nereden ulaşılabilir?",
        "a": "Sağlık Turizmi Daire Başkanlığı (shgmturizmdb.saglik.gov.tr) ve Türkiye'nin resmî sağlık portalı HealthTürkiye (healthturkiye.gov.tr) üzerinden doğrulanmış verilere ulaşılabilir."
      },
      {
        "q": "Bu alanda ajans desteği veya danışmanlık ne sağlar?",
        "a": "Doğru strateji, mevzuata uygun çok dilli dijital varlık yönetimi ve uluslararası hasta adaylarının güvenini kazanan sürdürülebilir bir büyüme altyapısı sağlar."
      }
    ],
    "officialSources": [
      {
        "title": "Sağlık Turizmi Daire Başkanlığı",
        "url": "https://shgmturizmdb.saglik.gov.tr/"
      }
    ],
    "internalLinks": [
      {
        "title": "Sağlık Turizmi Teşvikleri Rehberi",
        "url": "/saglik-turizmi-tesvikleri/rehber"
      },
      {
        "title": "Sağlık Turizmi Devlet Teşvikleri Nasıl Alınır?",
        "url": "/saglik-turizmi/devlet-tesvikleri"
      },
      {
        "title": "Sağlık Turizmi Devlet Destekleri Nelerdir?",
        "url": "/saglik-turizmi/devlet-destekleri"
      }
    ]
  },
  {
    "id": "K043",
    "slug": "saglik-turizmi-tesvikleri-rehber",
    "url": "/saglik-turizmi-tesvikleri/rehber",
    "category": "Teşvikler, destekler ve vergi",
    "title": "Sağlık Turizmi Teşvikleri Rehberi",
    "h1": "Sağlık Turizmi Teşvikleri Rehberi",
    "seoTitle": "Sağlık Turizmi Teşvikleri Rehberi | Overseas Marketing",
    "metaDesc": "Sağlık Turizmi Teşvikleri Rehberi. sağlık turizmi teşvikleri hakkında 2026 güncel mevzuatı, süreç analizleri, resmi başvuru kriterleri ve uzman stratejileri.",
    "primaryKeyword": "sağlık turizmi teşvikleri",
    "secondaryKeywords": [
      "sağlık turizmi teşvikleri nelerdir",
      "sağlık turizmi devlet destekleri",
      "sağlık turizmi teşvik danışmanlığı"
    ],
    "searchIntent": "Bilgilendirici",
    "funnel": "MOFU",
    "readTime": "6-8 dk okuma",
    "publishedDate": "2026",
    "author": "Overseas Medikal SEO Ekibi",
    "reviewer": "Sağlık Turizmi Mevzuat Masası",
    "quickAnswer": "Sağlık Turizmi Teşvikleri Rehberi, uluslararası sağlık turizmi sektöründe faaliyet gösteren klinik, hastane, aracı kurum ve hekimler için kritik bir konudur. Bu rehber; sağlık turizmi teşvikleri konusundaki yasal gereklilikleri, uygulama adımlarını ve dijital hasta kazanımı dinamiklerini en güncel veriler ışığında sunar.",
    "sections": [
      {
        "heading": "Sağlık Turizmi Teşvikleri Rehberi Genel Bakış ve Kapsamı",
        "subheading": "2026 Mevzuat ve Pazar Standartları",
        "paragraphs": [
          "Sağlık Turizmi Teşvikleri Rehberi, sağlık turizmi ekosisteminde hem hizmet sunucuları (hastaneler ve klinikler) hem de hizmet arayan uluslararası hastalar açısından temel bir dinamiktir.",
          "Türkiye, sahip olduğu güçlü hekim kadrosu, modern teknolojik altyapısı ve akredite sağlık tesisleriyle sağlık turizmi teşvikleri alanında küresel ölçekte lider destinasyonlardan biridir. Bu süreçte doğru bilgilendirme ve şeffaf hasta iletişimi esastır."
        ],
        "bulletPoints": [
          "sağlık turizmi teşvikleri kapsamında sunulan hizmetlerin uluslararası standartlara (JCI, TEMOS, SKS) uygunluğu.",
          "Yabancı hasta adaylarının kendi ana dillerinde doğru bilgilendirilmesi ve E-E-A-T güven ilkeleri.",
          "Mevzuata uygun, kanıtsız garanti içermeyen profesyonel bilgilendirme ve şeffaf süreç yönetimi."
        ]
      },
      {
        "heading": "Süreç ve Uygulama Kriterleri",
        "paragraphs": [
          "Sağlık Turizmi Teşvikleri Rehberi sürecinde kurumsal başarı elde etmek için operasyonel, hukuki ve dijital pazarlama adımlarının entegre biçimde yürütülmesi gerekir."
        ],
        "table": {
          "headers": [
            "Süreç Adımı",
            "Temel Gereksinim",
            "Beklenen Çıktı"
          ],
          "rows": [
            [
              "Stratejik Planlama",
              "Hedef pazar & branş analizi",
              "Doğru hasta profili belirleme"
            ],
            [
              "Yasal Uygunluk",
              "Sağlık Bakanlığı & ilgili mevzuat",
              "Yetkili ve güvenli hizmet sunumu"
            ],
            [
              "Dijital Entegrasyon",
              "Çok dilli web & CRM altyapısı",
              "Hızlı ve nitelikli hasta karşılama"
            ],
            [
              "Hasta Deneyimi",
              "Uçtan uca refakat & takip",
              "Yüksek hasta memnuniyeti ve tavsiye"
            ]
          ]
        },
        "callout": {
          "title": "Mevzuat ve Kalite Notu",
          "text": "Sağlık turizmi kapsamındaki tüm faaliyetler T.C. Sağlık Bakanlığı Sağlık Hizmetleri Genel Müdürlüğü ve ilgili resmî yönetmelik hükümleri doğrultusunda yürütülmelidir.",
          "type": "info"
        }
      }
    ],
    "faqs": [
      {
        "q": "Sağlık Turizmi Teşvikleri Rehberi konusunda dikkat edilmesi gereken en önemli husus nedir?",
        "a": "En önemli husus, tüm süreçlerin T.C. Sağlık Bakanlığı mevzuatına, uluslararası hasta haklarına ve etik tanıtım kurallarına tam uyumlu olarak yürütülmesidir."
      },
      {
        "q": "sağlık turizmi teşvikleri ile ilgili resmi bilgilere nereden ulaşılabilir?",
        "a": "Sağlık Turizmi Daire Başkanlığı (shgmturizmdb.saglik.gov.tr) ve Türkiye'nin resmî sağlık portalı HealthTürkiye (healthturkiye.gov.tr) üzerinden doğrulanmış verilere ulaşılabilir."
      },
      {
        "q": "Bu alanda ajans desteği veya danışmanlık ne sağlar?",
        "a": "Doğru strateji, mevzuata uygun çok dilli dijital varlık yönetimi ve uluslararası hasta adaylarının güvenini kazanan sürdürülebilir bir büyüme altyapısı sağlar."
      }
    ],
    "officialSources": [
      {
        "title": "Sağlık Turizmi Daire Başkanlığı",
        "url": "https://shgmturizmdb.saglik.gov.tr/"
      }
    ],
    "internalLinks": [
      {
        "title": "Sağlık Turizmi Teşvikleri Nelerdir?",
        "url": "/saglik-turizmi-tesvikleri"
      },
      {
        "title": "Sağlık Turizmi Devlet Teşvikleri Nasıl Alınır?",
        "url": "/saglik-turizmi/devlet-tesvikleri"
      },
      {
        "title": "Sağlık Turizmi Devlet Destekleri Nelerdir?",
        "url": "/saglik-turizmi/devlet-destekleri"
      }
    ]
  },
  {
    "id": "K044",
    "slug": "saglik-turizmi-devlet-tesvikleri",
    "url": "/saglik-turizmi/devlet-tesvikleri",
    "category": "Teşvikler, destekler ve vergi",
    "title": "Sağlık Turizmi Devlet Teşvikleri Nasıl Alınır?",
    "h1": "Sağlık Turizmi Devlet Teşvikleri Nasıl Alınır?",
    "seoTitle": "Sağlık Turizmi Devlet Teşvikleri Nasıl Alınır? | Overseas Marketing",
    "metaDesc": "Sağlık Turizmi Devlet Teşvikleri Nasıl Alınır?. sağlık turizmi devlet teşvikleri hakkında 2026 güncel mevzuatı, süreç analizleri, resmi başvuru kriterleri ve uzman stratejileri.",
    "primaryKeyword": "sağlık turizmi devlet teşvikleri",
    "secondaryKeywords": [
      "sağlık turizmi teşvikleri",
      "sağlık turizmi devlet destekleri",
      "sağlık turizmi teşvik başvurusu nasıl yapılır"
    ],
    "searchIntent": "İşlem araştırması",
    "funnel": "BOFU",
    "readTime": "6-8 dk okuma",
    "publishedDate": "2026",
    "author": "Overseas Medikal SEO Ekibi",
    "reviewer": "Sağlık Turizmi Mevzuat Masası",
    "quickAnswer": "Sağlık Turizmi Devlet Teşvikleri Nasıl Alınır?, uluslararası sağlık turizmi sektöründe faaliyet gösteren klinik, hastane, aracı kurum ve hekimler için kritik bir konudur. Bu rehber; sağlık turizmi devlet teşvikleri konusundaki yasal gereklilikleri, uygulama adımlarını ve dijital hasta kazanımı dinamiklerini en güncel veriler ışığında sunar.",
    "sections": [
      {
        "heading": "Sağlık Turizmi Devlet Teşvikleri Nasıl Alınır? Genel Bakış ve Kapsamı",
        "subheading": "2026 Mevzuat ve Pazar Standartları",
        "paragraphs": [
          "Sağlık Turizmi Devlet Teşvikleri Nasıl Alınır?, sağlık turizmi ekosisteminde hem hizmet sunucuları (hastaneler ve klinikler) hem de hizmet arayan uluslararası hastalar açısından temel bir dinamiktir.",
          "Türkiye, sahip olduğu güçlü hekim kadrosu, modern teknolojik altyapısı ve akredite sağlık tesisleriyle sağlık turizmi devlet teşvikleri alanında küresel ölçekte lider destinasyonlardan biridir. Bu süreçte doğru bilgilendirme ve şeffaf hasta iletişimi esastır."
        ],
        "bulletPoints": [
          "sağlık turizmi devlet teşvikleri kapsamında sunulan hizmetlerin uluslararası standartlara (JCI, TEMOS, SKS) uygunluğu.",
          "Yabancı hasta adaylarının kendi ana dillerinde doğru bilgilendirilmesi ve E-E-A-T güven ilkeleri.",
          "Mevzuata uygun, kanıtsız garanti içermeyen profesyonel bilgilendirme ve şeffaf süreç yönetimi."
        ]
      },
      {
        "heading": "Süreç ve Uygulama Kriterleri",
        "paragraphs": [
          "Sağlık Turizmi Devlet Teşvikleri Nasıl Alınır? sürecinde kurumsal başarı elde etmek için operasyonel, hukuki ve dijital pazarlama adımlarının entegre biçimde yürütülmesi gerekir."
        ],
        "table": {
          "headers": [
            "Süreç Adımı",
            "Temel Gereksinim",
            "Beklenen Çıktı"
          ],
          "rows": [
            [
              "Stratejik Planlama",
              "Hedef pazar & branş analizi",
              "Doğru hasta profili belirleme"
            ],
            [
              "Yasal Uygunluk",
              "Sağlık Bakanlığı & ilgili mevzuat",
              "Yetkili ve güvenli hizmet sunumu"
            ],
            [
              "Dijital Entegrasyon",
              "Çok dilli web & CRM altyapısı",
              "Hızlı ve nitelikli hasta karşılama"
            ],
            [
              "Hasta Deneyimi",
              "Uçtan uca refakat & takip",
              "Yüksek hasta memnuniyeti ve tavsiye"
            ]
          ]
        },
        "callout": {
          "title": "Mevzuat ve Kalite Notu",
          "text": "Sağlık turizmi kapsamındaki tüm faaliyetler T.C. Sağlık Bakanlığı Sağlık Hizmetleri Genel Müdürlüğü ve ilgili resmî yönetmelik hükümleri doğrultusunda yürütülmelidir.",
          "type": "info"
        }
      }
    ],
    "faqs": [
      {
        "q": "Sağlık Turizmi Devlet Teşvikleri Nasıl Alınır? konusunda dikkat edilmesi gereken en önemli husus nedir?",
        "a": "En önemli husus, tüm süreçlerin T.C. Sağlık Bakanlığı mevzuatına, uluslararası hasta haklarına ve etik tanıtım kurallarına tam uyumlu olarak yürütülmesidir."
      },
      {
        "q": "sağlık turizmi devlet teşvikleri ile ilgili resmi bilgilere nereden ulaşılabilir?",
        "a": "Sağlık Turizmi Daire Başkanlığı (shgmturizmdb.saglik.gov.tr) ve Türkiye'nin resmî sağlık portalı HealthTürkiye (healthturkiye.gov.tr) üzerinden doğrulanmış verilere ulaşılabilir."
      },
      {
        "q": "Bu alanda ajans desteği veya danışmanlık ne sağlar?",
        "a": "Doğru strateji, mevzuata uygun çok dilli dijital varlık yönetimi ve uluslararası hasta adaylarının güvenini kazanan sürdürülebilir bir büyüme altyapısı sağlar."
      }
    ],
    "officialSources": [
      {
        "title": "Sağlık Turizmi Daire Başkanlığı",
        "url": "https://shgmturizmdb.saglik.gov.tr/"
      }
    ],
    "internalLinks": [
      {
        "title": "Sağlık Turizmi Teşvikleri Nelerdir?",
        "url": "/saglik-turizmi-tesvikleri"
      },
      {
        "title": "Sağlık Turizmi Teşvikleri Rehberi",
        "url": "/saglik-turizmi-tesvikleri/rehber"
      },
      {
        "title": "Sağlık Turizmi Devlet Destekleri Nelerdir?",
        "url": "/saglik-turizmi/devlet-destekleri"
      }
    ]
  },
  {
    "id": "K045",
    "slug": "saglik-turizmi-devlet-destekleri",
    "url": "/saglik-turizmi/devlet-destekleri",
    "category": "Teşvikler, destekler ve vergi",
    "title": "Sağlık Turizmi Devlet Destekleri Nelerdir?",
    "h1": "Sağlık Turizmi Devlet Destekleri Nelerdir?",
    "seoTitle": "Sağlık Turizmi Devlet Destekleri Nelerdir? | Overseas Marketing",
    "metaDesc": "Sağlık Turizmi Devlet Destekleri Nelerdir?. sağlık turizmi devlet destekleri hakkında 2026 güncel mevzuatı, süreç analizleri, resmi başvuru kriterleri ve uzman stratejileri.",
    "primaryKeyword": "sağlık turizmi devlet destekleri",
    "secondaryKeywords": [
      "sağlık turizmi devlet teşvikleri",
      "sağlık turizmi teşvikleri",
      "sağlık turizmi vergi muafiyeti"
    ],
    "searchIntent": "Bilgilendirici",
    "funnel": "MOFU",
    "readTime": "6-8 dk okuma",
    "publishedDate": "2026",
    "author": "Overseas Medikal SEO Ekibi",
    "reviewer": "Sağlık Turizmi Mevzuat Masası",
    "quickAnswer": "Sağlık Turizmi Devlet Destekleri Nelerdir?, uluslararası sağlık turizmi sektöründe faaliyet gösteren klinik, hastane, aracı kurum ve hekimler için kritik bir konudur. Bu rehber; sağlık turizmi devlet destekleri konusundaki yasal gereklilikleri, uygulama adımlarını ve dijital hasta kazanımı dinamiklerini en güncel veriler ışığında sunar.",
    "sections": [
      {
        "heading": "Sağlık Turizmi Devlet Destekleri Nelerdir? Genel Bakış ve Kapsamı",
        "subheading": "2026 Mevzuat ve Pazar Standartları",
        "paragraphs": [
          "Sağlık Turizmi Devlet Destekleri Nelerdir?, sağlık turizmi ekosisteminde hem hizmet sunucuları (hastaneler ve klinikler) hem de hizmet arayan uluslararası hastalar açısından temel bir dinamiktir.",
          "Türkiye, sahip olduğu güçlü hekim kadrosu, modern teknolojik altyapısı ve akredite sağlık tesisleriyle sağlık turizmi devlet destekleri alanında küresel ölçekte lider destinasyonlardan biridir. Bu süreçte doğru bilgilendirme ve şeffaf hasta iletişimi esastır."
        ],
        "bulletPoints": [
          "sağlık turizmi devlet destekleri kapsamında sunulan hizmetlerin uluslararası standartlara (JCI, TEMOS, SKS) uygunluğu.",
          "Yabancı hasta adaylarının kendi ana dillerinde doğru bilgilendirilmesi ve E-E-A-T güven ilkeleri.",
          "Mevzuata uygun, kanıtsız garanti içermeyen profesyonel bilgilendirme ve şeffaf süreç yönetimi."
        ]
      },
      {
        "heading": "Süreç ve Uygulama Kriterleri",
        "paragraphs": [
          "Sağlık Turizmi Devlet Destekleri Nelerdir? sürecinde kurumsal başarı elde etmek için operasyonel, hukuki ve dijital pazarlama adımlarının entegre biçimde yürütülmesi gerekir."
        ],
        "table": {
          "headers": [
            "Süreç Adımı",
            "Temel Gereksinim",
            "Beklenen Çıktı"
          ],
          "rows": [
            [
              "Stratejik Planlama",
              "Hedef pazar & branş analizi",
              "Doğru hasta profili belirleme"
            ],
            [
              "Yasal Uygunluk",
              "Sağlık Bakanlığı & ilgili mevzuat",
              "Yetkili ve güvenli hizmet sunumu"
            ],
            [
              "Dijital Entegrasyon",
              "Çok dilli web & CRM altyapısı",
              "Hızlı ve nitelikli hasta karşılama"
            ],
            [
              "Hasta Deneyimi",
              "Uçtan uca refakat & takip",
              "Yüksek hasta memnuniyeti ve tavsiye"
            ]
          ]
        },
        "callout": {
          "title": "Mevzuat ve Kalite Notu",
          "text": "Sağlık turizmi kapsamındaki tüm faaliyetler T.C. Sağlık Bakanlığı Sağlık Hizmetleri Genel Müdürlüğü ve ilgili resmî yönetmelik hükümleri doğrultusunda yürütülmelidir.",
          "type": "info"
        }
      }
    ],
    "faqs": [
      {
        "q": "Sağlık Turizmi Devlet Destekleri Nelerdir? konusunda dikkat edilmesi gereken en önemli husus nedir?",
        "a": "En önemli husus, tüm süreçlerin T.C. Sağlık Bakanlığı mevzuatına, uluslararası hasta haklarına ve etik tanıtım kurallarına tam uyumlu olarak yürütülmesidir."
      },
      {
        "q": "sağlık turizmi devlet destekleri ile ilgili resmi bilgilere nereden ulaşılabilir?",
        "a": "Sağlık Turizmi Daire Başkanlığı (shgmturizmdb.saglik.gov.tr) ve Türkiye'nin resmî sağlık portalı HealthTürkiye (healthturkiye.gov.tr) üzerinden doğrulanmış verilere ulaşılabilir."
      },
      {
        "q": "Bu alanda ajans desteği veya danışmanlık ne sağlar?",
        "a": "Doğru strateji, mevzuata uygun çok dilli dijital varlık yönetimi ve uluslararası hasta adaylarının güvenini kazanan sürdürülebilir bir büyüme altyapısı sağlar."
      }
    ],
    "officialSources": [
      {
        "title": "Sağlık Turizmi Daire Başkanlığı",
        "url": "https://shgmturizmdb.saglik.gov.tr/"
      }
    ],
    "internalLinks": [
      {
        "title": "Sağlık Turizmi Teşvikleri Nelerdir?",
        "url": "/saglik-turizmi-tesvikleri"
      },
      {
        "title": "Sağlık Turizmi Teşvikleri Rehberi",
        "url": "/saglik-turizmi-tesvikleri/rehber"
      },
      {
        "title": "Sağlık Turizmi Devlet Teşvikleri Nasıl Alınır?",
        "url": "/saglik-turizmi/devlet-tesvikleri"
      }
    ]
  },
  {
    "id": "K046",
    "slug": "saglik-turizmi-tesvik-basvurusu",
    "url": "/saglik-turizmi-tesvik-basvurusu",
    "category": "Teşvikler, destekler ve vergi",
    "title": "Sağlık Turizmi Teşvik Başvurusu Nasıl Yapılır?",
    "h1": "Sağlık Turizmi Teşvik Başvurusu Nasıl Yapılır?",
    "seoTitle": "Sağlık Turizmi Teşvik Başvurusu Nasıl Yapılır? | Overseas Marketing",
    "metaDesc": "Sağlık Turizmi Teşvik Başvurusu Nasıl Yapılır?. sağlık turizmi teşvik başvurusu nasıl yapılır hakkında 2026 güncel mevzuatı, süreç analizleri, resmi başvuru kriterleri ve uzman stratejileri.",
    "primaryKeyword": "sağlık turizmi teşvik başvurusu nasıl yapılır",
    "secondaryKeywords": [
      "sağlık turizmi teşvikleri",
      "sağlık turizmi devlet teşvikleri",
      "sağlık turizmi teşvik danışmanlığı"
    ],
    "searchIntent": "İşlem araştırması",
    "funnel": "BOFU",
    "readTime": "6-8 dk okuma",
    "publishedDate": "2026",
    "author": "Overseas Medikal SEO Ekibi",
    "reviewer": "Sağlık Turizmi Mevzuat Masası",
    "quickAnswer": "Sağlık Turizmi Teşvik Başvurusu Nasıl Yapılır?, uluslararası sağlık turizmi sektöründe faaliyet gösteren klinik, hastane, aracı kurum ve hekimler için kritik bir konudur. Bu rehber; sağlık turizmi teşvik başvurusu nasıl yapılır konusundaki yasal gereklilikleri, uygulama adımlarını ve dijital hasta kazanımı dinamiklerini en güncel veriler ışığında sunar.",
    "sections": [
      {
        "heading": "Sağlık Turizmi Teşvik Başvurusu Nasıl Yapılır? Genel Bakış ve Kapsamı",
        "subheading": "2026 Mevzuat ve Pazar Standartları",
        "paragraphs": [
          "Sağlık Turizmi Teşvik Başvurusu Nasıl Yapılır?, sağlık turizmi ekosisteminde hem hizmet sunucuları (hastaneler ve klinikler) hem de hizmet arayan uluslararası hastalar açısından temel bir dinamiktir.",
          "Türkiye, sahip olduğu güçlü hekim kadrosu, modern teknolojik altyapısı ve akredite sağlık tesisleriyle sağlık turizmi teşvik başvurusu nasıl yapılır alanında küresel ölçekte lider destinasyonlardan biridir. Bu süreçte doğru bilgilendirme ve şeffaf hasta iletişimi esastır."
        ],
        "bulletPoints": [
          "sağlık turizmi teşvik başvurusu nasıl yapılır kapsamında sunulan hizmetlerin uluslararası standartlara (JCI, TEMOS, SKS) uygunluğu.",
          "Yabancı hasta adaylarının kendi ana dillerinde doğru bilgilendirilmesi ve E-E-A-T güven ilkeleri.",
          "Mevzuata uygun, kanıtsız garanti içermeyen profesyonel bilgilendirme ve şeffaf süreç yönetimi."
        ]
      },
      {
        "heading": "Süreç ve Uygulama Kriterleri",
        "paragraphs": [
          "Sağlık Turizmi Teşvik Başvurusu Nasıl Yapılır? sürecinde kurumsal başarı elde etmek için operasyonel, hukuki ve dijital pazarlama adımlarının entegre biçimde yürütülmesi gerekir."
        ],
        "table": {
          "headers": [
            "Süreç Adımı",
            "Temel Gereksinim",
            "Beklenen Çıktı"
          ],
          "rows": [
            [
              "Stratejik Planlama",
              "Hedef pazar & branş analizi",
              "Doğru hasta profili belirleme"
            ],
            [
              "Yasal Uygunluk",
              "Sağlık Bakanlığı & ilgili mevzuat",
              "Yetkili ve güvenli hizmet sunumu"
            ],
            [
              "Dijital Entegrasyon",
              "Çok dilli web & CRM altyapısı",
              "Hızlı ve nitelikli hasta karşılama"
            ],
            [
              "Hasta Deneyimi",
              "Uçtan uca refakat & takip",
              "Yüksek hasta memnuniyeti ve tavsiye"
            ]
          ]
        },
        "callout": {
          "title": "Mevzuat ve Kalite Notu",
          "text": "Sağlık turizmi kapsamındaki tüm faaliyetler T.C. Sağlık Bakanlığı Sağlık Hizmetleri Genel Müdürlüğü ve ilgili resmî yönetmelik hükümleri doğrultusunda yürütülmelidir.",
          "type": "info"
        }
      }
    ],
    "faqs": [
      {
        "q": "Sağlık Turizmi Teşvik Başvurusu Nasıl Yapılır? konusunda dikkat edilmesi gereken en önemli husus nedir?",
        "a": "En önemli husus, tüm süreçlerin T.C. Sağlık Bakanlığı mevzuatına, uluslararası hasta haklarına ve etik tanıtım kurallarına tam uyumlu olarak yürütülmesidir."
      },
      {
        "q": "sağlık turizmi teşvik başvurusu nasıl yapılır ile ilgili resmi bilgilere nereden ulaşılabilir?",
        "a": "Sağlık Turizmi Daire Başkanlığı (shgmturizmdb.saglik.gov.tr) ve Türkiye'nin resmî sağlık portalı HealthTürkiye (healthturkiye.gov.tr) üzerinden doğrulanmış verilere ulaşılabilir."
      },
      {
        "q": "Bu alanda ajans desteği veya danışmanlık ne sağlar?",
        "a": "Doğru strateji, mevzuata uygun çok dilli dijital varlık yönetimi ve uluslararası hasta adaylarının güvenini kazanan sürdürülebilir bir büyüme altyapısı sağlar."
      }
    ],
    "officialSources": [
      {
        "title": "Sağlık Turizmi Daire Başkanlığı",
        "url": "https://shgmturizmdb.saglik.gov.tr/"
      }
    ],
    "internalLinks": [
      {
        "title": "Sağlık Turizmi Teşvikleri Nelerdir?",
        "url": "/saglik-turizmi-tesvikleri"
      },
      {
        "title": "Sağlık Turizmi Teşvikleri Rehberi",
        "url": "/saglik-turizmi-tesvikleri/rehber"
      },
      {
        "title": "Sağlık Turizmi Devlet Teşvikleri Nasıl Alınır?",
        "url": "/saglik-turizmi/devlet-tesvikleri"
      }
    ]
  },
  {
    "id": "K047",
    "slug": "saglik-turizmi-tesvik-danismanligi",
    "url": "/saglik-turizmi-tesvik-danismanligi",
    "category": "Teşvikler, destekler ve vergi",
    "title": "Sağlık Turizmi Teşvik Danışmanlığı Nedir?",
    "h1": "Sağlık Turizmi Teşvik Danışmanlığı Nedir?",
    "seoTitle": "Sağlık Turizmi Teşvik Danışmanlığı Nedir? | Overseas Marketing",
    "metaDesc": "Sağlık Turizmi Teşvik Danışmanlığı Nedir?. sağlık turizmi teşvik danışmanlığı hakkında 2026 güncel mevzuatı, süreç analizleri, resmi başvuru kriterleri ve uzman stratejileri.",
    "primaryKeyword": "sağlık turizmi teşvik danışmanlığı",
    "secondaryKeywords": [
      "sağlık turizmi teşvikleri",
      "sağlık turizmi teşvik başvurusu nasıl yapılır",
      "sağlık turizmi devlet destekleri"
    ],
    "searchIntent": "Ticari araştırma",
    "funnel": "BOFU",
    "readTime": "6-8 dk okuma",
    "publishedDate": "2026",
    "author": "Overseas Medikal SEO Ekibi",
    "reviewer": "Sağlık Turizmi Mevzuat Masası",
    "quickAnswer": "Sağlık Turizmi Teşvik Danışmanlığı Nedir?, uluslararası sağlık turizmi sektöründe faaliyet gösteren klinik, hastane, aracı kurum ve hekimler için kritik bir konudur. Bu rehber; sağlık turizmi teşvik danışmanlığı konusundaki yasal gereklilikleri, uygulama adımlarını ve dijital hasta kazanımı dinamiklerini en güncel veriler ışığında sunar.",
    "sections": [
      {
        "heading": "Sağlık Turizmi Teşvik Danışmanlığı Nedir? Genel Bakış ve Kapsamı",
        "subheading": "2026 Mevzuat ve Pazar Standartları",
        "paragraphs": [
          "Sağlık Turizmi Teşvik Danışmanlığı Nedir?, sağlık turizmi ekosisteminde hem hizmet sunucuları (hastaneler ve klinikler) hem de hizmet arayan uluslararası hastalar açısından temel bir dinamiktir.",
          "Türkiye, sahip olduğu güçlü hekim kadrosu, modern teknolojik altyapısı ve akredite sağlık tesisleriyle sağlık turizmi teşvik danışmanlığı alanında küresel ölçekte lider destinasyonlardan biridir. Bu süreçte doğru bilgilendirme ve şeffaf hasta iletişimi esastır."
        ],
        "bulletPoints": [
          "sağlık turizmi teşvik danışmanlığı kapsamında sunulan hizmetlerin uluslararası standartlara (JCI, TEMOS, SKS) uygunluğu.",
          "Yabancı hasta adaylarının kendi ana dillerinde doğru bilgilendirilmesi ve E-E-A-T güven ilkeleri.",
          "Mevzuata uygun, kanıtsız garanti içermeyen profesyonel bilgilendirme ve şeffaf süreç yönetimi."
        ]
      },
      {
        "heading": "Süreç ve Uygulama Kriterleri",
        "paragraphs": [
          "Sağlık Turizmi Teşvik Danışmanlığı Nedir? sürecinde kurumsal başarı elde etmek için operasyonel, hukuki ve dijital pazarlama adımlarının entegre biçimde yürütülmesi gerekir."
        ],
        "table": {
          "headers": [
            "Süreç Adımı",
            "Temel Gereksinim",
            "Beklenen Çıktı"
          ],
          "rows": [
            [
              "Stratejik Planlama",
              "Hedef pazar & branş analizi",
              "Doğru hasta profili belirleme"
            ],
            [
              "Yasal Uygunluk",
              "Sağlık Bakanlığı & ilgili mevzuat",
              "Yetkili ve güvenli hizmet sunumu"
            ],
            [
              "Dijital Entegrasyon",
              "Çok dilli web & CRM altyapısı",
              "Hızlı ve nitelikli hasta karşılama"
            ],
            [
              "Hasta Deneyimi",
              "Uçtan uca refakat & takip",
              "Yüksek hasta memnuniyeti ve tavsiye"
            ]
          ]
        },
        "callout": {
          "title": "Mevzuat ve Kalite Notu",
          "text": "Sağlık turizmi kapsamındaki tüm faaliyetler T.C. Sağlık Bakanlığı Sağlık Hizmetleri Genel Müdürlüğü ve ilgili resmî yönetmelik hükümleri doğrultusunda yürütülmelidir.",
          "type": "info"
        }
      }
    ],
    "faqs": [
      {
        "q": "Sağlık Turizmi Teşvik Danışmanlığı Nedir? konusunda dikkat edilmesi gereken en önemli husus nedir?",
        "a": "En önemli husus, tüm süreçlerin T.C. Sağlık Bakanlığı mevzuatına, uluslararası hasta haklarına ve etik tanıtım kurallarına tam uyumlu olarak yürütülmesidir."
      },
      {
        "q": "sağlık turizmi teşvik danışmanlığı ile ilgili resmi bilgilere nereden ulaşılabilir?",
        "a": "Sağlık Turizmi Daire Başkanlığı (shgmturizmdb.saglik.gov.tr) ve Türkiye'nin resmî sağlık portalı HealthTürkiye (healthturkiye.gov.tr) üzerinden doğrulanmış verilere ulaşılabilir."
      },
      {
        "q": "Bu alanda ajans desteği veya danışmanlık ne sağlar?",
        "a": "Doğru strateji, mevzuata uygun çok dilli dijital varlık yönetimi ve uluslararası hasta adaylarının güvenini kazanan sürdürülebilir bir büyüme altyapısı sağlar."
      }
    ],
    "officialSources": [
      {
        "title": "Sağlık Turizmi Daire Başkanlığı",
        "url": "https://shgmturizmdb.saglik.gov.tr/"
      }
    ],
    "internalLinks": [
      {
        "title": "Sağlık Turizmi Teşvikleri Nelerdir?",
        "url": "/saglik-turizmi-tesvikleri"
      },
      {
        "title": "Sağlık Turizmi Teşvikleri Rehberi",
        "url": "/saglik-turizmi-tesvikleri/rehber"
      },
      {
        "title": "Sağlık Turizmi Devlet Teşvikleri Nasıl Alınır?",
        "url": "/saglik-turizmi/devlet-tesvikleri"
      }
    ]
  },
  {
    "id": "K048",
    "slug": "saglik-turizmi-vergi-muafiyeti",
    "url": "/saglik-turizmi/vergi-muafiyeti",
    "category": "Teşvikler, destekler ve vergi",
    "title": "Sağlık Turizminde Vergi Muafiyeti Var mı?",
    "h1": "Sağlık Turizminde Vergi Muafiyeti Var mı?",
    "seoTitle": "Sağlık Turizminde Vergi Muafiyeti Var mı? | Overseas Marketing",
    "metaDesc": "Sağlık Turizminde Vergi Muafiyeti Var mı?. sağlık turizmi vergi muafiyeti hakkında 2026 güncel mevzuatı, süreç analizleri, resmi başvuru kriterleri ve uzman stratejileri.",
    "primaryKeyword": "sağlık turizmi vergi muafiyeti",
    "secondaryKeywords": [
      "sağlık turizmi devlet destekleri",
      "sağlık turizmi teşvikleri",
      "sağlık turizmi hukuku"
    ],
    "searchIntent": "Bilgilendirici",
    "funnel": "MOFU",
    "readTime": "6-8 dk okuma",
    "publishedDate": "2026",
    "author": "Overseas Medikal SEO Ekibi",
    "reviewer": "Sağlık Turizmi Mevzuat Masası",
    "quickAnswer": "Sağlık Turizminde Vergi Muafiyeti Var mı?, uluslararası sağlık turizmi sektöründe faaliyet gösteren klinik, hastane, aracı kurum ve hekimler için kritik bir konudur. Bu rehber; sağlık turizmi vergi muafiyeti konusundaki yasal gereklilikleri, uygulama adımlarını ve dijital hasta kazanımı dinamiklerini en güncel veriler ışığında sunar.",
    "sections": [
      {
        "heading": "Sağlık Turizminde Vergi Muafiyeti Var mı? Genel Bakış ve Kapsamı",
        "subheading": "2026 Mevzuat ve Pazar Standartları",
        "paragraphs": [
          "Sağlık Turizminde Vergi Muafiyeti Var mı?, sağlık turizmi ekosisteminde hem hizmet sunucuları (hastaneler ve klinikler) hem de hizmet arayan uluslararası hastalar açısından temel bir dinamiktir.",
          "Türkiye, sahip olduğu güçlü hekim kadrosu, modern teknolojik altyapısı ve akredite sağlık tesisleriyle sağlık turizmi vergi muafiyeti alanında küresel ölçekte lider destinasyonlardan biridir. Bu süreçte doğru bilgilendirme ve şeffaf hasta iletişimi esastır."
        ],
        "bulletPoints": [
          "sağlık turizmi vergi muafiyeti kapsamında sunulan hizmetlerin uluslararası standartlara (JCI, TEMOS, SKS) uygunluğu.",
          "Yabancı hasta adaylarının kendi ana dillerinde doğru bilgilendirilmesi ve E-E-A-T güven ilkeleri.",
          "Mevzuata uygun, kanıtsız garanti içermeyen profesyonel bilgilendirme ve şeffaf süreç yönetimi."
        ]
      },
      {
        "heading": "Süreç ve Uygulama Kriterleri",
        "paragraphs": [
          "Sağlık Turizminde Vergi Muafiyeti Var mı? sürecinde kurumsal başarı elde etmek için operasyonel, hukuki ve dijital pazarlama adımlarının entegre biçimde yürütülmesi gerekir."
        ],
        "table": {
          "headers": [
            "Süreç Adımı",
            "Temel Gereksinim",
            "Beklenen Çıktı"
          ],
          "rows": [
            [
              "Stratejik Planlama",
              "Hedef pazar & branş analizi",
              "Doğru hasta profili belirleme"
            ],
            [
              "Yasal Uygunluk",
              "Sağlık Bakanlığı & ilgili mevzuat",
              "Yetkili ve güvenli hizmet sunumu"
            ],
            [
              "Dijital Entegrasyon",
              "Çok dilli web & CRM altyapısı",
              "Hızlı ve nitelikli hasta karşılama"
            ],
            [
              "Hasta Deneyimi",
              "Uçtan uca refakat & takip",
              "Yüksek hasta memnuniyeti ve tavsiye"
            ]
          ]
        },
        "callout": {
          "title": "Mevzuat ve Kalite Notu",
          "text": "Sağlık turizmi kapsamındaki tüm faaliyetler T.C. Sağlık Bakanlığı Sağlık Hizmetleri Genel Müdürlüğü ve ilgili resmî yönetmelik hükümleri doğrultusunda yürütülmelidir.",
          "type": "info"
        }
      }
    ],
    "faqs": [
      {
        "q": "Sağlık Turizminde Vergi Muafiyeti Var mı? konusunda dikkat edilmesi gereken en önemli husus nedir?",
        "a": "En önemli husus, tüm süreçlerin T.C. Sağlık Bakanlığı mevzuatına, uluslararası hasta haklarına ve etik tanıtım kurallarına tam uyumlu olarak yürütülmesidir."
      },
      {
        "q": "sağlık turizmi vergi muafiyeti ile ilgili resmi bilgilere nereden ulaşılabilir?",
        "a": "Sağlık Turizmi Daire Başkanlığı (shgmturizmdb.saglik.gov.tr) ve Türkiye'nin resmî sağlık portalı HealthTürkiye (healthturkiye.gov.tr) üzerinden doğrulanmış verilere ulaşılabilir."
      },
      {
        "q": "Bu alanda ajans desteği veya danışmanlık ne sağlar?",
        "a": "Doğru strateji, mevzuata uygun çok dilli dijital varlık yönetimi ve uluslararası hasta adaylarının güvenini kazanan sürdürülebilir bir büyüme altyapısı sağlar."
      }
    ],
    "officialSources": [
      {
        "title": "Sağlık Turizmi Daire Başkanlığı",
        "url": "https://shgmturizmdb.saglik.gov.tr/"
      }
    ],
    "internalLinks": [
      {
        "title": "Sağlık Turizmi Teşvikleri Nelerdir?",
        "url": "/saglik-turizmi-tesvikleri"
      },
      {
        "title": "Sağlık Turizmi Teşvikleri Rehberi",
        "url": "/saglik-turizmi-tesvikleri/rehber"
      },
      {
        "title": "Sağlık Turizmi Devlet Teşvikleri Nasıl Alınır?",
        "url": "/saglik-turizmi/devlet-tesvikleri"
      }
    ]
  },
  {
    "id": "K049",
    "slug": "saglik-turizmi-ajansi",
    "url": "/saglik-turizmi-ajansi",
    "category": "Ajans, reklam, SEO ve web",
    "title": "Sağlık Turizmi Ajansı Ne İş Yapar?",
    "h1": "Sağlık Turizmi Ajansı Ne İş Yapar?",
    "seoTitle": "Sağlık Turizmi Ajansı Ne İş Yapar? | Overseas Marketing",
    "metaDesc": "Sağlık Turizmi Ajansı Ne İş Yapar?. sağlık turizmi ajansı hakkında 2026 güncel mevzuatı, süreç analizleri, resmi başvuru kriterleri ve uzman stratejileri.",
    "primaryKeyword": "sağlık turizmi ajansı",
    "secondaryKeywords": [
      "sağlık turizmi reklam",
      "sağlık turizmi danışmanlık",
      "sağlık turizmi web sitesi"
    ],
    "searchIntent": "Ticari",
    "funnel": "BOFU",
    "readTime": "6-8 dk okuma",
    "publishedDate": "2026",
    "author": "Overseas Medikal SEO Ekibi",
    "reviewer": "Sağlık Turizmi Mevzuat Masası",
    "quickAnswer": "Sağlık Turizmi Ajansı Ne İş Yapar?, uluslararası sağlık turizmi sektöründe faaliyet gösteren klinik, hastane, aracı kurum ve hekimler için kritik bir konudur. Bu rehber; sağlık turizmi ajansı konusundaki yasal gereklilikleri, uygulama adımlarını ve dijital hasta kazanımı dinamiklerini en güncel veriler ışığında sunar.",
    "sections": [
      {
        "heading": "Sağlık Turizmi Ajansı Ne İş Yapar? Genel Bakış ve Kapsamı",
        "subheading": "2026 Mevzuat ve Pazar Standartları",
        "paragraphs": [
          "Sağlık Turizmi Ajansı Ne İş Yapar?, sağlık turizmi ekosisteminde hem hizmet sunucuları (hastaneler ve klinikler) hem de hizmet arayan uluslararası hastalar açısından temel bir dinamiktir.",
          "Türkiye, sahip olduğu güçlü hekim kadrosu, modern teknolojik altyapısı ve akredite sağlık tesisleriyle sağlık turizmi ajansı alanında küresel ölçekte lider destinasyonlardan biridir. Bu süreçte doğru bilgilendirme ve şeffaf hasta iletişimi esastır."
        ],
        "bulletPoints": [
          "sağlık turizmi ajansı kapsamında sunulan hizmetlerin uluslararası standartlara (JCI, TEMOS, SKS) uygunluğu.",
          "Yabancı hasta adaylarının kendi ana dillerinde doğru bilgilendirilmesi ve E-E-A-T güven ilkeleri.",
          "Mevzuata uygun, kanıtsız garanti içermeyen profesyonel bilgilendirme ve şeffaf süreç yönetimi."
        ]
      },
      {
        "heading": "Süreç ve Uygulama Kriterleri",
        "paragraphs": [
          "Sağlık Turizmi Ajansı Ne İş Yapar? sürecinde kurumsal başarı elde etmek için operasyonel, hukuki ve dijital pazarlama adımlarının entegre biçimde yürütülmesi gerekir."
        ],
        "table": {
          "headers": [
            "Süreç Adımı",
            "Temel Gereksinim",
            "Beklenen Çıktı"
          ],
          "rows": [
            [
              "Stratejik Planlama",
              "Hedef pazar & branş analizi",
              "Doğru hasta profili belirleme"
            ],
            [
              "Yasal Uygunluk",
              "Sağlık Bakanlığı & ilgili mevzuat",
              "Yetkili ve güvenli hizmet sunumu"
            ],
            [
              "Dijital Entegrasyon",
              "Çok dilli web & CRM altyapısı",
              "Hızlı ve nitelikli hasta karşılama"
            ],
            [
              "Hasta Deneyimi",
              "Uçtan uca refakat & takip",
              "Yüksek hasta memnuniyeti ve tavsiye"
            ]
          ]
        },
        "callout": {
          "title": "Mevzuat ve Kalite Notu",
          "text": "Sağlık turizmi kapsamındaki tüm faaliyetler T.C. Sağlık Bakanlığı Sağlık Hizmetleri Genel Müdürlüğü ve ilgili resmî yönetmelik hükümleri doğrultusunda yürütülmelidir.",
          "type": "info"
        }
      }
    ],
    "faqs": [
      {
        "q": "Sağlık Turizmi Ajansı Ne İş Yapar? konusunda dikkat edilmesi gereken en önemli husus nedir?",
        "a": "En önemli husus, tüm süreçlerin T.C. Sağlık Bakanlığı mevzuatına, uluslararası hasta haklarına ve etik tanıtım kurallarına tam uyumlu olarak yürütülmesidir."
      },
      {
        "q": "sağlık turizmi ajansı ile ilgili resmi bilgilere nereden ulaşılabilir?",
        "a": "Sağlık Turizmi Daire Başkanlığı (shgmturizmdb.saglik.gov.tr) ve Türkiye'nin resmî sağlık portalı HealthTürkiye (healthturkiye.gov.tr) üzerinden doğrulanmış verilere ulaşılabilir."
      },
      {
        "q": "Bu alanda ajans desteği veya danışmanlık ne sağlar?",
        "a": "Doğru strateji, mevzuata uygun çok dilli dijital varlık yönetimi ve uluslararası hasta adaylarının güvenini kazanan sürdürülebilir bir büyüme altyapısı sağlar."
      }
    ],
    "officialSources": [
      {
        "title": "Sağlık Turizmi Daire Başkanlığı",
        "url": "https://shgmturizmdb.saglik.gov.tr/"
      },
      {
        "title": "HealthTürkiye ana sayfa",
        "url": "https://healthturkiye.gov.tr/tr/homepage"
      }
    ],
    "internalLinks": [
      {
        "title": "Sağlık Turizmi Reklamı Nasıl Yapılır?",
        "url": "/saglik-turizmi-reklam"
      },
      {
        "title": "Sağlık Turizmi Web Sitesi Nasıl Olmalı?",
        "url": "/saglik-turizmi-web-sitesi"
      },
      {
        "title": "Sağlık Turizmi Firmaları İçin SEO ve GEO Stratejisi",
        "url": "/saglik-turizmi/seo-geo-stratejisi"
      }
    ]
  },
  {
    "id": "K050",
    "slug": "saglik-turizmi-reklam",
    "url": "/saglik-turizmi-reklam",
    "category": "Ajans, reklam, SEO ve web",
    "title": "Sağlık Turizmi Reklamı Nasıl Yapılır?",
    "h1": "Sağlık Turizmi Reklamı Nasıl Yapılır?",
    "seoTitle": "Sağlık Turizmi Reklamı Nasıl Yapılır? | Overseas Marketing",
    "metaDesc": "Sağlık Turizmi Reklamı Nasıl Yapılır?. sağlık turizmi reklam hakkında 2026 güncel mevzuatı, süreç analizleri, resmi başvuru kriterleri ve uzman stratejileri.",
    "primaryKeyword": "sağlık turizmi reklam",
    "secondaryKeywords": [
      "sağlık turizmi ajansı",
      "sağlık turizmi hukuku",
      "sağlık turizmi web sitesi"
    ],
    "searchIntent": "Ticari",
    "funnel": "BOFU",
    "readTime": "6-8 dk okuma",
    "publishedDate": "2026",
    "author": "Overseas Medikal SEO Ekibi",
    "reviewer": "Sağlık Turizmi Mevzuat Masası",
    "quickAnswer": "Sağlık Turizmi Reklamı Nasıl Yapılır?, uluslararası sağlık turizmi sektöründe faaliyet gösteren klinik, hastane, aracı kurum ve hekimler için kritik bir konudur. Bu rehber; sağlık turizmi reklam konusundaki yasal gereklilikleri, uygulama adımlarını ve dijital hasta kazanımı dinamiklerini en güncel veriler ışığında sunar.",
    "sections": [
      {
        "heading": "Sağlık Turizmi Reklamı Nasıl Yapılır? Genel Bakış ve Kapsamı",
        "subheading": "2026 Mevzuat ve Pazar Standartları",
        "paragraphs": [
          "Sağlık Turizmi Reklamı Nasıl Yapılır?, sağlık turizmi ekosisteminde hem hizmet sunucuları (hastaneler ve klinikler) hem de hizmet arayan uluslararası hastalar açısından temel bir dinamiktir.",
          "Türkiye, sahip olduğu güçlü hekim kadrosu, modern teknolojik altyapısı ve akredite sağlık tesisleriyle sağlık turizmi reklam alanında küresel ölçekte lider destinasyonlardan biridir. Bu süreçte doğru bilgilendirme ve şeffaf hasta iletişimi esastır."
        ],
        "bulletPoints": [
          "sağlık turizmi reklam kapsamında sunulan hizmetlerin uluslararası standartlara (JCI, TEMOS, SKS) uygunluğu.",
          "Yabancı hasta adaylarının kendi ana dillerinde doğru bilgilendirilmesi ve E-E-A-T güven ilkeleri.",
          "Mevzuata uygun, kanıtsız garanti içermeyen profesyonel bilgilendirme ve şeffaf süreç yönetimi."
        ]
      },
      {
        "heading": "Süreç ve Uygulama Kriterleri",
        "paragraphs": [
          "Sağlık Turizmi Reklamı Nasıl Yapılır? sürecinde kurumsal başarı elde etmek için operasyonel, hukuki ve dijital pazarlama adımlarının entegre biçimde yürütülmesi gerekir."
        ],
        "table": {
          "headers": [
            "Süreç Adımı",
            "Temel Gereksinim",
            "Beklenen Çıktı"
          ],
          "rows": [
            [
              "Stratejik Planlama",
              "Hedef pazar & branş analizi",
              "Doğru hasta profili belirleme"
            ],
            [
              "Yasal Uygunluk",
              "Sağlık Bakanlığı & ilgili mevzuat",
              "Yetkili ve güvenli hizmet sunumu"
            ],
            [
              "Dijital Entegrasyon",
              "Çok dilli web & CRM altyapısı",
              "Hızlı ve nitelikli hasta karşılama"
            ],
            [
              "Hasta Deneyimi",
              "Uçtan uca refakat & takip",
              "Yüksek hasta memnuniyeti ve tavsiye"
            ]
          ]
        },
        "callout": {
          "title": "Mevzuat ve Kalite Notu",
          "text": "Sağlık turizmi kapsamındaki tüm faaliyetler T.C. Sağlık Bakanlığı Sağlık Hizmetleri Genel Müdürlüğü ve ilgili resmî yönetmelik hükümleri doğrultusunda yürütülmelidir.",
          "type": "info"
        }
      }
    ],
    "faqs": [
      {
        "q": "Sağlık Turizmi Reklamı Nasıl Yapılır? konusunda dikkat edilmesi gereken en önemli husus nedir?",
        "a": "En önemli husus, tüm süreçlerin T.C. Sağlık Bakanlığı mevzuatına, uluslararası hasta haklarına ve etik tanıtım kurallarına tam uyumlu olarak yürütülmesidir."
      },
      {
        "q": "sağlık turizmi reklam ile ilgili resmi bilgilere nereden ulaşılabilir?",
        "a": "Sağlık Turizmi Daire Başkanlığı (shgmturizmdb.saglik.gov.tr) ve Türkiye'nin resmî sağlık portalı HealthTürkiye (healthturkiye.gov.tr) üzerinden doğrulanmış verilere ulaşılabilir."
      },
      {
        "q": "Bu alanda ajans desteği veya danışmanlık ne sağlar?",
        "a": "Doğru strateji, mevzuata uygun çok dilli dijital varlık yönetimi ve uluslararası hasta adaylarının güvenini kazanan sürdürülebilir bir büyüme altyapısı sağlar."
      }
    ],
    "officialSources": [
      {
        "title": "Sağlık Turizmi Daire Başkanlığı",
        "url": "https://shgmturizmdb.saglik.gov.tr/"
      },
      {
        "title": "HealthTürkiye ana sayfa",
        "url": "https://healthturkiye.gov.tr/tr/homepage"
      }
    ],
    "internalLinks": [
      {
        "title": "Sağlık Turizmi Ajansı Ne İş Yapar?",
        "url": "/saglik-turizmi-ajansi"
      },
      {
        "title": "Sağlık Turizmi Web Sitesi Nasıl Olmalı?",
        "url": "/saglik-turizmi-web-sitesi"
      },
      {
        "title": "Sağlık Turizmi Firmaları İçin SEO ve GEO Stratejisi",
        "url": "/saglik-turizmi/seo-geo-stratejisi"
      }
    ]
  },
  {
    "id": "K051",
    "slug": "saglik-turizmi-web-sitesi",
    "url": "/saglik-turizmi-web-sitesi",
    "category": "Ajans, reklam, SEO ve web",
    "title": "Sağlık Turizmi Web Sitesi Nasıl Olmalı?",
    "h1": "Sağlık Turizmi Web Sitesi Nasıl Olmalı?",
    "seoTitle": "Sağlık Turizmi Web Sitesi Nasıl Olmalı? | Overseas Marketing",
    "metaDesc": "Sağlık Turizmi Web Sitesi Nasıl Olmalı?. sağlık turizmi web sitesi hakkında 2026 güncel mevzuatı, süreç analizleri, resmi başvuru kriterleri ve uzman stratejileri.",
    "primaryKeyword": "sağlık turizmi web sitesi",
    "secondaryKeywords": [
      "sağlık turizmi ajansı",
      "sağlık turizmi reklam",
      "sağlık turizmi fiyat listesi"
    ],
    "searchIntent": "Ticari",
    "funnel": "BOFU",
    "readTime": "6-8 dk okuma",
    "publishedDate": "2026",
    "author": "Overseas Medikal SEO Ekibi",
    "reviewer": "Sağlık Turizmi Mevzuat Masası",
    "quickAnswer": "Sağlık Turizmi Web Sitesi Nasıl Olmalı?, uluslararası sağlık turizmi sektöründe faaliyet gösteren klinik, hastane, aracı kurum ve hekimler için kritik bir konudur. Bu rehber; sağlık turizmi web sitesi konusundaki yasal gereklilikleri, uygulama adımlarını ve dijital hasta kazanımı dinamiklerini en güncel veriler ışığında sunar.",
    "sections": [
      {
        "heading": "Sağlık Turizmi Web Sitesi Nasıl Olmalı? Genel Bakış ve Kapsamı",
        "subheading": "2026 Mevzuat ve Pazar Standartları",
        "paragraphs": [
          "Sağlık Turizmi Web Sitesi Nasıl Olmalı?, sağlık turizmi ekosisteminde hem hizmet sunucuları (hastaneler ve klinikler) hem de hizmet arayan uluslararası hastalar açısından temel bir dinamiktir.",
          "Türkiye, sahip olduğu güçlü hekim kadrosu, modern teknolojik altyapısı ve akredite sağlık tesisleriyle sağlık turizmi web sitesi alanında küresel ölçekte lider destinasyonlardan biridir. Bu süreçte doğru bilgilendirme ve şeffaf hasta iletişimi esastır."
        ],
        "bulletPoints": [
          "sağlık turizmi web sitesi kapsamında sunulan hizmetlerin uluslararası standartlara (JCI, TEMOS, SKS) uygunluğu.",
          "Yabancı hasta adaylarının kendi ana dillerinde doğru bilgilendirilmesi ve E-E-A-T güven ilkeleri.",
          "Mevzuata uygun, kanıtsız garanti içermeyen profesyonel bilgilendirme ve şeffaf süreç yönetimi."
        ]
      },
      {
        "heading": "Süreç ve Uygulama Kriterleri",
        "paragraphs": [
          "Sağlık Turizmi Web Sitesi Nasıl Olmalı? sürecinde kurumsal başarı elde etmek için operasyonel, hukuki ve dijital pazarlama adımlarının entegre biçimde yürütülmesi gerekir."
        ],
        "table": {
          "headers": [
            "Süreç Adımı",
            "Temel Gereksinim",
            "Beklenen Çıktı"
          ],
          "rows": [
            [
              "Stratejik Planlama",
              "Hedef pazar & branş analizi",
              "Doğru hasta profili belirleme"
            ],
            [
              "Yasal Uygunluk",
              "Sağlık Bakanlığı & ilgili mevzuat",
              "Yetkili ve güvenli hizmet sunumu"
            ],
            [
              "Dijital Entegrasyon",
              "Çok dilli web & CRM altyapısı",
              "Hızlı ve nitelikli hasta karşılama"
            ],
            [
              "Hasta Deneyimi",
              "Uçtan uca refakat & takip",
              "Yüksek hasta memnuniyeti ve tavsiye"
            ]
          ]
        },
        "callout": {
          "title": "Mevzuat ve Kalite Notu",
          "text": "Sağlık turizmi kapsamındaki tüm faaliyetler T.C. Sağlık Bakanlığı Sağlık Hizmetleri Genel Müdürlüğü ve ilgili resmî yönetmelik hükümleri doğrultusunda yürütülmelidir.",
          "type": "info"
        }
      }
    ],
    "faqs": [
      {
        "q": "Sağlık Turizmi Web Sitesi Nasıl Olmalı? konusunda dikkat edilmesi gereken en önemli husus nedir?",
        "a": "En önemli husus, tüm süreçlerin T.C. Sağlık Bakanlığı mevzuatına, uluslararası hasta haklarına ve etik tanıtım kurallarına tam uyumlu olarak yürütülmesidir."
      },
      {
        "q": "sağlık turizmi web sitesi ile ilgili resmi bilgilere nereden ulaşılabilir?",
        "a": "Sağlık Turizmi Daire Başkanlığı (shgmturizmdb.saglik.gov.tr) ve Türkiye'nin resmî sağlık portalı HealthTürkiye (healthturkiye.gov.tr) üzerinden doğrulanmış verilere ulaşılabilir."
      },
      {
        "q": "Bu alanda ajans desteği veya danışmanlık ne sağlar?",
        "a": "Doğru strateji, mevzuata uygun çok dilli dijital varlık yönetimi ve uluslararası hasta adaylarının güvenini kazanan sürdürülebilir bir büyüme altyapısı sağlar."
      }
    ],
    "officialSources": [
      {
        "title": "Sağlık Turizmi Daire Başkanlığı",
        "url": "https://shgmturizmdb.saglik.gov.tr/"
      },
      {
        "title": "HealthTürkiye ana sayfa",
        "url": "https://healthturkiye.gov.tr/tr/homepage"
      }
    ],
    "internalLinks": [
      {
        "title": "Sağlık Turizmi Ajansı Ne İş Yapar?",
        "url": "/saglik-turizmi-ajansi"
      },
      {
        "title": "Sağlık Turizmi Reklamı Nasıl Yapılır?",
        "url": "/saglik-turizmi-reklam"
      },
      {
        "title": "Sağlık Turizmi Firmaları İçin SEO ve GEO Stratejisi",
        "url": "/saglik-turizmi/seo-geo-stratejisi"
      }
    ]
  },
  {
    "id": "K052",
    "slug": "saglik-turizmi-seo-geo-stratejisi",
    "url": "/saglik-turizmi/seo-geo-stratejisi",
    "category": "Ajans, reklam, SEO ve web",
    "title": "Sağlık Turizmi Firmaları İçin SEO ve GEO Stratejisi",
    "h1": "Sağlık Turizmi Firmaları İçin SEO ve GEO Stratejisi",
    "seoTitle": "Sağlık Turizmi Firmaları İçin SEO ve GEO Stratejisi | Overseas Marketing",
    "metaDesc": "Sağlık Turizmi Firmaları İçin SEO ve GEO Stratejisi. sağlık turizmi ajansı hakkında 2026 güncel mevzuatı, süreç analizleri, resmi başvuru kriterleri ve uzman stratejileri.",
    "primaryKeyword": "sağlık turizmi ajansı",
    "secondaryKeywords": [
      "sağlık turizmi web sitesi",
      "sağlık turizmi reklam",
      "sağlık turizmi firmaları"
    ],
    "searchIntent": "Ticari",
    "funnel": "BOFU",
    "readTime": "6-8 dk okuma",
    "publishedDate": "2026",
    "author": "Overseas Medikal SEO Ekibi",
    "reviewer": "Sağlık Turizmi Mevzuat Masası",
    "quickAnswer": "Sağlık Turizmi Firmaları İçin SEO ve GEO Stratejisi, uluslararası sağlık turizmi sektöründe faaliyet gösteren klinik, hastane, aracı kurum ve hekimler için kritik bir konudur. Bu rehber; sağlık turizmi ajansı konusundaki yasal gereklilikleri, uygulama adımlarını ve dijital hasta kazanımı dinamiklerini en güncel veriler ışığında sunar.",
    "sections": [
      {
        "heading": "Sağlık Turizmi Firmaları İçin SEO ve GEO Stratejisi Genel Bakış ve Kapsamı",
        "subheading": "2026 Mevzuat ve Pazar Standartları",
        "paragraphs": [
          "Sağlık Turizmi Firmaları İçin SEO ve GEO Stratejisi, sağlık turizmi ekosisteminde hem hizmet sunucuları (hastaneler ve klinikler) hem de hizmet arayan uluslararası hastalar açısından temel bir dinamiktir.",
          "Türkiye, sahip olduğu güçlü hekim kadrosu, modern teknolojik altyapısı ve akredite sağlık tesisleriyle sağlık turizmi ajansı alanında küresel ölçekte lider destinasyonlardan biridir. Bu süreçte doğru bilgilendirme ve şeffaf hasta iletişimi esastır."
        ],
        "bulletPoints": [
          "sağlık turizmi ajansı kapsamında sunulan hizmetlerin uluslararası standartlara (JCI, TEMOS, SKS) uygunluğu.",
          "Yabancı hasta adaylarının kendi ana dillerinde doğru bilgilendirilmesi ve E-E-A-T güven ilkeleri.",
          "Mevzuata uygun, kanıtsız garanti içermeyen profesyonel bilgilendirme ve şeffaf süreç yönetimi."
        ]
      },
      {
        "heading": "Süreç ve Uygulama Kriterleri",
        "paragraphs": [
          "Sağlık Turizmi Firmaları İçin SEO ve GEO Stratejisi sürecinde kurumsal başarı elde etmek için operasyonel, hukuki ve dijital pazarlama adımlarının entegre biçimde yürütülmesi gerekir."
        ],
        "table": {
          "headers": [
            "Süreç Adımı",
            "Temel Gereksinim",
            "Beklenen Çıktı"
          ],
          "rows": [
            [
              "Stratejik Planlama",
              "Hedef pazar & branş analizi",
              "Doğru hasta profili belirleme"
            ],
            [
              "Yasal Uygunluk",
              "Sağlık Bakanlığı & ilgili mevzuat",
              "Yetkili ve güvenli hizmet sunumu"
            ],
            [
              "Dijital Entegrasyon",
              "Çok dilli web & CRM altyapısı",
              "Hızlı ve nitelikli hasta karşılama"
            ],
            [
              "Hasta Deneyimi",
              "Uçtan uca refakat & takip",
              "Yüksek hasta memnuniyeti ve tavsiye"
            ]
          ]
        },
        "callout": {
          "title": "Mevzuat ve Kalite Notu",
          "text": "Sağlık turizmi kapsamındaki tüm faaliyetler T.C. Sağlık Bakanlığı Sağlık Hizmetleri Genel Müdürlüğü ve ilgili resmî yönetmelik hükümleri doğrultusunda yürütülmelidir.",
          "type": "info"
        }
      }
    ],
    "faqs": [
      {
        "q": "Sağlık Turizmi Firmaları İçin SEO ve GEO Stratejisi konusunda dikkat edilmesi gereken en önemli husus nedir?",
        "a": "En önemli husus, tüm süreçlerin T.C. Sağlık Bakanlığı mevzuatına, uluslararası hasta haklarına ve etik tanıtım kurallarına tam uyumlu olarak yürütülmesidir."
      },
      {
        "q": "sağlık turizmi ajansı ile ilgili resmi bilgilere nereden ulaşılabilir?",
        "a": "Sağlık Turizmi Daire Başkanlığı (shgmturizmdb.saglik.gov.tr) ve Türkiye'nin resmî sağlık portalı HealthTürkiye (healthturkiye.gov.tr) üzerinden doğrulanmış verilere ulaşılabilir."
      },
      {
        "q": "Bu alanda ajans desteği veya danışmanlık ne sağlar?",
        "a": "Doğru strateji, mevzuata uygun çok dilli dijital varlık yönetimi ve uluslararası hasta adaylarının güvenini kazanan sürdürülebilir bir büyüme altyapısı sağlar."
      }
    ],
    "officialSources": [
      {
        "title": "Sağlık Turizmi Daire Başkanlığı",
        "url": "https://shgmturizmdb.saglik.gov.tr/"
      },
      {
        "title": "HealthTürkiye ana sayfa",
        "url": "https://healthturkiye.gov.tr/tr/homepage"
      }
    ],
    "internalLinks": [
      {
        "title": "Sağlık Turizmi Ajansı Ne İş Yapar?",
        "url": "/saglik-turizmi-ajansi"
      },
      {
        "title": "Sağlık Turizmi Reklamı Nasıl Yapılır?",
        "url": "/saglik-turizmi-reklam"
      },
      {
        "title": "Sağlık Turizmi Web Sitesi Nasıl Olmalı?",
        "url": "/saglik-turizmi-web-sitesi"
      }
    ]
  },
  {
    "id": "K053",
    "slug": "saglik-turizmi-google-ads",
    "url": "/saglik-turizmi/google-ads",
    "category": "Ajans, reklam, SEO ve web",
    "title": "Sağlık Turizmi Pazarlamasında Google Ads Kullanımı",
    "h1": "Sağlık Turizmi Pazarlamasında Google Ads Kullanımı",
    "seoTitle": "Sağlık Turizmi Pazarlamasında Google Ads Kullanımı | Overseas Marketing",
    "metaDesc": "Sağlık Turizmi Pazarlamasında Google Ads Kullanımı. sağlık turizmi reklam hakkında 2026 güncel mevzuatı, süreç analizleri, resmi başvuru kriterleri ve uzman stratejileri.",
    "primaryKeyword": "sağlık turizmi reklam",
    "secondaryKeywords": [
      "sağlık turizmi ajansı",
      "sağlık turizmi web sitesi",
      "sağlık turizmi danışmanlık"
    ],
    "searchIntent": "Ticari",
    "funnel": "BOFU",
    "readTime": "6-8 dk okuma",
    "publishedDate": "2026",
    "author": "Overseas Medikal SEO Ekibi",
    "reviewer": "Sağlık Turizmi Mevzuat Masası",
    "quickAnswer": "Sağlık Turizmi Pazarlamasında Google Ads Kullanımı, uluslararası sağlık turizmi sektöründe faaliyet gösteren klinik, hastane, aracı kurum ve hekimler için kritik bir konudur. Bu rehber; sağlık turizmi reklam konusundaki yasal gereklilikleri, uygulama adımlarını ve dijital hasta kazanımı dinamiklerini en güncel veriler ışığında sunar.",
    "sections": [
      {
        "heading": "Sağlık Turizmi Pazarlamasında Google Ads Kullanımı Genel Bakış ve Kapsamı",
        "subheading": "2026 Mevzuat ve Pazar Standartları",
        "paragraphs": [
          "Sağlık Turizmi Pazarlamasında Google Ads Kullanımı, sağlık turizmi ekosisteminde hem hizmet sunucuları (hastaneler ve klinikler) hem de hizmet arayan uluslararası hastalar açısından temel bir dinamiktir.",
          "Türkiye, sahip olduğu güçlü hekim kadrosu, modern teknolojik altyapısı ve akredite sağlık tesisleriyle sağlık turizmi reklam alanında küresel ölçekte lider destinasyonlardan biridir. Bu süreçte doğru bilgilendirme ve şeffaf hasta iletişimi esastır."
        ],
        "bulletPoints": [
          "sağlık turizmi reklam kapsamında sunulan hizmetlerin uluslararası standartlara (JCI, TEMOS, SKS) uygunluğu.",
          "Yabancı hasta adaylarının kendi ana dillerinde doğru bilgilendirilmesi ve E-E-A-T güven ilkeleri.",
          "Mevzuata uygun, kanıtsız garanti içermeyen profesyonel bilgilendirme ve şeffaf süreç yönetimi."
        ]
      },
      {
        "heading": "Süreç ve Uygulama Kriterleri",
        "paragraphs": [
          "Sağlık Turizmi Pazarlamasında Google Ads Kullanımı sürecinde kurumsal başarı elde etmek için operasyonel, hukuki ve dijital pazarlama adımlarının entegre biçimde yürütülmesi gerekir."
        ],
        "table": {
          "headers": [
            "Süreç Adımı",
            "Temel Gereksinim",
            "Beklenen Çıktı"
          ],
          "rows": [
            [
              "Stratejik Planlama",
              "Hedef pazar & branş analizi",
              "Doğru hasta profili belirleme"
            ],
            [
              "Yasal Uygunluk",
              "Sağlık Bakanlığı & ilgili mevzuat",
              "Yetkili ve güvenli hizmet sunumu"
            ],
            [
              "Dijital Entegrasyon",
              "Çok dilli web & CRM altyapısı",
              "Hızlı ve nitelikli hasta karşılama"
            ],
            [
              "Hasta Deneyimi",
              "Uçtan uca refakat & takip",
              "Yüksek hasta memnuniyeti ve tavsiye"
            ]
          ]
        },
        "callout": {
          "title": "Mevzuat ve Kalite Notu",
          "text": "Sağlık turizmi kapsamındaki tüm faaliyetler T.C. Sağlık Bakanlığı Sağlık Hizmetleri Genel Müdürlüğü ve ilgili resmî yönetmelik hükümleri doğrultusunda yürütülmelidir.",
          "type": "info"
        }
      }
    ],
    "faqs": [
      {
        "q": "Sağlık Turizmi Pazarlamasında Google Ads Kullanımı konusunda dikkat edilmesi gereken en önemli husus nedir?",
        "a": "En önemli husus, tüm süreçlerin T.C. Sağlık Bakanlığı mevzuatına, uluslararası hasta haklarına ve etik tanıtım kurallarına tam uyumlu olarak yürütülmesidir."
      },
      {
        "q": "sağlık turizmi reklam ile ilgili resmi bilgilere nereden ulaşılabilir?",
        "a": "Sağlık Turizmi Daire Başkanlığı (shgmturizmdb.saglik.gov.tr) ve Türkiye'nin resmî sağlık portalı HealthTürkiye (healthturkiye.gov.tr) üzerinden doğrulanmış verilere ulaşılabilir."
      },
      {
        "q": "Bu alanda ajans desteği veya danışmanlık ne sağlar?",
        "a": "Doğru strateji, mevzuata uygun çok dilli dijital varlık yönetimi ve uluslararası hasta adaylarının güvenini kazanan sürdürülebilir bir büyüme altyapısı sağlar."
      }
    ],
    "officialSources": [
      {
        "title": "Sağlık Turizmi Daire Başkanlığı",
        "url": "https://shgmturizmdb.saglik.gov.tr/"
      },
      {
        "title": "HealthTürkiye ana sayfa",
        "url": "https://healthturkiye.gov.tr/tr/homepage"
      }
    ],
    "internalLinks": [
      {
        "title": "Sağlık Turizmi Ajansı Ne İş Yapar?",
        "url": "/saglik-turizmi-ajansi"
      },
      {
        "title": "Sağlık Turizmi Reklamı Nasıl Yapılır?",
        "url": "/saglik-turizmi-reklam"
      },
      {
        "title": "Sağlık Turizmi Web Sitesi Nasıl Olmalı?",
        "url": "/saglik-turizmi-web-sitesi"
      }
    ]
  },
  {
    "id": "K054",
    "slug": "saglik-turizmi-cok-dilli-web-sitesi",
    "url": "/saglik-turizmi/cok-dilli-web-sitesi",
    "category": "Ajans, reklam, SEO ve web",
    "title": "Sağlık Turizmi İçin Çok Dilli Web Sitesi İçerik Planı",
    "h1": "Sağlık Turizmi İçin Çok Dilli Web Sitesi İçerik Planı",
    "seoTitle": "Sağlık Turizmi İçin Çok Dilli Web Sitesi İçerik Planı | Overseas Marketing",
    "metaDesc": "Sağlık Turizmi İçin Çok Dilli Web Sitesi İçerik Planı. sağlık turizmi web sitesi hakkında 2026 güncel mevzuatı, süreç analizleri, resmi başvuru kriterleri ve uzman stratejileri.",
    "primaryKeyword": "sağlık turizmi web sitesi",
    "secondaryKeywords": [
      "almanya da sağlık turizmi",
      "amerika sağlık turizmi",
      "hollanda sağlık turizmi"
    ],
    "searchIntent": "Ticari",
    "funnel": "BOFU",
    "readTime": "6-8 dk okuma",
    "publishedDate": "2026",
    "author": "Overseas Medikal SEO Ekibi",
    "reviewer": "Sağlık Turizmi Mevzuat Masası",
    "quickAnswer": "Sağlık Turizmi İçin Çok Dilli Web Sitesi İçerik Planı, uluslararası sağlık turizmi sektöründe faaliyet gösteren klinik, hastane, aracı kurum ve hekimler için kritik bir konudur. Bu rehber; sağlık turizmi web sitesi konusundaki yasal gereklilikleri, uygulama adımlarını ve dijital hasta kazanımı dinamiklerini en güncel veriler ışığında sunar.",
    "sections": [
      {
        "heading": "Sağlık Turizmi İçin Çok Dilli Web Sitesi İçerik Planı Genel Bakış ve Kapsamı",
        "subheading": "2026 Mevzuat ve Pazar Standartları",
        "paragraphs": [
          "Sağlık Turizmi İçin Çok Dilli Web Sitesi İçerik Planı, sağlık turizmi ekosisteminde hem hizmet sunucuları (hastaneler ve klinikler) hem de hizmet arayan uluslararası hastalar açısından temel bir dinamiktir.",
          "Türkiye, sahip olduğu güçlü hekim kadrosu, modern teknolojik altyapısı ve akredite sağlık tesisleriyle sağlık turizmi web sitesi alanında küresel ölçekte lider destinasyonlardan biridir. Bu süreçte doğru bilgilendirme ve şeffaf hasta iletişimi esastır."
        ],
        "bulletPoints": [
          "sağlık turizmi web sitesi kapsamında sunulan hizmetlerin uluslararası standartlara (JCI, TEMOS, SKS) uygunluğu.",
          "Yabancı hasta adaylarının kendi ana dillerinde doğru bilgilendirilmesi ve E-E-A-T güven ilkeleri.",
          "Mevzuata uygun, kanıtsız garanti içermeyen profesyonel bilgilendirme ve şeffaf süreç yönetimi."
        ]
      },
      {
        "heading": "Süreç ve Uygulama Kriterleri",
        "paragraphs": [
          "Sağlık Turizmi İçin Çok Dilli Web Sitesi İçerik Planı sürecinde kurumsal başarı elde etmek için operasyonel, hukuki ve dijital pazarlama adımlarının entegre biçimde yürütülmesi gerekir."
        ],
        "table": {
          "headers": [
            "Süreç Adımı",
            "Temel Gereksinim",
            "Beklenen Çıktı"
          ],
          "rows": [
            [
              "Stratejik Planlama",
              "Hedef pazar & branş analizi",
              "Doğru hasta profili belirleme"
            ],
            [
              "Yasal Uygunluk",
              "Sağlık Bakanlığı & ilgili mevzuat",
              "Yetkili ve güvenli hizmet sunumu"
            ],
            [
              "Dijital Entegrasyon",
              "Çok dilli web & CRM altyapısı",
              "Hızlı ve nitelikli hasta karşılama"
            ],
            [
              "Hasta Deneyimi",
              "Uçtan uca refakat & takip",
              "Yüksek hasta memnuniyeti ve tavsiye"
            ]
          ]
        },
        "callout": {
          "title": "Mevzuat ve Kalite Notu",
          "text": "Sağlık turizmi kapsamındaki tüm faaliyetler T.C. Sağlık Bakanlığı Sağlık Hizmetleri Genel Müdürlüğü ve ilgili resmî yönetmelik hükümleri doğrultusunda yürütülmelidir.",
          "type": "info"
        }
      }
    ],
    "faqs": [
      {
        "q": "Sağlık Turizmi İçin Çok Dilli Web Sitesi İçerik Planı konusunda dikkat edilmesi gereken en önemli husus nedir?",
        "a": "En önemli husus, tüm süreçlerin T.C. Sağlık Bakanlığı mevzuatına, uluslararası hasta haklarına ve etik tanıtım kurallarına tam uyumlu olarak yürütülmesidir."
      },
      {
        "q": "sağlık turizmi web sitesi ile ilgili resmi bilgilere nereden ulaşılabilir?",
        "a": "Sağlık Turizmi Daire Başkanlığı (shgmturizmdb.saglik.gov.tr) ve Türkiye'nin resmî sağlık portalı HealthTürkiye (healthturkiye.gov.tr) üzerinden doğrulanmış verilere ulaşılabilir."
      },
      {
        "q": "Bu alanda ajans desteği veya danışmanlık ne sağlar?",
        "a": "Doğru strateji, mevzuata uygun çok dilli dijital varlık yönetimi ve uluslararası hasta adaylarının güvenini kazanan sürdürülebilir bir büyüme altyapısı sağlar."
      }
    ],
    "officialSources": [
      {
        "title": "Sağlık Turizmi Daire Başkanlığı",
        "url": "https://shgmturizmdb.saglik.gov.tr/"
      },
      {
        "title": "HealthTürkiye ana sayfa",
        "url": "https://healthturkiye.gov.tr/tr/homepage"
      }
    ],
    "internalLinks": [
      {
        "title": "Sağlık Turizmi Ajansı Ne İş Yapar?",
        "url": "/saglik-turizmi-ajansi"
      },
      {
        "title": "Sağlık Turizmi Reklamı Nasıl Yapılır?",
        "url": "/saglik-turizmi-reklam"
      },
      {
        "title": "Sağlık Turizmi Web Sitesi Nasıl Olmalı?",
        "url": "/saglik-turizmi-web-sitesi"
      }
    ]
  },
  {
    "id": "K055",
    "slug": "saglik-turizmi-dis-klinikleri",
    "url": "/saglik-turizmi/dis-klinikleri",
    "category": "Dental ve diş sağlık turizmi",
    "title": "Sağlık Turizmi Yapan Diş Klinikleri Nasıl Bulunur?",
    "h1": "Sağlık Turizmi Yapan Diş Klinikleri Nasıl Bulunur?",
    "seoTitle": "Sağlık Turizmi Yapan Diş Klinikleri Nasıl Bulunur? | Overseas Marketing",
    "metaDesc": "Sağlık Turizmi Yapan Diş Klinikleri Nasıl Bulunur?. sağlık turizmi yapan diş klinikleri hakkında 2026 güncel mevzuatı, süreç analizleri, resmi başvuru kriterleri ve uzman stratejileri.",
    "primaryKeyword": "sağlık turizmi yapan diş klinikleri",
    "secondaryKeywords": [
      "dental sağlık turizmi",
      "diş sağlık turizmi",
      "sağlık turizmi diş hekimliği"
    ],
    "searchIntent": "Karar araştırması",
    "funnel": "MOFU",
    "readTime": "6-8 dk okuma",
    "publishedDate": "2026",
    "author": "Overseas Medikal SEO Ekibi",
    "reviewer": "Sağlık Turizmi Mevzuat Masası",
    "quickAnswer": "Sağlık Turizmi Yapan Diş Klinikleri Nasıl Bulunur?, uluslararası sağlık turizmi sektöründe faaliyet gösteren klinik, hastane, aracı kurum ve hekimler için kritik bir konudur. Bu rehber; sağlık turizmi yapan diş klinikleri konusundaki yasal gereklilikleri, uygulama adımlarını ve dijital hasta kazanımı dinamiklerini en güncel veriler ışığında sunar.",
    "sections": [
      {
        "heading": "Sağlık Turizmi Yapan Diş Klinikleri Nasıl Bulunur? Genel Bakış ve Kapsamı",
        "subheading": "2026 Mevzuat ve Pazar Standartları",
        "paragraphs": [
          "Sağlık Turizmi Yapan Diş Klinikleri Nasıl Bulunur?, sağlık turizmi ekosisteminde hem hizmet sunucuları (hastaneler ve klinikler) hem de hizmet arayan uluslararası hastalar açısından temel bir dinamiktir.",
          "Türkiye, sahip olduğu güçlü hekim kadrosu, modern teknolojik altyapısı ve akredite sağlık tesisleriyle sağlık turizmi yapan diş klinikleri alanında küresel ölçekte lider destinasyonlardan biridir. Bu süreçte doğru bilgilendirme ve şeffaf hasta iletişimi esastır."
        ],
        "bulletPoints": [
          "sağlık turizmi yapan diş klinikleri kapsamında sunulan hizmetlerin uluslararası standartlara (JCI, TEMOS, SKS) uygunluğu.",
          "Yabancı hasta adaylarının kendi ana dillerinde doğru bilgilendirilmesi ve E-E-A-T güven ilkeleri.",
          "Mevzuata uygun, kanıtsız garanti içermeyen profesyonel bilgilendirme ve şeffaf süreç yönetimi."
        ]
      },
      {
        "heading": "Süreç ve Uygulama Kriterleri",
        "paragraphs": [
          "Sağlık Turizmi Yapan Diş Klinikleri Nasıl Bulunur? sürecinde kurumsal başarı elde etmek için operasyonel, hukuki ve dijital pazarlama adımlarının entegre biçimde yürütülmesi gerekir."
        ],
        "table": {
          "headers": [
            "Süreç Adımı",
            "Temel Gereksinim",
            "Beklenen Çıktı"
          ],
          "rows": [
            [
              "Stratejik Planlama",
              "Hedef pazar & branş analizi",
              "Doğru hasta profili belirleme"
            ],
            [
              "Yasal Uygunluk",
              "Sağlık Bakanlığı & ilgili mevzuat",
              "Yetkili ve güvenli hizmet sunumu"
            ],
            [
              "Dijital Entegrasyon",
              "Çok dilli web & CRM altyapısı",
              "Hızlı ve nitelikli hasta karşılama"
            ],
            [
              "Hasta Deneyimi",
              "Uçtan uca refakat & takip",
              "Yüksek hasta memnuniyeti ve tavsiye"
            ]
          ]
        },
        "callout": {
          "title": "Mevzuat ve Kalite Notu",
          "text": "Sağlık turizmi kapsamındaki tüm faaliyetler T.C. Sağlık Bakanlığı Sağlık Hizmetleri Genel Müdürlüğü ve ilgili resmî yönetmelik hükümleri doğrultusunda yürütülmelidir.",
          "type": "info"
        }
      }
    ],
    "faqs": [
      {
        "q": "Sağlık Turizmi Yapan Diş Klinikleri Nasıl Bulunur? konusunda dikkat edilmesi gereken en önemli husus nedir?",
        "a": "En önemli husus, tüm süreçlerin T.C. Sağlık Bakanlığı mevzuatına, uluslararası hasta haklarına ve etik tanıtım kurallarına tam uyumlu olarak yürütülmesidir."
      },
      {
        "q": "sağlık turizmi yapan diş klinikleri ile ilgili resmi bilgilere nereden ulaşılabilir?",
        "a": "Sağlık Turizmi Daire Başkanlığı (shgmturizmdb.saglik.gov.tr) ve Türkiye'nin resmî sağlık portalı HealthTürkiye (healthturkiye.gov.tr) üzerinden doğrulanmış verilere ulaşılabilir."
      },
      {
        "q": "Bu alanda ajans desteği veya danışmanlık ne sağlar?",
        "a": "Doğru strateji, mevzuata uygun çok dilli dijital varlık yönetimi ve uluslararası hasta adaylarının güvenini kazanan sürdürülebilir bir büyüme altyapısı sağlar."
      }
    ],
    "officialSources": [
      {
        "title": "HealthTürkiye ana sayfa",
        "url": "https://healthturkiye.gov.tr/tr/homepage"
      },
      {
        "title": "HealthTürkiye hastaneler listesi",
        "url": "https://healthturkiye.gov.tr/tr/hospitals-list"
      },
      {
        "title": "Yetkili sağlık tesisleri",
        "url": "https://shgmturizmdb.saglik.gov.tr/TR-76664/yetkili-saglik-tesisleri.html"
      }
    ],
    "internalLinks": [
      {
        "title": "Sağlık Turizminde Diş Hekimliği Hizmetleri",
        "url": "/saglik-turizmi/dis-hekimligi"
      },
      {
        "title": "Diş Sağlık Turizminde Fiyat, Tedavi ve Klinik Seçimi",
        "url": "/saglik-turizmi/dis-fiyatlari"
      }
    ]
  },
  {
    "id": "K056",
    "slug": "saglik-turizmi-dis-hekimligi",
    "url": "/saglik-turizmi/dis-hekimligi",
    "category": "Dental ve diş sağlık turizmi",
    "title": "Sağlık Turizminde Diş Hekimliği Hizmetleri",
    "h1": "Sağlık Turizminde Diş Hekimliği Hizmetleri",
    "seoTitle": "Sağlık Turizminde Diş Hekimliği Hizmetleri | Overseas Marketing",
    "metaDesc": "Sağlık Turizminde Diş Hekimliği Hizmetleri. sağlık turizmi diş hekimliği hakkında 2026 güncel mevzuatı, süreç analizleri, resmi başvuru kriterleri ve uzman stratejileri.",
    "primaryKeyword": "sağlık turizmi diş hekimliği",
    "secondaryKeywords": [
      "dental sağlık turizmi",
      "diş sağlık turizmi",
      "sağlık turizmi yapan diş klinikleri"
    ],
    "searchIntent": "Bilgilendirici",
    "funnel": "MOFU",
    "readTime": "6-8 dk okuma",
    "publishedDate": "2026",
    "author": "Overseas Medikal SEO Ekibi",
    "reviewer": "Sağlık Turizmi Mevzuat Masası",
    "quickAnswer": "Sağlık Turizminde Diş Hekimliği Hizmetleri, uluslararası sağlık turizmi sektöründe faaliyet gösteren klinik, hastane, aracı kurum ve hekimler için kritik bir konudur. Bu rehber; sağlık turizmi diş hekimliği konusundaki yasal gereklilikleri, uygulama adımlarını ve dijital hasta kazanımı dinamiklerini en güncel veriler ışığında sunar.",
    "sections": [
      {
        "heading": "Sağlık Turizminde Diş Hekimliği Hizmetleri Genel Bakış ve Kapsamı",
        "subheading": "2026 Mevzuat ve Pazar Standartları",
        "paragraphs": [
          "Sağlık Turizminde Diş Hekimliği Hizmetleri, sağlık turizmi ekosisteminde hem hizmet sunucuları (hastaneler ve klinikler) hem de hizmet arayan uluslararası hastalar açısından temel bir dinamiktir.",
          "Türkiye, sahip olduğu güçlü hekim kadrosu, modern teknolojik altyapısı ve akredite sağlık tesisleriyle sağlık turizmi diş hekimliği alanında küresel ölçekte lider destinasyonlardan biridir. Bu süreçte doğru bilgilendirme ve şeffaf hasta iletişimi esastır."
        ],
        "bulletPoints": [
          "sağlık turizmi diş hekimliği kapsamında sunulan hizmetlerin uluslararası standartlara (JCI, TEMOS, SKS) uygunluğu.",
          "Yabancı hasta adaylarının kendi ana dillerinde doğru bilgilendirilmesi ve E-E-A-T güven ilkeleri.",
          "Mevzuata uygun, kanıtsız garanti içermeyen profesyonel bilgilendirme ve şeffaf süreç yönetimi."
        ]
      },
      {
        "heading": "Süreç ve Uygulama Kriterleri",
        "paragraphs": [
          "Sağlık Turizminde Diş Hekimliği Hizmetleri sürecinde kurumsal başarı elde etmek için operasyonel, hukuki ve dijital pazarlama adımlarının entegre biçimde yürütülmesi gerekir."
        ],
        "table": {
          "headers": [
            "Süreç Adımı",
            "Temel Gereksinim",
            "Beklenen Çıktı"
          ],
          "rows": [
            [
              "Stratejik Planlama",
              "Hedef pazar & branş analizi",
              "Doğru hasta profili belirleme"
            ],
            [
              "Yasal Uygunluk",
              "Sağlık Bakanlığı & ilgili mevzuat",
              "Yetkili ve güvenli hizmet sunumu"
            ],
            [
              "Dijital Entegrasyon",
              "Çok dilli web & CRM altyapısı",
              "Hızlı ve nitelikli hasta karşılama"
            ],
            [
              "Hasta Deneyimi",
              "Uçtan uca refakat & takip",
              "Yüksek hasta memnuniyeti ve tavsiye"
            ]
          ]
        },
        "callout": {
          "title": "Mevzuat ve Kalite Notu",
          "text": "Sağlık turizmi kapsamındaki tüm faaliyetler T.C. Sağlık Bakanlığı Sağlık Hizmetleri Genel Müdürlüğü ve ilgili resmî yönetmelik hükümleri doğrultusunda yürütülmelidir.",
          "type": "info"
        }
      }
    ],
    "faqs": [
      {
        "q": "Sağlık Turizminde Diş Hekimliği Hizmetleri konusunda dikkat edilmesi gereken en önemli husus nedir?",
        "a": "En önemli husus, tüm süreçlerin T.C. Sağlık Bakanlığı mevzuatına, uluslararası hasta haklarına ve etik tanıtım kurallarına tam uyumlu olarak yürütülmesidir."
      },
      {
        "q": "sağlık turizmi diş hekimliği ile ilgili resmi bilgilere nereden ulaşılabilir?",
        "a": "Sağlık Turizmi Daire Başkanlığı (shgmturizmdb.saglik.gov.tr) ve Türkiye'nin resmî sağlık portalı HealthTürkiye (healthturkiye.gov.tr) üzerinden doğrulanmış verilere ulaşılabilir."
      },
      {
        "q": "Bu alanda ajans desteği veya danışmanlık ne sağlar?",
        "a": "Doğru strateji, mevzuata uygun çok dilli dijital varlık yönetimi ve uluslararası hasta adaylarının güvenini kazanan sürdürülebilir bir büyüme altyapısı sağlar."
      }
    ],
    "officialSources": [
      {
        "title": "HealthTürkiye ana sayfa",
        "url": "https://healthturkiye.gov.tr/tr/homepage"
      },
      {
        "title": "HealthTürkiye hastaneler listesi",
        "url": "https://healthturkiye.gov.tr/tr/hospitals-list"
      },
      {
        "title": "Yetkili sağlık tesisleri",
        "url": "https://shgmturizmdb.saglik.gov.tr/TR-76664/yetkili-saglik-tesisleri.html"
      }
    ],
    "internalLinks": [
      {
        "title": "Sağlık Turizmi Yapan Diş Klinikleri Nasıl Bulunur?",
        "url": "/saglik-turizmi/dis-klinikleri"
      },
      {
        "title": "Diş Sağlık Turizminde Fiyat, Tedavi ve Klinik Seçimi",
        "url": "/saglik-turizmi/dis-fiyatlari"
      }
    ]
  },
  {
    "id": "K057",
    "slug": "saglik-turizmi-dis-fiyatlari",
    "url": "/saglik-turizmi/dis-fiyatlari",
    "category": "Dental ve diş sağlık turizmi",
    "title": "Diş Sağlık Turizminde Fiyat, Tedavi ve Klinik Seçimi",
    "h1": "Diş Sağlık Turizminde Fiyat, Tedavi ve Klinik Seçimi",
    "seoTitle": "Diş Sağlık Turizminde Fiyat, Tedavi ve Klinik Seçimi | Overseas Marketing",
    "metaDesc": "Diş Sağlık Turizminde Fiyat, Tedavi ve Klinik Seçimi. diş sağlık turizmi hakkında 2026 güncel mevzuatı, süreç analizleri, resmi başvuru kriterleri ve uzman stratejileri.",
    "primaryKeyword": "diş sağlık turizmi",
    "secondaryKeywords": [
      "dental sağlık turizmi",
      "sağlık turizmi fiyat listesi",
      "sağlık turizmi yapan diş klinikleri"
    ],
    "searchIntent": "Karar araştırması",
    "funnel": "MOFU",
    "readTime": "6-8 dk okuma",
    "publishedDate": "2026",
    "author": "Overseas Medikal SEO Ekibi",
    "reviewer": "Sağlık Turizmi Mevzuat Masası",
    "quickAnswer": "Türkiye’de sağlık turizmi diş tedavisi fiyatları; tek implant için 350€ - 850€, All-on-4 tam çene implant için 3.200€ - 6.500€, zirkonyum kaplama için ise diş başına 160€ - 280€ aralığındadır. Fiyat araştırması yapan yabancı hastaya kliniğinizin yaklaşımı; yalnızca en ucuz teklifi vermek değil, cerrah yetkinliğini ve garanti kapsamını içeren şeffaf tedavi planı sunmak olmalıdır.",
    "sections": [
      {
        "heading": "Türkiye Diş Tedavisi Fiyat Aralıkları ve Avrupa Karşılaştırması",
        "subheading": "2026 Güncel Piyasa Fiyatları ve Tasarruf Oranları",
        "paragraphs": [
          "İngiltere, Almanya ve Hollanda gibi ülkelerdeki yüksek özel klinik maliyetleri ve NHS randevu bekleme süreleri, yabancı hastaların Türkiye’yi tercih etmesindeki en büyük faktördür.",
          "Türkiye’de tedavi maliyetlerinin Avrupa’ya göre %60-70 daha ekonomik olması hekim kalitesinin düşüklüğünden değil; laboratuvar, kira ve operasyonel gider farklarından kaynaklanır."
        ],
        "table": {
          "headers": [
            "Tedavi Türü",
            "Türkiye Ortalama",
            "İngiltere (UK)",
            "Almanya (DE)",
            "Ortalama Tasarruf"
          ],
          "rows": [
            [
              "Tek Dental İmplant (İsviçre/Alman Menşei)",
              "350€ - 750€",
              "1.800£ - 2.500£",
              "1.900€ - 2.800€",
              "%65 - %75"
            ],
            [
              "All-on-4 Tam Çene (Sabit Protez Dahil)",
              "3.200€ - 6.000€",
              "9.000£ - 14.000£",
              "10.000€ - 15.000€",
              "%60 - %70"
            ],
            [
              "All-on-6 Tam Çene",
              "4.200€ - 7.500€",
              "12.000£ - 18.000£",
              "13.000€ - 19.000€",
              "%65 - %70"
            ],
            [
              "Zirkonyum Kaplama (Diş Başına)",
              "160€ - 260€",
              "600£ - 900£",
              "700€ - 1.000€",
              "%70 - %75"
            ],
            [
              "Gülüş Tasarımı (E-max Veneer - 20 Diş)",
              "3.500€ - 5.500€",
              "10.000£ - 16.000£",
              "11.000€ - 17.000€",
              "%65 - %70"
            ]
          ]
        }
      },
      {
        "heading": "Diş Klinikleri İçin Fiyat Odaklı Hasta İletişim Stratejisi",
        "subheading": "Fiyat Soran Hastayı Güvenle Tedaviye Nasıl Dönüştürmeli?",
        "paragraphs": [
          "Avrupa’dan WhatsApp veya web formu ile \"How much for full mouth dental implants?\" diye soran hastaya yalnızca çıplak fiyat göndermek dönüşüm oranını düşürür.",
          "Hastanın röntgenini (panoramik X-Ray) talep etmek, hekimin ön değerlendirmesini video veya ses kaydıyla iletmek ve paket detaylarını (otel, transfer, garantili implant sertifikası) madde madde açıklamak kliniğinizi fiyat rekabetinden çıkarıp kalite rekabetine taşır."
        ],
        "bulletPoints": [
          "Marka ve Menşei Şeffaflığı: Kullanılan implantların FDA ve CE onaylı olduğunu (Straumann, Nobel, Osstem vb.) açıkça belirtin.",
          "Garanti Kartı: İmplant üreticisinin uluslararası ömür boyu garanti sertifikasını hastaya bildirin.",
          "Paket Kapsamı: Konaklama, VIP transfer ve ilaç/refakat hizmetlerini şeffafça kaleme dökün."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Diş Sağlık Turizminde Fiyat, Tedavi ve Klinik Seçimi konusunda dikkat edilmesi gereken en önemli husus nedir?",
        "a": "En önemli husus, tüm süreçlerin T.C. Sağlık Bakanlığı mevzuatına, uluslararası hasta haklarına ve etik tanıtım kurallarına tam uyumlu olarak yürütülmesidir."
      },
      {
        "q": "diş sağlık turizmi ile ilgili resmi bilgilere nereden ulaşılabilir?",
        "a": "Sağlık Turizmi Daire Başkanlığı (shgmturizmdb.saglik.gov.tr) ve Türkiye'nin resmî sağlık portalı HealthTürkiye (healthturkiye.gov.tr) üzerinden doğrulanmış verilere ulaşılabilir."
      },
      {
        "q": "Bu alanda ajans desteği veya danışmanlık ne sağlar?",
        "a": "Doğru strateji, mevzuata uygun çok dilli dijital varlık yönetimi ve uluslararası hasta adaylarının güvenini kazanan sürdürülebilir bir büyüme altyapısı sağlar."
      }
    ],
    "officialSources": [
      {
        "title": "HealthTürkiye ana sayfa",
        "url": "https://healthturkiye.gov.tr/tr/homepage"
      },
      {
        "title": "HealthTürkiye hastaneler listesi",
        "url": "https://healthturkiye.gov.tr/tr/hospitals-list"
      },
      {
        "title": "Yetkili sağlık tesisleri",
        "url": "https://shgmturizmdb.saglik.gov.tr/TR-76664/yetkili-saglik-tesisleri.html"
      }
    ],
    "internalLinks": [
      {
        "title": "Sağlık Turizmi Yapan Diş Klinikleri Nasıl Bulunur?",
        "url": "/saglik-turizmi/dis-klinikleri"
      },
      {
        "title": "Sağlık Turizminde Diş Hekimliği Hizmetleri",
        "url": "/saglik-turizmi/dis-hekimligi"
      }
    ]
  },
  {
    "id": "K058",
    "slug": "saglik-turizmi-fiyat-listesi",
    "url": "/saglik-turizmi-fiyat-listesi",
    "category": "Ajans, reklam, SEO ve web",
    "title": "Sağlık Turizmi Fiyat Listesi Nasıl Hazırlanır?",
    "h1": "Sağlık Turizmi Fiyat Listesi Nasıl Hazırlanır?",
    "seoTitle": "Sağlık Turizmi Fiyat Listesi Nasıl Hazırlanır? | Overseas Marketing",
    "metaDesc": "Sağlık Turizmi Fiyat Listesi Nasıl Hazırlanır?. sağlık turizmi fiyat listesi hakkında 2026 güncel mevzuatı, süreç analizleri, resmi başvuru kriterleri ve uzman stratejileri.",
    "primaryKeyword": "sağlık turizmi fiyat listesi",
    "secondaryKeywords": [
      "sağlık turizmi web sitesi",
      "sağlık turizmi reklam",
      "dental sağlık turizmi"
    ],
    "searchIntent": "Ticari",
    "funnel": "BOFU",
    "readTime": "6-8 dk okuma",
    "publishedDate": "2026",
    "author": "Overseas Medikal SEO Ekibi",
    "reviewer": "Sağlık Turizmi Mevzuat Masası",
    "quickAnswer": "Sağlık Turizmi Fiyat Listesi Nasıl Hazırlanır?, uluslararası sağlık turizmi sektöründe faaliyet gösteren klinik, hastane, aracı kurum ve hekimler için kritik bir konudur. Bu rehber; sağlık turizmi fiyat listesi konusundaki yasal gereklilikleri, uygulama adımlarını ve dijital hasta kazanımı dinamiklerini en güncel veriler ışığında sunar.",
    "sections": [
      {
        "heading": "Sağlık Turizmi Fiyat Listesi Nasıl Hazırlanır? Genel Bakış ve Kapsamı",
        "subheading": "2026 Mevzuat ve Pazar Standartları",
        "paragraphs": [
          "Sağlık Turizmi Fiyat Listesi Nasıl Hazırlanır?, sağlık turizmi ekosisteminde hem hizmet sunucuları (hastaneler ve klinikler) hem de hizmet arayan uluslararası hastalar açısından temel bir dinamiktir.",
          "Türkiye, sahip olduğu güçlü hekim kadrosu, modern teknolojik altyapısı ve akredite sağlık tesisleriyle sağlık turizmi fiyat listesi alanında küresel ölçekte lider destinasyonlardan biridir. Bu süreçte doğru bilgilendirme ve şeffaf hasta iletişimi esastır."
        ],
        "bulletPoints": [
          "sağlık turizmi fiyat listesi kapsamında sunulan hizmetlerin uluslararası standartlara (JCI, TEMOS, SKS) uygunluğu.",
          "Yabancı hasta adaylarının kendi ana dillerinde doğru bilgilendirilmesi ve E-E-A-T güven ilkeleri.",
          "Mevzuata uygun, kanıtsız garanti içermeyen profesyonel bilgilendirme ve şeffaf süreç yönetimi."
        ]
      },
      {
        "heading": "Süreç ve Uygulama Kriterleri",
        "paragraphs": [
          "Sağlık Turizmi Fiyat Listesi Nasıl Hazırlanır? sürecinde kurumsal başarı elde etmek için operasyonel, hukuki ve dijital pazarlama adımlarının entegre biçimde yürütülmesi gerekir."
        ],
        "table": {
          "headers": [
            "Süreç Adımı",
            "Temel Gereksinim",
            "Beklenen Çıktı"
          ],
          "rows": [
            [
              "Stratejik Planlama",
              "Hedef pazar & branş analizi",
              "Doğru hasta profili belirleme"
            ],
            [
              "Yasal Uygunluk",
              "Sağlık Bakanlığı & ilgili mevzuat",
              "Yetkili ve güvenli hizmet sunumu"
            ],
            [
              "Dijital Entegrasyon",
              "Çok dilli web & CRM altyapısı",
              "Hızlı ve nitelikli hasta karşılama"
            ],
            [
              "Hasta Deneyimi",
              "Uçtan uca refakat & takip",
              "Yüksek hasta memnuniyeti ve tavsiye"
            ]
          ]
        },
        "callout": {
          "title": "Mevzuat ve Kalite Notu",
          "text": "Sağlık turizmi kapsamındaki tüm faaliyetler T.C. Sağlık Bakanlığı Sağlık Hizmetleri Genel Müdürlüğü ve ilgili resmî yönetmelik hükümleri doğrultusunda yürütülmelidir.",
          "type": "info"
        }
      }
    ],
    "faqs": [
      {
        "q": "Sağlık Turizmi Fiyat Listesi Nasıl Hazırlanır? konusunda dikkat edilmesi gereken en önemli husus nedir?",
        "a": "En önemli husus, tüm süreçlerin T.C. Sağlık Bakanlığı mevzuatına, uluslararası hasta haklarına ve etik tanıtım kurallarına tam uyumlu olarak yürütülmesidir."
      },
      {
        "q": "sağlık turizmi fiyat listesi ile ilgili resmi bilgilere nereden ulaşılabilir?",
        "a": "Sağlık Turizmi Daire Başkanlığı (shgmturizmdb.saglik.gov.tr) ve Türkiye'nin resmî sağlık portalı HealthTürkiye (healthturkiye.gov.tr) üzerinden doğrulanmış verilere ulaşılabilir."
      },
      {
        "q": "Bu alanda ajans desteği veya danışmanlık ne sağlar?",
        "a": "Doğru strateji, mevzuata uygun çok dilli dijital varlık yönetimi ve uluslararası hasta adaylarının güvenini kazanan sürdürülebilir bir büyüme altyapısı sağlar."
      }
    ],
    "officialSources": [
      {
        "title": "Sağlık Turizmi Daire Başkanlığı",
        "url": "https://shgmturizmdb.saglik.gov.tr/"
      },
      {
        "title": "HealthTürkiye ana sayfa",
        "url": "https://healthturkiye.gov.tr/tr/homepage"
      }
    ],
    "internalLinks": [
      {
        "title": "Sağlık Turizmi Ajansı Ne İş Yapar?",
        "url": "/saglik-turizmi-ajansi"
      },
      {
        "title": "Sağlık Turizmi Reklamı Nasıl Yapılır?",
        "url": "/saglik-turizmi-reklam"
      },
      {
        "title": "Sağlık Turizmi Web Sitesi Nasıl Olmalı?",
        "url": "/saglik-turizmi-web-sitesi"
      }
    ]
  },
  {
    "id": "K059",
    "slug": "istanbul-saglik-turizmi",
    "url": "/istanbul-saglik-turizmi",
    "category": "Türkiye şehirleri",
    "title": "İstanbul Sağlık Turizmi Rehberi",
    "h1": "İstanbul Sağlık Turizmi Rehberi",
    "seoTitle": "İstanbul Sağlık Turizmi Rehberi | Overseas Marketing",
    "metaDesc": "İstanbul Sağlık Turizmi Rehberi. istanbul sağlık turizmi hakkında 2026 güncel mevzuatı, süreç analizleri, resmi başvuru kriterleri ve uzman stratejileri.",
    "primaryKeyword": "istanbul sağlık turizmi",
    "secondaryKeywords": [
      "sağlık turizmi yapan firmalar istanbul",
      "dental sağlık turizmi",
      "medikal sağlık turizmi"
    ],
    "searchIntent": "Yerel bilgi",
    "funnel": "MOFU",
    "readTime": "6-8 dk okuma",
    "publishedDate": "2026",
    "author": "Overseas Medikal SEO Ekibi",
    "reviewer": "Sağlık Turizmi Mevzuat Masası",
    "quickAnswer": "İstanbul Sağlık Turizmi Rehberi, uluslararası sağlık turizmi sektöründe faaliyet gösteren klinik, hastane, aracı kurum ve hekimler için kritik bir konudur. Bu rehber; istanbul sağlık turizmi konusundaki yasal gereklilikleri, uygulama adımlarını ve dijital hasta kazanımı dinamiklerini en güncel veriler ışığında sunar.",
    "sections": [
      {
        "heading": "İstanbul Sağlık Turizmi Rehberi Genel Bakış ve Kapsamı",
        "subheading": "2026 Mevzuat ve Pazar Standartları",
        "paragraphs": [
          "İstanbul Sağlık Turizmi Rehberi, sağlık turizmi ekosisteminde hem hizmet sunucuları (hastaneler ve klinikler) hem de hizmet arayan uluslararası hastalar açısından temel bir dinamiktir.",
          "Türkiye, sahip olduğu güçlü hekim kadrosu, modern teknolojik altyapısı ve akredite sağlık tesisleriyle istanbul sağlık turizmi alanında küresel ölçekte lider destinasyonlardan biridir. Bu süreçte doğru bilgilendirme ve şeffaf hasta iletişimi esastır."
        ],
        "bulletPoints": [
          "istanbul sağlık turizmi kapsamında sunulan hizmetlerin uluslararası standartlara (JCI, TEMOS, SKS) uygunluğu.",
          "Yabancı hasta adaylarının kendi ana dillerinde doğru bilgilendirilmesi ve E-E-A-T güven ilkeleri.",
          "Mevzuata uygun, kanıtsız garanti içermeyen profesyonel bilgilendirme ve şeffaf süreç yönetimi."
        ]
      },
      {
        "heading": "Süreç ve Uygulama Kriterleri",
        "paragraphs": [
          "İstanbul Sağlık Turizmi Rehberi sürecinde kurumsal başarı elde etmek için operasyonel, hukuki ve dijital pazarlama adımlarının entegre biçimde yürütülmesi gerekir."
        ],
        "table": {
          "headers": [
            "Süreç Adımı",
            "Temel Gereksinim",
            "Beklenen Çıktı"
          ],
          "rows": [
            [
              "Stratejik Planlama",
              "Hedef pazar & branş analizi",
              "Doğru hasta profili belirleme"
            ],
            [
              "Yasal Uygunluk",
              "Sağlık Bakanlığı & ilgili mevzuat",
              "Yetkili ve güvenli hizmet sunumu"
            ],
            [
              "Dijital Entegrasyon",
              "Çok dilli web & CRM altyapısı",
              "Hızlı ve nitelikli hasta karşılama"
            ],
            [
              "Hasta Deneyimi",
              "Uçtan uca refakat & takip",
              "Yüksek hasta memnuniyeti ve tavsiye"
            ]
          ]
        },
        "callout": {
          "title": "Mevzuat ve Kalite Notu",
          "text": "Sağlık turizmi kapsamındaki tüm faaliyetler T.C. Sağlık Bakanlığı Sağlık Hizmetleri Genel Müdürlüğü ve ilgili resmî yönetmelik hükümleri doğrultusunda yürütülmelidir.",
          "type": "info"
        }
      }
    ],
    "faqs": [
      {
        "q": "İstanbul Sağlık Turizmi Rehberi konusunda dikkat edilmesi gereken en önemli husus nedir?",
        "a": "En önemli husus, tüm süreçlerin T.C. Sağlık Bakanlığı mevzuatına, uluslararası hasta haklarına ve etik tanıtım kurallarına tam uyumlu olarak yürütülmesidir."
      },
      {
        "q": "istanbul sağlık turizmi ile ilgili resmi bilgilere nereden ulaşılabilir?",
        "a": "Sağlık Turizmi Daire Başkanlığı (shgmturizmdb.saglik.gov.tr) ve Türkiye'nin resmî sağlık portalı HealthTürkiye (healthturkiye.gov.tr) üzerinden doğrulanmış verilere ulaşılabilir."
      },
      {
        "q": "Bu alanda ajans desteği veya danışmanlık ne sağlar?",
        "a": "Doğru strateji, mevzuata uygun çok dilli dijital varlık yönetimi ve uluslararası hasta adaylarının güvenini kazanan sürdürülebilir bir büyüme altyapısı sağlar."
      }
    ],
    "officialSources": [
      {
        "title": "HealthTürkiye ana sayfa",
        "url": "https://healthturkiye.gov.tr/tr/homepage"
      },
      {
        "title": "HealthTürkiye hastaneler listesi",
        "url": "https://healthturkiye.gov.tr/tr/hospitals-list"
      },
      {
        "title": "Yetkili sağlık tesisleri",
        "url": "https://shgmturizmdb.saglik.gov.tr/TR-76664/yetkili-saglik-tesisleri.html"
      }
    ],
    "internalLinks": [
      {
        "title": "İstanbul’da Sağlık Turizmi Yapan Firmalar Nasıl Karşılaştırılır?",
        "url": "/istanbul-saglik-turizmi/firmalar"
      },
      {
        "title": "Antalya Sağlık Turizmi Rehberi",
        "url": "/antalya-saglik-turizmi"
      },
      {
        "title": "Sağlık Turizmi Antalya İçin Klinik ve Acenta Seçimi",
        "url": "/antalya-saglik-turizmi/acenta-klinik"
      }
    ]
  },
  {
    "id": "K060",
    "slug": "istanbul-saglik-turizmi-firmalar",
    "url": "/istanbul-saglik-turizmi/firmalar",
    "category": "Türkiye şehirleri",
    "title": "İstanbul’da Sağlık Turizmi Yapan Firmalar Nasıl Karşılaştırılır?",
    "h1": "İstanbul’da Sağlık Turizmi Yapan Firmalar Nasıl Karşılaştırılır?",
    "seoTitle": "İstanbul’da Sağlık Turizmi Yapan Firmalar Nasıl Karşılaştırılır? | Overseas Marketing",
    "metaDesc": "İstanbul’da Sağlık Turizmi Yapan Firmalar Nasıl Karşılaştırılır?. sağlık turizmi yapan firmalar istanbul hakkında 2026 güncel mevzuatı, süreç analizleri, resmi başvuru kriterleri ve uzman stratejileri.",
    "primaryKeyword": "sağlık turizmi yapan firmalar istanbul",
    "secondaryKeywords": [
      "istanbul sağlık turizmi",
      "sağlık turizmi firmaları",
      "sağlık turizmi yetki belgesi"
    ],
    "searchIntent": "Yerel karar",
    "funnel": "MOFU",
    "readTime": "6-8 dk okuma",
    "publishedDate": "2026",
    "author": "Overseas Medikal SEO Ekibi",
    "reviewer": "Sağlık Turizmi Mevzuat Masası",
    "quickAnswer": "İstanbul’da Sağlık Turizmi Yapan Firmalar Nasıl Karşılaştırılır?, uluslararası sağlık turizmi sektöründe faaliyet gösteren klinik, hastane, aracı kurum ve hekimler için kritik bir konudur. Bu rehber; sağlık turizmi yapan firmalar istanbul konusundaki yasal gereklilikleri, uygulama adımlarını ve dijital hasta kazanımı dinamiklerini en güncel veriler ışığında sunar.",
    "sections": [
      {
        "heading": "İstanbul’da Sağlık Turizmi Yapan Firmalar Nasıl Karşılaştırılır? Genel Bakış ve Kapsamı",
        "subheading": "2026 Mevzuat ve Pazar Standartları",
        "paragraphs": [
          "İstanbul’da Sağlık Turizmi Yapan Firmalar Nasıl Karşılaştırılır?, sağlık turizmi ekosisteminde hem hizmet sunucuları (hastaneler ve klinikler) hem de hizmet arayan uluslararası hastalar açısından temel bir dinamiktir.",
          "Türkiye, sahip olduğu güçlü hekim kadrosu, modern teknolojik altyapısı ve akredite sağlık tesisleriyle sağlık turizmi yapan firmalar istanbul alanında küresel ölçekte lider destinasyonlardan biridir. Bu süreçte doğru bilgilendirme ve şeffaf hasta iletişimi esastır."
        ],
        "bulletPoints": [
          "sağlık turizmi yapan firmalar istanbul kapsamında sunulan hizmetlerin uluslararası standartlara (JCI, TEMOS, SKS) uygunluğu.",
          "Yabancı hasta adaylarının kendi ana dillerinde doğru bilgilendirilmesi ve E-E-A-T güven ilkeleri.",
          "Mevzuata uygun, kanıtsız garanti içermeyen profesyonel bilgilendirme ve şeffaf süreç yönetimi."
        ]
      },
      {
        "heading": "Süreç ve Uygulama Kriterleri",
        "paragraphs": [
          "İstanbul’da Sağlık Turizmi Yapan Firmalar Nasıl Karşılaştırılır? sürecinde kurumsal başarı elde etmek için operasyonel, hukuki ve dijital pazarlama adımlarının entegre biçimde yürütülmesi gerekir."
        ],
        "table": {
          "headers": [
            "Süreç Adımı",
            "Temel Gereksinim",
            "Beklenen Çıktı"
          ],
          "rows": [
            [
              "Stratejik Planlama",
              "Hedef pazar & branş analizi",
              "Doğru hasta profili belirleme"
            ],
            [
              "Yasal Uygunluk",
              "Sağlık Bakanlığı & ilgili mevzuat",
              "Yetkili ve güvenli hizmet sunumu"
            ],
            [
              "Dijital Entegrasyon",
              "Çok dilli web & CRM altyapısı",
              "Hızlı ve nitelikli hasta karşılama"
            ],
            [
              "Hasta Deneyimi",
              "Uçtan uca refakat & takip",
              "Yüksek hasta memnuniyeti ve tavsiye"
            ]
          ]
        },
        "callout": {
          "title": "Mevzuat ve Kalite Notu",
          "text": "Sağlık turizmi kapsamındaki tüm faaliyetler T.C. Sağlık Bakanlığı Sağlık Hizmetleri Genel Müdürlüğü ve ilgili resmî yönetmelik hükümleri doğrultusunda yürütülmelidir.",
          "type": "info"
        }
      }
    ],
    "faqs": [
      {
        "q": "İstanbul’da Sağlık Turizmi Yapan Firmalar Nasıl Karşılaştırılır? konusunda dikkat edilmesi gereken en önemli husus nedir?",
        "a": "En önemli husus, tüm süreçlerin T.C. Sağlık Bakanlığı mevzuatına, uluslararası hasta haklarına ve etik tanıtım kurallarına tam uyumlu olarak yürütülmesidir."
      },
      {
        "q": "sağlık turizmi yapan firmalar istanbul ile ilgili resmi bilgilere nereden ulaşılabilir?",
        "a": "Sağlık Turizmi Daire Başkanlığı (shgmturizmdb.saglik.gov.tr) ve Türkiye'nin resmî sağlık portalı HealthTürkiye (healthturkiye.gov.tr) üzerinden doğrulanmış verilere ulaşılabilir."
      },
      {
        "q": "Bu alanda ajans desteği veya danışmanlık ne sağlar?",
        "a": "Doğru strateji, mevzuata uygun çok dilli dijital varlık yönetimi ve uluslararası hasta adaylarının güvenini kazanan sürdürülebilir bir büyüme altyapısı sağlar."
      }
    ],
    "officialSources": [
      {
        "title": "HealthTürkiye ana sayfa",
        "url": "https://healthturkiye.gov.tr/tr/homepage"
      },
      {
        "title": "HealthTürkiye hastaneler listesi",
        "url": "https://healthturkiye.gov.tr/tr/hospitals-list"
      },
      {
        "title": "Yetkili sağlık tesisleri",
        "url": "https://shgmturizmdb.saglik.gov.tr/TR-76664/yetkili-saglik-tesisleri.html"
      }
    ],
    "internalLinks": [
      {
        "title": "İstanbul Sağlık Turizmi Rehberi",
        "url": "/istanbul-saglik-turizmi"
      },
      {
        "title": "Antalya Sağlık Turizmi Rehberi",
        "url": "/antalya-saglik-turizmi"
      },
      {
        "title": "Sağlık Turizmi Antalya İçin Klinik ve Acenta Seçimi",
        "url": "/antalya-saglik-turizmi/acenta-klinik"
      }
    ]
  },
  {
    "id": "K061",
    "slug": "antalya-saglik-turizmi",
    "url": "/antalya-saglik-turizmi",
    "category": "Bölgesel Strateji",
    "title": "Antalya Sağlık Turizmi: Branşlar, Hedef Pazarlar ve Dijital Büyüme",
    "h1": "Antalya Sağlık Turizmi: Branşlar, Hedef Pazarlar ve Dijital Büyüme",
    "seoTitle": "Antalya Sağlık Turizmi 2026 | Branşlar ve Büyüme Rehberi | Overseas",
    "metaDesc": "Antalya sağlık turizmi rehberi: Dental turizm, saç ekimi ve estetik klinikleri, İngiltere ve Avrupa hasta pazarları, çok dilli SEO, web sitesi ve ajans ayrımı.",
    "primaryKeyword": "antalya sağlık turizmi",
    "secondaryKeywords": [
      "sağlık turizmi antalya",
      "antalya dental turizm",
      "antalya sağlık klinikleri",
      "antalya sağlık turizmi pazarı"
    ],
    "searchIntent": "Bölgesel Ekosistem ve B2B",
    "funnel": "MOFU",
    "readTime": "11 dk okuma",
    "publishedDate": "19 Ekim 2026",
    "author": "Overseas Marketing Antalya Masası",
    "reviewer": "Bölgesel Büyüme Masası",
    "quickAnswer": "Antalya sağlık turizmi; güçlü uluslararası havalimanı uçuş hatları, yüksek kaliteli butik diş klinikleri, saç ekimi merkezleri ve tatil+tedavi konseptiyle Avrupa'nın en popüler medikal turizm merkezlerinden biridir. Özellikle İngiltere, Almanya ve Rusya pazarlarından gelen hastalar için diş implantı, all-on-4 ve estetik cerrahide lider konumdadır.",
    "sections": [
      {
        "heading": "Antalya'nın Sağlık Turizmindeki Stratejik Konumu",
        "paragraphs": [
          "Antalya Havalimanı’nın Avrupa'nın yüzlerce şehrine direkt uçuş imkanı sunması, şehri sağlık turizminde benzersiz bir avantaja kavuşturmuştur.",
          "Hastalar yalnızca tedavi olmaya değil; Akdeniz ikliminde stres atmaya, 5 yıldızlı otellerde dinlenmeye ve tedavi sonrası iyileşme sürecini tatil konforunda geçirmeye gelmektedir."
        ]
      },
      {
        "heading": "Öne Çıkan Branşlar: Dental Turizm ve Estetik Cerrahi",
        "paragraphs": [
          "Dental Turizm (Diş): Antalya dental turizmde dünya markasıdır. All-on-4, All-on-6, zirkonyum kaplama ve Hollywood Smile tedavilerinde İngiltere hastaları için 1 numaralı tercihtir.",
          "Saç Ekimi ve Estetik: İklim avantajı ve konaklama paketleriyle kombine edilen saç ekimi ve rinoplasti operasyonları şehrin diğer güçlü lokomotifleridir."
        ]
      },
      {
        "heading": "Antalya Klinikleri İçin Çok Dilli Web, SEO ve CRM",
        "paragraphs": [
          "Antalya'daki yüzlerce klinik arasında sıyrılmak için yerel rekabet stratejisi kurulmalıdır. Çok dilli web sitesi, hızlı açılan mobil sayfalar ve WhatsApp üzerinden İngilizce/Almanca anlık yanıt veren CRM sistemleri dönüşüm oranını ikiye katlar."
        ]
      },
      {
        "heading": "Ajans, Acente ve Klinik Rollerinin Ayrımı",
        "paragraphs": [
          "Antalya'da başarı için roller net ayrılmalıdır: Klinik tıbbi hizmeti sunar; aracı acente otel ve transferi organize eder; Overseas Marketing gibi dijital reklam ajansları ise kliniğin uluslararası hasta kazanım sistemini kurar. Overseas kendisi acente değildir."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Antalya sağlık turizmi yapan klinikler nasıl doğrulanır?",
        "a": "Sağlık Bakanlığı'nın HealthTürkiye resmî portalından kliniğin ruhsatı ve EK-3/A yetki belgesi sorgulanabilir."
      },
      {
        "q": "Antalya diş klinikleri için en verimli hedef pazar neresidir?",
        "a": "Doğrudan uçuş yoğunluğu ve NHS tedavi maliyetleri nedeniyle İngiltere (UK) açık ara en verimli pazardır; onu Almanya ve İrlanda izler."
      }
    ],
    "officialSources": [
      {
        "title": "Antalya İl Sağlık Müdürlüğü Sağlık Turizmi Birimi",
        "url": "https://antalyaism.saglik.gov.tr/"
      },
      {
        "title": "HealthTürkiye Onaylı Antalya Sağlık Tesisleri",
        "url": "https://healthturkiye.gov.tr/"
      }
    ],
    "internalLinks": [
      {
        "title": "Antalya Sağlık Turizmi Reklam Ajansı (Hizmet)",
        "url": "/antalya-saglik-turizmi-reklam-ajansi"
      },
      {
        "title": "Antalya Sağlık Turizmi Acentaları Rehberi",
        "url": "/antalya-saglik-turizmi/acentalari"
      },
      {
        "title": "Antalya Sağlık Turizmi Danışmanlığı",
        "url": "/blog/antalya-saglik-turizmi-danismanligi"
      },
      {
        "title": "Antalya Sağlık Turizmi Web Sitesi Tasarımı",
        "url": "/blog/antalya-saglik-turizmi-web-sitesi"
      },
      {
        "title": "Sağlık Turizmi Pazarlaması 2026",
        "url": "/blog/saglik-turizmi-pazarlamasi-nasil-yapilir"
      }
    ]
  },
  {
    "id": "K062",
    "slug": "antalya-saglik-turizmi-acenta-klinik",
    "url": "/antalya-saglik-turizmi/acenta-klinik",
    "category": "Türkiye şehirleri",
    "title": "Sağlık Turizmi Antalya İçin Klinik ve Acenta Seçimi",
    "h1": "Sağlık Turizmi Antalya İçin Klinik ve Acenta Seçimi",
    "seoTitle": "Sağlık Turizmi Antalya İçin Klinik ve Acenta Seçimi | Overseas Marketing",
    "metaDesc": "Sağlık Turizmi Antalya İçin Klinik ve Acenta Seçimi. sağlık turizmi antalya hakkında 2026 güncel mevzuatı, süreç analizleri, resmi başvuru kriterleri ve uzman stratejileri.",
    "primaryKeyword": "sağlık turizmi antalya",
    "secondaryKeywords": [
      "antalya sağlık turizmi",
      "antalya sağlık turizmi acentaları",
      "sağlık turizmi acentaları"
    ],
    "searchIntent": "Yerel karar",
    "funnel": "MOFU",
    "readTime": "6-8 dk okuma",
    "publishedDate": "2026",
    "author": "Overseas Medikal SEO Ekibi",
    "reviewer": "Sağlık Turizmi Mevzuat Masası",
    "quickAnswer": "Sağlık Turizmi Antalya İçin Klinik ve Acenta Seçimi, uluslararası sağlık turizmi sektöründe faaliyet gösteren klinik, hastane, aracı kurum ve hekimler için kritik bir konudur. Bu rehber; sağlık turizmi antalya konusundaki yasal gereklilikleri, uygulama adımlarını ve dijital hasta kazanımı dinamiklerini en güncel veriler ışığında sunar.",
    "sections": [
      {
        "heading": "Sağlık Turizmi Antalya İçin Klinik ve Acenta Seçimi Genel Bakış ve Kapsamı",
        "subheading": "2026 Mevzuat ve Pazar Standartları",
        "paragraphs": [
          "Sağlık Turizmi Antalya İçin Klinik ve Acenta Seçimi, sağlık turizmi ekosisteminde hem hizmet sunucuları (hastaneler ve klinikler) hem de hizmet arayan uluslararası hastalar açısından temel bir dinamiktir.",
          "Türkiye, sahip olduğu güçlü hekim kadrosu, modern teknolojik altyapısı ve akredite sağlık tesisleriyle sağlık turizmi antalya alanında küresel ölçekte lider destinasyonlardan biridir. Bu süreçte doğru bilgilendirme ve şeffaf hasta iletişimi esastır."
        ],
        "bulletPoints": [
          "sağlık turizmi antalya kapsamında sunulan hizmetlerin uluslararası standartlara (JCI, TEMOS, SKS) uygunluğu.",
          "Yabancı hasta adaylarının kendi ana dillerinde doğru bilgilendirilmesi ve E-E-A-T güven ilkeleri.",
          "Mevzuata uygun, kanıtsız garanti içermeyen profesyonel bilgilendirme ve şeffaf süreç yönetimi."
        ]
      },
      {
        "heading": "Süreç ve Uygulama Kriterleri",
        "paragraphs": [
          "Sağlık Turizmi Antalya İçin Klinik ve Acenta Seçimi sürecinde kurumsal başarı elde etmek için operasyonel, hukuki ve dijital pazarlama adımlarının entegre biçimde yürütülmesi gerekir."
        ],
        "table": {
          "headers": [
            "Süreç Adımı",
            "Temel Gereksinim",
            "Beklenen Çıktı"
          ],
          "rows": [
            [
              "Stratejik Planlama",
              "Hedef pazar & branş analizi",
              "Doğru hasta profili belirleme"
            ],
            [
              "Yasal Uygunluk",
              "Sağlık Bakanlığı & ilgili mevzuat",
              "Yetkili ve güvenli hizmet sunumu"
            ],
            [
              "Dijital Entegrasyon",
              "Çok dilli web & CRM altyapısı",
              "Hızlı ve nitelikli hasta karşılama"
            ],
            [
              "Hasta Deneyimi",
              "Uçtan uca refakat & takip",
              "Yüksek hasta memnuniyeti ve tavsiye"
            ]
          ]
        },
        "callout": {
          "title": "Mevzuat ve Kalite Notu",
          "text": "Sağlık turizmi kapsamındaki tüm faaliyetler T.C. Sağlık Bakanlığı Sağlık Hizmetleri Genel Müdürlüğü ve ilgili resmî yönetmelik hükümleri doğrultusunda yürütülmelidir.",
          "type": "info"
        }
      }
    ],
    "faqs": [
      {
        "q": "Sağlık Turizmi Antalya İçin Klinik ve Acenta Seçimi konusunda dikkat edilmesi gereken en önemli husus nedir?",
        "a": "En önemli husus, tüm süreçlerin T.C. Sağlık Bakanlığı mevzuatına, uluslararası hasta haklarına ve etik tanıtım kurallarına tam uyumlu olarak yürütülmesidir."
      },
      {
        "q": "sağlık turizmi antalya ile ilgili resmi bilgilere nereden ulaşılabilir?",
        "a": "Sağlık Turizmi Daire Başkanlığı (shgmturizmdb.saglik.gov.tr) ve Türkiye'nin resmî sağlık portalı HealthTürkiye (healthturkiye.gov.tr) üzerinden doğrulanmış verilere ulaşılabilir."
      },
      {
        "q": "Bu alanda ajans desteği veya danışmanlık ne sağlar?",
        "a": "Doğru strateji, mevzuata uygun çok dilli dijital varlık yönetimi ve uluslararası hasta adaylarının güvenini kazanan sürdürülebilir bir büyüme altyapısı sağlar."
      }
    ],
    "officialSources": [
      {
        "title": "HealthTürkiye ana sayfa",
        "url": "https://healthturkiye.gov.tr/tr/homepage"
      },
      {
        "title": "HealthTürkiye hastaneler listesi",
        "url": "https://healthturkiye.gov.tr/tr/hospitals-list"
      },
      {
        "title": "Yetkili sağlık tesisleri",
        "url": "https://shgmturizmdb.saglik.gov.tr/TR-76664/yetkili-saglik-tesisleri.html"
      }
    ],
    "internalLinks": [
      {
        "title": "İstanbul Sağlık Turizmi Rehberi",
        "url": "/istanbul-saglik-turizmi"
      },
      {
        "title": "İstanbul’da Sağlık Turizmi Yapan Firmalar Nasıl Karşılaştırılır?",
        "url": "/istanbul-saglik-turizmi/firmalar"
      },
      {
        "title": "Antalya Sağlık Turizmi Rehberi",
        "url": "/antalya-saglik-turizmi"
      }
    ]
  },
  {
    "id": "K063",
    "slug": "acentalari",
    "url": "/antalya-saglik-turizmi/acentalari",
    "category": "Acenta & Doğrulama",
    "title": "Antalya Sağlık Turizmi Acentaları: Yetki Kontrolü ve Doğru Seçim",
    "h1": "Antalya Sağlık Turizmi Acentaları: Yetki Kontrolü ve Doğru Seçim",
    "seoTitle": "Antalya Sağlık Turizmi Acentaları 2026 | Yetki Kontrolü | Overseas",
    "metaDesc": "Antalya sağlık turizmi acentaları yetki kontrolü nasıl yapılır? USHAŞ onaylı yetkili aracı kuruluşlar listesi, TÜRSAB sicil sorgulama ve klinik işbirliği kriterleri.",
    "primaryKeyword": "antalya sağlık turizmi acentaları",
    "secondaryKeywords": [
      "sağlık turizmi acentaları antalya",
      "antalya yetkili sağlık turizmi aracı kuruluşları",
      "antalya tursab acentalari"
    ],
    "searchIntent": "Liste ve Doğrulama Niyeti",
    "funnel": "MOFU",
    "readTime": "9 dk okuma",
    "publishedDate": "19 Ekim 2026",
    "author": "Overseas Marketing Araştırma Masası",
    "reviewer": "Acente Uyum Masası",
    "quickAnswer": "Antalya'da faaliyet gösteren sağlık turizmi acentaları; Kültür ve Turizm Bakanlığı A grubu seyahat acentesi belgesine ve T.C. Sağlık Bakanlığı / USHAŞ Uluslararası Sağlık Turizmi Aracı Kuruluş Yetki Belgesi'ne sahip tüzel kuruluşlardır. Bir acentanın yetkili olup olmadığı HealthTürkiye ve TÜRSAB resmî sorgulama ekranlarından doğrulanabilir.",
    "sections": [
      {
        "heading": "Antalya'da Acenta Araştırırken Nelere Dikkat Edilmelidir?",
        "paragraphs": [
          "Antalya'da yabancı hasta operasyonu yürüten aracı kuruluşlarla çalışmak isteyen kliniklerin ve hastaların ilk kontrol etmesi gereken unsur yasal yetki belgeleridir.",
          "Yetkisiz çalışan 'çantacı' veya merdiven altı komisyoncularla çalışmak, 2025 yönetmeliği uyarınca sağlık tesisinin de yetki belgesinin askıya alınmasına yol açabilir."
        ]
      },
      {
        "heading": "Resmî Yetki Doğrulaması Nasıl Yapılır?",
        "paragraphs": [
          "1. Adım: Acentanın TÜRSAB sicil numarası üzerinden www.tursab.org.tr adresinden A Grubu Seyahat Acentesi İşletme Belgesi kontrol edilir.",
          "2. Adım: HealthTürkiye portalından (healthturkiye.gov.tr) aracı kuruluş yetki belgesi numarası sorgulanır.",
          "3. Adım: Acentanın tescilli şirket unvanı ile anlaşma yapılacak sözleşmedeki unvanın birebir aynı olduğu teyit edilir."
        ]
      },
      {
        "heading": "Klinikler İçin Aracı Kuruluş İş Birliği Değerlendirme Kriterleri",
        "paragraphs": [
          "Bir klinikle acenta arasında başarılı bir ortaklık kurulması için: Şeffaf hasta bilgilendirmesi, gerçekçi tedavi bütçeleri, 7/24 çağrı desteği ve profesyonel yabancı dil tercüme kapasitesi aranmalıdır."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Overseas Marketing bir sağlık turizmi acentası mıdır?",
        "a": "Hayır. Overseas Marketing bir seyahat acentası veya sağlık aracı kuruluşu değildir. Yetkili klinik ve acentelere dijital pazarlama, reklam yönetimi, SEO ve CRM danışmanlığı verir."
      },
      {
        "q": "Yetki belgesiz acentayla çalışan kliniğe ceza verilir mi?",
        "a": "Evet. 2025 yönetmeliği uyarınca yetkisiz aracı kuruluşlarla anlaşma yapan sağlık tesislerine ağır idari para cezası ve faaliyet durdurma cezası uygulanır."
      }
    ],
    "officialSources": [
      {
        "title": "HealthTürkiye Yetkili Aracı Kuruluşlar Listesi",
        "url": "https://healthturkiye.gov.tr/certificated-health-service-providers"
      },
      {
        "title": "TÜRSAB Acenta Arama Ekranı",
        "url": "https://www.tursab.org.tr/"
      }
    ],
    "internalLinks": [
      {
        "title": "Antalya Sağlık Turizmi Ekosistemi",
        "url": "/antalya-saglik-turizmi"
      },
      {
        "title": "Türkiye'de Sağlık Turizmi Yapan Acentalar",
        "url": "/blog/turkiyede-saglik-turizmi-yapan-acentalar"
      },
      {
        "title": "Aracı Kuruluş Yetki Belgesi Şartları",
        "url": "/blog/saglik-turizmi-araci-kurulus-yetki-belgesi"
      },
      {
        "title": "Aracı Kuruluşlar İçin Büyüme Ajansı",
        "url": "/saglik-turizmi-araci-kurulus-pazarlama"
      },
      {
        "title": "Antalya Sağlık Turizmi Reklam Ajansı",
        "url": "/antalya-saglik-turizmi-reklam-ajansi"
      }
    ]
  },
  {
    "id": "K064",
    "slug": "antalya-saglik-turizmi-fuari",
    "url": "/antalya-saglik-turizmi-fuari",
    "category": "Türkiye şehirleri",
    "title": "Antalya Sağlık Turizmi Fuarları ve Sektör Etkinlikleri",
    "h1": "Antalya Sağlık Turizmi Fuarları ve Sektör Etkinlikleri",
    "seoTitle": "Antalya Sağlık Turizmi Fuarları ve Sektör Etkinlikleri | Overseas Marketing",
    "metaDesc": "Antalya Sağlık Turizmi Fuarları ve Sektör Etkinlikleri. antalya sağlık turizmi fuarı hakkında 2026 güncel mevzuatı, süreç analizleri, resmi başvuru kriterleri ve uzman stratejileri.",
    "primaryKeyword": "antalya sağlık turizmi fuarı",
    "secondaryKeywords": [
      "antalya sağlık turizmi",
      "sağlık turizmi fuarı",
      "sağlık turizmi teşvikleri"
    ],
    "searchIntent": "Etkinlik araştırması",
    "funnel": "TOFU",
    "readTime": "6-8 dk okuma",
    "publishedDate": "2026",
    "author": "Overseas Medikal SEO Ekibi",
    "reviewer": "Sağlık Turizmi Mevzuat Masası",
    "quickAnswer": "Antalya Sağlık Turizmi Fuarları ve Sektör Etkinlikleri, uluslararası sağlık turizmi sektöründe faaliyet gösteren klinik, hastane, aracı kurum ve hekimler için kritik bir konudur. Bu rehber; antalya sağlık turizmi fuarı konusundaki yasal gereklilikleri, uygulama adımlarını ve dijital hasta kazanımı dinamiklerini en güncel veriler ışığında sunar.",
    "sections": [
      {
        "heading": "Antalya Sağlık Turizmi Fuarları ve Sektör Etkinlikleri Genel Bakış ve Kapsamı",
        "subheading": "2026 Mevzuat ve Pazar Standartları",
        "paragraphs": [
          "Antalya Sağlık Turizmi Fuarları ve Sektör Etkinlikleri, sağlık turizmi ekosisteminde hem hizmet sunucuları (hastaneler ve klinikler) hem de hizmet arayan uluslararası hastalar açısından temel bir dinamiktir.",
          "Türkiye, sahip olduğu güçlü hekim kadrosu, modern teknolojik altyapısı ve akredite sağlık tesisleriyle antalya sağlık turizmi fuarı alanında küresel ölçekte lider destinasyonlardan biridir. Bu süreçte doğru bilgilendirme ve şeffaf hasta iletişimi esastır."
        ],
        "bulletPoints": [
          "antalya sağlık turizmi fuarı kapsamında sunulan hizmetlerin uluslararası standartlara (JCI, TEMOS, SKS) uygunluğu.",
          "Yabancı hasta adaylarının kendi ana dillerinde doğru bilgilendirilmesi ve E-E-A-T güven ilkeleri.",
          "Mevzuata uygun, kanıtsız garanti içermeyen profesyonel bilgilendirme ve şeffaf süreç yönetimi."
        ]
      },
      {
        "heading": "Süreç ve Uygulama Kriterleri",
        "paragraphs": [
          "Antalya Sağlık Turizmi Fuarları ve Sektör Etkinlikleri sürecinde kurumsal başarı elde etmek için operasyonel, hukuki ve dijital pazarlama adımlarının entegre biçimde yürütülmesi gerekir."
        ],
        "table": {
          "headers": [
            "Süreç Adımı",
            "Temel Gereksinim",
            "Beklenen Çıktı"
          ],
          "rows": [
            [
              "Stratejik Planlama",
              "Hedef pazar & branş analizi",
              "Doğru hasta profili belirleme"
            ],
            [
              "Yasal Uygunluk",
              "Sağlık Bakanlığı & ilgili mevzuat",
              "Yetkili ve güvenli hizmet sunumu"
            ],
            [
              "Dijital Entegrasyon",
              "Çok dilli web & CRM altyapısı",
              "Hızlı ve nitelikli hasta karşılama"
            ],
            [
              "Hasta Deneyimi",
              "Uçtan uca refakat & takip",
              "Yüksek hasta memnuniyeti ve tavsiye"
            ]
          ]
        },
        "callout": {
          "title": "Mevzuat ve Kalite Notu",
          "text": "Sağlık turizmi kapsamındaki tüm faaliyetler T.C. Sağlık Bakanlığı Sağlık Hizmetleri Genel Müdürlüğü ve ilgili resmî yönetmelik hükümleri doğrultusunda yürütülmelidir.",
          "type": "info"
        }
      }
    ],
    "faqs": [
      {
        "q": "Antalya Sağlık Turizmi Fuarları ve Sektör Etkinlikleri konusunda dikkat edilmesi gereken en önemli husus nedir?",
        "a": "En önemli husus, tüm süreçlerin T.C. Sağlık Bakanlığı mevzuatına, uluslararası hasta haklarına ve etik tanıtım kurallarına tam uyumlu olarak yürütülmesidir."
      },
      {
        "q": "antalya sağlık turizmi fuarı ile ilgili resmi bilgilere nereden ulaşılabilir?",
        "a": "Sağlık Turizmi Daire Başkanlığı (shgmturizmdb.saglik.gov.tr) ve Türkiye'nin resmî sağlık portalı HealthTürkiye (healthturkiye.gov.tr) üzerinden doğrulanmış verilere ulaşılabilir."
      },
      {
        "q": "Bu alanda ajans desteği veya danışmanlık ne sağlar?",
        "a": "Doğru strateji, mevzuata uygun çok dilli dijital varlık yönetimi ve uluslararası hasta adaylarının güvenini kazanan sürdürülebilir bir büyüme altyapısı sağlar."
      }
    ],
    "officialSources": [
      {
        "title": "HealthTürkiye ana sayfa",
        "url": "https://healthturkiye.gov.tr/tr/homepage"
      },
      {
        "title": "HealthTürkiye hastaneler listesi",
        "url": "https://healthturkiye.gov.tr/tr/hospitals-list"
      },
      {
        "title": "Yetkili sağlık tesisleri",
        "url": "https://shgmturizmdb.saglik.gov.tr/TR-76664/yetkili-saglik-tesisleri.html"
      }
    ],
    "internalLinks": [
      {
        "title": "İstanbul Sağlık Turizmi Rehberi",
        "url": "/istanbul-saglik-turizmi"
      },
      {
        "title": "İstanbul’da Sağlık Turizmi Yapan Firmalar Nasıl Karşılaştırılır?",
        "url": "/istanbul-saglik-turizmi/firmalar"
      },
      {
        "title": "Antalya Sağlık Turizmi Rehberi",
        "url": "/antalya-saglik-turizmi"
      }
    ]
  },
  {
    "id": "K065",
    "slug": "ankara-saglik-turizmi",
    "url": "/ankara-saglik-turizmi",
    "category": "Türkiye şehirleri",
    "title": "Ankara Sağlık Turizmi Rehberi",
    "h1": "Ankara Sağlık Turizmi Rehberi",
    "seoTitle": "Ankara Sağlık Turizmi Rehberi | Overseas Marketing",
    "metaDesc": "Ankara Sağlık Turizmi Rehberi. ankara sağlık turizmi hakkında 2026 güncel mevzuatı, süreç analizleri, resmi başvuru kriterleri ve uzman stratejileri.",
    "primaryKeyword": "ankara sağlık turizmi",
    "secondaryKeywords": [
      "medikal sağlık turizmi",
      "sağlık turizmi firmaları",
      "sağlık turizmi web sitesi"
    ],
    "searchIntent": "Yerel bilgi",
    "funnel": "MOFU",
    "readTime": "6-8 dk okuma",
    "publishedDate": "2026",
    "author": "Overseas Medikal SEO Ekibi",
    "reviewer": "Sağlık Turizmi Mevzuat Masası",
    "quickAnswer": "Ankara Sağlık Turizmi Rehberi, uluslararası sağlık turizmi sektöründe faaliyet gösteren klinik, hastane, aracı kurum ve hekimler için kritik bir konudur. Bu rehber; ankara sağlık turizmi konusundaki yasal gereklilikleri, uygulama adımlarını ve dijital hasta kazanımı dinamiklerini en güncel veriler ışığında sunar.",
    "sections": [
      {
        "heading": "Ankara Sağlık Turizmi Rehberi Genel Bakış ve Kapsamı",
        "subheading": "2026 Mevzuat ve Pazar Standartları",
        "paragraphs": [
          "Ankara Sağlık Turizmi Rehberi, sağlık turizmi ekosisteminde hem hizmet sunucuları (hastaneler ve klinikler) hem de hizmet arayan uluslararası hastalar açısından temel bir dinamiktir.",
          "Türkiye, sahip olduğu güçlü hekim kadrosu, modern teknolojik altyapısı ve akredite sağlık tesisleriyle ankara sağlık turizmi alanında küresel ölçekte lider destinasyonlardan biridir. Bu süreçte doğru bilgilendirme ve şeffaf hasta iletişimi esastır."
        ],
        "bulletPoints": [
          "ankara sağlık turizmi kapsamında sunulan hizmetlerin uluslararası standartlara (JCI, TEMOS, SKS) uygunluğu.",
          "Yabancı hasta adaylarının kendi ana dillerinde doğru bilgilendirilmesi ve E-E-A-T güven ilkeleri.",
          "Mevzuata uygun, kanıtsız garanti içermeyen profesyonel bilgilendirme ve şeffaf süreç yönetimi."
        ]
      },
      {
        "heading": "Süreç ve Uygulama Kriterleri",
        "paragraphs": [
          "Ankara Sağlık Turizmi Rehberi sürecinde kurumsal başarı elde etmek için operasyonel, hukuki ve dijital pazarlama adımlarının entegre biçimde yürütülmesi gerekir."
        ],
        "table": {
          "headers": [
            "Süreç Adımı",
            "Temel Gereksinim",
            "Beklenen Çıktı"
          ],
          "rows": [
            [
              "Stratejik Planlama",
              "Hedef pazar & branş analizi",
              "Doğru hasta profili belirleme"
            ],
            [
              "Yasal Uygunluk",
              "Sağlık Bakanlığı & ilgili mevzuat",
              "Yetkili ve güvenli hizmet sunumu"
            ],
            [
              "Dijital Entegrasyon",
              "Çok dilli web & CRM altyapısı",
              "Hızlı ve nitelikli hasta karşılama"
            ],
            [
              "Hasta Deneyimi",
              "Uçtan uca refakat & takip",
              "Yüksek hasta memnuniyeti ve tavsiye"
            ]
          ]
        },
        "callout": {
          "title": "Mevzuat ve Kalite Notu",
          "text": "Sağlık turizmi kapsamındaki tüm faaliyetler T.C. Sağlık Bakanlığı Sağlık Hizmetleri Genel Müdürlüğü ve ilgili resmî yönetmelik hükümleri doğrultusunda yürütülmelidir.",
          "type": "info"
        }
      }
    ],
    "faqs": [
      {
        "q": "Ankara Sağlık Turizmi Rehberi konusunda dikkat edilmesi gereken en önemli husus nedir?",
        "a": "En önemli husus, tüm süreçlerin T.C. Sağlık Bakanlığı mevzuatına, uluslararası hasta haklarına ve etik tanıtım kurallarına tam uyumlu olarak yürütülmesidir."
      },
      {
        "q": "ankara sağlık turizmi ile ilgili resmi bilgilere nereden ulaşılabilir?",
        "a": "Sağlık Turizmi Daire Başkanlığı (shgmturizmdb.saglik.gov.tr) ve Türkiye'nin resmî sağlık portalı HealthTürkiye (healthturkiye.gov.tr) üzerinden doğrulanmış verilere ulaşılabilir."
      },
      {
        "q": "Bu alanda ajans desteği veya danışmanlık ne sağlar?",
        "a": "Doğru strateji, mevzuata uygun çok dilli dijital varlık yönetimi ve uluslararası hasta adaylarının güvenini kazanan sürdürülebilir bir büyüme altyapısı sağlar."
      }
    ],
    "officialSources": [
      {
        "title": "HealthTürkiye ana sayfa",
        "url": "https://healthturkiye.gov.tr/tr/homepage"
      },
      {
        "title": "HealthTürkiye hastaneler listesi",
        "url": "https://healthturkiye.gov.tr/tr/hospitals-list"
      },
      {
        "title": "Yetkili sağlık tesisleri",
        "url": "https://shgmturizmdb.saglik.gov.tr/TR-76664/yetkili-saglik-tesisleri.html"
      }
    ],
    "internalLinks": [
      {
        "title": "İstanbul Sağlık Turizmi Rehberi",
        "url": "/istanbul-saglik-turizmi"
      },
      {
        "title": "İstanbul’da Sağlık Turizmi Yapan Firmalar Nasıl Karşılaştırılır?",
        "url": "/istanbul-saglik-turizmi/firmalar"
      },
      {
        "title": "Antalya Sağlık Turizmi Rehberi",
        "url": "/antalya-saglik-turizmi"
      }
    ]
  },
  {
    "id": "K066",
    "slug": "bursa-saglik-turizmi",
    "url": "/bursa-saglik-turizmi",
    "category": "Türkiye şehirleri",
    "title": "Bursa Sağlık Turizmi Rehberi",
    "h1": "Bursa Sağlık Turizmi Rehberi",
    "seoTitle": "Bursa Sağlık Turizmi Rehberi | Overseas Marketing",
    "metaDesc": "Bursa Sağlık Turizmi Rehberi. bursa sağlık turizmi hakkında 2026 güncel mevzuatı, süreç analizleri, resmi başvuru kriterleri ve uzman stratejileri.",
    "primaryKeyword": "bursa sağlık turizmi",
    "secondaryKeywords": [
      "bursa sağlık turizmi derneği",
      "sağlık turizmi ve termal turizm",
      "medikal sağlık turizmi"
    ],
    "searchIntent": "Yerel bilgi",
    "funnel": "MOFU",
    "readTime": "6-8 dk okuma",
    "publishedDate": "2026",
    "author": "Overseas Medikal SEO Ekibi",
    "reviewer": "Sağlık Turizmi Mevzuat Masası",
    "quickAnswer": "Bursa Sağlık Turizmi Rehberi, uluslararası sağlık turizmi sektöründe faaliyet gösteren klinik, hastane, aracı kurum ve hekimler için kritik bir konudur. Bu rehber; bursa sağlık turizmi konusundaki yasal gereklilikleri, uygulama adımlarını ve dijital hasta kazanımı dinamiklerini en güncel veriler ışığında sunar.",
    "sections": [
      {
        "heading": "Bursa Sağlık Turizmi Rehberi Genel Bakış ve Kapsamı",
        "subheading": "2026 Mevzuat ve Pazar Standartları",
        "paragraphs": [
          "Bursa Sağlık Turizmi Rehberi, sağlık turizmi ekosisteminde hem hizmet sunucuları (hastaneler ve klinikler) hem de hizmet arayan uluslararası hastalar açısından temel bir dinamiktir.",
          "Türkiye, sahip olduğu güçlü hekim kadrosu, modern teknolojik altyapısı ve akredite sağlık tesisleriyle bursa sağlık turizmi alanında küresel ölçekte lider destinasyonlardan biridir. Bu süreçte doğru bilgilendirme ve şeffaf hasta iletişimi esastır."
        ],
        "bulletPoints": [
          "bursa sağlık turizmi kapsamında sunulan hizmetlerin uluslararası standartlara (JCI, TEMOS, SKS) uygunluğu.",
          "Yabancı hasta adaylarının kendi ana dillerinde doğru bilgilendirilmesi ve E-E-A-T güven ilkeleri.",
          "Mevzuata uygun, kanıtsız garanti içermeyen profesyonel bilgilendirme ve şeffaf süreç yönetimi."
        ]
      },
      {
        "heading": "Süreç ve Uygulama Kriterleri",
        "paragraphs": [
          "Bursa Sağlık Turizmi Rehberi sürecinde kurumsal başarı elde etmek için operasyonel, hukuki ve dijital pazarlama adımlarının entegre biçimde yürütülmesi gerekir."
        ],
        "table": {
          "headers": [
            "Süreç Adımı",
            "Temel Gereksinim",
            "Beklenen Çıktı"
          ],
          "rows": [
            [
              "Stratejik Planlama",
              "Hedef pazar & branş analizi",
              "Doğru hasta profili belirleme"
            ],
            [
              "Yasal Uygunluk",
              "Sağlık Bakanlığı & ilgili mevzuat",
              "Yetkili ve güvenli hizmet sunumu"
            ],
            [
              "Dijital Entegrasyon",
              "Çok dilli web & CRM altyapısı",
              "Hızlı ve nitelikli hasta karşılama"
            ],
            [
              "Hasta Deneyimi",
              "Uçtan uca refakat & takip",
              "Yüksek hasta memnuniyeti ve tavsiye"
            ]
          ]
        },
        "callout": {
          "title": "Mevzuat ve Kalite Notu",
          "text": "Sağlık turizmi kapsamındaki tüm faaliyetler T.C. Sağlık Bakanlığı Sağlık Hizmetleri Genel Müdürlüğü ve ilgili resmî yönetmelik hükümleri doğrultusunda yürütülmelidir.",
          "type": "info"
        }
      }
    ],
    "faqs": [
      {
        "q": "Bursa Sağlık Turizmi Rehberi konusunda dikkat edilmesi gereken en önemli husus nedir?",
        "a": "En önemli husus, tüm süreçlerin T.C. Sağlık Bakanlığı mevzuatına, uluslararası hasta haklarına ve etik tanıtım kurallarına tam uyumlu olarak yürütülmesidir."
      },
      {
        "q": "bursa sağlık turizmi ile ilgili resmi bilgilere nereden ulaşılabilir?",
        "a": "Sağlık Turizmi Daire Başkanlığı (shgmturizmdb.saglik.gov.tr) ve Türkiye'nin resmî sağlık portalı HealthTürkiye (healthturkiye.gov.tr) üzerinden doğrulanmış verilere ulaşılabilir."
      },
      {
        "q": "Bu alanda ajans desteği veya danışmanlık ne sağlar?",
        "a": "Doğru strateji, mevzuata uygun çok dilli dijital varlık yönetimi ve uluslararası hasta adaylarının güvenini kazanan sürdürülebilir bir büyüme altyapısı sağlar."
      }
    ],
    "officialSources": [
      {
        "title": "HealthTürkiye ana sayfa",
        "url": "https://healthturkiye.gov.tr/tr/homepage"
      },
      {
        "title": "HealthTürkiye hastaneler listesi",
        "url": "https://healthturkiye.gov.tr/tr/hospitals-list"
      },
      {
        "title": "Yetkili sağlık tesisleri",
        "url": "https://shgmturizmdb.saglik.gov.tr/TR-76664/yetkili-saglik-tesisleri.html"
      }
    ],
    "internalLinks": [
      {
        "title": "İstanbul Sağlık Turizmi Rehberi",
        "url": "/istanbul-saglik-turizmi"
      },
      {
        "title": "İstanbul’da Sağlık Turizmi Yapan Firmalar Nasıl Karşılaştırılır?",
        "url": "/istanbul-saglik-turizmi/firmalar"
      },
      {
        "title": "Antalya Sağlık Turizmi Rehberi",
        "url": "/antalya-saglik-turizmi"
      }
    ]
  },
  {
    "id": "K067",
    "slug": "bursa-saglik-turizmi-dernegi",
    "url": "/bursa-saglik-turizmi-dernegi",
    "category": "Türkiye şehirleri",
    "title": "Bursa Sağlık Turizmi Dernekleri ve Sektörel Yapı",
    "h1": "Bursa Sağlık Turizmi Dernekleri ve Sektörel Yapı",
    "seoTitle": "Bursa Sağlık Turizmi Dernekleri ve Sektörel Yapı | Overseas Marketing",
    "metaDesc": "Bursa Sağlık Turizmi Dernekleri ve Sektörel Yapı. bursa sağlık turizmi derneği hakkında 2026 güncel mevzuatı, süreç analizleri, resmi başvuru kriterleri ve uzman stratejileri.",
    "primaryKeyword": "bursa sağlık turizmi derneği",
    "secondaryKeywords": [
      "bursa sağlık turizmi",
      "sağlık turizmi fuarı",
      "sağlık turizmi firmaları"
    ],
    "searchIntent": "Yerel araştırma",
    "funnel": "TOFU",
    "readTime": "6-8 dk okuma",
    "publishedDate": "2026",
    "author": "Overseas Medikal SEO Ekibi",
    "reviewer": "Sağlık Turizmi Mevzuat Masası",
    "quickAnswer": "Bursa Sağlık Turizmi Dernekleri ve Sektörel Yapı, uluslararası sağlık turizmi sektöründe faaliyet gösteren klinik, hastane, aracı kurum ve hekimler için kritik bir konudur. Bu rehber; bursa sağlık turizmi derneği konusundaki yasal gereklilikleri, uygulama adımlarını ve dijital hasta kazanımı dinamiklerini en güncel veriler ışığında sunar.",
    "sections": [
      {
        "heading": "Bursa Sağlık Turizmi Dernekleri ve Sektörel Yapı Genel Bakış ve Kapsamı",
        "subheading": "2026 Mevzuat ve Pazar Standartları",
        "paragraphs": [
          "Bursa Sağlık Turizmi Dernekleri ve Sektörel Yapı, sağlık turizmi ekosisteminde hem hizmet sunucuları (hastaneler ve klinikler) hem de hizmet arayan uluslararası hastalar açısından temel bir dinamiktir.",
          "Türkiye, sahip olduğu güçlü hekim kadrosu, modern teknolojik altyapısı ve akredite sağlık tesisleriyle bursa sağlık turizmi derneği alanında küresel ölçekte lider destinasyonlardan biridir. Bu süreçte doğru bilgilendirme ve şeffaf hasta iletişimi esastır."
        ],
        "bulletPoints": [
          "bursa sağlık turizmi derneği kapsamında sunulan hizmetlerin uluslararası standartlara (JCI, TEMOS, SKS) uygunluğu.",
          "Yabancı hasta adaylarının kendi ana dillerinde doğru bilgilendirilmesi ve E-E-A-T güven ilkeleri.",
          "Mevzuata uygun, kanıtsız garanti içermeyen profesyonel bilgilendirme ve şeffaf süreç yönetimi."
        ]
      },
      {
        "heading": "Süreç ve Uygulama Kriterleri",
        "paragraphs": [
          "Bursa Sağlık Turizmi Dernekleri ve Sektörel Yapı sürecinde kurumsal başarı elde etmek için operasyonel, hukuki ve dijital pazarlama adımlarının entegre biçimde yürütülmesi gerekir."
        ],
        "table": {
          "headers": [
            "Süreç Adımı",
            "Temel Gereksinim",
            "Beklenen Çıktı"
          ],
          "rows": [
            [
              "Stratejik Planlama",
              "Hedef pazar & branş analizi",
              "Doğru hasta profili belirleme"
            ],
            [
              "Yasal Uygunluk",
              "Sağlık Bakanlığı & ilgili mevzuat",
              "Yetkili ve güvenli hizmet sunumu"
            ],
            [
              "Dijital Entegrasyon",
              "Çok dilli web & CRM altyapısı",
              "Hızlı ve nitelikli hasta karşılama"
            ],
            [
              "Hasta Deneyimi",
              "Uçtan uca refakat & takip",
              "Yüksek hasta memnuniyeti ve tavsiye"
            ]
          ]
        },
        "callout": {
          "title": "Mevzuat ve Kalite Notu",
          "text": "Sağlık turizmi kapsamındaki tüm faaliyetler T.C. Sağlık Bakanlığı Sağlık Hizmetleri Genel Müdürlüğü ve ilgili resmî yönetmelik hükümleri doğrultusunda yürütülmelidir.",
          "type": "info"
        }
      }
    ],
    "faqs": [
      {
        "q": "Bursa Sağlık Turizmi Dernekleri ve Sektörel Yapı konusunda dikkat edilmesi gereken en önemli husus nedir?",
        "a": "En önemli husus, tüm süreçlerin T.C. Sağlık Bakanlığı mevzuatına, uluslararası hasta haklarına ve etik tanıtım kurallarına tam uyumlu olarak yürütülmesidir."
      },
      {
        "q": "bursa sağlık turizmi derneği ile ilgili resmi bilgilere nereden ulaşılabilir?",
        "a": "Sağlık Turizmi Daire Başkanlığı (shgmturizmdb.saglik.gov.tr) ve Türkiye'nin resmî sağlık portalı HealthTürkiye (healthturkiye.gov.tr) üzerinden doğrulanmış verilere ulaşılabilir."
      },
      {
        "q": "Bu alanda ajans desteği veya danışmanlık ne sağlar?",
        "a": "Doğru strateji, mevzuata uygun çok dilli dijital varlık yönetimi ve uluslararası hasta adaylarının güvenini kazanan sürdürülebilir bir büyüme altyapısı sağlar."
      }
    ],
    "officialSources": [
      {
        "title": "HealthTürkiye ana sayfa",
        "url": "https://healthturkiye.gov.tr/tr/homepage"
      },
      {
        "title": "HealthTürkiye hastaneler listesi",
        "url": "https://healthturkiye.gov.tr/tr/hospitals-list"
      },
      {
        "title": "Yetkili sağlık tesisleri",
        "url": "https://shgmturizmdb.saglik.gov.tr/TR-76664/yetkili-saglik-tesisleri.html"
      }
    ],
    "internalLinks": [
      {
        "title": "İstanbul Sağlık Turizmi Rehberi",
        "url": "/istanbul-saglik-turizmi"
      },
      {
        "title": "İstanbul’da Sağlık Turizmi Yapan Firmalar Nasıl Karşılaştırılır?",
        "url": "/istanbul-saglik-turizmi/firmalar"
      },
      {
        "title": "Antalya Sağlık Turizmi Rehberi",
        "url": "/antalya-saglik-turizmi"
      }
    ]
  },
  {
    "id": "K068",
    "slug": "izmir-saglik-turizmi-acentalari",
    "url": "/izmir-saglik-turizmi/acentalari",
    "category": "Türkiye şehirleri",
    "title": "İzmir Sağlık Turizmi Acentaları Rehberi",
    "h1": "İzmir Sağlık Turizmi Acentaları Rehberi",
    "seoTitle": "İzmir Sağlık Turizmi Acentaları Rehberi | Overseas Marketing",
    "metaDesc": "İzmir Sağlık Turizmi Acentaları Rehberi. izmir sağlık turizmi acentaları hakkında 2026 güncel mevzuatı, süreç analizleri, resmi başvuru kriterleri ve uzman stratejileri.",
    "primaryKeyword": "izmir sağlık turizmi acentaları",
    "secondaryKeywords": [
      "sağlık turizmi acentaları izmir",
      "sağlık turizmi acenteleri",
      "izmir sağlık turizmi"
    ],
    "searchIntent": "Yerel karar",
    "funnel": "MOFU",
    "readTime": "6-8 dk okuma",
    "publishedDate": "2026",
    "author": "Overseas Medikal SEO Ekibi",
    "reviewer": "Sağlık Turizmi Mevzuat Masası",
    "quickAnswer": "İzmir Sağlık Turizmi Acentaları Rehberi, uluslararası sağlık turizmi sektöründe faaliyet gösteren klinik, hastane, aracı kurum ve hekimler için kritik bir konudur. Bu rehber; izmir sağlık turizmi acentaları konusundaki yasal gereklilikleri, uygulama adımlarını ve dijital hasta kazanımı dinamiklerini en güncel veriler ışığında sunar.",
    "sections": [
      {
        "heading": "İzmir Sağlık Turizmi Acentaları Rehberi Genel Bakış ve Kapsamı",
        "subheading": "2026 Mevzuat ve Pazar Standartları",
        "paragraphs": [
          "İzmir Sağlık Turizmi Acentaları Rehberi, sağlık turizmi ekosisteminde hem hizmet sunucuları (hastaneler ve klinikler) hem de hizmet arayan uluslararası hastalar açısından temel bir dinamiktir.",
          "Türkiye, sahip olduğu güçlü hekim kadrosu, modern teknolojik altyapısı ve akredite sağlık tesisleriyle izmir sağlık turizmi acentaları alanında küresel ölçekte lider destinasyonlardan biridir. Bu süreçte doğru bilgilendirme ve şeffaf hasta iletişimi esastır."
        ],
        "bulletPoints": [
          "izmir sağlık turizmi acentaları kapsamında sunulan hizmetlerin uluslararası standartlara (JCI, TEMOS, SKS) uygunluğu.",
          "Yabancı hasta adaylarının kendi ana dillerinde doğru bilgilendirilmesi ve E-E-A-T güven ilkeleri.",
          "Mevzuata uygun, kanıtsız garanti içermeyen profesyonel bilgilendirme ve şeffaf süreç yönetimi."
        ]
      },
      {
        "heading": "Süreç ve Uygulama Kriterleri",
        "paragraphs": [
          "İzmir Sağlık Turizmi Acentaları Rehberi sürecinde kurumsal başarı elde etmek için operasyonel, hukuki ve dijital pazarlama adımlarının entegre biçimde yürütülmesi gerekir."
        ],
        "table": {
          "headers": [
            "Süreç Adımı",
            "Temel Gereksinim",
            "Beklenen Çıktı"
          ],
          "rows": [
            [
              "Stratejik Planlama",
              "Hedef pazar & branş analizi",
              "Doğru hasta profili belirleme"
            ],
            [
              "Yasal Uygunluk",
              "Sağlık Bakanlığı & ilgili mevzuat",
              "Yetkili ve güvenli hizmet sunumu"
            ],
            [
              "Dijital Entegrasyon",
              "Çok dilli web & CRM altyapısı",
              "Hızlı ve nitelikli hasta karşılama"
            ],
            [
              "Hasta Deneyimi",
              "Uçtan uca refakat & takip",
              "Yüksek hasta memnuniyeti ve tavsiye"
            ]
          ]
        },
        "callout": {
          "title": "Mevzuat ve Kalite Notu",
          "text": "Sağlık turizmi kapsamındaki tüm faaliyetler T.C. Sağlık Bakanlığı Sağlık Hizmetleri Genel Müdürlüğü ve ilgili resmî yönetmelik hükümleri doğrultusunda yürütülmelidir.",
          "type": "info"
        }
      }
    ],
    "faqs": [
      {
        "q": "İzmir Sağlık Turizmi Acentaları Rehberi konusunda dikkat edilmesi gereken en önemli husus nedir?",
        "a": "En önemli husus, tüm süreçlerin T.C. Sağlık Bakanlığı mevzuatına, uluslararası hasta haklarına ve etik tanıtım kurallarına tam uyumlu olarak yürütülmesidir."
      },
      {
        "q": "izmir sağlık turizmi acentaları ile ilgili resmi bilgilere nereden ulaşılabilir?",
        "a": "Sağlık Turizmi Daire Başkanlığı (shgmturizmdb.saglik.gov.tr) ve Türkiye'nin resmî sağlık portalı HealthTürkiye (healthturkiye.gov.tr) üzerinden doğrulanmış verilere ulaşılabilir."
      },
      {
        "q": "Bu alanda ajans desteği veya danışmanlık ne sağlar?",
        "a": "Doğru strateji, mevzuata uygun çok dilli dijital varlık yönetimi ve uluslararası hasta adaylarının güvenini kazanan sürdürülebilir bir büyüme altyapısı sağlar."
      }
    ],
    "officialSources": [
      {
        "title": "HealthTürkiye yetkili acentalar",
        "url": "https://healthturkiye.gov.tr/tr/agency"
      },
      {
        "title": "Sağlık Turizmi Daire Başkanlığı",
        "url": "https://shgmturizmdb.saglik.gov.tr/"
      }
    ],
    "internalLinks": [
      {
        "title": "İstanbul Sağlık Turizmi Rehberi",
        "url": "/istanbul-saglik-turizmi"
      },
      {
        "title": "İstanbul’da Sağlık Turizmi Yapan Firmalar Nasıl Karşılaştırılır?",
        "url": "/istanbul-saglik-turizmi/firmalar"
      },
      {
        "title": "Antalya Sağlık Turizmi Rehberi",
        "url": "/antalya-saglik-turizmi"
      }
    ]
  },
  {
    "id": "K069",
    "slug": "izmir-saglik-turizmi-pazarlama",
    "url": "/izmir-saglik-turizmi/pazarlama",
    "category": "Türkiye şehirleri",
    "title": "Sağlık Turizmi Acentaları İzmir İçin Dijital Pazarlama Planı",
    "h1": "Sağlık Turizmi Acentaları İzmir İçin Dijital Pazarlama Planı",
    "seoTitle": "Sağlık Turizmi Acentaları İzmir İçin Dijital Pazarlama Planı | Overseas Marketing",
    "metaDesc": "Sağlık Turizmi Acentaları İzmir İçin Dijital Pazarlama Planı. sağlık turizmi acentaları izmir hakkında 2026 güncel mevzuatı, süreç analizleri, resmi başvuru kriterleri ve uzman stratejileri.",
    "primaryKeyword": "sağlık turizmi acentaları izmir",
    "secondaryKeywords": [
      "izmir sağlık turizmi acentaları",
      "sağlık turizmi reklam",
      "sağlık turizmi web sitesi"
    ],
    "searchIntent": "Yerel ticari",
    "funnel": "BOFU",
    "readTime": "6-8 dk okuma",
    "publishedDate": "2026",
    "author": "Overseas Medikal SEO Ekibi",
    "reviewer": "Sağlık Turizmi Mevzuat Masası",
    "quickAnswer": "Sağlık Turizmi Acentaları İzmir İçin Dijital Pazarlama Planı, uluslararası sağlık turizmi sektöründe faaliyet gösteren klinik, hastane, aracı kurum ve hekimler için kritik bir konudur. Bu rehber; sağlık turizmi acentaları izmir konusundaki yasal gereklilikleri, uygulama adımlarını ve dijital hasta kazanımı dinamiklerini en güncel veriler ışığında sunar.",
    "sections": [
      {
        "heading": "Sağlık Turizmi Acentaları İzmir İçin Dijital Pazarlama Planı Genel Bakış ve Kapsamı",
        "subheading": "2026 Mevzuat ve Pazar Standartları",
        "paragraphs": [
          "Sağlık Turizmi Acentaları İzmir İçin Dijital Pazarlama Planı, sağlık turizmi ekosisteminde hem hizmet sunucuları (hastaneler ve klinikler) hem de hizmet arayan uluslararası hastalar açısından temel bir dinamiktir.",
          "Türkiye, sahip olduğu güçlü hekim kadrosu, modern teknolojik altyapısı ve akredite sağlık tesisleriyle sağlık turizmi acentaları izmir alanında küresel ölçekte lider destinasyonlardan biridir. Bu süreçte doğru bilgilendirme ve şeffaf hasta iletişimi esastır."
        ],
        "bulletPoints": [
          "sağlık turizmi acentaları izmir kapsamında sunulan hizmetlerin uluslararası standartlara (JCI, TEMOS, SKS) uygunluğu.",
          "Yabancı hasta adaylarının kendi ana dillerinde doğru bilgilendirilmesi ve E-E-A-T güven ilkeleri.",
          "Mevzuata uygun, kanıtsız garanti içermeyen profesyonel bilgilendirme ve şeffaf süreç yönetimi."
        ]
      },
      {
        "heading": "Süreç ve Uygulama Kriterleri",
        "paragraphs": [
          "Sağlık Turizmi Acentaları İzmir İçin Dijital Pazarlama Planı sürecinde kurumsal başarı elde etmek için operasyonel, hukuki ve dijital pazarlama adımlarının entegre biçimde yürütülmesi gerekir."
        ],
        "table": {
          "headers": [
            "Süreç Adımı",
            "Temel Gereksinim",
            "Beklenen Çıktı"
          ],
          "rows": [
            [
              "Stratejik Planlama",
              "Hedef pazar & branş analizi",
              "Doğru hasta profili belirleme"
            ],
            [
              "Yasal Uygunluk",
              "Sağlık Bakanlığı & ilgili mevzuat",
              "Yetkili ve güvenli hizmet sunumu"
            ],
            [
              "Dijital Entegrasyon",
              "Çok dilli web & CRM altyapısı",
              "Hızlı ve nitelikli hasta karşılama"
            ],
            [
              "Hasta Deneyimi",
              "Uçtan uca refakat & takip",
              "Yüksek hasta memnuniyeti ve tavsiye"
            ]
          ]
        },
        "callout": {
          "title": "Mevzuat ve Kalite Notu",
          "text": "Sağlık turizmi kapsamındaki tüm faaliyetler T.C. Sağlık Bakanlığı Sağlık Hizmetleri Genel Müdürlüğü ve ilgili resmî yönetmelik hükümleri doğrultusunda yürütülmelidir.",
          "type": "info"
        }
      }
    ],
    "faqs": [
      {
        "q": "Sağlık Turizmi Acentaları İzmir İçin Dijital Pazarlama Planı konusunda dikkat edilmesi gereken en önemli husus nedir?",
        "a": "En önemli husus, tüm süreçlerin T.C. Sağlık Bakanlığı mevzuatına, uluslararası hasta haklarına ve etik tanıtım kurallarına tam uyumlu olarak yürütülmesidir."
      },
      {
        "q": "sağlık turizmi acentaları izmir ile ilgili resmi bilgilere nereden ulaşılabilir?",
        "a": "Sağlık Turizmi Daire Başkanlığı (shgmturizmdb.saglik.gov.tr) ve Türkiye'nin resmî sağlık portalı HealthTürkiye (healthturkiye.gov.tr) üzerinden doğrulanmış verilere ulaşılabilir."
      },
      {
        "q": "Bu alanda ajans desteği veya danışmanlık ne sağlar?",
        "a": "Doğru strateji, mevzuata uygun çok dilli dijital varlık yönetimi ve uluslararası hasta adaylarının güvenini kazanan sürdürülebilir bir büyüme altyapısı sağlar."
      }
    ],
    "officialSources": [
      {
        "title": "HealthTürkiye yetkili acentalar",
        "url": "https://healthturkiye.gov.tr/tr/agency"
      },
      {
        "title": "Sağlık Turizmi Daire Başkanlığı",
        "url": "https://shgmturizmdb.saglik.gov.tr/"
      }
    ],
    "internalLinks": [
      {
        "title": "İstanbul Sağlık Turizmi Rehberi",
        "url": "/istanbul-saglik-turizmi"
      },
      {
        "title": "İstanbul’da Sağlık Turizmi Yapan Firmalar Nasıl Karşılaştırılır?",
        "url": "/istanbul-saglik-turizmi/firmalar"
      },
      {
        "title": "Antalya Sağlık Turizmi Rehberi",
        "url": "/antalya-saglik-turizmi"
      }
    ]
  },
  {
    "id": "K070",
    "slug": "konya-saglik-turizmi-dernegi",
    "url": "/konya-saglik-turizmi-dernegi",
    "category": "Türkiye şehirleri",
    "title": "Konya Sağlık Turizmi Dernekleri ve Potansiyeli",
    "h1": "Konya Sağlık Turizmi Dernekleri ve Potansiyeli",
    "seoTitle": "Konya Sağlık Turizmi Dernekleri ve Potansiyeli | Overseas Marketing",
    "metaDesc": "Konya Sağlık Turizmi Dernekleri ve Potansiyeli. konya sağlık turizmi derneği hakkında 2026 güncel mevzuatı, süreç analizleri, resmi başvuru kriterleri ve uzman stratejileri.",
    "primaryKeyword": "konya sağlık turizmi derneği",
    "secondaryKeywords": [
      "sağlık turizmi firmaları",
      "sağlık turizmi fuarı",
      "sağlık turizmi danışmanlık"
    ],
    "searchIntent": "Yerel araştırma",
    "funnel": "TOFU",
    "readTime": "6-8 dk okuma",
    "publishedDate": "2026",
    "author": "Overseas Medikal SEO Ekibi",
    "reviewer": "Sağlık Turizmi Mevzuat Masası",
    "quickAnswer": "Konya Sağlık Turizmi Dernekleri ve Potansiyeli, uluslararası sağlık turizmi sektöründe faaliyet gösteren klinik, hastane, aracı kurum ve hekimler için kritik bir konudur. Bu rehber; konya sağlık turizmi derneği konusundaki yasal gereklilikleri, uygulama adımlarını ve dijital hasta kazanımı dinamiklerini en güncel veriler ışığında sunar.",
    "sections": [
      {
        "heading": "Konya Sağlık Turizmi Dernekleri ve Potansiyeli Genel Bakış ve Kapsamı",
        "subheading": "2026 Mevzuat ve Pazar Standartları",
        "paragraphs": [
          "Konya Sağlık Turizmi Dernekleri ve Potansiyeli, sağlık turizmi ekosisteminde hem hizmet sunucuları (hastaneler ve klinikler) hem de hizmet arayan uluslararası hastalar açısından temel bir dinamiktir.",
          "Türkiye, sahip olduğu güçlü hekim kadrosu, modern teknolojik altyapısı ve akredite sağlık tesisleriyle konya sağlık turizmi derneği alanında küresel ölçekte lider destinasyonlardan biridir. Bu süreçte doğru bilgilendirme ve şeffaf hasta iletişimi esastır."
        ],
        "bulletPoints": [
          "konya sağlık turizmi derneği kapsamında sunulan hizmetlerin uluslararası standartlara (JCI, TEMOS, SKS) uygunluğu.",
          "Yabancı hasta adaylarının kendi ana dillerinde doğru bilgilendirilmesi ve E-E-A-T güven ilkeleri.",
          "Mevzuata uygun, kanıtsız garanti içermeyen profesyonel bilgilendirme ve şeffaf süreç yönetimi."
        ]
      },
      {
        "heading": "Süreç ve Uygulama Kriterleri",
        "paragraphs": [
          "Konya Sağlık Turizmi Dernekleri ve Potansiyeli sürecinde kurumsal başarı elde etmek için operasyonel, hukuki ve dijital pazarlama adımlarının entegre biçimde yürütülmesi gerekir."
        ],
        "table": {
          "headers": [
            "Süreç Adımı",
            "Temel Gereksinim",
            "Beklenen Çıktı"
          ],
          "rows": [
            [
              "Stratejik Planlama",
              "Hedef pazar & branş analizi",
              "Doğru hasta profili belirleme"
            ],
            [
              "Yasal Uygunluk",
              "Sağlık Bakanlığı & ilgili mevzuat",
              "Yetkili ve güvenli hizmet sunumu"
            ],
            [
              "Dijital Entegrasyon",
              "Çok dilli web & CRM altyapısı",
              "Hızlı ve nitelikli hasta karşılama"
            ],
            [
              "Hasta Deneyimi",
              "Uçtan uca refakat & takip",
              "Yüksek hasta memnuniyeti ve tavsiye"
            ]
          ]
        },
        "callout": {
          "title": "Mevzuat ve Kalite Notu",
          "text": "Sağlık turizmi kapsamındaki tüm faaliyetler T.C. Sağlık Bakanlığı Sağlık Hizmetleri Genel Müdürlüğü ve ilgili resmî yönetmelik hükümleri doğrultusunda yürütülmelidir.",
          "type": "info"
        }
      }
    ],
    "faqs": [
      {
        "q": "Konya Sağlık Turizmi Dernekleri ve Potansiyeli konusunda dikkat edilmesi gereken en önemli husus nedir?",
        "a": "En önemli husus, tüm süreçlerin T.C. Sağlık Bakanlığı mevzuatına, uluslararası hasta haklarına ve etik tanıtım kurallarına tam uyumlu olarak yürütülmesidir."
      },
      {
        "q": "konya sağlık turizmi derneği ile ilgili resmi bilgilere nereden ulaşılabilir?",
        "a": "Sağlık Turizmi Daire Başkanlığı (shgmturizmdb.saglik.gov.tr) ve Türkiye'nin resmî sağlık portalı HealthTürkiye (healthturkiye.gov.tr) üzerinden doğrulanmış verilere ulaşılabilir."
      },
      {
        "q": "Bu alanda ajans desteği veya danışmanlık ne sağlar?",
        "a": "Doğru strateji, mevzuata uygun çok dilli dijital varlık yönetimi ve uluslararası hasta adaylarının güvenini kazanan sürdürülebilir bir büyüme altyapısı sağlar."
      }
    ],
    "officialSources": [
      {
        "title": "HealthTürkiye ana sayfa",
        "url": "https://healthturkiye.gov.tr/tr/homepage"
      },
      {
        "title": "HealthTürkiye hastaneler listesi",
        "url": "https://healthturkiye.gov.tr/tr/hospitals-list"
      },
      {
        "title": "Yetkili sağlık tesisleri",
        "url": "https://shgmturizmdb.saglik.gov.tr/TR-76664/yetkili-saglik-tesisleri.html"
      }
    ],
    "internalLinks": [
      {
        "title": "İstanbul Sağlık Turizmi Rehberi",
        "url": "/istanbul-saglik-turizmi"
      },
      {
        "title": "İstanbul’da Sağlık Turizmi Yapan Firmalar Nasıl Karşılaştırılır?",
        "url": "/istanbul-saglik-turizmi/firmalar"
      },
      {
        "title": "Antalya Sağlık Turizmi Rehberi",
        "url": "/antalya-saglik-turizmi"
      }
    ]
  },
  {
    "id": "K071",
    "slug": "almanya-saglik-turizmi",
    "url": "/almanya-saglik-turizmi",
    "category": "Ülke pazarları",
    "title": "Almanya’da Sağlık Turizmi: Türkiye’den Hizmet Alma Rehberi",
    "h1": "Almanya’da Sağlık Turizmi: Türkiye’den Hizmet Alma Rehberi",
    "seoTitle": "Almanya’da Sağlık Turizmi: Türkiye’den Hizmet Alma Rehberi | Overseas Marketing",
    "metaDesc": "Almanya’da Sağlık Turizmi: Türkiye’den Hizmet Alma Rehberi. almanya da sağlık turizmi hakkında 2026 güncel mevzuatı, süreç analizleri, resmi başvuru kriterleri ve uzman stratejileri.",
    "primaryKeyword": "almanya da sağlık turizmi",
    "secondaryKeywords": [
      "sağlık turizmi web sitesi",
      "dental sağlık turizmi",
      "sağlık turizmi reklam"
    ],
    "searchIntent": "Ülke araştırması",
    "funnel": "MOFU",
    "readTime": "6-8 dk okuma",
    "publishedDate": "2026",
    "author": "Overseas Medikal SEO Ekibi",
    "reviewer": "Sağlık Turizmi Mevzuat Masası",
    "quickAnswer": "Almanya’da Sağlık Turizmi: Türkiye’den Hizmet Alma Rehberi, uluslararası sağlık turizmi sektöründe faaliyet gösteren klinik, hastane, aracı kurum ve hekimler için kritik bir konudur. Bu rehber; almanya da sağlık turizmi konusundaki yasal gereklilikleri, uygulama adımlarını ve dijital hasta kazanımı dinamiklerini en güncel veriler ışığında sunar.",
    "sections": [
      {
        "heading": "Almanya’da Sağlık Turizmi: Türkiye’den Hizmet Alma Rehberi Genel Bakış ve Kapsamı",
        "subheading": "2026 Mevzuat ve Pazar Standartları",
        "paragraphs": [
          "Almanya’da Sağlık Turizmi: Türkiye’den Hizmet Alma Rehberi, sağlık turizmi ekosisteminde hem hizmet sunucuları (hastaneler ve klinikler) hem de hizmet arayan uluslararası hastalar açısından temel bir dinamiktir.",
          "Türkiye, sahip olduğu güçlü hekim kadrosu, modern teknolojik altyapısı ve akredite sağlık tesisleriyle almanya da sağlık turizmi alanında küresel ölçekte lider destinasyonlardan biridir. Bu süreçte doğru bilgilendirme ve şeffaf hasta iletişimi esastır."
        ],
        "bulletPoints": [
          "almanya da sağlık turizmi kapsamında sunulan hizmetlerin uluslararası standartlara (JCI, TEMOS, SKS) uygunluğu.",
          "Yabancı hasta adaylarının kendi ana dillerinde doğru bilgilendirilmesi ve E-E-A-T güven ilkeleri.",
          "Mevzuata uygun, kanıtsız garanti içermeyen profesyonel bilgilendirme ve şeffaf süreç yönetimi."
        ]
      },
      {
        "heading": "Süreç ve Uygulama Kriterleri",
        "paragraphs": [
          "Almanya’da Sağlık Turizmi: Türkiye’den Hizmet Alma Rehberi sürecinde kurumsal başarı elde etmek için operasyonel, hukuki ve dijital pazarlama adımlarının entegre biçimde yürütülmesi gerekir."
        ],
        "table": {
          "headers": [
            "Süreç Adımı",
            "Temel Gereksinim",
            "Beklenen Çıktı"
          ],
          "rows": [
            [
              "Stratejik Planlama",
              "Hedef pazar & branş analizi",
              "Doğru hasta profili belirleme"
            ],
            [
              "Yasal Uygunluk",
              "Sağlık Bakanlığı & ilgili mevzuat",
              "Yetkili ve güvenli hizmet sunumu"
            ],
            [
              "Dijital Entegrasyon",
              "Çok dilli web & CRM altyapısı",
              "Hızlı ve nitelikli hasta karşılama"
            ],
            [
              "Hasta Deneyimi",
              "Uçtan uca refakat & takip",
              "Yüksek hasta memnuniyeti ve tavsiye"
            ]
          ]
        },
        "callout": {
          "title": "Mevzuat ve Kalite Notu",
          "text": "Sağlık turizmi kapsamındaki tüm faaliyetler T.C. Sağlık Bakanlığı Sağlık Hizmetleri Genel Müdürlüğü ve ilgili resmî yönetmelik hükümleri doğrultusunda yürütülmelidir.",
          "type": "info"
        }
      }
    ],
    "faqs": [
      {
        "q": "Almanya’da Sağlık Turizmi: Türkiye’den Hizmet Alma Rehberi konusunda dikkat edilmesi gereken en önemli husus nedir?",
        "a": "En önemli husus, tüm süreçlerin T.C. Sağlık Bakanlığı mevzuatına, uluslararası hasta haklarına ve etik tanıtım kurallarına tam uyumlu olarak yürütülmesidir."
      },
      {
        "q": "almanya da sağlık turizmi ile ilgili resmi bilgilere nereden ulaşılabilir?",
        "a": "Sağlık Turizmi Daire Başkanlığı (shgmturizmdb.saglik.gov.tr) ve Türkiye'nin resmî sağlık portalı HealthTürkiye (healthturkiye.gov.tr) üzerinden doğrulanmış verilere ulaşılabilir."
      },
      {
        "q": "Bu alanda ajans desteği veya danışmanlık ne sağlar?",
        "a": "Doğru strateji, mevzuata uygun çok dilli dijital varlık yönetimi ve uluslararası hasta adaylarının güvenini kazanan sürdürülebilir bir büyüme altyapısı sağlar."
      }
    ],
    "officialSources": [
      {
        "title": "HealthTürkiye ana sayfa",
        "url": "https://healthturkiye.gov.tr/tr/homepage"
      },
      {
        "title": "HealthTürkiye hastaneler listesi",
        "url": "https://healthturkiye.gov.tr/tr/hospitals-list"
      },
      {
        "title": "Sağlık Turizmi Daire Başkanlığı",
        "url": "https://shgmturizmdb.saglik.gov.tr/"
      }
    ],
    "internalLinks": [
      {
        "title": "Amerika Sağlık Turizmi Pazarı ve Türkiye Fırsatları",
        "url": "/amerika-saglik-turizmi"
      },
      {
        "title": "Brezilya Sağlık Turizmi Pazarı",
        "url": "/brezilya-saglik-turizmi"
      },
      {
        "title": "Hindistan Sağlık Turizmi ile Türkiye Karşılaştırması",
        "url": "/hindistan-saglik-turizmi"
      }
    ]
  },
  {
    "id": "K072",
    "slug": "amerika-saglik-turizmi",
    "url": "/amerika-saglik-turizmi",
    "category": "Ülke pazarları",
    "title": "Amerika Sağlık Turizmi Pazarı ve Türkiye Fırsatları",
    "h1": "Amerika Sağlık Turizmi Pazarı ve Türkiye Fırsatları",
    "seoTitle": "Amerika Sağlık Turizmi Pazarı ve Türkiye Fırsatları | Overseas Marketing",
    "metaDesc": "Amerika Sağlık Turizmi Pazarı ve Türkiye Fırsatları. amerika sağlık turizmi hakkında 2026 güncel mevzuatı, süreç analizleri, resmi başvuru kriterleri ve uzman stratejileri.",
    "primaryKeyword": "amerika sağlık turizmi",
    "secondaryKeywords": [
      "sağlık turizmi reklam",
      "sağlık turizmi web sitesi",
      "medikal sağlık turizmi"
    ],
    "searchIntent": "Ülke araştırması",
    "funnel": "MOFU",
    "readTime": "6-8 dk okuma",
    "publishedDate": "2026",
    "author": "Overseas Medikal SEO Ekibi",
    "reviewer": "Sağlık Turizmi Mevzuat Masası",
    "quickAnswer": "Amerika Sağlık Turizmi Pazarı ve Türkiye Fırsatları, uluslararası sağlık turizmi sektöründe faaliyet gösteren klinik, hastane, aracı kurum ve hekimler için kritik bir konudur. Bu rehber; amerika sağlık turizmi konusundaki yasal gereklilikleri, uygulama adımlarını ve dijital hasta kazanımı dinamiklerini en güncel veriler ışığında sunar.",
    "sections": [
      {
        "heading": "Amerika Sağlık Turizmi Pazarı ve Türkiye Fırsatları Genel Bakış ve Kapsamı",
        "subheading": "2026 Mevzuat ve Pazar Standartları",
        "paragraphs": [
          "Amerika Sağlık Turizmi Pazarı ve Türkiye Fırsatları, sağlık turizmi ekosisteminde hem hizmet sunucuları (hastaneler ve klinikler) hem de hizmet arayan uluslararası hastalar açısından temel bir dinamiktir.",
          "Türkiye, sahip olduğu güçlü hekim kadrosu, modern teknolojik altyapısı ve akredite sağlık tesisleriyle amerika sağlık turizmi alanında küresel ölçekte lider destinasyonlardan biridir. Bu süreçte doğru bilgilendirme ve şeffaf hasta iletişimi esastır."
        ],
        "bulletPoints": [
          "amerika sağlık turizmi kapsamında sunulan hizmetlerin uluslararası standartlara (JCI, TEMOS, SKS) uygunluğu.",
          "Yabancı hasta adaylarının kendi ana dillerinde doğru bilgilendirilmesi ve E-E-A-T güven ilkeleri.",
          "Mevzuata uygun, kanıtsız garanti içermeyen profesyonel bilgilendirme ve şeffaf süreç yönetimi."
        ]
      },
      {
        "heading": "Süreç ve Uygulama Kriterleri",
        "paragraphs": [
          "Amerika Sağlık Turizmi Pazarı ve Türkiye Fırsatları sürecinde kurumsal başarı elde etmek için operasyonel, hukuki ve dijital pazarlama adımlarının entegre biçimde yürütülmesi gerekir."
        ],
        "table": {
          "headers": [
            "Süreç Adımı",
            "Temel Gereksinim",
            "Beklenen Çıktı"
          ],
          "rows": [
            [
              "Stratejik Planlama",
              "Hedef pazar & branş analizi",
              "Doğru hasta profili belirleme"
            ],
            [
              "Yasal Uygunluk",
              "Sağlık Bakanlığı & ilgili mevzuat",
              "Yetkili ve güvenli hizmet sunumu"
            ],
            [
              "Dijital Entegrasyon",
              "Çok dilli web & CRM altyapısı",
              "Hızlı ve nitelikli hasta karşılama"
            ],
            [
              "Hasta Deneyimi",
              "Uçtan uca refakat & takip",
              "Yüksek hasta memnuniyeti ve tavsiye"
            ]
          ]
        },
        "callout": {
          "title": "Mevzuat ve Kalite Notu",
          "text": "Sağlık turizmi kapsamındaki tüm faaliyetler T.C. Sağlık Bakanlığı Sağlık Hizmetleri Genel Müdürlüğü ve ilgili resmî yönetmelik hükümleri doğrultusunda yürütülmelidir.",
          "type": "info"
        }
      }
    ],
    "faqs": [
      {
        "q": "Amerika Sağlık Turizmi Pazarı ve Türkiye Fırsatları konusunda dikkat edilmesi gereken en önemli husus nedir?",
        "a": "En önemli husus, tüm süreçlerin T.C. Sağlık Bakanlığı mevzuatına, uluslararası hasta haklarına ve etik tanıtım kurallarına tam uyumlu olarak yürütülmesidir."
      },
      {
        "q": "amerika sağlık turizmi ile ilgili resmi bilgilere nereden ulaşılabilir?",
        "a": "Sağlık Turizmi Daire Başkanlığı (shgmturizmdb.saglik.gov.tr) ve Türkiye'nin resmî sağlık portalı HealthTürkiye (healthturkiye.gov.tr) üzerinden doğrulanmış verilere ulaşılabilir."
      },
      {
        "q": "Bu alanda ajans desteği veya danışmanlık ne sağlar?",
        "a": "Doğru strateji, mevzuata uygun çok dilli dijital varlık yönetimi ve uluslararası hasta adaylarının güvenini kazanan sürdürülebilir bir büyüme altyapısı sağlar."
      }
    ],
    "officialSources": [
      {
        "title": "HealthTürkiye ana sayfa",
        "url": "https://healthturkiye.gov.tr/tr/homepage"
      },
      {
        "title": "HealthTürkiye hastaneler listesi",
        "url": "https://healthturkiye.gov.tr/tr/hospitals-list"
      },
      {
        "title": "Sağlık Turizmi Daire Başkanlığı",
        "url": "https://shgmturizmdb.saglik.gov.tr/"
      }
    ],
    "internalLinks": [
      {
        "title": "Almanya’da Sağlık Turizmi: Türkiye’den Hizmet Alma Rehberi",
        "url": "/almanya-saglik-turizmi"
      },
      {
        "title": "Brezilya Sağlık Turizmi Pazarı",
        "url": "/brezilya-saglik-turizmi"
      },
      {
        "title": "Hindistan Sağlık Turizmi ile Türkiye Karşılaştırması",
        "url": "/hindistan-saglik-turizmi"
      }
    ]
  },
  {
    "id": "K073",
    "slug": "brezilya-saglik-turizmi",
    "url": "/brezilya-saglik-turizmi",
    "category": "Ülke pazarları",
    "title": "Brezilya Sağlık Turizmi Pazarı",
    "h1": "Brezilya Sağlık Turizmi Pazarı",
    "seoTitle": "Brezilya Sağlık Turizmi Pazarı | Overseas Marketing",
    "metaDesc": "Brezilya Sağlık Turizmi Pazarı. brezilya sağlık turizmi hakkında 2026 güncel mevzuatı, süreç analizleri, resmi başvuru kriterleri ve uzman stratejileri.",
    "primaryKeyword": "brezilya sağlık turizmi",
    "secondaryKeywords": [
      "dünyada sağlık turizmi",
      "sağlık turizmi reklam",
      "dental sağlık turizmi"
    ],
    "searchIntent": "Ülke araştırması",
    "funnel": "MOFU",
    "readTime": "6-8 dk okuma",
    "publishedDate": "2026",
    "author": "Overseas Medikal SEO Ekibi",
    "reviewer": "Sağlık Turizmi Mevzuat Masası",
    "quickAnswer": "Brezilya Sağlık Turizmi Pazarı, uluslararası sağlık turizmi sektöründe faaliyet gösteren klinik, hastane, aracı kurum ve hekimler için kritik bir konudur. Bu rehber; brezilya sağlık turizmi konusundaki yasal gereklilikleri, uygulama adımlarını ve dijital hasta kazanımı dinamiklerini en güncel veriler ışığında sunar.",
    "sections": [
      {
        "heading": "Brezilya Sağlık Turizmi Pazarı Genel Bakış ve Kapsamı",
        "subheading": "2026 Mevzuat ve Pazar Standartları",
        "paragraphs": [
          "Brezilya Sağlık Turizmi Pazarı, sağlık turizmi ekosisteminde hem hizmet sunucuları (hastaneler ve klinikler) hem de hizmet arayan uluslararası hastalar açısından temel bir dinamiktir.",
          "Türkiye, sahip olduğu güçlü hekim kadrosu, modern teknolojik altyapısı ve akredite sağlık tesisleriyle brezilya sağlık turizmi alanında küresel ölçekte lider destinasyonlardan biridir. Bu süreçte doğru bilgilendirme ve şeffaf hasta iletişimi esastır."
        ],
        "bulletPoints": [
          "brezilya sağlık turizmi kapsamında sunulan hizmetlerin uluslararası standartlara (JCI, TEMOS, SKS) uygunluğu.",
          "Yabancı hasta adaylarının kendi ana dillerinde doğru bilgilendirilmesi ve E-E-A-T güven ilkeleri.",
          "Mevzuata uygun, kanıtsız garanti içermeyen profesyonel bilgilendirme ve şeffaf süreç yönetimi."
        ]
      },
      {
        "heading": "Süreç ve Uygulama Kriterleri",
        "paragraphs": [
          "Brezilya Sağlık Turizmi Pazarı sürecinde kurumsal başarı elde etmek için operasyonel, hukuki ve dijital pazarlama adımlarının entegre biçimde yürütülmesi gerekir."
        ],
        "table": {
          "headers": [
            "Süreç Adımı",
            "Temel Gereksinim",
            "Beklenen Çıktı"
          ],
          "rows": [
            [
              "Stratejik Planlama",
              "Hedef pazar & branş analizi",
              "Doğru hasta profili belirleme"
            ],
            [
              "Yasal Uygunluk",
              "Sağlık Bakanlığı & ilgili mevzuat",
              "Yetkili ve güvenli hizmet sunumu"
            ],
            [
              "Dijital Entegrasyon",
              "Çok dilli web & CRM altyapısı",
              "Hızlı ve nitelikli hasta karşılama"
            ],
            [
              "Hasta Deneyimi",
              "Uçtan uca refakat & takip",
              "Yüksek hasta memnuniyeti ve tavsiye"
            ]
          ]
        },
        "callout": {
          "title": "Mevzuat ve Kalite Notu",
          "text": "Sağlık turizmi kapsamındaki tüm faaliyetler T.C. Sağlık Bakanlığı Sağlık Hizmetleri Genel Müdürlüğü ve ilgili resmî yönetmelik hükümleri doğrultusunda yürütülmelidir.",
          "type": "info"
        }
      }
    ],
    "faqs": [
      {
        "q": "Brezilya Sağlık Turizmi Pazarı konusunda dikkat edilmesi gereken en önemli husus nedir?",
        "a": "En önemli husus, tüm süreçlerin T.C. Sağlık Bakanlığı mevzuatına, uluslararası hasta haklarına ve etik tanıtım kurallarına tam uyumlu olarak yürütülmesidir."
      },
      {
        "q": "brezilya sağlık turizmi ile ilgili resmi bilgilere nereden ulaşılabilir?",
        "a": "Sağlık Turizmi Daire Başkanlığı (shgmturizmdb.saglik.gov.tr) ve Türkiye'nin resmî sağlık portalı HealthTürkiye (healthturkiye.gov.tr) üzerinden doğrulanmış verilere ulaşılabilir."
      },
      {
        "q": "Bu alanda ajans desteği veya danışmanlık ne sağlar?",
        "a": "Doğru strateji, mevzuata uygun çok dilli dijital varlık yönetimi ve uluslararası hasta adaylarının güvenini kazanan sürdürülebilir bir büyüme altyapısı sağlar."
      }
    ],
    "officialSources": [
      {
        "title": "HealthTürkiye ana sayfa",
        "url": "https://healthturkiye.gov.tr/tr/homepage"
      },
      {
        "title": "HealthTürkiye hastaneler listesi",
        "url": "https://healthturkiye.gov.tr/tr/hospitals-list"
      },
      {
        "title": "Sağlık Turizmi Daire Başkanlığı",
        "url": "https://shgmturizmdb.saglik.gov.tr/"
      }
    ],
    "internalLinks": [
      {
        "title": "Almanya’da Sağlık Turizmi: Türkiye’den Hizmet Alma Rehberi",
        "url": "/almanya-saglik-turizmi"
      },
      {
        "title": "Amerika Sağlık Turizmi Pazarı ve Türkiye Fırsatları",
        "url": "/amerika-saglik-turizmi"
      },
      {
        "title": "Hindistan Sağlık Turizmi ile Türkiye Karşılaştırması",
        "url": "/hindistan-saglik-turizmi"
      }
    ]
  },
  {
    "id": "K074",
    "slug": "hindistan-saglik-turizmi",
    "url": "/hindistan-saglik-turizmi",
    "category": "Ülke pazarları",
    "title": "Hindistan Sağlık Turizmi ile Türkiye Karşılaştırması",
    "h1": "Hindistan Sağlık Turizmi ile Türkiye Karşılaştırması",
    "seoTitle": "Hindistan Sağlık Turizmi ile Türkiye Karşılaştırması | Overseas Marketing",
    "metaDesc": "Hindistan Sağlık Turizmi ile Türkiye Karşılaştırması. hindistan sağlık turizmi hakkında 2026 güncel mevzuatı, süreç analizleri, resmi başvuru kriterleri ve uzman stratejileri.",
    "primaryKeyword": "hindistan sağlık turizmi",
    "secondaryKeywords": [
      "dünyada sağlık turizmi",
      "medikal sağlık turizmi",
      "sağlık turizmi istatistikleri"
    ],
    "searchIntent": "Karşılaştırma",
    "funnel": "TOFU",
    "readTime": "6-8 dk okuma",
    "publishedDate": "2026",
    "author": "Overseas Medikal SEO Ekibi",
    "reviewer": "Sağlık Turizmi Mevzuat Masası",
    "quickAnswer": "Hindistan Sağlık Turizmi ile Türkiye Karşılaştırması, uluslararası sağlık turizmi sektöründe faaliyet gösteren klinik, hastane, aracı kurum ve hekimler için kritik bir konudur. Bu rehber; hindistan sağlık turizmi konusundaki yasal gereklilikleri, uygulama adımlarını ve dijital hasta kazanımı dinamiklerini en güncel veriler ışığında sunar.",
    "sections": [
      {
        "heading": "Hindistan Sağlık Turizmi ile Türkiye Karşılaştırması Genel Bakış ve Kapsamı",
        "subheading": "2026 Mevzuat ve Pazar Standartları",
        "paragraphs": [
          "Hindistan Sağlık Turizmi ile Türkiye Karşılaştırması, sağlık turizmi ekosisteminde hem hizmet sunucuları (hastaneler ve klinikler) hem de hizmet arayan uluslararası hastalar açısından temel bir dinamiktir.",
          "Türkiye, sahip olduğu güçlü hekim kadrosu, modern teknolojik altyapısı ve akredite sağlık tesisleriyle hindistan sağlık turizmi alanında küresel ölçekte lider destinasyonlardan biridir. Bu süreçte doğru bilgilendirme ve şeffaf hasta iletişimi esastır."
        ],
        "bulletPoints": [
          "hindistan sağlık turizmi kapsamında sunulan hizmetlerin uluslararası standartlara (JCI, TEMOS, SKS) uygunluğu.",
          "Yabancı hasta adaylarının kendi ana dillerinde doğru bilgilendirilmesi ve E-E-A-T güven ilkeleri.",
          "Mevzuata uygun, kanıtsız garanti içermeyen profesyonel bilgilendirme ve şeffaf süreç yönetimi."
        ]
      },
      {
        "heading": "Süreç ve Uygulama Kriterleri",
        "paragraphs": [
          "Hindistan Sağlık Turizmi ile Türkiye Karşılaştırması sürecinde kurumsal başarı elde etmek için operasyonel, hukuki ve dijital pazarlama adımlarının entegre biçimde yürütülmesi gerekir."
        ],
        "table": {
          "headers": [
            "Süreç Adımı",
            "Temel Gereksinim",
            "Beklenen Çıktı"
          ],
          "rows": [
            [
              "Stratejik Planlama",
              "Hedef pazar & branş analizi",
              "Doğru hasta profili belirleme"
            ],
            [
              "Yasal Uygunluk",
              "Sağlık Bakanlığı & ilgili mevzuat",
              "Yetkili ve güvenli hizmet sunumu"
            ],
            [
              "Dijital Entegrasyon",
              "Çok dilli web & CRM altyapısı",
              "Hızlı ve nitelikli hasta karşılama"
            ],
            [
              "Hasta Deneyimi",
              "Uçtan uca refakat & takip",
              "Yüksek hasta memnuniyeti ve tavsiye"
            ]
          ]
        },
        "callout": {
          "title": "Mevzuat ve Kalite Notu",
          "text": "Sağlık turizmi kapsamındaki tüm faaliyetler T.C. Sağlık Bakanlığı Sağlık Hizmetleri Genel Müdürlüğü ve ilgili resmî yönetmelik hükümleri doğrultusunda yürütülmelidir.",
          "type": "info"
        }
      }
    ],
    "faqs": [
      {
        "q": "Hindistan Sağlık Turizmi ile Türkiye Karşılaştırması konusunda dikkat edilmesi gereken en önemli husus nedir?",
        "a": "En önemli husus, tüm süreçlerin T.C. Sağlık Bakanlığı mevzuatına, uluslararası hasta haklarına ve etik tanıtım kurallarına tam uyumlu olarak yürütülmesidir."
      },
      {
        "q": "hindistan sağlık turizmi ile ilgili resmi bilgilere nereden ulaşılabilir?",
        "a": "Sağlık Turizmi Daire Başkanlığı (shgmturizmdb.saglik.gov.tr) ve Türkiye'nin resmî sağlık portalı HealthTürkiye (healthturkiye.gov.tr) üzerinden doğrulanmış verilere ulaşılabilir."
      },
      {
        "q": "Bu alanda ajans desteği veya danışmanlık ne sağlar?",
        "a": "Doğru strateji, mevzuata uygun çok dilli dijital varlık yönetimi ve uluslararası hasta adaylarının güvenini kazanan sürdürülebilir bir büyüme altyapısı sağlar."
      }
    ],
    "officialSources": [
      {
        "title": "HealthTürkiye ana sayfa",
        "url": "https://healthturkiye.gov.tr/tr/homepage"
      },
      {
        "title": "HealthTürkiye hastaneler listesi",
        "url": "https://healthturkiye.gov.tr/tr/hospitals-list"
      },
      {
        "title": "Sağlık Turizmi Daire Başkanlığı",
        "url": "https://shgmturizmdb.saglik.gov.tr/"
      }
    ],
    "internalLinks": [
      {
        "title": "Almanya’da Sağlık Turizmi: Türkiye’den Hizmet Alma Rehberi",
        "url": "/almanya-saglik-turizmi"
      },
      {
        "title": "Amerika Sağlık Turizmi Pazarı ve Türkiye Fırsatları",
        "url": "/amerika-saglik-turizmi"
      },
      {
        "title": "Brezilya Sağlık Turizmi Pazarı",
        "url": "/brezilya-saglik-turizmi"
      }
    ]
  },
  {
    "id": "K075",
    "slug": "hollanda-saglik-turizmi",
    "url": "/hollanda-saglik-turizmi",
    "category": "Ülke pazarları",
    "title": "Hollanda Sağlık Turizmi ve Türkiye’ye Hasta Kazanma Stratejisi",
    "h1": "Hollanda Sağlık Turizmi ve Türkiye’ye Hasta Kazanma Stratejisi",
    "seoTitle": "Hollanda Sağlık Turizmi ve Türkiye’ye Hasta Kazanma Stratejisi | Overseas Marketing",
    "metaDesc": "Hollanda Sağlık Turizmi ve Türkiye’ye Hasta Kazanma Stratejisi. hollanda sağlık turizmi hakkında 2026 güncel mevzuatı, süreç analizleri, resmi başvuru kriterleri ve uzman stratejileri.",
    "primaryKeyword": "hollanda sağlık turizmi",
    "secondaryKeywords": [
      "almanya da sağlık turizmi",
      "sağlık turizmi reklam",
      "sağlık turizmi web sitesi"
    ],
    "searchIntent": "Ülke ticari",
    "funnel": "MOFU",
    "readTime": "6-8 dk okuma",
    "publishedDate": "2026",
    "author": "Overseas Medikal SEO Ekibi",
    "reviewer": "Sağlık Turizmi Mevzuat Masası",
    "quickAnswer": "Hollanda Sağlık Turizmi ve Türkiye’ye Hasta Kazanma Stratejisi, uluslararası sağlık turizmi sektöründe faaliyet gösteren klinik, hastane, aracı kurum ve hekimler için kritik bir konudur. Bu rehber; hollanda sağlık turizmi konusundaki yasal gereklilikleri, uygulama adımlarını ve dijital hasta kazanımı dinamiklerini en güncel veriler ışığında sunar.",
    "sections": [
      {
        "heading": "Hollanda Sağlık Turizmi ve Türkiye’ye Hasta Kazanma Stratejisi Genel Bakış ve Kapsamı",
        "subheading": "2026 Mevzuat ve Pazar Standartları",
        "paragraphs": [
          "Hollanda Sağlık Turizmi ve Türkiye’ye Hasta Kazanma Stratejisi, sağlık turizmi ekosisteminde hem hizmet sunucuları (hastaneler ve klinikler) hem de hizmet arayan uluslararası hastalar açısından temel bir dinamiktir.",
          "Türkiye, sahip olduğu güçlü hekim kadrosu, modern teknolojik altyapısı ve akredite sağlık tesisleriyle hollanda sağlık turizmi alanında küresel ölçekte lider destinasyonlardan biridir. Bu süreçte doğru bilgilendirme ve şeffaf hasta iletişimi esastır."
        ],
        "bulletPoints": [
          "hollanda sağlık turizmi kapsamında sunulan hizmetlerin uluslararası standartlara (JCI, TEMOS, SKS) uygunluğu.",
          "Yabancı hasta adaylarının kendi ana dillerinde doğru bilgilendirilmesi ve E-E-A-T güven ilkeleri.",
          "Mevzuata uygun, kanıtsız garanti içermeyen profesyonel bilgilendirme ve şeffaf süreç yönetimi."
        ]
      },
      {
        "heading": "Süreç ve Uygulama Kriterleri",
        "paragraphs": [
          "Hollanda Sağlık Turizmi ve Türkiye’ye Hasta Kazanma Stratejisi sürecinde kurumsal başarı elde etmek için operasyonel, hukuki ve dijital pazarlama adımlarının entegre biçimde yürütülmesi gerekir."
        ],
        "table": {
          "headers": [
            "Süreç Adımı",
            "Temel Gereksinim",
            "Beklenen Çıktı"
          ],
          "rows": [
            [
              "Stratejik Planlama",
              "Hedef pazar & branş analizi",
              "Doğru hasta profili belirleme"
            ],
            [
              "Yasal Uygunluk",
              "Sağlık Bakanlığı & ilgili mevzuat",
              "Yetkili ve güvenli hizmet sunumu"
            ],
            [
              "Dijital Entegrasyon",
              "Çok dilli web & CRM altyapısı",
              "Hızlı ve nitelikli hasta karşılama"
            ],
            [
              "Hasta Deneyimi",
              "Uçtan uca refakat & takip",
              "Yüksek hasta memnuniyeti ve tavsiye"
            ]
          ]
        },
        "callout": {
          "title": "Mevzuat ve Kalite Notu",
          "text": "Sağlık turizmi kapsamındaki tüm faaliyetler T.C. Sağlık Bakanlığı Sağlık Hizmetleri Genel Müdürlüğü ve ilgili resmî yönetmelik hükümleri doğrultusunda yürütülmelidir.",
          "type": "info"
        }
      }
    ],
    "faqs": [
      {
        "q": "Hollanda Sağlık Turizmi ve Türkiye’ye Hasta Kazanma Stratejisi konusunda dikkat edilmesi gereken en önemli husus nedir?",
        "a": "En önemli husus, tüm süreçlerin T.C. Sağlık Bakanlığı mevzuatına, uluslararası hasta haklarına ve etik tanıtım kurallarına tam uyumlu olarak yürütülmesidir."
      },
      {
        "q": "hollanda sağlık turizmi ile ilgili resmi bilgilere nereden ulaşılabilir?",
        "a": "Sağlık Turizmi Daire Başkanlığı (shgmturizmdb.saglik.gov.tr) ve Türkiye'nin resmî sağlık portalı HealthTürkiye (healthturkiye.gov.tr) üzerinden doğrulanmış verilere ulaşılabilir."
      },
      {
        "q": "Bu alanda ajans desteği veya danışmanlık ne sağlar?",
        "a": "Doğru strateji, mevzuata uygun çok dilli dijital varlık yönetimi ve uluslararası hasta adaylarının güvenini kazanan sürdürülebilir bir büyüme altyapısı sağlar."
      }
    ],
    "officialSources": [
      {
        "title": "HealthTürkiye ana sayfa",
        "url": "https://healthturkiye.gov.tr/tr/homepage"
      },
      {
        "title": "HealthTürkiye hastaneler listesi",
        "url": "https://healthturkiye.gov.tr/tr/hospitals-list"
      },
      {
        "title": "Sağlık Turizmi Daire Başkanlığı",
        "url": "https://shgmturizmdb.saglik.gov.tr/"
      }
    ],
    "internalLinks": [
      {
        "title": "Almanya’da Sağlık Turizmi: Türkiye’den Hizmet Alma Rehberi",
        "url": "/almanya-saglik-turizmi"
      },
      {
        "title": "Amerika Sağlık Turizmi Pazarı ve Türkiye Fırsatları",
        "url": "/amerika-saglik-turizmi"
      },
      {
        "title": "Brezilya Sağlık Turizmi Pazarı",
        "url": "/brezilya-saglik-turizmi"
      }
    ]
  },
  {
    "id": "K076",
    "slug": "kuba-saglik-turizmi",
    "url": "/kuba-saglik-turizmi",
    "category": "Ülke pazarları",
    "title": "Küba Sağlık Turizmi Sistemi",
    "h1": "Küba Sağlık Turizmi Sistemi",
    "seoTitle": "Küba Sağlık Turizmi Sistemi | Overseas Marketing",
    "metaDesc": "Küba Sağlık Turizmi Sistemi. küba sağlık turizmi hakkında 2026 güncel mevzuatı, süreç analizleri, resmi başvuru kriterleri ve uzman stratejileri.",
    "primaryKeyword": "küba sağlık turizmi",
    "secondaryKeywords": [
      "küba da sağlık turizmi",
      "dünyada sağlık turizmi",
      "sağlık turizmi çeşitleri"
    ],
    "searchIntent": "Ülke araştırması",
    "funnel": "TOFU",
    "readTime": "6-8 dk okuma",
    "publishedDate": "2026",
    "author": "Overseas Medikal SEO Ekibi",
    "reviewer": "Sağlık Turizmi Mevzuat Masası",
    "quickAnswer": "Küba Sağlık Turizmi Sistemi, uluslararası sağlık turizmi sektöründe faaliyet gösteren klinik, hastane, aracı kurum ve hekimler için kritik bir konudur. Bu rehber; küba sağlık turizmi konusundaki yasal gereklilikleri, uygulama adımlarını ve dijital hasta kazanımı dinamiklerini en güncel veriler ışığında sunar.",
    "sections": [
      {
        "heading": "Küba Sağlık Turizmi Sistemi Genel Bakış ve Kapsamı",
        "subheading": "2026 Mevzuat ve Pazar Standartları",
        "paragraphs": [
          "Küba Sağlık Turizmi Sistemi, sağlık turizmi ekosisteminde hem hizmet sunucuları (hastaneler ve klinikler) hem de hizmet arayan uluslararası hastalar açısından temel bir dinamiktir.",
          "Türkiye, sahip olduğu güçlü hekim kadrosu, modern teknolojik altyapısı ve akredite sağlık tesisleriyle küba sağlık turizmi alanında küresel ölçekte lider destinasyonlardan biridir. Bu süreçte doğru bilgilendirme ve şeffaf hasta iletişimi esastır."
        ],
        "bulletPoints": [
          "küba sağlık turizmi kapsamında sunulan hizmetlerin uluslararası standartlara (JCI, TEMOS, SKS) uygunluğu.",
          "Yabancı hasta adaylarının kendi ana dillerinde doğru bilgilendirilmesi ve E-E-A-T güven ilkeleri.",
          "Mevzuata uygun, kanıtsız garanti içermeyen profesyonel bilgilendirme ve şeffaf süreç yönetimi."
        ]
      },
      {
        "heading": "Süreç ve Uygulama Kriterleri",
        "paragraphs": [
          "Küba Sağlık Turizmi Sistemi sürecinde kurumsal başarı elde etmek için operasyonel, hukuki ve dijital pazarlama adımlarının entegre biçimde yürütülmesi gerekir."
        ],
        "table": {
          "headers": [
            "Süreç Adımı",
            "Temel Gereksinim",
            "Beklenen Çıktı"
          ],
          "rows": [
            [
              "Stratejik Planlama",
              "Hedef pazar & branş analizi",
              "Doğru hasta profili belirleme"
            ],
            [
              "Yasal Uygunluk",
              "Sağlık Bakanlığı & ilgili mevzuat",
              "Yetkili ve güvenli hizmet sunumu"
            ],
            [
              "Dijital Entegrasyon",
              "Çok dilli web & CRM altyapısı",
              "Hızlı ve nitelikli hasta karşılama"
            ],
            [
              "Hasta Deneyimi",
              "Uçtan uca refakat & takip",
              "Yüksek hasta memnuniyeti ve tavsiye"
            ]
          ]
        },
        "callout": {
          "title": "Mevzuat ve Kalite Notu",
          "text": "Sağlık turizmi kapsamındaki tüm faaliyetler T.C. Sağlık Bakanlığı Sağlık Hizmetleri Genel Müdürlüğü ve ilgili resmî yönetmelik hükümleri doğrultusunda yürütülmelidir.",
          "type": "info"
        }
      }
    ],
    "faqs": [
      {
        "q": "Küba Sağlık Turizmi Sistemi konusunda dikkat edilmesi gereken en önemli husus nedir?",
        "a": "En önemli husus, tüm süreçlerin T.C. Sağlık Bakanlığı mevzuatına, uluslararası hasta haklarına ve etik tanıtım kurallarına tam uyumlu olarak yürütülmesidir."
      },
      {
        "q": "küba sağlık turizmi ile ilgili resmi bilgilere nereden ulaşılabilir?",
        "a": "Sağlık Turizmi Daire Başkanlığı (shgmturizmdb.saglik.gov.tr) ve Türkiye'nin resmî sağlık portalı HealthTürkiye (healthturkiye.gov.tr) üzerinden doğrulanmış verilere ulaşılabilir."
      },
      {
        "q": "Bu alanda ajans desteği veya danışmanlık ne sağlar?",
        "a": "Doğru strateji, mevzuata uygun çok dilli dijital varlık yönetimi ve uluslararası hasta adaylarının güvenini kazanan sürdürülebilir bir büyüme altyapısı sağlar."
      }
    ],
    "officialSources": [
      {
        "title": "HealthTürkiye ana sayfa",
        "url": "https://healthturkiye.gov.tr/tr/homepage"
      },
      {
        "title": "HealthTürkiye hastaneler listesi",
        "url": "https://healthturkiye.gov.tr/tr/hospitals-list"
      },
      {
        "title": "Sağlık Turizmi Daire Başkanlığı",
        "url": "https://shgmturizmdb.saglik.gov.tr/"
      }
    ],
    "internalLinks": [
      {
        "title": "Almanya’da Sağlık Turizmi: Türkiye’den Hizmet Alma Rehberi",
        "url": "/almanya-saglik-turizmi"
      },
      {
        "title": "Amerika Sağlık Turizmi Pazarı ve Türkiye Fırsatları",
        "url": "/amerika-saglik-turizmi"
      },
      {
        "title": "Brezilya Sağlık Turizmi Pazarı",
        "url": "/brezilya-saglik-turizmi"
      }
    ]
  },
  {
    "id": "K077",
    "slug": "kuba-saglik-turizmi-nasil-yapiliyor",
    "url": "/kuba-saglik-turizmi/nasil-yapiliyor",
    "category": "Ülke pazarları",
    "title": "Küba’da Sağlık Turizmi Nasıl Yapılıyor?",
    "h1": "Küba’da Sağlık Turizmi Nasıl Yapılıyor?",
    "seoTitle": "Küba’da Sağlık Turizmi Nasıl Yapılıyor? | Overseas Marketing",
    "metaDesc": "Küba’da Sağlık Turizmi Nasıl Yapılıyor?. küba da sağlık turizmi hakkında 2026 güncel mevzuatı, süreç analizleri, resmi başvuru kriterleri ve uzman stratejileri.",
    "primaryKeyword": "küba da sağlık turizmi",
    "secondaryKeywords": [
      "küba sağlık turizmi",
      "dünyada sağlık turizmi",
      "medikal sağlık turizmi"
    ],
    "searchIntent": "Ülke araştırması",
    "funnel": "TOFU",
    "readTime": "6-8 dk okuma",
    "publishedDate": "2026",
    "author": "Overseas Medikal SEO Ekibi",
    "reviewer": "Sağlık Turizmi Mevzuat Masası",
    "quickAnswer": "Küba’da Sağlık Turizmi Nasıl Yapılıyor?, uluslararası sağlık turizmi sektöründe faaliyet gösteren klinik, hastane, aracı kurum ve hekimler için kritik bir konudur. Bu rehber; küba da sağlık turizmi konusundaki yasal gereklilikleri, uygulama adımlarını ve dijital hasta kazanımı dinamiklerini en güncel veriler ışığında sunar.",
    "sections": [
      {
        "heading": "Küba’da Sağlık Turizmi Nasıl Yapılıyor? Genel Bakış ve Kapsamı",
        "subheading": "2026 Mevzuat ve Pazar Standartları",
        "paragraphs": [
          "Küba’da Sağlık Turizmi Nasıl Yapılıyor?, sağlık turizmi ekosisteminde hem hizmet sunucuları (hastaneler ve klinikler) hem de hizmet arayan uluslararası hastalar açısından temel bir dinamiktir.",
          "Türkiye, sahip olduğu güçlü hekim kadrosu, modern teknolojik altyapısı ve akredite sağlık tesisleriyle küba da sağlık turizmi alanında küresel ölçekte lider destinasyonlardan biridir. Bu süreçte doğru bilgilendirme ve şeffaf hasta iletişimi esastır."
        ],
        "bulletPoints": [
          "küba da sağlık turizmi kapsamında sunulan hizmetlerin uluslararası standartlara (JCI, TEMOS, SKS) uygunluğu.",
          "Yabancı hasta adaylarının kendi ana dillerinde doğru bilgilendirilmesi ve E-E-A-T güven ilkeleri.",
          "Mevzuata uygun, kanıtsız garanti içermeyen profesyonel bilgilendirme ve şeffaf süreç yönetimi."
        ]
      },
      {
        "heading": "Süreç ve Uygulama Kriterleri",
        "paragraphs": [
          "Küba’da Sağlık Turizmi Nasıl Yapılıyor? sürecinde kurumsal başarı elde etmek için operasyonel, hukuki ve dijital pazarlama adımlarının entegre biçimde yürütülmesi gerekir."
        ],
        "table": {
          "headers": [
            "Süreç Adımı",
            "Temel Gereksinim",
            "Beklenen Çıktı"
          ],
          "rows": [
            [
              "Stratejik Planlama",
              "Hedef pazar & branş analizi",
              "Doğru hasta profili belirleme"
            ],
            [
              "Yasal Uygunluk",
              "Sağlık Bakanlığı & ilgili mevzuat",
              "Yetkili ve güvenli hizmet sunumu"
            ],
            [
              "Dijital Entegrasyon",
              "Çok dilli web & CRM altyapısı",
              "Hızlı ve nitelikli hasta karşılama"
            ],
            [
              "Hasta Deneyimi",
              "Uçtan uca refakat & takip",
              "Yüksek hasta memnuniyeti ve tavsiye"
            ]
          ]
        },
        "callout": {
          "title": "Mevzuat ve Kalite Notu",
          "text": "Sağlık turizmi kapsamındaki tüm faaliyetler T.C. Sağlık Bakanlığı Sağlık Hizmetleri Genel Müdürlüğü ve ilgili resmî yönetmelik hükümleri doğrultusunda yürütülmelidir.",
          "type": "info"
        }
      }
    ],
    "faqs": [
      {
        "q": "Küba’da Sağlık Turizmi Nasıl Yapılıyor? konusunda dikkat edilmesi gereken en önemli husus nedir?",
        "a": "En önemli husus, tüm süreçlerin T.C. Sağlık Bakanlığı mevzuatına, uluslararası hasta haklarına ve etik tanıtım kurallarına tam uyumlu olarak yürütülmesidir."
      },
      {
        "q": "küba da sağlık turizmi ile ilgili resmi bilgilere nereden ulaşılabilir?",
        "a": "Sağlık Turizmi Daire Başkanlığı (shgmturizmdb.saglik.gov.tr) ve Türkiye'nin resmî sağlık portalı HealthTürkiye (healthturkiye.gov.tr) üzerinden doğrulanmış verilere ulaşılabilir."
      },
      {
        "q": "Bu alanda ajans desteği veya danışmanlık ne sağlar?",
        "a": "Doğru strateji, mevzuata uygun çok dilli dijital varlık yönetimi ve uluslararası hasta adaylarının güvenini kazanan sürdürülebilir bir büyüme altyapısı sağlar."
      }
    ],
    "officialSources": [
      {
        "title": "HealthTürkiye ana sayfa",
        "url": "https://healthturkiye.gov.tr/tr/homepage"
      },
      {
        "title": "HealthTürkiye hastaneler listesi",
        "url": "https://healthturkiye.gov.tr/tr/hospitals-list"
      },
      {
        "title": "Sağlık Turizmi Daire Başkanlığı",
        "url": "https://shgmturizmdb.saglik.gov.tr/"
      }
    ],
    "internalLinks": [
      {
        "title": "Almanya’da Sağlık Turizmi: Türkiye’den Hizmet Alma Rehberi",
        "url": "/almanya-saglik-turizmi"
      },
      {
        "title": "Amerika Sağlık Turizmi Pazarı ve Türkiye Fırsatları",
        "url": "/amerika-saglik-turizmi"
      },
      {
        "title": "Brezilya Sağlık Turizmi Pazarı",
        "url": "/brezilya-saglik-turizmi"
      }
    ]
  },
  {
    "id": "K078",
    "slug": "longevita-saglik-turizmi",
    "url": "/longevita-saglik-turizmi",
    "category": "Ülke pazarları",
    "title": "Longevita Sağlık Turizmi Hakkında Bilinmesi Gerekenler",
    "h1": "Longevita Sağlık Turizmi Hakkında Bilinmesi Gerekenler",
    "seoTitle": "Longevita Sağlık Turizmi Hakkında Bilinmesi Gerekenler | Overseas Marketing",
    "metaDesc": "Longevita Sağlık Turizmi Hakkında Bilinmesi Gerekenler. longevita sağlık turizmi hakkında 2026 güncel mevzuatı, süreç analizleri, resmi başvuru kriterleri ve uzman stratejileri.",
    "primaryKeyword": "longevita sağlık turizmi",
    "secondaryKeywords": [
      "sağlık turizmi firmaları",
      "sağlık turizmi acentaları",
      "sağlık turizmi yetki belgesi"
    ],
    "searchIntent": "Marka araştırması",
    "funnel": "MOFU",
    "readTime": "6-8 dk okuma",
    "publishedDate": "2026",
    "author": "Overseas Medikal SEO Ekibi",
    "reviewer": "Sağlık Turizmi Mevzuat Masası",
    "quickAnswer": "Longevita Sağlık Turizmi Hakkında Bilinmesi Gerekenler, uluslararası sağlık turizmi sektöründe faaliyet gösteren klinik, hastane, aracı kurum ve hekimler için kritik bir konudur. Bu rehber; longevita sağlık turizmi konusundaki yasal gereklilikleri, uygulama adımlarını ve dijital hasta kazanımı dinamiklerini en güncel veriler ışığında sunar.",
    "sections": [
      {
        "heading": "Longevita Sağlık Turizmi Hakkında Bilinmesi Gerekenler Genel Bakış ve Kapsamı",
        "subheading": "2026 Mevzuat ve Pazar Standartları",
        "paragraphs": [
          "Longevita Sağlık Turizmi Hakkında Bilinmesi Gerekenler, sağlık turizmi ekosisteminde hem hizmet sunucuları (hastaneler ve klinikler) hem de hizmet arayan uluslararası hastalar açısından temel bir dinamiktir.",
          "Türkiye, sahip olduğu güçlü hekim kadrosu, modern teknolojik altyapısı ve akredite sağlık tesisleriyle longevita sağlık turizmi alanında küresel ölçekte lider destinasyonlardan biridir. Bu süreçte doğru bilgilendirme ve şeffaf hasta iletişimi esastır."
        ],
        "bulletPoints": [
          "longevita sağlık turizmi kapsamında sunulan hizmetlerin uluslararası standartlara (JCI, TEMOS, SKS) uygunluğu.",
          "Yabancı hasta adaylarının kendi ana dillerinde doğru bilgilendirilmesi ve E-E-A-T güven ilkeleri.",
          "Mevzuata uygun, kanıtsız garanti içermeyen profesyonel bilgilendirme ve şeffaf süreç yönetimi."
        ]
      },
      {
        "heading": "Süreç ve Uygulama Kriterleri",
        "paragraphs": [
          "Longevita Sağlık Turizmi Hakkında Bilinmesi Gerekenler sürecinde kurumsal başarı elde etmek için operasyonel, hukuki ve dijital pazarlama adımlarının entegre biçimde yürütülmesi gerekir."
        ],
        "table": {
          "headers": [
            "Süreç Adımı",
            "Temel Gereksinim",
            "Beklenen Çıktı"
          ],
          "rows": [
            [
              "Stratejik Planlama",
              "Hedef pazar & branş analizi",
              "Doğru hasta profili belirleme"
            ],
            [
              "Yasal Uygunluk",
              "Sağlık Bakanlığı & ilgili mevzuat",
              "Yetkili ve güvenli hizmet sunumu"
            ],
            [
              "Dijital Entegrasyon",
              "Çok dilli web & CRM altyapısı",
              "Hızlı ve nitelikli hasta karşılama"
            ],
            [
              "Hasta Deneyimi",
              "Uçtan uca refakat & takip",
              "Yüksek hasta memnuniyeti ve tavsiye"
            ]
          ]
        },
        "callout": {
          "title": "Mevzuat ve Kalite Notu",
          "text": "Sağlık turizmi kapsamındaki tüm faaliyetler T.C. Sağlık Bakanlığı Sağlık Hizmetleri Genel Müdürlüğü ve ilgili resmî yönetmelik hükümleri doğrultusunda yürütülmelidir.",
          "type": "info"
        }
      }
    ],
    "faqs": [
      {
        "q": "Longevita Sağlık Turizmi Hakkında Bilinmesi Gerekenler konusunda dikkat edilmesi gereken en önemli husus nedir?",
        "a": "En önemli husus, tüm süreçlerin T.C. Sağlık Bakanlığı mevzuatına, uluslararası hasta haklarına ve etik tanıtım kurallarına tam uyumlu olarak yürütülmesidir."
      },
      {
        "q": "longevita sağlık turizmi ile ilgili resmi bilgilere nereden ulaşılabilir?",
        "a": "Sağlık Turizmi Daire Başkanlığı (shgmturizmdb.saglik.gov.tr) ve Türkiye'nin resmî sağlık portalı HealthTürkiye (healthturkiye.gov.tr) üzerinden doğrulanmış verilere ulaşılabilir."
      },
      {
        "q": "Bu alanda ajans desteği veya danışmanlık ne sağlar?",
        "a": "Doğru strateji, mevzuata uygun çok dilli dijital varlık yönetimi ve uluslararası hasta adaylarının güvenini kazanan sürdürülebilir bir büyüme altyapısı sağlar."
      }
    ],
    "officialSources": [
      {
        "title": "HealthTürkiye ana sayfa",
        "url": "https://healthturkiye.gov.tr/tr/homepage"
      },
      {
        "title": "HealthTürkiye hastaneler listesi",
        "url": "https://healthturkiye.gov.tr/tr/hospitals-list"
      },
      {
        "title": "Sağlık Turizmi Daire Başkanlığı",
        "url": "https://shgmturizmdb.saglik.gov.tr/"
      }
    ],
    "internalLinks": [
      {
        "title": "Almanya’da Sağlık Turizmi: Türkiye’den Hizmet Alma Rehberi",
        "url": "/almanya-saglik-turizmi"
      },
      {
        "title": "Amerika Sağlık Turizmi Pazarı ve Türkiye Fırsatları",
        "url": "/amerika-saglik-turizmi"
      },
      {
        "title": "Brezilya Sağlık Turizmi Pazarı",
        "url": "/brezilya-saglik-turizmi"
      }
    ]
  },
  {
    "id": "K079",
    "slug": "saglik-turizmi-is-ilanlari",
    "url": "/saglik-turizmi-is-ilanlari",
    "category": "Eğitim ve kariyer",
    "title": "Sağlık Turizmi İş İlanlarında Aranan Pozisyonlar",
    "h1": "Sağlık Turizmi İş İlanlarında Aranan Pozisyonlar",
    "seoTitle": "Sağlık Turizmi İş İlanlarında Aranan Pozisyonlar | Overseas Marketing",
    "metaDesc": "Sağlık Turizmi İş İlanlarında Aranan Pozisyonlar. sağlık turizmi iş ilanları hakkında 2026 güncel mevzuatı, süreç analizleri, resmi başvuru kriterleri ve uzman stratejileri.",
    "primaryKeyword": "sağlık turizmi iş ilanları",
    "secondaryKeywords": [
      "sağlık turizmi maaşları",
      "sağlık turizmi işletmeciliği",
      "sağlık turizmi işletmeciliği ne iş yapar"
    ],
    "searchIntent": "Kariyer",
    "funnel": "TOFU",
    "readTime": "6-8 dk okuma",
    "publishedDate": "2026",
    "author": "Overseas Medikal SEO Ekibi",
    "reviewer": "Sağlık Turizmi Mevzuat Masası",
    "quickAnswer": "Sağlık Turizmi İş İlanlarında Aranan Pozisyonlar, uluslararası sağlık turizmi sektöründe faaliyet gösteren klinik, hastane, aracı kurum ve hekimler için kritik bir konudur. Bu rehber; sağlık turizmi iş ilanları konusundaki yasal gereklilikleri, uygulama adımlarını ve dijital hasta kazanımı dinamiklerini en güncel veriler ışığında sunar.",
    "sections": [
      {
        "heading": "Sağlık Turizmi İş İlanlarında Aranan Pozisyonlar Genel Bakış ve Kapsamı",
        "subheading": "2026 Mevzuat ve Pazar Standartları",
        "paragraphs": [
          "Sağlık Turizmi İş İlanlarında Aranan Pozisyonlar, sağlık turizmi ekosisteminde hem hizmet sunucuları (hastaneler ve klinikler) hem de hizmet arayan uluslararası hastalar açısından temel bir dinamiktir.",
          "Türkiye, sahip olduğu güçlü hekim kadrosu, modern teknolojik altyapısı ve akredite sağlık tesisleriyle sağlık turizmi iş ilanları alanında küresel ölçekte lider destinasyonlardan biridir. Bu süreçte doğru bilgilendirme ve şeffaf hasta iletişimi esastır."
        ],
        "bulletPoints": [
          "sağlık turizmi iş ilanları kapsamında sunulan hizmetlerin uluslararası standartlara (JCI, TEMOS, SKS) uygunluğu.",
          "Yabancı hasta adaylarının kendi ana dillerinde doğru bilgilendirilmesi ve E-E-A-T güven ilkeleri.",
          "Mevzuata uygun, kanıtsız garanti içermeyen profesyonel bilgilendirme ve şeffaf süreç yönetimi."
        ]
      },
      {
        "heading": "Süreç ve Uygulama Kriterleri",
        "paragraphs": [
          "Sağlık Turizmi İş İlanlarında Aranan Pozisyonlar sürecinde kurumsal başarı elde etmek için operasyonel, hukuki ve dijital pazarlama adımlarının entegre biçimde yürütülmesi gerekir."
        ],
        "table": {
          "headers": [
            "Süreç Adımı",
            "Temel Gereksinim",
            "Beklenen Çıktı"
          ],
          "rows": [
            [
              "Stratejik Planlama",
              "Hedef pazar & branş analizi",
              "Doğru hasta profili belirleme"
            ],
            [
              "Yasal Uygunluk",
              "Sağlık Bakanlığı & ilgili mevzuat",
              "Yetkili ve güvenli hizmet sunumu"
            ],
            [
              "Dijital Entegrasyon",
              "Çok dilli web & CRM altyapısı",
              "Hızlı ve nitelikli hasta karşılama"
            ],
            [
              "Hasta Deneyimi",
              "Uçtan uca refakat & takip",
              "Yüksek hasta memnuniyeti ve tavsiye"
            ]
          ]
        },
        "callout": {
          "title": "Mevzuat ve Kalite Notu",
          "text": "Sağlık turizmi kapsamındaki tüm faaliyetler T.C. Sağlık Bakanlığı Sağlık Hizmetleri Genel Müdürlüğü ve ilgili resmî yönetmelik hükümleri doğrultusunda yürütülmelidir.",
          "type": "info"
        }
      }
    ],
    "faqs": [
      {
        "q": "Sağlık Turizmi İş İlanlarında Aranan Pozisyonlar konusunda dikkat edilmesi gereken en önemli husus nedir?",
        "a": "En önemli husus, tüm süreçlerin T.C. Sağlık Bakanlığı mevzuatına, uluslararası hasta haklarına ve etik tanıtım kurallarına tam uyumlu olarak yürütülmesidir."
      },
      {
        "q": "sağlık turizmi iş ilanları ile ilgili resmi bilgilere nereden ulaşılabilir?",
        "a": "Sağlık Turizmi Daire Başkanlığı (shgmturizmdb.saglik.gov.tr) ve Türkiye'nin resmî sağlık portalı HealthTürkiye (healthturkiye.gov.tr) üzerinden doğrulanmış verilere ulaşılabilir."
      },
      {
        "q": "Bu alanda ajans desteği veya danışmanlık ne sağlar?",
        "a": "Doğru strateji, mevzuata uygun çok dilli dijital varlık yönetimi ve uluslararası hasta adaylarının güvenini kazanan sürdürülebilir bir büyüme altyapısı sağlar."
      }
    ],
    "officialSources": [
      {
        "title": "Sağlık Turizmi Daire Başkanlığı",
        "url": "https://shgmturizmdb.saglik.gov.tr/"
      },
      {
        "title": "HealthTürkiye ana sayfa",
        "url": "https://healthturkiye.gov.tr/tr/homepage"
      }
    ],
    "internalLinks": [
      {
        "title": "Sağlık Turizmi İşletmeciliği Taban Puanları",
        "url": "/saglik-turizmi-isletmeciligi/taban-puanlari"
      },
      {
        "title": "Sağlık Turizmi İşletmeciliği DGS Geçiş Bölümleri",
        "url": "/saglik-turizmi-isletmeciligi/dgs"
      },
      {
        "title": "Cumhuriyet Üniversitesi Sağlık Turizmi İşletmeciliği Bölümü",
        "url": "/cumhuriyet-universitesi-saglik-turizmi-isletmeciligi"
      }
    ]
  },
  {
    "id": "K080",
    "slug": "saglik-turizmi-isletmeciligi-taban-puanlari",
    "url": "/saglik-turizmi-isletmeciligi/taban-puanlari",
    "category": "Eğitim ve kariyer",
    "title": "Sağlık Turizmi İşletmeciliği Taban Puanları",
    "h1": "Sağlık Turizmi İşletmeciliği Taban Puanları",
    "seoTitle": "Sağlık Turizmi İşletmeciliği Taban Puanları | Overseas Marketing",
    "metaDesc": "Sağlık Turizmi İşletmeciliği Taban Puanları. sağlık turizmi işletmeciliği taban puanları hakkında 2026 güncel mevzuatı, süreç analizleri, resmi başvuru kriterleri ve uzman stratejileri.",
    "primaryKeyword": "sağlık turizmi işletmeciliği taban puanları",
    "secondaryKeywords": [
      "sağlık turizmi işletmeciliği",
      "sağlık turizmi işletmeciliği dgs geçiş bölümleri",
      "sağlık turizmi maaşları"
    ],
    "searchIntent": "Eğitim araştırması",
    "funnel": "TOFU",
    "readTime": "6-8 dk okuma",
    "publishedDate": "2026",
    "author": "Overseas Medikal SEO Ekibi",
    "reviewer": "Sağlık Turizmi Mevzuat Masası",
    "quickAnswer": "Sağlık Turizmi İşletmeciliği (Önlisans - TYT) ve Sağlık Yönetimi (Lisans - Eşit Ağırlık) programlarının 2025/2026 taban puanları devlet üniversitelerinde 230 - 325 puan, başarı sıralamaları ise 350.000 ile 850.000 bandında gerçekleşmiştir. Mezunlar yetkili aracı kurumlarda, hastanelerin uluslararası hasta departmanlarında ve sağlık turizmi ajanslarında hasta koordinatörü ve operasyon yöneticisi olarak istihdam edilmektedir.",
    "sections": [
      {
        "heading": "Sağlık Turizmi ve Sağlık Yönetimi Bölümleri Taban Puanları",
        "subheading": "Önlisans ve Lisans Üniversite Giriş Verileri",
        "paragraphs": [
          "Sağlık turizmi sektörünün hızla büyümesi, üniversitelerin Sağlık Turizmi İşletmeciliği (2 yıllık) ve Sağlık Yönetimi (4 yıllık) bölümlerine olan talebi artırmıştır.",
          "Önlisans programlarına YKS TYT puanıyla, lisans programlarına ise EA (Eşit Ağırlık) puan türüyle yerleştirme yapılmaktadır."
        ],
        "table": {
          "headers": [
            "Üniversite & Program",
            "Tür / Süre",
            "Puan Türü",
            "Tahmini Taban Puan",
            "Başarı Sıralaması"
          ],
          "rows": [
            [
              "İstanbul Üniversitesi - Cerrahpaşa (Sağlık Yönetimi)",
              "Lisans (4 Yıl)",
              "EA",
              "325 - 345",
              "280.000 - 350.000"
            ],
            [
              "Ankara Hacı Bayram Veli Ünv. (Sağlık Yönetimi)",
              "Lisans (4 Yıl)",
              "EA",
              "310 - 330",
              "320.000 - 410.000"
            ],
            [
              "Akdeniz Üniversitesi (Sağlık Turizmi İşletmeciliği)",
              "Önlisans (2 Yıl)",
              "TYT",
              "260 - 285",
              "750.000 - 900.000"
            ],
            [
              "Ege Üniversitesi (Sağlık Kurumları İşletmeciliği)",
              "Önlisans (2 Yıl)",
              "TYT",
              "280 - 305",
              "600.000 - 750.000"
            ],
            [
              "Vakıf Üniversiteleri (%50 İndirimli / Burslu)",
              "Önlisans / Lisans",
              "TYT / EA",
              "230 - 315",
              "450.000 - 1.100.000"
            ]
          ]
        }
      },
      {
        "heading": "Sektörel İstihdam Alanları ve Ajans İhtiyaçları",
        "subheading": "Mezunların Sağlık Turizmi Sektöründeki Rolü",
        "paragraphs": [
          "Sağlık turizmi işletmeciliği mezunları için en büyük istihdam açığı yabancı dil bilen, hasta psikolojisini yönetebilen ve medikal CRM araçlarını kullanabilen nitelikli operasyon koordinatörleridir."
        ],
        "bulletPoints": [
          "Uluslararası Hasta Koordinatörlüğü: Hastanın havalimanı karşılamasından tedavi sonrasına kadar tüm süreç takibi.",
          "Medikal Satış Danışmanlığı: İngiltere ve Avrupa’dan gelen talepleri karşılayıp satışa dönüştürme.",
          "Yetkili Aracı Kurum Operasyon Sorumlusu: Sağlık Bakanlığı ve TÜRSAB mevzuat uyumunun yönetilmesi."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Sağlık Turizmi İşletmeciliği Taban Puanları konusunda dikkat edilmesi gereken en önemli husus nedir?",
        "a": "En önemli husus, tüm süreçlerin T.C. Sağlık Bakanlığı mevzuatına, uluslararası hasta haklarına ve etik tanıtım kurallarına tam uyumlu olarak yürütülmesidir."
      },
      {
        "q": "sağlık turizmi işletmeciliği taban puanları ile ilgili resmi bilgilere nereden ulaşılabilir?",
        "a": "Sağlık Turizmi Daire Başkanlığı (shgmturizmdb.saglik.gov.tr) ve Türkiye'nin resmî sağlık portalı HealthTürkiye (healthturkiye.gov.tr) üzerinden doğrulanmış verilere ulaşılabilir."
      },
      {
        "q": "Bu alanda ajans desteği veya danışmanlık ne sağlar?",
        "a": "Doğru strateji, mevzuata uygun çok dilli dijital varlık yönetimi ve uluslararası hasta adaylarının güvenini kazanan sürdürülebilir bir büyüme altyapısı sağlar."
      }
    ],
    "officialSources": [
      {
        "title": "Sağlık Turizmi Daire Başkanlığı",
        "url": "https://shgmturizmdb.saglik.gov.tr/"
      },
      {
        "title": "HealthTürkiye ana sayfa",
        "url": "https://healthturkiye.gov.tr/tr/homepage"
      }
    ],
    "internalLinks": [
      {
        "title": "Sağlık Turizmi İş İlanlarında Aranan Pozisyonlar",
        "url": "/saglik-turizmi-is-ilanlari"
      },
      {
        "title": "Sağlık Turizmi İşletmeciliği DGS Geçiş Bölümleri",
        "url": "/saglik-turizmi-isletmeciligi/dgs"
      },
      {
        "title": "Cumhuriyet Üniversitesi Sağlık Turizmi İşletmeciliği Bölümü",
        "url": "/cumhuriyet-universitesi-saglik-turizmi-isletmeciligi"
      }
    ]
  },
  {
    "id": "K081",
    "slug": "saglik-turizmi-isletmeciligi-dgs",
    "url": "/saglik-turizmi-isletmeciligi/dgs",
    "category": "Eğitim ve kariyer",
    "title": "Sağlık Turizmi İşletmeciliği DGS Geçiş Bölümleri",
    "h1": "Sağlık Turizmi İşletmeciliği DGS Geçiş Bölümleri",
    "seoTitle": "Sağlık Turizmi İşletmeciliği DGS Geçiş Bölümleri | Overseas Marketing",
    "metaDesc": "Sağlık Turizmi İşletmeciliği DGS Geçiş Bölümleri. sağlık turizmi işletmeciliği dgs geçiş bölümleri hakkında 2026 güncel mevzuatı, süreç analizleri, resmi başvuru kriterleri ve uzman stratejileri.",
    "primaryKeyword": "sağlık turizmi işletmeciliği dgs geçiş bölümleri",
    "secondaryKeywords": [
      "sağlık turizmi işletmeciliği taban puanları",
      "sağlık turizmi işletmeciliği",
      "sağlık turizmi maaşları"
    ],
    "searchIntent": "Eğitim araştırması",
    "funnel": "TOFU",
    "readTime": "6-8 dk okuma",
    "publishedDate": "2026",
    "author": "Overseas Medikal SEO Ekibi",
    "reviewer": "Sağlık Turizmi Mevzuat Masası",
    "quickAnswer": "Sağlık Turizmi İşletmeciliği DGS Geçiş Bölümleri, uluslararası sağlık turizmi sektöründe faaliyet gösteren klinik, hastane, aracı kurum ve hekimler için kritik bir konudur. Bu rehber; sağlık turizmi işletmeciliği dgs geçiş bölümleri konusundaki yasal gereklilikleri, uygulama adımlarını ve dijital hasta kazanımı dinamiklerini en güncel veriler ışığında sunar.",
    "sections": [
      {
        "heading": "Sağlık Turizmi İşletmeciliği DGS Geçiş Bölümleri Genel Bakış ve Kapsamı",
        "subheading": "2026 Mevzuat ve Pazar Standartları",
        "paragraphs": [
          "Sağlık Turizmi İşletmeciliği DGS Geçiş Bölümleri, sağlık turizmi ekosisteminde hem hizmet sunucuları (hastaneler ve klinikler) hem de hizmet arayan uluslararası hastalar açısından temel bir dinamiktir.",
          "Türkiye, sahip olduğu güçlü hekim kadrosu, modern teknolojik altyapısı ve akredite sağlık tesisleriyle sağlık turizmi işletmeciliği dgs geçiş bölümleri alanında küresel ölçekte lider destinasyonlardan biridir. Bu süreçte doğru bilgilendirme ve şeffaf hasta iletişimi esastır."
        ],
        "bulletPoints": [
          "sağlık turizmi işletmeciliği dgs geçiş bölümleri kapsamında sunulan hizmetlerin uluslararası standartlara (JCI, TEMOS, SKS) uygunluğu.",
          "Yabancı hasta adaylarının kendi ana dillerinde doğru bilgilendirilmesi ve E-E-A-T güven ilkeleri.",
          "Mevzuata uygun, kanıtsız garanti içermeyen profesyonel bilgilendirme ve şeffaf süreç yönetimi."
        ]
      },
      {
        "heading": "Süreç ve Uygulama Kriterleri",
        "paragraphs": [
          "Sağlık Turizmi İşletmeciliği DGS Geçiş Bölümleri sürecinde kurumsal başarı elde etmek için operasyonel, hukuki ve dijital pazarlama adımlarının entegre biçimde yürütülmesi gerekir."
        ],
        "table": {
          "headers": [
            "Süreç Adımı",
            "Temel Gereksinim",
            "Beklenen Çıktı"
          ],
          "rows": [
            [
              "Stratejik Planlama",
              "Hedef pazar & branş analizi",
              "Doğru hasta profili belirleme"
            ],
            [
              "Yasal Uygunluk",
              "Sağlık Bakanlığı & ilgili mevzuat",
              "Yetkili ve güvenli hizmet sunumu"
            ],
            [
              "Dijital Entegrasyon",
              "Çok dilli web & CRM altyapısı",
              "Hızlı ve nitelikli hasta karşılama"
            ],
            [
              "Hasta Deneyimi",
              "Uçtan uca refakat & takip",
              "Yüksek hasta memnuniyeti ve tavsiye"
            ]
          ]
        },
        "callout": {
          "title": "Mevzuat ve Kalite Notu",
          "text": "Sağlık turizmi kapsamındaki tüm faaliyetler T.C. Sağlık Bakanlığı Sağlık Hizmetleri Genel Müdürlüğü ve ilgili resmî yönetmelik hükümleri doğrultusunda yürütülmelidir.",
          "type": "info"
        }
      }
    ],
    "faqs": [
      {
        "q": "Sağlık Turizmi İşletmeciliği DGS Geçiş Bölümleri konusunda dikkat edilmesi gereken en önemli husus nedir?",
        "a": "En önemli husus, tüm süreçlerin T.C. Sağlık Bakanlığı mevzuatına, uluslararası hasta haklarına ve etik tanıtım kurallarına tam uyumlu olarak yürütülmesidir."
      },
      {
        "q": "sağlık turizmi işletmeciliği dgs geçiş bölümleri ile ilgili resmi bilgilere nereden ulaşılabilir?",
        "a": "Sağlık Turizmi Daire Başkanlığı (shgmturizmdb.saglik.gov.tr) ve Türkiye'nin resmî sağlık portalı HealthTürkiye (healthturkiye.gov.tr) üzerinden doğrulanmış verilere ulaşılabilir."
      },
      {
        "q": "Bu alanda ajans desteği veya danışmanlık ne sağlar?",
        "a": "Doğru strateji, mevzuata uygun çok dilli dijital varlık yönetimi ve uluslararası hasta adaylarının güvenini kazanan sürdürülebilir bir büyüme altyapısı sağlar."
      }
    ],
    "officialSources": [
      {
        "title": "Sağlık Turizmi Daire Başkanlığı",
        "url": "https://shgmturizmdb.saglik.gov.tr/"
      },
      {
        "title": "HealthTürkiye ana sayfa",
        "url": "https://healthturkiye.gov.tr/tr/homepage"
      }
    ],
    "internalLinks": [
      {
        "title": "Sağlık Turizmi İş İlanlarında Aranan Pozisyonlar",
        "url": "/saglik-turizmi-is-ilanlari"
      },
      {
        "title": "Sağlık Turizmi İşletmeciliği Taban Puanları",
        "url": "/saglik-turizmi-isletmeciligi/taban-puanlari"
      },
      {
        "title": "Cumhuriyet Üniversitesi Sağlık Turizmi İşletmeciliği Bölümü",
        "url": "/cumhuriyet-universitesi-saglik-turizmi-isletmeciligi"
      }
    ]
  },
  {
    "id": "K082",
    "slug": "cumhuriyet-universitesi-saglik-turizmi-isletmeciligi",
    "url": "/cumhuriyet-universitesi-saglik-turizmi-isletmeciligi",
    "category": "Eğitim ve kariyer",
    "title": "Cumhuriyet Üniversitesi Sağlık Turizmi İşletmeciliği Bölümü",
    "h1": "Cumhuriyet Üniversitesi Sağlık Turizmi İşletmeciliği Bölümü",
    "seoTitle": "Cumhuriyet Üniversitesi Sağlık Turizmi İşletmeciliği Bölümü | Overseas Marketing",
    "metaDesc": "Cumhuriyet Üniversitesi Sağlık Turizmi İşletmeciliği Bölümü. cumhuriyet üniversitesi sağlık turizmi işletmeciliği hakkında 2026 güncel mevzuatı, süreç analizleri, resmi başvuru kriterleri ve uzman stratejileri.",
    "primaryKeyword": "cumhuriyet üniversitesi sağlık turizmi işletmeciliği",
    "secondaryKeywords": [
      "sağlık turizmi işletmeciliği taban puanları",
      "sağlık turizmi işletmeciliği dgs geçiş bölümleri",
      "sağlık turizmi işletmeciliği"
    ],
    "searchIntent": "Eğitim araştırması",
    "funnel": "TOFU",
    "readTime": "6-8 dk okuma",
    "publishedDate": "2026",
    "author": "Overseas Medikal SEO Ekibi",
    "reviewer": "Sağlık Turizmi Mevzuat Masası",
    "quickAnswer": "Cumhuriyet Üniversitesi Sağlık Turizmi İşletmeciliği Bölümü, uluslararası sağlık turizmi sektöründe faaliyet gösteren klinik, hastane, aracı kurum ve hekimler için kritik bir konudur. Bu rehber; cumhuriyet üniversitesi sağlık turizmi işletmeciliği konusundaki yasal gereklilikleri, uygulama adımlarını ve dijital hasta kazanımı dinamiklerini en güncel veriler ışığında sunar.",
    "sections": [
      {
        "heading": "Cumhuriyet Üniversitesi Sağlık Turizmi İşletmeciliği Bölümü Genel Bakış ve Kapsamı",
        "subheading": "2026 Mevzuat ve Pazar Standartları",
        "paragraphs": [
          "Cumhuriyet Üniversitesi Sağlık Turizmi İşletmeciliği Bölümü, sağlık turizmi ekosisteminde hem hizmet sunucuları (hastaneler ve klinikler) hem de hizmet arayan uluslararası hastalar açısından temel bir dinamiktir.",
          "Türkiye, sahip olduğu güçlü hekim kadrosu, modern teknolojik altyapısı ve akredite sağlık tesisleriyle cumhuriyet üniversitesi sağlık turizmi işletmeciliği alanında küresel ölçekte lider destinasyonlardan biridir. Bu süreçte doğru bilgilendirme ve şeffaf hasta iletişimi esastır."
        ],
        "bulletPoints": [
          "cumhuriyet üniversitesi sağlık turizmi işletmeciliği kapsamında sunulan hizmetlerin uluslararası standartlara (JCI, TEMOS, SKS) uygunluğu.",
          "Yabancı hasta adaylarının kendi ana dillerinde doğru bilgilendirilmesi ve E-E-A-T güven ilkeleri.",
          "Mevzuata uygun, kanıtsız garanti içermeyen profesyonel bilgilendirme ve şeffaf süreç yönetimi."
        ]
      },
      {
        "heading": "Süreç ve Uygulama Kriterleri",
        "paragraphs": [
          "Cumhuriyet Üniversitesi Sağlık Turizmi İşletmeciliği Bölümü sürecinde kurumsal başarı elde etmek için operasyonel, hukuki ve dijital pazarlama adımlarının entegre biçimde yürütülmesi gerekir."
        ],
        "table": {
          "headers": [
            "Süreç Adımı",
            "Temel Gereksinim",
            "Beklenen Çıktı"
          ],
          "rows": [
            [
              "Stratejik Planlama",
              "Hedef pazar & branş analizi",
              "Doğru hasta profili belirleme"
            ],
            [
              "Yasal Uygunluk",
              "Sağlık Bakanlığı & ilgili mevzuat",
              "Yetkili ve güvenli hizmet sunumu"
            ],
            [
              "Dijital Entegrasyon",
              "Çok dilli web & CRM altyapısı",
              "Hızlı ve nitelikli hasta karşılama"
            ],
            [
              "Hasta Deneyimi",
              "Uçtan uca refakat & takip",
              "Yüksek hasta memnuniyeti ve tavsiye"
            ]
          ]
        },
        "callout": {
          "title": "Mevzuat ve Kalite Notu",
          "text": "Sağlık turizmi kapsamındaki tüm faaliyetler T.C. Sağlık Bakanlığı Sağlık Hizmetleri Genel Müdürlüğü ve ilgili resmî yönetmelik hükümleri doğrultusunda yürütülmelidir.",
          "type": "info"
        }
      }
    ],
    "faqs": [
      {
        "q": "Cumhuriyet Üniversitesi Sağlık Turizmi İşletmeciliği Bölümü konusunda dikkat edilmesi gereken en önemli husus nedir?",
        "a": "En önemli husus, tüm süreçlerin T.C. Sağlık Bakanlığı mevzuatına, uluslararası hasta haklarına ve etik tanıtım kurallarına tam uyumlu olarak yürütülmesidir."
      },
      {
        "q": "cumhuriyet üniversitesi sağlık turizmi işletmeciliği ile ilgili resmi bilgilere nereden ulaşılabilir?",
        "a": "Sağlık Turizmi Daire Başkanlığı (shgmturizmdb.saglik.gov.tr) ve Türkiye'nin resmî sağlık portalı HealthTürkiye (healthturkiye.gov.tr) üzerinden doğrulanmış verilere ulaşılabilir."
      },
      {
        "q": "Bu alanda ajans desteği veya danışmanlık ne sağlar?",
        "a": "Doğru strateji, mevzuata uygun çok dilli dijital varlık yönetimi ve uluslararası hasta adaylarının güvenini kazanan sürdürülebilir bir büyüme altyapısı sağlar."
      }
    ],
    "officialSources": [
      {
        "title": "Sağlık Turizmi Daire Başkanlığı",
        "url": "https://shgmturizmdb.saglik.gov.tr/"
      },
      {
        "title": "HealthTürkiye ana sayfa",
        "url": "https://healthturkiye.gov.tr/tr/homepage"
      }
    ],
    "internalLinks": [
      {
        "title": "Sağlık Turizmi İş İlanlarında Aranan Pozisyonlar",
        "url": "/saglik-turizmi-is-ilanlari"
      },
      {
        "title": "Sağlık Turizmi İşletmeciliği Taban Puanları",
        "url": "/saglik-turizmi-isletmeciligi/taban-puanlari"
      },
      {
        "title": "Sağlık Turizmi İşletmeciliği DGS Geçiş Bölümleri",
        "url": "/saglik-turizmi-isletmeciligi/dgs"
      }
    ]
  },
  {
    "id": "K083",
    "slug": "saglik-turizmi-fuari",
    "url": "/saglik-turizmi-fuari",
    "category": "Fuar, dernek ve akademik içerik",
    "title": "Sağlık Turizmi Fuarları Rehberi",
    "h1": "Sağlık Turizmi Fuarları Rehberi",
    "seoTitle": "Sağlık Turizmi Fuarları Rehberi | Overseas Marketing",
    "metaDesc": "Sağlık Turizmi Fuarları Rehberi. sağlık turizmi fuarı hakkında 2026 güncel mevzuatı, süreç analizleri, resmi başvuru kriterleri ve uzman stratejileri.",
    "primaryKeyword": "sağlık turizmi fuarı",
    "secondaryKeywords": [
      "antalya sağlık turizmi fuarı",
      "sağlık turizmi teşvikleri",
      "sağlık turizmi firmaları"
    ],
    "searchIntent": "Etkinlik araştırması",
    "funnel": "MOFU",
    "readTime": "6-8 dk okuma",
    "publishedDate": "2026",
    "author": "Overseas Medikal SEO Ekibi",
    "reviewer": "Sağlık Turizmi Mevzuat Masası",
    "quickAnswer": "Sağlık Turizmi Fuarları Rehberi, uluslararası sağlık turizmi sektöründe faaliyet gösteren klinik, hastane, aracı kurum ve hekimler için kritik bir konudur. Bu rehber; sağlık turizmi fuarı konusundaki yasal gereklilikleri, uygulama adımlarını ve dijital hasta kazanımı dinamiklerini en güncel veriler ışığında sunar.",
    "sections": [
      {
        "heading": "Sağlık Turizmi Fuarları Rehberi Genel Bakış ve Kapsamı",
        "subheading": "2026 Mevzuat ve Pazar Standartları",
        "paragraphs": [
          "Sağlık Turizmi Fuarları Rehberi, sağlık turizmi ekosisteminde hem hizmet sunucuları (hastaneler ve klinikler) hem de hizmet arayan uluslararası hastalar açısından temel bir dinamiktir.",
          "Türkiye, sahip olduğu güçlü hekim kadrosu, modern teknolojik altyapısı ve akredite sağlık tesisleriyle sağlık turizmi fuarı alanında küresel ölçekte lider destinasyonlardan biridir. Bu süreçte doğru bilgilendirme ve şeffaf hasta iletişimi esastır."
        ],
        "bulletPoints": [
          "sağlık turizmi fuarı kapsamında sunulan hizmetlerin uluslararası standartlara (JCI, TEMOS, SKS) uygunluğu.",
          "Yabancı hasta adaylarının kendi ana dillerinde doğru bilgilendirilmesi ve E-E-A-T güven ilkeleri.",
          "Mevzuata uygun, kanıtsız garanti içermeyen profesyonel bilgilendirme ve şeffaf süreç yönetimi."
        ]
      },
      {
        "heading": "Süreç ve Uygulama Kriterleri",
        "paragraphs": [
          "Sağlık Turizmi Fuarları Rehberi sürecinde kurumsal başarı elde etmek için operasyonel, hukuki ve dijital pazarlama adımlarının entegre biçimde yürütülmesi gerekir."
        ],
        "table": {
          "headers": [
            "Süreç Adımı",
            "Temel Gereksinim",
            "Beklenen Çıktı"
          ],
          "rows": [
            [
              "Stratejik Planlama",
              "Hedef pazar & branş analizi",
              "Doğru hasta profili belirleme"
            ],
            [
              "Yasal Uygunluk",
              "Sağlık Bakanlığı & ilgili mevzuat",
              "Yetkili ve güvenli hizmet sunumu"
            ],
            [
              "Dijital Entegrasyon",
              "Çok dilli web & CRM altyapısı",
              "Hızlı ve nitelikli hasta karşılama"
            ],
            [
              "Hasta Deneyimi",
              "Uçtan uca refakat & takip",
              "Yüksek hasta memnuniyeti ve tavsiye"
            ]
          ]
        },
        "callout": {
          "title": "Mevzuat ve Kalite Notu",
          "text": "Sağlık turizmi kapsamındaki tüm faaliyetler T.C. Sağlık Bakanlığı Sağlık Hizmetleri Genel Müdürlüğü ve ilgili resmî yönetmelik hükümleri doğrultusunda yürütülmelidir.",
          "type": "info"
        }
      }
    ],
    "faqs": [
      {
        "q": "Sağlık Turizmi Fuarları Rehberi konusunda dikkat edilmesi gereken en önemli husus nedir?",
        "a": "En önemli husus, tüm süreçlerin T.C. Sağlık Bakanlığı mevzuatına, uluslararası hasta haklarına ve etik tanıtım kurallarına tam uyumlu olarak yürütülmesidir."
      },
      {
        "q": "sağlık turizmi fuarı ile ilgili resmi bilgilere nereden ulaşılabilir?",
        "a": "Sağlık Turizmi Daire Başkanlığı (shgmturizmdb.saglik.gov.tr) ve Türkiye'nin resmî sağlık portalı HealthTürkiye (healthturkiye.gov.tr) üzerinden doğrulanmış verilere ulaşılabilir."
      },
      {
        "q": "Bu alanda ajans desteği veya danışmanlık ne sağlar?",
        "a": "Doğru strateji, mevzuata uygun çok dilli dijital varlık yönetimi ve uluslararası hasta adaylarının güvenini kazanan sürdürülebilir bir büyüme altyapısı sağlar."
      }
    ],
    "officialSources": [
      {
        "title": "Sağlık Turizmi Daire Başkanlığı",
        "url": "https://shgmturizmdb.saglik.gov.tr/"
      },
      {
        "title": "HealthTürkiye ana sayfa",
        "url": "https://healthturkiye.gov.tr/tr/homepage"
      }
    ],
    "internalLinks": [
      {
        "title": "Sağlık Turizmi Slayt ve Sunum Örneği",
        "url": "/saglik-turizmi-slayt"
      },
      {
        "title": "Sağlık Turizmi Tezleri İçin Araştırma Konuları",
        "url": "/saglik-turizmi-tezleri"
      },
      {
        "title": "Sağlık Turizmi Hakkında Sık Sorulan Sorular",
        "url": "/saglik-turizmi/sorular"
      }
    ]
  },
  {
    "id": "K084",
    "slug": "saglik-turizmi-slayt",
    "url": "/saglik-turizmi-slayt",
    "category": "Fuar, dernek ve akademik içerik",
    "title": "Sağlık Turizmi Slayt ve Sunum Örneği",
    "h1": "Sağlık Turizmi Slayt ve Sunum Örneği",
    "seoTitle": "Sağlık Turizmi Slayt ve Sunum Örneği | Overseas Marketing",
    "metaDesc": "Sağlık Turizmi Slayt ve Sunum Örneği. sağlık turizmi slayt hakkında 2026 güncel mevzuatı, süreç analizleri, resmi başvuru kriterleri ve uzman stratejileri.",
    "primaryKeyword": "sağlık turizmi slayt",
    "secondaryKeywords": [
      "sağlık turizmi nedir",
      "sağlık turizmi çeşitleri",
      "dünyada sağlık turizmi"
    ],
    "searchIntent": "Eğitim araştırması",
    "funnel": "TOFU",
    "readTime": "6-8 dk okuma",
    "publishedDate": "2026",
    "author": "Overseas Medikal SEO Ekibi",
    "reviewer": "Sağlık Turizmi Mevzuat Masası",
    "quickAnswer": "Sağlık Turizmi Slayt ve Sunum Örneği, uluslararası sağlık turizmi sektöründe faaliyet gösteren klinik, hastane, aracı kurum ve hekimler için kritik bir konudur. Bu rehber; sağlık turizmi slayt konusundaki yasal gereklilikleri, uygulama adımlarını ve dijital hasta kazanımı dinamiklerini en güncel veriler ışığında sunar.",
    "sections": [
      {
        "heading": "Sağlık Turizmi Slayt ve Sunum Örneği Genel Bakış ve Kapsamı",
        "subheading": "2026 Mevzuat ve Pazar Standartları",
        "paragraphs": [
          "Sağlık Turizmi Slayt ve Sunum Örneği, sağlık turizmi ekosisteminde hem hizmet sunucuları (hastaneler ve klinikler) hem de hizmet arayan uluslararası hastalar açısından temel bir dinamiktir.",
          "Türkiye, sahip olduğu güçlü hekim kadrosu, modern teknolojik altyapısı ve akredite sağlık tesisleriyle sağlık turizmi slayt alanında küresel ölçekte lider destinasyonlardan biridir. Bu süreçte doğru bilgilendirme ve şeffaf hasta iletişimi esastır."
        ],
        "bulletPoints": [
          "sağlık turizmi slayt kapsamında sunulan hizmetlerin uluslararası standartlara (JCI, TEMOS, SKS) uygunluğu.",
          "Yabancı hasta adaylarının kendi ana dillerinde doğru bilgilendirilmesi ve E-E-A-T güven ilkeleri.",
          "Mevzuata uygun, kanıtsız garanti içermeyen profesyonel bilgilendirme ve şeffaf süreç yönetimi."
        ]
      },
      {
        "heading": "Süreç ve Uygulama Kriterleri",
        "paragraphs": [
          "Sağlık Turizmi Slayt ve Sunum Örneği sürecinde kurumsal başarı elde etmek için operasyonel, hukuki ve dijital pazarlama adımlarının entegre biçimde yürütülmesi gerekir."
        ],
        "table": {
          "headers": [
            "Süreç Adımı",
            "Temel Gereksinim",
            "Beklenen Çıktı"
          ],
          "rows": [
            [
              "Stratejik Planlama",
              "Hedef pazar & branş analizi",
              "Doğru hasta profili belirleme"
            ],
            [
              "Yasal Uygunluk",
              "Sağlık Bakanlığı & ilgili mevzuat",
              "Yetkili ve güvenli hizmet sunumu"
            ],
            [
              "Dijital Entegrasyon",
              "Çok dilli web & CRM altyapısı",
              "Hızlı ve nitelikli hasta karşılama"
            ],
            [
              "Hasta Deneyimi",
              "Uçtan uca refakat & takip",
              "Yüksek hasta memnuniyeti ve tavsiye"
            ]
          ]
        },
        "callout": {
          "title": "Mevzuat ve Kalite Notu",
          "text": "Sağlık turizmi kapsamındaki tüm faaliyetler T.C. Sağlık Bakanlığı Sağlık Hizmetleri Genel Müdürlüğü ve ilgili resmî yönetmelik hükümleri doğrultusunda yürütülmelidir.",
          "type": "info"
        }
      }
    ],
    "faqs": [
      {
        "q": "Sağlık Turizmi Slayt ve Sunum Örneği konusunda dikkat edilmesi gereken en önemli husus nedir?",
        "a": "En önemli husus, tüm süreçlerin T.C. Sağlık Bakanlığı mevzuatına, uluslararası hasta haklarına ve etik tanıtım kurallarına tam uyumlu olarak yürütülmesidir."
      },
      {
        "q": "sağlık turizmi slayt ile ilgili resmi bilgilere nereden ulaşılabilir?",
        "a": "Sağlık Turizmi Daire Başkanlığı (shgmturizmdb.saglik.gov.tr) ve Türkiye'nin resmî sağlık portalı HealthTürkiye (healthturkiye.gov.tr) üzerinden doğrulanmış verilere ulaşılabilir."
      },
      {
        "q": "Bu alanda ajans desteği veya danışmanlık ne sağlar?",
        "a": "Doğru strateji, mevzuata uygun çok dilli dijital varlık yönetimi ve uluslararası hasta adaylarının güvenini kazanan sürdürülebilir bir büyüme altyapısı sağlar."
      }
    ],
    "officialSources": [
      {
        "title": "Sağlık Turizmi Daire Başkanlığı",
        "url": "https://shgmturizmdb.saglik.gov.tr/"
      },
      {
        "title": "HealthTürkiye ana sayfa",
        "url": "https://healthturkiye.gov.tr/tr/homepage"
      }
    ],
    "internalLinks": [
      {
        "title": "Sağlık Turizmi Fuarları Rehberi",
        "url": "/saglik-turizmi-fuari"
      },
      {
        "title": "Sağlık Turizmi Tezleri İçin Araştırma Konuları",
        "url": "/saglik-turizmi-tezleri"
      },
      {
        "title": "Sağlık Turizmi Hakkında Sık Sorulan Sorular",
        "url": "/saglik-turizmi/sorular"
      }
    ]
  },
  {
    "id": "K085",
    "slug": "saglik-turizmi-tezleri",
    "url": "/saglik-turizmi-tezleri",
    "category": "Fuar, dernek ve akademik içerik",
    "title": "Sağlık Turizmi Tezleri İçin Araştırma Konuları",
    "h1": "Sağlık Turizmi Tezleri İçin Araştırma Konuları",
    "seoTitle": "Sağlık Turizmi Tezleri İçin Araştırma Konuları | Overseas Marketing",
    "metaDesc": "Sağlık Turizmi Tezleri İçin Araştırma Konuları. sağlık turizmi tezleri hakkında 2026 güncel mevzuatı, süreç analizleri, resmi başvuru kriterleri ve uzman stratejileri.",
    "primaryKeyword": "sağlık turizmi tezleri",
    "secondaryKeywords": [
      "dünyada sağlık turizmi istatistikleri",
      "sağlık turizmi soruları",
      "sağlık turizmi işletmeciliği"
    ],
    "searchIntent": "Akademik araştırma",
    "funnel": "TOFU",
    "readTime": "6-8 dk okuma",
    "publishedDate": "2026",
    "author": "Overseas Medikal SEO Ekibi",
    "reviewer": "Sağlık Turizmi Mevzuat Masası",
    "quickAnswer": "Sağlık Turizmi Tezleri İçin Araştırma Konuları, uluslararası sağlık turizmi sektöründe faaliyet gösteren klinik, hastane, aracı kurum ve hekimler için kritik bir konudur. Bu rehber; sağlık turizmi tezleri konusundaki yasal gereklilikleri, uygulama adımlarını ve dijital hasta kazanımı dinamiklerini en güncel veriler ışığında sunar.",
    "sections": [
      {
        "heading": "Sağlık Turizmi Tezleri İçin Araştırma Konuları Genel Bakış ve Kapsamı",
        "subheading": "2026 Mevzuat ve Pazar Standartları",
        "paragraphs": [
          "Sağlık Turizmi Tezleri İçin Araştırma Konuları, sağlık turizmi ekosisteminde hem hizmet sunucuları (hastaneler ve klinikler) hem de hizmet arayan uluslararası hastalar açısından temel bir dinamiktir.",
          "Türkiye, sahip olduğu güçlü hekim kadrosu, modern teknolojik altyapısı ve akredite sağlık tesisleriyle sağlık turizmi tezleri alanında küresel ölçekte lider destinasyonlardan biridir. Bu süreçte doğru bilgilendirme ve şeffaf hasta iletişimi esastır."
        ],
        "bulletPoints": [
          "sağlık turizmi tezleri kapsamında sunulan hizmetlerin uluslararası standartlara (JCI, TEMOS, SKS) uygunluğu.",
          "Yabancı hasta adaylarının kendi ana dillerinde doğru bilgilendirilmesi ve E-E-A-T güven ilkeleri.",
          "Mevzuata uygun, kanıtsız garanti içermeyen profesyonel bilgilendirme ve şeffaf süreç yönetimi."
        ]
      },
      {
        "heading": "Süreç ve Uygulama Kriterleri",
        "paragraphs": [
          "Sağlık Turizmi Tezleri İçin Araştırma Konuları sürecinde kurumsal başarı elde etmek için operasyonel, hukuki ve dijital pazarlama adımlarının entegre biçimde yürütülmesi gerekir."
        ],
        "table": {
          "headers": [
            "Süreç Adımı",
            "Temel Gereksinim",
            "Beklenen Çıktı"
          ],
          "rows": [
            [
              "Stratejik Planlama",
              "Hedef pazar & branş analizi",
              "Doğru hasta profili belirleme"
            ],
            [
              "Yasal Uygunluk",
              "Sağlık Bakanlığı & ilgili mevzuat",
              "Yetkili ve güvenli hizmet sunumu"
            ],
            [
              "Dijital Entegrasyon",
              "Çok dilli web & CRM altyapısı",
              "Hızlı ve nitelikli hasta karşılama"
            ],
            [
              "Hasta Deneyimi",
              "Uçtan uca refakat & takip",
              "Yüksek hasta memnuniyeti ve tavsiye"
            ]
          ]
        },
        "callout": {
          "title": "Mevzuat ve Kalite Notu",
          "text": "Sağlık turizmi kapsamındaki tüm faaliyetler T.C. Sağlık Bakanlığı Sağlık Hizmetleri Genel Müdürlüğü ve ilgili resmî yönetmelik hükümleri doğrultusunda yürütülmelidir.",
          "type": "info"
        }
      }
    ],
    "faqs": [
      {
        "q": "Sağlık Turizmi Tezleri İçin Araştırma Konuları konusunda dikkat edilmesi gereken en önemli husus nedir?",
        "a": "En önemli husus, tüm süreçlerin T.C. Sağlık Bakanlığı mevzuatına, uluslararası hasta haklarına ve etik tanıtım kurallarına tam uyumlu olarak yürütülmesidir."
      },
      {
        "q": "sağlık turizmi tezleri ile ilgili resmi bilgilere nereden ulaşılabilir?",
        "a": "Sağlık Turizmi Daire Başkanlığı (shgmturizmdb.saglik.gov.tr) ve Türkiye'nin resmî sağlık portalı HealthTürkiye (healthturkiye.gov.tr) üzerinden doğrulanmış verilere ulaşılabilir."
      },
      {
        "q": "Bu alanda ajans desteği veya danışmanlık ne sağlar?",
        "a": "Doğru strateji, mevzuata uygun çok dilli dijital varlık yönetimi ve uluslararası hasta adaylarının güvenini kazanan sürdürülebilir bir büyüme altyapısı sağlar."
      }
    ],
    "officialSources": [
      {
        "title": "Sağlık Turizmi Daire Başkanlığı",
        "url": "https://shgmturizmdb.saglik.gov.tr/"
      },
      {
        "title": "HealthTürkiye ana sayfa",
        "url": "https://healthturkiye.gov.tr/tr/homepage"
      }
    ],
    "internalLinks": [
      {
        "title": "Sağlık Turizmi Fuarları Rehberi",
        "url": "/saglik-turizmi-fuari"
      },
      {
        "title": "Sağlık Turizmi Slayt ve Sunum Örneği",
        "url": "/saglik-turizmi-slayt"
      },
      {
        "title": "Sağlık Turizmi Hakkında Sık Sorulan Sorular",
        "url": "/saglik-turizmi/sorular"
      }
    ]
  },
  {
    "id": "K086",
    "slug": "saglik-turizmi-sorular",
    "url": "/saglik-turizmi/sorular",
    "category": "Fuar, dernek ve akademik içerik",
    "title": "Sağlık Turizmi Hakkında Sık Sorulan Sorular",
    "h1": "Sağlık Turizmi Hakkında Sık Sorulan Sorular",
    "seoTitle": "Sağlık Turizmi Hakkında Sık Sorulan Sorular | Overseas Marketing",
    "metaDesc": "Sağlık Turizmi Hakkında Sık Sorulan Sorular. sağlık turizmi soruları hakkında 2026 güncel mevzuatı, süreç analizleri, resmi başvuru kriterleri ve uzman stratejileri.",
    "primaryKeyword": "sağlık turizmi soruları",
    "secondaryKeywords": [
      "sağlık turizmi nedir",
      "sağlık turizmi nasıl yapılır",
      "sağlık turizmi yetki belgesi"
    ],
    "searchIntent": "Soru-cevap",
    "funnel": "TOFU",
    "readTime": "6-8 dk okuma",
    "publishedDate": "2026",
    "author": "Overseas Medikal SEO Ekibi",
    "reviewer": "Sağlık Turizmi Mevzuat Masası",
    "quickAnswer": "Sağlık Turizmi Hakkında Sık Sorulan Sorular, uluslararası sağlık turizmi sektöründe faaliyet gösteren klinik, hastane, aracı kurum ve hekimler için kritik bir konudur. Bu rehber; sağlık turizmi soruları konusundaki yasal gereklilikleri, uygulama adımlarını ve dijital hasta kazanımı dinamiklerini en güncel veriler ışığında sunar.",
    "sections": [
      {
        "heading": "Sağlık Turizmi Hakkında Sık Sorulan Sorular Genel Bakış ve Kapsamı",
        "subheading": "2026 Mevzuat ve Pazar Standartları",
        "paragraphs": [
          "Sağlık Turizmi Hakkında Sık Sorulan Sorular, sağlık turizmi ekosisteminde hem hizmet sunucuları (hastaneler ve klinikler) hem de hizmet arayan uluslararası hastalar açısından temel bir dinamiktir.",
          "Türkiye, sahip olduğu güçlü hekim kadrosu, modern teknolojik altyapısı ve akredite sağlık tesisleriyle sağlık turizmi soruları alanında küresel ölçekte lider destinasyonlardan biridir. Bu süreçte doğru bilgilendirme ve şeffaf hasta iletişimi esastır."
        ],
        "bulletPoints": [
          "sağlık turizmi soruları kapsamında sunulan hizmetlerin uluslararası standartlara (JCI, TEMOS, SKS) uygunluğu.",
          "Yabancı hasta adaylarının kendi ana dillerinde doğru bilgilendirilmesi ve E-E-A-T güven ilkeleri.",
          "Mevzuata uygun, kanıtsız garanti içermeyen profesyonel bilgilendirme ve şeffaf süreç yönetimi."
        ]
      },
      {
        "heading": "Süreç ve Uygulama Kriterleri",
        "paragraphs": [
          "Sağlık Turizmi Hakkında Sık Sorulan Sorular sürecinde kurumsal başarı elde etmek için operasyonel, hukuki ve dijital pazarlama adımlarının entegre biçimde yürütülmesi gerekir."
        ],
        "table": {
          "headers": [
            "Süreç Adımı",
            "Temel Gereksinim",
            "Beklenen Çıktı"
          ],
          "rows": [
            [
              "Stratejik Planlama",
              "Hedef pazar & branş analizi",
              "Doğru hasta profili belirleme"
            ],
            [
              "Yasal Uygunluk",
              "Sağlık Bakanlığı & ilgili mevzuat",
              "Yetkili ve güvenli hizmet sunumu"
            ],
            [
              "Dijital Entegrasyon",
              "Çok dilli web & CRM altyapısı",
              "Hızlı ve nitelikli hasta karşılama"
            ],
            [
              "Hasta Deneyimi",
              "Uçtan uca refakat & takip",
              "Yüksek hasta memnuniyeti ve tavsiye"
            ]
          ]
        },
        "callout": {
          "title": "Mevzuat ve Kalite Notu",
          "text": "Sağlık turizmi kapsamındaki tüm faaliyetler T.C. Sağlık Bakanlığı Sağlık Hizmetleri Genel Müdürlüğü ve ilgili resmî yönetmelik hükümleri doğrultusunda yürütülmelidir.",
          "type": "info"
        }
      }
    ],
    "faqs": [
      {
        "q": "Sağlık Turizmi Hakkında Sık Sorulan Sorular konusunda dikkat edilmesi gereken en önemli husus nedir?",
        "a": "En önemli husus, tüm süreçlerin T.C. Sağlık Bakanlığı mevzuatına, uluslararası hasta haklarına ve etik tanıtım kurallarına tam uyumlu olarak yürütülmesidir."
      },
      {
        "q": "sağlık turizmi soruları ile ilgili resmi bilgilere nereden ulaşılabilir?",
        "a": "Sağlık Turizmi Daire Başkanlığı (shgmturizmdb.saglik.gov.tr) ve Türkiye'nin resmî sağlık portalı HealthTürkiye (healthturkiye.gov.tr) üzerinden doğrulanmış verilere ulaşılabilir."
      },
      {
        "q": "Bu alanda ajans desteği veya danışmanlık ne sağlar?",
        "a": "Doğru strateji, mevzuata uygun çok dilli dijital varlık yönetimi ve uluslararası hasta adaylarının güvenini kazanan sürdürülebilir bir büyüme altyapısı sağlar."
      }
    ],
    "officialSources": [
      {
        "title": "Sağlık Turizmi Daire Başkanlığı",
        "url": "https://shgmturizmdb.saglik.gov.tr/"
      },
      {
        "title": "HealthTürkiye ana sayfa",
        "url": "https://healthturkiye.gov.tr/tr/homepage"
      }
    ],
    "internalLinks": [
      {
        "title": "Sağlık Turizmi Fuarları Rehberi",
        "url": "/saglik-turizmi-fuari"
      },
      {
        "title": "Sağlık Turizmi Slayt ve Sunum Örneği",
        "url": "/saglik-turizmi-slayt"
      },
      {
        "title": "Sağlık Turizmi Tezleri İçin Araştırma Konuları",
        "url": "/saglik-turizmi-tezleri"
      }
    ]
  },
  {
    "id": "K087",
    "slug": "yurt-disindan-hasta-nasil-bulunur",
    "url": "/blog/yurt-disindan-hasta-nasil-bulunur",
    "category": "Uluslararası Hasta Kazanımı",
    "title": "Yurt Dışından Hasta Nasıl Bulunur? Uluslararası Hasta Kazanım Rehberi",
    "h1": "Yurt Dışından Hasta Nasıl Bulunur? Uluslararası Hasta Kazanım Rehberi",
    "seoTitle": "Yurt Dışından Hasta Nasıl Bulunur? | Overseas Marketing",
    "metaDesc": "Yurt dışından hasta kazanımı için ülke seçimi, Google ve Meta reklamları, SEO, GEO, çok dilli sayfalar ve CRM takibini birlikte planlayın.",
    "primaryKeyword": "yurt dışından hasta bulma",
    "secondaryKeywords": [
      "yabancı hasta kazanımı",
      "uluslararası hasta kazanımı",
      "sağlık turizminde hasta bulma",
      "çok dilli pazarlama",
      "hasta iletişimi"
    ],
    "searchIntent": "Bilgi + çözüm araştırma",
    "funnel": "MOFU",
    "readTime": "16 dk okuma",
    "publishedDate": "9 Ekim 2026",
    "author": "Overseas Marketing Editör Ekibi",
    "reviewer": "Sağlık Turizmi Mevzuat Masası",
    "quickAnswer": "Yurt dışından hasta bulma yalnızca reklam vermekten ibaret değildir. Sağlık kuruluşunun hizmet kapasitesi, doğru hedef pazar seçimi, anlaşılır ve güvenilir bilgi, çok dilli açılış sayfası ve başvuru sonrası CRM tabanlı hasta koordinasyonunun birlikte işletilmesini gerektirir.",
    "sections": [
      {
        "heading": "Giriş: Uluslararası hasta kazanımının kapsamı",
        "paragraphs": [
          "Yurt dışından hasta bulma, hedef ülkedeki kişilere reklam göstermekten daha kapsamlı bir süreçtir. Sağlık kuruluşunun hizmet kapasitesi, doğru pazar seçimi, anlaşılır bilgi, güvenilir dijital kimlik ve başvuru sonrası iletişim birlikte çalışmalıdır. Reklam bir kişiyi sayfaya getirebilir; o kişinin gerçekten değerlendirme sürecine girmesi, planını anlaması ve Türkiye'ye gelmesi başka aşamaların sonucudur.",
          "Uluslararası hasta kazanımı; yabancı ülkelerde yaşayan kişilerin bir sağlık kuruluşunu bulması, hizmet hakkında bilgi edinmesi, yetkili ekiple görüşmesi ve uygun koşullarda sağlık hizmetine erişmesi için kurulan pazarlama ve iletişim sistemidir. Bu sistemin başarısı yalnızca gelen mesaj sayısıyla ölçülmez. Nitelikli başvuru, doğru bilgilendirme, görüşme, gerçekleşen hizmet ve hasta sonrası iletişim de takip edilir.",
          "Klinik ve hastane yöneticileri için başlangıç sorusu şudur: Hangi hizmeti, hangi ülkede yaşayan, hangi dili kullanan kişilere, hangi operasyonel kapasiteyle anlatabiliriz? Bu sorunun cevabı olmadan açılan kampanyalar çok sayıda düşük değerli başvuru üretebilir. Aynı şekilde iyi tasarlanmış bir kampanya, yanıt vermeyen iletişim ekibi nedeniyle sonuçsuz kalabilir."
        ]
      },
      {
        "heading": "Hasta kazanımı neden tek kanal üzerinden yönetilemez?",
        "paragraphs": [
          "Bir kişi Google'da araştırma yapabilir, sosyal medyada hekimi inceleyebilir, bir yapay zekâ aracına soru sorabilir ve ardından WhatsApp üzerinden iletişime geçebilir. İlk görülen kanal ile son başvurunun geldiği kanal aynı olmayabilir. Bu yüzden yalnızca son tıklamayı izlemek, karar sürecindeki diğer temasları görünmez hâle getirir.",
          "Her kanal farklı bir ihtiyaca hizmet eder. Arama reklamı mevcut talebe ulaşır. Eğitim amaçlı sosyal içerik hizmetin nasıl sunulduğunu anlatır. SEO, ayrıntılı soruların cevaplanmasına yardımcı olur. GEO çalışması kurum bilgilerinin ve kaynak içeriğinin yapay zekâ destekli araştırmalarda bulunabilmesini hedefler. CRM ise bütün bu temasların ardından gelen başvurunun kaybolmamasını sağlar.",
          "Bu kanalların etkisi birbirinden bağımsız değerlendirilmemelidir. Örneğin bir hasta reklama tıklamadan önce hekim profilini ve kliniğin konumunu araştırmış olabilir. Reklam panelinde iyi görünen bir sonuç, gerçekte güçlü organik güvenin de katkısını içerir. Bütçe kararları alınırken bu ilişki göz önünde tutulmalıdır."
        ]
      },
      {
        "heading": "Önce hizmet ve iletişim kapasitesini tanımlayın",
        "paragraphs": [
          "Hasta kazanım planı, kurumun gerçek kapasitesinden başlamalıdır. Haftalık görüşme sayısı, kullanılabilen diller, hekim değerlendirme düzeni, seyahat koordinasyonu ve takip hizmeti netleşmelidir. Pazarlama ekibi, kurumun sunamadığı bir hizmeti veya karşılayamayacağı bir iletişim hızını vaat etmemelidir.",
          "İlk çalışma dosyasında hangi kuruluşun sağlık hizmetini sunduğu, hangi tarafın koordinasyon yaptığı ve hangi tarafın pazarlama danışmanlığı verdiği açıkça yazılmalıdır. Aracı kuruluş ile sağlık tesisinin rolleri, hastanın karşısındaki sayfalarda da anlaşılır olmalıdır. Tanıtım koşulları için kuruluşun yetkisi, hedef ülke ve güncel resmî kurallar ayrıca kontrol edilmelidir.",
          "Dil kapasitesi yalnızca reklam metninin çevrilebilmesi değildir. Başvuruya yanıt verecek ekip, tedavi planını açıklayacak yetkili personel ve hizmet sonrası iletişim aynı dili yönetebilmelidir. Almanca bir reklamla başlayan deneyimin Türkçe bir otomatik mesajla devam etmesi, ilk temasta kurulan güveni zayıflatabilir.",
          "Kapasite planı ayrıca reklamın ne zaman azaltılacağını da tanımlamalıdır. Yeni başvurulara zamanında dönemeyen bir ekipte bütçeyi artırmak, daha fazla bekleyen kayıt üretir. Önce iletişim yükünün dengelenmesi, sonra talebin artırılması daha sağlıklı bir operasyon oluşturur."
        ]
      },
      {
        "heading": "Hedef ülke seçimi nasıl yapılır?",
        "paragraphs": [
          "Ülke seçimini sadece yüksek alım gücü veya duyulan başarı hikâyelerine göre yapmayın. Hizmetin araştırılma biçimini, dil kapasitesini, seyahat koşullarını, rekabeti ve kurumun geçmiş sonuçlarını birlikte değerlendirin. Veri yoksa ilk hedef, birkaç ülkeyi aynı anda büyütmek yerine bir pazarda süreci öğrenmek olabilir.",
          "İngiltere ve Almanya için aynı reklamın sadece ülke adını değiştirerek kullanılması yeterli değildir. Aranan kelimeler, terminoloji, iletişim dili ve kişinin ihtiyaç duyduğu bilgiler farklılaşabilir. Bu farklar araştırılmalı; ülkeye ilişkin varsayımlar hazır gerçekler gibi kullanılmamalıdır.",
          "Örneğin İngiltere pazarına giriş planında saat farkı, İngilizce görüşme kapasitesi ve hastanın seyahat öncesi soruları birlikte ele alınabilir. <a href=\"/ingiltere-saglik-turizmi-reklamlari\">İngiltere sağlık turizmi pazarlama yaklaşımı</a>, ülke çalışmasını genel hasta kazanım sistemiyle ilişkilendirmek için bir başlangıç noktasıdır."
        ],
        "table": {
          "headers": [
            "Değerlendirme başlığı",
            "Sorulacak soru",
            "Karara katkısı"
          ],
          "rows": [
            [
              "Arama ihtiyacı",
              "İlgili hizmet hangi sorgularla araştırılıyor?",
              "İçerik ve reklam dilini belirler"
            ],
            [
              "İletişim",
              "Ekip bu dilde nitelikli görüşme yapabiliyor mu?",
              "Başvuru sonrası kaybı azaltır"
            ],
            [
              "Seyahat",
              "Hastanın planlamasında hangi bilgiler gerekiyor?",
              "Sayfanın pratik sorularını belirler"
            ],
            [
              "Rekabet",
              "Rakipler hangi hizmetleri ve süreçleri anlatıyor?",
              "Gerçek farklılıkları ortaya çıkarır"
            ],
            [
              "Kapasite",
              "İlgili hizmet için yeterli değerlendirme ve takip imkânı var mı?",
              "Büyüme sınırını belirler"
            ],
            [
              "Veri",
              "Geçmiş başvurularda görüşme ve gerçekleşme oranı nasıl?",
              "Sezgi yerine kurum verisiyle karar verir"
            ]
          ]
        }
      },
      {
        "heading": "Google Ads ile mevcut talebe ulaşmak",
        "paragraphs": [
          "Google Ads arama kampanyaları, belirli bir hizmeti araştıran kişilere ilgili bir sayfa sunmak için kullanılabilir. Buradaki temel ayrım, bilgi arayan kullanıcı ile kurum veya değerlendirme süreci araştıran kullanıcı arasındadır. Her sorguyu aynı reklam grubuna toplamak, mesajın ve bütçenin odağını zayıflatır.",
          "Anahtar kelime listesi hazırlanırken sorgu niyeti yazılmalıdır. Hizmetin ne olduğunu soran sorgu, süreç hakkında bilgi veren bir rehbere uygun olabilir. Belirli bir konumdaki klinik seçeneklerini inceleyen sorgu ise kurum, hekim, iletişim ve değerlendirme sürecini açıklayan sayfaya ihtiyaç duyar.",
          "Negatif kelime çalışması da yalnızca bir defalık kurulum değildir. Gerçek arama terimleri incelenerek iş arayanlar, eğitim araştıranlar veya kurumun sunmadığı hizmetlere ilişkin sorgular ayıklanır. Bunun amacı olabildiğince çok trafik almak değil, sayfanın cevap verebildiği ihtiyaca ulaşmaktır.",
          "Kampanya sonuçları başvuru kalitesiyle birlikte okunmalıdır. Çok ucuz tıklama, yanlış niyetli kullanıcılar getiriyorsa toplam iletişim maliyetini artırabilir. Az sayıda fakat doğru bağlama sahip başvuru, daha düşük fiyatlı fakat karşılanamayan yüzlerce mesajdan daha değerli olabilir. Kanal yönetiminin bu yönü <a href=\"/hizmetler/performans-pazarlama\">performans pazarlama hizmeti</a> kapsamında ele alınır."
        ]
      },
      {
        "heading": "Meta ve Instagram'ın hasta yolculuğundaki rolü",
        "paragraphs": [
          "Sosyal platformlarda kullanıcı her zaman bir sağlık hizmeti arayışıyla bulunmaz. Bu nedenle reklamın veya içeriğin ilk görevi, bağlama uygun ve anlaşılır bilgi sunmaktır. Kurumun çalışma süreci, hekimlerin uzmanlık alanları ve hizmetin nasıl değerlendirildiği gibi konular güven oluşturan bir bilgi zemini sağlayabilir.",
          "İçerik planı, kişiye bir kusur atfetmeden ve sonuç garantisi vermeden hazırlanmalıdır. Kullanılan görseller, ifadeler, hedefleme ve sayfa içeriği birlikte kontrol edilmelidir. Bir metnin kabul edilmesi, her görselin veya her hedeflemenin aynı şekilde uygun olduğu anlamına gelmez.",
          "WhatsApp'a yönlendiren kampanyalarda tıklama ile gerçek görüşme ayrılmalıdır. Düğmeye basan kişinin mesaj gönderip göndermediği ve ekiple iletişime girip girmediği farklı olaylardır. Benzer biçimde formu dolduran herkes, görüşme yapmak isteyen veya doğru hizmeti araştıran bir kişi olmayabilir.",
          "Sosyal kampanya değerlendirmesinde başvuru kaynağına göre iletişim kurulabilen kişi sayısı, bilgi ihtiyacı ve görüşme ilerlemesi incelenmelidir. Hangi içeriklerin doğru beklenti oluşturduğu bu verilerden öğrenilebilir. Sadece video izlenmesini veya ucuz form maliyetini büyüme göstergesi saymak eksik bir değerlendirmedir."
        ]
      },
      {
        "heading": "SEO ile araştırma sorularına cevap verin",
        "paragraphs": [
          "SEO çalışmasının içerik tarafı, hastanın karar verirken sorduğu gerçek soruları anlaşılır biçimde cevaplamalıdır. Hizmetin kapsamı, değerlendirme süreci, hazırlık, hekim ve kurum kimliği, takip düzeni ve iletişim yolları birbirine bağlı bir bilgi yapısı oluşturmalıdır. Tıbbi açıklamalar ilgili sağlık uzmanının değerlendirmesinden geçmelidir.",
          "İçerik üretmek, aynı konuyu farklı kelimelerle defalarca yazmak değildir. Her sayfanın sahip olduğu bir soru olmalıdır. Genel hizmet rehberi süreç hakkında bilgi verirken, hekim sayfası kişiyi ve uzmanlık alanını, kurum sayfası kuruluşu ve konumu anlatmalıdır. Bu sayfalar arasında açıklayıcı bağlantılar kurulmalıdır.",
          "Çok dilli sitede çeviri kalitesi, teknik dil eşleşmeleri ve doğru iletişim akışı birlikte yönetilir. İngilizce içerikte Türkçe form hata mesajlarının kalması veya menünün başka dile dönmesi, deneyimi kesintiye uğratır. Dil seçimi, kullanıcının bulunduğu sayfanın uygun karşılığına götürmelidir.",
          "Kurum içindeki sık sorulan sorular içerik kaynağı olarak değerlidir. Ancak hasta mesajlarını kimlik bilgileriyle yayımlamak yerine sorular anonimleştirilmiş bir editoryal listeye dönüştürülmelidir. Böylece içerik gerçek bilgi ihtiyacından beslenirken özel görüşmeler korunur."
        ]
      },
      {
        "heading": "GEO çalışmasını doğrulanabilir bilgi üzerine kurun",
        "paragraphs": [
          "GEO, üretken yapay zekâ destekli araştırma deneyimlerinde bir kuruluşun veya içeriğinin doğru anlaşılmasını ve bulunabilmesini hedefleyen çalışmalar için kullanılan terimdir. Klinik kimliği, hekim profilleri, hizmet kapsamı ve kaynak içerikleri bu çalışmanın temel malzemesidir.",
          "Pratikte ilk adım, dijital bilgiler arasındaki tutarlılığı sağlamaktır. Kurum adı, adres, hekimlerin çalışma yeri ve sunulan hizmetler birbiriyle çelişmemelidir. Bir yapay zekâ sisteminin gösterebileceği kaynak sayfa, okuyucunun da doğrulayabileceği açık bilgiler içermelidir.",
          "Google'ın AI arama özellikleri için yayımladığı rehber, ek bir özel schema veya AI dosyası şartı koymuyor. Bu nedenle çalışma erişilebilir içerik, açık kurum bilgileri ve temel SEO üzerine kurulmalıdır. Bir metne belirli kelimeler eklemek veya schema kullanmak, herhangi bir sistemin kliniği önermesini garanti etmez.",
          "Görünürlük ölçümünde örnek soru seti, tarih, dil ve oturum koşulları kaydedilebilir. Bir cevapta kurumun anılması, kaynak bağlantısının gösterilmesi ve o bağlantıdan ziyaret gelmesi ayrı göstergelerdir. Tek bir olumlu cevabı bütün ülkeler için kalıcı görünürlük kanıtı saymayın. <a href=\"/hizmetler/geo-generative-engine-optimization\">GEO hizmet yaklaşımı</a> bu ölçüm sınırlarıyla anlatılmalıdır."
        ]
      },
      {
        "heading": "Landing page hangi bilgileri vermeli?",
        "paragraphs": [
          "Açılış sayfası, reklamın verdiği mesajı devam ettirmelidir. Kullanıcı neyi araştırıyorsa sayfa önce o soruyu cevaplamalıdır. Her reklamı kurumun genel ana sayfasına göndermek, kişiyi doğru bilgiyi yeniden aramak zorunda bırakabilir.",
          "Sayfanın üst bölümünde hizmetin ne olduğu, hangi kuruluş tarafından sunulduğu ve ilk iletişimin nasıl ilerlediği anlaşılmalıdır. Hekim bilgisi doğrulanabilir olmalı; unvanlar ve kurum ilişkileri açık yazılmalıdır. İletişim seçenekleri kolay bulunmalı fakat sayfa sadece tekrar eden düğmelerden oluşmamalıdır.",
          "Mobil deneyim özellikle kontrol edilmelidir. Formun klavyeyle kullanımı, ülke kodu, hata mesajı, gizlilik açıklaması ve başarılı gönderim sonrası yönlendirme gerçek cihazlarda denenmelidir. Kullanıcı, mesajının alınıp alınmadığını ve sonraki adımın ne olduğunu bilmelidir.",
          "Sayfada vaka, belge veya başka bir kanıt kullanılıyorsa gerçekliği ve yayımlanma uygunluğu doğrulanmalıdır. Görseldeki bir sertifika, hangi kuruluşa ve hangi kapsama ait olduğu açıklanmadan güven kanıtı sayılmamalıdır. Bu içerik ve teknik deneyim <a href=\"/hizmetler/web-sitesi-landing-page\">web sitesi ve landing page çalışmasının</a> birlikte ele alınması gereken parçalarıdır."
        ]
      },
      {
        "heading": "WhatsApp ve CRM neden kritik?",
        "paragraphs": [
          "Başvuruyu mesaj uygulamasında bırakmak, takip sorumluluğunu belirsiz hâle getirebilir. Aynı kişi farklı kanallardan yazdığında ayrı kayıt açılması, başka danışmana atanması veya önceki konuşmanın kaybolması mümkündür. CRM, kayıtları bir ilişki ve görev sistemi içinde toplamak için kullanılır.",
          "Her başvuruda tek sorumlu, bir sonraki işlem ve işlem zamanı bulunmalıdır. İlk cevap verilmiş olsa bile görüşme planı yapılmadıysa kayıt ilerlememiş olabilir. Otomatik karşılama ile nitelikli insan yanıtı ayrı zaman damgalarıyla ölçülmelidir.",
          "Başvuru aşamaları kurum içinde aynı anlamı taşımalıdır. Yeni başvuru, iletişim kuruldu, bilgi beklendi, yetkili değerlendirmeye iletildi, görüşme yapıldı ve süreç kapandı gibi durumların giriş kriterleri tanımlanmalıdır. Sağlık açısından uygunluk kararını satış skoru veya otomatik mesaj sistemi vermemelidir.",
          "<a href=\"/hizmetler/saglik-turizmi-crm-yazilimi\">Sağlık turizmi CRM altyapısı</a>, yalnızca kişi listesinin saklandığı ekran olarak düşünülmemelidir. Dil ataması, görev hatırlatması, kaynak takibi ve kayıp nedeni kaydı aynı süreçte çalışmalıdır. Bu düzen, reklam ekibinin de hangi başvuruların ilerlediğini anlayabilmesini sağlar."
        ]
      },
      {
        "heading": "Başvuru ile gerçekleşen hasta arasındaki fark",
        "paragraphs": [
          "Aşağıdaki sayılar tamamen örnek bir senaryodur; sektör ortalaması veya Overseas Marketing müşteri sonucu değildir.",
          "Bu örnekte başvurudan gerçekleşen hastaya oran yüzde 3'tür. Ancak tek bir orana bakmak, sorunun hangi aşamada olduğunu göstermez. İletişim kurulabilen kişi sayısı düşükse kaynak kalitesi ve yanıt süreci incelenir. Görüşmeden sonra kayıp varsa bilgi açıklığı, kapasite ve planlama engelleri değerlendirilir.",
          "Bu farkın finansal etkisini <a href=\"/blog/saglik-turizminde-hasta-kazanma-maliyeti\">hasta kazanma maliyeti rehberinde</a>, iletişim tarafını ise <a href=\"/blog/saglik-turizminde-lead-kalitesi\">lead kalitesi rehberinde</a> ayrıntılı inceleyebilirsiniz."
        ],
        "table": {
          "headers": [
            "Aşama",
            "Kişi sayısı",
            "Yorum"
          ],
          "rows": [
            [
              "Tekilleştirilmiş yeni başvuru",
              "100",
              "Aynı kişinin tekrar mesajları çıkarılmıştır"
            ],
            [
              "İletişim kurulabilen",
              "60",
              "İki yönlü iletişim doğrulanmıştır"
            ],
            [
              "Operasyonel olarak nitelikli",
              "30",
              "Hizmet, dil ve süreç beklentisi karşılanabilir görünür"
            ],
            [
              "Görüşme yapılan",
              "10",
              "Yetkili ekip görüşmesi gerçekleşmiştir"
            ],
            [
              "Planı teyit edilen",
              "4",
              "Kurumun tanımladığı teyit koşulu sağlanmıştır"
            ],
            [
              "Gerçekleşen yeni hasta",
              "3",
              "Hizmete erişim kurum kayıtlarında doğrulanmıştır"
            ]
          ]
        }
      },
      {
        "heading": "İlk uygulama adımları",
        "paragraphs": [
          "Başlangıçta tek hedef ülke ve tek hizmet kümesi seçin. İlgili sorguları, bilgi ihtiyacını ve kurum kapasitesini aynı dosyada toplayın. Bu seçimin gerekçesini yazın; böylece ileride sonuçlara göre neden devam edildiği veya yön değiştirildiği anlaşılır olur.",
          "İkinci adımda açılış sayfasını, formu ve CRM atamasını birlikte kurun. Reklam açılmadan önce örnek başvurunun doğru kişiye ulaştığını, cevaplandığını ve aşama değişikliklerinin raporda göründüğünü kontrol edin. Başvurunun alındığını gösteren ekran, arka planda kayıt oluştuğunun tek başına kanıtı değildir.",
          "Üçüncü adımda sınırlı bir kampanya testi başlatın. Hedef, ilk günlerde yüksek hacim göstermekten çok sorgu, mesaj ve iletişim akışını öğrenmektir. Yanlış beklenti üreten reklamları düzeltin. Sorulan soruları yeni içerik ve sayfa güncellemelerine dönüştürün.",
          "Sonraki kararlar aşama verisine dayanmalıdır. Bütçeyi, ekip kapasitesini ve nitelikli başvuru oranını birlikte değerlendirin. Verisi henüz olgunlaşmamış bir kampanyayı çok hızlı başarılı veya başarısız ilan etmeyin. Özellikle planlama süresi uzun başvuruların kapanması için gereken süreyi hesaba katın."
        ]
      },
      {
        "heading": "Hasta koordinasyonu ve bilgi devri",
        "paragraphs": [
          "Pazarlama ekibinden hasta koordinasyonuna aktarılan kayıt, sadece bir telefon numarası olmamalıdır. Kişinin hangi sayfadan geldiği, hangi dilde iletişim beklediği ve genel olarak hangi hizmeti araştırdığı yönlendirme için yeterli bir başlangıç bağlamı oluşturur. Böylece danışman ilk konuşmada başvurunun neden yapıldığını yeniden tahmin etmek zorunda kalmaz.",
          "Bilgi devri sırasında gereksiz ayrıntıların paylaşılması da önlenmelidir. Pazarlama raporunda kişinin tıbbi dosyasına ihtiyaç yoktur. Koordinasyon ve sağlık ekibi arasındaki gerekli veri akışı kurumun kendi yetkilendirme düzeninde ilerlemelidir. Hangi çalışanın hangi kaydı görebildiği ve hangi işlemi yapabildiği açıkça belirlenmelidir.",
          "Kişiye gönderilen bilgi, reklamdaki mesajla uyumlu olmalıdır. Reklam bir değerlendirme sürecine davet ediyorsa ilk görüşme aynı süreci açıklamalıdır. Kurumun sunmadığı transfer, konaklama veya takip hizmeti varmış gibi anlaşılmamalıdır. Birden fazla kuruluş sürece katılıyorsa görevler ve iletişim noktaları doğru aktarılmalıdır.",
          "Hizmet öncesi bilgilendirme, karar vermeyi kolaylaştıran bir açıklık taşımalıdır. Kişi sürecin hangi kısmında hekimle görüşeceğini, hangi bilgilerin değerlendirileceğini ve henüz kesinleşmemiş konuların hangileri olduğunu anlayabilmelidir. Klinik değerlendirme gerektiren sorular, satış diline çevrilerek kesin cevaplanmamalıdır.",
          "Hizmet sonrası iletişim de hasta kazanım planında yer almalıdır. Koordinasyonun tedavi günü sona erdiği bir deneyim, kişinin beklediği destekle örtüşmeyebilir. Kurumun takip kapsamı, sorumlu ekibi ve iletişim yolları başlangıçtan itibaren doğru anlatılmalıdır. Pazarlama bu kapsamı oluşturmaz; gerçek hizmeti doğru açıklamakla sorumludur."
        ]
      },
      {
        "heading": "Yönetici için tek sayfalık başlangıç brifi",
        "paragraphs": [
          "Çalışmaya başlarken hedef ülke, genel hizmet kümesi, dil kapasitesi, haftalık görüşme kapasitesi ve temel iletişim kanalı aynı sayfada yazılmalıdır. Bu bilgilerin yanına ilk ölçüm dönemi ve sorumlu kişiler eklenir. Doküman, reklam ekibinin kampanya planı ile kurumun operasyon planını ortak bir başlangıç noktasına taşır.",
          "Brifte başarı tanımı da bulunmalıdır. Örneğin yalnızca başvuru toplamak yerine iletişim kurulabilen ve doğru sürece yönlendirilmiş tekil kayıt sayısı izlenebilir. Gerçekleşen hizmetin teyidi kurum verisinden alınır. İlk dönemde bütün göstergeler için iddialı hedefler uydurmak yerine mevcut durum ölçülür ve sonraki kararlar bu ölçüme dayanır.",
          "Bu kısa dosya değişen koşulların kaydı için de kullanılır. Ekip dili, kapasite veya hizmet kapsamı değiştiğinde kampanya ve içerik aynı anda gözden geçirilir. Böylece pazarlama, kurumun geçmişte sunabildiği fakat artık sunamadığı bir deneyimi anlatmaya devam etmez."
        ]
      },
      {
        "heading": "Sık yapılan hatalar",
        "paragraphs": [
          "Aşağıdaki operasyonel tuzaklar sağlık turizminde en sık karşılaşılan kaynak israflarıdır:"
        ],
        "bulletPoints": [
          "Aynı anda çok sayıda ülke açıp her pazarın verisini yetersiz bırakmak.",
          "Ucuz mesaj sayısını hasta kazanımı olarak raporlamak.",
          "Reklam, sayfa ve danışman konuşması arasında farklı beklentiler oluşturmak.",
          "Başvuruyu alan kişiyi ve sonraki işlem zamanını kaydetmemek.",
          "Tıbbi değerlendirmeyi ticari bir skorla otomatikleştirmek.",
          "Organik görünürlük veya yapay zekâ önerisi için kesin sonuç vaat etmek.",
          "Yeni bir başlık eklerken mevcut içerikle aynı arama niyetini tekrar hedeflemek."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Yurt dışından hasta bulmak için yalnızca reklam yeterli mi?",
        "a": "Reklam talebe ulaşmayı sağlar; başvuru sonrası iletişim, değerlendirme, bilgilendirme ve planlama süreci ayrıca yönetilmelidir. Bu aşamalar kopuksa reklam bütçesi beklenen sonuçları vermeyebilir."
      },
      {
        "q": "Hangi ülkeyle başlanmalı?",
        "a": "Kurumun dil kapasitesi, hizmeti, geçmiş başvuruları ve pazar araştırması birlikte değerlendirilmelidir. Her kuruluş için geçerli tek bir başlangıç ülkesi yoktur."
      },
      {
        "q": "SEO mu, reklam mı önce yapılmalı?",
        "a": "Teknik olarak çalışan bir site ve ölçüm düzeni başlangıç koşuludur. Reklam talep testinde, SEO ise araştırma sorularını ve sürekli bulunabilirliği geliştirmede kullanılabilir. Öncelik kurumun mevcut durumuna göre belirlenir."
      },
      {
        "q": "ChatGPT'de görünmek hasta getirmeyi garanti eder mi?",
        "a": "Hayır. Anılma, kaynak bağlantısı, ziyaret ve başvuru farklı aşamalardır. Görünürlük, doğru bilgiye erişim hedefiyle değerlendirilmelidir."
      },
      {
        "q": "En önemli rapor hangisidir?",
        "a": "Başvuru kaynağını CRM aşamaları ve gerçekleşen sonuçlarla birlikte gösteren rapordur. Reklam paneli tek başına bütün hasta kazanım sürecini açıklamaz."
      }
    ],
    "officialSources": [
      {
        "title": "Google Search Central — AI features and your website",
        "url": "https://developers.google.com/search/docs/appearance/ai-features"
      },
      {
        "title": "T.C. Sağlık Bakanlığı — Uluslararası Sağlık Turizmi Yönetmeliği",
        "url": "https://shgmturizm.saglik.gov.tr"
      }
    ],
    "internalLinks": [
      {
        "title": "Performans Pazarlama Hizmeti",
        "url": "/hizmetler/performans-pazarlama"
      },
      {
        "title": "GEO Hizmet Yaklaşımı",
        "url": "/hizmetler/geo-generative-engine-optimization"
      },
      {
        "title": "Sağlık Turizmi CRM Yazılımı",
        "url": "/hizmetler/saglik-turizmi-crm-yazilimi"
      },
      {
        "title": "Web Sitesi ve Landing Page",
        "url": "/hizmetler/web-sitesi-landing-page"
      },
      {
        "title": "İngiltere Sağlık Turizmi Reklamları",
        "url": "/ingiltere-saglik-turizmi-reklamlari"
      },
      {
        "title": "Hasta Kazanma Maliyeti Rehberi",
        "url": "/blog/saglik-turizminde-hasta-kazanma-maliyeti"
      },
      {
        "title": "Lead Kalitesi ve CRM Rehberi",
        "url": "/blog/saglik-turizminde-lead-kalitesi"
      }
    ]
  },
  {
    "id": "K088",
    "slug": "saglik-turizminde-hasta-nasil-bulunur",
    "url": "/blog/saglik-turizminde-hasta-nasil-bulunur",
    "category": "Uluslararası Hasta Kazanımı",
    "title": "Sağlık Turizminde Hasta Nasıl Bulunur? İşletme Modeli ve Edinme Kanalları",
    "h1": "Sağlık Turizminde Hasta Nasıl Bulunur? İşletme Modeli ve Edinme Kanalları",
    "seoTitle": "Sağlık Turizminde Hasta Nasıl Bulunur? | Overseas Marketing",
    "metaDesc": "Trafik ≠ Lead ≠ Hasta ayrımı. Direkt klinik, yetkili acente, referral ve dijital kanallarla sağlık turizminde sürdürülebilir hasta edinme stratejileri.",
    "primaryKeyword": "sağlık turizmi hasta bulma",
    "secondaryKeywords": [
      "sağlık turizmi hasta kazanımı",
      "sağlık turizmi hasta nasıl bulunur",
      "sağlık turizmi acente anlaşmaları",
      "sağlık turizmi hasta getirme yöntemleri",
      "sağlık turizmi lead satışı"
    ],
    "searchIntent": "Ticari ve Operasyonel (Commercial + Strategy)",
    "funnel": "BOFU",
    "readTime": "11 dk okuma",
    "publishedDate": "5 Ekim 2026",
    "author": "Overseas Büyüme & Operasyon Masası",
    "reviewer": "Sağlık Turizmi Yönetim Kurulu",
    "quickAnswer": "Sağlık turizminde hasta bulma; doğrudan klinik dijital varlıkları (paid ads + SEO/GEO), yetkili uluslararası aracı kuruluş iş birlikleri (B2B acenteler) ve tedavi olmuş hastaların tavsiye mekanizmalarının (referral) dengeli bir karmasıdır. En kritik ticari ilke: Trafik ≠ Lead ≠ Hasta ayrımıdır. Yalnızca form toplamak başarı değildir; operasyonel süreç bu talepleri kliniğe adım atan gerçek hastaya dönüştürmelidir.",
    "sections": [
      {
        "heading": "Trafik ≠ Lead ≠ Hasta: Sağlık turizminin temel denklemi",
        "subheading": "Dijital yanılsamaları bırakıp gerçek ciroya odaklanmak",
        "paragraphs": [
          "Birçok klinik sahibi veya hastane yöneticisi dijital pazarlamaya başlarken 'Web sitemiz ayda 50 bin tık alıyor' veya 'Bu ay 400 lead topladık' verisini bir başarı zanneder. Oysa sağlık turizminde ciro üreten tek metrik, uçaktan inip ameliyathaneye veya tedavi koltuğuna oturan hastadır.",
          "Web sitesine gelen trafik yalnızca dikkattir. Doldurulan form (lead) yalnızca bir iletişim iznidir. Ancak bu formun arkasındaki kişinin tıbbi belgelerini göndermesi, finansal yeterliliğe sahip olması, uçak biletini alması ve kliniğe gelmesi gerçek hasta kazanımıdır."
        ],
        "table": {
          "headers": [
            "Kavram",
            "Tanım",
            "Risk / Yanılsama",
            "Sağlıklı Başarı Göstergesi"
          ],
          "rows": [
            [
              "Trafik (Clicks)",
              "Web sitesini veya profili ziyaret eden kullanıcı",
              "Botlar, alakasız araştırmacılar veya iş arayanlar olabilir",
              "Hedef ülkeden gelen nitelikli ziyaretçi oranı (Bounce rate < %45)"
            ],
            [
              "Lead (Başvuru)",
              "Telefon veya e-posta bırakan kullanıcı",
              "Meraklı, bütçesiz veya tedaviye tıbben uygun olmayan kişiler olabilir",
              "Qualified Lead Oranı (> %30), WhatsApp yanıt verme hızı"
            ],
            [
              "Hasta (Acquired Patient)",
              "Tedavisini alan, ödemesini yapan hasta",
              "Gelip memnun kalmazsa kötü yorum ve referral kaybı yaratır",
              "Hasta Edinme Maliyeti (CAC) / Ortalama Tedavi Geliri (LTV)"
            ]
          ]
        }
      },
      {
        "heading": "Sağlık turizminde 4 ana hasta kazanım kanalı",
        "subheading": "Tek kanala bağımlı kalmadan çok kanallı gelir mimarisi kurmak",
        "paragraphs": [
          "1. <strong>Doğrudan Klinik Dijital Pazarlaması (Direct to Consumer):</strong> Kliniğin kendi markasıyla Google Ads, Meta ve TikTok üzerinden yürüttüğü kampanyalar. Kar marjı en yüksek olan ancak güçlü bir satış ekibi ve CRM gerektiren modeldir.",
          "2. <strong>Yetkili Aracı Kuruluşlar ve Acenteler (B2B):</strong> Yurt dışındaki medikal broker'lar ve Türkiye'deki yetkili sağlık turizmi acenteleriyle komisyon veya paket bazlı çalışma modeli. Pazarlama riski acentededir ancak klinik hasta başına %15-30 komisyon öder.",
          "3. <strong>Referral ve Hasta Tavsiye Sistemleri:</strong> Başarıyla tedavi edilen hastaların aile ve çevrelerini yönlendirmesi. Edinme maliyeti sıfıra yakındır ve dönüşüm oranı en yüksek (%60+) kanaldır.",
          "4. <strong>Yapay Zekâ ve Organik Otorite (GEO & SEO):</strong> ChatGPT, Gemini ve Google aramalarında kliniğin vaka sonuçları ve hekim uzmanlığıyla referans gösterilmesi."
        ]
      },
      {
        "heading": "Doğrudan klinik modeli mi, acente ortaklığı mı?",
        "subheading": "Hangi aşamadaki sağlık kuruluşu hangi stratejiyi seçmeli?",
        "paragraphs": [
          "Yeni kurulan ve henüz yabancı dil bilen satış/hasta koordinasyon ekibi bulunmayan kliniklerin ilk etapta yetkili acentelerle tecrübe kazanması mantıklı olabilir. Ancak ölçeklenmek ve marka değerini büyütmek isteyen kliniklerin mutlaka kendi doğrudan dijital kazanım kanallarını inşa etmesi şarttır.",
          "Doğrudan modelde hasta verisi, hasta iletişimi ve hasta sadakati tamamen kliniğe aittir. Acente bağımlılığı ise kliniği komisyon pazarlıklarına ve değişken hasta hacimlerine mahkum edebilir."
        ]
      },
      {
        "heading": "Hasta koordinasyon ekibinin (Call Center) hayati rolü",
        "subheading": "Reklam bütçesinin boşa gitmesini engelleyen satış disiplini",
        "paragraphs": [
          "Pazarlama ekibinin görevi nitelikli bir hasta adayını telefonun ucuna getirmektir; o adayı ameliyata ikna etmek ise hasta koordinatörünün uzmanlığıdır. Başarılı bir sağlık turizmi satış operasyonu şu kurallarla çalışır:",
          "• Yabancı dili aksansız, hedef ülkenin kültürel kodlarına hakim danışmanlar çalıştırılmalıdır.",
          "• Hasta ile sadece yazışarak değil, mutlaka Zoom/Google Meet üzerinden görüntülü hekim ön muayenesi organize edilmelidir.",
          "• Şeffaf tedavi planı ve ek maliyet çıkarmayan 'all-inclusive' paket sunumu yapılmalıdır."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Sağlık turizmi acenteleri hasta başına ne kadar komisyon alır?",
        "a": "Sektörel teamüllere ve tedavi branşına göre aracı kuruluş komisyonları genellikle %15 ile %35 arasında değişiklik gösterir."
      },
      {
        "q": "Yabancı hasta kazanımında en hızlı sonuç veren yöntem hangisidir?",
        "a": "Doğru kurgulanmış Google Ads arama ağı kampanyaları ve optimize edilmiş çok dilli açılış sayfaları ilk 2-4 hafta içinde ilk sıcak hasta temaslarını üretmeye başlar."
      },
      {
        "q": "Hastadan depozito almak neden önemlidir?",
        "a": "Uçak bileti alıp gelmeyen veya son anda vazgeçen (no-show) hastaların ameliyathane ve hekim takvimini kitlemesini önlemek için %10-20 oranında ön rezervasyon depozitosu alınması operasyonel bir zorunluluktur."
      }
    ],
    "officialSources": [
      {
        "title": "HealthTürkiye Yetkili Aracı Kuruluşlar Portalı",
        "url": "https://healthturkiye.gov.tr/tr/agency"
      },
      {
        "title": "Resmî Gazete Uluslararası Sağlık Turizmi Yönetmeliği",
        "url": "https://resmigazete.gov.tr/eskiler/2025/04/20250426-2.htm"
      }
    ],
    "internalLinks": [
      {
        "title": "Yurt Dışından Hasta Nasıl Bulunur?",
        "url": "/blog/yurt-disindan-hasta-nasil-bulunur"
      },
      {
        "title": "Sağlık Turizmi CRM Yazılımı",
        "url": "/hizmetler/saglik-turizmi-crm-yazilimi"
      },
      {
        "title": "Sağlık Turizminde Lead Kalitesi Nasıl Artırılır?",
        "url": "/blog/saglik-turizminde-lead-kalitesi"
      }
    ]
  },
  {
    "id": "K089",
    "slug": "saglik-turizmi-pazarlamasi-nasil-yapilir",
    "url": "/blog/saglik-turizmi-pazarlamasi-nasil-yapilir",
    "category": "Pazarlama Stratejisi",
    "title": "Sağlık Turizmi Pazarlaması 2026: SEO, GEO, Reklam ve CRM Stratejisi",
    "h1": "Sağlık Turizmi Pazarlaması 2026: SEO, GEO, Reklam ve CRM Stratejisi",
    "seoTitle": "Sağlık Turizmi Pazarlaması 2026: Entegre Büyüme Stratejisi | Overseas",
    "metaDesc": "2026 sağlık turizmi pazarlama rehberi: Hedef pazar seçimi, çok dilli Google ve Meta Ads, medikal SEO, GEO (AI arama motorları) ve WhatsApp CRM yönetimi.",
    "primaryKeyword": "sağlık turizmi pazarlaması",
    "secondaryKeywords": [
      "sağlık turizmi dijital pazarlama",
      "yurt dışı hasta kazanımı pazarlama",
      "sağlık turizmi reklam yönetimi",
      "medikal seo ve geo",
      "sağlık turizmi crm stratejisi"
    ],
    "searchIntent": "Ticari Strateji Rehberi (BOFU)",
    "funnel": "BOFU",
    "readTime": "14 dk okuma",
    "publishedDate": "19 Ekim 2026",
    "author": "Overseas Marketing Strateji Ekibi",
    "reviewer": "Uluslararası Pazarlama Masası",
    "quickAnswer": "Sağlık turizmi pazarlaması; yetkili klinik ve aracı kuruluşların yurt dışındaki hedef kitleye mevzuata uygun, kanıta dayalı ve çok dilli kanallarla ulaşarak sürdürülebilir yabancı hasta kazanmasını sağlayan entegre büyüme modelidir. Başarılı bir model; Google Ads ile mevcut arama talebini yakalar, Meta ile görsel güven inşa eder, SEO ve GEO ile yapay zekâ yanıtlarında otorite olur ve WhatsApp CRM ile başvuruyu kliniğe kabul edilen hastaya dönüştürür.",
    "sections": [
      {
        "heading": "Yetkili Kuruluşun Pazarlama Hedefi ve Mevzuat Sınırları",
        "paragraphs": [
          "Sağlık turizmi pazarlamasının temel amacı, sıradan bir e-ticaret satışı gibi agresif indirimlerle form toplamak değil; tedavi arayışındaki uluslararası hastaya klinik güveni, hekim yetkinliğini ve operasyonel konforu şeffafça aktarmaktır.",
          "Türkiye'de 12 Kasım 2025 tarihli Sağlık Hizmetlerinde Tanıtım ve Bilgilendirme Yönetmeliği uyarınca yurt içine yönelik sağlık reklamı yasaktır. Ancak yetki belgesine sahip kurumlar, hedef ülkenin dilinde ve mevzuat sınırları içinde yurt dışına tanıtım yapabilir. Bu tanıtımlarda 'garantili sonuç', 'yüzde yüz başarı' veya fiyat manipülasyonu içeren vaatler kullanılamaz.",
          "Overseas Marketing, sağlık kuruluşlarına pazarlama ve teknoloji danışmanlığı sunar; sağlık hizmeti sunucusu veya aracı kuruluş değildir."
        ]
      },
      {
        "heading": "Pazar, Ülke ve Branş Eşleştirme Metodolojisi",
        "paragraphs": [
          "Her tedavi her ülkede aynı karşılığı bulmaz. Başarılı bir sağlık turizmi pazarlama planı, branş bazında hedef ülke dinamiklerini analiz ederek başlar.",
          "Örneğin İngiltere pazarı; NHS bekleme sürelerinin uzunluğu nedeniyle dental implant, all-on-4, saç ekimi ve obezite cerrahisinde yüksek dönüşüm üretir. Almanya ve DACH bölgesi ise dil uyumu yüksek cerrahlar, tescilli kalite sertifikaları ve şeffaf komplikasyon güvenceleri talep eder.",
          "Reklam bütçeleri körlemesine 20 ülkeye dağıtılmamalı; direkt uçuş ağı olan 2-3 birincil hedef ülkede derinleşilmelidir."
        ]
      },
      {
        "heading": "SEO ve GEO ile Uzmanlık ve AI Arama Görünürlüğü",
        "paragraphs": [
          "Uluslararası hastalar artık sadece Google arama sonuçlarını değil; ChatGPT, Perplexity ve Google AI Overviews sistemlerini de birer 'ikinci tıbbi görüş' aracı olarak kullanmaktadır.",
          "Generative Engine Optimization (GEO); kliniğin vaka çalışmalarını, hekimin akademik yayınlarını ve tedavi protokollerini yapay zekâ algoritmalarının doğrudan kaynak gösterebileceği yapılandırılmış veri ve E-E-A-T standartlarında dijital ortama taşır.",
          "Çok dilli SEO ise hedef dillerdeki (İngilizce, Almanca, Fransızca, Arapça) arama niyetlerini karşılayan bağımsız ve teknik açılış sayfalarıyla organik hasta trafiği çeker."
        ]
      },
      {
        "heading": "Google ve Meta Performans Kampanyalarının Rolü ve Yasal Çerçeve",
        "paragraphs": [
          "Google Ads Arama Ağı; 'hair transplant Turkey' veya 'dental implants Antalya' gibi aktif tedavi arayışında olan yüksek niyetli hastayı yakalar.",
          "Meta Ads (Instagram & Facebook); hekimin uzmanlık videoları, klinik hijyen standartları ve hasta yolculuğu hikayeleriyle bilinirliği ve duygusal güveni pekiştirir.",
          "Her iki platformda da Google Healthcare and Medicines politikaları ile Meta Sağlık Politikaları titizlikle gözetilmeli; onaylanmayan anahtar kelimeler ve yasaklı görsel formatları önceden ayıklanmalıdır."
        ]
      },
      {
        "heading": "Açılış Sayfası, WhatsApp, CRM ve Çağrı Merkezi Entegrasyonu",
        "paragraphs": [
          "En pahalı reklam dahi, zayıf bir iletişim sürecini telafi edemez. Reklamdan gelen hastanın karşılaştığı landing page; 2 saniyenin altında açılmalı, mobil uyumlu olmalı ve HealthTürkiye yetki bilgilerini taşımalıdır.",
          "Form dolduran veya WhatsApp butonuna tıklayan hastaya en geç 5 dakika içinde ana dilinde yanıt verilmelidir. 7/24 çok dilli çağrı merkezi ve AI Call Agent sistemleri ilk temas hızını garanti altına alır.",
          "CRM sistemi üzerinden hastanın ilk temastan tedavi teklifine, bilet alımından klinik kabulüne kadar olan tüm hunisi şeffafça izlenmeli ve kohort bazında raporlanmalıdır."
        ]
      },
      {
        "heading": "Raporlama: Talep Kalitesi, Hasta Kabul Oranı ve CAC Analizi",
        "paragraphs": [
          "Sağlık turizmi pazarlamasında tek metrik form maliyeti (CPL) olamaz. 10 Euro'ya alınan 100 kalitesiz form, klinik satış ekibini kilitlerken sıfır hasta üretebilir. Buna karşılık 80 Euro'ya alınan nitelikli 10 başvuru 3 ameliyata dönüşebilir.",
          "Bu nedenle Overseas Marketing raporlama modelinde MQL (Pazarlama Onaylı Talep), SQL (Satış Onaylı Talep) ve gerçekleşen Hasta Edinme Maliyeti (CAC) formülleriyle şeffaf matematiksel modeller uygulanır."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Sağlık turizmi pazarlamasında reklam mı yoksa SEO mu daha etkilidir?",
        "a": "Reklam hızlı nakit akışı ve anlık talep üretirken, SEO ve GEO uzun vadeli güven ve sıfır medya maliyetli otorite sağlar. Sağlıklı bir sağlık turizmi büyüme modeli her iki kanalı dengeli olarak entegre eder."
      },
      {
        "q": "Yurt dışına sağlık reklamı verirken ceza almamak için neye dikkat edilmelidir?",
        "a": "Kurumun Sağlık Bakanlığı sağlık turizmi yetki belgesine sahip olması, reklamların yalnızca yurt dışı IP ve dillerine hedeflenmesi, HealthTürkiye logosunun bulunması ve garantili sonuç/fiyat indirimi vaat edilmemesi şarttır."
      },
      {
        "q": "CRM entegrasyonu olmadan sağlık turizmi pazarlaması yapılabilir mi?",
        "a": "Yapılabilir ancak bütçenin en az %40'ı israf edilir. WhatsApp ve form başvurularının hangi kampanyadan geldiği ve kaçının hastaya dönüştüğü ölçülemezse reklam optimizasyonu yapılamaz."
      }
    ],
    "officialSources": [
      {
        "title": "Sağlık Hizmetlerinde Tanıtım ve Bilgilendirme Yönetmeliği (12 Kasım 2025)",
        "url": "https://antalyaism.saglik.gov.tr/TR-366500/saglik-hizmetlerinde-tanitim-ve-bilgilendirme--faaliyetleri-hakkinda-yonetmelik.html"
      },
      {
        "title": "Google Ads Healthcare and Medicines Policy",
        "url": "https://support.google.com/adspolicy/answer/176031"
      },
      {
        "title": "Meta Advertising Standards — Health and Wellness",
        "url": "https://www.facebook.com/policies_center/ads"
      },
      {
        "title": "Google Search Central — AI Features & E-E-A-T Guidelines",
        "url": "https://developers.google.com/search/docs/fundamentals/ai-optimization-guide"
      }
    ],
    "internalLinks": [
      {
        "title": "Sağlık Turizmi Performans Pazarlama Hizmeti",
        "url": "/hizmetler/performans-pazarlama"
      },
      {
        "title": "Uluslararası SEO Hizmeti",
        "url": "/hizmetler/uluslararasi-seo-hizmeti"
      },
      {
        "title": "Generative Engine Optimization (GEO) Çözümleri",
        "url": "/hizmetler/geo-generative-engine-optimization"
      },
      {
        "title": "Performans Pazarlama Metrikleri ve CAC Hesabı",
        "url": "/blog/saglik-turizmi-performans-pazarlama"
      },
      {
        "title": "Sağlık Turizminde Chatbot ve AI Entegrasyonu",
        "url": "/blog/saglik-turizminde-chatbot"
      },
      {
        "title": "2026 Sağlık Turizmi Reklam Mevzuatı",
        "url": "/blog/saglik-turizmi-reklam-mevzuati-2026"
      }
    ]
  },
  {
    "id": "K090",
    "slug": "saglik-turizminde-dijital-pazarlama-rehberi",
    "url": "/blog/saglik-turizminde-dijital-pazarlama-rehberi",
    "category": "Dijital Pazarlama Pillar",
    "title": "Sağlık Turizminde Dijital Pazarlama Rehberi: 2026 Entegre Büyüme Modeli",
    "h1": "Sağlık Turizminde Dijital Pazarlama Rehberi: 2026 Entegre Büyüme Modeli",
    "seoTitle": "Sağlık Turizminde Dijital Pazarlama Rehberi | Overseas Marketing",
    "metaDesc": "Kapsamlı sağlık turizmi dijital pazarlama rehberi: Paid search, paid social, çok dilli medikal SEO, GEO yapay zekâ optimizasyonu, CRM ve satış hunisi entegrasyonu.",
    "primaryKeyword": "sağlık turizmi dijital pazarlama",
    "secondaryKeywords": [
      "sağlık turizmi dijital pazarlama rehberi",
      "sağlık turizmi pazarlama ajansı",
      "sağlık turizmi dijital pazarlama stratejisi",
      "medikal dijital pazarlama",
      "sağlık turizmi growth marketing"
    ],
    "searchIntent": "Geniş Bilgilendirici ve Ticari (Pillar Content)",
    "funnel": "MOFU",
    "readTime": "16 dk okuma",
    "publishedDate": "5 Ekim 2026",
    "author": "Overseas Dijital Pazarlama Masası",
    "reviewer": "Medikal Büyüme Kurulu",
    "quickAnswer": "Sağlık turizminde dijital pazarlama; tekil reklam kampanyalarının ötesinde, yabancı hasta adayının arama motorundan yapay zekâ asistanlarına kadar her temas noktasında güven inşa eden çok kanallı bir büyüme sistemidir. Paid kanallar (Google/Meta) hızlı nakit akışı sağlarken, SEO ve GEO organik maliyetleri kalıcı olarak düşürür; CRM ve WhatsApp otomasyonları ise toplanan ilgiyi ameliyat rezervasyonuna dönüştürür.",
    "sections": [
      {
        "heading": "Giriş: Dijital pazarlama neden sağlık turizminin merkezinde?",
        "subheading": "Geleneksel fuar ve acente modellerinden dijital doğrudan kazanım çağına",
        "paragraphs": [
          "Geçmişte sağlık turizmi büyük ölçüde yurt dışı sağlık fuarları, B2B acente temasları ve ikili anlaşmalarla yürütülüyordu. Bugün ise hasta adaylarının %85'inden fazlası tedavi kararını Google aramaları, sosyal medya vaka incelemeleri ve ChatGPT gibi yapay zekâ araçlarıyla bireysel olarak almaktadır.",
          "Bu durum klinikler için hem muazzam bir fırsat hem de yüksek bir rekabet ortamı yaratmıştır. Artık yalnızca iyi ameliyat yapmak yetmemekte; hekimin ve kliniğin uzmanlığını dijital dünyada çok dilli, şeffaf ve bilimsel olarak anlatabilmesi gerekmektedir."
        ]
      },
      {
        "heading": "Entegre dijital büyüme ekosisteminin 4 temel direği",
        "subheading": "Ücretli Reklamlar, Organik Otorite, Dönüşüm Mühendisliği ve Satış Teknolojisi",
        "paragraphs": [
          "1. <strong>Ücretli Performans Reklamları (Paid Growth):</strong> Google Search Ads, YouTube ve Meta Ads ile hedef pazarlarda sıcak arama niyetini ve görsel güveni yakalama.",
          "2. <strong>Organik Görünürlük (SEO & GEO):</strong> Çok dilli medikal içerik mimarisi, teknik SEO, Schema yapıları ve ChatGPT/Perplexity yapay zekâ arama optimizasyonu.",
          "3. <strong>Dönüşüm Odaklı Açılış Sayfaları (CRO):</strong> 2 saniyenin altında açılan, yerelleştirilmiş, şeffaf doktor profilleri ve hasta yorumları barındıran landing page'ler.",
          "4. <strong>Satış ve CRM Teknolojileri:</strong> İlk 90 saniyede WhatsApp üzerinden temas sağlayan, hasta geçmişini ve röntgenlerini arşivleyen bulut tabanlı sağlık CRM'i."
        ]
      },
      {
        "heading": "Medikal SEO ve GEO: Organik hasta kazanımının geleceği",
        "subheading": "Yapay zekâ yanıt motorlarında referans gösterilen klinik olmak",
        "paragraphs": [
          "Geleneksel medikal SEO arama motoru sonuç sayfalarında (SERP) ilk sırayı hedeflerken, GEO (Generative Engine Optimization) yapay zekânın doğrudan ürettiği sentez yanıtlarda kliniğinizin 'en güvenilir seçenek' olarak anılmasını sağlar.",
          "Bunun için web sitenizde sadece jenerik tanıtım yazıları değil; vaka başarı oranları, olası komplikasyon yönetimi, hekimin akademik geçmişi ve bağımsız inceleme sitelerindeki (Trustpilot, Google Maps) gerçek hasta geri bildirimleri yapılandırılmış veri (Schema) ile işaretlenmelidir."
        ]
      },
      {
        "heading": "Teknoloji ve otomasyon: Satış ekibini güçlendiren araçlar",
        "subheading": "Kayıp lead'leri sıfırlayan akıllı takip mekanizmaları",
        "paragraphs": [
          "Dijital pazarlamaya binlerce Euro harcayıp gelen lead'leri manuel Excel tablolarında takip etmek en büyük sermaye israfıdır. Overseas Marketing olarak uyguladığımız modelde; reklamdan gelen her lead anında CRM'e düşer, otomatik olarak satış danışmanına atanır ve hastaya kendi saat dilimine uygun kişiselleştirilmiş ilk karşılama mesajı iletilir."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Sağlık turizmi dijital pazarlamasında ne kadar sürede sonuç alınır?",
        "a": "Google Ads ve Meta reklamları ilk 15-30 gün içinde lead akışı başlatır. SEO ve GEO gibi organik otorite kanalları ise 3-6 ay içinde kalıcı ve düşük maliyetli hasta trafiği üretmeye başlar."
      },
      {
        "q": "Hangi dillerde dijital pazarlama yapılmalıdır?",
        "a": "İlk etapta uluslararası lingua franca olan İngilizce ile başlanmalı; ardından hedeflenen pazara göre Almanca, Fransızca, Felemenkçe veya Arapça yerelleştirilmiş sayfalar açılmalıdır."
      }
    ],
    "officialSources": [
      {
        "title": "HealthTürkiye Resmî Portalı",
        "url": "https://healthturkiye.gov.tr/tr/homepage"
      },
      {
        "title": "T.C. Ticaret Bakanlığı Hizmet İhracatı Genel Müdürlüğü",
        "url": "https://ticaret.gov.tr/"
      }
    ],
    "internalLinks": [
      {
        "title": "Sağlık Turizmi SEO Ajansı",
        "url": "/hizmetler/uluslararasi-seo-hizmeti"
      },
      {
        "title": "Generative Engine Optimization (GEO)",
        "url": "/hizmetler/geo-generative-engine-optimization"
      },
      {
        "title": "Sağlık Turizmi Google Ads Rehberi",
        "url": "/blog/saglik-turizmi-icin-google-ads-nasil-yapilir"
      }
    ]
  },
  {
    "id": "K091",
    "slug": "saglik-turizminde-hasta-kazanma-maliyeti",
    "url": "/blog/saglik-turizminde-hasta-kazanma-maliyeti",
    "category": "Pazarlama Ekonomisi & CAC",
    "title": "Sağlık Turizminde Hasta Kazanma Maliyeti Nasıl Hesaplanır? CPL ve CAC Rehberi",
    "h1": "Sağlık Turizminde Hasta Kazanma Maliyeti Nasıl Hesaplanır? CPL ve CAC Rehberi",
    "seoTitle": "Sağlık Turizminde Hasta Kazanma Maliyeti: CPL ve CAC | Overseas Marketing",
    "metaDesc": "Sağlık turizminde hasta kazanma maliyetini CPL ve CAC ayrımıyla hesaplayın. Örnek huni, bütçe dağılımı ve CRM raporlamasını inceleyin.",
    "primaryKeyword": "sağlık turizmi hasta kazanma maliyeti",
    "secondaryKeywords": [
      "sağlık turizmi CPL",
      "hasta edinme maliyeti",
      "sağlık turizmi CAC",
      "reklam bütçesi",
      "dönüşüm oranı"
    ],
    "searchIntent": "Hesaplama + bütçe kararı",
    "funnel": "BOFU",
    "readTime": "15 dk okuma",
    "publishedDate": "9 Ekim 2026",
    "author": "Overseas Marketing Editör Ekibi",
    "reviewer": "Finans ve Pazarlama Masası",
    "quickAnswer": "Sağlık turizminde hasta kazanma maliyeti yalnızca reklam bütçesinin gelen form sayısına bölünmesiyle hesaplanmaz. Medya CPL (başvuru maliyeti), Medya CPQL (nitelikli başvuru maliyeti) ve Tam CAC (tüm edinim ve koordinasyon giderleri dahil hasta maliyeti) birbirinden ayrılmalıdır.",
    "sections": [
      {
        "heading": "Giriş: Maliyet raporunun üç katmanı",
        "paragraphs": [
          "Sağlık turizmi hasta kazanma maliyeti, yalnızca reklam bütçesinin gelen mesaj sayısına bölünmesiyle hesaplanmaz. Mesaj, form veya arama bir başvurudur. Bu kişinin iletişime girmesi, yetkili değerlendirme sürecinden geçmesi, planını teyit etmesi ve hizmete erişmesi farklı aşamalardır. Finansal sonuç bu aşamaların hangisinin tamamlandığına göre değişir.",
          "Klinik ve hastane yöneticilerinin aynı raporda üç maliyeti görmesi gerekir: yeni başvuru maliyeti, nitelikli başvuru maliyeti ve gerçekleşen yeni hasta maliyeti. İlk gösterge reklamın talep toplama verimliliğini, ikincisi başvuruların karşılanabilirliğini, üçüncüsü ise pazarlama ve iletişim sisteminin ekonomik sonucunu anlatır.",
          "Bu rehberdeki tüm rakamlar hesaplama yöntemini açıklayan varsayımsal örneklerdir. Sektör ortalaması, önerilen bütçe, piyasa fiyatı veya Overseas Marketing müşteri sonucu değildir. Kurumun gerçek kararları kendi maliyetleri, kayıtları ve olgunlaşmış başvuru grupları üzerinden verilmelidir."
        ]
      },
      {
        "heading": "CPL ve CAC arasındaki fark nedir?",
        "paragraphs": [
          "CPL, bir başvurunun elde edilmesi için harcanan reklam maliyetidir. CAC ise yeni bir hastayı kazanmak için tanımlanan pazarlama ve satış kapsamındaki toplam maliyetin, gerçekleşen yeni hasta sayısına bölünmesidir. Kurum hangi harcamaları CAC kapsamına aldığını raporda açıkça yazmalıdır.",
          "Medya bazlı hasta maliyetine tam CAC adı verilmemelidir. Ajans, içerik, yazılım ve iletişim ekibi maliyetleri dışarıda bırakıldıysa rapor bu sınırı belirtmelidir. Aksi durumda kurum gerçek harcamasını olduğundan düşük görebilir.",
          "CPL düşükken CAC yüksek olabilir. Bunun nedeni yanlış talep, zayıf iletişim, değerlendirme kapasitesi veya çok sayıda iptal olabilir. Tersine, daha pahalı bir başvuru kaynağı daha yüksek gerçekleşme oranıyla toplam maliyeti azaltabilir. Bu nedenle kanal seçimi sadece ilk temas fiyatına göre yapılmaz."
        ],
        "table": {
          "headers": [
            "Gösterge",
            "Önerilen hesap",
            "Cevapladığı soru"
          ],
          "rows": [
            [
              "Medya CPL",
              "Reklam harcaması / yeni tekil başvuru",
              "Bir başvuruyu toplamak ne kadara mal oluyor?"
            ],
            [
              "Medya CPQL",
              "Reklam harcaması / nitelikli başvuru",
              "Karşılanabilir başvuruya ne kadar harcıyoruz?"
            ],
            [
              "Medya bazlı hasta maliyeti",
              "Reklam harcaması / gerçekleşen yeni hasta",
              "Reklam harcamasının hasta başına payı nedir?"
            ],
            [
              "Tam CAC",
              "Tanımlı toplam edinim maliyeti / gerçekleşen yeni hasta",
              "Bütün edinim sisteminin hasta başına maliyeti nedir?"
            ]
          ]
        }
      },
      {
        "heading": "Önce paydadaki sonucu tanımlayın",
        "paragraphs": [
          "Bir raporda hasta sayısı rezervasyon, başka bir raporda ödeme, üçüncü raporda gerçekleşen hizmet olarak sayılıyorsa karşılaştırma yapılamaz. Hasta kazanma maliyetini hesaplamadan önce hangi olayın gerçekleşen yeni hasta sayılacağını yazılı olarak belirleyin.",
          "Bu rehberin örneklerinde gerçekleşen yeni hasta, kurumun hizmete eriştiğini doğruladığı yeni kişidir. Bir kişinin aynı dönemde birden fazla işlem yaptırması birden fazla yeni hasta olarak sayılmaz. Önceki hastanın yeniden başvurusu da yeni edinim maliyetine otomatik eklenmez.",
          "Rezervasyon ayrı bir ara sonuç olarak izlenebilir. Fakat rezervasyon iptal edilebilir veya ilerleyen dönemde gerçekleşebilir. Aynı şekilde ön ödeme alınması, hizmetin tamamlandığı anlamına gelmez. Ekonomik ve operasyonel raporların hangi aşamayı esas aldığı görünür olmalıdır.",
          "Payda sıfırsa maliyeti sıfır göstermek yanlış olur. Henüz gerçekleşen hasta yoksa sonuç 'hesaplanamıyor' olarak raporlanmalı, harcama ve açık başvuru sayısı ayrıca gösterilmelidir. İlk günlerde bu durum kampanyanın otomatik olarak başarısız olduğunu da kanıtlamaz; karar süresi henüz tamamlanmamış olabilir."
        ]
      },
      {
        "heading": "Örnek hasta kazanım hunisi",
        "paragraphs": [
          "Aşağıdaki senaryoda 60.000 TL reklam harcamasıyla 100 tekil başvuru elde edildiğini varsayalım. Aynı başvuru grubunun takip sonucunda 30 nitelikli başvuru, 10 görüşme, 4 teyit ve 3 gerçekleşen yeni hasta ürettiğini kabul edelim.",
          "Bu tablo başvuru maliyetinin 600 TL olduğunu, fakat gerçekleşen hasta başına reklam maliyetinin 20.000 TL'ye ulaştığını gösterir. Sonuçlar farklı sorulara cevap verir; biri diğerinin yerine kullanılmamalıdır.",
          "Huniyi <a href=\"/blog/yurt-disindan-hasta-nasil-bulunur\">yurt dışından hasta kazanım rehberiyle</a> birlikte değerlendirmek yararlıdır. Maliyet yüksekse çözüm her zaman daha ucuz trafik değildir. Kayıp, başvuru ile görüşme arasında oluşuyorsa iletişim veya ön bilgilendirme tarafında olabilir."
        ],
        "table": {
          "headers": [
            "Aşama",
            "Sayı",
            "Hesaplanan maliyet"
          ],
          "rows": [
            [
              "Tekil başvuru",
              "100",
              "60.000 / 100 = 600 TL medya CPL"
            ],
            [
              "Nitelikli başvuru",
              "30",
              "60.000 / 30 = 2.000 TL medya CPQL"
            ],
            [
              "Görüşme",
              "10",
              "60.000 / 10 = 6.000 TL medya bazlı görüşme maliyeti"
            ],
            [
              "Teyit",
              "4",
              "60.000 / 4 = 15.000 TL medya bazlı teyit maliyeti"
            ],
            [
              "Gerçekleşen yeni hasta",
              "3",
              "60.000 / 3 = 20.000 TL medya bazlı hasta maliyeti"
            ]
          ]
        }
      },
      {
        "heading": "Tam CAC hangi maliyetleri içerir?",
        "paragraphs": [
          "Kapsam kurumun muhasebe ve yönetim ihtiyacına göre belirlenir. Ancak hangi kalemin dahil edildiği açıklanmalı ve zaman içinde aynı yöntem korunmalıdır. Reklam harcaması dışındaki edinim giderlerini tamamen unutmak, yeni hasta kazanımının sürdürülebilirliğini yanlış değerlendirebilir.",
          "Varsayımsal başvuru grubu için aşağıdaki maliyetleri kullanalım:",
          "Üç gerçekleşen yeni hasta için tam CAC, 90.000 / 3 = 30.000 TL'dir. Bu sonuç medya bazlı 20.000 TL hasta maliyetinden farklıdır. Aradaki 10.000 TL, bu örnekte hasta başına düşen diğer edinim giderlerini gösterir.",
          "Tedavinin doğrudan sunum maliyetini CAC içine ekleyip daha sonra katkı hesabında yeniden düşmeyin. Aynı giderin iki kez sayılmasını önlemek için edinim gideri ile hizmet sunum gideri ayrı tanımlanmalıdır. Kuruluşun muhasebe sınıflandırması farklıysa hesap mantığı ve kapsamı raporda açıklanır."
        ],
        "table": {
          "headers": [
            "Maliyet kalemi",
            "Ayrılan tutar"
          ],
          "rows": [
            [
              "Reklam harcaması",
              "60.000 TL"
            ],
            [
              "Reklam yönetimi için ayrılan pay",
              "12.000 TL"
            ],
            [
              "İçerik ve kreatif üretimi payı",
              "6.000 TL"
            ],
            [
              "CRM ve iletişim yazılımı payı",
              "3.000 TL"
            ],
            [
              "Hasta koordinasyon ekibinin edinim faaliyeti payı",
              "9.000 TL"
            ],
            [
              "Toplam edinim maliyeti",
              "90.000 TL"
            ]
          ]
        }
      },
      {
        "heading": "Ortak giderleri nasıl dağıtmalısınız?",
        "paragraphs": [
          "Aynı ekip birden fazla ülke veya hizmet için çalışıyorsa ortak maliyetin dağıtılması gerekir. Her kanala toplam giderin tamamını yüklemek de, hiçbirine yüklememek de yanlış bir karşılaştırma oluşturur. Seçilen dağıtım anahtarı baştan yazılmalıdır.",
          "Hasta koordinasyon gideri için çalışma süresi, aktif kayıt sayısı veya görüşme yükü kullanılabilir. İçerik gideri, kullanım dönemi veya ilgili ülke kümesine ayrılan payla dağıtılabilir. Kurumun elinde ayrıntılı veri yoksa yaklaşık yöntem kullanılabilir; fakat yaklaşık olduğu açıkça belirtilmelidir.",
          "Sadece reklam harcamasına göre gider dağıtmak pratik olabilir, ancak her durumda en doğru yöntem değildir. Bir kanal daha fazla iletişim yükü oluşturuyorsa koordinasyon maliyeti aynı oranda artmayabilir. Raporlarda hassasiyet analizi yaparak farklı dağıtım varsayımlarının sonucu ne kadar değiştirdiği görülebilir.",
          "Önemli olan kusursuz görünen bir rakam üretmek değil, yönetim kararlarını tutarlı bir hesapla desteklemektir. Maliyet dağıtım yöntemini her ay değiştirmek, performans değişiminin gerçekten kampanyadan mı yoksa muhasebe yönteminden mi geldiğini belirsizleştirir."
        ]
      },
      {
        "heading": "Başvuru ayı ile tedavi ayını karıştırmayın (Kohort Takibi)",
        "paragraphs": [
          "Ekimde gelen başvuru kasımda hizmete erişebilir. Ekim reklam harcamasını ekimde tedavi edilen bütün yeni hastalara bölmek, başka aylarda kazanılmış kişileri aynı hesapta toplayabilir. Bu durum özellikle karar süresi uzun hizmetlerde sonucu önemli ölçüde değiştirir.",
          "Çözüm, başvuruları başlangıç dönemine göre bir grup olarak izlemektir. Buna kohort takibi denir. Ekimde ilk kez başvuran kişiler aynı grupta tutulur; bu grubun ilerleyen haftalarda görüşmeye, teyide ve gerçekleşen hizmete dönüşümü takip edilir.",
          "Olgunlaşmamış bir kohortun sonuçları geçicidir. Her hizmet için kapanma süresini kurumun geçmiş verisiyle belirleyin. Otuz günlük gözlem penceresi bazı kurumlarda anlamlı olabilir, bazı hizmetlerde daha uzun süre gerekir. Bu süre sektör geneli için sabit kabul edilmemelidir."
        ],
        "table": {
          "headers": [
            "Rapor",
            "Amaç",
            "Okuma biçimi"
          ],
          "rows": [
            [
              "Takvim dönemi raporu",
              "O ayki harcama ve hizmet yükünü görmek",
              "Nakit ve kapasite yönetimi"
            ],
            [
              "Başvuru kohortu raporu",
              "Aynı başlangıç grubunun sonucunu görmek",
              "Kanal ve edinim verimliliği"
            ],
            [
              "Açık kayıt raporu",
              "Henüz kapanmamış fırsatları görmek",
              "Takip ve belirsizlik yönetimi"
            ]
          ]
        }
      },
      {
        "heading": "İki kampanyayı nasıl karşılaştırırsınız?",
        "paragraphs": [
          "Varsayımsal iki kampanyanın aynı gözlem süresi ve aynı hasta tanımıyla ölçüldüğünü düşünelim. Her ikisi 30.000 TL reklam harcasın. A kampanyası 100 başvuru ve 2 hasta, B kampanyası 50 başvuru ve 3 hasta getirsin.",
          "Yalnızca CPL'ye bakılırsa A daha iyi görünür. Gerçekleşen yeni hasta maliyetine bakıldığında B daha verimlidir. Ancak iki ve üç hasta gibi küçük sayılarla kesin bir performans hükmü verilmemelidir. Bu tablo yöntemi gösterir; kalıcı üstünlüğü kanıtlamaz.",
          "Karşılaştırmada hizmet kapsamı ve iletişim koşulları da eşit olmalıdır. A kampanyası farklı bir ülkeye, başka bir branşa veya sınırlı kapasite dönemine aitse sonuçları doğrudan eşitlemek yanıltıcı olabilir. Kanal raporunun yanında operasyon notları bulunmalıdır."
        ],
        "table": {
          "headers": [
            "Gösterge",
            "Kampanya A",
            "Kampanya B"
          ],
          "rows": [
            [
              "Reklam harcaması",
              "30.000 TL",
              "30.000 TL"
            ],
            [
              "Tekil başvuru",
              "100",
              "50"
            ],
            [
              "Medya CPL",
              "300 TL",
              "600 TL"
            ],
            [
              "Gerçekleşen yeni hasta",
              "2",
              "3"
            ],
            [
              "Medya bazlı hasta maliyeti",
              "15.000 TL",
              "10.000 TL"
            ]
          ]
        }
      },
      {
        "heading": "Hedef CAC nasıl belirlenir?",
        "paragraphs": [
          "Hedef CAC için hizmet gelirine bakmak tek başına yeterli değildir. Hizmetin değişken giderleri, kurumun sürdürülebilirlik ihtiyacı ve edinim sonrası kalan katkı dikkate alınmalıdır. Yüksek ciro, yüksek kâr anlamına gelmeyebilir.",
          "Örnek bir hizmette tahsil edilen net gelirin 120.000 TL, değişken hizmet giderlerinin 70.000 TL olduğunu varsayalım. Edinim öncesi katkı 50.000 TL olur. Kurumun bu işlemden edinim gideri sonrası en az 25.000 TL katkı bırakmak istediğini düşünelim. Bu varsayımlarda hedef CAC üst sınırı 25.000 TL'dir.",
          "Bu örnek basitleştirilmiştir; vergi, genel gider, finansman, iade veya farklı risk kalemleri kurumun hesabına göre ayrıca ele alınabilir. Buradaki 25.000 TL evrensel kabul edilebilir hasta maliyeti değildir. Hizmet ekonomisi değiştiğinde eşik de değişir.",
          "Geçmiş hastaların tekrar hizmet kullanımı veya yönlendirme katkısı varsa ayrıca izlenebilir. Henüz gözlenmemiş gelecekteki gelirleri bugünkü bütçeyi haklı çıkarmak için kesin varsaymayın. Gerçekleşmiş sonuç ile öngörü aynı raporda ayrı gösterilmelidir."
        ]
      },
      {
        "heading": "Hasta hedefinden reklam bütçesine geçiş",
        "paragraphs": [
          "'Hedef hasta × hedef CAC' hesabı toplam edinim bütçesi için bir başlangıçtır. Bu sonuç doğrudan Google veya Meta bütçesi değildir. Reklam dışındaki giderler çıkarılmalı, kalan tutarın hedefi destekleyip desteklemediği dönüşüm verisiyle kontrol edilmelidir.",
          "Ayda 10 yeni hasta ve 25.000 TL hedef tam CAC varsayımıyla toplam edinim bütçesi 250.000 TL olur. Reklam dışı edinim giderleri 70.000 TL ise medya için kalan tutar 180.000 TL'dir. Bu ayrım, toplam bütçenin tamamının reklam paneline aktarılması gibi bir hatayı önler.",
          "Başvurudan gerçekleşen yeni hastaya oran yüzde 5 varsayılırsa, 10 hasta için yaklaşık 200 tekil başvuru gerekir. 180.000 TL medya bütçesiyle bu planın karşılayabildiği medya CPL 900 TL'dir. Dönüşüm oranı yüzde 2,5 olursa ihtiyaç 400 başvuruya çıkar ve karşılanabilir CPL 450 TL'ye düşer.",
          "Bu değişim, bütçe planının iletişim ve dönüşüm varsayımlarına ne kadar bağlı olduğunu gösterir. Hedefi sadece başvuru sayısı üzerinden büyütmek yerine <a href=\"/blog/saglik-turizminde-lead-kalitesi\">lead kalitesini ve takip sürecini</a> geliştirmek, aynı bütçenin verimliliğini etkileyebilir."
        ]
      },
      {
        "heading": "CRM'de hangi alanlar bulunmalı ve hassas veri sınırları",
        "paragraphs": [
          "Maliyet hesabı için ilk başvuru zamanı, kaynak, kampanya referansı, tekil kayıt anahtarı, aşama tarihleri ve gerçekleşen sonuç gerekir. Dil, ülke ve sorumlu kişi operasyonun açıklanmasına yardımcı olur. Bir kişinin farklı kanallardaki mesajları mümkün olduğunca tek ilişki kaydında birleştirilmelidir.",
          "İlk temas kaynağı ve son temas kaynağı ayrı tutulabilir. Hasta koordinatörünün kaydı farklı bir kaynağa taşıması, önceki temas bilgisini silmemelidir. Düzenli kayıt tutulmazsa kampanyanın hangi sonucu ürettiğini geriye dönük güvenilir biçimde hesaplamak zorlaşır.",
          "Hasta kayıtları ile kurumun B2B ajans teklif kayıtları aynı dönüşüm tanımını kullanmamalıdır. Overseas Marketing'in kurumsal formuna gelen klinik yöneticisi talebi ile bir kliniğe gelen tedavi başvurusu farklı ürünlerin ve farklı veri sorumluluklarının parçasıdır.",
          "Hassas sağlık hizmeti dönüşümlerini enhanced conversions'a yüklemek standart bir çözüm olarak önerilmemelidir. Google'ın müşteri verisi politikası bu kategoriler için kısıtlar içerir. Kurum içi CRM raporu ile reklam platformuna aktarılabilecek veri ayrı tasarlanmalıdır. Hashleme, verinin niteliğini veya paylaşım koşullarını tek başına ortadan kaldırmaz."
        ]
      },
      {
        "heading": "Aylık maliyet raporu nasıl okunmalı?",
        "paragraphs": [
          "Raporun ilk satırında kapsam ve gözlem dönemi bulunmalıdır. Ardından reklam harcaması, diğer edinim giderleri, tekil başvurular, nitelikli başvurular ve gerçekleşen yeni hasta sayısı gösterilir. Açık başvuruların sayısı ve olgunlaşma durumu da aynı ekranda görünmelidir.",
          "Kayıp nedenlerini maliyet tablosuyla birlikte inceleyin. Bir ülkede kapasite yüzünden görüşme yapılamadıysa sorun reklam talebinin zayıflığı olmayabilir. Başvuru maliyeti yükselmiş ama nitelikli başvuru oranı da artmışsa, toplam ekonomik sonuç olumlu olabilir.",
          "Kurum ve ajans aynı aşama tanımlarını kullanmalıdır. Ajansın 100 form gönderimi raporladığı yerde kurumun 70 tekil başvuru sayması mümkün olabilir. Bu fark önce tekilleştirme, spam ve kayıt kapsamıyla açıklanmalı; ardından performans kararı verilmelidir.",
          "Bu raporlama düzeni <a href=\"/hizmetler/saglik-turizmi-crm-yazilimi\">sağlık turizmi CRM sisteminin</a> ve <a href=\"/hizmetler/performans-pazarlama\">performans pazarlama yönetiminin</a> ortak çalışma alanıdır. Finans, iletişim ve reklam ekipleri farklı sayı sözlükleriyle çalışmamalıdır."
        ]
      },
      {
        "heading": "Varsayımları üç senaryoda test edin",
        "paragraphs": [
          "Tek bir bütçe hesabı, değişken dönüşüm oranlarını saklayabilir. Daha sağlam bir plan için düşük, orta ve yüksek gerçekleşme senaryosu hazırlayın. Bu senaryolar bir satış vaadi değildir; aynı medya maliyetinin farklı operasyonel sonuçlarla nasıl değişebileceğini göstermek içindir.",
          "Her senaryoda 100.000 TL medya harcaması, 40.000 TL diğer edinim gideri ve 100 tekil başvuru olduğunu varsayalım. Gerçekleşen yeni hasta sayısı sırasıyla 2, 4 ve 5 olsun. Medya CPL her üç durumda da 1.000 TL kalır; fakat hasta kazanım maliyetleri değişir.",
          "Bu tablo, aynı reklam başvuru maliyetinin farklı ekonomik sonuçlar üretebildiğini gösterir. Aradaki farkın nedeni mutlaka danışmanın performansı değildir. Başvurunun niteliği, hekim değerlendirmesi, hizmet kapasitesi, kişinin planı veya seyahat zamanı sonucu etkileyebilir. Yönetim kararı verilmeden önce aşama verisi incelenmelidir.",
          "Sabit giderlerin arttığı bir senaryo da ayrıca hesaplanabilir. Örneğin yeni bir dil ekibi için ek maliyet doğduğunda aynı medya bütçesiyle toplam CAC yükselir. Ancak bu ekip daha önce karşılanamayan başvuruların ilerlemesini sağlıyorsa ilerleyen dönemde farklı bir sonuç oluşabilir. Başlangıç yatırımını kalıcı giderle aynı şekilde yorumlamamak gerekir."
        ],
        "table": {
          "headers": [
            "Senaryo",
            "Gerçekleşen yeni hasta",
            "Medya bazlı hasta maliyeti",
            "Tam CAC"
          ],
          "rows": [
            [
              "Düşük gerçekleşme",
              "2",
              "50.000 TL",
              "70.000 TL"
            ],
            [
              "Orta gerçekleşme",
              "4",
              "25.000 TL",
              "35.000 TL"
            ],
            [
              "Yüksek gerçekleşme",
              "5",
              "20.000 TL",
              "28.000 TL"
            ]
          ]
        }
      },
      {
        "heading": "Kur ve tahsilat farkını görünür tutun",
        "paragraphs": [
          "Gelirin yabancı para, giderin TL olduğu bir kurumda dönemler karşılaştırılırken kullanılan kur açıkça belirtilmelidir. Bir ayın maliyetiyle başka bir ayın gelirini farklı kur mantıklarıyla karşılaştırmak, gerçek performans değişimini gölgeleyebilir. Finans ekibi ortak bir raporlama para birimi ve dönüşüm yöntemi belirlemelidir.",
          "Teklif edilen tutar, tahsil edilen tutar ve hizmete ilişkin net gelir aynı şey değildir. Maliyet raporunu teklif toplamıyla ilişkilendirmek, gerçekleşmeyen veya değişen planları gelir gibi gösterebilir. Tahsilat, iade ve iptal bilgileri kurumun finans kayıtlarından doğrulanmalıdır.",
          "Ajans raporunda tedavi gelirinin henüz teyit edilmediği durumlar açıkça gösterilir. Kayıt aşaması 'plan teyit edildi' ise bu durum 'gelir gerçekleşti'ye çevrilmez. Böylece pazarlama raporu finansal sonucun yerine geçmeden, finans ekibinin doğruladığı verilerle ilişkilendirilir.",
          "Yeni bütçe önerisi bu belirsizlikleri içermelidir. Bekleyen kayıt sayısı yüksekse sonraki dönemin sonucunun değişebileceği belirtilir. Bütçeyi azaltma veya artırma kararı, yalnızca bir ayın geçici maliyet oranına dayanmaz. Olgunlaşmış veri, hizmet katkısı ve kapasite birlikte ele alınır."
        ]
      },
      {
        "heading": "Sık yapılan hesaplama hataları",
        "paragraphs": [
          "Yöneticilerin bütçe kararlarında en sık düştüğü yanılgılar şunlardır:"
        ],
        "bulletPoints": [
          "WhatsApp düğmesi tıklamasını gerçekleşen hasta saymak.",
          "Aynı kişinin tekrar mesajlarını yeni başvuru olarak çoğaltmak.",
          "Medya bazlı hasta maliyetini tam CAC diye adlandırmak.",
          "Tedavi ayı ile başvuru ayını eşleştirmeden oran üretmek.",
          "Kapasite kaybını reklam başarısızlığı olarak yorumlamak.",
          "İade, iptal ve gerçekleşmeyen teyitleri sonuç tablosunda saklamak.",
          "Çok küçük örneklemden kesin bütçe kararı çıkarmak.",
          "Her kanala ortak maliyetin tamamını yüklemek.",
          "Hasta olmayan bir dönemde CAC değerini sıfır göstermek."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Sağlık turizminde iyi CPL kaç TL'dir?",
        "a": "Tek bir geçerli rakam yoktur. Ülke, hizmet, rekabet, başvuru tanımı ve dönüşüm oranı birlikte değerlendirilmelidir. CPL'nin kurum için kabul edilebilirliği hasta başına maliyet ve hizmet katkısıyla anlaşılır."
      },
      {
        "q": "Reklam bütçesi CAC hesabında yeterli mi?",
        "a": "Medya bazlı maliyet için yeterlidir. Tam CAC hesabı ise kurumun tanımladığı reklam dışı pazarlama ve edinim giderlerini de içerir."
      },
      {
        "q": "SEO'dan gelen hasta ücretsiz midir?",
        "a": "Tıklama için reklam ücreti ödenmeyebilir; ancak içerik, teknik çalışma ve ekip maliyeti vardır. Organik edinimi maliyetsiz kabul etmek, kanal ekonomisini eksik gösterir."
      },
      {
        "q": "Rezervasyon maliyetiyle hasta maliyeti aynı mı?",
        "a": "Hayır. Rezervasyon ara aşamadır. Gerçekleşen hizmete dönüşmeyen rezervasyonlar ayrıca izlenmelidir."
      },
      {
        "q": "Bütçe ne zaman artırılmalı?",
        "a": "Olgunlaşmış sonuçlar, katkı, iletişim kapasitesi ve kayıp nedenleri birlikte değerlendirilmelidir. Ucuz başvuru tek başına artırma gerekçesi değildir."
      }
    ],
    "officialSources": [
      {
        "title": "Google Ads — Customer data policies & Enhanced conversions",
        "url": "https://support.google.com/adspolicy/answer/7475709?hl=en"
      },
      {
        "title": "Google Analytics — Avoid sending PII",
        "url": "https://support.google.com/analytics/answer/6366371?hl=en"
      }
    ],
    "internalLinks": [
      {
        "title": "Google Ads kampanyalarında dönüşüm takibi",
        "url": "/saglik-turizmi-google-ads"
      },
      {
        "title": "Yurt Dışından Hasta Nasıl Bulunur?",
        "url": "/blog/yurt-disindan-hasta-nasil-bulunur"
      },
      {
        "title": "Lead Kalitesi ve CRM Rehberi",
        "url": "/blog/saglik-turizminde-lead-kalitesi"
      },
      {
        "title": "Performans Pazarlama Hizmeti",
        "url": "/hizmetler/performans-pazarlama"
      },
      {
        "title": "Sağlık Turizmi CRM Yazılımı",
        "url": "/hizmetler/saglik-turizmi-crm-yazilimi"
      }
    ]
  },
  {
    "id": "K092",
    "slug": "saglik-turizmi-icin-google-ads-nasil-yapilir",
    "url": "/blog/saglik-turizmi-icin-google-ads-nasil-yapilir",
    "category": "Performans Pazarlama",
    "title": "Sağlık Turizmi İçin Google Ads Nasıl Yapılır? 2026 Kampanya Mimarisi",
    "h1": "Sağlık Turizmi İçin Google Ads Nasıl Yapılır? 2026 Kampanya Mimarisi",
    "seoTitle": "Sağlık Turizmi Google Ads Rehberi 2026 | Overseas Marketing",
    "metaDesc": "Sağlık turizmi için Google Ads kurulumu: Yüksek niyetli anahtar kelimeler, negatif eşleme stratejisi, ülke hedefleme, sağlık reklam politikaları ve offline dönüşüm takibi.",
    "primaryKeyword": "sağlık turizmi google ads",
    "secondaryKeywords": [
      "sağlık turizmi arama ağı reklamları",
      "google ads sağlık reklam politikaları",
      "sağlık turizmi negatif kelimeler",
      "yurt dışı google ads yönetimi",
      "sağlık turizmi dönüşüm takibi"
    ],
    "searchIntent": "Ticari ve Teknik (Commercial + How-to)",
    "funnel": "BOFU",
    "readTime": "13 dk okuma",
    "publishedDate": "5 Ekim 2026",
    "author": "Overseas Google Ads Masası",
    "reviewer": "Medikal Performans Direktörlüğü",
    "quickAnswer": "Sağlık turizmi için Google Ads; hedef ülkede tedavi arayışındaki hastaların yüksek niyetli arama terimlerini (Search Intent) yakalayan, geniş eşleme yerine sıralı ve tam eşleme kullanan, agresif negatif anahtar kelime listeleriyle bütçeyi koruyan ve Google Sağlık Reklamveren Doğrulaması yapılmış hesaplar üzerinden yürütülür. Başarı offline conversion tracking (ameliyat olan hastanın Google Ads'e geri bildirilmesi) ile sağlanır.",
    "sections": [
      {
        "heading": "Sağlık turizminde Google Ads neden en yüksek niyetli kanaldır?",
        "subheading": "Pasif gezinme yerine aktif acı noktası ve çözüm arayışı",
        "paragraphs": [
          "Sosyal medya reklamlarında kullanıcı içerik tüketirken karşısına reklam çıkarılır (talep yaratma). Google Search Ads'te ise kullanıcı bizzat kendi ihtiyacını yazar: 'all on 4 dental implants turkey cost', 'best rhinoplasty surgeon istanbul' gibi aramalar yapar.",
          "Bu nedenle Google Ads'ten gelen hasta adaylarının satın alma ve tedaviye karar verme süresi sosyal medyaya göre 3 kat daha hızlıdır. Ancak tıklama başı maliyetler (CPC) yüksek olduğu için hatalı kurulumlar birkaç gün içinde binlerce Euro bütçeyi yok edebilir."
        ]
      },
      {
        "heading": "Google sağlık reklam politikaları ve kısıtlamaları",
        "subheading": "Hesap askıya alınmalarını önleyen kurallar ve doğrulama süreçleri",
        "paragraphs": [
          "Google Ads, sağlık ve medikal konularda dünyanın en katı reklam politikalarına sahiptir. Dikkat edilmesi gereken temel kurallar şunlardır:",
          "• <strong>Reçeteli İlaç İsimleri:</strong> Botoks (Botox), Ozempic, antibiyotik gibi ticari ilaç isimlerini reklam metninde veya açılış sayfasında geçirmek reklamın anında reddedilmesine yol açar.",
          "• <strong>Sağlık Reklamveren Doğrulaması:</strong> Kliniğin ve işletmenin resmî belgeleriyle Google Business Verification sürecinin tamamlanmış olması şarttır.",
          "• <strong>Abartılı Tedavi İddiaları:</strong> '%100 garantili saç ekimi' veya 'ağrısız kesin tedavi' gibi spekülatif vaatler politika ihlalidir."
        ]
      },
      {
        "heading": "Kampanya yapısı ve eşleme türü stratejisi",
        "subheading": "Geniş eşleme tuzağından kurtulup tam kontrole geçmek",
        "paragraphs": [
          "Yeni başlayanların en büyük hatası Google'ın önerdiği 'Geniş Eşleme' (Broad Match) seçeneğini körü körüne açmaktır. Bu durumda 'diş hekimliği maaşları' veya 'bedava diş çekimi' aramalarına dahi reklam bütçesi harcanır.",
          "Sağlıklı bir sağlık turizmi hesabında kampanyalar ülke bazlı ayrılmalı, arama terimleri <strong>Sıralı Eşleme (Phrase Match)</strong> ve <strong>Tam Eşleme (Exact Match)</strong> ağırlıklı kurulmalıdır."
        ],
        "table": {
          "headers": [
            "Kampanya Türü",
            "Örnek Anahtar Kelime",
            "Eşleme Türü",
            "Hedeflenen Niyet"
          ],
          "rows": [
            [
              "Tedavi Spesifik",
              "\"dental implants abroad\"",
              "Sıralı Eşleme",
              "Yurt dışında tedavi arayan sıcak kitle"
            ],
            [
              "Şehir & Lokasyon",
              "[rhinoplasty istanbul price]",
              "Tam Eşleme",
              "İstanbul'da burun estetiği fiyatı arayan karar verici"
            ],
            [
              "Rakip & Karşılaştırma",
              "\"turkey vs hungary dental\"",
              "Sıralı Eşleme",
              "Ülke kıyaslaması yapan araştırma aşaması"
            ],
            [
              "Marka Koruma",
              "[klinik ismi] turkey",
              "Tam Eşleme",
              "Kliniği arayan hastayı rakiplere kaptırmama"
            ]
          ]
        }
      },
      {
        "heading": "Negatif anahtar kelime mimarisi: Bütçe cankurtaranı",
        "subheading": "Binlerce Euro bütçeyi koruyan filtreleme listeleri",
        "paragraphs": [
          "Hesap açılır açılmaz eklenmesi gereken zorunlu negatif kelime kategorileri şunlardır:",
          "• <strong>Kariyer & Eğitim:</strong> jobs, vacancies, salary, degree, university, course, internship.",
          "• <strong>Maliyet Düşürücüler:</strong> free, cheap, nhs, charity, discount voucher, complaints.",
          "• <strong>Akademik:</strong> pdf, ppt, thesis, research paper, medical journal.",
          "• <strong>Alakasız Ülkeler:</strong> Reklam verdiğiniz ülke dışındaki bölgeler (örn. UK hedefliyorsanız 'in india', 'in mexico' negatiflenmelidir)."
        ]
      },
      {
        "heading": "Çevrim dışı dönüşüm takibi (Offline Conversion Tracking)",
        "subheading": "Google algoritmasını tıklamaya değil, gerçek ameliyata göre eğitmek",
        "paragraphs": [
          "Akıllı teklif stratejileri (tCPA, Maximize Conversions) form sayısına göre optimize edilirse, algoritma en kolay form dolduran (ancak parası olmayan) kitleyi bulmaya çalışır.",
          "Overseas Marketing altyapısında; kliniğe gelip ameliyat olan hastaların Google Click ID (GCLID) verileri CRM'den Google Ads'e çevrim dışı dönüşüm olarak geri yüklenir. Böylece algoritma 'ucuz form dolduranları' değil, 'ameliyat masasına yatan gerçek hastaları' bulacak şekilde kendini eğitir."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Sağlık turizmi Google Ads için minimum bütçe ne olmalıdır?",
        "a": "İngiltere veya Almanya gibi rekabetçi pazarlarda anlamlı veri toplamak ve algoritmayı eğitmek için branş başına aylık minimum 2.500 € - 3.500 € reklam bütçesi tavsiye edilir."
      },
      {
        "q": "Performans Maksimum (PMax) kampanyaları sağlık turizminde kullanılır mı?",
        "a": "Yeterli negatif kelime kontrolü ve hasta hedefleme hassasiyeti sunmadığı için başlangıçta önerilmez. Temel arama ağı (Search) oturduktan sonra remarketing amacıyla sınırlı kullanılabilir."
      }
    ],
    "officialSources": [
      {
        "title": "Google Ads Sağlık ve İlaç Politikaları",
        "url": "https://support.google.com/adspolicy/answer/176031"
      },
      {
        "title": "HealthTürkiye Resmî Portalı",
        "url": "https://healthturkiye.gov.tr/tr/homepage"
      }
    ],
    "internalLinks": [
      {
        "title": "Sağlık Turizmi Performans Pazarlama",
        "url": "/hizmetler/performans-pazarlama"
      },
      {
        "title": "Sağlık Turizmi Landing Page Nasıl Olmalı?",
        "url": "/blog/saglik-turizmi-landing-page-nasil-olmali"
      },
      {
        "title": "Sağlık Turizminde Lead Kalitesi Nasıl Artırılır?",
        "url": "/blog/saglik-turizminde-lead-kalitesi"
      }
    ]
  },
  {
    "id": "K093",
    "slug": "saglik-turizmi-icin-instagram-reklamlari-nasil-verilir",
    "url": "/blog/saglik-turizmi-icin-instagram-reklamlari-nasil-verilir",
    "category": "Performans Pazarlama",
    "title": "Sağlık Turizmi İçin Instagram Reklamları Nasıl Verilir? Meta Ads Rehberi",
    "h1": "Sağlık Turizmi İçin Instagram Reklamları Nasıl Verilir? Meta Ads Rehberi",
    "seoTitle": "Sağlık Turizmi Instagram Reklamları 2026 | Overseas Marketing",
    "metaDesc": "Meta ve Instagram sağlık turizmi reklamları: Reels vaka videoları, hekim güveni, instant form yerine landing page ve WhatsApp hunisi, politika uyumu rehberi.",
    "primaryKeyword": "sağlık turizmi instagram reklamları",
    "secondaryKeywords": [
      "sağlık turizmi meta ads",
      "klinik instagram reklamı verme",
      "sağlık turizmi reels reklamları",
      "sağlık turizmi lead ads tuzağı",
      "doktor instagram tanıtımı"
    ],
    "searchIntent": "Ticari ve Taktiksel (Commercial + Practical)",
    "funnel": "BOFU",
    "readTime": "12 dk okuma",
    "publishedDate": "5 Ekim 2026",
    "author": "Overseas Sosyal Medya & Kreatif Masası",
    "reviewer": "Medikal Büyüme Kurulu",
    "quickAnswer": "Sağlık turizmi için Instagram reklamları; statik görseller yerine hekimin vaka analizini ve hasta yolculuğunu anlatan 4K Reels video kreatifleriyle, doğrudan WhatsApp veya yüksek dönüşümlü mobil açılış sayfalarına trafik yönlendirerek kurgulanır. Meta'nın anlık formları (Instant Forms) yüksek oranda kalitesiz lead ürettiği için, ön eleme soruları ve web dönüşüm hunileri tercih edilmelidir.",
    "sections": [
      {
        "heading": "Instagram sağlık turizminde neden görsel güvenin merkezidir?",
        "subheading": "Estetik, diş ve saç ekiminde sonucun somut kanıtı",
        "paragraphs": [
          "Hastalar tıbbi bir ameliyat için ülke değiştirmeden önce kliniğin atmosferini, hekimin el becerisini, personelin ilgisini ve hastane hijyenini görmek ister. Instagram, bu duygusal ve görsel güveni inşa etmek için dünyadaki en etkili platformdur.",
          "Ancak yalnızca estetik fotoğraflar paylaşmak yetmez; algoritmanın doğru yabancı hasta adaylarını bulabilmesi için Meta Business Manager üzerinden hedef ülke, dil ve ilgi alanı mimarisinin profesyonelce kurulması gerekir."
        ]
      },
      {
        "heading": "Meta sağlık ve kişisel görünüm politikaları",
        "subheading": "Reklam hesabının kapatılmasını önleyen kritik sınırlar",
        "paragraphs": [
          "Meta (Facebook & Instagram), estetik ve sağlık reklamlarında oldukça hassastır:",
          "• <strong>Agresif Before/After Yasakları:</strong> Yan yana konulmuş aşırı dramatik ve şok edici öncesi/sonrası fotoğrafları Meta algoritması tarafından otomatik olarak engellenir veya hesap kısıtlamasına yol açar.",
          "• <strong>Vücut Kusuru Vurgusu:</strong> 'Karnınızdaki yağlardan bıktınız mı?' veya 'Kel kalmaktan korkuyor musunuz?' gibi kullanıcıyı aşağılayıcı veya olumsuz hissettiren metinler yasaktır.",
          "• <strong>Çözüm:</strong> Operasyon sürecini, hekimin konsültasyon anını, hastanın Türkiye'ye inişinden taburcu oluşuna kadar olan deneyimini anlatan 'Hasta Yolculuğu' (Patient Journey) belgesel formatı kullanılmalıdır."
        ]
      },
      {
        "heading": "Meta Instant Form tuzağı: Neden form yerine Web / WhatsApp hunisi?",
        "subheading": "Binlerce boş telefon numarası toplamak yerine gerçek hastaya odaklanmak",
        "paragraphs": [
          "Meta Lead Ads (Potansiyel Müşteri Formları) en ucuz lead toplama yoludur. Ancak Instagram kullanıcının profildeki eski numarasını otomatik doldurduğu için çoğu kişi formu gönderdiğini dahi fark etmez. Sonuç: 'Ben form doldurmadım', 'Fiyat ne kadar?', 'Yanlışlıkla bastım' diyen yüzlerce kalitesiz başvuru.",
          "Bunun yerine reklam doğrudan hızlı açılan mobil açılış sayfasına yönlendirilmeli; kullanıcıya 'Kaç greft saç düşünüyorsunuz?', 'Hangi diş bölgeniz eksik?' gibi 2-3 ön eleme sorusu sorulmalı veya doğrudan WhatsApp üzerinden hekim asistanıyla yazışmaya başlatılmalıdır."
        ]
      },
      {
        "heading": "Yüksek dönüşüm sağlayan 3 kreatif formatı",
        "subheading": "Avrupa pazarında test edilmiş en başarılı reklam türleri",
        "paragraphs": [
          "1. <strong>Hekim Açıklamalı Vaka İncelemesi:</strong> Hekimin elinde röntgen veya modelle karmaşık bir vakayı nasıl çözdüğünü ana dilinde veya kaliteli İngilizce altyazıyla anlattığı videolar.",
          "2. <strong>Yabancı Hasta Deneyimi (UGC / Vaka Röportajı):</strong> İngiltere veya Almanya'dan gelmiş gerçek bir hastanın klinikteki tecrübesini kendi aksanıyla anlattığı samimi röportajlar.",
          "3. <strong>Klinik Turu ve Teknoloji Vitrini:</strong> Ameliyathane hijyeni, 3D tomografi cihazları ve sterilizasyon standartlarını gösteren kurumsal güven videoları."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Instagram reklamlarında hedef kitle nasıl seçilmelidir?",
        "a": "Artık aşırı daraltılmış ilgi alanları yerine; Meta Advantage+ kitle hedeflemesiyle hedef ülke (örn. UK) ve dil filtresi (English) seçilmeli, algoritmanın en iyi kreatif üzerinden doğru hastaları bulmasına izin verilmelidir."
      },
      {
        "q": "WhatsApp mesaj reklamları sağlık turizminde verimli midir?",
        "a": "Evet, doğrudan WhatsApp'a yönlendiren reklamlar (Click-to-WhatsApp) ilk temas hızını çok artırır. Ancak nöbetçi koordinatörün 90 saniye içinde yanıt vermesi şarttır."
      }
    ],
    "officialSources": [
      {
        "title": "Meta Advertising Standards — Health and Personal Appearance",
        "url": "https://www.facebook.com/policies/ads/"
      },
      {
        "title": "HealthTürkiye Resmî Portalı",
        "url": "https://healthturkiye.gov.tr/tr/homepage"
      }
    ],
    "internalLinks": [
      {
        "title": "Sağlık Turizmi Performans Pazarlama",
        "url": "/hizmetler/performans-pazarlama"
      },
      {
        "title": "Sağlık Turizminde Lead Kalitesi Nasıl Artırılır?",
        "url": "/blog/saglik-turizminde-lead-kalitesi"
      },
      {
        "title": "Sağlık Turizmi Landing Page Nasıl Olmalı?",
        "url": "/blog/saglik-turizmi-landing-page-nasil-olmali"
      }
    ]
  },
  {
    "id": "K094",
    "slug": "saglik-turizmi-landing-page-nasil-olmali",
    "url": "/blog/saglik-turizmi-landing-page-nasil-olmali",
    "category": "Dönüşüm Optimizasyonu (CRO)",
    "title": "Sağlık Turizmi Landing Page Nasıl Olmalı? Yüksek Dönüşümlü Sayfa Mimarisi",
    "h1": "Sağlık Turizmi Landing Page Nasıl Olmalı? Yüksek Dönüşümlü Sayfa Mimarisi",
    "seoTitle": "Sağlık Turizmi Landing Page Rehberi 2026 | Overseas Marketing",
    "metaDesc": "Yabancı hastayı randevuya dönüştüren açılış sayfası mimarisi: H1 başlığı, güven rozetleri, hekim profili, paket detayları, hız ve CRO kontrol listesi.",
    "primaryKeyword": "sağlık turizmi landing page",
    "secondaryKeywords": [
      "sağlık turizmi açılış sayfası",
      "sağlık turizmi web sitesi tasarımı",
      "sağlık turizmi cro",
      "dönüşüm odaklı klinik sitesi",
      "sağlık turizmi whatsapp cta"
    ],
    "searchIntent": "Ticari ve Tasarımsal (Commercial + CRO)",
    "funnel": "BOFU",
    "readTime": "12 dk okuma",
    "publishedDate": "5 Ekim 2026",
    "author": "Overseas CRO & Tasarım Masası",
    "reviewer": "Medikal Büyüme Direktörlüğü",
    "quickAnswer": "Sağlık turizmi landing page'i; klasik bir kurumsal web sitesi gibi karmaşık menüler içermeyen, tek bir tedaviye ve tek bir hedefe odaklanan, 2 saniyenin altında açılan, hekimin uluslararası akreditasyonlarını ve vaka kanıtlarını sunan, şeffaf paket içeriği ve tek tıkla WhatsApp temas butonu barındıran yüksek dönüşümlü satış sayfasıdır.",
    "sections": [
      {
        "heading": "Klasik web sitesi ile dönüşüm odaklı landing page farkı",
        "subheading": "Kullanıcıyı kaybetmek ile randevuya yönlendirmek arasındaki ayrım",
        "paragraphs": [
          "Birçok klinik Google reklamlarını ana sayfalarına (homepage) yönlendirir. Ana sayfada vizyon, misyon, onlarca farklı branş, blog yazıları ve karmaşık menüler vardır. Yabancı hasta aradığı spesifik tedavi bilgisini 3 saniyede bulamazsa sekmeyi kapatır (yüksek hemen çıkma oranı).",
          "Landing page ise yalnızca reklamda vaat edilen konuyu işler. Dikkat dağıtıcı harici linkler kaldırılmıştır ve her bölüm hastayı tek bir eyleme hazırlar: Ücretsiz ön konsültasyon talep etmek."
        ],
        "table": {
          "headers": [
            "Özellik",
            "Klasik Kurumsal Web Sitesi",
            "Dönüşüm Odaklı Landing Page"
          ],
          "rows": [
            [
              "Odak Noktası",
              "Tüm klinik hizmetleri ve kurumsal tanıtım",
              "Tek bir tedavi (örn. Yalnızca All-on-4 İmplant)"
            ],
            [
              "Navigasyon / Menü",
              "Geniş menüler, harici sosyal linkler, blog",
              "Menüsüz veya tek sayfa içi kaydırma bağlantıları"
            ],
            [
              "Açılış Hızı",
              "Ağır görseller sebebiyle 4-6 saniye",
              "Mobil için optimize edilmiş < 2 saniye"
            ],
            [
              "Dönüşüm Oranı (CR)",
              "Ortalama %1.0 - %2.5",
              "Ortalama %6.0 - %12.0"
            ],
            [
              "Hedeflenen Eylem",
              "Genel bilgi edinme ve dolaşma",
              "Fotoğraf/röntgen gönderme ve WhatsApp teması"
            ]
          ]
        }
      },
      {
        "heading": "Mükemmel bir sağlık turizmi açılış sayfasının 8 zorunlu bileşeni",
        "subheading": "Yabancı hastanın güven bariyerini yıkan sayfa anatomisi",
        "paragraphs": [
          "1. <strong>Net Hero Alanı ve Güçlü H1:</strong> Tedaviyi, hedef avantajı ve ana faydayı ilk ekranda anlatan başlık.",
          "2. <strong>Hekim Kimliği ve Akreditasyonlar:</strong> Hekimin fotoğrafı, uzmanlık alanı, uluslararası üyelikleri (örn. ISAPS, ITI, AACD) ve vaka tecrübesi.",
          "3. <strong>Sağlık Bakanlığı & HealthTürkiye Rozetleri:</strong> Resmî yetki belgesi numarası ve lisans güvencesi.",
          "4. <strong>Şeffaf 'Her Şey Dahil' Paket Kapsamı:</strong> Tedavi, 5 yıldızlı otel, VIP havaalanı transferi, ilaçlar ve tercüman hizmetlerinin net dökümü.",
          "5. <strong>Bağımsız Sosyal Kanıt:</strong> Google Reviews, Trustpilot veya video hasta geri bildirimleri.",
          "6. <strong>Tedavi Süreci Yol Haritası:</strong> Gün gün (1. Gün varış, 2. Gün operasyon, 3. Gün kontrol) hastayı nelerin beklediği.",
          "7. <strong>İkna Edici SSS (FAQ) Bölümü:</strong> 'Uçak bileti dahil mi?', 'Refakatçi getirebilir miyim?', 'İyileşme ne kadar sürer?' sorularının yanıtları.",
          "8. <strong>Sabit Mobil WhatsApp & Form Butonu:</strong> Kullanıcı sayfayı kaydırırken ekranın altında her an erişilebilir kalan CTA."
        ]
      },
      {
        "heading": "Hız ve mobil deneyim: 1 saniyelik gecikmenin faturası",
        "subheading": "Google PageSpeed Insights skoru ve dönüşüm korelasyonu",
        "paragraphs": [
          "Yabancı sağlık turizmi aramalarının %82'si akıllı telefonlardan yapılmaktadır. 3 saniyeden uzun sürede açılan sayfalarda kullanıcıların %53'ü sayfayı terk eder.",
          "Overseas Marketing landing page mimarileri; WebP/AVIF yeni nesil görsel formatları, modern CDN dağıtımı ve temiz kod altyapısıyla mobilde 90+ PageSpeed puanı ve 1.8 saniyenin altında yükleme hızı sunar."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Landing page üzerinde fiyat yazılmalı mıdır?",
        "a": "Tam rakam verilemiyorsa bile 'Paketlerimiz €2.500'den başlamaktadır' şeklinde taban fiyat aralığı verilmesi bütçesiz lead'leri eler ve güveni artırır."
      },
      {
        "q": "Açılış sayfasında kaç adet form alanı olmalıdır?",
        "a": "Ad-Soyad, Telefon (Ülke kodu seçiciyle) ve isteğe bağlı tedavi notu/röntgen yükleme alanı yeterlidir. 6'dan fazla soru sormak form tamamlama oranını %40 düşürür."
      }
    ],
    "officialSources": [
      {
        "title": "HealthTürkiye Resmî Portalı",
        "url": "https://healthturkiye.gov.tr/tr/homepage"
      },
      {
        "title": "Sağlık Bakanlığı Uluslararası Sağlık Turizmi Yetki Kriterleri",
        "url": "https://shgmturizmdb.saglik.gov.tr/"
      }
    ],
    "internalLinks": [
      {
        "title": "Dönüşüm Odaklı Web Sitesi & Landing Page Hizmeti",
        "url": "/hizmetler/web-sitesi-landing-page"
      },
      {
        "title": "Sağlık Turizmi İçin Google Ads Nasıl Yapılır?",
        "url": "/blog/saglik-turizmi-icin-google-ads-nasil-yapilir"
      },
      {
        "title": "Sağlık Turizminde Lead Kalitesi Nasıl Artırılır?",
        "url": "/blog/saglik-turizminde-lead-kalitesi"
      }
    ]
  },
  {
    "id": "K095",
    "slug": "saglik-turizminde-lead-kalitesi",
    "url": "/blog/saglik-turizminde-lead-kalitesi",
    "category": "CRM & İletişim Operasyonu",
    "title": "Sağlık Turizminde Lead Kalitesi Nasıl Artırılır? CRM ve İletişim Rehberi",
    "h1": "Sağlık Turizminde Lead Kalitesi Nasıl Artırılır? CRM ve İletişim Rehberi",
    "seoTitle": "Sağlık Turizminde Lead Kalitesi Nasıl Artırılır? | Overseas Marketing",
    "metaDesc": "Sağlık turizminde lead kalitesini ülke, kampanya, iletişim ve CRM verileriyle artırın. Operasyonel skor ve takip örneklerini inceleyin.",
    "primaryKeyword": "sağlık turizmi lead kalitesi",
    "secondaryKeywords": [
      "nitelikli hasta başvurusu",
      "sağlık turizmi CRM",
      "lead scoring",
      "WhatsApp başvuru takibi",
      "hasta iletişim süreci"
    ],
    "searchIntent": "Problem çözme + CRM araştırma",
    "funnel": "MOFU",
    "readTime": "16 dk okuma",
    "publishedDate": "9 Ekim 2026",
    "author": "Overseas Marketing Editör Ekibi",
    "reviewer": "Uluslararası Hasta Koordinasyonu Masası",
    "quickAnswer": "Sağlık turizmi lead kalitesi; başvuran kişinin telefonunun geçerli olmasından öte, hizmet kapsamı uyumu, iletişim kurulabilirliği, dil desteği ve bir sonraki adımın yönetilebilirliğidir. Operasyonel kalite ile sağlık profesyonelinin yetkisindeki tıbbi uygunluk kesinlikle birbirinden ayrılmalıdır.",
    "sections": [
      {
        "heading": "Giriş: Lead kalitesinin gerçek tanımı",
        "paragraphs": [
          "Sağlık turizmi lead kalitesi, başvuran kişinin yalnızca telefon numarasının geçerli olması veya fiyat sormasıyla değerlendirilmez. Başvurunun kurumun hizmet kapsamıyla ilişkisi, iletişim kurulabilmesi, dil kapasitesi, bilgi ihtiyacı ve bir sonraki adımın yönetilebilirliği birlikte ele alınır. Sağlık açısından uygunluk ise yetkili sağlık ekibinin değerlendirmesidir; pazarlama skoru bu kararın yerine geçmez.",
          "Sağlık turizmi lead'i, bir kişinin sağlık hizmeti veya hizmete erişim süreci hakkında bilgi almak için kurumla iletişime geçmesidir. Nitelikli başvuru, kurumun tanımladığı operasyonel kriterlerle anlamlı bir sonraki adıma ilerleyebilen kayıttır. Bu tanım, satın alma garantisi veya tıbbi uygunluk onayı anlamına gelmez.",
          "Klinik ve hastane yöneticilerinin sık karşılaştığı sorun, reklam panelinde yüzlerce başvuru görülürken iletişim ekibinin bunların çok azıyla görüşebilmesidir. Bu farkın nedeni bazen yanlış hedefleme, bazen reklamın yarattığı beklenti, bazen de kurum içi takip düzenidir. Sorunu çözmek için bu ihtimaller ayrı ölçülmelidir."
        ]
      },
      {
        "heading": "Lead kalitesi nerede başlar?",
        "paragraphs": [
          "Kalite, başvuru formu doldurulduktan sonra ortaya çıkan bir özellik değildir. Kullanıcıya gösterilen mesaj, yönlendirildiği sayfa ve karşılaştığı iletişim süreci başvurunun niteliğini şekillendirir. Reklamda bir hizmet, sayfada başka bir kapsam anlatılıyorsa kişi yanlış beklentiyle iletişime geçebilir.",
          "Başvuru kalitesini artırmanın ilk adımı, kurumun gerçekten sunduğu hizmeti ve ilk görüşmenin amacını açıkça anlatmaktır. Bir bilgi talebinin otomatik olarak kesin fiyat veya tedavi planı üretmeyeceği anlaşılmalıdır. Hangi bilgilerin ne zaman ve kim tarafından değerlendirileceği de süreçte belirgin olmalıdır.",
          "İkinci adım, reklam ve içerik dilini iletişim ekibiyle eşleştirmektir. Danışmanların sık karşılaştığı yanlış anlamalar, yeni kreatif ve sayfa düzenlemelerine geri dönmelidir. Böylece reklam ekibi yalnızca daha çok başvuru toplamaya değil, daha doğru bilgiyle gelen başvuruları artırmaya çalışır.",
          "Üçüncü adım ölçümdür. Nitelikli başvuru tanımı yazılmadan 'kalite arttı' demek öznel bir değerlendirmedir. Aynı kriterlerin bütün kaynaklara uygulanması, ülkelerin ve kampanyaların karşılaştırılmasını mümkün kılar."
        ]
      },
      {
        "heading": "Operasyonel kalite ile tıbbi uygunluğu ayırın",
        "paragraphs": [
          "Operasyonel kalite, kurumun başvuruyla nasıl ilerleyebileceğini anlatır. İletişim kurulabiliyor mu, kurum bu hizmeti sunuyor mu, kullanılan dil destekleniyor mu, kişi görüşme yapmak istiyor mu gibi sorular bu kapsamdadır. Bu soruların cevapları iş akışına yardımcı olur.",
          "Tıbbi uygunluk ise kişinin sağlık durumu, talep ettiği hizmet ve değerlendirme bulgularıyla ilgilidir. Bu karar sağlık profesyonelinin yetki ve sorumluluk alanındadır. Bir kişinin yüksek ticari skor alması, tedaviye uygun olduğu anlamına gelmez.",
          "CRM'de bu iki alan ayrı tutulmalıdır. Operasyonel nitelik alanı iletişim ekibince tanımlı kriterlerle güncellenebilir. Tıbbi değerlendirme durumu ise yetkili sağlık ekibinin sürecini yansıtır. Otomatik skor tıbbi uygunluk durumunu değiştirmemelidir.",
          "Bu ayrım yapay zekâ kullanımında da önemlidir. Bir asistan ilk iletişimi alabilir, dil tespiti yapabilir ve görüşme isteğini kaydedebilir. Ancak kurumun belirlediği sınırlar içinde çalışmalı; kişiyi tanı koyarak veya uygunluk kararı vererek yönlendirmemelidir."
        ]
      },
      {
        "heading": "Reklam hedeflemesini kalite verisiyle değerlendirin",
        "paragraphs": [
          "Kampanya hedeflemesi ülke, dil ve arama niyetiyle tutarlı olmalıdır. Sayfaya gelen kişinin kurumun iletişim kapasitesi dışında bir dil kullanması veya sunulmayan hizmeti araştırması, ek iş yükü yaratabilir. Bu kayıtlar kayıp nedeni olarak işaretlenmelidir.",
          "Arama kampanyalarında gerçek sorgular düzenli incelenir. İlgili hizmet hakkında eğitim, iş veya malzeme arayan kullanıcılar ile hizmete erişim araştıran kişiler ayrılmalıdır. Bütün bilgi aramalarını değersiz saymak da yanlış olur; fakat her niyet aynı hedef sayfaya gönderilmemelidir.",
          "Sosyal kampanyalarda kreatifin verdiği bilgi özellikle önemlidir. Çok genel bir mesaj, kuruma uygun olmayan geniş bir talep oluşturabilir. Hizmetin kapsamını ve bilgi alma sürecini açık anlatan içerikler, kişilerin daha bilinçli başvurmasına yardımcı olabilir.",
          "Kampanya başına sadece CPL değil, iletişim kurulabilen başvuru oranı ve operasyonel nitelik oranı izlenmelidir. Bu yaklaşım <a href=\"/hizmetler/performans-pazarlama\">performans pazarlama yönetimini</a> CRM verisiyle ilişkilendirir. Kayıtlar tamamlanmadan reklam kalitesi hakkında kesin hüküm verilmemelidir."
        ]
      },
      {
        "heading": "Landing page yanlış beklentiyi nasıl azaltır?",
        "paragraphs": [
          "Sayfada hizmeti sunan kuruluş, hekim bilgisi, değerlendirme süreci ve iletişim seçenekleri net olmalıdır. Kullanıcı ne için başvurduğunu anlayabilmelidir. Belirsiz 'bilgi alın' çağrısı yerine ilk görüşmede hangi konuların ele alınacağı açıklanabilir.",
          "Başvuru sonrası adım da sayfada anlatılmalıdır. Mesajın kim tarafından değerlendirileceği, hangi dilde iletişim kurulabileceği ve ek bilgi gerekiyorsa bunun nasıl isteneceği bilinmelidir. Böylece otomatik cevap ile kişisel değerlendirme birbirine karışmaz.",
          "Form alanları ihtiyaç kadar tutulmalıdır. İletişim dili, yaşanılan ülke, genel hizmet ilgisi ve uygun görüşme zamanı gibi operasyonel bilgiler yönlendirmeyi kolaylaştırabilir. İlk pazarlama formunda tıbbi dosya, ayrıntılı sağlık geçmişi veya gereksiz özel bilgi istenmemelidir. Sağlık belgelerinin toplanması gerekiyorsa yetkili kurumun ayrı ve uygun süreci kullanılmalıdır.",
          "Formun uzunluğu tek başına kalite göstergesi değildir. Çok fazla soru, doğru başvuruların da terk etmesine yol açabilir. Hangi alanın gerçekten atama veya iletişim kararını iyileştirdiği ölçülmelidir. <a href=\"/hizmetler/web-sitesi-landing-page\">Landing page çalışması</a> bu nedenle tasarım, içerik ve iş akışı birlikte düşünülerek yapılmalıdır."
        ]
      },
      {
        "heading": "Başvuruları tekilleştirin",
        "paragraphs": [
          "Bir kişi Instagram reklamından form doldurup daha sonra WhatsApp'tan yazabilir. İki kanal olayı iki yeni kişi olarak sayılırsa hem CPL hem kalite oranı yanlış çıkar. CRM, aynı kişinin ilişkili başvurularını birleştirebilecek bir düzene sahip olmalıdır.",
          "Telefon veya e-posta eşleşmeleri birleştirme için yardımcı olabilir; ancak otomatik eşleşmeler dikkatle yönetilmelidir. Aile üyeleri aynı iletişim bilgisini kullanabilir. Yanlış birleştirmeleri düzeltme imkânı ve değişiklik kaydı bulunmalıdır.",
          "Tekilleştirme yapıldığında kanal olayları silinmemelidir. Bir kişinin ilk formu, sonraki mesajı ve görüşmesi aynı ilişki altında ayrı temaslar olarak kalabilir. Böylece kişi sayısı doğru tutulurken karar yolculuğu da görülebilir.",
          "Spam, bot, iş başvurusu ve satış amaçlı mesajlar ayrı kategorilerde işaretlenmelidir. Bu kayıtları sağlık hizmeti talebi gibi raporlamak iletişim ekibinin gerçek yükünü ve reklamın ilgili talep oranını belirsizleştirir."
        ]
      },
      {
        "heading": "CRM aşamalarını açık kriterlerle tanımlayın",
        "paragraphs": [
          "Bir danışmanın 'sıcak' dediği kayıt ile başka bir danışmanın aynı kelimeyle tanımladığı kayıt farklı olabilir. Öznel etiketler yerine gözlenebilir aşama kriterleri kullanılmalıdır. Aşama değişikliği bir duyguya değil, gerçekleşen olaya dayanmalıdır.",
          "<a href=\"/hizmetler/saglik-turizmi-crm-yazilimi\">Sağlık turizmi CRM sistemi</a>, bu aşamalar üzerinden görev ve hatırlatma üretmelidir. CRM'yi yalnızca yeni mesaj bildiren bir ekran olarak kullanmak, takip işinin önemli bölümünü yine kişilerin hafızasına bırakır."
        ],
        "table": {
          "headers": [
            "Aşama",
            "Giriş kriteri",
            "Sonraki işlem"
          ],
          "rows": [
            [
              "Yeni",
              "Tekil kayıt oluştu",
              "Dil ve sorumlu ataması"
            ],
            [
              "İletişim denendi",
              "Tanımlı kanaldan yanıt gönderildi",
              "Uygun zamanda takip"
            ],
            [
              "İletişim kuruldu",
              "İki yönlü iletişim gerçekleşti",
              "Bilgi ihtiyacını netleştirme"
            ],
            [
              "Operasyonel nitelikli",
              "Hizmet, dil ve görüşme isteği kriterleri sağlandı",
              "Yetkili sürece yönlendirme"
            ],
            [
              "Yetkili değerlendirme bekleniyor",
              "Gerekli yönlendirme tamamlandı",
              "Sağlık ekibi sürecini takip"
            ],
            [
              "Görüşme gerçekleşti",
              "Planlanan görüşme tamamlandı",
              "Sonraki adımı kaydetme"
            ],
            [
              "Plan teyit edildi",
              "Kurumun teyit kriteri sağlandı",
              "Koordinasyon"
            ],
            [
              "Gerçekleşen hizmet",
              "Kurum hizmete erişimi doğruladı",
              "Takip süreci"
            ],
            [
              "Kapanan kayıt",
              "Geçerli kapanış nedeni kaydedildi",
              "Raporlama"
            ]
          ]
        }
      },
      {
        "heading": "Lead scoring nasıl kurulmalı?",
        "paragraphs": [
          "Lead scoring, başvuruların belirli operasyonel sinyallere göre önceliklendirilmesidir. Amaç, kimin sağlık hizmetine uygun olduğuna karar vermek değil, iletişim ekibinin hangi kayıtta hangi adımı atacağını düzenlemektir. Skor, insan değerlendirmesiyle ve açık durum bilgisiyle birlikte kullanılmalıdır.",
          "Aşağıdaki model bir başlangıç örneğidir. Gerçek sonuçlarla kalibre edilmemiştir; sektör standardı değildir. Hassas sağlık geçmişi, tahmini gelir, etnik köken veya benzeri kişisel çıkarımlar kullanılmaz.",
          "Yüksek skor, satın alma garantisi değildir. Düşük skor da kişinin değersiz olduğu anlamına gelmez. Dil desteği bulunmayan bir kayıt alternatif bir ekip ataması gerektirebilir; görüşme zamanı paylaşmayan bir kişi henüz bilgi aşamasında olabilir.",
          "Tıbbi risk veya aciliyet sinyali skorun dışında bir yönlendirme kuralıdır. Böyle bir kayıt ticari öncelik sırasına bırakılmamalı; kurumun sağlık ve acil durum prosedürüne göre yetkili kişiye iletilmelidir. Otomatik asistanın kendi başına klinik karar üretmesi bu modelin kapsamı değildir."
        ],
        "table": {
          "headers": [
            "Operasyonel sinyal",
            "Örnek puan",
            "Kullanım gerekçesi"
          ],
          "rows": [
            [
              "İki yönlü iletişim doğrulandı",
              "20",
              "Kayıtla ilerleme imkânı var"
            ],
            [
              "Genel hizmet ilgisi kurum kapsamıyla eşleşiyor",
              "20",
              "Doğru birime yönlendirilebilir"
            ],
            [
              "Talep edilen iletişim dili destekleniyor",
              "15",
              "Uygun danışman atanabilir"
            ],
            [
              "Görüşme isteği açıkça belirtildi",
              "20",
              "Bir sonraki adım tanımlı"
            ],
            [
              "Uygun görüşme zamanı paylaşıldı",
              "15",
              "Planlama yapılabilir"
            ],
            [
              "Bir sonraki adıma ilişkin mesaj yanıtlandı",
              "10",
              "Takip süreci devam ediyor"
            ],
            [
              "Toplam",
              "100",
              "Yalnızca iletişim önceliği göstergesi"
            ]
          ]
        }
      },
      {
        "heading": "Yanıt hızını doğru ölçün",
        "paragraphs": [
          "Otomatik karşılama mesajı ile anlamlı insan yanıtı aynı gösterge değildir. Bir sistem birkaç saniyede 'mesajınızı aldık' diyebilir; fakat kişi sorusuna saatler sonra cevap alabilir. Her iki süre ayrı ölçülmelidir.",
          "Yanıt süresi için kayıt oluşma zamanı, otomatik yanıt zamanı, ilk nitelikli yanıt ve ilk iki yönlü iletişim zamanı tutulabilir. Çalışma saatleri ve hedef ülkenin yerel saati de raporun yorumlanmasına katkı sağlar. Gece gelen başvuruları gündüz kapasitesiyle aynı şekilde değerlendirmek eksik olabilir.",
          "Kurum kendi kapasitesine göre bir yanıt hedefi tanımlamalıdır. Evrensel bir dakika eşiği kullanmak yerine ekip düzeni, kullanılan dil ve açık çalışma saatleri dikkate alınır. Otomasyon, gerçek kapasitenin sunamadığı kesintisiz uzman değerlendirme vaadini oluşturmamalıdır.",
          "Yanıt hızının tek başına dönüşümü açıkladığı varsayılmamalıdır. Hızlı ama ilgisiz bir cevap, kişinin bilgi ihtiyacını karşılamaz. Süreyle birlikte cevap kalitesi, dil tutarlılığı ve bir sonraki adımın açıklığı değerlendirilmelidir."
        ]
      },
      {
        "heading": "Takip akışını baskı oluşturmadan kurun",
        "paragraphs": [
          "İlk mesaj, başvurunun alındığını ve sürecin nasıl ilerleyeceğini açıklamalıdır. Ardından uygun danışman kişinin sorduğu soruya cevap verir ve gerekiyorsa görüşme planlar. Aynı kişiye farklı ekiplerin tekrar tekrar genel mesaj göndermesi önlenmelidir.",
          "Takip mesajı, önceki konuşmaya dayanmalıdır. Bilgi isteyen kişiye hemen rezervasyon baskısı yapmak yerine eksik soruyu cevaplamak daha anlamlı olabilir. Görüşme planlayan kişiye de genel tanıtım mesajını yeniden göndermek yerine planı teyit etmek gerekir.",
          "İletişim tercihi ve iletişimi durdurma isteği süreçte dikkate alınmalıdır. Yanıt alınmayan her kayda sınırsız otomatik mesaj göndermek bir takip stratejisi değildir. Deneme sayısı, zaman aralığı ve kapanış kriteri kurum içinde tanımlanmalıdır.",
          "Görev tamamlandıktan sonra yeni işlem açıkça kaydedilmelidir. 'Arandı' notu tek başına yeterli olmaz. Görüşmenin sonucu, beklenen bilgi, sorumlu kişi ve sonraki işlem zamanı görünmelidir. Bu düzen, danışman değişse bile sürecin devam etmesini kolaylaştırır."
        ]
      },
      {
        "heading": "Kayıp nedenlerini kalite analizine dönüştürün",
        "paragraphs": [
          "'İlgisiz' veya 'satış olmadı' gibi genel etiketler, iyileştirme için yeterli bilgi vermez. Kayıp nedenleri kurumun değiştirebileceği ve değiştiremeyeceği etkenleri ayırmalıdır. Böylece reklam ekibi ile iletişim ekibi aynı sorunu farklı biçimde tarif etmez.",
          "Kayıp nedeni kişiye ilişkin küçümseyici bir etiket olmamalıdır. Örneğin 'bütçesi yok' yerine fiyat beklentisi veya zamanlama uyuşmazlığı gibi gözlenen durumlar tanımlanabilir. Tahmini alım gücü üzerinden insanlara değer biçen bir sistem kurulmaz.",
          "Her neden için aksiyon sahibi belirlenmelidir. Sunulmayan hizmet başvuruları artıyorsa reklam ve içerik incelenir. Dil kaynaklı kayıp artıyorsa ekip veya hedefleme düzenlenir. Kapasite kaynaklı kayıp varsa daha fazla bütçe harcamak sorunu büyütebilir."
        ],
        "table": {
          "headers": [
            "Kayıp nedeni",
            "İncelenecek alan"
          ],
          "rows": [
            [
              "Sunulmayan hizmet",
              "Sorgu, kreatif ve hizmet kapsamı"
            ],
            [
              "Desteklenmeyen dil",
              "Hedefleme ve ekip kapasitesi"
            ],
            [
              "İletişim kurulamadı",
              "İletişim bilgisi, saat ve takip denemeleri"
            ],
            [
              "Yanlış süreç beklentisi",
              "Reklam ve sayfa açıklaması"
            ],
            [
              "Görüşme kapasitesi yok",
              "Operasyon ve bütçe zamanlaması"
            ],
            [
              "Bilgi eksik kaldı",
              "İlk yanıt ve değerlendirme akışı"
            ],
            [
              "Zamanlama ertelendi",
              "Uygun takip tarihi"
            ],
            [
              "Yetkili değerlendirme sonucu ilerlenmedi",
              "Sağlık ekibinin süreci; reklam hedefi olarak kullanılmaz"
            ]
          ]
        }
      },
      {
        "heading": "Küçük bir kalite deneyi nasıl yapılır?",
        "paragraphs": [
          "Önce tek bir hipotez yazın. Örneğin 'İlk sayfa bölümünde değerlendirme sürecini açıklamak, yanlış beklenti nedeniyle kapanan kayıt oranını azaltabilir.' Bu hipotez hem değişikliği hem beklenen etkiyi tarif eder.",
          "Aynı anda hedeflemeyi, formu, reklam metnini ve iletişim ekibini değiştirmek hangi etkenin sonucu etkilediğini belirsizleştirir. Mümkün olduğunca benzer koşullarda bir değişiklik test edilir. Test dönemi, başvuru sayısı ve açık kayıtlar raporda belirtilir.",
          "Örnek olarak bir dönemde 100 tekil başvurunun 20'sinin operasyonel nitelikli olduğunu, sonraki benzer dönemde 80 başvurunun 24'ünün nitelikli olduğunu varsayalım. Oran yüzde 20'den yüzde 30'a çıkar; nitelikli başvuru sayısı da 20'den 24'e yükselir. Ham başvurunun azalması bu senaryoda tek başına olumsuzluk değildir.",
          "Bu rakamlar varsayımsaldır ve nedenselliği kanıtlamaz. Mevsim, kapasite, ülke karması ve karar süresi sonucu etkileyebilir. Deneyin ekonomik etkisi <a href=\"/blog/saglik-turizminde-hasta-kazanma-maliyeti\">hasta kazanma maliyeti hesabıyla</a> birlikte okunmalıdır. Kalite artışı yüksek bir toplam giderle geliyorsa katkı hesabı ayrıca gerekir."
        ]
      },
      {
        "heading": "Pazarlama ve koordinasyon ekipleri nasıl çalışmalı?",
        "paragraphs": [
          "Ortak bir haftalık değerlendirme, yeni başvuruları, açık kayıtları ve kayıp nedenlerini incelemelidir. Toplantının amacı hangi ekibin suçlu olduğunu bulmak değil, sistemin hangi aşamasının düzenleneceğini belirlemektir. Her değişiklik bir veri veya gözleme dayanmalıdır.",
          "Reklam ekibi kampanya ve sorgu bağlamını, koordinasyon ekibi iletişim ve beklenti bağlamını getirir. Kurum yöneticisi kapasite ve hizmet kısıtlarını açıklar. Sağlık ekibi tıbbi değerlendirme sürecinin işleyişine ilişkin gerekli operasyon bilgisini paylaşır; özel hasta ayrıntıları genel pazarlama toplantısına taşınmaz.",
          "Toplantı sonunda en fazla birkaç net aksiyon belirlemek yeterlidir. Yanlış hizmet sorgularını düzeltmek, desteklenmeyen dil trafiğini azaltmak veya form sonrası atamayı iyileştirmek gibi işler bir sorumluya ve tarihe bağlanır. Sonraki değerlendirmede değişikliğin etkisi aynı kriterlerle ölçülür.",
          "Bu çalışma <a href=\"/blog/yurt-disindan-hasta-nasil-bulunur\">uluslararası hasta kazanım sisteminin</a> düzenli öğrenme döngüsüdür. Kaliteyi yalnızca reklam platformunun çözeceği bir mesele gibi görmek, kurumun süreç içindeki etkisini gözden kaçırır."
        ]
      },
      {
        "heading": "Kalite raporunda sayılar kadar tanımlar da bulunmalı",
        "paragraphs": [
          "Bir kalite panosu, kaç başvurunun geldiğini gösterirken bu sayıların nasıl üretildiğini de açıklamalıdır. 'İletişim kuruldu' iki yönlü yazışma anlamına geliyorsa bütün danışmanlar aynı kuralı uygulamalıdır. Otomatik mesaj gönderilen kayıtları bu aşamaya almak, iletişim başarısını olduğundan yüksek gösterir.",
          "Panelde toplam kayıt, tekil başvuru, spam dışı başvuru, iki yönlü iletişim ve operasyonel nitelik ayrı satırlarda tutulabilir. Bu ayrım, ham verinin hangi adımlarla yönetilebilir bir talebe dönüştüğünü gösterir. Bir aşamadaki oran hesaplanırken paydanın önceki aşama mı yoksa bütün başvurular mı olduğu yazılmalıdır.",
          "Örneğin 100 tekil başvurunun 60'ıyla iletişim kurulduğunu, bunların 30'unun operasyonel kriterleri karşıladığını varsayalım. Bütün başvurulara göre nitelik oranı yüzde 30'dur. İletişim kurulan başvurulara göre oran ise yüzde 50'dir. İki hesap doğrudur fakat farklı sorulara cevap verir. Payda belirtilmeden 'kalite yüzde 50' ifadesi raporu yanıltıcı hâle getirebilir.",
          "Danışman karşılaştırmalarında atanan kayıtların koşulları da incelenmelidir. Bir ekip gündüz ve desteklenen dilde gelen başvuruları, başka bir ekip gece ve zor ulaşılan kayıtları yönetiyorsa oranları doğrudan sıralamak adil veya açıklayıcı olmayabilir. Atama kuralları raporda görünür olmalıdır."
        ]
      },
      {
        "heading": "Skoru gerçek sonuçlarla gözden geçirin",
        "paragraphs": [
          "Başlangıçta verilen puanlar bir çalışma hipotezidir. Belirli aralıklarla yüksek ve düşük skor gruplarının hangi aşamalara ilerlediği kontrol edilir. Yüksek skorla ilerlemeyen kayıtlar varsa sinyallerin gerçekten işe yarayıp yaramadığı incelenir. Bir alanı paylaşan kişilere otomatik yüksek puan vermek, gereksiz form doldurmalarını ödüllendiren bir modele dönüşmemelidir.",
          "Skor güncellendiğinde eski sonuçların hangi modelle üretildiği kaydedilmelidir. Yeni puanlama geçmiş kayıtları sessizce değiştirirse dönemler arasındaki kalite farkı anlaşılmaz. Model sürümü, kural değişikliği ve değişiklik tarihi tutulmalıdır.",
          "Skor ayrıca insan devrini kolaylaştırmalıdır. Danışman puanın neden oluştuğunu görebilmeli, yanlış eşleşmeyi düzeltebilmeli ve gerekçesini kaydedebilmelidir. Açıklanamayan tek bir sayı yerine sinyal listesi, mevcut aşama ve sonraki görev birlikte gösterildiğinde sistem günlük çalışmada daha yararlı olur."
        ]
      },
      {
        "heading": "Uygulama kontrol listesi",
        "paragraphs": [
          "Operasyonel kaliteyi sürdürülebilir kılmak için kontrol edilmesi gereken kritik maddeler:"
        ],
        "bulletPoints": [
          "Nitelikli başvuru tanımı gözlenebilir kriterlerle yazıldı.",
          "Tekil kişi ile kanal olayı ayrıldı.",
          "Her kayıtta sorumlu ve sonraki işlem zamanı var.",
          "Otomatik yanıt ile nitelikli yanıt ayrı ölçülüyor.",
          "Sağlık değerlendirmesi operasyonel skordan ayrı tutuluyor.",
          "Kayıp nedenleri için sorumlu ekip ve düzeltme adımı belirleniyor.",
          "Hasta verileri reklam ve analitik sistemlerine kontrolsüz gönderilmiyor.",
          "Kalite oranı, nitelikli başvuru sayısı ve edinim maliyeti birlikte izleniyor."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Çok sayıda lead gelmesi iyi performans anlamına gelir mi?",
        "a": "Tek başına gelmez. Tekil ve ilgili başvuru sayısı, iletişim kurulabilmesi, görüşme ilerlemesi ve gerçekleşen sonuç birlikte değerlendirilmelidir."
      },
      {
        "q": "Formu uzatmak kaliteyi artırır mı?",
        "a": "Her zaman artırmaz. Gereksiz alanlar doğru kişilerin de başvurmaktan vazgeçmesine neden olabilir. Her sorunun operasyonel faydası test edilmelidir."
      },
      {
        "q": "Lead scoring tedaviye uygunluğu belirleyebilir mi?",
        "a": "Hayır. Operasyonel skor iletişim önceliği için kullanılır. Sağlık açısından uygunluk yetkili sağlık profesyonelinin değerlendirmesidir."
      },
      {
        "q": "Fiyat soran başvuru düşük kaliteli midir?",
        "a": "Hayır. Fiyat, karar sürecinin doğal bir sorusu olabilir. Başvurunun kapsamı ve ihtiyacı anlaşılmadan düşük kalite etiketi kullanılmamalıdır."
      },
      {
        "q": "Yapay zekâ asistanı CRM takibine yardımcı olabilir mi?",
        "a": "Dil yönlendirmesi, ilk karşılama, görev oluşturma ve görüşme isteği kaydı gibi tanımlı işlerde yardımcı olabilir. Yetki sınırları, insan devri ve veri akışı açık olmalıdır."
      }
    ],
    "officialSources": [
      {
        "title": "Google Analytics — Avoid sending PII",
        "url": "https://support.google.com/analytics/answer/6366371?hl=en"
      },
      {
        "title": "Google Ads — Customer data policies",
        "url": "https://support.google.com/adspolicy/answer/7475709?hl=en"
      }
    ],
    "internalLinks": [
      {
        "title": "Yurt Dışından Hasta Nasıl Bulunur?",
        "url": "/blog/yurt-disindan-hasta-nasil-bulunur"
      },
      {
        "title": "Hasta Kazanma Maliyeti Rehberi",
        "url": "/blog/saglik-turizminde-hasta-kazanma-maliyeti"
      },
      {
        "title": "Sağlık Turizmi CRM Yazılımı",
        "url": "/hizmetler/saglik-turizmi-crm-yazilimi"
      },
      {
        "title": "Performans Pazarlama Hizmeti",
        "url": "/hizmetler/performans-pazarlama"
      },
      {
        "title": "Web Sitesi ve Landing Page",
        "url": "/hizmetler/web-sitesi-landing-page"
      }
    ]
  },
  {
    "id": "K096",
    "slug": "saglik-turizmi-reklam-butcesi-nasil-belirlenir",
    "url": "/blog/saglik-turizmi-reklam-butcesi-nasil-belirlenir",
    "category": "Finans & Bütçe",
    "title": "Sağlık Turizmi Reklam Bütçesi Nasıl Belirlenir? 2026 Matematiksel Model",
    "h1": "Sağlık Turizmi Reklam Bütçesi Nasıl Belirlenir? 2026 Matematiksel Model",
    "seoTitle": "Sağlık Turizmi Reklam Bütçesi Belirleme Rehberi | Overseas Marketing",
    "metaDesc": "Sağlık turizmi reklam bütçesi hesaplama formülü: Hedef hasta sayısı x Hedef CAC yaklaşımı, test bütçesi, ölçekleme kuralları ve branş bazlı simülasyon.",
    "primaryKeyword": "sağlık turizmi reklam bütçesi",
    "secondaryKeywords": [
      "sağlık turizmi reklam bütçesi hesaplama",
      "sağlık turizmi pazarlama harcaması",
      "klinik reklam bütçesi ne kadar olmalı",
      "sağlık turizmi test bütçesi",
      "sağlık turizmi bütçe planlama"
    ],
    "searchIntent": "Ticari ve Finansal (Commercial + Strategy)",
    "funnel": "BOFU",
    "readTime": "11 dk okuma",
    "publishedDate": "5 Ekim 2026",
    "author": "Overseas Finans & Strateji Masası",
    "reviewer": "Medikal Büyüme Direktörlüğü",
    "quickAnswer": "Sağlık turizmi reklam bütçesi rastgele bir rakam belirlenerek değil, tersine mühendislik formülüyle hesaplanır: Gerekli Reklam Bütçesi = Hedeflenen Hasta Sayısı × Hedef CAC (Hasta Başı Edinme Maliyeti). İlk ay için öğrenme ve test bütçesi ayrılmalı, kârlılık doğrulandıktan sonra bütçe kademeli olarak (haftalık %15-20 artışlarla) ölçeklenmelidir.",
    "sections": [
      {
        "heading": "Neden 'Aylık ne kadar harcamalıyız?' sorusu yanlıştır?",
        "subheading": "Bütçeyi harcama değil, ciro yatırımı olarak kurgulamak",
        "paragraphs": [
          "Klinik sahipleri genellikle 'Bizim ayda 1.000 Euro bütçemiz var, ne yapabiliriz?' diye sorar. Oysa doğru soru şudur: 'Biz ayda kliniğimize kaç yabancı hasta almak istiyoruz ve ameliyathane kapasitemiz nedir?'.",
          "Hedeflenen hasta sayısı ile ayrılan bütçe arasında matematiksel bir uyum olmalıdır. Ayda 20 yabancı saç ekimi hastası hedefleyen bir kliniğin 500 Euro bütçe ayırması gerçek dışıdır; çünkü sektör ortalamalarında 20 hasta için gereken CAC bütçesi yaklaşık 6.000 - 8.000 Euro civarındadır."
        ]
      },
      {
        "heading": "Tersine mühendislik ile bütçe hesaplama formülü",
        "subheading": "Adım adım bütçe planlama matematiği",
        "paragraphs": [
          "<strong>1. Adım: Hedef Hasta Sayısını Belirleyin:</strong> Örn. Ayda 10 yabancı implant hastası.",
          "<strong>2. Adım: Branş Bazlı Ortalama CAC'ı Alın:</strong> Avrupa pazarı için hasta başı kabul edilebilir CAC = 600 €.",
          "<strong>3. Adım: Çarpın:</strong> 10 Hasta × 600 € = 6.000 € aylık performans reklam bütçesi gereklidir.",
          "<strong>4. Adım: Beklenen Ciro ve Kâr Kontrolü:</strong> 10 hasta ortalama 5.000 € paket alırsa toplam ciro = 50.000 €. 6.000 € reklam harcaması toplam cironun yalnızca %12'sidir ve son derece kârlıdır."
        ]
      },
      {
        "heading": "Örnek bütçe simülasyon tablosu (Avrupa Pazarı)",
        "subheading": "Farklı klinik hedeflerine göre aylık bütçe projeksiyonu",
        "paragraphs": [
          "Aşağıdaki simülasyon, İngiltere ve Almanya pazarlarına yönelik ortalama sektör verileriyle hazırlanmıştır:"
        ],
        "table": {
          "headers": [
            "Hedef Branş",
            "Aylık Hedef Hasta",
            "Tahmini Paket Fiyatı",
            "Önerilen Aylık Reklam Bütçesi",
            "Tahmini Brüt Ciro"
          ],
          "rows": [
            [
              "Saç Ekimi",
              "15 Hasta",
              "€2.500",
              "€4.500 - €5.500",
              "€37.500"
            ],
            [
              "Diş (İmplant / Gülüş)",
              "8 Hasta",
              "€5.500",
              "€4.800 - €6.000",
              "€44.000"
            ],
            [
              "Rinoplasti / Meme",
              "6 Hasta",
              "€4.000",
              "€3.600 - €4.800",
              "€24.000"
            ],
            [
              "Bariatrik (Tüp Mide)",
              "8 Hasta",
              "€3.500",
              "€4.000 - €5.000",
              "€28.000"
            ]
          ]
        }
      },
      {
        "heading": "Test bütçesi ve ölçekleme (Scaling) kuralları",
        "subheading": "Algoritmayı bozmadan bütçeyi güvenle büyütmek",
        "paragraphs": [
          "Yeni başlarken ilk 30 gün 'Öğrenme ve Test Aşaması' olarak kabul edilmelidir. Bu dönemde minimum viable bütçe ile hedef ülke ve kreatifler test edilir.",
          "Kampanyalar kârlı sonuç vermeye başladığında bütçe aniden 3 katına çıkarılmamalıdır (bu durum Meta ve Google algoritmalarını sıfırlar). Bütçe her 4-5 günde bir %15-20 oranında artırılarak sağlıklı bir ölçekleme sağlanmalıdır."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Test aşaması için minimum ne kadar bütçe gerekir?",
        "a": "Hedeflenen tek bir ülke ve tek branş için ilk ay en az 2.000 € - 2.500 € test bütçesi ayrılması istatistiksel doğrulama için şarttır."
      },
      {
        "q": "Reklam bütçesine devlet teşviki var mıdır?",
        "a": "Evet. T.C. Ticaret Bakanlığı Uluslararası Sağlık Turizmi Destekleri kapsamında yetkili sağlık kuruluşlarının yurt dışı reklam ve tanıtım harcamalarının %60'a varan kısmı belirli limitler dahilinde geri ödenmektedir."
      }
    ],
    "officialSources": [
      {
        "title": "Ticaret Bakanlığı Sağlık Hizmetleri İhracatı Destekleri",
        "url": "https://ticaret.gov.tr/"
      },
      {
        "title": "HealthTürkiye Resmî Portalı",
        "url": "https://healthturkiye.gov.tr/tr/homepage"
      }
    ],
    "internalLinks": [
      {
        "title": "Sağlık turizmi Google Ads kampanya yönetimi",
        "url": "/saglik-turizmi-google-ads"
      },
      {
        "title": "Sağlık Turizminde Hasta Kazanma Maliyeti",
        "url": "/blog/saglik-turizminde-hasta-kazanma-maliyeti"
      },
      {
        "title": "Sağlık Turizmi İçin Google Ads Nasıl Yapılır?",
        "url": "/blog/saglik-turizmi-icin-google-ads-nasil-yapilir"
      },
      {
        "title": "Overseas Marketing Teklif ve Bütçe Simülasyonu",
        "url": "/teklif-al"
      }
    ]
  },
  {
    "id": "K097",
    "slug": "ingiltereden-turkiyeye-hasta-nasil-getirilir",
    "url": "/blog/ingiltereden-turkiyeye-hasta-nasil-getirilir",
    "category": "Pazar Rehberleri (UK)",
    "title": "İngiltere’den Türkiye’ye Hasta Nasıl Getirilir? UK Sağlık Turizmi Rehberi",
    "h1": "İngiltere’den Türkiye’ye Hasta Nasıl Getirilir? UK Sağlık Turizmi Rehberi",
    "seoTitle": "İngiltere'den Hasta Getirme Rehberi 2026 | Overseas Marketing",
    "metaDesc": "İngiltere'den Türkiye'ye hasta getirme stratejileri: NHS bekleme süreleri, İngiliz hasta psikolojisi, Trustpilot sosyal kanıtı, paket fiyatlandırma ve ASA kuralları.",
    "primaryKeyword": "ingiltereden türkiyeye hasta getirme",
    "secondaryKeywords": [
      "ingiltere sağlık turizmi",
      "ingiliz hasta bulma",
      "ingiltere sağlık reklamları",
      "uk medikal turizm",
      "türkiye diş tedavisi ingiltere"
    ],
    "searchIntent": "Ticari ve Stratejik (Commercial + Country Strategy)",
    "funnel": "BOFU",
    "readTime": "13 dk okuma",
    "publishedDate": "5 Ekim 2026",
    "author": "Overseas Birleşik Krallık Masası",
    "reviewer": "Medikal Pazar Direktörlüğü",
    "quickAnswer": "İngiltere'den Türkiye'ye hasta getirmek; NHS bekleme sürelerinin uzunluğunu ve özel sağlık maliyetlerinin aşırı yüksekliğini avantaja dönüştüren, Trustpilot ve Google bağımsız incelemeleriyle güven inşa eden, sterlin (£) bazında şeffaf 'all-inclusive' paketler sunan ve ana dili İngilizce olan koordinatörlerle yürütülen çok kanallı bir büyüme modelidir.",
    "sections": [
      {
        "heading": "İngiltere pazarı neden Türkiye için 1 numaralı sağlık koridorudur?",
        "subheading": "NHS krizi, sterlin paritesi ve direkt uçuş kolaylığı",
        "paragraphs": [
          "Birleşik Krallık (UK), Türkiye sağlık turizminin en büyük ve en karlı pazarlarının başında gelir. Bunun temel sebebi Ulusal Sağlık Sistemi (NHS) üzerindeki tarihi tıkanıklıktır. İngiltere'de bir diş çekimi veya protez için 18 ayı aşan bekleme süreleri vardır; özel kliniklerde ise bir tek implant maliyeti £2.500 seviyesindedir.",
          "Londra, Manchester, Birmingham ve Edinburgh'dan İstanbul ve Antalya'ya haftada yüzlerce direkt uçuşun olması, sterlinin satın alma gücüyle birleştiğinde Türkiye'yi rakipsiz bir tedavi destinasyonu haline getirmektedir."
        ]
      },
      {
        "heading": "İngiliz hasta psikolojisi: Karar verirken nelere bakarlar?",
        "subheading": "Şüpheci ama güven sağlandığında en sadık hasta profili",
        "paragraphs": [
          "İngiliz hastalar geleneksel olarak temkinlidir ve tabloid basının negatif haberlerinden çekinirler. Onları ikna eden temel unsurlar şunlardır:",
          "• <strong>Trustpilot ve Bağımsız Yorumlar:</strong> Web sitenizdeki yorumlara inanmazlar; bağımsız Trustpilot puanınızın 4.5+ olmasını ve detaylı İngiliz hasta deneyimlerini incelerler.",
          "• <strong>Hekimin Kurumsal Sertifikaları:</strong> Hekimin cerrahi tecrübesi, uluslararası üyelikleri ve komplikasyon durumunda ne yapılacağı.",
          "• <strong>Gizli Maliyetsiz Net Paket:</strong> Havaalanında ekstra para istenmeyeceğine dair yazılı sözleşme ve sterlin (£) cinsinden garanti.",
          "• <strong>Aksansız İletişim:</strong> WhatsApp veya telefonda akıcı, saygılı ve İngiliz kültürüne uygun (polite & friendly) iletişim."
        ]
      },
      {
        "heading": "İngiltere reklamlarında ASA (Advertising Standards Authority) kuralları",
        "subheading": "Yasal cezalardan ve itibar kaybından kaçınma",
        "paragraphs": [
          "İngiltere'ye yönelik dijital reklamlarda İngiltere Reklam Standartları Otoritesi (ASA) kuralları çok sıkıdır. 'Cosmetic surgery holiday', 'cheap teeth deals' gibi ameliyatı bir tatil veya ucuz promosyon gibi sunan reklamlar yasaklanabilir. Reklamlarda hekim yetkinliği ve tıbbi bilgilendirme odağı korunmalıdır."
        ]
      }
    ],
    "faqs": [
      {
        "q": "İngiltere'de en çok talep gören branşlar hangileridir?",
        "a": "Diş tedavileri (özellikle implant ve zirkonyum kaplama), saç ekimi, bariatrik cerrahi (tüp mide) ve rinoplasti ilk sıralardadır."
      },
      {
        "q": "İngiliz hastalar için ödeme yöntemi nasıl olmalıdır?",
        "a": "Sterlin (£) bazlı fiyatlandırma yapılmalı; depozito için kredi kartı veya güvenli online ödeme linki (Stripe/Wise), kalan ödeme için klinikte nakit veya kart alternatifi sunulmalıdır."
      }
    ],
    "officialSources": [
      {
        "title": "ASA (Advertising Standards Authority) UK Cosmetic Guidelines",
        "url": "https://www.asa.org.uk/"
      },
      {
        "title": "HealthTürkiye Resmî Portalı",
        "url": "https://healthturkiye.gov.tr/tr/homepage"
      }
    ],
    "internalLinks": [
      {
        "title": "İngiltere Sağlık Turizmi Google Ads Rehberi",
        "url": "/blog/ingiltere-saglik-turizmi-google-ads-rehberi"
      },
      {
        "title": "İngiltere'de Diş Hastasına Nasıl Ulaşılır?",
        "url": "/blog/ingilterede-dis-hastasina-nasil-ulasilir"
      },
      {
        "title": "Hedef Pazarlar ve Ülke Dinamikleri",
        "url": "/ulkeler"
      }
    ]
  },
  {
    "id": "K098",
    "slug": "ingiltere-saglik-turizmi-google-ads-rehberi",
    "url": "/blog/ingiltere-saglik-turizmi-google-ads-rehberi",
    "category": "Pazar Rehberleri (UK)",
    "title": "İngiltere Sağlık Turizmi Google Ads Rehberi: UK Kampanya Kurulumu",
    "h1": "İngiltere Sağlık Turizmi Google Ads Rehberi: UK Kampanya Kurulumu",
    "seoTitle": "İngiltere Google Ads Sağlık Turizmi Rehberi | Overseas Marketing",
    "metaDesc": "İngiltere sağlık turizmi Google Ads yönetimi: UK anahtar kelime hacimleri, CPC optimizasyonu, Londra vs bölge hedeflemeleri ve negatif stratejisi.",
    "primaryKeyword": "ingiltere sağlık turizmi google ads",
    "secondaryKeywords": [
      "uk google ads klinik",
      "ingiltere diş implant google ads",
      "türkiye saç ekimi ingiltere reklamı",
      "google ads uk cpc maliyetleri"
    ],
    "searchIntent": "Ticari ve Taktiksel (Commercial + PPC)",
    "funnel": "BOFU",
    "readTime": "12 dk okuma",
    "publishedDate": "5 Ekim 2026",
    "author": "Overseas Birleşik Krallık Masası",
    "reviewer": "Medikal Performans Direktörlüğü",
    "quickAnswer": "İngiltere sağlık turizmi Google Ads kampanyaları; 'turkey dental clinic', 'hair transplant istanbul cost' gibi yüksek niyetli kelimeleri hedefleyen, Londra'nın yüksek CPC'leri yerine Manchester, Birmingham, Leeds ve İskoçya gibi bölgeleri akıllıca ağırlıklandıran ve sterlin (£) fiyat uzantıları kullanan bir yapı üzerine kurulur.",
    "sections": [
      {
        "heading": "İngiltere arama hacimleri ve CPC dinamikleri",
        "subheading": "Aylık on binlerce tedavi aramasını doğru bütçeyle yakalamak",
        "paragraphs": [
          "İngiltere'de her ay 40.000'den fazla kullanıcı 'dental work abroad' veya 'hair transplant abroad' araması yapmaktadır. Rekabet yoğundur; Londra merkezinde tıklama maliyetleri £3.50 - £6.00 seviyelerine çıkabilirken, kuzey bölgelerinde ve İskoçya'da £1.80 - £2.50 bandına gerilemektedir.",
          "Bu sebeple tüm Birleşik Krallık'ı tek kampanyaya yığmak yerine bölgesel teklif ayarlamaları yapmak bütçe verimliliğini %40 artırır."
        ]
      },
      {
        "heading": "UK hedefli yüksek performanslı anahtar kelime grupları",
        "subheading": "Hangi arama kalıpları gerçek ameliyat getirir?",
        "paragraphs": [
          "• <strong>Tedavi + Ülke:</strong> [all on 4 turkey], [dental implants istanbul], [hair transplant turkey price].",
          "• <strong>Karşılaştırma ve Maliyet:</strong> \"how much is cosmetic surgery in turkey\", \"cost of veneers abroad\".",
          "• <strong>Güven ve İnceleme:</strong> \"best hair clinic turkey reviews\", \"safe dental implants abroad\"."
        ]
      }
    ],
    "faqs": [
      {
        "q": "İngiltere Google Ads kampanyasında hangi para birimi kullanılmalıdır?",
        "a": "Açılış sayfasında ve reklam uzantılarında mutlaka İngiliz Sterlini (£) gösterilmelidir. Euro veya TL göstermek dönüşümü düşürür."
      }
    ],
    "officialSources": [
      {
        "title": "Google Ads UK Policy Overview",
        "url": "https://support.google.com/adspolicy/"
      },
      {
        "title": "HealthTürkiye Resmî Portalı",
        "url": "https://healthturkiye.gov.tr/tr/homepage"
      }
    ],
    "internalLinks": [
      {
        "title": "İngiltere’den Türkiye’ye Hasta Nasıl Getirilir?",
        "url": "/blog/ingiltereden-turkiyeye-hasta-nasil-getirilir"
      },
      {
        "title": "Sağlık Turizmi İçin Google Ads Nasıl Yapılır?",
        "url": "/blog/saglik-turizmi-icin-google-ads-nasil-yapilir"
      }
    ]
  },
  {
    "id": "K099",
    "slug": "ingilterede-dis-hastasina-nasil-ulasilir",
    "url": "/blog/ingilterede-dis-hastasina-nasil-ulasilir",
    "category": "Pazar Rehberleri (UK)",
    "title": "İngiltere’de Diş Hastasına Nasıl Ulaşılır? Dental Turizm Büyüme Modeli",
    "h1": "İngiltere’de Diş Hastasına Nasıl Ulaşılır? Dental Turizm Büyüme Modeli",
    "seoTitle": "İngiltere Diş Hastası Kazanma Rehberi 2026 | Overseas Marketing",
    "metaDesc": "İngiltere dental sağlık turizmi: All-on-4, All-on-6 ve gülüş tasarımı hastalarına ulaşma, röntgen toplama hunisi, WhatsApp ön konsültasyon ve güven inşası.",
    "primaryKeyword": "ingilterede diş hastası kazanımı",
    "secondaryKeywords": [
      "ingiltere dental turizm",
      "ingiltere all on 4 reklamları",
      "türkiye diş kliniği uk reklamı",
      "ingiliz diş hastası bulma"
    ],
    "searchIntent": "Ticari ve Branş Odaklı (Commercial + Dental)",
    "funnel": "BOFU",
    "readTime": "12 dk okuma",
    "publishedDate": "5 Ekim 2026",
    "author": "Overseas Dental Pazarlama Masası",
    "reviewer": "Medikal Direktörlük",
    "quickAnswer": "İngiltere'de diş hastasına ulaşmak; İngilizlerin çürük ve diş kaybı sorununa karşı Türkiye'de 5-7 günde tamamlanan kalıcı implant çözümlerini (All-on-4 / All-on-6) öne çıkaran, hastadan panoramik röntgen (OPG) talep eden açılış sayfaları kullanan ve WhatsApp üzerinden 24 saatte hekim imzalı detaylı tedavi planı ileten bir sistemle mümkündür.",
    "sections": [
      {
        "heading": "İngiltere dental krizi ve Türk kliniklerinin sunduğu değer",
        "subheading": "NHS randevu imkansızlığı ve £10.000+ özel klinik faturaları",
        "paragraphs": [
          "Birleşik Krallık'ta tam ağız implant tedavisi (Full Mouth All-on-4) özel kliniklerde £12.000 ile £25.000 arasında değişmektedir. Türkiye'deki yetkili diş klinikleri ise aynı işlemi birinci sınıf Straumann veya Nobel Biocare implantlarla, konaklama ve transfer dahil £4.000 - £7.000 bandında sunabilmektedir.",
          "Bu devasa fiyat ve kalite avantajı, İngiliz hastaların en çok talep gösterdiği sağlık segmentinin dental turizm olmasını sağlamıştır."
        ]
      },
      {
        "heading": "Başarılı dental hasta kazanım hunisi",
        "subheading": "Röntgen (OPG) toplama ve güvenli fiyatlandırma",
        "paragraphs": [
          "Diş hastalarında en büyük risk hastaya görmeden afaki fiyat vermektir. Doğru funnel şu şekilde işler:",
          "1. Reklamdan gelen hastaya İngiltere'deki yerel diş hekiminden aldığı OPG (panoramik röntgen) dosyasını yüklemesi istenir.",
          "2. Çene cerrahı röntgeni inceler ve 3D simülasyon eşliğinde resmi tedavi planı hazırlanır.",
          "3. Hastaya Zoom üzerinden hekimle 10 dakikalık görüntülü görüşme organize edilir."
        ]
      }
    ],
    "faqs": [
      {
        "q": "İngiliz hastalar kaplama (veneer) mı yoksa implant mı tercih ediyor?",
        "a": "Genç kitle gülüş tasarımı ve zirkonyum kaplama ararken; 45 yaş üstü kitle yüksek bütçeli All-on-4 ve cerrahi implant tedavilerine yoğun talep göstermektedir."
      }
    ],
    "officialSources": [
      {
        "title": "General Dental Council UK",
        "url": "https://www.gdc-uk.org/"
      },
      {
        "title": "HealthTürkiye Resmî Portalı",
        "url": "https://healthturkiye.gov.tr/tr/homepage"
      }
    ],
    "internalLinks": [
      {
        "title": "İngiltere’den Türkiye’ye Hasta Nasıl Getirilir?",
        "url": "/blog/ingiltereden-turkiyeye-hasta-nasil-getirilir"
      },
      {
        "title": "Sağlık Turizmi Landing Page Nasıl Olmalı?",
        "url": "/blog/saglik-turizmi-landing-page-nasil-olmali"
      }
    ]
  },
  {
    "id": "K100",
    "slug": "ingiltere-sac-ekimi-reklam-stratejisi",
    "url": "/blog/ingiltere-sac-ekimi-reklam-stratejisi",
    "category": "Pazar Rehberleri (UK)",
    "title": "İngiltere Saç Ekimi Reklam Stratejisi: DHI & Sapphire FUE Pazarlaması",
    "h1": "İngiltere Saç Ekimi Reklam Stratejisi: DHI & Sapphire FUE Pazarlaması",
    "seoTitle": "İngiltere Saç Ekimi Reklam Stratejisi | Overseas Marketing",
    "metaDesc": "İngiltere'de saç ekimi hastası kazanma: Sapphire FUE, DHI, doktor gözetimi vurgusu, paket fiyatlandırma, video sosyal kanıt ve TikTok & Meta reklamları.",
    "primaryKeyword": "ingiltere saç ekimi reklam stratejisi",
    "secondaryKeywords": [
      "ingiltere saç ekimi reklamı",
      "uk hair transplant turkey",
      "türkiye saç ekimi ingiltere pazarlaması",
      "saç ekimi hasta edinme maliyeti uk"
    ],
    "searchIntent": "Ticari ve Branş Odaklı (Commercial + Hair)",
    "funnel": "BOFU",
    "readTime": "11 dk okuma",
    "publishedDate": "5 Ekim 2026",
    "author": "Overseas Saç Ekimi Masası",
    "reviewer": "Medikal Büyüme Kurulu",
    "quickAnswer": "İngiltere saç ekimi reklam stratejisi; merdiven altı algısını yıkan 'doktor kontrolünde cerrahi' vurgusu, DHI ve Safir FUE teknolojisi anlatımı, otel ve transfer dahil şeffaf sterlin paketleri ve YouTube/TikTok/Instagram üzerinde gerçek İngiliz hastaların 12 aylık gelişim süreçlerini gösteren video kanıtlarla yürütülür.",
    "sections": [
      {
        "heading": "İngiltere saç ekimi pazarında farklılaşma zorunluluğu",
        "subheading": "'Cheap hair transplant' klişesinden premium klinik güvenine",
        "paragraphs": [
          "İngiltere'de binlerce erkek her gün Türkiye'de saç ekimini araştırmaktadır; ancak medyadaki kötü haberler sebebiyle en büyük korkuları saç çizgisinin yapay durması ve donör alanın tahrip edilmesidir.",
          "Bu nedenle en ucuz fiyatı bağıran reklamlar artık dönüştürmemektedir. Başarı; hekimin bizzat kanal açtığı, greft sayısının dürüstçe açıklandığı ve steril hastane ortamını gösteren premium içeriklerle gelir."
        ]
      }
    ],
    "faqs": [
      {
        "q": "İngiltere'den bir saç ekimi hastasının edinme maliyeti (CAC) ne kadardır?",
        "a": "Doğru kurgulanmış Meta ve Google kampanyalarıyla ortalama CAC £250 ile £400 arasında gerçekleşmektedir."
      }
    ],
    "officialSources": [
      {
        "title": "ISHRS International Society of Hair Restoration Surgery",
        "url": "https://ishrs.org/"
      },
      {
        "title": "HealthTürkiye Resmî Portalı",
        "url": "https://healthturkiye.gov.tr/tr/homepage"
      }
    ],
    "internalLinks": [
      {
        "title": "İngiltere’den Türkiye’ye Hasta Nasıl Getirilir?",
        "url": "/blog/ingiltereden-turkiyeye-hasta-nasil-getirilir"
      },
      {
        "title": "Sağlık Turizmi İçin Instagram Reklamları Nasıl Verilir?",
        "url": "/blog/saglik-turizmi-icin-instagram-reklamlari-nasil-verilir"
      }
    ]
  },
  {
    "id": "K101",
    "slug": "almanyadan-turkiyeye-hasta-nasil-getirilir",
    "url": "/blog/almanyadan-turkiyeye-hasta-nasil-getirilir",
    "category": "Pazar Rehberleri (DACH)",
    "title": "Almanya’dan Türkiye’ye Hasta Nasıl Getirilir? DACH Sağlık Turizmi Rehberi",
    "h1": "Almanya’dan Türkiye’ye Hasta Nasıl Getirilir? DACH Sağlık Turizmi Rehberi",
    "seoTitle": "Almanya'dan Hasta Getirme Rehberi 2026 | Overseas Marketing",
    "metaDesc": "Almanya, Avusturya ve İsviçre'den (DACH) hasta getirme: Alman hasta psikolojisi, TÜV/JCI kalite sertifikaları, Almanca çağrı merkezi ve yasal süreçler.",
    "primaryKeyword": "almanyadan türkiyeye hasta getirme",
    "secondaryKeywords": [
      "almanya sağlık turizmi",
      "alman hasta bulma",
      "dach bölgesi medikal turizm",
      "almanya sağlık reklamları",
      "almanca hasta koordinatörü"
    ],
    "searchIntent": "Ticari ve Stratejik (Commercial + DACH Strategy)",
    "funnel": "BOFU",
    "readTime": "13 dk okuma",
    "publishedDate": "5 Ekim 2026",
    "author": "Overseas DACH Masası",
    "reviewer": "Medikal Pazar Direktörlüğü",
    "quickAnswer": "Almanya'dan Türkiye'ye hasta getirmek; Alman hastaların yüksek hijyen, kanıtlanmış akreditasyon (JCI, ISO, TÜV) ve sözleşme sadakati beklentisini karşılayan, kusursuz Almanca dilinde (Native German) hasta iletişimi sunan ve hem Alman vatandaşlarını hem de Türk kökenli gurbetçileri ayrı stratejilerle hedefleyen bir modelle mümkündür.",
    "sections": [
      {
        "heading": "Almanya ve DACH pazarı: Yüksek kârlılık ve titiz hasta profili",
        "subheading": "Avrupa'nın en büyük ekonomisinde sağlık turizmi dinamikleri",
        "paragraphs": [
          "Almanya, Avusturya ve İsviçre'yi kapsayan DACH bölgesi, hasta başına düşen gelir (Revenue per Patient) bakımından en yüksek pazarlardan biridir. Alman hastalar İngilizlere kıyasla daha sorgulayıcıdır; ameliyathane havalandırma standartlarından kullanılan cerrahi malzemenin menşeine kadar her detayı yazılı olarak bilmek isterler.",
          "Ancak bir Alman hasta kliniğinize güvenip tedavi olduğunda, çevresindeki herkese sizi tavsiye eder ve mükemmel bir referral kaynağına dönüşür."
        ]
      },
      {
        "heading": "İki farklı hedef kitle: Alman vatandaşları vs Gurbetçi Türkler",
        "subheading": "Aynı ülkede iki tamamen farklı pazarlama stratejisi",
        "paragraphs": [
          "• <strong>Yerel Almanlar (Bio-Deutsche):</strong> Almanca web siteleri, medikal sertifikalar, hukuki garanti metinleri ve rasyonel fayda dili gerekir.",
          "• <strong>Gurbetçi Türkler:</strong> Türkçe reklamlar, vatan ziyaretiyle birleştirilen tedavi paketleri, akraba tavsiyesi ve sıcak duygusal bağ odaklı iletişim etkilidir."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Almanca bilmeyen bir ekiple Almanya pazarına girilebilir mi?",
        "a": "Kesinlikle hayır. Almanca bilmeyen veya çatpat konuşan satış ekipleri Alman hastaları anında kaybeder. Ekipte en az bir anadili Almanca olan koordinatör bulunmalıdır."
      }
    ],
    "officialSources": [
      {
        "title": "HealthTürkiye Resmî Portalı",
        "url": "https://healthturkiye.gov.tr/tr/homepage"
      },
      {
        "title": "Sağlık Bakanlığı Uluslararası Sağlık Turizmi Daire Başkanlığı",
        "url": "https://shgmturizmdb.saglik.gov.tr/"
      }
    ],
    "internalLinks": [
      {
        "title": "Almanya Sağlık Turizmi Google Ads Rehberi",
        "url": "/blog/almanya-saglik-turizmi-google-ads-rehberi"
      },
      {
        "title": "Almanya’da Türkçe ve Almanca Sağlık Reklamı",
        "url": "/blog/almanyada-turkce-ve-almanca-saglik-reklami"
      },
      {
        "title": "Almanya Sağlık Turizmi SEO Stratejisi",
        "url": "/blog/almanya-saglik-turizmi-seo-stratejisi"
      }
    ]
  },
  {
    "id": "K102",
    "slug": "almanya-saglik-turizmi-google-ads-rehberi",
    "url": "/blog/almanya-saglik-turizmi-google-ads-rehberi",
    "category": "Pazar Rehberleri (DACH)",
    "title": "Almanya Sağlık Turizmi Google Ads Rehberi: DACH PPC Yönetimi",
    "h1": "Almanya Sağlık Turizmi Google Ads Rehberi: DACH PPC Yönetimi",
    "seoTitle": "Almanya Google Ads Sağlık Turizmi Rehberi | Overseas Marketing",
    "metaDesc": "Almanya sağlık turizmi Google Ads kampanyaları: Almanca anahtar kelimeler (Zahnimplantate Türkei, Haartransplantation Istanbul), CPC optimizasyonu ve regülasyonlar.",
    "primaryKeyword": "almanya sağlık turizmi google ads",
    "secondaryKeywords": [
      "almanya google ads klinik reklamı",
      "dach google ads yönetimi",
      "almanca sağlık turizmi kelimeleri",
      "google ads almanya cpc"
    ],
    "searchIntent": "Ticari ve Taktiksel (Commercial + PPC)",
    "funnel": "BOFU",
    "readTime": "11 dk okuma",
    "publishedDate": "5 Ekim 2026",
    "author": "Overseas DACH Masası",
    "reviewer": "Medikal Performans Direktörlüğü",
    "quickAnswer": "Almanya sağlık turizmi Google Ads yönetimi; kusursuz Almanca gramerle yazılmış reklam metinleri, 'Zahnbehandlung Türkei Kosten', 'Haartransplantation Istanbul Erfahrung' gibi güven ve maliyet odaklı aramaları hedefleyen ve Alman Reklam Hukuku (HWG) sınırlarına dikkat eden profesyonel bir kampanya mimarisidir.",
    "sections": [
      {
        "heading": "Almanya'da en çok aranan medikal terimler ve arama niyetleri",
        "subheading": "Alman hastanın klavyeye yazdığı gerçek sorgular",
        "paragraphs": [
          "Alman hastalar karar vermeden önce derinlemesine araştırma yapar. En popüler anahtar kelime öbekleri şunlardır:",
          "• <strong>Diş:</strong> [zahnimplantate türkei kosten], [zahnklinik istanbul erfahrungen], [zahnkronen türkei preisvergleich].",
          "• <strong>Saç Ekimi:</strong> [haartransplantation türkei bester arzt], [dhi methode istanbul kosten].",
          "• <strong>Göz / Lazer:</strong> [augenlasern istanbul erfahrungsberichte], [trifokallinsen türkei]."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Almanya'da Google Ads tıklama maliyetleri (CPC) nasıldır?",
        "a": "Almanya'da medikal arama ağı CPC'leri ortalama 1.50 € ile 4.00 € arasında değişir ve İngiltere'ye kıyasla genellikle daha kararlıdır."
      }
    ],
    "officialSources": [
      {
        "title": "Heilmittelwerbegesetz (HWG) Almanya Sağlık Reklam Kanunu",
        "url": "https://www.gesetze-im-internet.de/heilmwerbg/"
      },
      {
        "title": "HealthTürkiye Resmî Portalı",
        "url": "https://healthturkiye.gov.tr/tr/homepage"
      }
    ],
    "internalLinks": [
      {
        "title": "Almanya’dan Türkiye’ye Hasta Nasıl Getirilir?",
        "url": "/blog/almanyadan-turkiyeye-hasta-nasil-getirilir"
      },
      {
        "title": "Sağlık Turizmi İçin Google Ads Nasıl Yapılır?",
        "url": "/blog/saglik-turizmi-icin-google-ads-nasil-yapilir"
      }
    ]
  },
  {
    "id": "K103",
    "slug": "almanyada-turkce-ve-almanca-saglik-reklami",
    "url": "/blog/almanyada-turkce-ve-almanca-saglik-reklami",
    "category": "Pazar Rehberleri (DACH)",
    "title": "Almanya’da Türkçe ve Almanca Sağlık Reklamı: İkili Kampanya Stratejisi",
    "h1": "Almanya’da Türkçe ve Almanca Sağlık Reklamı: İkili Kampanya Stratejisi",
    "seoTitle": "Almanya'da Türkçe ve Almanca Sağlık Reklamı | Overseas Marketing",
    "metaDesc": "Almanya pazarında çift dilli reklam mimarisi: Gurbetçi Türkler için Türkçe duygusal kurgular ile Alman vatandaşları için Almanca rasyonel kampanyaların ayrımı.",
    "primaryKeyword": "almanyada türkçe ve almanca sağlık reklamı",
    "secondaryKeywords": [
      "almanya gurbetçi sağlık reklamları",
      "almanya türkçe google ads",
      "almanca klinik reklamı",
      "almanya sağlık turizmi hedef kitle"
    ],
    "searchIntent": "Ticari ve Stratejik (Commercial + Targeting)",
    "funnel": "BOFU",
    "readTime": "11 dk okuma",
    "publishedDate": "5 Ekim 2026",
    "author": "Overseas DACH Masası",
    "reviewer": "Medikal Büyüme Kurulu",
    "quickAnswer": "Almanya'da başarı sağlamak; gurbetçi Türklere yönelik Türkçe kampanyalar ile yerel Alman vatandaşlarına yönelik Almanca kampanyaları tek sepete koymamak, dil ve kültür bazlı iki ayrı reklam hesabı ve açılış sayfası mimarisi kurmakla mümkündür.",
    "sections": [
      {
        "heading": "Neden iki kampanya birbirine karıştırılmamalıdır?",
        "subheading": "Aynı coğrafyada iki tamamen farklı karar mekanizması",
        "paragraphs": [
          "Almanya'da 3.5 milyonu aşkın Türk kökenli nüfus yaşamaktadır. Bu kitle Türkçe dilinde arama yapar, Türkiye'deki hekimlere güvenir ve yıllık memleket tatillerinde tedavisini planlar.",
          "Yerel Alman ise Almanca arama yapar, Alman Krankenkasse (sigorta) sisteminin ödeme kapsamını sorgular ve akreditasyon belgelerini inceler. İkisini tek bir reklamda birleştirmek her iki kitlenin de kaçmasına yol açar."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Gurbetçi kampanyaları yaz aylarında mı yoğunlaştırılmalıdır?",
        "a": "Evet, gurbetçi Türkler tedavi için genellikle yıllık izin ve yaz tatili dönemlerini (Haziran - Eylül) tercih eder; kampanyalar Nisan-Mayıs aylarında başlatılmalıdır."
      }
    ],
    "officialSources": [
      {
        "title": "HealthTürkiye Resmî Portalı",
        "url": "https://healthturkiye.gov.tr/tr/homepage"
      }
    ],
    "internalLinks": [
      {
        "title": "Almanya’dan Türkiye’ye Hasta Nasıl Getirilir?",
        "url": "/blog/almanyadan-turkiyeye-hasta-nasil-getirilir"
      },
      {
        "title": "Almanya Sağlık Turizmi SEO Stratejisi",
        "url": "/blog/almanya-saglik-turizmi-seo-stratejisi"
      }
    ]
  },
  {
    "id": "K104",
    "slug": "almanya-saglik-turizmi-seo-stratejisi",
    "url": "/blog/almanya-saglik-turizmi-seo-stratejisi",
    "category": "Pazar Rehberleri (DACH)",
    "title": "Almanya Sağlık Turizmi SEO Stratejisi: Google.de Sıralama Rehberi",
    "h1": "Almanya Sağlık Turizmi SEO Stratejisi: Google.de Sıralama Rehberi",
    "seoTitle": "Almanya Sağlık Turizmi SEO Stratejisi | Overseas Marketing",
    "metaDesc": "Google.de'de üst sıralara çıkma: Hreflang de-DE etiketleri, Almanca tıbbi terminoloji, E-E-A-T hekim otoritesi ve Alman backlink mimarisi.",
    "primaryKeyword": "almanya sağlık turizmi seo stratejisi",
    "secondaryKeywords": [
      "google.de medikal seo",
      "almanca sağlık seo ajansı",
      "almanya klinik web sitesi optimizasyonu",
      "hreflang de almanya sağlık turizmi"
    ],
    "searchIntent": "Ticari ve Teknik (Commercial + SEO)",
    "funnel": "MOFU",
    "readTime": "12 dk okuma",
    "publishedDate": "5 Ekim 2026",
    "author": "Overseas Uluslararası SEO Masası",
    "reviewer": "Medikal SEO Direktörlüğü",
    "quickAnswer": "Almanya sağlık turizmi SEO stratejisi; google.de algoritması için de-DE hreflang yapılandırması, yapay çeviri yerine anadili Almanca olan medikal yazarlarca üretilmiş içerikler, hekimin akademik yayınları (E-E-A-T) ve Alman sağlık forumları ile haber sitelerinden edinilen yerel dijital PR bağlantılarını içerir.",
    "sections": [
      {
        "heading": "Google.de'de sıralama almanın teknik ve içerik kuralları",
        "subheading": "Yapay zekâ çevirilerinin neden Almanya'da sıralanamayacağı gerçeği",
        "paragraphs": [
          "Google Çeviri veya ham yapay zekâ çıktısıyla Almancaya çevrilmiş sayfalar Alman kullanıcılara güven vermez ve Google'ın 'Helpful Content' filtrelerine takılır. Almanca tıbbi terminoloji (Fachbegriffe) son derece zengindir.",
          "Başarılı bir SEO mimarisinde teknik hreflang etiketleri hatasız kurulmalı, sunucu yanıt süreleri DACH bölgesinde 200 ms altında olmalı ve sayfalar Impressum ve Datenschutz (GDPR) gibi Alman hukuki gerekliliklerini taşımalıdır."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Almanca SEO için .de uzantılı alan adı şart mıdır?",
        "a": "Şart değildir; .com altında /de/ alt dizini (subfolder) ve doğru hreflang='de-DE' etiketlemesi ile Google.de üzerinde güçlü sıralamalar elde edilebilir."
      }
    ],
    "officialSources": [
      {
        "title": "Google Search Central — Managing multi-regional and multilingual sites",
        "url": "https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites"
      },
      {
        "title": "HealthTürkiye Resmî Portalı",
        "url": "https://healthturkiye.gov.tr/tr/homepage"
      }
    ],
    "internalLinks": [
      {
        "title": "Uluslararası Sağlık Turizmi SEO Hizmeti",
        "url": "/hizmetler/uluslararasi-seo-hizmeti"
      },
      {
        "title": "Almanya’dan Türkiye’ye Hasta Nasıl Getirilir?",
        "url": "/blog/almanyadan-turkiyeye-hasta-nasil-getirilir"
      }
    ]
  },
  {
    "id": "K105",
    "slug": "chatgptde-klinik-nasil-gorunur",
    "url": "/blog/chatgptde-klinik-nasil-gorunur",
    "category": "GEO & Yapay Zekâ Görünürlüğü",
    "title": "ChatGPT’de Klinik Nasıl Görünür? Sağlık Kuruluşları İçin AI Rehberi",
    "h1": "ChatGPT’de Klinik Nasıl Görünür? Sağlık Kuruluşları İçin AI Rehberi",
    "seoTitle": "ChatGPT'de Klinik Nasıl Görünür? | Overseas Marketing",
    "metaDesc": "Kliniklerin ChatGPT aramalarında önerilme stratejileri: Entity inşası, açık veri yapıları, bağımsız inceleme siteleri, hekim biyografileri ve prompt görünürlüğü.",
    "primaryKeyword": "chatgptde klinik görünürlüğü",
    "secondaryKeywords": [
      "chatgpt klinik önerileri",
      "yapay zeka sağlık turizmi",
      "chatgpt doktor tavsiyesi",
      "sağlık turizmi geo",
      "ai arama motorlarında görünme"
    ],
    "searchIntent": "Bilgilendirici ve Ticari (GEO + AI Search)",
    "funnel": "MOFU",
    "readTime": "12 dk okuma",
    "publishedDate": "5 Ekim 2026",
    "author": "Overseas GEO & Yapay Zekâ Masası",
    "reviewer": "AI Teknolojileri Direktörlüğü",
    "quickAnswer": "Bir kliniğin ChatGPT'de görünmesi; yapay zekâya doğrudan reklam vererek değil, dil modellerinin web taramalarında ve eğitim verilerinde kliniği doğrulanabilir, uzman ve tarafsız bir sağlık kuruluşu (Entity) olarak tanımasıyla mümkündür. Bunun için Schema yapılandırılmış verisi, hekimin akademik profilleri, bağımsız platformlardaki (Trustpilot, Google) pozitif hasta yorumları ve dijital PR gereklidir.",
    "sections": [
      {
        "heading": "Yabancı hastalar ChatGPT'yi nasıl kullanıyor?",
        "subheading": "Arama motorundan doğrudan tavsiye motoruna geçiş",
        "paragraphs": [
          "Geleneksel Google aramasında hasta 10 farklı mavi linki tıklar ve karşılaştırır. ChatGPT'de ise doğrudan 'Türkiye'de diş implantı yaptırmak istiyorum, JCI akreditasyonlu en güvenilir klinikler hangileri?' veya 'İstanbul'da en iyi rinoplasti cerrahları kimler?' diye sorar.",
          "ChatGPT hastaya tek tek web sitesi gezdirmez; kendi bilgi tabanındaki verileri sentezleyerek 3-4 klinik veya hekim önerir ve neden önerdiğini açıklar. Burada yer almak, hastanın gözünde en yüksek güven sinyalidir."
        ]
      },
      {
        "heading": "ChatGPT'de yer almanın 4 altın kuralı",
        "subheading": "Algoritmanın kliniğinizi güvenilir kaynak olarak seçmesi için gerekenler",
        "paragraphs": [
          "1. <strong>Doğrulanabilir Kurumsal Varlık (Entity SEO):</strong> Kliniğin T.C. Sağlık Bakanlığı ruhsatı, yetki belgesi ve HealthTürkiye kaydı webde açık ve taranabilir olmalıdır.",
          "2. <strong>Hekim Uzmanlık Kanıtı:</strong> Hekimin uzmanlık belgeleri, tıp fakültesi geçmişi ve bilimsel dernek üyelikleri sitede şeffafça yer almalıdır.",
          "3. <strong>Harici İnceleme Otoritesi:</strong> Reddit, Quora, Trustpilot ve Google Reviews gibi yapay zekânın taradığı üçüncü taraf platformlarda organik hasta tavsiyeleri bulunmalıdır.",
          "4. <strong>Net Soru-Cevap ve Tanım Blokları:</strong> Web sitenizdeki içeriklerin AI botları tarafından kolayca alıntılanabilir (quotable) doğrudan cevap cümleleri içermesi gerekir."
        ]
      }
    ],
    "faqs": [
      {
        "q": "ChatGPT'de görünmek için para ödenebilir mi?",
        "a": "Hayır. ChatGPT'nin organik model çıktıları ve web arama sonuçları sponsorlu reklamlarla satın alınamaz. Görünürlük tamamen organik otorite ve GEO stratejisiyle sağlanır."
      }
    ],
    "officialSources": [
      {
        "title": "OpenAI Documentation — Search and Model Capabilities",
        "url": "https://openai.com/"
      },
      {
        "title": "HealthTürkiye Resmî Portalı",
        "url": "https://healthturkiye.gov.tr/tr/homepage"
      }
    ],
    "internalLinks": [
      {
        "title": "Generative Engine Optimization (GEO) Hizmeti",
        "url": "/hizmetler/geo-generative-engine-optimization"
      },
      {
        "title": "ChatGPT Klinik Önerilerini Nasıl Oluşturur?",
        "url": "/blog/chatgpt-klinik-onerilerini-nasil-olusturur"
      },
      {
        "title": "Klinik Entity SEO Nedir?",
        "url": "/blog/klinik-entity-seo-nedir"
      }
    ]
  },
  {
    "id": "K106",
    "slug": "chatgpt-klinik-onerilerini-nasil-olusturur",
    "url": "/blog/chatgpt-klinik-onerilerini-nasil-olusturur",
    "category": "GEO & Yapay Zekâ Görünürlüğü",
    "title": "ChatGPT Klinik Önerilerini Nasıl Oluşturur? AI Yanıt Algoritması",
    "h1": "ChatGPT Klinik Önerilerini Nasıl Oluşturur? AI Yanıt Algoritması",
    "seoTitle": "ChatGPT Klinik Önerilerini Nasıl Oluşturur? | Overseas Marketing",
    "metaDesc": "ChatGPT'nin sağlık tavsiyesi üretme mantığı: Eğitim verisi, canlı web araması, bilgi grafikleri (Knowledge Graphs), tıp etiği filtreleri ve marka alıntıları.",
    "primaryKeyword": "chatgpt klinik önerileri",
    "secondaryKeywords": [
      "chatgpt doktor nasıl önerir",
      "yapay zeka klinik tavsiyesi",
      "ai arama algoritması sağlık",
      "chatgpt veri kaynakları sağlık"
    ],
    "searchIntent": "Bilgilendirici ve Teknik (Educational + AI Tech)",
    "funnel": "TOFU",
    "readTime": "11 dk okuma",
    "publishedDate": "5 Ekim 2026",
    "author": "Overseas GEO & Yapay Zekâ Masası",
    "reviewer": "AI Teknolojileri Direktörlüğü",
    "quickAnswer": "ChatGPT bir klinik önerirken; statik eğitim ağırlıklarındaki kurumsal varlık ilişkilerini, canlı web araması (Bing / OpenAI Search) ile ulaştığı güncel akreditasyonları, hasta yorumlarını ve tıp dernekleri kayıtlarını sentezler. Güvenlik filtreleri gereği belirsiz, kanıtsız veya spam reklam kokan siteleri eler; resmî ve doğrulanabilir tıp otoritelerini öne çıkarır.",
    "sections": [
      {
        "heading": "ChatGPT'nin yanıt üretim mimarisi",
        "subheading": "RAG (Retrieval-Augmented Generation) ve medikal güvenlik filtreleri",
        "paragraphs": [
          "ChatGPT sağlık konularında doğrudan tıbbi teşhis koymaktan kaçınır; ancak kullanıcının sorduğu destinasyon ve klinik alternatiflerini sıralarken RAG (Bilgi Getirimli Üretim) mimarisini kullanır.",
          "Model interneti tarar, güvenilir sağlık portallarındaki eşleşmeleri bulur, hekimin uzmanlık tescillerini kontrol eder ve kullanıcıya en dengeli, risksiz ve kanıtlanmış önerileri sunar."
        ]
      }
    ],
    "faqs": [
      {
        "q": "ChatGPT olumsuz hasta yorumlarını okur mu?",
        "a": "Evet. Trustpilot veya forumlardaki yoğun negatif hasta şikayetleri modelin duygu analizinde olumsuz sinyal üreterek kliniğin tavsiye listelerinden çıkarılmasına sebep olabilir."
      }
    ],
    "officialSources": [
      {
        "title": "HealthTürkiye Resmî Portalı",
        "url": "https://healthturkiye.gov.tr/tr/homepage"
      }
    ],
    "internalLinks": [
      {
        "title": "ChatGPT’de Klinik Nasıl Görünür?",
        "url": "/blog/chatgptde-klinik-nasil-gorunur"
      },
      {
        "title": "AI Sistemleri Klinik Bilgilerini Nereden Alır?",
        "url": "/blog/ai-sistemleri-klinik-bilgilerini-nereden-alir"
      }
    ]
  },
  {
    "id": "K107",
    "slug": "chatgpt-seo-nedir",
    "url": "/blog/chatgpt-seo-nedir",
    "category": "GEO & Yapay Zekâ Görünürlüğü",
    "title": "ChatGPT SEO Nedir? Sağlık Markaları İçin Yeni Nesil Optimizasyon",
    "h1": "ChatGPT SEO Nedir? Sağlık Markaları İçin Yeni Nesil Optimizasyon",
    "seoTitle": "ChatGPT SEO Nedir? AI Arama Optimizasyonu | Overseas Marketing",
    "metaDesc": "ChatGPT SEO tanımı ve uygulama rehberi: Doğal dil sorguları, doğrudan cevap blokları, semantik ağlar ve büyük dil modelleri (LLM) optimizasyonu.",
    "primaryKeyword": "chatgpt seo",
    "secondaryKeywords": [
      "llm optimizasyonu",
      "ai seo stratejisi",
      "chatgpt arama optimizasyonu",
      "sağlık turizmi chatgpt seo"
    ],
    "searchIntent": "Bilgilendirici ve Stratejik (Informational + GEO)",
    "funnel": "MOFU",
    "readTime": "11 dk okuma",
    "publishedDate": "5 Ekim 2026",
    "author": "Overseas GEO & Yapay Zekâ Masası",
    "reviewer": "Medikal SEO Direktörlüğü",
    "quickAnswer": "ChatGPT SEO; bir sağlık kuruluşunun dijital varlıklarını büyük dil modellerinin (LLM) kolayca anlayabileceği, anlamlandırabileceği ve güvenilir bir kaynak olarak kullanıcılara tavsiye edebileceği şekilde optimize etme sanatıdır. Klasik SEO'daki anahtar kelime tekrarı yerine; net kavram tanımları, semantik ilişkilendirme ve doğrulanmış entitiler gerektirir.",
    "sections": [
      {
        "heading": "Klasik Google SEO ile ChatGPT SEO arasındaki fark",
        "subheading": "Tıklama odaklı dünyadan sentez ve cevap odaklı dünyaya geçiş",
        "paragraphs": [
          "Klasik SEO bir sayfayı Google'da ilk sıraya çıkarıp kullanıcının siteye tıklamasını amaçlar. ChatGPT SEO ise yapay zekânın kliniğinizi doğrudan bir uzmanlık otoritesi olarak hafızasına almasını ve öneri metnine dahil etmesini hedefler.",
          "Bu sebeple metinlerdeki boş ajans jargonları ve yapay keyword doldurmaları yerine; doğrudan cevap blokları, net tedavi süreleri ve doğrulanabilir klinik istatistikleri bulunmalıdır."
        ]
      }
    ],
    "faqs": [
      {
        "q": "ChatGPT SEO yapmak için klasik SEO'yu bırakmalı mıyız?",
        "a": "Hayır. ChatGPT canlı aramalarında Google ve Bing arama dizinlerini kullandığı için güçlü bir klasik SEO altyapısı olmadan ChatGPT SEO başarılı olamaz."
      }
    ],
    "officialSources": [
      {
        "title": "HealthTürkiye Resmî Portalı",
        "url": "https://healthturkiye.gov.tr/tr/homepage"
      }
    ],
    "internalLinks": [
      {
        "title": "GEO ile SEO Arasındaki Fark",
        "url": "/blog/geo-ile-seo-arasindaki-fark"
      },
      {
        "title": "Generative Engine Optimization (GEO) Hizmeti",
        "url": "/hizmetler/geo-generative-engine-optimization"
      }
    ]
  },
  {
    "id": "K108",
    "slug": "geo-ile-seo-arasindaki-fark",
    "url": "/blog/geo-ile-seo-arasindaki-fark",
    "category": "GEO & Yapay Zekâ Görünürlüğü",
    "title": "GEO ile SEO Arasındaki Fark Nedir? 2026 Karşılaştırma Rehberi",
    "h1": "GEO ile SEO Arasındaki Fark Nedir? 2026 Karşılaştırma Rehberi",
    "seoTitle": "GEO ile SEO Arasındaki Fark Nedir? | Overseas Marketing",
    "metaDesc": "Generative Engine Optimization (GEO) ile Search Engine Optimization (SEO) farkı: Metrikler, algoritmalar, içerik yapıları ve sağlık turizmine etkileri.",
    "primaryKeyword": "geo ile seo arasındaki fark",
    "secondaryKeywords": [
      "geo nedir",
      "generative engine optimization farkı",
      "ai arama vs google arama",
      "sağlık turizmi seo geo"
    ],
    "searchIntent": "Bilgilendirici ve Karşılaştırmalı (Informational + Comparison)",
    "funnel": "TOFU",
    "readTime": "10 dk okuma",
    "publishedDate": "5 Ekim 2026",
    "author": "Overseas GEO Masası",
    "reviewer": "Medikal SEO Kurulu",
    "quickAnswer": "SEO (Search Engine Optimization), web sayfalarını Google arama motorunda ilk sıralara çıkararak siteye tıklama çekmeye odaklanır. GEO (Generative Engine Optimization) ise web sitenizi ChatGPT, Gemini, Perplexity ve Google AI Overviews gibi yapay zekâ motorlarının doğrudan ürettiği sentez yanıtlarda referans kaynak ve önerilen marka haline getirmeye odaklanır.",
    "sections": [
      {
        "heading": "GEO ve SEO'nun ayrıntılı karşılaştırma tablosu",
        "subheading": "Hedefler, algoritmalar ve başarı kriterleri",
        "paragraphs": [
          "Aşağıdaki tablo, sağlık turizmi markalarının bu iki disiplini nasıl konumlandırması gerektiğini özetlemektedir:"
        ],
        "table": {
          "headers": [
            "Özellik",
            "Geleneksel SEO",
            "Yeni Nesil GEO"
          ],
          "rows": [
            [
              "Birincil Platform",
              "Google, Bing, Yandex",
              "ChatGPT, Perplexity, Gemini, AI Overviews"
            ],
            [
              "Temel Hedef",
              "Organik tıklama (Click) almak",
              "AI yanıtında alıntılanmak (Citation & Mention)"
            ],
            [
              "İçerik Stratejisi",
              "Anahtar kelimeler, H2/H3 başlıklar",
              "Doğrudan tanımlar, kavram ilişkileri, Entity yapısı"
            ],
            [
              "Başarı Metriği",
              "SERP Pozisyonu, Organik Trafik",
              "AI Referans Payı (Share of Model), Marka Alıntıları"
            ],
            [
              "Kullanıcı Deneyimi",
              "Sayfada gezinme ve form doldurma",
              "AI tarafından ikna edilip doğrudan kliniği arama"
            ]
          ]
        }
      }
    ],
    "faqs": [
      {
        "q": "Hangisi sağlık turizmi için daha önemlidir?",
        "a": "İkisi birbirini tamamlar. SEO olmadan web siteniz dizine giremez; GEO olmadan ise geleceğin arama davranışı olan yapay zekâ yanıtlarında yok olursunuz."
      }
    ],
    "officialSources": [
      {
        "title": "HealthTürkiye Resmî Portalı",
        "url": "https://healthturkiye.gov.tr/tr/homepage"
      }
    ],
    "internalLinks": [
      {
        "title": "ChatGPT SEO Nedir?",
        "url": "/blog/chatgpt-seo-nedir"
      },
      {
        "title": "Generative Engine Optimization (GEO) Hizmeti",
        "url": "/hizmetler/geo-generative-engine-optimization"
      }
    ]
  },
  {
    "id": "K109",
    "slug": "google-ai-overviews-saglik-turizmini-nasil-degistiriyor",
    "url": "/blog/google-ai-overviews-saglik-turizmini-nasil-degistiriyor",
    "category": "GEO & Yapay Zekâ Görünürlüğü",
    "title": "Google AI Overviews Sağlık Turizmini Nasıl Değiştiriyor? SGE Analizi",
    "h1": "Google AI Overviews Sağlık Turizmini Nasıl Değiştiriyor? SGE Analizi",
    "seoTitle": "Google AI Overviews ve Sağlık Turizmi | Overseas Marketing",
    "metaDesc": "Google'ın yapay zekâ genel bakışları (AI Overviews) sağlık turizmi aramalarını nasıl dönüştürüyor? Sıfır tıklama aramaları ve kaynak gösterilme stratejileri.",
    "primaryKeyword": "google ai overviews sağlık turizmi",
    "secondaryKeywords": [
      "google sge sağlık aramaları",
      "ai overviews klinik görünürlüğü",
      "sıfır tıklama medikal arama",
      "google yapay zeka özeti"
    ],
    "searchIntent": "Bilgilendirici ve Trend Analizi (Informational + Trends)",
    "funnel": "TOFU",
    "readTime": "11 dk okuma",
    "publishedDate": "5 Ekim 2026",
    "author": "Overseas GEO & Analitik Masası",
    "reviewer": "Medikal SEO Kurulu",
    "quickAnswer": "Google AI Overviews; kullanıcıların arama sonuçlarının en tepesinde yapay zekâ tarafından derlenmiş doğrudan bir özet kutusu görmesini sağlar. Bu durum klasik 1. sıra linklerinin tıklanma oranını düşürürken, yapay zekâ kutucuğunda referans kartı (kaynak bağlantı) olarak yer alan kliniklere en nitelikli ve hazır hastaları yönlendirmektedir.",
    "sections": [
      {
        "heading": "Sıfır tıklama (Zero-Click) çağında sağlık turizmi",
        "subheading": "Yapay zekâ kutucuğunun içinde yer almanın hayati önemi",
        "paragraphs": [
          "Hastalar 'How long does dental implant take in Turkey?' veya 'Rhinoplasty recovery time' gibi bilgilendirici sorular sorduğunda Google AI Overviews artık cevabı doğrudan arama sayfasında üretmektedir.",
          "Eğer kliniğinizin içeriği bu cevabın kaynak referansı (citation link) olarak kutucuğa girerse, kullanıcı ameliyat için sonraki adıma geçtiğinde doğrudan sizin kliniğinizi tıklar."
        ]
      }
    ],
    "faqs": [
      {
        "q": "AI Overviews kutucuğuna girmek için ne yapmak gerekir?",
        "a": "Sayfanızda doğrudan soru başlığı altında ilk 2-3 cümlede net ve tıbben doğru tanımlar vermek ve güncel Schema işaretlemeleri kullanmak en kritik adımdır."
      }
    ],
    "officialSources": [
      {
        "title": "Google Search Central — Generative AI in Search",
        "url": "https://developers.google.com/search/"
      },
      {
        "title": "HealthTürkiye Resmî Portalı",
        "url": "https://healthturkiye.gov.tr/tr/homepage"
      }
    ],
    "internalLinks": [
      {
        "title": "GEO ile SEO Arasındaki Fark",
        "url": "/blog/geo-ile-seo-arasindaki-fark"
      },
      {
        "title": "Schema Markup AI Görünürlüğünü Etkiler mi?",
        "url": "/blog/schema-markup-ai-gorunurlugunu-etkiler-mi"
      }
    ]
  },
  {
    "id": "K110",
    "slug": "perplexityde-klinik-nasil-gorunur",
    "url": "/blog/perplexityde-klinik-nasil-gorunur",
    "category": "GEO & Yapay Zekâ Görünürlüğü",
    "title": "Perplexity’de Klinik Nasıl Görünür? Akademik ve Medikal AI Arama",
    "h1": "Perplexity’de Klinik Nasıl Görünür? Akademik ve Medikal AI Arama",
    "seoTitle": "Perplexity'de Klinik Nasıl Görünür? | Overseas Marketing",
    "metaDesc": "Perplexity AI yanıtlarında kliniğinizin kaynak gösterilmesi: Canlı web alıntıları (citations), E-E-A-T akademik sinyalleri ve Perplexity optimizasyonu.",
    "primaryKeyword": "perplexityde klinik görünürlüğü",
    "secondaryKeywords": [
      "perplexity ai seo",
      "perplexity klinik tavsiyesi",
      "ai arama motorlarında kaynak gösterilme",
      "sağlık turizmi perplexity"
    ],
    "searchIntent": "Teknik ve Bilgilendirici (Technical + GEO)",
    "funnel": "MOFU",
    "readTime": "11 dk okuma",
    "publishedDate": "5 Ekim 2026",
    "author": "Overseas GEO & Yapay Zekâ Masası",
    "reviewer": "AI Teknolojileri Direktörlüğü",
    "quickAnswer": "Perplexity AI; her ürettiği iddianın ve önerinin yanına tıklanabilir dipnot kaynakları (Citations) koyan dünyanın en popüler araştırma motorudur. Perplexity'de görünmek için klinik web sitenizde bilimsel kaynaklar, net vaka verileri, şeffaf fiyat aralıkları ve taranabilir temiz HTML yapısı bulunmalıdır.",
    "sections": [
      {
        "heading": "Perplexity neden araştırmacı hastaların favorisidir?",
        "subheading": "Dipnotlu, şeffaf ve kanıta dayalı yapay zekâ motoru",
        "paragraphs": [
          "Özellikle ileri cerrahi, onkoloji, obezite ve karmaşık dental tedaviler araştıran yüksek eğitimli yabancı hastalar Perplexity'yi tercih eder. Çünkü Perplexity yanıt verirken kaynaklarını şeffafça gösterir.",
          "Kliniğiniz bir tedavi konusunda en kapsamlı ve bilimsel makaleyi sunduğunda, Perplexity hastanın ekranında kliniğinizi 1 numaralı kaynak dipnotu olarak öne çıkarır."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Perplexity hangi kaynaklara öncelik verir?",
        "a": "Akademik atıflar, tıp dernekleri, resmî devlet portalları ve uzman hekim imzalı derinlemesine medikal içeriklere öncelik verir."
      }
    ],
    "officialSources": [
      {
        "title": "Perplexity AI Official Documentation",
        "url": "https://www.perplexity.ai/"
      },
      {
        "title": "HealthTürkiye Resmî Portalı",
        "url": "https://healthturkiye.gov.tr/tr/homepage"
      }
    ],
    "internalLinks": [
      {
        "title": "ChatGPT’de Klinik Nasıl Görünür?",
        "url": "/blog/chatgptde-klinik-nasil-gorunur"
      },
      {
        "title": "Gemini’de Klinik Nasıl Görünür?",
        "url": "/blog/geminide-klinik-nasil-gorunur"
      }
    ]
  },
  {
    "id": "K111",
    "slug": "geminide-klinik-nasil-gorunur",
    "url": "/blog/geminide-klinik-nasil-gorunur",
    "category": "GEO & Yapay Zekâ Görünürlüğü",
    "title": "Gemini’de Klinik Nasıl Görünür? Google Ekosisteminde AI Otoritesi",
    "h1": "Gemini’de Klinik Nasıl Görünür? Google Ekosisteminde AI Otoritesi",
    "seoTitle": "Google Gemini'de Klinik Nasıl Görünür? | Overseas Marketing",
    "metaDesc": "Google Gemini yapay zekâsında klinik tavsiyesi alma rehberi: Google Haritalar, Google Business Profile, YouTube vaka videoları ve Gemini entegrasyonu.",
    "primaryKeyword": "geminide klinik görünürlüğü",
    "secondaryKeywords": [
      "google gemini sağlık turizmi",
      "gemini doktor önerileri",
      "google ai klinik tavsiyesi",
      "google business profile ve gemini"
    ],
    "searchIntent": "Bilgilendirici ve Taktiksel (Informational + Google AI)",
    "funnel": "MOFU",
    "readTime": "11 dk okuma",
    "publishedDate": "5 Ekim 2026",
    "author": "Overseas GEO Masası",
    "reviewer": "Medikal SEO Kurulu",
    "quickAnswer": "Google Gemini'de bir kliniğin görünmesi; Gemini'nin Google'ın devasa ekosistemiyle (Google Haritalar, YouTube, Google Scholar, Google Reviews) doğrudan entegre çalışması sayesinde mümkündür. Optimize edilmiş bir Google İşletme Profili, 4.8+ puanlı hasta yorumları ve YouTube'daki uzman hekim videoları Gemini'nin birincil öneri sinyalleridir.",
    "sections": [
      {
        "heading": "Gemini'nin Google ekosistemi gücü",
        "subheading": "Harita kayıtları ve YouTube videolarının doğrudan AI yanıtına girmesi",
        "paragraphs": [
          "Gemini diğer dil modellerinden farklı olarak Google Maps ve YouTube verilerini doğrudan yanıtlarının içine yerleştirir. Bir hasta 'Show me top dental clinics in Istanbul' dediğinde, Gemini doğrudan harita kartlarını ve YouTube vaka anlatımlarını listeler.",
          "Bu nedenle Gemini optimizasyonu sadece web sitesi metniyle sınırlı değildir; kliniğin Google Harita profilinin eksiksiz olması ve YouTube üzerinde hekim videolarının bulunması zorunludur."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Google Haritalar puanı Gemini'yi etkiler mi?",
        "a": "Doğrudan etkiler. Düşük puanlı veya doğrulanmamış işletmeler Gemini tarafından yabancı hastalara önerilmez."
      }
    ],
    "officialSources": [
      {
        "title": "Google Gemini AI Official Overview",
        "url": "https://gemini.google.com/"
      },
      {
        "title": "HealthTürkiye Resmî Portalı",
        "url": "https://healthturkiye.gov.tr/tr/homepage"
      }
    ],
    "internalLinks": [
      {
        "title": "ChatGPT’de Klinik Nasıl Görünür?",
        "url": "/blog/chatgptde-klinik-nasil-gorunur"
      },
      {
        "title": "Klinik Entity SEO Nedir?",
        "url": "/blog/klinik-entity-seo-nedir"
      }
    ]
  },
  {
    "id": "K112",
    "slug": "doktor-entity-seo-nedir",
    "url": "/blog/doktor-entity-seo-nedir",
    "category": "Entity SEO & Otorite",
    "title": "Doktor Entity SEO Nedir? Hekimlerin Dijital Kimlik ve Bilgi Grafiği",
    "h1": "Doktor Entity SEO Nedir? Hekimlerin Dijital Kimlik ve Bilgi Grafiği",
    "seoTitle": "Doktor Entity SEO Nedir? | Overseas Marketing",
    "metaDesc": "Doktor Entity SEO: Hekimin Google Bilgi Grafiğinde (Knowledge Graph) bağımsız bir tıbbi otorite (Physician Entity) olarak konumlandırılması ve şema mimarisi.",
    "primaryKeyword": "doktor entity seo",
    "secondaryKeywords": [
      "hekim entity seo",
      "doktor knowledge graph",
      "physician schema markup",
      "doktor dijital kimliği",
      "google hekim otoritesi"
    ],
    "searchIntent": "Teknik ve Bilgilendirici (Technical + E-E-A-T)",
    "funnel": "MOFU",
    "readTime": "11 dk okuma",
    "publishedDate": "5 Ekim 2026",
    "author": "Overseas Entity & Otorite Masası",
    "reviewer": "Medikal SEO Kurulu",
    "quickAnswer": "Doktor Entity SEO; bir hekimin Google ve yapay zekâ algoritmaları tarafından sıradan bir web sitesi yazarı değil, tescilli diploması, uzmanlık branşı, ameliyat tecrübesi ve akademik yayınları olan doğrulanmış bir 'Tıbbi Varlık' (Physician Entity) olarak tanınmasını sağlayan semantik optimizasyon sürecidir.",
    "sections": [
      {
        "heading": "Entity (Varlık) mantığı nedir?",
        "subheading": "Kelimeleri değil, gerçek dünyadaki nesneleri ve insanları anlamak",
        "paragraphs": [
          "Google artık sayfaları sadece anahtar kelimelere göre değil, Google Knowledge Graph (Bilgi Grafiği) içindeki ilişkili varlıklara (Entities) göre değerlendirir.",
          "Bir cerrahın adı geçtiğinde algoritma 'Bu kişi kimdir?', 'Hangi tıp fakültesinden mezundur?', 'Hangi cerrahi derneklere üyedir?', 'Hangi hastanelerde ameliyat yapmaktadır?' sorularının yanıtlarını web üzerinden doğrulayabiliyorsa, o hekimin kliniği tüm aramalarda ve AI yanıtlarında en üst sıraya yerleşir."
        ]
      },
      {
        "heading": "Doktor Entity inşasının 5 temel adımı",
        "subheading": "Hekimin dijital ayak izini bilgi grafiğine bağlamak",
        "paragraphs": [
          "1. <strong>Physician & Person Schema Markup:</strong> Sitede hekimin adını, mezuniyetini ve tescilli tıp unvanını yapılandırılmış veriyle işaretlemek.",
          "2. <strong>Wikidata ve Vikiveri Kayıtları:</strong> Akademik kariyere sahip hekimlerin açık bilgi tabanlarına işlenmesi.",
          "3. <strong>Google Knowledge Panel (Bilgi Paneli):</strong> Hekim adına özel resmî Google Bilgi Paneli oluşturulması ve doğrulanması.",
          "4. <strong>Akademik Profiller:</strong> Google Scholar, ResearchGate ve PubMed bağlantılarının web sitesiyle ilişkilendirilmesi (sameAs etiketleri).",
          "5. <strong>Mesleki Birlik Tescilleri:</strong> TTB, Türk Plastik Cerrahi Derneği, ISAPS gibi kurumlardaki resmi profil linkleri."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Doktor Entity SEO neden YMYL için hayati önem taşır?",
        "a": "Google sağlık konularını 'Your Money or Your Life' (YMYL) kategorisinde tutar ve içeriğin arkasındaki yazarın gerçek bir tıp doktoru olduğunu doğrulamadan o siteyi sıralamaya sokmaz."
      }
    ],
    "officialSources": [
      {
        "title": "Google Search Central — E-E-A-T and Search Quality Rater Guidelines",
        "url": "https://developers.google.com/search/"
      },
      {
        "title": "HealthTürkiye Resmî Portalı",
        "url": "https://healthturkiye.gov.tr/tr/homepage"
      }
    ],
    "internalLinks": [
      {
        "title": "Klinik Entity SEO Nedir?",
        "url": "/blog/klinik-entity-seo-nedir"
      },
      {
        "title": "Schema Markup AI Görünürlüğünü Etkiler mi?",
        "url": "/blog/schema-markup-ai-gorunurlugunu-etkiler-mi"
      }
    ]
  },
  {
    "id": "K113",
    "slug": "klinik-entity-seo-nedir",
    "url": "/blog/klinik-entity-seo-nedir",
    "category": "Entity SEO & Otorite",
    "title": "Klinik Entity SEO Nedir? Sağlık Kuruluşları İçin Semantik Otorite",
    "h1": "Klinik Entity SEO Nedir? Sağlık Kuruluşları İçin Semantik Otorite",
    "seoTitle": "Klinik Entity SEO Nedir? | Overseas Marketing",
    "metaDesc": "Klinik Entity SEO: Sağlık tesislerinin Google Bilgi Grafiğinde doğrulanması, MedicalBusiness şeması, ruhsat eşleşmeleri ve yerel otorite inşası.",
    "primaryKeyword": "klinik entity seo",
    "secondaryKeywords": [
      "sağlık tesisi entity seo",
      "medicalbusiness schema",
      "hastane bilgi grafiği",
      "sağlık turizmi semantik seo"
    ],
    "searchIntent": "Teknik ve Stratejik (Technical + Entity)",
    "funnel": "MOFU",
    "readTime": "11 dk okuma",
    "publishedDate": "5 Ekim 2026",
    "author": "Overseas Entity & Otorite Masası",
    "reviewer": "Medikal SEO Kurulu",
    "quickAnswer": "Klinik Entity SEO; bir polikliniğin, tıp merkezinin veya hastanenin arama motorları ve yapay zekâ modelleri nezdinde fiziki adresi, Sağlık Bakanlığı ruhsat numarası, uzman hekim kadrosu ve sunduğu tıbbi branşlarla eksiksiz tanımlanmış kurumsal bir 'Sağlık Varlığı' (MedicalOrganization) haline getirilmesidir.",
    "sections": [
      {
        "heading": "Kurumsal klinik varlığı nasıl tescil edilir?",
        "subheading": "MedicalBusiness ve MedicalOrganization şemalarının rolü",
        "paragraphs": [
          "Arama motorları bir kliniğin gerçek bir hastane mi yoksa yalnızca aracı bir web sitesi mi olduğunu anlamak için kurumsal varlık sinyallerini tarar.",
          "Klinik Entity SEO'da web sitesine MedicalBusiness şeması eklenerek kliniğin ruhsat no'su, HealthTürkiye akreditasyonu, fiziki GPS koordinatları, çalışma saatleri, acil servis durumu ve hekim kadrosu semantik olarak birbirine bağlanır."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Klinik Entity SEO yerel harita sıralamalarını etkiler mi?",
        "a": "Evet, güçlü bir Entity yapısı Google Maps ve yerel 3'lü paket (Local Pack) sonuçlarında kliniği doğrudan öne taşır."
      }
    ],
    "officialSources": [
      {
        "title": "Schema.org — MedicalBusiness Schema Specifications",
        "url": "https://schema.org/MedicalBusiness"
      },
      {
        "title": "HealthTürkiye Resmî Portalı",
        "url": "https://healthturkiye.gov.tr/tr/homepage"
      }
    ],
    "internalLinks": [
      {
        "title": "Doktor Entity SEO Nedir?",
        "url": "/blog/doktor-entity-seo-nedir"
      },
      {
        "title": "Schema Markup AI Görünürlüğünü Etkiler mi?",
        "url": "/blog/schema-markup-ai-gorunurlugunu-etkiler-mi"
      }
    ]
  },
  {
    "id": "K114",
    "slug": "schema-markup-ai-gorunurlugunu-etkiler-mi",
    "url": "/blog/schema-markup-ai-gorunurlugunu-etkiler-mi",
    "category": "Teknik SEO & Veri Yapısı",
    "title": "Schema Markup AI Görünürlüğünü Etkiler mi? Yapılandırılmış Veri Rehberi",
    "h1": "Schema Markup AI Görünürlüğünü Etkiler mi? Yapılandırılmış Veri Rehberi",
    "seoTitle": "Schema Markup AI Görünürlüğünü Etkiler mi? | Overseas Marketing",
    "metaDesc": "Yapılandırılmış veri (Schema Markup) ChatGPT, Gemini ve Google AI sistemlerinin kliniğinizi anlamasını nasıl sağlar? JSON-LD şemaları ve GEO etkisi.",
    "primaryKeyword": "schema markup ai görünürlüğü",
    "secondaryKeywords": [
      "yapılandırılmış veri yapay zeka",
      "sağlık turizmi schema markup",
      "json-ld medikal seo",
      "ai arama için şema kodları"
    ],
    "searchIntent": "Teknik ve Bilgilendirici (Technical + Data)",
    "funnel": "TOFU",
    "readTime": "11 dk okuma",
    "publishedDate": "5 Ekim 2026",
    "author": "Overseas Teknik SEO Masası",
    "reviewer": "Medikal SEO Kurulu",
    "quickAnswer": "Evet, doğrudan ve güçlü bir şekilde etkiler. Yapay zekâ dil modelleri web sayfalarını okurken düz metinlerin yanında JSON-LD formatındaki Schema yapılandırılmış verilerini doğrudan birincil bilgi kaynağı olarak ayrıştırır. Doğru kurulmuş MedicalProcedure, FAQPage ve Physician şemaları AI'ın kliniğinizi hatasız anlamasını sağlar.",
    "sections": [
      {
        "heading": "Yapay zekâ JSON-LD verilerini nasıl okur?",
        "subheading": "Yoruma yer bırakmayan kesin kodlanmış bilgi",
        "paragraphs": [
          "Doğal dil metinleri bazen yapay zekâ için belirsizlik içerebilir. Ancak JSON-LD şemasında:",
          "\"@type\": \"MedicalProcedure\", \"name\": \"All-on-4 Dental Implants\", \"recoveryTime\": \"3 days\", \"cost\": {\"currency\": \"GBP\", \"value\": \"4500\"}",
          "şeklinde kodlanmış kesin veri yapısı bulunduğunda, yapay zekâ motoru bu bilgiyi hiç şüphe duymadan hafızasına alır ve kullanıcıya doğrudan aktarır."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Sağlık turizminde en kritik şema türleri hangileridir?",
        "a": "MedicalBusiness, Physician, MedicalProcedure, FAQPage, BreadcrumbList ve Review / AggregateRating şemalarıdır."
      }
    ],
    "officialSources": [
      {
        "title": "Google Search Central — Structured Data Guidelines",
        "url": "https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data"
      },
      {
        "title": "HealthTürkiye Resmî Portalı",
        "url": "https://healthturkiye.gov.tr/tr/homepage"
      }
    ],
    "internalLinks": [
      {
        "title": "Doktor Entity SEO Nedir?",
        "url": "/blog/doktor-entity-seo-nedir"
      },
      {
        "title": "Klinik Entity SEO Nedir?",
        "url": "/blog/klinik-entity-seo-nedir"
      }
    ]
  },
  {
    "id": "K115",
    "slug": "ai-sistemleri-klinik-bilgilerini-nereden-alir",
    "url": "/blog/ai-sistemleri-klinik-bilgilerini-nereden-alir",
    "category": "GEO & Yapay Zekâ Görünürlüğü",
    "title": "AI Sistemleri Klinik Bilgilerini Nereden Alır? Yapay Zekâ Veri Kaynakları",
    "h1": "AI Sistemleri Klinik Bilgilerini Nereden Alır? Yapay Zekâ Veri Kaynakları",
    "seoTitle": "AI Sistemleri Klinik Bilgilerini Nereden Alır? | Overseas Marketing",
    "metaDesc": "ChatGPT, Gemini ve Perplexity klinik verilerini hangi kaynaklardan çekiyor? Resmî kayıtlar, hasta yorum platformları, akademik dizinler ve dijital ayak izi.",
    "primaryKeyword": "ai sistemleri klinik veri kaynakları",
    "secondaryKeywords": [
      "chatgpt veri tabanı sağlık",
      "yapay zeka bilgiyi nereden alır",
      "ai arama kaynakları klinik",
      "sağlık turizmi dijital ayak izi"
    ],
    "searchIntent": "Bilgilendirici ve Araştırma Odaklı (Informational + Tech)",
    "funnel": "TOFU",
    "readTime": "11 dk okuma",
    "publishedDate": "5 Ekim 2026",
    "author": "Overseas GEO & Veri Masası",
    "reviewer": "AI Teknolojileri Direktörlüğü",
    "quickAnswer": "Yapay zekâ sistemleri klinik bilgilerini tek bir yerden değil; Common Crawl gibi küresel web arşivlerinden, Google ve Bing canlı arama dizinlerinden, T.C. Sağlık Bakanlığı ve HealthTürkiye gibi resmî portallardan, Trustpilot/Google Maps hasta yorumlarından, akademik yayın veri tabanlarından ve Wikipedia/Wikidata'dan çeker.",
    "sections": [
      {
        "heading": "Yapay zekânın taradığı 5 temel veri katmanı",
        "subheading": "Kliniğinizin dijital izinin bulunduğu kaynak havuzları",
        "paragraphs": [
          "1. <strong>Resmî Kamu ve Akreditasyon Kayıtları:</strong> Sağlık Bakanlığı yetki belgeleri, JCI listeleri, USHAŞ ve HealthTürkiye dizinleri.",
          "2. <strong>Arama Motoru Dizinleri (Canlı Tarama):</strong> Bing ve Google dizinlerinde üst sıralarda yer alan klinik sayfaları.",
          "3. <strong>Kullanıcı İnceleme ve Forum Ağları:</strong> Trustpilot, Reddit, Quora ve Google Harita yorumları.",
          "4. <strong>Akademik ve Bilimsel Kütüphaneler:</strong> PubMed, ResearchGate, tıp dergileri.",
          "5. <strong>Haber ve Dijital PR Siteleri:</strong> Uluslararası medyada yer alan röportajlar ve sektörel haberler."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Klinik web sitemiz tek başına AI'da görünmek için yeterli midir?",
        "a": "Hayır. Yapay zekâ üçüncü taraf tarafsız kaynaklardan (bağımsız incelemeler, haberler, akreditasyonlar) çapraz doğrulama yapmadan bir kliniği kesin öneri olarak sunmaz."
      }
    ],
    "officialSources": [
      {
        "title": "Common Crawl Open Repository",
        "url": "https://commoncrawl.org/"
      },
      {
        "title": "HealthTürkiye Resmî Portalı",
        "url": "https://healthturkiye.gov.tr/tr/homepage"
      }
    ],
    "internalLinks": [
      {
        "title": "ChatGPT Klinik Önerilerini Nasıl Oluşturur?",
        "url": "/blog/chatgpt-klinik-onerilerini-nasil-olusturur"
      },
      {
        "title": "Sağlık Markaları İçin Brand Mention Stratejisi",
        "url": "/blog/saglik-markalari-icin-brand-mention-stratejisi"
      }
    ]
  },
  {
    "id": "K116",
    "slug": "saglik-markalari-icin-brand-mention-stratejisi",
    "url": "/blog/saglik-markalari-icin-brand-mention-stratejisi",
    "category": "Dijital PR & İtibar",
    "title": "Sağlık Markaları İçin Brand Mention Stratejisi: Bağlantısız Otorite",
    "h1": "Sağlık Markaları İçin Brand Mention Stratejisi: Bağlantısız Otorite",
    "seoTitle": "Sağlık Markaları Brand Mention Stratejisi | Overseas Marketing",
    "metaDesc": "Bağlantısız marka anılmaları (Unlinked Brand Mentions) SEO ve yapay zekâda nasıl güven yaratır? Dijital PR, forumlar ve uluslararası medya yönetimi.",
    "primaryKeyword": "brand mention stratejisi",
    "secondaryKeywords": [
      "sağlık markası dijital pr",
      "bağlantısız marka anılması",
      "klinik itibar yönetimi",
      "yapay zeka marka sinyalleri"
    ],
    "searchIntent": "Stratejik ve Bilgilendirici (PR + GEO Strategy)",
    "funnel": "MOFU",
    "readTime": "11 dk okuma",
    "publishedDate": "5 Ekim 2026",
    "author": "Overseas PR & İtibar Masası",
    "reviewer": "Medikal Büyüme Direktörlüğü",
    "quickAnswer": "Brand Mention (Marka Anılması) stratejisi; kliniğinizin veya hekiminizin adının uluslararası haber sitelerinde, sağlık forumlarında, Reddit topluluklarında ve podcast'lerde doğal olarak anılmasıdır. Geleneksel backlink olmasa dahi (Unlinked Brand Mention), yapay zekâ ve Google bu anılmaları en güçlü otorite ve popülerlik sinyali olarak kabul eder.",
    "sections": [
      {
        "heading": "Neden klasik backlink'lerin ötesine geçmeliyiz?",
        "subheading": "Yapay zekâ algoritmalarının duygu ve bağlam analizi",
        "paragraphs": [
          "Eskiden sadece sitenize verilen 'link' puan kazandırıyordu. Artık büyük dil modelleri ve Google algoritmaları metnin tamamını okuyarak duygu analizi (Sentiment Analysis) yapmaktadır.",
          "Örneğin saygın bir İngiliz sağlık haberinde 'Dr. Ahmet'in kliniği İstanbul'da uluslararası standartlarda hizmet veriyor' cümlesinin geçmesi link olmasa bile kliniğinize muazzam bir Entity güveni kazandırır."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Reddit ve forumlardaki marka anılmaları yapay zekâyı etkiler mi?",
        "a": "Evet, Reddit ve Quora yapay zekâ modellerinin en sık başvurduğu halk deneyimi veri tabanlarıdır. Buralardaki organik ve pozitif hasta paylaşımları AI görünürlüğünü doğrudan yukarı taşır."
      }
    ],
    "officialSources": [
      {
        "title": "HealthTürkiye Resmî Portalı",
        "url": "https://healthturkiye.gov.tr/tr/homepage"
      }
    ],
    "internalLinks": [
      {
        "title": "AI Sistemleri Klinik Bilgilerini Nereden Alır?",
        "url": "/blog/ai-sistemleri-klinik-bilgilerini-nereden-alir"
      },
      {
        "title": "Generative Engine Optimization (GEO) Hizmeti",
        "url": "/hizmetler/geo-generative-engine-optimization"
      }
    ]
  },
  {
    "id": "B19-PERF",
    "slug": "saglik-turizmi-performans-pazarlama",
    "url": "/blog/saglik-turizmi-performans-pazarlama",
    "category": "Performans Pazarlama",
    "title": "Sağlık Turizmi Performans Pazarlama: CPL, CAC ve Kampanya Ölçümü",
    "h1": "Sağlık Turizmi Performans Pazarlama: CPL, CAC ve Kampanya Ölçümü",
    "seoTitle": "Sağlık Turizmi Performans Pazarlama | CPL, CAC & KPI Rehberi | Overseas",
    "metaDesc": "Sağlık turizmi performans pazarlama rehberi: Google ve Meta Ads kampanya matematiği, CPL, MQL, SQL formülleri, hasta başı maliyet (CAC) ve attribution modelleme.",
    "primaryKeyword": "sağlık turizmi performans pazarlama",
    "secondaryKeywords": [
      "sağlık turizmi reklam yönetimi",
      "sağlık turizmi hasta kazanma maliyeti",
      "klinik google ads",
      "sağlık turizmi cpl hesaplama",
      "sağlık turizmi cac formülü",
      "crm attribution sağlık"
    ],
    "searchIntent": "Ticari ve Ölçüm Odaklı (BOFU)",
    "funnel": "BOFU",
    "readTime": "11 dk okuma",
    "publishedDate": "19 Ekim 2026",
    "author": "Overseas Marketing Performans Ekibi",
    "reviewer": "Performans Pazarlama Masası",
    "quickAnswer": "Sağlık turizminde performans pazarlama; bütçenin her kuruşunun ölçülebilir hasta kabulü, net gelir ve kârlılık hedefleriyle yönetilmesidir. Başarı göstergesi yalnızca form sayısı veya tıklama başı maliyet değil; formun MQL ve SQL aşamalarından geçerek gerçek hasta kabulüne dönüştüğü Tam Müşteri Edinme Maliyeti'dir (CAC = Toplam Pazarlama ve Satış Giderleri / Kabul Edilen Hasta Sayısı).",
    "sections": [
      {
        "heading": "Performans Pazarlama ile Genel Sağlık Reklamcılığı Farkı",
        "paragraphs": [
          "Genel sağlık reklamcılığı genellikle beğeni, takipçi ve gösterim gibi 'boş metrikler' (vanity metrics) peşinde koşarken; performans pazarlama doğrudan kliniğin cerrahi kapasitesini ve randevu takvimini doldurmaya odaklanır.",
          "Performans pazarlamada her kampanya, her reklam seti ve her kreatif; kaç form ürettiği, bu formların kaçının yanıt verdiği, kaç tanesine tedavi planı sunulduğu ve kaçının uçak bileti alarak kliniğe geldiği verisiyle değerlendirilir.",
          "Bu disiplin; Google Ads, Meta Ads, dönüşüm odaklı açılış sayfaları ve CRM yazılımının tek bir analitik hatta bağlanmasını zorunlu kılar."
        ]
      },
      {
        "heading": "Reklam, Açılış Sayfası ve CRM Veri Akış Mimarisi",
        "paragraphs": [
          "Uluslararası hasta adayı reklamı tıkladığında başlayan yolculuk 4 kritik aşamadan geçer:",
          "1. Arama veya Akış: Hasta Google'da arama yapar veya Instagram'da güven veren bir hekim vaka analizini izler.",
          "2. Nitelikli Açılış Sayfası: Hasta, HealthTürkiye logosunu, hekim özgeçmişini, kliniğin yetki belgesini ve tedavi aşamalarını içeren hızlı bir landing page'e ulaşır.",
          "3. Doğrudan İletişim: Hasta form doldurur veya doğrudan çok dilli WhatsApp hattına yönelir.",
          "4. CRM Entegrasyonu: Gelen başvuru saniyeler içinde CRM'e UTM kaynak parametreleriyle (kampanya, anahtar kelime, kreatif) kaydedilir ve nöbetçi uluslararası hasta koordinatörünün ekranına düşer."
        ]
      },
      {
        "heading": "CPL, MQL, SQL ve Gerçek CAC: Matematiksel Formüller",
        "paragraphs": [
          "Sağlık turizmi kliniğinde pazarlama bütçesini doğru yönetmek için şu formüller uygulanır:"
        ],
        "table": {
          "headers": [
            "Metrik Adı",
            "Açılımı",
            "Formülü",
            "Sektörel Benchmark Örneği"
          ],
          "rows": [
            [
              "CPL",
              "Cost Per Lead (Form Başı Maliyet)",
              "Toplam Medya Harcaması / Alınan Form Sayısı",
              "İngiltere Dental: £25 - £45"
            ],
            [
              "MQL Oranı",
              "Marketing Qualified Lead",
              "(İlgili Ülke ve Branş Kriterine Uyan Formlar) / Toplam Form",
              "%60 - %75"
            ],
            [
              "SQL Oranı",
              "Sales Qualified Lead",
              "(Röntgen / Fotoğraf Gönderen ve Fiyat İsteyen) / MQL",
              "%30 - %45"
            ],
            [
              "Hasta Kabul Oranı",
              "Treatment Acceptance Rate",
              "Depozito / Bilet Alan Hasta / SQL",
              "%15 - %25"
            ],
            [
              "Medya CAC",
              "Media Customer Acquisition Cost",
              "Medya Harcaması / Tedaviye Gelen Hasta",
              "İngiltere Saç Ekimi: £250 - £400"
            ],
            [
              "Tam CAC",
              "Total Blended CAC",
              "(Medya + Acente Komisyonu + Koordinatör + CRM) / Hasta",
              "İngiltere Dental All-on-4: £600 - £950"
            ]
          ]
        }
      },
      {
        "heading": "Platform Politikaları ve Mevzuat Kontrol Matrisi",
        "paragraphs": [
          "Sağlık turizmi reklamcılığında kampanya yayına alınmadan önce iki katmanlı mevzuat filtresinden geçirilir:",
          "Resmî Mevzuat Filtresi: 12 Kasım 2025 tarihli yönetmelik gereği Türkiye içi IP'ler kesin olarak hariç tutulur. Tıbbi tedavi garantisi, 'ağrısız kesin çözüm' veya fiyat kırıcı ifadeler kullanılmaz.",
          "Platform Politikası Filtresi: Google Healthcare politikaları gereği reçeteli ilaçlar, onaylanmamış estetik maddeler hedefleme dışı bırakılır. Meta'da ise 'öncesi-sonrası' fotoğraflarda şok edici yakın planlar yerine hekimin süreci anlattığı güven videoları tercih edilir."
        ]
      },
      {
        "heading": "Ülke ve Branş Bazında Kampanya Mimarisi ve Negatif Kelime Yönetimi",
        "paragraphs": [
          "Performans pazarlamada bütçenin boşa gitmesini önleyen en kritik unsur negatif anahtar kelime listeleridir.",
          "Örneğin İngiltere diş kampanyasında 'free dental treatment', 'NHS dental charges', 'dental nurse jobs', 'cheap dental abroad bad reviews' gibi arama terimleri ilk günden negatif listeye eklenmelidir.",
          "Kampanya mimarisinde tek bir genel kampanya yerine; 'UK Dental All-on-4 Exact', 'UK Implants Intent', 'DE Haartransplantation DHI' gibi branş ve ülke bazlı dar hedefli reklam grupları kurulur."
        ]
      },
      {
        "heading": "Örnek Aylık Performans Rapor Şablonu",
        "paragraphs": [
          "Klinik yöneticisine sunulan aylık performans raporunda şu 5 veri sütunu mutlaka yer almalıdır:",
          "1. Harcanan net medya bütçesi (Para birimi bazında).",
          "2. Üretilen toplam ve nitelikli lead sayısı (MQL).",
          "3. Tedavi planı aşamasına geçen hasta adayı sayısı (SQL).",
          "4. Kliniğe gelip ödemesini yapan hasta sayısı ve üretilen toplam ciro.",
          "5. Net Pazarlama Yatırım Getirisi (ROAS / ROI) ve sonraki ayın bütçe revizyon önerisi."
        ]
      }
    ],
    "faqs": [
      {
        "q": "CPL düşükse kampanyanın başarılı olduğu anlamına gelir mi?",
        "a": "Hayır. 5 Euro'ya alınan ancak telefonlara cevap vermeyen veya tedavi bütçesi olmayan yüzlerce form, klinik ekibine sadece operasyonel yük getirir. Başarı kriteri CPL değil, kabul edilen hasta başına maliyettir (CAC)."
      },
      {
        "q": "Medya CAC ile Tam CAC arasındaki fark nedir?",
        "a": "Medya CAC yalnızca Google ve Meta'ya ödenen reklam tutarını hasta sayısına böler. Tam CAC ise reklam giderine ek olarak tercüman, çağrı merkezi, CRM yazılımı ve transfer gibi tüm hasta edinme masraflarını dahil eder."
      },
      {
        "q": "Performans pazarlama sonuçları ne kadar sürede alınır?",
        "a": "Google Ads ve Meta kampanyalarında ilk lead akışı 48-72 saat içinde başlar. Ancak algoritmanın öğrenme sürecini tamamlaması ve satış hunisinin ilk hasta kabullerini üretmesi ortalama 3-6 haftalık bir kohort dönemi gerektirir."
      }
    ],
    "officialSources": [
      {
        "title": "Google Ads Healthcare and Medicines Policy",
        "url": "https://support.google.com/adspolicy/answer/176031"
      },
      {
        "title": "Google Analytics 4 E-commerce & Conversion Tracking Guide",
        "url": "https://support.google.com/analytics/answer/9267735"
      },
      {
        "title": "12 Kasım 2025 Tarihli Sağlık Hizmetlerinde Tanıtım ve Bilgilendirme Yönetmeliği",
        "url": "https://antalyaism.saglik.gov.tr/TR-366500/saglik-hizmetlerinde-tanitim-ve-bilgilendirme--faaliyetleri-hakkinda-yonetmelik.html"
      }
    ],
    "internalLinks": [
      {
        "title": "Sağlık Turizmi Performans Pazarlama Hizmetimiz",
        "url": "/hizmetler/performans-pazarlama"
      },
      {
        "title": "2026 Sağlık Turizmi Pazarlama Stratejisi",
        "url": "/blog/saglik-turizmi-pazarlamasi-nasil-yapilir"
      },
      {
        "title": "Yetkili Aracı Kuruluşlar İçin Büyüme Ajansı",
        "url": "/saglik-turizmi-araci-kurulus-pazarlama"
      },
      {
        "title": "Sağlık Turizminde Chatbot ve CRM Otomasyonu",
        "url": "/blog/saglik-turizminde-chatbot"
      },
      {
        "title": "2026 Sağlık Turizmi Reklam Mevzuatı",
        "url": "/blog/saglik-turizmi-reklam-mevzuati-2026"
      }
    ]
  },
  {
    "id": "B02-ARACI",
    "slug": "saglik-turizmi-araci-kurulus-yetki-belgesi",
    "url": "/blog/saglik-turizmi-araci-kurulus-yetki-belgesi",
    "category": "Mevzuat & Yetki Belgeleri",
    "title": "Sağlık Turizmi Aracı Kuruluş Yetki Belgesi: Şartlar ve USHAŞ Başvurusu",
    "h1": "Sağlık Turizmi Aracı Kuruluş Yetki Belgesi: Şartlar ve USHAŞ Başvurusu",
    "seoTitle": "Sağlık Turizmi Aracı Kuruluş Yetki Belgesi 2026 | USHAŞ Şartları | Overseas",
    "metaDesc": "Sağlık turizmi aracı kuruluş yetki belgesi şartları: USHAŞ başvurusu, A grubu seyahat acentesi ön koşulu, 7/24 çağrı merkezi ve HealthTürkiye yükümlülükleri.",
    "primaryKeyword": "sağlık turizmi aracı kuruluş yetki belgesi",
    "secondaryKeywords": [
      "sağlık turizmi acente yetki belgesi",
      "aracı kurum yetki belgesi",
      "USHAŞ yetki belgesi şartları",
      "sağlık turizmi acentesi kurma"
    ],
    "searchIntent": "Hukuki / Kurumsal B2B",
    "funnel": "BOFU",
    "readTime": "10 dk okuma",
    "publishedDate": "19 Ekim 2026",
    "author": "Overseas Marketing Mevzuat Masası",
    "reviewer": "Sağlık Hukuku Danışma Masası",
    "quickAnswer": "Sağlık turizmi aracı kuruluş yetki belgesi; yabancı hastaların Türkiye'ye seyahat, konaklama ve sağlık kuruluşlarına yönlendirilmesi faaliyetlerini yürüten A grubu seyahat acentelerinin alması zorunlu resmî belgedir. 26 Nisan 2025 tarihli yönetmelik uyarınca başvurular doğrudan USHAŞ'a EK-1/B başvuru formu ve protokollerle yapılır.",
    "sections": [
      {
        "heading": "Aracı Kuruluş Tanımı ve Sağlık Tesisiyle Temel Farkı",
        "paragraphs": [
          "Sağlık turizmi aracı kuruluşu; hastaya doğrudan tıbbi teşhis veya tedavi uygulayan bir sağlık kurumu değildir. Aracı kuruluşun görevi; yabancı hastanın Türkiye'ye gelişini, yetkili sağlık tesisleriyle eşleştirilmesini, transferini, konaklamasını ve tüm süreç boyunca koordinasyonunu üstlenmektir.",
          "Sağlık Bakanlığı 2025 yönetmeliği uyarınca aracı kuruluşlar kesinlikle kendi bünyelerinde hekim çalıştırarak yetkisiz tıbbi muayene veya operasyon yapamaz. Tıbbi sorumluluk her zaman protokol imzalanmış yetkili sağlık tesisine aittir."
        ]
      },
      {
        "heading": "USHAŞ Başvurusu ve Belge İnceleme Akışı",
        "paragraphs": [
          "Aracı kuruluş yetki belgesi başvurusu Sağlık Bakanlığı İl Müdürlüklerine değil; doğrudan Uluslararası Sağlık Hizmetleri A.Ş. (USHAŞ) merkezine yapılır.",
          "Başvuru dosyasında EK-1/B formunun yanı sıra; A grubu seyahat acentesi işletme belgesi, ticaret sicil gazetesi, imza sirküleri, en az 3 yetkili sağlık tesisi ile yapılmış sözleşmeler ve 7/24 yabancı dil çağrı merkezi taahhütnamesi yer alır.",
          "USHAŞ dosya üzerinden ön inceleme yapar, fiziki ve teknik standartları denetler ve kriterleri karşılayan kuruluşa EK-3/B yetki belgesini tanzim eder."
        ]
      },
      {
        "heading": "2025 Yönetmeliği Kapsamında Aracı Kuruluş Hizmet Standartları",
        "paragraphs": [
          "Yönetmelik aracı kuruluşlara yüksek operasyonel standartlar getirmiştir:",
          "1. Çağrı Merkezi: Hastaların acil durumlarında veya sorularında 7 gün 24 saat kesintisiz ana dillerinde ulaşabilecekleri bir iletişim hattı kurulması zorunludur.",
          "2. Protokol Zorunluluğu: Aracı kuruluş yalnızca Sağlık Bakanlığı'ndan EK-3/A yetki belgesi almış tescilli hastane ve kliniklerle çalışabilir.",
          "3. Sigorta Güvencesi: Seyahat, transfer ve operasyon sürecini kapsayan zorunlu seyahat sigortası ve komplikasyon teminatlarının hastaya sunulması gereklidir."
        ]
      },
      {
        "heading": "Ulaşım ve Konaklama İçin Seyahat Acentesi Yetkisi Ayrımı",
        "paragraphs": [
          "Türkiye'de 1618 sayılı Kanun uyarınca ticari amaçla uçak bileti satmak, otel rezervasyonu yapmak ve transfer düzenlemek yalnızca Kültür ve Turizm Bakanlığı onaylı A Grubu Seyahat Acenteleri'nin tekelindedir.",
          "Bu nedenle sağlık turizmi yetki belgesi almak isteyen aracı kuruluşların ilk adımı bir seyahat acentesi tüzel kişiliğine sahip olmaktır. Seyahat yetkisi olmadan sadece sağlık danışmanlığı adı altında transfer satmak yasa dışıdır."
        ]
      },
      {
        "heading": "Şube Açma, Çağrı Merkezi ve HealthTürkiye Yükümlülükleri",
        "paragraphs": [
          "Aracı kuruluşların açacağı her fizikî şube veya irtibat bürosu için de USHAŞ ve Bakanlık bildirimi zorunludur. Merkez için alınan yetki belgesi bildirilmemiş şubeleri otomatik olarak kapsamaz.",
          "Tüm yetkili aracı kuruluşlar HealthTürkiye ulusal sağlık turizmi portalına kaydolmak, sisteme gelen hasta kayıtlarını işlemek ve memnuniyet anketlerini şeffaf biçimde paylaşmakla yükümlüdür."
        ]
      },
      {
        "heading": "Pazarlama ve Hasta İletişimine Geçmeden Önce Kontrol Listesi",
        "paragraphs": [
          "Yetki belgesi alan aracı kuruluşların yurt dışı reklam kampanyalarını başlatmadan önce şu kontrolleri tamamlaması önerilir:",
          "1. Çok Dilli WhatsApp CRM: Gelen lead'lerin kayıt altına alınması ve ilk 5 dakikada yanıtlanması.",
          "2. Anlaşmalı Tesis İletişimi: Hastaya teklif sunulurken sağlık tesisinin ve hekimin adının gizlenmeden şeffafça paylaşılması.",
          "3. KVKK ve Veri Güvenliği: Hastanın sağlık geçmişi ve fotoğraflarının şifreli güvenli sunucularda saklanması."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Aracı kuruluş kendi kliniğini açıp doktor çalıştırabilir mi?",
        "a": "Hayır. Aracı kuruluş sağlık hizmeti sunucusu değildir; yalnızca organizasyon ve koordinasyon yapabilir. Tıbbi hizmet yetkili sağlık tesislerinde sunulmalıdır."
      },
      {
        "q": "Her acente şubesi için ayrı sağlık turizmi yetki belgesi gerekir mi?",
        "a": "Evet. Yönetmelik gereğince açılan her şube için USHAŞ'a ek müracaat yapılarak şube uygunluğu onaylatılmalıdır."
      },
      {
        "q": "TÜRSAB belgesi aracı kuruluş olmak için tek başına yeterli midir?",
        "a": "Yeterli değildir. TÜRSAB belgesi seyahat yetkisi verir; sağlık turizmi aracılığı yapabilmek için USHAŞ'tan yetki belgesi alınması şarttır."
      }
    ],
    "officialSources": [
      {
        "title": "26 Nisan 2025 Tarihli Uluslararası Sağlık Turizmi Yönetmeliği",
        "url": "https://resmigazete.gov.tr/eskiler/2025/04/20250426-2.htm"
      },
      {
        "title": "USHAŞ Aracı Kuruluş Mevzuatı ve Başvuru Kriterleri",
        "url": "https://www.ushas.gov.tr/saglik-turizmi-mevzuati/"
      },
      {
        "title": "1618 Sayılı Seyahat Acentaları ve Seyahat Acentaları Birliği Kanunu",
        "url": "https://www.tursab.org.tr/"
      }
    ],
    "internalLinks": [
      {
        "title": "Sağlık Turizmi Yetki Belgesi Ana Rehberi",
        "url": "/saglik-turizmi-yetki-belgesi"
      },
      {
        "title": "Sağlık Turizmi Acentası Nasıl Kurulur?",
        "url": "/saglik-turizmi-acentesi-acmak"
      },
      {
        "title": "TÜRSAB ile Sağlık Turizmi Belgesi Farkı",
        "url": "/blog/tursab-saglik-turizmi-belgesi-farki"
      },
      {
        "title": "Yetki Belgesi Başvuru Formları (EK-1/B)",
        "url": "/blog/saglik-turizmi-yetki-belgesi-basvuru-formlari"
      },
      {
        "title": "Aracı Kuruluşlar İçin Büyüme Ajansı Çözümleri",
        "url": "/saglik-turizmi-araci-kurulus-pazarlama"
      }
    ]
  },
  {
    "id": "B04-SIRKET",
    "slug": "saglik-turizmi-sirketi-kurmak",
    "url": "/blog/saglik-turizmi-sirketi-kurmak",
    "category": "Girişimcilik & Kurulum",
    "title": "Sağlık Turizmi Şirketi Kurmak: İş Modeli, Belge ve Pazarlama Yol Haritası",
    "h1": "Sağlık Turizmi Şirketi Kurmak: İş Modeli, Belge ve Pazarlama Yol Haritası",
    "seoTitle": "Sağlık Turizmi Şirketi Kurmak 2026 | Adım Adım Rehber | Overseas",
    "metaDesc": "Sağlık turizmi şirketi nasıl kurulur? Şirket türü seçimi, aracı kuruluş vs klinik ayrımı, TÜRSAB ve USHAŞ ruhsatlandırma, CRM ve pazarlama altyapısı.",
    "primaryKeyword": "sağlık turizmi şirketi kurmak",
    "secondaryKeywords": [
      "sağlık turizmi şirketi nasıl kurulur",
      "sağlık turizmi acentesi açmak",
      "sağlık turizmi iş planı",
      "sağlık turizmi kuruluşu"
    ],
    "searchIntent": "Ticari Girişimcilik / Kurulum",
    "funnel": "MOFU",
    "readTime": "11 dk okuma",
    "publishedDate": "19 Ekim 2026",
    "author": "Overseas Marketing Strateji Ekibi",
    "reviewer": "Mevzuat ve Şirket Kuruluş Masası",
    "quickAnswer": "Sağlık turizmi şirketi kurmak için öncelikle faaliyet modeli seçilmelidir: Sağlık hizmetini bizzat sunan klinik modeli mi, yoksa organizasyon yapan aracı kuruluş (acente) modeli mi? Aracı kuruluş modelinde Limited veya Anonim şirket kurulduktan sonra sırasıyla Kültür ve Turizm Bakanlığı'ndan A grubu seyahat acentesi işletme belgesi ve USHAŞ'tan sağlık turizmi aracı kuruluş yetki belgesi alınır.",
    "sections": [
      {
        "heading": "Şirket Türünden Önce Faaliyet Modelini Seçmek",
        "paragraphs": [
          "Sağlık turizmi sektörüne girmek isteyen yatırımcıların yaptığı ilk hata, unvanında 'sağlık turizmi' ibaresi olan bir şirket kurmanın hasta getirmeye yeteceğini sanmaktır.",
          "Türkiye'de sağlık turizmi iki yasal model üzerinden yürür: Ya Sağlık Bakanlığı ruhsatlı bir sağlık tesisi (hastane, poliklinik, tıp merkezi) kurarsınız; ya da A Grubu Seyahat Acentesi ruhsatı alıp yetkili sağlık tesisleriyle anlaşarak aracı kuruluş yetki belgesi alırsınız. Bu iki modelin sermaye, mevzuat ve sorumluluk yapıları tamamen farklıdır."
        ]
      },
      {
        "heading": "Sağlık Hizmeti Sunmak ile Aracılık Arasındaki Hukuki Fark",
        "paragraphs": [
          "Aracı kuruluş şirketi tıbbi hizmet veremez; ameliyathane kuramaz veya hekim istihdam edemez. Aracı şirketin gelir modeli; otel, transfer, tercüme, danışmanlık ve anlaşmalı hastanelerden elde edilen yasal komisyon veya hizmet bedelleridir.",
          "Sağlık tesisi ise doğrudan tıbbi tedaviyi faturalandırır ve tedaviye bağlı tüm tıbbi malpraktis ve komplikasyon riskini yasal olarak taşır."
        ]
      },
      {
        "heading": "Şirket Kuruluşu ve Sektör İzin Aşamaları",
        "paragraphs": [
          "Aracı kuruluş modeli için kurulum aşamaları:",
          "Aşama 1: Ticaret Sicil Müdürlüğü'nde ana sözleşmesinde seyahat acenteliği ve sağlık turizmi aracılık faaliyetleri bulunan Ltd. Şti. veya A.Ş. kuruluşu.",
          "Aşama 2: Kültür ve Turizm Bakanlığı ve TÜRSAB üzerinden unvan başvurusu, teminat yatırılması ve A Grubu Seyahat Acentesi İşletme Belgesi alımı.",
          "Aşama 3: En az 3 yetkili sağlık tesisi ile protokol akdederek USHAŞ'a Uluslararası Sağlık Turizmi Yetki Belgesi müracaatı.",
          "Aşama 4: HealthTürkiye sistemine entegrasyon ve resmi sicil kaydı."
        ]
      },
      {
        "heading": "Finansal Model: Gerçekçi Gider Kalemleri",
        "paragraphs": [
          "Bir sağlık turizmi aracı şirketi kurarken bütçelenmesi gereken temel maliyet kalemleri şunlardır:",
          "1. Yasal Ruhsat Giderleri: TÜRSAB teminat mektubu, müracaat ödentileri ve USHAŞ yetki belgesi harçları.",
          "2. Çok Dilli Operasyon Ekibi: En az 2 yabancı dilde uzman hasta koordinatörleri ve 7/24 çağrı merkezi.",
          "3. Teknoloji ve CRM Altyapısı: WhatsApp API entegrasyonu, veri güvenliği sunucuları ve açılış sayfaları.",
          "4. İlk Çeyrek Pazarlama Bütçesi: Google Ads ve Meta reklamları için hedef ülke test bütçesi."
        ]
      },
      {
        "heading": "Yetki Tamamlandıktan Sonra Pazarlama ve Büyüme Planı",
        "paragraphs": [
          "Belgeleri tamamlanan şirketin sürdürülebilir hasta kazanması için pazarlama altyapısı devreye girer. Overseas Marketing bu noktada yetkili aracı kuruluşlar için hedef pazar analizi, çok dilli reklam yönetimi ve dönüşüm CRM'i kurar."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Pazarlama ajansı sağlık turizmi aracı kuruluşu sayılır mı?",
        "a": "Hayır. Dijital reklam ajansları B2B teknoloji ve pazarlama hizmeti verir; sağlık turizmi aracı kuruluşu değildir ve yetki belgesi şartına tabi değildir."
      },
      {
        "q": "Sağlık turizmi şirketi kurmak ne kadar sürer?",
        "a": "Şirket kuruluşu 3-5 günde tamamlanırken; TÜRSAB işletme belgesi ve USHAŞ yetki belgesi süreçleri denetimlerle birlikte ortalama 2 ila 4 ay sürmektedir."
      }
    ],
    "officialSources": [
      {
        "title": "Resmî Gazete 26.04.2025 Uluslararası Sağlık Turizmi Yönetmeliği",
        "url": "https://resmigazete.gov.tr/eskiler/2025/04/20250426-2.htm"
      },
      {
        "title": "TÜRSAB Yeni İşletme Belgesi Başvuru Rehberi",
        "url": "https://www.tursab.org.tr/yeni-isletme-belgesi-basvurusu"
      }
    ],
    "internalLinks": [
      {
        "title": "Sağlık Turizmi Yetki Belgesi Ana Rehberi",
        "url": "/saglik-turizmi-yetki-belgesi"
      },
      {
        "title": "Sağlık Turizmi Acentası Nasıl Kurulur?",
        "url": "/saglik-turizmi-acentesi-acmak"
      },
      {
        "title": "TÜRSAB Belgesi ile Sağlık Belgesi Farkı",
        "url": "/blog/tursab-saglik-turizmi-belgesi-farki"
      },
      {
        "title": "Yetkili Aracı Kuruluşlar İçin Büyüme Ajansı",
        "url": "/saglik-turizmi-araci-kurulus-pazarlama"
      }
    ]
  },
  {
    "id": "B06-TURSAB",
    "slug": "tursab-saglik-turizmi-belgesi-farki",
    "url": "/blog/tursab-saglik-turizmi-belgesi-farki",
    "category": "Mevzuat & Kavram Analizi",
    "title": "TÜRSAB Sağlık Turizmi Belgesi Var mı? Seyahat Acentesi ve USHAŞ Farkı",
    "h1": "TÜRSAB Sağlık Turizmi Belgesi Var mı? Seyahat Acentesi ve USHAŞ Farkı",
    "seoTitle": "TÜRSAB Sağlık Turizmi Belgesi Var mı? | USHAŞ Yetki Farkı | Overseas",
    "metaDesc": "TÜRSAB sağlık turizmi belgesi nedir? TÜRSAB seyahat acentesi işletme belgesi ile Sağlık Bakanlığı / USHAŞ sağlık turizmi yetki belgesi arasındaki temel farklar.",
    "primaryKeyword": "tursab sağlık turizmi belgesi",
    "secondaryKeywords": [
      "türsab sağlık turizmi belgesi",
      "turizm yetki belgesi nasıl alınır",
      "seyahat acentesi sağlık turizmi yetkisi"
    ],
    "searchIntent": "Kavram Yanılgısı Giderme",
    "funnel": "MOFU",
    "readTime": "8 dk okuma",
    "publishedDate": "19 Ekim 2026",
    "author": "Overseas Marketing Mevzuat Masası",
    "reviewer": "Hukuki İnceleme Masası",
    "quickAnswer": "Doğrudan 'TÜRSAB Sağlık Turizmi Belgesi' adında resmî bir belge YOKTUR. TÜRSAB ve Kültür ve Turizm Bakanlığı yalnızca 1618 sayılı Kanun kapsamında 'A Grubu Seyahat Acentesi İşletme Belgesi' verir. Sağlık turizmi yapma yetkisi ise münhasıran T.C. Sağlık Bakanlığı ve USHAŞ tarafından 'Uluslararası Sağlık Turizmi Yetki Belgesi' adıyla düzenlenir.",
    "sections": [
      {
        "heading": "'TÜRSAB Sağlık Turizmi Belgesi' İfadesi Neden Yanıltıcıdır?",
        "paragraphs": [
          "Arama motorlarında en sık aranan ifadelerden biri 'TÜRSAB sağlık turizmi belgesi'dir. Ancak mevzuatta böyle bir belge türü tanımlanmamıştır.",
          "TÜRSAB (Türkiye Seyahat Acentaları Birliği), Kültür ve Turizm Bakanlığı'na bağlı meslek örgütüdür ve seyahat acentelerine işletme ruhsatı verir. Sağlık turizmi ise T.C. Sağlık Bakanlığı'nın denetimindedir. Dolayısıyla TÜRSAB sağlık yetkisi veremez."
        ]
      },
      {
        "heading": "Yetki Karşılaştırma Tablosu: KTB Seyahat Belgesi vs USHAŞ Yetki Belgesi",
        "paragraphs": [
          "İki belgenin kapsam ve mercilerini netleştiren karşılaştırma tablosu:"
        ],
        "table": {
          "headers": [
            "Özellik",
            "KTB / TÜRSAB İşletme Belgesi",
            "Sağlık Bakanlığı / USHAŞ Yetki Belgesi"
          ],
          "rows": [
            [
              "Düzenleyen Makam",
              "T.C. Kültür ve Turizm Bakanlığı",
              "T.C. Sağlık Bakanlığı & USHAŞ"
            ],
            [
              "Yasal Dayanak",
              "1618 Sayılı Seyahat Acentaları Kanunu",
              "26.04.2025 Uluslararası Sağlık Turizmi Yönetmeliği"
            ],
            [
              "Verilen Yetki",
              "Uçak bileti satışı, transfer, tur ve konaklama",
              "Yabancı hastayı sağlık kuruluşuna yönlendirme ve aracılık"
            ],
            [
              "Zorunlu Ön Koşul",
              "Teminat mektubu, ofis, mesul müdür",
              "A Grubu Seyahat Acentesi olmak + Hastane protokolleri"
            ],
            [
              "Denetim Alanı",
              "Turizm faaliyetleri, rehberlik, transfer",
              "Hasta hakları, 7/24 çağrı merkezi, aydınlatılmış onam"
            ]
          ]
        }
      },
      {
        "heading": "Hangi Hizmette Hangi Belge Geçerlidir?",
        "paragraphs": [
          "Bir yabancı hastanın karşılanması, oteline yerleştirilmesi ve havalimanı transferi için seyahat acentesi yetkisi şarttır.",
          "Ancak aynı hastaya tedavi seçeneklerinin anlatılması, hastane randevusunun organize edilmesi ve tıbbi raporlarının iletilmesi için USHAŞ yetki belgesi şarttır. Tam kapsamlı bir aracı kuruluş her iki belgeye de sahip olmak zorundadır."
        ]
      }
    ],
    "faqs": [
      {
        "q": "TÜRSAB belgesi olan bir acente doğrudan sağlık turizmi yapabilir mi?",
        "a": "Hayır. TÜRSAB belgesi olan acente mutlaka USHAŞ'a başvurarak Uluslararası Sağlık Turizmi Aracı Kuruluş Yetki Belgesi almak zorundadır."
      },
      {
        "q": "Sağlık Bakanlığı yetki belgesi olan klinik turizm transferi yapabilir mi?",
        "a": "Hayır. Sağlık tesisi hastalarını kendi öz mal aracıyla kliniğe taşıyabilir ancak ticari tur ve konaklama satamaz; bu hizmetler için yetkili seyahat acenteleriyle çalışmalıdır."
      }
    ],
    "officialSources": [
      {
        "title": "TÜRSAB Acenta Sicil Mevzuatı",
        "url": "https://sss.tursab.org.tr/acenta-sicil.html"
      },
      {
        "title": "Kültür ve Turizm Bakanlığı Seyahat Acentası Talebi",
        "url": "https://yigm.ktb.gov.tr/TR-138402/seyahat-acentasi-isletme-belgesi-talebi.html"
      }
    ],
    "internalLinks": [
      {
        "title": "Sağlık Turizmi Yetki Belgesi Ana Rehberi",
        "url": "/saglik-turizmi-yetki-belgesi"
      },
      {
        "title": "Aracı Kuruluş Yetki Şartları",
        "url": "/blog/saglik-turizmi-araci-kurulus-yetki-belgesi"
      },
      {
        "title": "Sağlık Turizmi Acentası Nasıl Kurulur?",
        "url": "/saglik-turizmi-acentesi-acmak"
      }
    ]
  },
  {
    "id": "B07-FORM",
    "slug": "saglik-turizmi-yetki-belgesi-basvuru-formlari",
    "url": "/blog/saglik-turizmi-yetki-belgesi-basvuru-formlari",
    "category": "Mevzuat & Formlar",
    "title": "Sağlık Turizmi Yetki Belgesi Başvuru Formu: EK-1/A, EK-1/B ve EK-3 Farkı",
    "h1": "Sağlık Turizmi Yetki Belgesi Başvuru Formu: EK-1/A, EK-1/B ve EK-3 Farkı",
    "seoTitle": "Sağlık Turizmi Yetki Belgesi Başvuru Formu (EK-1 ve EK-3) | Overseas",
    "metaDesc": "Sağlık turizmi yetki belgesi başvuru formu rehberi: EK-1/A klinik, EK-1/B acente başvuru formu. EK-3 neden başvuru formu değildir? Resmî ekler analizi.",
    "primaryKeyword": "sağlık turizmi yetki belgesi başvuru formu",
    "secondaryKeywords": [
      "uluslararası sağlık turizmi yetki belgesi başvuru formu",
      "sağlık turizmi yetki belgesi başvuru formu ek-3",
      "ek-1/a formu",
      "ek-1/b formu"
    ],
    "searchIntent": "Resmî Doküman ve Form Araştırması",
    "funnel": "MOFU",
    "readTime": "9 dk okuma",
    "publishedDate": "19 Ekim 2026",
    "author": "Overseas Marketing Mevzuat Masası",
    "reviewer": "Resmî Belge Denetim Masası",
    "quickAnswer": "26 Nisan 2025 tarihli Resmî Gazete yönetmeliğine göre sağlık turizmi yetki belgesi başvuru formları EK-1/A (Sağlık Tesisleri için) ve EK-1/B'dir (Aracı Kuruluşlar için). Sıkça aranan 'EK-3' ise kesinlikle bir başvuru formu DEĞİLDİR; başvurusu onaylanan kurumlara Sağlık Bakanlığı veya USHAŞ tarafından düzenlenen fiziki yetki belgesinin resmî örneğidir.",
    "sections": [
      {
        "heading": "Hangi Kurum Hangi Başvuru Evrakını Kullanır?",
        "paragraphs": [
          "Yetki belgesi müracaatında kurumların düştüğü en yaygın hata yanlış ek evrakıyla başvuru yapmaktır.",
          "Sağlık Bakanlığı 2025 yönetmeliğinde ekleri kesin çizgilerle ayırmıştır: Sağlık Tesisleri (klinik, hastane) EK-1/A evrakını kullanırken; Aracı Kuruluşlar (acenteler) EK-1/B evrakını kullanır."
        ]
      },
      {
        "heading": "EK-1/A Sağlık Tesisi Başvuru Formu Kapsamı",
        "paragraphs": [
          "EK-1/A başvuru evrakı Sağlık Bakanlığı EKİP sistemi üzerinden dijital olarak doldurulur. İçeriğinde; sağlık tesisinin ruhsat bilgileri, SKS kalite puanı belgesi, sağlık turizmi birim sorumlusunun ve tercümanların dil belgeleri ve komplikasyon sigorta teminatları yer alır."
        ]
      },
      {
        "heading": "EK-1/B Aracı Kuruluş Başvuru Formu Kapsamı",
        "paragraphs": [
          "EK-1/B formu doğrudan USHAŞ’a sunulan başvuru evrakıdır. A grubu acente işletme belgesi, anlaşmalı yetkili sağlık tesislerinin listesi, 7/24 çağrı merkezi altyapı sözleşmesi ve kurumsal HealthTürkiye taahhütnameleri bu formun eklerini oluşturur."
        ]
      },
      {
        "heading": "EK-3/A ve EK-3/B Neden Başvuru Formu Değildir?",
        "paragraphs": [
          "Arama motorlarında 'sağlık turizmi yetki belgesi başvuru formu ek-3' araması yoğun şekilde yapılmaktadır. Ancak yönetmelik incelendiğinde EK-3/A'nın 'Uluslararası Sağlık Turizmi Sağlık Tesisi Yetki Belgesi Örneği' ve EK-3/B'nin 'Uluslararası Sağlık Turizmi Aracı Kuruluş Yetki Belgesi Örneği' olduğu görülür.",
          "Yani EK-3 doldurulan bir form değil; tüm denetimlerden geçtikten sonra Bakanlığın basıp kuruma teslim ettiği duvara asılan sertifikanın şablonudur."
        ]
      },
      {
        "heading": "Güncel Resmî Formlara Nasıl Ulaşılır?",
        "paragraphs": [
          "Eski 2017 yönetmeliği eklerindeki formlar geçerliliğini yitirmiştir. 2026 yılı başvurularında yalnızca 26 Nisan 2025 tarihli 32882 sayılı Resmî Gazete ekleri veya Sağlık Bakanlığı Sağlık Turizmi Dairesi Başkanlığı resmî portalından indirilen güncel nüshalar kabul edilmektedir."
        ]
      }
    ],
    "faqs": [
      {
        "q": "EK-3 belgesini kurum kendisi doldurabilir mi?",
        "a": "Hayır. EK-3 başvuru formu değildir; Bakanlık veya USHAŞ tarafından onaylanan kurumlara tanzim edilen yetki belgesinin kendisidir."
      },
      {
        "q": "Başvuru formları elden mi teslim edilir?",
        "a": "Sağlık tesisleri EKİP sistemi üzerinden dijital olarak, aracı kuruluşlar ise USHAŞ resmî başvuru prosedürlerine göre evrak teslimi yapar."
      }
    ],
    "officialSources": [
      {
        "title": "Resmî Gazete 26.04.2025 / Sayı 32882 Ekleri (EK-1 ve EK-3)",
        "url": "https://resmigazete.gov.tr/eskiler/2025/04/20250426-2.htm"
      },
      {
        "title": "Sağlık Turizmi Dairesi Başkanlığı Başvuru Portalı",
        "url": "https://shgmturizmdb.saglik.gov.tr/"
      }
    ],
    "internalLinks": [
      {
        "title": "Sağlık Turizmi Yetki Belgesi Ana Rehberi",
        "url": "/saglik-turizmi-yetki-belgesi"
      },
      {
        "title": "Sağlık Turizmi İçin Gerekli Şartlar ve Belgeler",
        "url": "/saglik-turizmi/gerekli-belgeler"
      },
      {
        "title": "Yetki Belgesi Ücretleri ve Maliyet Analizi",
        "url": "/blog/saglik-turizmi-yetki-belgesi-ucreti"
      }
    ]
  },
  {
    "id": "B08-UCRET",
    "slug": "saglik-turizmi-yetki-belgesi-ucreti",
    "url": "/blog/saglik-turizmi-yetki-belgesi-ucreti",
    "category": "Maliyet & Bütçe",
    "title": "Sağlık Turizmi Yetki Belgesi Ücreti 2026: Maliyet Kalemleri ve Resmî Doğrulama",
    "h1": "Sağlık Turizmi Yetki Belgesi Ücreti 2026: Maliyet Kalemleri ve Resmî Doğrulama",
    "seoTitle": "Sağlık Turizmi Yetki Belgesi Ücreti 2026 | Resmî Maliyet Kalemleri | Overseas",
    "metaDesc": "2026 sağlık turizmi yetki belgesi ücreti ne kadar? USHAŞ belge harçları, TÜRSAB kuruluş teminatı, SKS denetim giderleri ve resmî maliyet kalemleri analizi.",
    "primaryKeyword": "sağlık turizmi yetki belgesi ücreti",
    "secondaryKeywords": [
      "sağlık turizmi belgesi maliyeti",
      "sağlık turizmi yetki belgesi başvuru ücreti",
      "ushas yetki belgesi harcı"
    ],
    "searchIntent": "Maliyet ve Bütçe Araştırması",
    "funnel": "MOFU",
    "readTime": "8 dk okuma",
    "publishedDate": "19 Ekim 2026",
    "author": "Overseas Marketing Bütçe Ekibi",
    "reviewer": "Mevzuat ve Finans Masası",
    "quickAnswer": "Sağlık turizmi yetki belgesi için tek bir sabit ücret rakamı yoktur; toplam maliyet sağlık tesisi mi yoksa aracı kuruluş mu olduğunuza göre farklı resmî harç ve teminat kalemlerinden oluşur. Aracı kuruluşlar için Kültür ve Turizm Bakanlığı teminat mektubu, TÜRSAB müracaat ödentisi ve USHAŞ yetki belgesi işlem bedeli ayrı ayrı tahakkuk eder.",
    "sections": [
      {
        "heading": "Ücret Sorusunun Neden Tek Bir Cevabı Yoktur?",
        "paragraphs": [
          "Arama motorlarında 'sağlık turizmi yetki belgesi ücreti' araması yapan girişimciler genellikle tek bir harç tutarı bekler. Ancak mevzuat gereğince yetki belgesi alma süreci; döner sermaye harçları, kalite denetim bedelleri, teminatlar ve tercüman bordro maliyetleri gibi farklı bileşenleri içerir.",
          "Doğrulanmamış internet sitelerinde yer alan '5.000 TL' ya da '50.000 TL' gibi spekülatif rakamlara itibar edilmemeli; resmî kurum tarifeleri esas alınmalıdır."
        ]
      },
      {
        "heading": "USHAŞ ve Sağlık Bakanlığı Belgesi ile TÜRSAB Masraflarını Ayırmak",
        "paragraphs": [
          "Sağlık Tesisleri Açısından: Sağlık Bakanlığı döner sermaye işletmesi tarafından belirlenen yıllık yetkilendirme ve denetim harçları geçerlidir.",
          "Aracı Kuruluşlar Açısından: Önce TÜRSAB ve Kültür ve Turizm Bakanlığı nezdinde ödenen yasal işletme belgesi ve teminat bedelleri; ardından USHAŞ'a ödenen dosya inceleme ve belge düzenleme bedeli söz konusudur."
        ]
      },
      {
        "heading": "2026 Güncel Maliyet Kalemleri Tablosu",
        "paragraphs": [
          "Süreçte karşılaşılan doğrulanabilir resmî harç ve operasyon giderleri:"
        ],
        "table": {
          "headers": [
            "Maliyet Kalemi",
            "Tahsil Eden Kurum",
            "Maliyet Türü & Açıklama"
          ],
          "rows": [
            [
              "Sağlık Turizmi Yetki Belgesi Harcı",
              "Sağlık Bakanlığı / USHAŞ",
              "Yıllık döner sermaye tarifesine göre resmî müracaat bedeli"
            ],
            [
              "A Grubu Acente İşletme Belgesi Harcı",
              "Kültür ve Turizm Bakanlığı",
              "Seyahat acentesi ruhsatlandırma harcı"
            ],
            [
              "TÜRSAB Kuruluş Teminat Mektubu",
              "TÜRSAB / Banka Teminatı",
              "1618 sayılı Kanun kapsamında bankada bloke edilen yasal teminat"
            ],
            [
              "SKS Kalite Denetim Bedeli",
              "Sağlık Bakanlığı Döner Sermaye",
              "Tesis kalite akreditasyon denetim harcı"
            ],
            [
              "HealthTürkiye Portal Üyeliği",
              "USHAŞ",
              "Ulusal portal listeleme ve entegrasyon prosedürü"
            ]
          ]
        }
      },
      {
        "heading": "2026 Rakamlarının Resmî Kaynaktan Kontrol Edilme Yöntemi",
        "paragraphs": [
          "Döner sermaye işlem bedelleri her yıl Ocak ayında Maliye Bakanlığı yeniden değerleme oranına göre güncellenir. Başvuru yapmadan önce Sağlık Bakanlığı Döner Sermaye İşletmeleri Dairesi ve USHAŞ resmî duyurularındaki güncel katsayı cetvelleri teyit edilmelidir."
        ]
      }
    ],
    "faqs": [
      {
        "q": "TÜRSAB ücreti sağlık turizmi yetki belgesi harcına dahil midir?",
        "a": "Hayır. TÜRSAB seyahat acenteliği masrafları ayrı, Sağlık Bakanlığı / USHAŞ yetki belgesi harçları ayrı kurumlara ödenir."
      },
      {
        "q": "Her yıl yetki belgesi yenileme ücreti ödenir mi?",
        "a": "Yıllık denetim ve döner sermaye vizeleme bedelleri mevzuat tarifesine göre kurumlarca tahakkuk ettirilir."
      }
    ],
    "officialSources": [
      {
        "title": "Sağlık Bakanlığı Döner Sermaye Fiyat Tarifeleri",
        "url": "https://shgmturizmdb.saglik.gov.tr/"
      },
      {
        "title": "USHAŞ Resmî Ücret Duyuruları",
        "url": "https://www.ushas.gov.tr/saglik-turizmi-mevzuati/"
      },
      {
        "title": "TÜRSAB Yeni İşletme Belgesi Masrafları",
        "url": "https://www.tursab.org.tr/"
      }
    ],
    "internalLinks": [
      {
        "title": "Sağlık Turizmi Yetki Belgesi Ana Rehberi",
        "url": "/saglik-turizmi-yetki-belgesi"
      },
      {
        "title": "Başvuru Formları (EK-1 ve EK-3)",
        "url": "/blog/saglik-turizmi-yetki-belgesi-basvuru-formlari"
      },
      {
        "title": "Aracı Kuruluş Yetki Şartları",
        "url": "/blog/saglik-turizmi-araci-kurulus-yetki-belgesi"
      }
    ]
  },
  {
    "id": "B09-MEVZ",
    "slug": "saglik-bakanligi-saglik-turizmi-mevzuati-2026",
    "url": "/blog/saglik-bakanligi-saglik-turizmi-mevzuati-2026",
    "category": "Hukuk & Mevzuat",
    "title": "Sağlık Bakanlığı Sağlık Turizmi Mevzuatı 2026: Hangi Yönetmelikler Geçerli?",
    "h1": "Sağlık Bakanlığı Sağlık Turizmi Mevzuatı 2026: Hangi Yönetmelikler Geçerli?",
    "seoTitle": "Sağlık Bakanlığı Sağlık Turizmi Mevzuatı 2026 | Güncel Yönetmelik | Overseas",
    "metaDesc": "Sağlık Bakanlığı sağlık turizmi mevzuatı: 26 Nisan 2025 Uluslararası Sağlık Turizmi Yönetmeliği, 12 Kasım 2025 Tanıtım Yönetmeliği ve 2026 yasal kurallar.",
    "primaryKeyword": "sağlık bakanlığı sağlık turizmi",
    "secondaryKeywords": [
      "sağlık turizmi yönetmeliği 2026",
      "uluslararası sağlık turizmi mevzuatı",
      "sağlık tanıtım yönetmeliği 2025"
    ],
    "searchIntent": "Hukuki ve Kurumsal Uyum",
    "funnel": "MOFU",
    "readTime": "11 dk okuma",
    "publishedDate": "19 Ekim 2026",
    "author": "Overseas Marketing Mevzuat Masası",
    "reviewer": "Mevzuat Uyum Danışmanı",
    "quickAnswer": "2026 yılı itibarıyla Türkiye'de sağlık turizmini yöneten iki temel Sağlık Bakanlığı düzenlemesi yürürlüktedir: 1) 26 Nisan 2025 tarihli ve 32882 sayılı Uluslararası Sağlık Turizmi Yönetmeliği (2017 yönetmeliğini ilga etmiştir), 2) 12 Kasım 2025 tarihli ve 33075 sayılı Sağlık Hizmetlerinde Tanıtım ve Bilgilendirme Yönetmeliği (2023 yönetmeliğini ilga etmiştir).",
    "sections": [
      {
        "heading": "Hangi Temel Düzenlemeler Yürürlüktedir?",
        "paragraphs": [
          "Türkiye'de sağlık turizmi sektöründe son 18 ayda köklü bir mevzuat reformu yapılmıştır. Eski düzenlemeler olan 2017 Sağlık Turizmi Yönetmeliği ve 29 Temmuz 2023 Tanıtım Yönetmeliği tamamen yürürlükten kalkmıştır.",
          "2026 yılındaki tüm yetki alma, denetim, hasta kabulü ve tanıtım faaliyetleri 2025 yılında yayımlanan iki yeni temel yönetmelik hükümlerine göre yürütülmektedir."
        ]
      },
      {
        "heading": "26 Nisan 2025 Uluslararası Sağlık Turizmi Yönetmeliği Önemli Maddeleri",
        "paragraphs": [
          "Madde 4: Temel tanımlar; aracı kuruluş, sağlık tesisi, yetki belgesi ve HealthTürkiye portalının yasal statüsü belirlenmiştir.",
          "Madde 5 ve 6: Sağlık tesislerinin EKİP üzerinden EK-1/A ile, aracı kuruluşların ise USHAŞ üzerinden EK-1/B ile yetki belgesi alma usulleri kurala bağlanmıştır.",
          "Madde 8: Uluslararası sağlık turizmi birimi kurulması ve personelin yabancı dil yeterlilik standartları düzenlenmiştir.",
          "Madde 13: Tanıtım ve bilgilendirme faaliyetlerinde genel sağlık tanıtım mevzuatına ve HealthTürkiye portalı entegrasyonuna atıf yapılmıştır."
        ]
      },
      {
        "heading": "12 Kasım 2025 Tanıtım Yönetmeliğinde Sağlık Turizmi Ayrımı",
        "paragraphs": [
          "12 Kasım 2025 tarihli 33075 sayılı yönetmelik ile sağlıkta reklam yasağının sınırları netleştirilmiştir:",
          "Madde 5: Türkiye içi kitleye sağlık hizmetlerinde açık veya örtülü reklam yapılması kesinlikle yasaktır.",
          "Madde 7 ve 8: Uluslararası sağlık turizmi yetki belgesine sahip kurumların yurt dışına yönelik yabancı dilde bilgilendirme faaliyetleri reklam yasağının istisnası olarak tanımlanmıştır; ancak bu istisna HealthTürkiye logosu kullanımı ve bilimsel kanıta dayalı anlatım şartlarına bağlanmıştır."
        ]
      },
      {
        "heading": "Mevzuata Göre Pazarlama Kontrol Listesi",
        "paragraphs": [
          "Bir sağlık turizmi kampanyasının Bakanlık denetimlerinden sorunsuz geçmesi için:",
          "1. Kampanya hedeflemesinde Türkiye IP'lerinin tamamen hariç tutulması.",
          "2. Fiyat indirimi, 'en iyi klinik', 'sıfır risk garantisi' gibi talep yaratıcı ticari vaatlerden kaçınılması.",
          "3. Tescilli hekim unvanlarının ve yetki belgesi numarasının açılış sayfasında görünür olması şarttır."
        ]
      }
    ],
    "faqs": [
      {
        "q": "2023 tarihli tanıtım yönetmeliği hâlâ geçerli midir?",
        "a": "Hayır. 12 Kasım 2025 tarihli Resmî Gazete'de yayımlanan yönetmeliğin 19. maddesi ile 29 Temmuz 2023 tarihli eski yönetmelik yürürlükten kaldırılmıştır."
      },
      {
        "q": "Sağlık Bakanlığı yetkisiz sağlık turizmi yapanlara ne ceza verir?",
        "a": "Yetkisiz sağlık turizmi faaliyeti yürüten kurumlara ağır idari para cezası kesilir ve sağlık tesisinin faaliyetleri geçici veya kalıcı olarak durdurulur."
      }
    ],
    "officialSources": [
      {
        "title": "26.04.2025 Tarihli Uluslararası Sağlık Turizmi Yönetmeliği",
        "url": "https://resmigazete.gov.tr/eskiler/2025/04/20250426-2.htm"
      },
      {
        "title": "12.11.2025 Tarihli Sağlık Hizmetlerinde Tanıtım ve Bilgilendirme Yönetmeliği",
        "url": "https://antalyaism.saglik.gov.tr/TR-366500/saglik-hizmetlerinde-tanitim-ve-bilgilendirme--faaliyetleri-hakkinda-yonetmelik.html"
      }
    ],
    "internalLinks": [
      {
        "title": "Sağlık Turizmi Reklam Mevzuatı 2026",
        "url": "/blog/saglik-turizmi-reklam-mevzuati-2026"
      },
      {
        "title": "Sağlık Turizmi Yetki Belgesi Ana Rehberi",
        "url": "/saglik-turizmi-yetki-belgesi"
      },
      {
        "title": "Aracı Kuruluş Yetki Şartları",
        "url": "/blog/saglik-turizmi-araci-kurulus-yetki-belgesi"
      },
      {
        "title": "Sağlık Turizmi Performans Pazarlama Hizmeti",
        "url": "/hizmetler/performans-pazarlama"
      }
    ]
  },
  {
    "id": "B11-TR",
    "slug": "turkiyede-saglik-turizmi",
    "url": "/blog/turkiyede-saglik-turizmi",
    "category": "Sektör & Destinasyon",
    "title": "Türkiye'de Sağlık Turizmi 2026: Alanlar, Modeller ve Sektörün Yapısı",
    "h1": "Türkiye'de Sağlık Turizmi 2026: Alanlar, Modeller ve Sektörün Yapısı",
    "seoTitle": "Türkiye'de Sağlık Turizmi 2026 | Alanlar ve Sektör Rehberi | Overseas",
    "metaDesc": "Türkiye'de sağlık turizmi rehberi: Dental, saç ekimi, estetik, göz ve onkoloji branşları, İstanbul ve Antalya ekosistemi, pazar dinamikleri ve büyüme modelleri.",
    "primaryKeyword": "türkiye'de sağlık turizmi",
    "secondaryKeywords": [
      "türkiye de sağlık turizmi yapılan yerler",
      "türkiyede sağlık turizmi",
      "türkiye sağlık turizmi pazarı"
    ],
    "searchIntent": "Geniş Kapsamlı Sektör Analizi",
    "funnel": "TOFU",
    "readTime": "12 dk okuma",
    "publishedDate": "19 Ekim 2026",
    "author": "Overseas Marketing Araştırma Masası",
    "reviewer": "Sektörel Strateji Masası",
    "quickAnswer": "Türkiye'de sağlık turizmi; yüksek cerrahi uzmanlık, modern hastane altyapısı, uygun maliyet avantajı ve coğrafi erişilebilirlik sayesinde dünyanın en büyük uluslararası hasta destinasyonlarından biridir. Sektör temel olarak medikal cerrahi, dental turizm, saç ekimi, termal sağlık ve yaşlı/engelli turizmi olmak üzere 5 ana branş etrafında şekillenmektedir.",
    "sections": [
      {
        "heading": "Sağlık Turizmi Kavramı ve Mevzuat Kapsamı",
        "paragraphs": [
          "Uluslararası sağlık turizmi; ikamet ettiği ülkenin dışında sağlığını korumak, geliştirmek veya tedavi olmak amacıyla seyahat eden kişilerin aldığı tüm sağlık ve organizasyon hizmetlerini kapsar.",
          "Türkiye'de bu faaliyetler 'Turistin Sağlığı' (tatil sırasında acil hastalanan turistlerin tedavisi) kavramından kesin olarak ayrılmıştır. Sağlık turizmi planlı, randevulu ve önceden organize edilmiş tedavi süreçlerini ifade eder."
        ]
      },
      {
        "heading": "Türkiye’de Sağlık Turizminin Başlıca Faaliyet Alanları",
        "paragraphs": [
          "1. Dental Turizm: İmplant, all-on-4, zirkonyum kaplama ve gülüş tasarımı. İngiltere ve Avrupa hastalarının en yoğun talep gösterdiği alandır.",
          "2. Saç Ekimi: DHI ve Safir FUE teknikleriyle İstanbul ve Antalya dünya lideri konumundadır.",
          "3. Estetik ve Plastik Cerrahi: Rinoplasti, meme estetiği, liposuction ve yüz gençleştirme operasyonları.",
          "4. Obezite Cerrahisi: Tüp mide (sleeve gastrectomy) ve mide baypası operasyonlarında İngiltere pazarı öne çıkar.",
          "5. İleri Tıp & Onkoloji: Organ nakli, kemik iliği, robotik cerrahi ve tüp bebek (IVF) tedavileri."
        ]
      },
      {
        "heading": "İstanbul, Antalya ve Diğer Destinasyonların Farklı İhtiyaçları",
        "paragraphs": [
          "İstanbul; ileri cerrahi branşlar, A Plus genel hastaneler ve saç ekimi merkezleriyle tüm yıl boyunca kesintisiz hasta çeken metropol niteliğindedir.",
          "Antalya ise; direkt uçuş ağı ve tatil konseptiyle diş klinikleri, estetik cerrahi ve göz tedavilerinde yaz ve bahar aylarında zirve yapan bir destinasyondur.",
          "İzmir butik klinik ve Ege yaşam tarzı avantajıyla; Ankara ise akademik hekim kadroları ve karmaşık cerrahilerle ayrışır."
        ]
      },
      {
        "heading": "Yurt Dışı Hastaya Dijital Erişim ve Dil Uyarlaması",
        "paragraphs": [
          "Türkiye'deki kliniklerin küresel rekabette öne çıkması için yalnızca kaliteli tedavi sunması yetmez; dijital kanallarda hedef ülkenin dilinde var olması şarttır. İngiltere, Almanya, Fransa ve Körfez ülkelerine yönelik çok dilli SEO, GEO ve performans kampanyaları kurulmalıdır."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Sağlık turizmi ile turistin sağlığı arasındaki fark nedir?",
        "a": "Turistin sağlığı Türkiye'de tatil yaparken aniden hastalanan kişinin acil tedavisidir. Sağlık turizmi ise kişinin doğrudan tedavi amacıyla Türkiye'ye planlı olarak seyahat etmesidir."
      },
      {
        "q": "Yabancı hastalar neden Türkiye'yi tercih ediyor?",
        "a": "Yüksek hekim tecrübesi, modern teknolojik donanım, Avrupa ve Amerika'ya kıyasla %50-70 maliyet avantajı ve bekleme süresinin olmaması en önemli nedenlerdir."
      }
    ],
    "officialSources": [
      {
        "title": "Sağlık Bakanlığı Uluslararası Sağlık Turizmi Dairesi",
        "url": "https://shgmturizmdb.saglik.gov.tr/"
      },
      {
        "title": "USHAŞ Türkiye Sağlık Turizmi Verileri",
        "url": "https://www.ushas.gov.tr/"
      }
    ],
    "internalLinks": [
      {
        "title": "Türkiye'de Sağlık Turizmi Merkezleri",
        "url": "/blog/turkiyede-saglik-turizmi-merkezleri"
      },
      {
        "title": "Antalya Sağlık Turizmi Ekosistemi",
        "url": "/antalya-saglik-turizmi"
      },
      {
        "title": "Türkiye'de Sağlık Turizmi Yapan Acentalar",
        "url": "/blog/turkiyede-saglik-turizmi-yapan-acentalar"
      },
      {
        "title": "Sağlık Turizmi Pazarlama Stratejisi 2026",
        "url": "/blog/saglik-turizmi-pazarlamasi-nasil-yapilir"
      }
    ]
  },
  {
    "id": "B12-MERKEZ",
    "slug": "turkiyede-saglik-turizmi-merkezleri",
    "url": "/blog/turkiyede-saglik-turizmi-merkezleri",
    "category": "Destinasyon Rehberi",
    "title": "Sağlık Turizmi Merkezleri ve Türkiye’de Yapıldığı Yerler: Destinasyon Rehberi",
    "h1": "Sağlık Turizmi Merkezleri ve Türkiye’de Yapıldığı Yerler: Destinasyon Rehberi",
    "seoTitle": "Sağlık Turizmi Merkezleri | Türkiye'de Nerede Yapılır? | Overseas",
    "metaDesc": "Sağlık turizmi merkezleri nerede bulunur? Türkiye'de sağlık turizmi yapılan şehirler, yetkili klinik doğrulama, HealthTürkiye listesi ve şehir branş analizi.",
    "primaryKeyword": "sağlık turizmi merkezleri",
    "secondaryKeywords": [
      "sağlık turizmi nerelerde yapılır",
      "türkiye sağlık turizmi şehirleri",
      "sağlık turizmi yapılan yerler"
    ],
    "searchIntent": "Destinasyon ve Lokasyon Sorgusu",
    "funnel": "MOFU",
    "readTime": "9 dk okuma",
    "publishedDate": "19 Ekim 2026",
    "author": "Overseas Marketing Araştırma Masası",
    "reviewer": "Lokasyon Strateji Masası",
    "quickAnswer": "Türkiye'de sağlık turizmi merkezleri başta İstanbul, Antalya, İzmir, Ankara, Bursa ve Muğla olmak üzere doğrudan uçuş ağına ve akredite sağlık altyapısına sahip büyükşehirlerde yoğunlaşmıştır. T.C. Sağlık Bakanlığı onaylı yetkili sağlık tesisleri ve merkezleri resmî olarak HealthTürkiye portalı üzerinden sorgulanabilir.",
    "sections": [
      {
        "heading": "Sağlık Turizmi Nerelerde Gerçekleşir?",
        "paragraphs": [
          "Sağlık turizmi faaliyetleri rastgele muayenehanelerde değil; Sağlık Bakanlığı'ndan Uluslararası Sağlık Turizmi Yetki Belgesi almış ruhsatlı hastaneler, tıp merkezleri ve polikliniklerde yürütülür.",
          "Türkiye'de uluslararası hasta kabul eden yetkili kurumların %80'den fazlası havalimanı ve otel entegrasyonu güçlü olan metropollerde yer alır."
        ]
      },
      {
        "heading": "Şehir ve Branş Odak Haritası",
        "paragraphs": [
          "Şehirlerin öne çıkan branş uzmanlıkları:",
          "1. İstanbul: Saç ekimi, genel cerrahi, onkoloji, estetik plastik cerrahi ve organ nakli.",
          "2. Antalya: Dental turizm (diş klinikleri), estetik cerrahi, saç ekimi ve göz tedavileri.",
          "3. İzmir: Butik diş tedavileri, obezite cerrahisi ve termal sağlık turizmi.",
          "4. Ankara: Üniversite ve araştırma hastaneleriyle ileri cerrahi, tüp bebek ve genel hastane operasyonları.",
          "5. Bursa & Afyonkarahisar: Termal sağlık turizmi, romatoloji ve medikal rehabilitasyon merkezleri."
        ]
      },
      {
        "heading": "Yetkili Klinik ve Merkez Nasıl Sorgulanır?",
        "paragraphs": [
          "Uluslararası hastaların ve aracı kuruluşların güvenliği için Sağlık Bakanlığı 'HealthTürkiye' platformunu kurmuştur. HealthTürkiye portalında yer almayan bir kliniğin yabancı hasta kabul yetkisi bulunmamaktadır.",
          "Doğrulama yapılırken kliniğin tescilli ticaret unvanı, ruhsat numarası ve EK-3/A yetki belgesi tarihi portal üzerinden teyit edilir."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Sağlık turizmi merkezi resmî bir unvan mıdır?",
        "a": "Hukuken 'Sağlık Turizmi Merkezi' adında ayrı bir ruhsat türü yoktur; yetkilendirilmiş hastane, tıp merkezi veya poliklinikler bu kapsamda merkez olarak adlandırılır."
      },
      {
        "q": "En çok sağlık turisti çeken il hangisidir?",
        "a": "Türkiye'ye gelen uluslararası hastaların en büyük bölümü İstanbul ve Antalya illerindeki yetkili sağlık tesislerinde tedavi olmaktadır."
      }
    ],
    "officialSources": [
      {
        "title": "HealthTürkiye Onaylı Sağlık Hizmeti Sağlayıcıları",
        "url": "https://healthturkiye.gov.tr/certificated-health-service-providers"
      },
      {
        "title": "Sağlık Bakanlığı Sağlık Hizmetleri Genel Müdürlüğü",
        "url": "https://shgmturizmdb.saglik.gov.tr/"
      }
    ],
    "internalLinks": [
      {
        "title": "Türkiye'de Sağlık Turizmi Sektör Yapısı",
        "url": "/blog/turkiyede-saglik-turizmi"
      },
      {
        "title": "Antalya Sağlık Turizmi Ekosistemi",
        "url": "/antalya-saglik-turizmi"
      },
      {
        "title": "Sağlık Turizmi Yetki Belgesi Ana Rehberi",
        "url": "/saglik-turizmi-yetki-belgesi"
      },
      {
        "title": "Yetkili Aracı Kuruluş Doğrulama Rehberi",
        "url": "/blog/turkiyede-saglik-turizmi-yapan-acentalar"
      }
    ]
  },
  {
    "id": "B15-DANISMAN",
    "slug": "antalya-saglik-turizmi-danismanligi",
    "url": "/blog/antalya-saglik-turizmi-danismanligi",
    "category": "Danışmanlık & Büyüme",
    "title": "Antalya Sağlık Turizmi Danışmanlığı: Mevzuat, Pazarlama ve Operasyon Farkları",
    "h1": "Antalya Sağlık Turizmi Danışmanlığı: Mevzuat, Pazarlama ve Operasyon Farkları",
    "seoTitle": "Antalya Sağlık Turizmi Danışmanlığı | Büyüme & Pazarlama | Overseas",
    "metaDesc": "Antalya sağlık turizmi danışmanlığı nedir? Ruhsat danışmanlığı, hasta operasyon danışmanlığı ile dijital pazarlama danışmanlığı arasındaki temel farklar.",
    "primaryKeyword": "antalya sağlık turizmi danışmanlığı",
    "secondaryKeywords": [
      "sağlık turizmi danışmanlığı antalya",
      "antalya klinik danışmanlığı",
      "sağlık turizmi pazarlama danışmanı"
    ],
    "searchIntent": "Danışmanlık Arayışı (Ticari & Bilgi)",
    "funnel": "MOFU",
    "readTime": "9 dk okuma",
    "publishedDate": "19 Ekim 2026",
    "author": "Overseas Marketing Danışmanlık Masası",
    "reviewer": "Bölgesel Strateji Masası",
    "quickAnswer": "Antalya sağlık turizmi danışmanlığı; şehirdeki klinik ve hastanelerin uluslararası pazara açılması için sunulan uzmanlık hizmetleridir. Temelde üçe ayrılır: 1) Hukuki ruhsat danışmanlığı (yetki belgesi alma), 2) Hasta operasyon danışmanlığı (VIP transfer ve otel süreçleri), 3) Dijital pazarlama danışmanlığı (hedef ülke reklamları, SEO, GEO ve CRM).",
    "sections": [
      {
        "heading": "Danışmanlık Türlerini Tanımlamak: Hukuk, Operasyon ve Pazarlama",
        "paragraphs": [
          "Antalya'da klinik yöneticileri 'danışmanlık' ararken sıklıkla farklı uzmanlıkları birbiriyle karıştırır.",
          "Bir avukatlık bürosu yetki belgesi ruhsatlandırma sürecini yürütürken; bir turizm acentesi hasta transfer operasyonunu çözer. Overseas Marketing ise kliniğe yurt dışından nitelikli hasta getiren dijital pazarlama, SEO, GEO ve CRM altyapısını kurar."
        ]
      },
      {
        "heading": "Overseas Marketing Hangi Hizmetleri Verir, Hangilerini Vermez?",
        "paragraphs": [
          "Verdiğimiz Hizmetler: Çok dilli Google Ads ve Meta Ads yönetimi, medikal SEO ve GEO optimizasyonu, 2 saniyede açılan açılış sayfaları, WhatsApp CRM entegrasyonu ve MQL/CAC analitiği.",
          "Vermediğimiz Hizmetler: Hastane adına yetki belgesi müracaatı yapmak, hasta taşımak veya tıbbi konsültasyon vermek. Biz bir teknoloji ve pazarlama büyüme ajansıyız."
        ]
      },
      {
        "heading": "Hizmet Seçiminde Sözleşme ve KPI Soruları",
        "paragraphs": [
          "Antalya'da bir pazarlama veya danışmanlık partneri seçerken kliniğin sorması gereken 3 soru:",
          "1. Raporlamanızda sadece lead sayısı mı var, yoksa gerçekleşen randevu ve CAC hesabı yapılıyor mu?",
          "2. Reklamlar 12 Kasım 2025 tarihli tanıtım mevzuatına ve Google Healthcare politikalarına uygun mu?",
          "3. Web sitemiz yapay zekâ arama motorlarında (ChatGPT, Gemini) otorite olarak konumlandırılıyor mu?"
        ]
      }
    ],
    "faqs": [
      {
        "q": "Danışmanlık alarak yetki belgesi almak zorunlu mudur?",
        "a": "Zorunlu değildir; klinik kendi hukuk veya kalite ekibiyle de EKİP üzerinden başvuruyu tamamlayabilir. Ancak süreç karmaşık olduğu için hukuki danışmanlık tercih edilebilir."
      },
      {
        "q": "Pazarlama danışmanlığı ile reklam ajansı aynı şey midir?",
        "a": "Stratejik danışmanlık sunan ajanslar bütçe matematiğini, pazar araştırmasını ve CRM satış hunisini kurarken; sıradan ajanslar sadece reklam butonuna basar."
      }
    ],
    "officialSources": [
      {
        "title": "2025 Uluslararası Sağlık Turizmi Yönetmeliği",
        "url": "https://resmigazete.gov.tr/eskiler/2025/04/20250426-2.htm"
      },
      {
        "title": "Sağlık Hizmetlerinde Tanıtım ve Bilgilendirme Yönetmeliği",
        "url": "https://antalyaism.saglik.gov.tr/"
      }
    ],
    "internalLinks": [
      {
        "title": "Antalya Sağlık Turizmi Reklam Ajansı",
        "url": "/antalya-saglik-turizmi-reklam-ajansi"
      },
      {
        "title": "Antalya Sağlık Turizmi Ekosistemi",
        "url": "/antalya-saglik-turizmi"
      },
      {
        "title": "Sağlık Turizmi Pazarlaması 2026",
        "url": "/blog/saglik-turizmi-pazarlamasi-nasil-yapilir"
      },
      {
        "title": "Yetki Belgesi Ana Rehberi",
        "url": "/saglik-turizmi-yetki-belgesi"
      }
    ]
  },
  {
    "id": "B16-WEB",
    "slug": "antalya-saglik-turizmi-web-sitesi",
    "url": "/blog/antalya-saglik-turizmi-web-sitesi",
    "category": "Web & Dönüşüm",
    "title": "Antalya Sağlık Turizmi Web Sitesi: Çok Dilli SEO, Güven ve Dönüşüm Kontrol Listesi",
    "h1": "Antalya Sağlık Turizmi Web Sitesi: Çok Dilli SEO, Güven ve Dönüşüm Kontrol Listesi",
    "seoTitle": "Antalya Sağlık Turizmi Web Sitesi | Çok Dilli SEO & KVKK | Overseas",
    "metaDesc": "Antalya sağlık turizmi web sitesi tasarımı: Çok dilli klinik siteleri, İngiltere/Almanya uyumu, mobil hız, KVKK veri güvenliği ve HealthTürkiye logosu.",
    "primaryKeyword": "antalya sağlık turizmi web sitesi",
    "secondaryKeywords": [
      "sağlık turizmi web tasarım antalya",
      "çok dilli klinik web sitesi",
      "sağlık turizmi landing page antalya",
      "antalya medikal web"
    ],
    "searchIntent": "Teknik ve Ticari Web Tasarım",
    "funnel": "BOFU",
    "readTime": "10 dk okuma",
    "publishedDate": "19 Ekim 2026",
    "author": "Overseas Marketing Web Tasarım Ekibi",
    "reviewer": "Teknik SEO Masası",
    "quickAnswer": "Antalya sağlık turizmi web sitesi; yurt dışındaki hastaların kliniğe güven duymasını, tedavi aşamalarını ana dilinde incelemesini ve kolayca randevu talep etmesini sağlayan yüksek performanslı dijital varlıktır. Başarılı bir sitede 2 saniyenin altında açılış hızı, mobil öncelikli tasarım, HealthTürkiye yetki tescili ve KVKK uyumlu şifreli formlar bulunmalıdır.",
    "sections": [
      {
        "heading": "Klinik Web Sitesinin Amacı ve Kapsamı",
        "paragraphs": [
          "Antalya'daki bir diş veya estetik kliniğinin web sitesi sıradan bir tanıtım broşürü değildir; 24 saat çalışan uluslararası hasta kabul merkezidir.",
          "İngiltere'den veya Almanya'dan siteye giren hasta; hekimin cerrahi tecrübesini, kullanılan implant veya malzeme markalarını, kliniğin sterilizasyon belgelerini ve tedavi adımlarını şeffafça görmek ister."
        ]
      },
      {
        "heading": "Yabancı Dil ve Yetki Bilgileri İçin Mevzuat Kontrolü",
        "paragraphs": [
          "12 Kasım 2025 tarihli yönetmelik uyarınca sağlık turizmi web sitelerinde:",
          "1. Sağlık Bakanlığı sağlık turizmi yetki belgesi numarası ve tescilli kuruluş unvanı açıkça yazılmalıdır.",
          "2. HealthTürkiye logosu ve kurumsal web portalına yönlendiren bağlantı bulunmalıdır.",
          "3. Tıbbi tedavilerde yanıltıcı indirim veya garantili sonuç iddialarına yer verilmemelidir."
        ]
      },
      {
        "heading": "Uluslararası SEO: URL Mimarisi, Hreflang ve Sayfa Hızı",
        "paragraphs": [
          "Farklı dillerdeki sayfalar alt klasörlerde (/en/, /de/) yapılandırılmalı ve karşılıklı self-referencing hreflang etiketleriyle arama motorlarına bildirilmelidir.",
          "Google Core Web Vitals standartlarında LCP (En Büyük İçerikli Boyama) süresi 2.5 saniyenin altında tutulmalı; mobil cihazlarda takılma veya kayma yaşanmamalıdır."
        ]
      },
      {
        "heading": "WhatsApp ve CRM Entegrasyonunda Sağlık Verisi Riski",
        "paragraphs": [
          "Web sitesindeki başvuru formlarında hastadan açık rızası olmadan özel nitelikli kişisel sağlık verisi (tıbbi rapor, hastalık geçmişi) toplanmamalıdır.",
          "WhatsApp entegrasyonu doğrudan nöbetçi tercümanın ekranına düşmeli ve KVKK/GDPR aydınlatma metni ilk karşılama mesajında hastaya sunulmalıdır."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Antalya sağlık turizmi web sitesinde hangi diller zorunludur?",
        "a": "Mevzuat açısından belirli bir dil zorunlu tutulmamakla birlikte; Antalya pazarı için İngilizce, Almanca ve Rusça dilleri ticari açıdan vazgeçilmezdir."
      },
      {
        "q": "Hasta verileri doğrudan forma yazdırılmalı mıdır?",
        "a": "Hayır. Veri minimizasyonu ilkesi gereği ilk formda yalnızca ad, ülke, telefon ve ilgilendiği branş toplanmalı; tıbbi detaylar güvenli kanaldan alınmalıdır."
      }
    ],
    "officialSources": [
      {
        "title": "Google Search Central — Uluslararası SEO ve Hreflang",
        "url": "https://developers.google.com/search/docs/specialty/international/localized-versions"
      },
      {
        "title": "Kişisel Verileri Koruma Kurumu (KVKK)",
        "url": "https://www.kvkk.gov.tr/"
      }
    ],
    "internalLinks": [
      {
        "title": "Antalya Sağlık Turizmi Reklam Ajansı",
        "url": "/antalya-saglik-turizmi-reklam-ajansi"
      },
      {
        "title": "Uluslararası SEO Hizmeti",
        "url": "/hizmetler/uluslararasi-seo-hizmeti"
      },
      {
        "title": "Generative Engine Optimization (GEO)",
        "url": "/hizmetler/geo-generative-engine-optimization"
      },
      {
        "title": "Antalya Sağlık Turizmi Ekosistemi",
        "url": "/antalya-saglik-turizmi"
      },
      {
        "title": "Sağlık Turizminde Chatbot ve CRM",
        "url": "/blog/saglik-turizminde-chatbot"
      }
    ]
  },
  {
    "id": "B17-TRACENTA",
    "slug": "turkiyede-saglik-turizmi-yapan-acentalar",
    "url": "/blog/turkiyede-saglik-turizmi-yapan-acentalar",
    "category": "Acenta & Doğrulama",
    "title": "Türkiye'de Sağlık Turizmi Yapan Acentalar: Yetki Listesi Nasıl Doğrulanır?",
    "h1": "Türkiye'de Sağlık Turizmi Yapan Acentalar: Yetki Listesi Nasıl Doğrulanır?",
    "seoTitle": "Türkiye'de Sağlık Turizmi Yapan Acentalar | Resmî Liste Doğrulama | Overseas",
    "metaDesc": "Türkiye'de sağlık turizmi yapan acentalar listesi: USHAŞ ve HealthTürkiye yetkili aracı kuruluş sicili nasıl sorgulanır? Yetki belgesi kontrol adımları.",
    "primaryKeyword": "türkiye'de sağlık turizmi yapan acentalar",
    "secondaryKeywords": [
      "sağlık turizmi acentaları listesi",
      "türkiye yetkili aracı kuruluşlar",
      "ushas yetkili acentalar"
    ],
    "searchIntent": "Güven ve Doğrulama Sorgusu",
    "funnel": "MOFU",
    "readTime": "9 dk okuma",
    "publishedDate": "19 Ekim 2026",
    "author": "Overseas Marketing Araştırma Masası",
    "reviewer": "Acente Denetim Masası",
    "quickAnswer": "Türkiye'de sağlık turizmi yapan acentalar; T.C. Sağlık Bakanlığı ve USHAŞ tarafından tescillenmiş yetkili aracı kuruluşlardır. Resmî ve güncel yetkili acenta listesi münhasıran devletin resmî portalı olan HealthTürkiye (healthturkiye.gov.tr) üzerinden sorgulanabilir. İnternetteki uydurma 'en iyi 10 acente' blog listelerine itibar edilmemelidir.",
    "sections": [
      {
        "heading": "Türkiye Genelindeki Aracı Kuruluşları Nereden Bulabilirsiniz?",
        "paragraphs": [
          "Türkiye'de sağlık turizmi yetkisine sahip yüzlerce aracı kuruluş bulunmaktadır. Bu kuruluşlar İstanbul, Antalya, İzmir, Ankara ve Muğla gibi turizm merkezlerinde konuşlanmıştır.",
          "Yabancı hastalar veya klinik yöneticileri yetkili acenta listesini ararken ticari SEO amacıyla açılmış sahte sıralama sitelerine değil; Sağlık Bakanlığı’nın resmî kayıtlarına başvurmalıdır."
        ]
      },
      {
        "heading": "Yetki Numarası ve Tüzel Kişilik Eşleşmesi Nasıl Kontrol Edilir?",
        "paragraphs": [
          "1. HealthTürkiye portalında 'Yetkili Aracı Kuruluşlar' sekmesi açılır.",
          "2. Firmanın vergi levhasındaki resmî ticaret unvanı aratılır.",
          "3. Firmanın A Grubu Seyahat Acentesi unvanı ile USHAŞ yetki belgesi sicil numarası eşleştirilir.",
          "4. Tescilli olmayan veya belgesi askıya alınmış kurumlarla kesinlikle sözleşme imzalanmamalıdır."
        ]
      },
      {
        "heading": "Overseas Marketing Acente Listesinde Neden Yer Almaz?",
        "paragraphs": [
          "Overseas Marketing bir sağlık turizmi aracı kuruluşu veya seyahat acentası DEĞİLDİR. Overseas Marketing; sağlık tesislerine ve yetkili aracı kuruluşlara uluslararası hasta kazanımı, performans reklamcılığı ve CRM yazılımı danışmanlığı veren bir teknoloji ajansıdır."
        ]
      }
    ],
    "faqs": [
      {
        "q": "İnternetteki 'En İyi Sağlık Turizmi Acentaları' listeleri resmî midir?",
        "a": "Hayır. Bu listeler genellikle ajansların veya web sitelerinin ticari reklam amaçlı hazırladığı içeriklerdir; resmî geçerliliği yoktur. Resmî tek kaynak HealthTürkiye portalıdır."
      },
      {
        "q": "Belgesiz acentaya hasta yönlendiren hekime ceza uygulanır mı?",
        "a": "Evet. 2025 yönetmeliği hem yetkisiz aracıya hem de onunla çalışan sağlık tesisine ağır yaptırımlar öngörmüştür."
      }
    ],
    "officialSources": [
      {
        "title": "HealthTürkiye Yetkili Aracı Kuruluşlar Sorgulama",
        "url": "https://healthturkiye.gov.tr/certificated-health-service-providers"
      },
      {
        "title": "USHAŞ Uluslararası Sağlık Hizmetleri A.Ş.",
        "url": "https://www.ushas.gov.tr/"
      }
    ],
    "internalLinks": [
      {
        "title": "Antalya Sağlık Turizmi Acentaları",
        "url": "/antalya-saglik-turizmi/acentalari"
      },
      {
        "title": "Aracı Kuruluş Yetki Belgesi Şartları",
        "url": "/blog/saglik-turizmi-araci-kurulus-yetki-belgesi"
      },
      {
        "title": "Sağlık Turizmi Acentası Nasıl Kurulur?",
        "url": "/saglik-turizmi-acentesi-acmak"
      },
      {
        "title": "Türkiye'de Sağlık Turizmi Sektör Rehberi",
        "url": "/blog/turkiyede-saglik-turizmi"
      },
      {
        "title": "Yetkili Aracı Kuruluşlar İçin Büyüme Ajansı",
        "url": "/saglik-turizmi-araci-kurulus-pazarlama"
      }
    ]
  },
  {
    "id": "B20-AI",
    "slug": "saglik-turizminde-chatbot",
    "url": "/blog/saglik-turizminde-chatbot",
    "category": "Teknoloji & Yapay Zekâ",
    "title": "Sağlık Turizminde Chatbot ve AI Call Agent: Randevu, Dil ve KVKK",
    "h1": "Sağlık Turizminde Chatbot ve AI Call Agent: Randevu, Dil ve KVKK",
    "seoTitle": "Sağlık Turizminde Chatbot & AI Call Agent | KVKK & CRM | Overseas",
    "metaDesc": "Sağlık turizminde chatbot ve AI Call Agent kullanımı: 7/24 çok dilli hasta karşılama, WhatsApp CRM entegrasyonu, tıbbi teşhis sınırı ve KVKK veri güvenliği.",
    "primaryKeyword": "sağlık turizminde chatbot",
    "secondaryKeywords": [
      "sağlık turizmi yapay zeka",
      "sağlık turizmi whatsapp chatbot",
      "ai call agent sağlık",
      "sağlık turizmi crm otomasyon"
    ],
    "searchIntent": "B2B Teknoloji ve Otomasyon",
    "funnel": "MOFU",
    "readTime": "10 dk okuma",
    "publishedDate": "19 Ekim 2026",
    "author": "Overseas Marketing Yapay Zekâ Ekibi",
    "reviewer": "Yapay Zekâ ve Veri Güvenliği Masası",
    "quickAnswer": "Sağlık turizminde chatbot ve AI Call Agent; yurt dışından gelen yabancı hastaları 7/24 kendi dilinde karşılayan, sık sorulan soruları yanıtlayan, ön bilgi toplayan ve randevu talebini CRM'e işleyen akıllı otomasyon sistemleridir. Tıbbi teşhis koyamaz veya reçete yazamazlar; görevleri iletişim hızını garanti altına almak ve nitelikli lead'i insan koordinatöre devretmektir.",
    "sections": [
      {
        "heading": "Chatbot Ne Yapar, Ne Yapmaz? Tıbbi Teşhis Sınırı",
        "paragraphs": [
          "Yapay zekâ tabanlı sesli ve yazılı asistanlar sağlık turizmi operasyonlarında devrim yaratmaktadır. Ancak yasal sınır kesin ve nettir: AI sistemleri hekim yerine geçemez, teşhis koyamaz, ameliyat garantisi veremez veya ilaç öneremez.",
          "Chatbot'un rolü; hastanın dilini tespit etmek, ulaşım ve konaklama süreçlerini açıklamak, hekimin uzmanlık alanlarını anlatmak ve hastanın tıbbi fotoğraflarını hekim değerlendirmesi için güvenli CRM'e aktarmaktır."
        ]
      },
      {
        "heading": "WhatsApp, Form, Çağrı Merkezi ve CRM Entegrasyon Mimarisi",
        "paragraphs": [
          "Uluslararası hasta gece 03:00'te WhatsApp'tan mesaj attığında AI Call Agent devreye girer. Hastayı ana dilinde (İngilizce, Almanca, Fransızca, Arapça) karşılar, ilgilendiği tedaviyi sorar ve uygun ön değerlendirme adımlarını başlatır.",
          "Görüşme anında CRM'e kaydedilir, hasta kartı oluşturulur ve sabah mesaiye başlayan hasta koordinatörüne özet bir brif olarak iletilir."
        ]
      },
      {
        "heading": "KVKK ve GDPR: Özel Nitelikli Kişisel Sağlık Verisi Riski",
        "paragraphs": [
          "Kişisel Verilerin Korunması Kanunu (KVKK md. 6) uyarınca sağlık verileri özel nitelikli kişisel veridir. Açık rıza olmaksızın işlenemez ve üçüncü taraf kontrolsüz LLM sağlayıcılarına aktarılamaz.",
          "Overseas Marketing'in kurduğu AI ve CRM mimarilerinde veriler uçtan uca şifrelenir, hasta açık rıza onayları dijital olarak loglanır ve veri güvenliği standartları eksiksiz uygulanır."
        ]
      },
      {
        "heading": "İnsan Temsilciye Devir Kuralları ve Yanıt Hızı Metrikleri",
        "paragraphs": [
          "AI asla süreci tek başına bitirmemelidir. Hasta karmaşık bir tıbbi soru sorduğunda, ameliyat kaygısı belirttiğinde veya özel fiyat pazarlığına girdiğinde sistem 'insan devri' (human handoff) protokolünü tetikler ve canlı koordinatörü hatta bağlar."
        ]
      }
    ],
    "faqs": [
      {
        "q": "AI chatbot hasta için teşhis koyabilir mi?",
        "a": "Kesinlikle hayır. Tıbbi teşhis ve tedavi önerisi yalnızca yetkili hekimler tarafından verilebilir. Chatbot yalnızca idari ve operasyonel bilgi sağlar."
      },
      {
        "q": "Sağlık verileri genel yapay zekâ modellerine aktarılır mı?",
        "a": "Hayır. KVKK ve GDPR uyumlu kurumsal mimarilerde kapalı devre ve şifreli veri tabanları kullanılır; hasta verileri yapay zekânın genel eğitim havuzuna gönderilmez."
      }
    ],
    "officialSources": [
      {
        "title": "Kişisel Verileri Koruma Kurumu (KVKK) — Sağlık Verileri Rehberi",
        "url": "https://www.kvkk.gov.tr/"
      },
      {
        "title": "Google Search Central — AI Optimization Guide",
        "url": "https://developers.google.com/search/docs/fundamentals/ai-optimization-guide"
      }
    ],
    "internalLinks": [
      {
        "title": "Yetkili Aracı Kuruluşlar İçin Büyüme Ajansı",
        "url": "/saglik-turizmi-araci-kurulus-pazarlama"
      },
      {
        "title": "Sağlık Turizmi Performans Pazarlama",
        "url": "/blog/saglik-turizmi-performans-pazarlama"
      },
      {
        "title": "Sağlık Turizmi Pazarlaması 2026",
        "url": "/blog/saglik-turizmi-pazarlamasi-nasil-yapilir"
      },
      {
        "title": "Generative Engine Optimization (GEO)",
        "url": "/hizmetler/geo-generative-engine-optimization"
      },
      {
        "title": "Antalya Sağlık Turizmi Web Sitesi",
        "url": "/blog/antalya-saglik-turizmi-web-sitesi"
      }
    ]
  }
];
