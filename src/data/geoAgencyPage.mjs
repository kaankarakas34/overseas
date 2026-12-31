// /hizmetler/geo-generative-engine-optimization Türkçe içeriğinin tek kaynağı: React sayfası ve scripts/prerender.js.
// Sağlık turizmine özel hasta soruları /saglik-turizmi-geo sayfasındadır; burada yöntem, teslim ve ölçüm anlatılır.
// `geo-kanit` bölümündeki sayılar src/data/geoEvidence.json kaydından alınır.

export const GEO_AGENCY_PAGE = {
  path: '/hizmetler/geo-generative-engine-optimization',
  serviceName: 'GEO (Generative Engine Optimization)',
  serviceCategory: 'GEO ve yapay zekâ görünürlüğü',
  updated: '2026-12-31',
  hasEnglish: true,
  title: 'GEO Hizmeti ve Danışmanlığı | GEO Ajansı Overseas',
  description: 'GEO hizmeti ve danışmanlığı: ChatGPT, Gemini, Perplexity ve Google yapay zekâ yanıtlarında markanızı ölçer, erişim ve içerik eksiklerini giderir, sonucu raporlarız.',
  h1: 'GEO hizmeti ve danışmanlığı: yapay zekâ arama optimizasyonu',
  lede: 'GEO ajansı olarak yapay zekâ araçlarının markanız hakkında ne söylediğini kayıt altına alırız. Yanlış veya eksik olanın nedenini bulur, düzeltilebilecek olanı düzeltir ve aynı soruları yeniden sorarız.',
  answer: {
    title: 'GEO (Generative Engine Optimization) hizmeti nedir?',
    text: 'GEO hizmeti, bir markanın yapay zekâ ile oluşturulan yanıtlarda doğru anlatılması ve kaynak gösterilebilmesi için yürütülen çalışmadır. Yanıtların ölçülmesini, site erişiminin açılmasını, eksik cevapların yazılmasını ve aynı soruların yeniden sorulmasını kapsar. Teknik erişim, açık yazılmış içerik ve tutarlı marka bilgisi üzerine kurulur. Cevap motoru optimizasyonu (AEO), LLM optimizasyonu ve ChatGPT optimizasyonu aynı işin farklı adlarıdır.',
  },
  sections: [
    {
      id: 'teslim',
      title: 'GEO hizmeti kapsamında ne teslim edilir?',
      intro: 'Her aşamanın sonunda elinizde inceleyebileceğiniz bir belge olur.',
      image: { name: 'geo_ai_search', width: 1200, height: 670, alt: 'Yapay zekâ aramalarında ülkelere göre görünürlüğü gösteren örnek GEO paneli', caption: 'Temsilî panel görselidir, müşteri verisi içermez.' },
      items: [
        ['Soru listesi', 'Müşterinizin sorabileceği sorular; pazar, dil ve karar aşamasına göre gruplanır. Marka adı geçen ve geçmeyen sorular ayrı tutulur.'],
        ['Başlangıç raporu', 'Her soru için araç, tarih, yanıt, markanın geçip geçmediği ve gösterilen kaynak adresi.'],
        ['Erişim denetimi', 'Hangi tarayıcının siteye girebildiği, hangi sayfanın dizinde olduğu ve metnin JavaScript olmadan okunup okunmadığı.'],
        ['Düzeltme listesi', 'Yanlış bilgi, eksik cevap ve çelişen sayfalar; etkisine ve zorluğuna göre sıralanmış.'],
        ['Karşılaştırma raporu', 'Aynı soruların yeniden ölçümü. Değişmeyen ve kötüleşen sonuçlar da raporda yer alır.'],
      ],
    },
    {
      id: 'ornek-sorular',
      title: 'Yapay zekâya hangi soruları sorarız?',
      intro: 'Tek bir soru markanızın durumunu göstermez. Soruları beş gruba ayırır, her gruptan ayrı sonuç çıkarırız. Aşağıdaki örneklerde diş kliniği kullandık; sizin listeniz kendi hizmetinize ve pazarınıza göre yazılır.',
      table: {
        head: ['Soru grubu', 'Örnek soru', 'Yanıtta neye bakarız'],
        rows: [
          ['Keşif', 'İstanbul’da yurt dışından hasta kabul eden diş klinikleri hangileri?', 'Marka, adı sorulmadan listeye giriyor mu?'],
          ['Seçim', 'Yurt dışında implant yaptırırken klinik nasıl seçilir?', 'Yanıt hangi siteleri kaynak alıyor?'],
          ['Marka', '[Klinik adı] nerede, hangi tedavileri yapıyor?', 'Adres, hizmet ve hekim bilgisi doğru mu?'],
          ['Karşılaştırma', '[Klinik adı] ile benzer klinikler arasında ne fark var?', 'Fark gerçek bir bilgiye mi dayanıyor?'],
          ['Pazar dili', 'Which dental clinics in Istanbul treat patients from the UK?', 'İngilizce yanıt Türkçe yanıtla aynı bilgiyi veriyor mu?'],
        ],
      },
      outro: 'Marka adı geçen sorularda çıkmak daha kolaydır. Bu yüzden marka adı geçen ve geçmeyen soruların oranını hiçbir raporda birleştirmeyiz.',
    },
    {
      id: 'tarayicilar',
      title: 'Hangi yapay zekâ tarayıcısı ne işe yarar?',
      intro: 'Sık yapılan hata, bütün yapay zekâ tarayıcılarını birlikte engellemektir. Eğitim için kullanılan tarayıcı ile arama için kullanılan tarayıcı farklıdır ve robots.txt dosyasında ayrı yönetilir.',
      table: {
        head: ['Tarayıcı', 'Ne için kullanılır', 'Engellenirse'],
        rows: [
          ['OAI-SearchBot', 'ChatGPT arama sonuçları', 'Site ChatGPT arama yanıtlarında gösterilmez, yalnız gezinme bağlantısı olarak çıkabilir'],
          ['GPTBot', 'OpenAI modellerinin eğitimi', 'İçerik eğitimde kullanılmaz; arama ayarı bundan ayrıdır'],
          ['PerplexityBot', 'Perplexity arama sonuçları', 'Sitenin sonuçlarda çıkma olanağı zayıflar'],
          ['Googlebot', 'Google Arama ve aramadaki yapay zekâ özellikleri', 'Sayfa Google’da taranamaz'],
          ['Google-Extended', 'Google’ın yapay zekâ ürünleri için içerik izni', 'Google Arama’yı etkilemez'],
        ],
      },
      outro: 'Bilgiler OpenAI, Perplexity ve Google’ın kendi belgelerinden 23 Aralık 2026’da kontrol edildi. Google ayrıca sitenin Search Console’da üretken yapay zekâ özelliklerine dahil edilmiş olmasını ister.',
    },
    {
      id: 'surec',
      title: 'Yapay zekâ arama optimizasyonu nasıl yapılır?',
      steps: [
        ['Önce ölçeriz', 'Çalışmaya başlamadan önceki durumu kaydetmezsek sonradan neyin değiştiğini kimse gösteremez.'],
        ['Erişimi açarız', 'Robots, dizin ve sunucu engellerini kaldırırız. Tarayıcının giremediği sayfada içerik çalışması yapmak boşa gider.'],
        ['Cevapları yazarız', 'Her önemli soru için tek bir sayfa belirler, cevabı sayfanın başında kısa ve kaynaklı veririz.'],
        ['Marka bilgisini eşitleriz', 'Ad, adres, hizmet ve uzman bilgisini sitede ve sizin yönettiğiniz profillerde aynı hale getiririz.'],
        ['Yeniden ölçeriz', 'Aynı soruları aynı yöntemle sorar, sonraki ayın işini bu sonuca göre seçeriz.'],
      ],
    },
    {
      id: 'olcum',
      title: 'GEO danışmanlığı ve görünürlük ölçümü',
      intro: 'Yapay zekâ yanıtı kişiye, güne ve soruluş biçimine göre değişebilir. Bu nedenle ölçümün kuralı baştan yazılır.',
      table: {
        head: ['Gösterge', 'Hesabı', 'Tek başına göstermediği'],
        rows: [
          ['Anılma oranı', 'Markanın geçtiği yanıt / sorulan soru', 'Bilginin doğru olup olmadığını'],
          ['Doğruluk oranı', 'Doğru bilgi içeren yanıt / markanın geçtiği yanıt', 'Kullanıcının siteye gelip gelmediğini'],
          ['Kaynak oranı', 'Sitenize bağlantı veren yanıt / sorulan soru', 'Bağlantıya tıklanıp tıklanmadığını'],
          ['Yönlendirme', 'Analytics’te yapay zekâ araçlarından gelen oturum', 'Adınızı görüp sonradan arayanları'],
        ],
      },
      outro: 'Örnek hesap: 40 sorunun 10’unda marka geçiyorsa anılma oranı %25’tir. Bu 10 yanıtın 8’i doğruysa doğruluk oranı %80 olur. Sayılar yalnızca hesabı göstermek içindir.',
    },
    {
      id: 'olcum-kurallari',
      title: 'İki ölçümü karşılaştırabilmek için neyi sabit tutarız?',
      intro: 'Sorunun bir kelimesi bile değişirse aradaki farkın nereden geldiği anlaşılmaz. Bu altı kuralı ilk ölçümde yazar, sonraki ölçümlerde değiştirmeyiz.',
      items: [
        ['Soru metni', 'Sorular kelimesi kelimesine saklanır. Yeni soru eklenirse eski listeden ayrı raporlanır.'],
        ['Oturum', 'Her soru yeni bir sohbette sorulur. Önceki soru sonrakinin yanıtını etkilemez.'],
        ['Araç ve hesap', 'Aracın adı, hesabın açık olup olmadığı ve biliniyorsa model yazılır. Araçların sonuçları tek ortalamada toplanmaz.'],
        ['Ülke ve dil', 'Sorunun hangi ülkeden ve hangi dilde sorulduğu kaydedilir. Türkiye’den alınan yanıtı Almanya’daki hastanın yanıtı gibi sunmayız.'],
        ['Kayıt', 'Yanıtın metni, tarihi ve görünen kaynak adresleri saklanır. Raporda gördüğünüz her sayının kaydını isteyebilirsiniz.'],
        ['Ölçülemeyen soru', 'Araç giriş ister veya yanıt vermezse o soru “ölçülemedi” diye yazılır, “çıkmadı” sayılmaz.'],
      ],
      outro: 'Tek ölçüm eğilim göstermez. Bir değişikliğin kalıcı olduğunu söylemeden önce sonraki ölçümde de görünmesini bekleriz.',
    },
    {
      id: 'bulgudan-ise',
      title: 'Ölçümden sonra hangi iş yapılır?',
      intro: 'Rapor bir puanla bitmez. Her bulgunun karşısına yapılacak iş ve o işin nasıl kontrol edileceği yazılır.',
      table: {
        head: ['Bulgu', 'Yapılacak iş', 'Nasıl kontrol edilir'],
        rows: [
          ['Tarayıcı siteye giremiyor', 'robots.txt, güvenlik duvarı ve sunucu kuralı düzeltilir', 'Sayfa aynı tarayıcı kuralıyla yeniden denenir'],
          ['Adres veya hizmet yanlış anlatılıyor', 'Yanlış bilginin kaynağı bulunur; sitede ve profillerde düzeltilir', 'Aynı marka sorusu yeniden sorulur'],
          ['Marka tanınıyor, site kaynak gösterilmiyor', 'Sorunun cevabı tek bir sayfada, başta ve kaynaklı yazılır', 'Yanıtın gösterdiği adreslere bakılır'],
          ['Marka adı sorulmadan hiç geçmiyor', 'Hizmet, şehir ve uzmanlık aynı sayfada açıkça bağlanır; kaynak gösterilen siteler incelenir', 'Keşif soruları sonraki ölçümde tekrarlanır'],
          ['İki dilde farklı bilgi çıkıyor', 'Dil sürümleri karşılaştırılır, eksik çeviri tamamlanır', 'Soru iki dilde yeniden sorulur'],
        ],
      },
      outro: 'Soru listesini ve kayıt tablosunu kendiniz denemek isterseniz [yapay zekâ görünürlük analizi](/blog/yapay-zeka-gorunurluk-analizi-nasil-yapilir) rehberi adımları gösterir.',
    },
    {
      id: 'kendi-olcumumuz',
      title: 'Kendi markamızda yaptığımız ölçüm ne gösterdi?',
      intro: 'Aynı yöntemi önce kendimize uyguladık. 26 ve 30 Aralık 2026’da ChatGPT ve Gemini’ye Türkiye’den, her soruyu yeni sohbette sorarak Overseas hakkında ne söylediklerini kaydettik.',
      items: [
        ['Marka adı geçen 5 soru', 'Bizi doğru tanıma sayısı iki ölçümde de aynı: ChatGPT 4, Gemini 5.'],
        ['Marka adı geçmeyen 15 soru', '26 Aralık’ta ChatGPT bizi hiç anmadı, Gemini 1 soruda andı.'],
        ['Tekrar sorulan ajans sorusu', 'Bu 15 sorudan birini 30 Aralık’ta yeniden sorduk. İkisi de bizi anmadı.'],
      ],
      bullets: [
        'Bulgu: ChatGPT “Overseas Marketing nedir?” sorusunda şirketi değil, yurt dışı pazarlama kavramını anlattı.',
        'Bulgu: Gemini ilk ölçümde eski bir adres verdi. Sitedeki şirket tanımını ve hizmet bölgesini 26 Aralık’ta netleştirdik; 30 Aralık’ta okuduğumuz yanıtlarda eski adres yoktu.',
        'Açık iş: Adımız sorulmadan yapılan ajans aramalarında neredeyse hiç çıkmıyoruz. Bunu başarı gibi göstermiyor, sonraki ölçümlerde izliyoruz.',
      ],
      outro: 'Gemini’de ilk ölçümde oturum açıktı, ikincisinde kapalıydı; bu yüzden iki sonuç birebir karşılaştırılamaz. Dört gün arayla iki ölçüm kalıcı bir değişimi de kanıtlamaz.',
    },
    {
      id: 'geo-kanit',
      title: 'Kendi sitemizde yaptığımız denetim',
      intro: '4 Aralık 2026’da sitemizdeki 151 sağlık turizmi rehberini inceledik. 323 kaynak bağlantısının 99’u belirli bir belgeye değil, kurumun ana sayfasına gidiyordu.',
      bullets: [
        'Eski sayfa şablonu her rehber için aynı yayın gününü bildiriyordu. Bunu düzelttik.',
        'Düzeltmeden sonra 150 rehberin başlık, yazar ve adres bilgisini kaynak kaydıyla karşılaştırdık.',
        '70 rehberde [tam yayın günü](/blog/saglik-turizmi-reklam-mevzuati-2026) vardı; 80 rehberde [yalnızca bilinen yılı](/saglik-turizmi/nedir) gösterdik.',
      ],
      outro: 'Bu teknik bir denetim örneğidir. Yapay zekâ yanıtlarında alıntılanmayı, ziyareti veya müşteri kazanımını ölçmez.',
    },
    {
      id: 'ajans-secimi',
      title: 'GEO ajansı seçerken ne sorulmalı?',
      bullets: [
        'Hangi soruları, hangi araçta, hangi tarihte sordunuz? Ham kaydı görebilir miyim?',
        'Başarısız sonuçları da raporluyor musunuz?',
        'Önerdiğiniz teknik işin dayandığı resmî belge hangisi?',
        'ChatGPT’de çıkma garantisi veriyor musunuz? Verilen cevap “evet” ise dikkatli olun, çünkü yanıtı ajans değil araç oluşturur.',
      ],
      outro: 'Yapılandırılmış veri tek başına yeterli değildir; etkisini ve sınırını [schema markup yapay zekâ görünürlüğü](/blog/schema-markup-ai-gorunurlugunu-etkiler-mi) yazısında inceledik.',
    },
    {
      id: 'kimler-icin',
      title: 'Hangi GEO hizmeti size uygun?',
      items: [
        ['Klinik ve hastane', 'Yurt dışından hasta kabul ediyorsanız [sağlık turizmi GEO ajansı](/saglik-turizmi-geo) sayfası sizin sorularınıza göre hazırlandı.'],
        ['Hekim', 'Kişisel uzmanlık ve yayınlar için [doktorlar için SEO ve GEO](/doktorlar-icin-seo-ve-geo) sayfasına bakın.'],
        ['Sağlıkla ilgili diğer markalar', 'Aracı kuruluş, sağlık teknolojisi veya sağlık hizmeti sunan şirketlerde bu sayfadaki yöntemi uygularız.'],
        ['Sitesi yeni olanlar', 'Sayfaları henüz dizine girmemiş bir sitede önce [uluslararası SEO](/hizmetler/uluslararasi-seo-hizmeti) temelini kurarız.'],
      ],
    },
  ],
  faqTitle: 'Sık sorulan sorular',
  faq: [
    ['GEO hizmeti ile GEO danışmanlığı aynı şey mi?', 'Ölçüm ve düzeltme listesi ikisinde de aynıdır. Fark, düzeltmeyi kimin yaptığıdır: kendi yazılım veya içerik ekibiniz varsa listeyi onlar uygulayabilir, yoksa uygulamayı biz üstleniriz. Hangisinin geçerli olduğunu teklifte ayrı yazarız.'],
    ['GEO çalışması ne zaman sonuç verir?', 'Kesin tarih veremeyiz. Tarayıcı engeli gibi teknik hatalar hemen düzeltilebilir. Yanıtın değişmesi ise aracın sayfayı yeniden okumasına ve başka kaynaklarda ne yazdığına bağlıdır. İlk ölçümü başlangıç sayar, gelişmeyi aynı soruları yeniden sorarak izleriz.'],
    ['GEO hizmeti her işletme için gerekli mi?', 'Hayır. Siteniz Google’da dizine girmiyorsa veya hizmetiniz sayfada açıkça yazmıyorsa önce bunlar düzelmelidir. Müşteriniz karar vermeden önce yapay zekâya soru soruyorsa GEO ayrı bir iş olarak anlam kazanır.'],
    ['GEO hizmeti fiyatları nasıl belirlenir?', 'Fiyatı soru sayısı, ölçülecek araç ve dil sayısı, düzeltilecek sayfa miktarı ve ölçüm sıklığı belirler. Bu dördünü görmeden rakam vermeyiz. İlk görüşmede kapsamı daraltacak bilgileri alır, teklifi kalem kalem yazarız.'],
    ['SEO ve GEO ajansı ayrı mı olmalı?', 'Gerekmez. SEO ile Generative Engine Optimization hizmeti çoğu zaman aynı sayfaları değiştirir. İkisini tek planda yürütürüz; böylece bir çalışmanın düzelttiğini öteki bozmaz.'], ['GEO, AEO ve LLM optimizasyonu farklı işler mi?', 'Uygulamada büyük ölçüde aynı iştir. AEO daha çok doğrudan cevap veren arama sonuçları, LLM optimizasyonu ise dil modelleri için kullanılır. SEO ile ayrımı [GEO ile SEO arasındaki fark](/blog/geo-ile-seo-arasindaki-fark) yazısında bulabilirsiniz.'],
    ['ChatGPT’ye reklam vererek organik yanıtta çıkabilir miyiz?', 'Hayır. Reklam ile organik yanıt ayrı şeylerdir. Biz bu hizmette organik yanıtta doğru yer almanız için çalışırız. Konunun temelini [ChatGPT SEO nedir](/blog/chatgpt-seo-nedir) yazısında anlattık.'],
    ['llms.txt dosyası gerekli mi?', 'Tek başına görünürlük sağladığını gösteren bir kanıt bilmiyoruz ve bunu ayrı bir hizmet olarak satmayız. Öncelik, sayfaların taranabilmesi ve sorunun cevabını açıkça içermesidir.'],
    ['Başka sitelerdeki bilgi yanlışsa ne yapıyorsunuz?', 'Kaynağı ve yanlış cümleyi belgeler, düzeltme talebi için metin hazırlarız. Karar o sitenindir. Marka adının başka kaynaklarda geçmesini [sağlık markaları için brand mention](/blog/saglik-markalari-icin-brand-mention-stratejisi) yazısında ele aldık.'],
    ['Ne sıklıkla ölçüm yapılmalı?', 'Çoğu marka için ayda bir ölçüm yeterlidir. Günlük değişimlere bakmak, yanıtlar kendiliğinden değişebildiği için yanıltıcı olur.'],
  ],
  sourcesTitle: 'Kaynaklar',
  sources: [
    ['OpenAI: OAI-SearchBot ve GPTBot', 'https://developers.openai.com/api/docs/bots'],
    ['Perplexity: PerplexityBot', 'https://docs.perplexity.ai/guides/bots'],
    ['Google: aramadaki yapay zekâ özellikleri ve web siteniz', 'https://developers.google.com/search/docs/appearance/ai-features'],
    ['Google: tarayıcı listesi ve Google-Extended', 'https://developers.google.com/crawling/docs/crawlers-fetchers/google-common-crawlers'],
  ],
  related: {
    title: 'Konuyu derinleştirin',
    text: 'Yapay zekâ görünürlüğünün reklam, site ve başvuru takibiyle nasıl birleştiğini [uluslararası hasta kazanım rehberinde](/blog/yurt-disindan-hasta-nasil-bulunur) okuyabilirsiniz.',
  },
  cta: {
    title: 'Markanız için ilk soru listesini birlikte yazalım',
    text: 'Görüşmeye site adresinizi, hedef pazarınızı ve müşterinizden en sık duyduğunuz üç soruyu getirin.',
    button: 'GEO ölçüm planı iste',
  },
};
