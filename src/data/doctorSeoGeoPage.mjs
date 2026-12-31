// /doktorlar-icin-seo-ve-geo hizmet sayfasının (D03) iki dildeki tek kaynağı: React sayfası ve scripts/prerender.js.
// Konu ayrımı: hekim kaydı /blog/doktor-entity-seo-nedir, kendi kendine kontrol /blog/doktor-dijital-gorunurluk-analizi,
// yirmi soruluk ölçüm yöntemi /blog/yapay-zeka-gorunurluk-analizi-nasil-yapilir, ChatGPT reklamı /blog/doktor-chatgptde-nasil-gorunur.
// Dayanak: aşağıdaki Google ve OpenAI belgeleri ile 33075 sayılı Resmî Gazete (madde 5); 25.12.2026'da okundu.

const HELPFUL = 'https://developers.google.com/search/docs/fundamentals/creating-helpful-content';
const STARTER = 'https://developers.google.com/search/docs/fundamentals/seo-starter-guide';
const AI_FEATURES = 'https://developers.google.com/search/docs/appearance/ai-features';
const BOTS = 'https://platform.openai.com/docs/bots';
const RULE = 'https://www.resmigazete.gov.tr/eskiler/2025/11/20251112-2.htm';

const PAGE = { path: '/doktorlar-icin-seo-ve-geo', updated: '2026-12-25', hasEnglish: true };

export const DOCTOR_SEO_TR = {
  ...PAGE,
  updated: '2026-12-31',
  lang: 'tr',
  serviceName: 'Doktorlar İçin SEO ve GEO',
  serviceCategory: 'SEO ve yapay zekâ görünürlüğü',
  title: 'Doktorlar İçin SEO ve GEO Danışmanlığı | Overseas',
  description: 'Doktor SEO ve GEO danışmanlığı: hekim sayfası, kaynaklı içerik, Google kaydı ve ChatGPT, Gemini, Perplexity yanıtlarında doğru bilgi kontrolü.',
  h1: 'Doktorlar için SEO ve GEO',
  lede: 'Hasta sizi Google’da da arıyor, ChatGPT’ye de soruyor. İkisinin de doğru bilgiye ulaşması için aynı sayfalar üzerinde çalışırız.',
  answer: {
    title: 'Doktor SEO ve GEO nedir?',
    text: 'Doktor SEO, hekimin sitesinin ve kayıtlarının Google’da ücretsiz sonuçlarda bulunmasını kolaylaştırır. Doktor GEO, ChatGPT, Gemini ve Perplexity gibi araçların hekimi doğru anlatıp anlatmadığını ölçer ve yanlış bilginin kaynağını düzeltmeye çalışır. İkisi de sıralama, alıntı veya hasta sayısı garantisi vermez.',
  },
  sections: [
    {
      id: 'fark',
      title: 'Doktor SEO ile doktor GEO arasında ne fark var?',
      table: {
        head: ['Konu', 'Doktor SEO', 'Doktor GEO'],
        rows: [
          ['Hasta ne yapar?', 'Google’a birkaç kelime yazar', 'Yapay zekâya tam bir soru sorar'],
          ['Ne görür?', 'Site bağlantıları ve harita', 'Hazır bir cevap, bazen kaynaklarla'],
          ['Ne üzerinde çalışılır?', 'Sayfa, başlık, hız, bağlantı, Google kaydı', 'Aynı sayfalar ve başka sitelerdeki bilginiz'],
          ['Nasıl ölçülür?', 'Gösterim, tıklama ve aranan kelime', 'Aynı soruların düzenli tekrarı'],
        ],
      },
      outro: 'Temel ortaktır: açık yazılmış, güncel ve taranabilen bir hekim sayfası yoksa ikisi de ilerlemez. Genel anlatım [GEO ile SEO farkı](/blog/geo-ile-seo-arasindaki-fark) yazısında, klinik ve hastaneler için kapsam [sağlık turizmi GEO hizmeti](/saglik-turizmi-geo) sayfasındadır.',
    },
    {
      id: 'seo',
      title: 'Hekimler için SEO hangi işleri kapsar?',
      items: [
        ['Hekim sayfası', 'Ad, tescilli uzmanlık, eğitim, çalışılan kurum ve yayınlar tek sayfada durur. [Biyografi örneği](/blog/doktor-web-sitesi-nasil-olmali)'],
        ['Uzmanlık sayfaları', 'Her hastalık veya işlem için bir sayfa. Aynı konuyu üç ayrı yazıda tekrarlamayız.'],
        ['Kaynaklı içerik', 'Tıbbi cümle hekimden gelir, dayanağı gösterilir. Yazan veya kontrol eden hekim ile tarih görünür.'],
        ['Teknik kontrol', 'Sayfa telefonda açılıyor mu, Google girebiliyor mu, eski adresler doğru yere gidiyor mu? Siteniz yoksa [doktor web sitesi tasarımı](/doktor-web-sitesi-tasarimi) ile başlanır.'],
        ['Google kaydı', 'Muayenehane veya hekim profilindeki ad, adres ve saat siteyle aynı olur.'],
        ['Ölçüm', 'Search Console’da hangi aramada göründüğünüze bakar, sıradaki sayfayı buna göre seçeriz.'],
      ],
    },
    {
      id: 'arama-turleri',
      title: 'Doktor SEO çalışmasında hangi aramalar hedeflenir?',
      intro: 'Hastanın yazdığı her kelime aynı sayfaya gitmez. Aramaları önce niyetine göre ayırır, her birine tek bir cevap sayfası veririz.',
      table: {
        head: ['Arama türü', 'Örnek', 'Cevap veren sayfa'],
        rows: [
          ['Hekimin adı', '“Dr. Ad Soyad”', 'Hekim sayfası'],
          ['Uzmanlık ve şehir', '“İstanbul göz doktoru”', 'Hekim sayfası ve Google kaydı'],
          ['Tedavi', '“katarakt ameliyatı nasıl yapılır”', 'Tedavi sayfası'],
          ['Kaygı ve karşılaştırma', '“lazer mi lens mi”', 'Hekimin açıkladığı soru sayfası'],
          ['Yabancı hastanın araması', '“eye surgeon in Istanbul”', 'O dilde baştan yazılmış sayfa'],
        ],
      },
      outro: 'Uzmanlık ve şehir aramasında rekabet yüksektir. Yeni bir sitede önce adınızla ve belirli hasta sorularıyla görünmek daha gerçekçidir.',
    },
    {
      id: 'brans-sayfalari',
      title: 'Branşa göre hangi sayfalar birbirine bağlanır?',
      intro: 'Tek bir uzun yazı yerine, bir ana tedavi sayfası ve onu tamamlayan kısa sayfalar kurarız. Aşağıdakiler başlangıç örnekleridir.',
      table: {
        head: ['Branş', 'Ana sayfa', 'Destekleyen sayfalar'],
        rows: [
          ['Göz', 'Katarakt ameliyatı', 'Mercek türleri, ön muayene, ameliyat sonrası kontrol'],
          ['Diş', 'İmplant tedavisi', 'Kemik ekleme, geçici diş, bakım'],
          ['Saç ekimi', 'Saç ekimi süreci', 'Kimlere uygun değil, ilk on gün, aylara göre değişim'],
          ['Plastik cerrahi', 'Karın germe', 'Riskler, iyileşme, yağ alma ile farkı'],
          ['Yüz cerrahisi', 'Burun ameliyatı', 'Nefes sorunu, ikinci ameliyat, şişliğin inmesi'],
          ['Tüp bebek', 'Tüp bebek süreci', 'İlk görüşme, tetkikler, takvim'],
        ],
      },
      outro: 'Tıbbi içeriği hekim verir ve onaylar. Aynı sayfayı ilçe adı değiştirerek çoğaltmayız.',
    },
    {
      id: 'yanlis-bilinen',
      title: 'Doktor SEO hakkında yanlış bilinenler neler?',
      intro: 'Teklif alırken sık duyacağınız dört cümle ve Google’ın kendi belgelerinde yazan karşılığı:',
      table: {
        head: ['Söylenen', 'Google ne diyor?'],
        rows: [
          ['“E-E-A-T puanınızı yükseltiriz”', 'E-E-A-T bir sıralama faktörü değil. Sağlık gibi konularda güvenilirliğe daha çok önem verilir, ama ölçülen bir puan yoktur'],
          ['“Yazılar en az 2.000 kelime olmalı”', 'Tercih edilen bir kelime sayısı yok'],
          ['“Yapay zekâ için özel dosya gerekir”', 'Google Arama’da görünmek için llms.txt veya özel işaretleme gerekmez'],
          ['“Bir ayda ilk sıradasınız”', 'Bazı değişiklikler saatler, bazıları aylar sürer; dizine girmek bile garanti değildir'],
        ],
      },
      outro: 'Belgelerin bağlantıları sayfanın sonunda. Bu cümlelerden birini duyarsanız dayanağını isteyin.',
    },
    {
      id: 'geo',
      title: 'Doktor yapay zekâ görünürlüğü nasıl ölçülür?',
      intro: 'Üç tür soruyla başlarız. Her soruyu ChatGPT, Gemini ve Perplexity’de yeni bir sohbette sorar, cevabı aynen kaydederiz.',
      table: {
        head: ['Örnek soru', 'Neye bakılır?', 'Kaydedilen'],
        rows: [
          ['“Dr. Ad Soyad kimdir?”', 'Uzmanlık ve kurum doğru mu?', 'Yanlış cümle ve gösterilen kaynak'],
          ['“Katarakt ameliyatı öncesinde hangi muayeneler yapılır?”', 'Sayfanız kaynak gösteriliyor mu?', 'Kaynak listesi ve tarih'],
          ['“İstanbul’da göz doktoru seçerken nelere bakmalıyım?”', 'Hangi ölçütler ve siteler geçiyor?', 'Eksik kalan konu'],
        ],
      },
      outro: 'Cevaplar günden güne değişebilir; tek sorgu sonuç sayılmaz. Yirmi soruluk yöntemin tamamı [yapay zekâ görünürlük analizi](/blog/yapay-zeka-gorunurluk-analizi-nasil-yapilir) rehberinde.',
    },
    {
      id: 'chatgpt',
      title: 'Doktor ChatGPT optimizasyonu ne demektir?',
      intro: 'ChatGPT’ye bilgi yüklemek veya öneri satın almak değildir. Yaptığımız işler şunlardır:',
      steps: [
        ['Tarayıcı iznini kontrol ederiz', 'ChatGPT aramasında kullanılan OAI-SearchBot engelliyse siteniz aramada kaynak olarak gösterilmeyebilir. Eğitim için kullanılan GPTBot ayrı ayarlanır.'],
        ['Cevabı sayfanın başına yazarız', 'Hasta da araç da sorunun karşılığını ilk paragrafta bulur.'],
        ['Hekim bilgisini eşitleriz', 'Kurum sayfası, site ve profiller aynı uzmanlığı söyler. [Doktor entity SEO](/blog/doktor-entity-seo-nedir) bu işin ayrıntısıdır.'],
        ['Yanlışın kaynağına gideriz', 'Hatalı cümlenin geldiği sayfayı bulursak düzeltmeyi o siteden isteriz.'],
        ['Aynı soruları yeniden sorarız', 'Değişmeyen ve kötüleşen cevaplar da rapora girer.'],
      ],
      outro: 'ChatGPT’de reklam ile organik cevabın farkı [ayrı bir yazıda](/blog/doktor-chatgptde-nasil-gorunur).',
    },
    {
      id: 'mevzuat',
      title: 'SEO reklam yasağına girer mi?',
      intro: 'Yönetmelik, ücretli ve öne çıkmaya yönelik olmadan arama motorlarına kayıt yapılmasına izin verir. Yine de organik olması tek başına yetmez; metin ve anahtar kelimeler de kurala uymalıdır.',
      bullets: [
        '“En iyi”, “garantili” ve “ucuz” gibi kelimeler başlıkta da sayfa açıklamasında da kullanılmaz.',
        'Fiyat, indirim ve kampanya için sayfa açılmaz.',
        'Başka hekimin adı anahtar kelime olarak kullanılmaz.',
        'Hasta teşekkürü arama sonucunu süslemek için eklenmez.',
      ],
      outro: 'Sınırların tamamı [doktor reklam yasağı](/blog/doktor-reklam-yasagi-2026) sayfasında. Tereddütlü metni yayından önce avukatınıza gösterin.',
    },
    {
      id: 'calisma',
      title: 'Doktor SEO danışmanlığı nasıl ilerler?',
      steps: [
        ['Başlangıcı kaydederiz', 'Adınızla ve uzmanlığınızla yapılan aramalar, sayfaların durumu ve yapay zekâ cevapları.'],
        ['Hataları düzeltiriz', 'Yanlış unvan, eski adres ve Google’a kapalı kalmış sayfalar önce gelir.'],
        ['Hekim sayfasını tamamlarız', 'Diğer bütün sayfalar buraya bağlanır.'],
        ['Soruları sırayla yazarız', 'Muayenede en çok duyduğunuz sorudan başlarız. Tıbbi içerik sizin onayınızla yayımlanır.'],
        ['Birkaç hafta bekleyip ölçeriz', 'Google da değişikliğin etkisini değerlendirmek için birkaç hafta beklemeyi önerir.'],
      ],
    },
    {
      id: 'aylik-teslim',
      title: 'Doktor SEO hizmetinde her ay ne teslim edilir?',
      intro: 'Yapılan işi yalnız sıralama tablosuyla anlatmayız. Her ay neyin değiştiğini ve bunun neden yapıldığını yazarız.',
      table: {
        head: ['Teslim', 'İçinde ne var?', 'Sizden beklenen'],
        rows: [
          ['Yapılanlar listesi', 'Yazılan, düzeltilen ve birleştirilen sayfalar', 'Tıbbi metne onay'],
          ['Arama raporu', 'Görünen aramalar, tıklamalar ve değişen sıralar', 'Hastadan yeni duyduğunuz sorular'],
          ['Yapay zekâ kontrolü', 'Aynı soruların yeni yanıtları ve gösterilen kaynaklar', 'Yanlış bilgi varsa doğrusunun teyidi'],
          ['Kayıt kontrolü', 'Site, Google kaydı ve kurum sayfasındaki farklar', 'Saat, adres veya kurum değişikliği'],
          ['Gelecek ayın işi', 'En çok üç öncelik ve gerekçesi', 'Sıranın onaylanması'],
        ],
      },
      outro: 'Telefon ve randevu isteği de raporda yer alır, ama hastanın adı veya sağlık bilgisi yer almaz.',
    },
  ],
  faqTitle: 'Sık sorulan sorular',
  faq: [
    ['SEO mu, GEO mu önce yapılmalı?', 'Önce hekim sayfası ve teknik sorunlar. Bunlar iki çalışma için de gereklidir. Yapay zekâ ölçümünü ise ilk günden yapmak gerekir, yoksa sonradan neyin değiştiği görülemez.'],
    ['Yapay zekâ beni hastalara önerir mi?', 'Bunu kimse garanti edemez. Cevabı araç oluşturur ve aynı soruya farklı günlerde farklı cevap verebilir. Doğru ve ulaşılabilir bilgi, hatalı anlatılma riskini azaltır.'],
    ['Hastanede çalışıyorum, kendi sitem yoksa SEO yapılabilir mi?', 'Kurumun izniyle hastane sitesindeki hekim sayfanız tamamlanabilir. Google kaydı ve mesleki profiller de düzeltilebilir. Kendi sitenizin farkı, kurum değiştirdiğinizde sizde kalmasıdır.'],
    ['Yabancı hastalar için İngilizce sayfa yeterli mi?', 'Tek başına yetmez. Sayfa, hedef ülkedeki hastanın sorusuna göre baştan yazılmalı ve gelen mesaj o dilde yanıtlanabilmelidir. Yurt dışına yönelik ücretli tanıtım ise hekime değil, sağlık turizmi yetki belgesi olan kuruma tanınmıştır.'],
    ['Yazıları yapay zekâ yazabilir mi?', 'Taslakta yardımcı olabilir. Tıbbi doğruluk hekimin kontrolünden geçmeden yayımlanmamalıdır; hatalı sağlık bilgisi hem hastaya hem size zarar verir.'],
    ['Doktor SEO uzmanı seçerken ne sormalıyım?', 'Hangi sayfaları düzelteceğini, tıbbi metni kimin onaylayacağını ve sonucu hangi raporla göstereceğini sorun. Birinci sıra sözü verenden uzak durun; sıralamayı Google belirler. Sağlık tanıtımı kurallarını bildiğinden de emin olun.'], ['Doktor SEO fiyatı neye göre belirlenir?', 'Sitenin durumuna, yazılacak sayfa sayısına, dil sayısına ve ölçülecek araçlara göre. Teklifte teslim edilecek işlerin tek tek yazmasını isteyin.'],
  ],
  sourcesTitle: 'Kaynaklar',
  sources: [
    ['Google: faydalı ve güvenilir içerik (İngilizce)', HELPFUL],
    ['Google: SEO başlangıç rehberi (İngilizce)', STARTER],
    ['Google: aramadaki üretken yapay zekâ özellikleri (İngilizce)', AI_FEATURES],
    ['OpenAI: tarayıcılar (İngilizce)', BOTS],
    ['Resmî Gazete 33075: Sağlık Hizmetlerinde Tanıtım ve Bilgilendirme Yönetmeliği', RULE],
  ],
  related: {
    title: 'İlgili sayfalar',
    text: 'Önce kendiniz bakmak isterseniz [doktor dijital görünürlük analizi](/blog/doktor-dijital-gorunurluk-analizi) adımlarını izleyin. Sosyal medya ve basın dahil bütün çalışma [doktor marka yönetimi](/doktor-marka-yonetimi) sayfasında, klinikler için hizmet [sağlık turizmi SEO](/saglik-turizmi-seo) sayfasında.',
  },
  cta: { title: 'Google ve ChatGPT sizi nasıl anlatıyor?', text: 'Adınızı, uzmanlığınızı ve site adresinizi yazın. İlk cevaplara birlikte bakıp önce neyin düzeltileceğini konuşalım.', button: 'Ön Görüşme Al' },
};

export const DOCTOR_SEO_EN = {
  ...PAGE,
  lang: 'en',
  serviceName: 'SEO and GEO for Doctors',
  serviceCategory: 'SEO and AI visibility',
  title: 'SEO and GEO for Doctors in Turkey | Overseas Marketing',
  description: 'SEO and GEO for doctors: a clear doctor page, sourced content, Google listings and regular checks of what ChatGPT, Gemini and Perplexity say about you.',
  h1: 'SEO and GEO for doctors',
  lede: 'Patients search for you on Google and ask ChatGPT about you. We work on the same pages so that both can find correct information.',
  answer: {
    title: 'What are SEO and GEO for doctors?',
    text: 'SEO makes it easier to find a doctor’s website and listings in Google’s unpaid results. GEO checks whether tools such as ChatGPT, Gemini and Perplexity describe the doctor correctly, and tries to correct wrong information at its source. Neither guarantees a ranking, a citation or a number of patients.',
  },
  sections: [
    {
      id: 'fark',
      title: 'How do SEO and GEO differ for a doctor?',
      table: {
        head: ['Topic', 'SEO', 'GEO'],
        rows: [
          ['What does the patient do?', 'Types a few words into Google', 'Asks an AI tool a full question'],
          ['What do they see?', 'Links to websites and a map', 'A ready answer, sometimes with sources'],
          ['What do we work on?', 'Pages, titles, speed, links, Google listing', 'The same pages, and your details on other sites'],
          ['How is it measured?', 'Impressions, clicks and search terms', 'The same questions, repeated regularly'],
        ],
      },
      outro: 'They share a foundation: neither gets far without a clear, current doctor page that can be crawled. For the general picture, read [how GEO and SEO differ](/blog/geo-ile-seo-arasindaki-fark). For clinics and hospitals, see our [health tourism GEO service](/saglik-turizmi-geo).',
    },
    {
      id: 'seo',
      title: 'What does SEO for doctors include?',
      items: [
        ['Doctor page', 'Name, registered specialty, training, workplace and publications on one page. [Biography example](/blog/doktor-web-sitesi-nasil-olmali)'],
        ['Specialty pages', 'One page for each condition or procedure. We do not repeat the same topic in three articles.'],
        ['Sourced content', 'Medical statements come from the doctor and show their basis. The doctor who wrote or checked the page and the date are visible.'],
        ['Technical check', 'Does the page work on a phone, can Google reach it, and do old addresses lead to the right place? If you have no website yet, start with [doctor website design](/doktor-web-sitesi-tasarimi).'],
        ['Google listing', 'The name, address and hours on the practice or doctor profile match the website.'],
        ['Measurement', 'We use Search Console to see which searches show you, then choose the next page.'],
      ],
    },
    {
      id: 'yanlis-bilinen',
      title: 'What do people get wrong about SEO for doctors?',
      intro: 'Four things you may hear when asking for a quote, and what Google’s own documents say:',
      table: {
        head: ['The claim', 'What Google says'],
        rows: [
          ['“We will raise your E-E-A-T score”', 'E-E-A-T is not a ranking factor. Trust matters more for topics such as health, but there is no score to raise'],
          ['“Articles need at least 2,000 words”', 'There is no preferred word count'],
          ['“You need a special file for AI”', 'You do not need llms.txt or special markup to appear in Google Search'],
          ['“First place within a month”', 'Some changes take hours and others months; even being indexed is not guaranteed'],
        ],
      },
      outro: 'The documents are linked at the end of this page. If you hear one of these claims, ask what it is based on.',
    },
    {
      id: 'geo',
      title: 'How do you measure a doctor’s visibility in AI tools?',
      intro: 'We start with three types of question. We ask each one in a new chat in ChatGPT, Gemini and Perplexity, and save the answer word for word.',
      table: {
        head: ['Example question', 'What we check', 'What we record'],
        rows: [
          ['“Who is Dr Name Surname?”', 'Are the specialty and workplace right?', 'Any wrong sentence and the source shown'],
          ['“Which examinations are done before cataract surgery?”', 'Is your page cited?', 'The list of sources and the date'],
          ['“What should I look for in an eye doctor in Istanbul?”', 'Which criteria and sites come up?', 'Topics you have not covered'],
        ],
      },
      outro: 'Answers can change from day to day, so one query is not a result. Our [AI visibility analysis](/blog/yapay-zeka-gorunurluk-analizi-nasil-yapilir) guide has the full twenty-question method.',
    },
    {
      id: 'chatgpt',
      title: 'What does ChatGPT optimisation mean for a doctor?',
      intro: 'It is not uploading information to ChatGPT or buying a recommendation. This is what we do:',
      steps: [
        ['Check crawler access', 'If OAI-SearchBot, used for ChatGPT search, is blocked, your site may not be shown as a source there. GPTBot, used for training, is set separately.'],
        ['Put the answer at the top of the page', 'Patients and tools both find it in the first paragraph.'],
        ['Match your details', 'Your hospital page, website and profiles state the same specialty. [Entity SEO for doctors](/blog/doktor-entity-seo-nedir) covers this in detail.'],
        ['Go to the source of the mistake', 'If we find the page a wrong sentence came from, we ask that site to correct it.'],
        ['Ask the same questions again', 'Answers that stayed the same or got worse are reported too.'],
      ],
      outro: 'A [separate article](/blog/doktor-chatgptde-nasil-gorunur) explains how ads in ChatGPT differ from its answers.',
    },
    {
      id: 'mevzuat',
      title: 'Does SEO fall under Turkey’s advertising ban?',
      intro: 'The regulation allows doctors to be listed in search engines if the listing is not paid for or aimed at standing out. Being organic is not enough on its own; the text and keywords must follow the rules too.',
      bullets: [
        'Words such as “best”, “guaranteed” and “cheap” stay out of titles and page descriptions.',
        'No pages for prices, discounts or campaigns.',
        'Another doctor’s name is not used as a keyword.',
        'Patient thank-you messages are not added to dress up search results.',
      ],
      outro: 'All the limits are on our [doctor advertising ban](/blog/doktor-reklam-yasagi-2026) page. If you are unsure about a text, show it to your lawyer before publishing.',
    },
    {
      id: 'calisma',
      title: 'How does the work proceed?',
      steps: [
        ['We record the starting point', 'Searches for your name and specialty, the state of your pages and the AI answers.'],
        ['We correct mistakes', 'Wrong titles, old addresses and pages closed to Google come first.'],
        ['We complete the doctor page', 'Every other page links to it.'],
        ['We write the answers one by one', 'We begin with the question patients ask you most. Medical content is published with your approval.'],
        ['We wait a few weeks, then measure', 'Google also suggests waiting a few weeks before judging a change.'],
      ],
    },
  ],
  faqTitle: 'Frequently asked questions',
  faq: [
    ['Should I start with SEO or GEO?', 'Start with the doctor page and technical problems; both need them. Measure the AI answers from day one, though, or you will not be able to see what changed.'],
    ['Will AI tools recommend me to patients?', 'Nobody can guarantee that. The tool writes the answer and may give a different one on another day. Correct, accessible information lowers the risk of being described wrongly.'],
    ['I work at a hospital and have no website. Can you still help?', 'With the hospital’s permission, your doctor page on its site can be completed. Your Google listing and professional profiles can be corrected too. The advantage of your own site is that you keep it if you move.'],
    ['Can AI write the articles?', 'It can help with a draft. Nothing medical should go live until the doctor has checked it; wrong health information harms both patients and you.'],
    ['What should I ask a doctor SEO specialist?', 'Ask which pages they will improve, who approves the medical text and which report will show the result. Avoid anyone who promises first place; Google decides the rankings. Make sure they also know the rules on promoting healthcare.'], ['What affects the cost?', 'The state of the website, the number of pages and languages, and the tools to be measured. Ask for a quote that lists each item you will receive.'],
  ],
  sourcesTitle: 'Sources',
  sources: [
    ['Google: helpful, reliable content', HELPFUL],
    ['Google: SEO starter guide', STARTER],
    ['Google: generative AI features in Search', AI_FEATURES],
    ['OpenAI: crawlers', BOTS],
    ['Official Gazette 33075: regulation on health promotion and information (Turkish)', RULE],
  ],
  related: {
    title: 'Related pages',
    text: 'To look for yourself first, follow our [visibility check for doctors](/blog/doktor-dijital-gorunurluk-analizi). The full service, including social media and press, is under [doctor brand management](/doktor-marka-yonetimi). For clinics, see [medical tourism SEO](/saglik-turizmi-seo).',
  },
  cta: { title: 'What do Google and ChatGPT say about you?', text: 'Tell us your name, specialty and website. We will look at the first answers together and discuss what to correct first.', button: 'Request a Consultation' },
};
