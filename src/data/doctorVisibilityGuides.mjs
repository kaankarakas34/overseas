// Hekimlere yönelik iki rehberin (CNT-14: D09, D17) tek kaynağı; healthTourismGuides.mjs listesi üzerinden yayınlanır.
// Konu ayrımı: D09 “Google’da neden çıkmıyorum?” sorusunun nedenini bulur; aramaların kaydı /blog/doktor-dijital-gorunurluk-analizi sayfasındadır.
// D17 hekimin kendi kararlarını (konu, kanal, sınır) anlatır; hizmet kapsamı /doktor-marka-yonetimi sayfasındadır.
// Dayanak: aşağıdaki Google belgeleri ve 33075 sayılı Resmî Gazete (madde 5); 25.12.2026'da okundu.

const RULE = 'https://www.resmigazete.gov.tr/eskiler/2025/11/20251112-2.htm';
const MISSING = 'https://support.google.com/webmasters/answer/7474347';
const LOCAL = 'https://support.google.com/business/answer/7091';
const PROFILE = 'https://support.google.com/business/answer/3038177';
const STARTER = 'https://developers.google.com/search/docs/fundamentals/seo-starter-guide';

const TR = { guide: true, hasEnglish: true, lang: 'tr', serviceCategory: 'Rehber', updated: '2026-12-25', faqTitle: 'Sık sorulan sorular', sourcesTitle: 'Kaynaklar' };
const EN = { guide: true, hasEnglish: true, lang: 'en', serviceCategory: 'Guide', updated: '2026-12-25', faqTitle: 'Frequently asked questions', sourcesTitle: 'Sources' };
const RULE_TR = ['Resmî Gazete 33075: Sağlık Hizmetlerinde Tanıtım ve Bilgilendirme Yönetmeliği', RULE];
const RULE_EN = ['Official Gazette 33075: regulation on health promotion and information (Turkish)', RULE];

const GOOGLE = '/blog/reklam-vermeden-doktor-googleda-nasil-gorunur';
const PERSONAL = '/blog/doktor-kisisel-marka-reklam-yasagi';

export const DOCTOR_VISIBILITY_GUIDES = [
  {
    path: GOOGLE,
    tr: {
      ...TR, path: GOOGLE,
      serviceName: 'Reklam Vermeden Doktor Google’da Nasıl Görünür?',
      title: 'Doktor Google’da Nasıl Görünür? Reklamsız Yol | Overseas',
      description: 'Doktor Google’da neden çıkmıyor, reklam vermeden nasıl görünür? Sorunu beş dakikada bulan kontrol, ücretsiz Google kaydı ve yapılacakların sırası.',
      h1: 'Reklam vermeden doktor Google’da nasıl görünür?',
      lede: 'Google’da çıkmamanın birkaç ayrı nedeni olabilir ve her birinin çözümü farklıdır. Önce hangisi olduğunu bulun.',
      answer: {
        title: 'Doktor Google’da nasıl görünür?',
        text: 'Doktor, Google’da iki ücretsiz yerde görünür: haritadaki işletme profilinde ve normal arama sonuçlarında. Bunun için doğru bilgilerle doğrulanmış bir profil, Google’ın girebildiği bir hekim sayfası ve hastaların sorularını cevaplayan kaynaklı yazılar gerekir. Sıra satın alınamaz ve garanti edilemez.',
      },
      sections: [
        {
          id: 'neden',
          title: 'Doktor Google’da neden çıkmıyor?',
          intro: 'Google’a “site:” yazıp hemen ardına alan adınızı ekleyin, örneğin site:ornek.com. Sonra adınızı ve uzmanlığınızı ayrı ayrı arayın.',
          table: {
            head: ['Gördüğünüz', 'Olası neden', 'İlk iş'],
            rows: [
              ['site: aramasında hiçbir sayfa yok', 'Site yeni veya Google’a kapalı', 'Search Console’da sayfayı denetleyin'],
              ['Sayfa var, adınızla çıkmıyor', 'Adınız sayfada yok veya görselin içinde', 'Adı ve uzmanlığı başlığa yazı olarak ekleyin'],
              ['Adınızla çıkıyor, uzmanlıkla çıkmıyor', 'O konuyu anlatan sayfa yok ya da rakip çok', 'Belirli bir hasta sorusuna sayfa yazın'],
              ['Haritada yok', 'Profil yok, doğrulanmamış veya askıda', 'Google İşletme Profili’ne girip durumu okuyun'],
              ['Eski kurum çıkıyor', 'Eski kayıt silinmemiş', 'Önce eski kurumun sayfasını düzelttirin'],
            ],
          },
          outro: 'Yeni bir sayfanın Google’a girmesi genellikle birkaç gün ile birkaç hafta arasında sürer. Dün açılan site için henüz sorun aramayın.',
        },
        {
          id: 'kayit',
          title: 'Google doktor kaydı nasıl açılır ve düzeltilir?',
          steps: [
            ['Önce arayın', 'Adınıza açılmış bir profil olabilir. Varsa yenisini açmayın, sahipliğini isteyin.'],
            ['Tek hekim misiniz, bakın', 'Aynı adreste birkaç hekim varsa kurumun ve hekimin profili ayrı olabilir. Hekim profilinde yalnız hekimin adı yazılır.'],
            ['Adı sade yazın', '“Dr. Ad Soyad” yeter. Şehir, tedavi veya “en iyi” eklemeyin.'],
            ['Adres, telefon ve saatleri eşitleyin', 'Web sitenizle aynı olsun. Hasta kabul etmediğiniz adresi yazmayın.'],
            ['Doğrulayın', 'Google’ın gösterdiği yöntemle. Kayıt ücretsizdir; “Google’da özel kayıt” satanlara ödeme yapmayın.'],
          ],
          outro: 'Harita sıralamasında Google üç şeye bakar: aramayla ilgi, uzaklık ve bilinirlik. Daha iyi sıra için ödeme yapılamaz. Yeni açılan yerler için ayrıntı [muayenehane rehberinde](/blog/muayenehane-dijital-kimlik-yonetimi).',
        },
        {
          id: 'sayfa',
          title: 'Hekimin sitesinde önce hangi sayfa yazılır?',
          items: [
            ['Hekim sayfası', 'Ad, tescilli uzmanlık, eğitim, kurum ve iletişim. Adınızla yapılan aramanın cevabı burasıdır. [Biyografi örneği](/blog/doktor-web-sitesi-nasil-olmali)'],
            ['En sık sorulan üç soru', 'Muayenede her gün duyduğunuz sorular. Her birine bir sayfa, cevabı ilk paragrafta.'],
            ['Tedavi sayfaları', 'Kimler için değerlendirilir, riskleri nelerdir, süreç nasıl ilerler? Yalnız kendi alanınızda.'],
            ['İletişim', 'Adres, harita, kabul saatleri. Telefon numarası dokununca aramalı.'],
          ],
          outro: 'Aynı metni ilçe adlarını değiştirerek çoğaltmayın. Tek ve iyi yazılmış bir sayfa, birbirinin aynı on sayfadan daha yararlıdır. Siteyi bizim hazırlamamızı isterseniz [doktor web sitesi tasarımı](/doktor-web-sitesi-tasarimi) sayfasına bakın.',
        },
        {
          id: 'yasak',
          title: 'Doktor Google reklam yasağı neyi kapsar?',
          table: {
            head: ['Google’daki yer', 'Hekim, yurt içi', 'Not'],
            rows: [
              ['“Sponsorlu” sonuç', 'Hayır', 'Ücretli öne çıkarma'],
              ['Normal sonuç', 'Evet', 'Başlık ve metin de kurala uyar'],
              ['Harita kaydı', 'Evet', 'Ücretsiz ve doğru bilgiyle'],
              ['Anahtar kelime', 'Sınırlı', '“En iyi”, “ucuz” gibi sözler kullanılmaz'],
            ],
          },
          outro: 'Yurt dışına reklam ayrı kurallara bağlıdır: [doktor yurt dışına reklam verebilir mi](/blog/doktor-yurt-disina-reklam-verebilir-mi).',
        },
        {
          id: 'takip',
          title: 'Çalıştığını nasıl anlarsınız?',
          bullets: [
            'Birinci ay: adınızla arayınca doğru sayfa ve doğru adres çıkıyor mu?',
            'İkinci ay: Search Console’da hangi sorular için gösterim aldınız?',
            'Üçüncü ay: hangi sayfa okunuyor, hangisi hiç görünmüyor?',
            'Her ay: harita kaydındaki saat ve telefon hâlâ doğru mu?',
          ],
          outro: 'Aylar örnek bir plandır, sonuç sözü değildir. Bütün sonuçları kaydetmek için [doktor dijital görünürlük analizi](/blog/doktor-dijital-gorunurluk-analizi) tablosunu kullanın.',
        },
      ],
      faq: [
        ['Google’da doktor profili açmak ücretli mi?', 'Hayır. İşletme profili ücretsizdir. Google adına arayıp ücret isteyen kişilere ödeme yapmayın.'],
        ['Web sitem yoksa Google’da çıkabilir miyim?', 'Evet. Harita kaydınız, hastanenizin hekim sayfası ve LinkedIn profiliniz çıkabilir. Kendi siteniz olmadan hasta sorularında görünmek ise zordur.'],
        ['Ne kadar sürer?', 'Bazı düzeltmeler birkaç günde, içerik çalışması aylar içinde görünür. Rekabete ve sitenin durumuna göre değişir; kesin süre verilemez.'],
        ['Hastalardan yorum istemeli miyim?', 'Hediye veya indirim karşılığında asla. Yorumu reklam gibi paylaşmak da yasaktır. Kararı avukatınızla verin, yalnız yanlış bilgi içeren yorumları Google’a bildirin.'],
      ],
      sources: [
        ['Google: sayfam aramada neden yok? (İngilizce)', MISSING],
        ['Google İşletme Profili: yerel sıralama (İngilizce)', LOCAL],
        ['Google İşletme Profili: hekim ve kurum kuralları (İngilizce)', PROFILE],
        ['Google: SEO başlangıç rehberi (İngilizce)', STARTER],
        RULE_TR,
      ],
      related: { title: 'İlgili sayfalar', text: 'Bu işi bize bırakmak isterseniz kapsam [doktorlar için SEO ve GEO](/doktorlar-icin-seo-ve-geo) sayfasında. Basında yer alma tarafını [doktor PR ve medya tanıtımı](/doktor-pr-medya-tanitimi) sayfasında anlatıyoruz.' },
      cta: { title: 'Google’da neden çıkmadığınızı birlikte bulalım', text: 'Adınızı, uzmanlığınızı ve varsa site adresinizi yazın. İlk kontrolü birlikte yapalım.', button: 'Ön Görüşme Al' },
    },
    en: {
      ...EN, path: GOOGLE,
      serviceName: 'How Can a Doctor Appear on Google Without Ads?',
      title: 'How Doctors Can Appear on Google Without Ads | Overseas',
      description: 'Why does a doctor not show up on Google, and what helps without ads? A quick check to find the cause, the free Google listing and what to do first.',
      h1: 'How can a doctor appear on Google without ads?',
      lede: 'There are several reasons for not showing up on Google, and each has a different fix. Find out which one applies first.',
      answer: {
        title: 'How does a doctor appear on Google?',
        text: 'A doctor can appear in two free places on Google: a Business Profile on the map and the normal search results. That takes a verified profile with correct details, a doctor page Google can reach, and sourced articles that answer patients’ questions. Positions cannot be bought or guaranteed.',
      },
      sections: [
        {
          id: 'neden',
          title: 'Why does a doctor not show up on Google?',
          intro: 'Type “site:” into Google followed directly by your domain, for example site:example.com. Then search for your name and your specialty separately.',
          table: {
            head: ['What you see', 'Likely cause', 'First step'],
            rows: [
              ['No pages in the site: search', 'The site is new or closed to Google', 'Inspect the page in Search Console'],
              ['Pages exist, but not for your name', 'Your name is missing or inside an image', 'Add your name and specialty to the heading as text'],
              ['You appear for your name, not your specialty', 'No page on the topic, or strong competition', 'Write a page for one specific patient question'],
              ['Not on the map', 'Profile missing, unverified or suspended', 'Check the status in Google Business Profile'],
              ['Your old workplace appears', 'The old listing is still there', 'Ask the old workplace to correct its page first'],
            ],
          },
          outro: 'A new page usually takes between a few days and a few weeks to reach Google. If your site went live yesterday, it is too early to look for a problem.',
        },
        {
          id: 'kayit',
          title: 'How do you create and correct a Google listing?',
          steps: [
            ['Search first', 'A profile in your name may already exist. If so, request ownership instead of opening another.'],
            ['Check whether you are the only doctor', 'If several doctors work at the address, the clinic and the doctor may have separate profiles. A doctor’s profile carries only the doctor’s name.'],
            ['Keep the name plain', '“Dr Name Surname” is enough. Do not add a city, a treatment or “best”.'],
            ['Match address, phone and hours', 'They should be the same as on your website. Do not list an address where you do not see patients.'],
            ['Verify it', 'Use the method Google shows you. The listing is free; do not pay anyone selling a “special Google listing”.'],
          ],
          outro: 'For map results, Google looks at relevance, distance and prominence. You cannot pay for a better position. For newly opened places, see our [practice guide](/blog/muayenehane-dijital-kimlik-yonetimi).',
        },
        {
          id: 'sayfa',
          title: 'Which pages should you write first?',
          items: [
            ['Doctor page', 'Name, registered specialty, training, workplace and contact details. It answers searches for your name. [Biography example](/blog/doktor-web-sitesi-nasil-olmali)'],
            ['The three most common questions', 'The ones you hear every day in consultations. One page each, with the answer in the first paragraph.'],
            ['Treatment pages', 'Who is it considered for, what are the risks and how does it proceed? Only within your own field.'],
            ['Contact', 'Address, map and consultation hours. Tapping the phone number should start a call.'],
          ],
          outro: 'Do not copy the same text with different district names. One well-written page is more useful than ten identical ones. If you want us to prepare the site, see [website design for doctors](/doktor-web-sitesi-tasarimi).',
        },
        {
          id: 'yasak',
          title: 'What does the ban mean for doctors on Google?',
          table: {
            head: ['Place on Google', 'Doctor, within Turkey', 'Note'],
            rows: [
              ['“Sponsored” result', 'No', 'Paid promotion'],
              ['Normal result', 'Yes', 'The title and text must follow the rules too'],
              ['Map listing', 'Yes', 'Free, with correct details'],
              ['Keywords', 'Limited', 'No words such as “best” or “cheap”'],
            ],
          },
          outro: 'Advertising abroad has its own rules: [can a doctor advertise abroad](/blog/doktor-yurt-disina-reklam-verebilir-mi).',
        },
        {
          id: 'takip',
          title: 'How do you know it is working?',
          bullets: [
            'Month one: does a search for your name show the right page and address?',
            'Month two: for which questions did Search Console record impressions?',
            'Month three: which pages are read, and which never appear?',
            'Every month: are the hours and phone number on the map still right?',
          ],
          outro: 'The months are an example plan, not a promise of results. To record everything you find, use the table in our [visibility check for doctors](/blog/doktor-dijital-gorunurluk-analizi).',
        },
      ],
      faq: [
        ['Does a Google profile cost anything?', 'No. A Business Profile is free. Do not pay people who call on behalf of Google and ask for a fee.'],
        ['Can I appear without a website?', 'Yes. Your map listing, your hospital’s doctor page and your LinkedIn profile can appear. Showing up for patients’ questions is hard without your own site.'],
        ['How long does it take?', 'Some corrections show within days, while content takes months. It depends on competition and the state of your site, so nobody can give an exact time.'],
        ['Should I ask patients for reviews?', 'Never in return for a gift or discount. Sharing reviews as advertising is banned as well. Decide with your lawyer, and report only reviews that contain false information to Google.'],
      ],
      sources: [
        ['Google: why is my page missing from Search?', MISSING],
        ['Google Business Profile: local ranking', LOCAL],
        ['Google Business Profile: rules for practitioners', PROFILE],
        ['Google: SEO starter guide', STARTER],
        RULE_EN,
      ],
      related: { title: 'Related pages', text: 'If you would rather leave this to us, see [SEO and GEO for doctors](/doktorlar-icin-seo-ve-geo). Media coverage is on the [doctor PR](/doktor-pr-medya-tanitimi) page.' },
      cta: { title: 'Let us find out why you are not showing up', text: 'Tell us your name, your specialty and your website, if you have one. We will do the first check together.', button: 'Request a Consultation' },
    },
  },
  {
    path: PERSONAL,
    tr: {
      ...TR, path: PERSONAL,
      serviceName: 'Doktor Kişisel Markası Nasıl Oluşturulur?',
      title: 'Doktor Kişisel Markası Nasıl Oluşturulur? | Overseas',
      description: 'Doktor kişisel markası reklam yasağı içinde nasıl kurulur? Tek cümlelik tanım, konu seçimi, doğru kanal, haftalık düzen ve kaçınılacak hatalar.',
      h1: 'Doktor kişisel markası nasıl oluşturulur?',
      lede: 'Kişisel marka logo veya takipçi sayısı değildir. Adınız geçtiğinde insanların sizi hangi konuyla hatırladığıdır.',
      answer: {
        title: 'Doktor kişisel markası nasıl oluşturulur?',
        text: 'Önce hangi konuda bilinmek istediğinizi tek cümleyle yazın. Sonra tescilli uzmanlığınızı ve geçmişinizi tek bir hekim sayfasında toplayın. Bir ana kanal seçip hastaların veya meslektaşların gerçek sorularını düzenli cevaplayın. Övgü, fiyat, hasta teşekkürü ve ücretli öne çıkarma kullanmayın.',
      },
      sections: [
        {
          id: 'cumle',
          title: 'Hangi konuda bilinmek istiyorsunuz?',
          intro: 'Şu cümleyi doldurun: “Ben … uzmanıyım, en çok … konusunda çalışıyorum ve … sorusunu anlaşılır biçimde cevaplıyorum.”',
          table: {
            head: ['Yazılan', 'Sorun', 'Daha iyisi'],
            rows: [
              ['“Alanında lider göz doktoru”', 'Üstünlük iddiası, yasak', '“Göz hastalıkları uzmanı; katarakt ve kornea üzerine çalışıyor”'],
              ['“Estetik uzmanı”', 'Tescilli bir uzmanlık adı değil', 'Diplomadaki uzmanlık adı'],
              ['“Her konuda yanınızdayız”', 'Kimse neyle hatırlayacağını bilmez', 'Üç konu seçmek'],
            ],
          },
          outro: 'Cümledeki her bilginin belgesi olmalı. Sertifika adı uzmanlık unvanı gibi yazılmaz.',
        },
        {
          id: 'kanal',
          title: 'Doktor dijital marka yönetiminde hangi kanal seçilmeli?',
          table: {
            head: ['Ulaşmak istediğiniz', 'Ana kanal', 'Uygun içerik'],
            rows: [
              ['Hastalar', 'Web sitesi ve kısa video', 'Sık sorulan soruların cevabı'],
              ['Meslektaşlar', 'LinkedIn ve kongreler', 'Yayın özeti, mesleki görüş'],
              ['Gazeteciler', 'E-posta ve basın dosyası', 'Kamu sağlığı konuları'],
              ['Yabancı hastalar', 'Çalıştığınız yetkili tesisin sitesi', 'Tesisin kurallarıyla, hedef dilde'],
            ],
          },
          outro: 'Bir ana kanalla başlayın. Ayrıntılar: [video ve Instagram](/doktorlar-icin-youtube-instagram-icerik-pazarlamasi), [LinkedIn](/doktorlar-icin-linkedin-pazarlamasi), [basın](/doktor-pr-medya-tanitimi).',
        },
        {
          id: 'duzen',
          title: 'Yoğun bir hekim bunu nasıl sürdürür?',
          steps: [
            ['Soruları not edin', 'Muayeneden çıkınca o gün duyduğunuz bir soruyu yazın. Hastanın adı ve bilgisi yazılmaz.'],
            ['Ayda bir gün ayırın', 'Dört soruyu arka arkaya sesli cevaplayın. Bir yardımcı bunu yazıya veya videoya çevirebilir.'],
            ['Tıbbi kontrolü siz yapın', 'Kaynak, tarih ve istisnalar eklenmeden yayın yok.'],
            ['Tek yerde toplayın', 'Her içerik [doktor web sitenizdeki](/doktor-web-sitesi-tasarimi) ilgili sayfaya bağlansın. Sosyal medya hesabı kapansa da bilgi kalır.'],
            ['Üç ayda bir temizleyin', 'Eskiyen bilgiyi düzeltin, güncelliğini yitireni kaldırın.'],
          ],
        },
        {
          id: 'hatalar',
          title: 'Kişisel markaya en çok ne zarar verir?',
          bullets: [
            'Satın alınmış takipçi, yorum veya övgü yazısı',
            'Hasta videosunu “deneyim paylaşımı” diye yayımlamak',
            'Ameliyat görüntüsünü ilgi çeksin diye paylaşmak',
            'Başka hekimi kötülemek veya kendini kıyaslamak',
            'Uzmanlık dışı konuda konuşmak',
            'Hesapların ajansın adına açılması; ayrılınca hepsi kaybolabilir',
          ],
          outro: 'Hasta görseli ve yorum kuralları ayrıca açıklandı: [öncesi ve sonrası fotoğraf](/blog/doktor-oncesi-sonrasi-fotograf), [hasta yorumu](/blog/doktor-hasta-yorumu-paylasabilir-mi).',
        },
        {
          id: 'olcum',
          title: 'Hekim itibar yönetimi nasıl takip edilir?',
          items: [
            ['Adınız aranınca', 'İlk sayfada doğru unvan ve güncel kurum çıkıyor mu?'],
            ['Konunuz sorulunca', 'Seçtiğiniz üç konudan birinde siteniz görünüyor mu?'],
            ['Size gelenler', 'Hastalar veya meslektaşlar hangi içerikten söz ediyor? Bunu sormak en basit ölçüdür.'],
            ['Yanlış bilgi', 'Kaç hatalı kayıt düzeldi, kaçı duruyor?'],
          ],
          outro: 'Adım adım kontrol için [doktor dijital görünürlük analizi](/blog/doktor-dijital-gorunurluk-analizi) rehberini kullanın.',
        },
      ],
      faq: [
        ['Kişisel marka çalışması reklam yasağına girer mi?', 'Mesleki bilgi ve sağlık bilgilendirmesi serbesttir. Övgü, kıyas, fiyat, hasta teşekkürü veya ücretli öne çıkarma eklendiğinde reklama dönüşür.'],
        ['Hastanede çalışırken kişisel marka kurulabilir mi?', 'Kurulabilir. Önce kurumun iletişim kurallarını ve sözleşmenizi okuyun. Kurumun adını, logosunu ve çekim alanını izinsiz kullanmayın.'],
        ['Kaç takipçi yeterli?', 'Böyle bir sayı yok. Konunuzla ilgilenen küçük bir kitle, ilgisiz büyük bir kitleden daha değerlidir.'],
        ['Ne zaman sonuç görülür?', 'Yanlış unvan ve adres düzeltmeleri hızlı fark edilir. Bir konuyla hatırlanmak düzenli çalışma ister ve kesin süresi yoktur.'],
      ],
      sources: [RULE_TR],
      related: { title: 'İlgili sayfalar', text: 'Yasağın tamamı [doktor reklam yasağı](/blog/doktor-reklam-yasagi-2026) sayfasında. Bu çalışmayı birlikte yürütmek isterseniz kapsam [doktor marka yönetimi](/doktor-marka-yonetimi) sayfasında.' },
      cta: { title: 'Tek cümlenizi birlikte yazalım', text: 'Uzmanlığınızı ve bilinmek istediğiniz konuyu yazın. Hangi kanaldan başlanacağını konuşalım.', button: 'Ön Görüşme Al' },
    },
    en: {
      ...EN, path: PERSONAL,
      serviceName: 'How Do Doctors Build a Personal Brand?',
      title: 'How Do Doctors Build a Personal Brand? | Overseas',
      description: 'A doctor’s personal brand in Turkey has to respect the advertising ban: one clear sentence, the right topics and channel, a routine and what to avoid.',
      h1: 'How do doctors build a personal brand?',
      lede: 'A personal brand is not a logo or a follower count. It is the topic people think of when they hear your name.',
      answer: {
        title: 'How does a doctor build a personal brand?',
        text: 'First, write one sentence about what you want to be known for. Then bring your registered specialty and background together on a single doctor page. Choose one main channel and regularly answer real questions from patients or colleagues. Avoid praise, prices, patient thank-you messages and paid promotion.',
      },
      sections: [
        {
          id: 'cumle',
          title: 'What do you want to be known for?',
          intro: 'Complete this sentence: “I am a specialist in …, I work mostly on …, and I explain … clearly.”',
          table: {
            head: ['As written', 'The problem', 'Better'],
            rows: [
              ['“Leading eye doctor”', 'A claim of superiority, which is banned', '“Ophthalmologist working on cataract and cornea”'],
              ['“Aesthetics specialist”', 'Not a registered specialty', 'The specialty stated on your diploma'],
              ['“Here for all your needs”', 'Nobody knows what to remember you for', 'Choose three topics'],
            ],
          },
          outro: 'You need proof for every detail in the sentence. The name of a certificate is not written as a specialist title.',
        },
        {
          id: 'kanal',
          title: 'Which channel should you choose?',
          table: {
            head: ['Who you want to reach', 'Main channel', 'Suitable content'],
            rows: [
              ['Patients', 'Website and short videos', 'Answers to common questions'],
              ['Colleagues', 'LinkedIn and congresses', 'Study summaries, professional views'],
              ['Journalists', 'Email and a press file', 'Public health topics'],
              ['Patients abroad', 'The website of the authorised facility where you work', 'Under the facility’s rules, in the patient’s language'],
            ],
          },
          outro: 'Begin with one main channel. Details: [video and Instagram](/doktorlar-icin-youtube-instagram-icerik-pazarlamasi), [LinkedIn](/doktorlar-icin-linkedin-pazarlamasi), [press](/doktor-pr-medya-tanitimi).',
        },
        {
          id: 'duzen',
          title: 'How can a busy doctor keep it going?',
          steps: [
            ['Note the questions', 'After your consultations, write down one question you heard that day. Leave out the patient’s name and details.'],
            ['Set aside one day a month', 'Answer four questions aloud, one after another. An assistant can turn them into text or video.'],
            ['Do the medical check yourself', 'Nothing goes live without its source, date and exceptions.'],
            ['Keep it in one place', 'Link everything to the relevant page on your website. The information stays even if a social media account is closed.'],
            ['Tidy up every three months', 'Correct old information and remove what no longer applies.'],
          ],
        },
        {
          id: 'hatalar',
          title: 'What harms a doctor’s personal brand most?',
          bullets: [
            'Bought followers, reviews or articles full of praise',
            'Publishing a patient’s video as a “shared experience”',
            'Posting surgery footage to attract attention',
            'Criticising other doctors or comparing yourself with them',
            'Speaking on topics outside your specialty',
            'Accounts opened in the agency’s name; you may lose them all when you part ways',
          ],
          outro: 'Separate articles cover patient images and reviews: [before and after photos](/blog/doktor-oncesi-sonrasi-fotograf) and [patient reviews](/blog/doktor-hasta-yorumu-paylasabilir-mi).',
        },
        {
          id: 'olcum',
          title: 'How do you keep track of your reputation?',
          items: [
            ['When people search for your name', 'Does the first page show the right title and your current workplace?'],
            ['When they ask about your topic', 'Does your site appear for one of your three topics?'],
            ['When they come to you', 'Which content do patients or colleagues mention? Asking them is the simplest measure.'],
            ['Wrong information', 'How many wrong listings have been corrected, and how many remain?'],
          ],
          outro: 'For a step-by-step check, use our [visibility check for doctors](/blog/doktor-dijital-gorunurluk-analizi).',
        },
      ],
      faq: [
        ['Does personal branding fall under the advertising ban?', 'Professional details and health information are allowed. It becomes advertising once you add praise, comparisons, prices, patient thank-you messages or paid promotion.'],
        ['Can I build a personal brand while working at a hospital?', 'Yes. Read the hospital’s communication rules and your contract first. Do not use its name, logo or premises for filming without permission.'],
        ['How many followers are enough?', 'There is no such number. A small audience interested in your topic is worth more than a large one that is not.'],
        ['When will I see results?', 'Corrections to a wrong title or address are noticed quickly. Being remembered for a topic takes regular work, and there is no fixed time for it.'],
      ],
      sources: [RULE_EN],
      related: { title: 'Related pages', text: 'The full ban is explained on our [doctor advertising ban](/blog/doktor-reklam-yasagi-2026) page. If you would like to work on this together, see [doctor brand management](/doktor-marka-yonetimi).' },
      cta: { title: 'Let us write your sentence together', text: 'Tell us your specialty and what you want to be known for. We will discuss which channel to begin with.', button: 'Request a Consultation' },
    },
  },
];
