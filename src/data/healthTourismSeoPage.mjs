// /saglik-turizmi-seo içeriğinin tek kaynağı: React sayfası ve scripts/prerender.js aynı metni buradan okur.
// Metin içi bağlantı biçimi: [bağlantı metni](/adres)

export const HEALTH_SEO_PAGE = {
  path: '/saglik-turizmi-seo',
  serviceName: 'Sağlık Turizmi SEO Ajansı',
  serviceCategory: 'Sağlık turizmi SEO',
  updated: '2026-12-31',
  title: 'Sağlık Turizmi SEO Ajansı | Klinik ve Hastaneler | Overseas',
  description: 'İstanbul merkezli Overseas, klinik ve hastanelerin hedef ülkelerdeki Google aramalarında bulunması için tedavi sayfası, çok dilli içerik ve teknik SEO çalışır.',
  h1: 'Sağlık turizmi SEO ajansı: klinik ve hastaneler için organik arama',
  lede: 'Yurt dışındaki bir hasta tedaviyi, fiyatı, doktoru ve ülkeyi ayrı ayrı arar. Biz bu aramaların her birine kliniğinizin sitesinde doğru dilde, doğru sayfayla cevap verilmesini sağlarız.',
  answer: {
    title: 'Sağlık turizmi SEO hizmeti nedir?',
    text: 'Sağlık turizmi SEO, bir kliniğin veya hastanenin hedef ülkelerdeki hasta aramalarında organik olarak bulunması için yapılan çalışmadır. Tedavi sayfalarını, çok dilli site yapısını, hekim bilgilerini, teknik altyapıyı ve başvuru ölçümünü birlikte ele alır. Overseas bu hizmeti İstanbul’dan, sağlık turizmine odaklanan bir dijital pazarlama ve reklam ajansı olarak verir.',
  },
  sections: [
    {
      id: 'hasta-aramalari',
      title: 'Hasta karar verirken neleri arar?',
      intro: 'Sağlık turizminde tek bir anahtar kelimeye odaklanmak yetmez. Hasta, karar süreci boyunca farklı sorular sorar ve her soru farklı bir sayfa ister.',
      table: {
        head: ['Hastanın sorusu', 'Örnek arama', 'Cevabı veren sayfa'],
        rows: [
          ['Bu tedavi bana uygun mu?', 'all-on-4 kimlere uygulanır', 'Hekimin katkı verdiği tedavi rehberi'],
          ['Ne kadar tutar, neler dahil?', 'hair transplant Turkey cost', 'Fiyatı etkileyen unsurları açıklayan tedavi sayfası'],
          ['Doktor kim?', 'hekim veya klinik adı', 'Eğitim ve uzmanlık bilgisi doğrulanabilen hekim profili'],
          ['Kaç gün kalmalıyım?', 'Zahnimplantate Türkei Ablauf', 'Seyahat, konaklama ve kontrol takvimi'],
          ['Eve dönünce ne olacak?', 'aftercare following surgery abroad', 'Takip süreci ve iletişim bilgisi'],
        ],
      },
      outro: 'Kelime araştırmasını bu sorulara göre gruplarız. Aynı soruya iki sayfa açmayız; sayfalar birbiriyle yarışınca Google’ın hangisini göstereceği belirsizleşir. Yabancı dilde aramanın temeli [yurt dışı SEO nedir](/blog/yurtdisi-seo-nedir) yazısındadır.',
    },
    {
      id: 'kapsam',
      title: 'Klinik SEO çalışmasının kapsamı', outro: 'Branşa göre örnekler: [saç ekimi SEO ve GEO](/blog/sac-ekimi-seo-ve-geo-stratejisi) ile [diş kliniği SEO ve GEO](/blog/dis-klinigi-seo-ve-geo-stratejisi).',
      items: [
        ['Tedavi ve branş sayfaları', 'Her tedavinin süreç, uygunluk, risk, iyileşme ve fiyat unsurlarını tek sayfada toplarız. Tıbbi bilgiyi kliniğin hekimi onaylar. Diş alanındaki yaklaşımımızı [diş kliniği reklam ajansı](/dis-klinigi-reklam-ajansi) sayfasında görebilirsiniz.'],
        ['Çok dilli site yapısı', 'Her dil için ayrı adres kurar, dil sürümlerini hreflang ile eşleştiririz. Metni kelime kelime çevirmek yerine o ülkedeki hastanın kullandığı ifadeyi buluruz. Yapıyı [çok dilli web sitesi rehberinde](/saglik-turizmi/cok-dilli-web-sitesi) anlattık.'],
        ['Hekim ve kurum bilgisi', 'Hekimin uzmanlığını, kurumun adresini ve yetki bilgisini sitede açık ve tutarlı hale getiririz. Hekim tarafındaki çalışma için [doktorlar için SEO ve GEO](/doktorlar-icin-seo-ve-geo) sayfasına bakın.'],
        ['Teknik altyapı', 'Sayfaların taranmasını, dizine girmesini, hızını ve mobil kullanımını denetleriz. Site yenilenecekse eski adreslerin yönlendirme planını [web sitesi tasarımı](/hizmetler/web-sitesi-landing-page) aşamasında çıkarırız.'],
        ['Yapay zekâ aramaları', 'ChatGPT ve Google’ın yapay zekâ yanıtları da taranabilir ve kaynağı belli içeriğe dayanır. Bu ölçümü ayrı yürütürüz; ayrıntısı [sağlık turizmi GEO](/saglik-turizmi-geo) sayfasındadır.'],
      ],
    },
    {
      id: 'kurum-turu',
      title: 'Hastane, klinik ve doktor SEO çalışması nasıl ayrılır?',
      intro: 'Üçünün de amacı aramada bulunmaktır, ancak başlangıç noktası farklıdır.',
      table: {
        head: ['Kim için?', 'Önce ne düzeltilir?', 'En sık karşılaşılan zorluk'],
        rows: [
          ['Hastane SEO', 'Bölüm, hekim ve şube sayfalarının birbirine bağlanması', 'Aynı tedavinin birkaç bölümde ayrı ayrı anlatılması'],
          ['Klinik SEO', 'En çok başvuru istenen bir veya iki tedavinin sayfası', 'Az sayfada bütün hasta sorularına yer bulmak'],
          ['Doktor SEO', 'Hekimin adı, uzmanlığı ve çalıştığı kurum bilgisi', 'Hekimin tanıtım kurallarına uyan bir dil kurmak'],
        ],
      },
      outro: 'Birden çok şubeniz veya branşınız varsa [hastane SEO rehberindeki](/blog/hastane-seo-geo-stratejisi) sayfa planından başlayın.',
    },
    {
      id: 'seo-hatalari',
      title: 'Klinik web sitesinde hangi SEO hatalarına bakılmalı?',
      intro: 'Yeni içerik yazmadan önce bu sekiz noktayı kontrol edin. Çoğunu Search Console ve bir telefonla kendiniz görebilirsiniz.',
      table: {
        head: ['Hata', 'Nasıl anlarsınız?', 'Ne yapılır?'],
        rows: [
          ['Tedavi sayfası dizinde değil', 'Search Console’da adresi denetleyin; “URL Google’da yok” yazar', 'Tarama engeli ve noindex etiketi kaldırılır, sayfaya menüden veya ilgili yazılardan bağlantı verilir'],
          ['Yabancı dildeki sayfa Türkçe sayfayı asıl adres gösteriyor', 'Sayfa kaynağındaki canonical etiketine bakın', 'Her dil sürümünün canonical etiketi kendi adresini gösterir'],
          ['Dil etiketleri karşılıklı değil', 'İngilizce sayfa Almancayı gösterirken Almanca sayfa İngilizceyi göstermez', 'Bütün dil sürümleri hreflang ile birbirine bağlanır'],
          ['Site yenilenince eski adresler kapandı', 'Search Console’da “Bulunamadı (404)” listesi uzar', 'Eski adres, aynı konudaki yeni sayfaya kalıcı olarak yönlendirilir'],
          ['Aynı tedaviye iki sayfa var', 'Aynı arama için gösterimler iki adrese bölünür', 'Sayfalar birleştirilir, kapanan adres kalan sayfaya yönlendirilir'],
          ['Tedavi metnini kimin onayladığı belli değil', 'Sayfada hekim adı, uzmanlığı ve güncelleme tarihi yoktur', 'Metni hekim kontrol eder; adı ve tarih sayfaya yazılır'],
          ['Sayfa telefonda geç açılıyor', 'PageSpeed Insights’ta mobil sonuca bakın', 'Büyük görseller küçültülür, gereksiz kodlar kaldırılır'],
          ['Form ve WhatsApp ölçülmüyor', 'Hangi sayfanın başvuru getirdiği raporda görünmez', 'Form gönderimi ve WhatsApp tıklaması Analytics’e olay olarak kaydedilir'],
        ],
      },
      outro: 'Düzeltmeye dizin ve yönlendirme sorunlarından başlayın; Google’ın görmediği bir sayfada metni iyileştirmenin aramaya etkisi olmaz. Site baştan yapılacaksa adres planını [doktor ve klinik web sitesi tasarımı](/doktor-web-sitesi-tasarimi) sırasında hazırlayın.',
    },
    {
      id: 'surec',
      title: 'Sağlık turizmi SEO danışmanlığı nasıl ilerler?',
      steps: [
        ['Mevcut durumu ölçeriz', 'Search Console, site taraması ve başvuru kayıtlarına bakarız. Hangi sayfanın dizinde olduğunu ve hangi aramada göründüğünü çalışma başlamadan kaydederiz.'],
        ['Ülke, dil ve tedavi seçeriz', 'Kapasitenize, ekibinizin konuştuğu dillere ve arama talebine göre önceliği birlikte belirleriz. Bütün ülkelere aynı anda girmeyiz.'],
        ['Sayfa planını çıkarırız', 'Hangi aramaya hangi sayfanın cevap vereceğini yazarız. Birleşecek, güncellenecek ve yeni açılacak sayfalar bu planda ayrılır.'],
        ['Yazar, hekime onaylatır, yayınlarız', 'Taslağı biz hazırlarız. Tıbbi doğruluğu hekiminiz, tanıtım mevzuatına uygunluğu kurumunuzun sorumlusu kontrol eder. Onaysız sayfa yayına çıkmaz.'],
        ['Ölçer ve düzeltiriz', 'Gösterim, tıklama ve başvuruyu sayfa bazında izleriz. Görünen ama tıklanmayan sayfanın başlığını, tıklanan ama başvuru getirmeyen sayfanın içeriğini ele alırız.'],
      ],
    },
    {
      id: 'olcum',
      title: 'Sağlık turizmi SEO sonuçları nasıl ölçülür?',
      intro: 'Sıralama tek başına sonuç değildir. Organik trafiği, kliniğe ulaşan nitelikli başvuruya kadar takip ederiz.',
      table: {
        head: ['Ne ölçülür', 'Nereden okunur', 'Neyi gösterir'],
        rows: [
          ['Dizindeki sayfalar', 'Search Console', 'Google’ın sayfayı arama sonuçlarına alıp almadığını'],
          ['Gösterim ve tıklama', 'Search Console, ülke ve sorgu kırılımı', 'Hedef ülkede hangi aramada göründüğünüzü'],
          ['Form, telefon ve WhatsApp', 'Analytics ve site olayları', 'Hangi sayfanın iletişim başlattığını'],
          ['Nitelikli başvuru', 'Kliniğin CRM kaydı', 'Başvurunun tedaviye uygun olup olmadığını'],
        ],
      },
      outro: 'Son satır için kliniğin başvuru sonucunu kaydetmesi gerekir. Bu kayıt yoksa SEO’nun hasta sayısına etkisini söyleyemeyiz; önce kaydı kurarız.',
    },
    {
      id: 'sinirlar',
      title: 'Neyi vaat etmiyoruz?',
      bullets: [
        'Google’da birincilik, belirli bir tarihte sıralama veya hasta sayısı garantisi vermeyiz. Sıralamaya Google karar verir.',
        'Kliniğin veremeyeceği tıbbi sonucu yazmaz, tedavi vaadi içeren içerik üretmeyiz.',
        'Yalnız ülke veya şehir adını değiştirerek kopya sayfa çoğaltmayız.',
      ],
      outro: 'Hızlı başvuru gerekiyorsa SEO tek başına doğru seçim değildir. O durumda [sağlık turizmi reklam yönetimi](/hizmetler/performans-pazarlama) hizmetimizdeki ücretli kampanyalarla başlanır, SEO aynı anda kurulur.',
    },
  ],
  faqTitle: 'Sık sorulan sorular',
  faq: [
    ['Sağlık turizmi SEO ne kadar sürede sonuç verir?', 'Kesin bir süre veremeyiz. Sitenin geçmişi, rekabet, dil sayısı ve onay hızı süreyi değiştirir. Teknik düzeltmelerin etkisi yeni tedavi sayfalarından önce görülebilir. Bu yüzden ilk raporda sıralamaya değil, sayfaların dizine girip girmediğine ve hangi aramalarda görünmeye başladığına bakarız.'],
    ['Sağlık turizmi SEO fiyatları neye göre değişir?', 'Dil ve ülke sayısı, yazılacak tedavi sayfası, sitenin teknik durumu ve rekabet fiyatı belirler. Bu yüzden siteye bakmadan rakam vermiyoruz. Teklif isterken hangi sayfaların yazılacağını, teknik işi kimin yapacağını ve ay sonunda ne teslim edileceğini yazılı isteyin. SEO ile reklam arasında kaldıysanız [hangisinin önce geleceğini](/saglik-turizmi-dijital-pazarlama) ayrıca anlattık.'],
    ['Sağlık turizmi Google optimizasyonu SEO ile aynı şey mi?', 'Evet, günlük dilde ikisi de sitenin Google’ın ücretsiz sonuçlarında bulunması için yapılan çalışmayı anlatır. Ücretli sonuçlar ayrı bir iştir; onu [sağlık turizmi Google Ads](/saglik-turizmi-google-ads) sayfasında anlattık.'], ['Klinik SEO hizmeti neleri kapsar?', 'Teknik kontrol, tedavi ve hekim sayfaları, hedef dilde içerik ve aylık rapor. Klinikte sayfa sayısı azdır; bu yüzden önce en çok başvuru istediğiniz tedavinin sayfasından başlarız.'],
    ['Medikal SEO nedir?', 'Medikal SEO, sağlık kuruluşu ve hekim sitelerinin arama sonuçlarında bulunması için yapılan çalışmadır. Diğer sektörlerden farkı, metnin hekim onayından ve tanıtım kurallarından geçmesidir. Sağlık turizmi SEO, bu çalışmanın yurt dışındaki hastaya ve birden fazla dile göre yapılan hâlidir.'],
    ['Türkçe sitemizi çevirmek yeterli olur mu?', 'Çoğu zaman olmaz. Hastanın kullandığı kelime, merak ettiği konu ve güven aradığı bilgi ülkeye göre değişir. Çeviri iyi bir başlangıç taslağı olabilir; yayından önce o dilde arama yapılmalı ve metin buna göre düzenlenmelidir.'],
    ['Bu hizmetin uluslararası SEO hizmetinden farkı nedir?', 'Bu sayfa klinik, hastane ve hekimler içindir; hasta soruları, hekim onayı ve başvuru takibi işin parçasıdır. Farklı sektörlerdeki şirketlerin hedef ülke ve dil çalışmasını [uluslararası SEO hizmeti](/hizmetler/uluslararasi-seo-hizmeti) sayfasında anlatıyoruz.'],
    ['İstanbul dışındaki kliniklerle çalışıyor musunuz?', 'Evet. Ekibimiz İstanbul’dadır; görüşmeler ve raporlama çevrim içi yürütülebilir. İstanbul’daki çalışma biçimimiz için [İstanbul sağlık turizmi reklam ajansı](/istanbul-saglik-turizmi-reklam-ajansi) sayfasına bakabilirsiniz.'],
  ],
  related: {
    title: 'Konuyu derinleştirin',
    text: 'Arama ile yapay zekâ görünürlüğünün nerede ayrıldığını ve hangisinden başlanacağını [GEO ile SEO arasındaki fark](/blog/geo-ile-seo-arasindaki-fark) yazısında okuyabilirsiniz. Çok branşlı kurumlar için [hastane SEO ve GEO](/blog/hastane-seo-geo-stratejisi) rehberini hazırladık. Dört Avrupa ülkesine yönelik [çok dilli SEO çalışmamızı](/basari-hikayeleri#global-medical-care) başarı hikâyelerinde bulabilirsiniz.',
  },
  cta: {
    title: 'Sitenizin hangi aramalarda göründüğüne birlikte bakalım',
    text: 'Görüşmeye site adresinizi, öncelikli tedavinizi ve hedef ülkenizi getirmeniz yeterli.',
    button: 'Strateji görüşmesi planla',
  },
};

/** "[metin](/adres)" içeren cümleyi metin ve bağlantı parçalarına ayırır. "#bölüm" ve "https://" adresleri de tanınır. */
export function splitLinks(text) {
  const parts = [];
  let last = 0;
  for (const match of text.matchAll(/\[([^\]]+)\]\(((?:\/|#|https:\/\/)[^)]*)\)/g)) {
    if (match.index > last) parts.push({ text: text.slice(last, match.index) });
    parts.push({ text: match[1], href: match[2] });
    last = match.index + match[0].length;
  }
  if (last < text.length) parts.push({ text: text.slice(last) });
  return parts;
}

export const plainText = text => splitLinks(text).map(part => part.text).join('');

const escapeHtml = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const rich = text => splitLinks(text)
  .map(part => part.href ? `<a href="${part.href}">${escapeHtml(part.text)}</a>` : escapeHtml(part.text)).join('');

/** JavaScript çalıştırmayan botlar için aynı içeriğin statik HTML'i. */
export function healthSeoPageHtml(page = HEALTH_SEO_PAGE) {
  const table = data => `<table><thead><tr>${data.head.map(cell => `<th scope="col">${escapeHtml(cell)}</th>`).join('')}</tr></thead><tbody>${
    data.rows.map(row => `<tr>${row.map(cell => `<td>${rich(cell)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const offer = page.offer; // guideOffers.mjs
  const offerHtml = offer && `<aside aria-label="Yardım"><p><strong>${escapeHtml(offer.title)}</strong></p><p>${rich(offer.text)}</p><p><a href="${escapeHtml(offer.whatsapp)}" rel="noopener">WhatsApp’tan yazın</a></p></aside>`;
  const pairs = list => list.map(([title, text]) => `<h3>${escapeHtml(title)}</h3><p>${rich(text)}</p>`).join('');
  return [
    `<p>${escapeHtml(page.lede)}</p>`,
    `<section><h2>${escapeHtml(page.answer.title)}</h2><p>${rich(page.answer.text)}</p></section>`,
    `<nav aria-label="İçindekiler"><ul>${page.sections.map(s => `<li><a href="#${s.id}">${escapeHtml(s.title)}</a></li>`).join('')}<li><a href="#sorular">${escapeHtml(page.faqTitle)}</a></li></ul></nav>`,
    ...page.sections.map((s, index) => `<section id="${s.id}"><h2>${escapeHtml(s.title)}</h2>${[
      s.intro && `<p>${rich(s.intro)}</p>`,
      s.image && `<figure><img src="/images/${s.image.name}-1200.webp" alt="${escapeHtml(s.image.alt)}" width="${s.image.width}" height="${s.image.height}" loading="lazy"><figcaption>${escapeHtml(s.image.caption)}</figcaption></figure>`,
      s.table && table(s.table),
      s.items && pairs(s.items),
      s.steps && `<ol>${s.steps.map(([title, text]) => `<li><h3>${escapeHtml(title)}</h3><p>${rich(text)}</p></li>`).join('')}</ol>`,
      s.bullets && `<ul>${s.bullets.map(item => `<li>${rich(item)}</li>`).join('')}</ul>`,
      s.outro && `<p>${rich(s.outro)}</p>`,
    ].filter(Boolean).join('')}</section>${offerHtml && index === Math.min(1, page.sections.length - 1) ? offerHtml : ''}`),
    `<section id="sorular"><h2>${escapeHtml(page.faqTitle)}</h2>${pairs(page.faq)}</section>`,
    page.sources && `<section><h2>${escapeHtml(page.sourcesTitle)}</h2><ul>${page.sources.map(([label, url]) => `<li><a href="${escapeHtml(url)}" rel="noopener">${escapeHtml(label)}</a></li>`).join('')}</ul></section>`,
    `<section><h2>${escapeHtml(page.related.title)}</h2><p>${rich(page.related.text)}</p></section>`,
    page.relatedPages && `<nav aria-label="İlgili sayfalar"><h2>İlgili sayfalar</h2><ul>${page.relatedPages.map(([title, path]) => `<li><a href="${path}">${escapeHtml(title)}</a></li>`).join('')}</ul></nav>`,
    page.cta.title && `<section><h2>${escapeHtml(page.cta.title)}</h2><p>${escapeHtml(page.cta.text)}</p></section>`,
  ].filter(Boolean).join('\n');
}
