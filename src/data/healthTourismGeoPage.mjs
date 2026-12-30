// /saglik-turizmi-geo içeriğinin tek kaynağı: React sayfası ve scripts/prerender.js aynı metni buradan okur.
// Metin içi bağlantı biçimi: [bağlantı metni](/adres). Dış kaynaklar `sources` listesindedir.

export const HEALTH_GEO_PAGE = {
  path: '/saglik-turizmi-geo',
  serviceName: 'Sağlık Turizmi GEO Ajansı',
  serviceCategory: 'Sağlık turizmi GEO',
  updated: '2026-12-30',
  title: 'Sağlık Turizmi GEO Ajansı | ChatGPT Görünürlüğü | Overseas',
  description: 'İstanbul merkezli Overseas, kliniklerin ChatGPT, Gemini, Perplexity ve Google yapay zekâ yanıtlarında doğru bilgiyle yer alması için çalışır ve sonucu ölçer.',
  h1: 'Sağlık turizmi GEO ajansı: kliniklerin yapay zekâ görünürlüğü',
  lede: 'Hasta artık yalnızca Google’da aramıyor; hangi ülkeye gideceğini ve kliniğe ne soracağını ChatGPT’ye de danışıyor. Biz bu yanıtlarda kliniğinizin doğru bilgiyle ve kendi sitesi kaynak gösterilerek yer alması için çalışırız.',
  answer: {
    title: 'Sağlık turizminde GEO ve ChatGPT görünürlüğü nedir?',
    text: 'GEO (Generative Engine Optimization), bir kurumun ChatGPT, Gemini, Perplexity ve Google’ın yapay zekâ yanıtlarında doğru tanınması ve kaynak gösterilebilmesi için yapılan çalışmadır. Sağlık turizminde bu iş; kliniğin tedavi, hekim, konum ve dil bilgisinin açık, tutarlı ve taranabilir olmasına dayanır. Overseas bu hizmeti İstanbul’dan, sağlık turizmine odaklanan bir dijital pazarlama ve reklam ajansı olarak verir.',
  },
  sections: [
    {
      id: 'hasta-sorulari',
      title: 'Hasta yapay zekâya ne sorar?',
      intro: 'Arama kutusuna iki üç kelime yazan hasta, yapay zekâya durumunu anlatarak soru sorar. Yanıtta kliniğinizin geçebilmesi için sorunun cevabı sitenizde açıkça yazmalıdır.',
      table: {
        head: ['Örnek soru', 'Yanıt için gereken bilgi', 'Sitede bulunması gereken yer'],
        rows: [
          ['İstanbul’da Almanca konuşan bir diş kliniği arıyorum', 'Konum, tedavi ve konuşulan diller', 'Klinik ve iletişim sayfası'],
          ['Saç ekimi için Türkiye’de kaç gün kalmalıyım?', 'İşlem, kontrol ve dönüş takvimi', 'Tedavi sayfasındaki süreç bölümü'],
          ['Bu doktor hangi alanda uzman?', 'Uzmanlık, eğitim ve kurum bilgisi', 'Hekim profili'],
          ['Fiyata neler dahil?', 'Kapsam ve fiyatı değiştiren unsurlar', 'Tedavi sayfasındaki fiyat açıklaması'],
          ['Ameliyattan sonra sorun yaşarsam ne olur?', 'Takip, iletişim ve kontrol düzeni', 'Tedavi sonrası bilgi sayfası'],
        ],
      },
      outro: 'Bu tablodaki sorular örnektir. Çalışmaya başlarken soruları hedef ülkenize, dilinize ve tedavinize göre birlikte yazarız. ChatGPT’nin yanıtı nasıl kurduğunu [ChatGPT klinik önerileri](/blog/chatgpt-klinik-onerilerini-nasil-olusturur) yazısında, öteki araçların farklarını [Perplexity’de klinik görünürlüğü](/blog/perplexityde-klinik-nasil-gorunur), [Gemini’de klinik görünürlüğü](/blog/geminide-klinik-nasil-gorunur) ve [Google AI Overviews](/blog/google-ai-overviews-saglik-turizmini-nasil-degistiriyor) yazılarında anlattık.',
    },
    {
      id: 'kapsam',
      title: 'Klinik GEO danışmanlığının kapsamı', outro: 'Kliniğin adının başka sitelerde nasıl geçtiğini [marka bahsi](/blog/saglik-markalari-icin-brand-mention-stratejisi) yazısında ele aldık.',
      items: [
        ['Mevcut yanıtların tespiti', 'Belirlenen soruları ChatGPT, Gemini, Perplexity ve Google’da sorar; kliniğinizin geçip geçmediğini, hangi bilginin yanlış olduğunu ve hangi sitenin kaynak gösterildiğini kaydederiz.'],
        ['Kurum ve hekim bilgisi', 'Klinik adı, adres, hekim uzmanlığı ve yetki bilgisini sitenin her yerinde aynı hale getiririz. Bu bilginin neden belirleyici olduğunu [klinik entity SEO](/blog/klinik-entity-seo-nedir) yazısında anlattık.'],
        ['Cevap veren sayfalar', 'Tedavi sayfalarına hastanın sorusunu ve kısa, tek başına anlaşılan cevabını ekleriz. Tıbbi bilgiyi kliniğin hekimi onaylar.'],
        ['Tarayıcı erişimi', 'ChatGPT aramasının kullandığı OAI-SearchBot ile PerplexityBot’un siteye ulaşabildiğini denetleriz. Metnin JavaScript çalışmadan da okunup okunmadığına bakarız.'],
        ['Google tarafı', 'Google’ın yapay zekâ yanıtlarında yer alabilmek için sayfanın önce Google dizininde olması gerekir. Bu temel, [sağlık turizmi SEO](/saglik-turizmi-seo) çalışmasıyla kurulur.'],
      ],
    },
    {
      id: 'geo-seo-farki',
      title: 'GEO ile SEO arasındaki fark',
      table: {
        head: ['', 'SEO', 'GEO'],
        rows: [
          ['Hedef', 'Arama sonucunda tıklanan bir sayfa olmak', 'Yanıtın içinde doğru anılmak ve kaynak gösterilmek'],
          ['Sorgu', 'Kısa arama ifadeleri', 'Durumu anlatan uzun sorular ve takip soruları'],
          ['Ölçüm', 'Dizin, gösterim, tıklama', 'Anılma, bilginin doğruluğu, kaynak bağlantısı'],
          ['Ortak temel', 'Taranabilir site ve özgün içerik', 'Taranabilir site ve özgün içerik'],
        ],
      },
      outro: 'İkisi ayrı bütçelerle yarışan işler değildir. Temeli zayıf bir sitede önce SEO eksiklerini kapatırız. Ayrıntılı karşılaştırma [GEO ile SEO arasındaki fark](/blog/geo-ile-seo-arasindaki-fark) yazısındadır.',
    },
    {
      id: 'surec',
      title: 'Çalışma nasıl ilerler?',
      steps: [
        ['Soru listesini yazarız', 'Hedef ülke, dil ve tedaviye göre hastanın sorabileceği soruları seçeriz. Kliniğin adını içeren ve içermeyen soruları ayırırız.'],
        ['Başlangıç kaydını alırız', 'Her soruyu ayrı oturumlarda sorar; tarihi, aracı, yanıtı ve kaynak bağlantılarını kaydederiz. Sonraki her ölçümü bu kayıtla karşılaştırırız.'],
        ['Yanlış ve eksik bilgiyi düzeltiriz', 'Önce sitenizdeki çelişkili bilgiyi, sonra eksik cevapları ele alırız. Tıbbi metin hekiminizin onayı olmadan yayına çıkmaz.'],
        ['Aynı soruları yeniden sorarız', 'Değişiklikler tarandıktan sonra listeyi aynı yöntemle tekrarlarız. Neyin değiştiğini, neyin değişmediğini birlikte raporlarız.'],
      ],
    },
    {
      id: 'olcum',
      title: 'GEO hizmeti nasıl ölçülür?',
      intro: 'Aynı soru iki kez sorulduğunda farklı yanıt gelebilir. Bu yüzden tek bir ekran görüntüsünü sonuç saymaz, soru listesinin tamamına bakarız.',
      table: {
        head: ['Ne ölçülür', 'Nasıl kaydedilir', 'Neyi gösterir'],
        rows: [
          ['Anılma', 'Kliniğin geçtiği yanıt sayısı / sorulan soru sayısı', 'Yanıtlarda ne sıklıkla yer aldığınızı'],
          ['Bilginin doğruluğu', 'Yanıttaki bilginin kurum kaydıyla karşılaştırılması', 'Hastaya yanlış bilgi gidip gitmediğini'],
          ['Kaynak bağlantısı', 'Yanıtta gösterilen adresler', 'Bilginin sizin sitenizden mi alındığını'],
          ['Ziyaret', 'Analytics’te chatgpt.com ve benzeri kaynaklar', 'Yanıttan sitenize gelen kişileri'],
          ['Nitelikli başvuru', 'Kliniğin CRM kaydı', 'Gelen kişinin tedaviye uygun olup olmadığını'],
        ],
      },
      outro: 'Her hasta bağlantıya tıklamaz; bazıları kliniğin adını sonradan Google’da arar. Bu nedenle ziyaret sayısı tek başına GEO’nun etkisini göstermez. Bugünkü durumunuzu [yapay zekâ görünürlük testi](/saglik-turizmi-yapay-zeka-gorunurluk-testi) ile görebilirsiniz.',
    },
    {
      id: 'sinirlar',
      title: 'Neyi vaat etmiyoruz?',
      bullets: [
        'ChatGPT’nin veya başka bir aracın kliniğinizi önereceğini garanti etmeyiz. Yanıtı o araç oluşturur.',
        'Yalnızca llms.txt dosyası veya özel işaretleme ekleyip bunu GEO hizmeti diye sunmayız. Google bu dosyaları arama için kullanmadığını açıklıyor.',
        'Sahte yorum, sahte forum mesajı veya para karşılığı anılma üretmeyiz.',
        'Tedavi sonucu vaat eden ya da hekimin onaylamadığı bir metni yayınlamayız.',
      ],
      outro: 'Yakın dönemde başvuru gerekiyorsa GEO doğru ilk adım değildir. O durumda [sağlık turizmi reklam yönetimi](/hizmetler/performans-pazarlama) hizmetimizdeki ücretli kampanyalarla başlamak daha uygundur.',
    },
  ],
  faqTitle: 'Sık sorulan sorular',
  faq: [
    ['Kliniğim ChatGPT’de neden çıkmıyor?', 'Birkaç nedeni olabilir: site OAI-SearchBot’a kapalıdır, sorunun cevabı sitede yazmıyordur, klinik bilgisi farklı kaynaklarda çelişiyordur veya başka siteler o konuda daha açık bilgi veriyordur. Hangisinin geçerli olduğunu denetimden önce söyleyemeyiz. Adımları [ChatGPT’de klinik nasıl görünür](/blog/chatgptde-klinik-nasil-gorunur) yazısında açıkladık.'],
    ['ChatGPT kliniğim hakkında yanlış bilgi veriyor, düzeltebilir misiniz?', 'Yanıtı doğrudan değiştiremeyiz. Yanlış bilginin geldiği kaynağı buluruz; bilgi sizin sitenizdeyse düzeltir, başka bir sitedeyse o siteden düzeltme istenmesi için gereken bilgiyi hazırlarız. Ardından aynı soruyla yanıtın değişip değişmediğini izleriz.'],
    ['GEO ne kadar sürede sonuç verir?', 'Kesin süre veremeyiz. Sayfaların yeniden taranması, kullanılan araç ve konudaki rekabet süreyi değiştirir. İlk raporda erişim engellerinin kalkıp kalkmadığına ve yanlış bilgilerin azalıp azalmadığına bakarız.'],
    ['SEO yaptırıyorsak ayrıca GEO gerekir mi?', 'Her zaman gerekmez. SEO çalışmanız dizine giren, hastanın sorusunu açıkça cevaplayan sayfalar üretiyorsa temelin büyük kısmı hazırdır. Eksik kalan genellikle yanıtların düzenli ölçülmesi ve kurum bilgisinin farklı kaynaklarda tutarlı olmasıdır.'],
    ['Bu sayfanın genel GEO hizmetinizden farkı nedir?', 'Bu sayfa yurt dışından hasta kabul eden klinik ve hastaneler içindir; hasta soruları, hekim onayı ve hedef ülke dili işin parçasıdır. Hizmetin genel yöntemini [GEO ajansı](/hizmetler/geo-generative-engine-optimization) sayfasında, hekimlere özel çalışmayı [doktorlar için SEO ve GEO](/doktorlar-icin-seo-ve-geo) sayfasında anlatıyoruz.'],
  ],
  sourcesTitle: 'Kaynaklar',
  sources: [
    ['OpenAI: tarayıcılar ve OAI-SearchBot', 'https://developers.openai.com/api/docs/bots'],
    ['Google: aramadaki yapay zekâ özellikleri ve web siteniz', 'https://developers.google.com/search/docs/appearance/ai-features'],
    ['Perplexity: PerplexityBot', 'https://docs.perplexity.ai/guides/bots'],
  ],
  related: {
    title: 'Konuyu derinleştirin',
    text: 'Kendi sorularınızı nasıl seçip kaydedeceğinizi [yapay zekâ görünürlük analizi](/blog/yapay-zeka-gorunurluk-analizi-nasil-yapilir) rehberinde okuyabilirsiniz. Temel kavram için [ChatGPT SEO nedir](/blog/chatgpt-seo-nedir), araçların bilgiyi nereden aldığı için [yapay zekânın klinik kaynakları](/blog/ai-sistemleri-klinik-bilgilerini-nereden-alir) yazısına bakın. Kliniğinizin adı hiç geçmiyorsa [ChatGPT markamı neden tanımıyor](/blog/chatgpt-markami-neden-tanimiyor), sitenizdeki kod işaretlemesini soruyorsanız [schema ve yapay zekâ](/blog/schema-markup-ai-gorunurlugunu-etkiler-mi) yazısı yanıt verir. Hekim adına çalışıyorsanız [doktor ChatGPT’de nasıl görünür](/blog/doktor-chatgptde-nasil-gorunur) ve [doktor entity SEO](/blog/doktor-entity-seo-nedir) yazılarından başlayın. Ücretli tarafın sınırlarını [ChatGPT reklamı](/blog/saglik-turizminde-chatgpt-reklami-verilebilir-mi) yazısında anlattık.',
  },
  cta: {
    title: 'Yapay zekâ kliniğiniz hakkında ne söylüyor, birlikte bakalım',
    text: 'Görüşmeye site adresinizi, öncelikli tedavinizi ve hedef ülkenizi getirmeniz yeterli.',
    button: 'Strateji görüşmesi planla',
  },
};
