import { articleAuthor } from './articleAuthor.mjs';
// /saglik-turizmi-ajansi rehberinin tek kaynağı: React sayfası ve scripts/prerender.js aynı metni buradan okur.
// Aracı kuruluş cümlelerinin dayanağı: 26.04.2025 tarihli Resmî Gazete'deki yönetmelik, madde 4, 5, 6 ve 13.

import { FIRST_PUBLISHED } from './firstPublished.mjs';
export const AGENCY_GUIDE_PAGE = {
  path: '/saglik-turizmi-ajansi',
  hasEnglish: true,
  guide: true,
  serviceName: 'Sağlık turizmi ajansı seçimi',
  serviceCategory: 'Rehber',
  updated: '2026-12-24',
  title: 'Sağlık Turizmi Ajansı Ne İş Yapar, Nasıl Seçilir? | Overseas',
  description: 'Reklam ajansı ile yetki belgeli aracı kuruluş arasındaki fark, ajans seçerken sorulacak 15 soru, karşılaştırma tablosu ve ücret modelleri.',
  h1: 'Sağlık turizmi ajansı ne iş yapar, nasıl seçilir?',
  lede: 'Klinik, hastane ve aracı kuruluş yöneticileri için hazırlanmış bir seçim rehberi. Önce hangi tür ajansa ihtiyacınız olduğunu, sonra adayları nasıl karşılaştıracağınızı anlatır.',
  answer: {
    title: 'Kısa cevap',
    text: '“Sağlık turizmi ajansı” iki farklı iş için kullanılır. Reklam ajansı, sağlık kuruluşunun yurt dışında bulunmasını ve başvuru almasını sağlar. Aracı kuruluş ise hastanın tedavi organizasyonunu, konaklamasını ve ulaşımını yürütür ve bunun için yetki belgesi alır. Seçime hangisini aradığınızı netleştirerek başlayın; ardından hesap sahipliğini, raporu ve sözleşmeden çıkış koşullarını sorun.',
  },
  sections: [
    {
      id: 'turler',
      title: 'Sağlık turizmi ajansı türleri ve işlevleri',
      intro: 'Aynı ada sahip iki işletme bambaşka işler yapıyor olabilir. Farkı görmek için kime hizmet verdiğine bakın.',
      table: {
        head: ['Soru', 'Reklam ve pazarlama ajansı', 'Aracı kuruluş'],
        rows: [
          ['Müşterisi kim?', 'Klinik, hastane veya aracı kuruluş', 'Tedavi için gelen kişi ve yakınları'],
          ['Ne yapar?', '[Klinik web sitesi](/hizmetler/web-sitesi-landing-page), arama görünürlüğü, reklam ve başvuru takibi', 'Danışmanlık, sağlık tesisi organizasyonu, konaklama, ulaşım ve transferin sağlanması'],
          ['Yetki belgesi gerekir mi?', 'Yalnız kuruluşa pazarlama hizmeti veriyorsa yönetmelikteki aracı kuruluş tanımına girmez', 'Evet, belgeyi USHAŞ düzenler'],
          ['Ne teslim eder?', 'Yayındaki sayfa ve kampanya, ölçüm, rapor', 'Hastaya sunulan organizasyon hizmeti'],
        ],
      },
      outro: 'Aracı kuruluşların nasıl çalıştığını [sağlık turizmi aracı kurumları](/saglik-turizmi/araci-kurumlar), belge sürecini [yetki belgesi](/saglik-turizmi-yetki-belgesi) rehberinde anlattık.',
    },
    {
      id: 'hangisi',
      title: 'Size hangisi gerekiyor?',
      items: [
        ['Başvuru az geliyorsa', 'Sorun bulunmakla ilgilidir. Hedef ülkedeki görünürlüğü ve reklamı yürütecek bir pazarlama ajansı arayın.'],
        ['Başvuru var, hasta gelmiyorsa', 'Reklamı artırmadan önce cevap süresine, dile ve teklif takibine bakın. Bu durumda [CRM ve başvuru takibi](/hizmetler/saglik-turizmi-crm-yazilimi) kuracak bir ekip daha çok işe yarar.'],
        ['Hastanın yolculuğunu yönetemiyorsanız', 'Konaklama, transfer ve refakat için yetki belgeli bir aracı kuruluşla anlaşın.'],
        ['Hangi ülkeyle başlayacağınızı bilmiyorsanız', 'Önce [sağlık turizmi danışmanlığı](/saglik-turizmi-danismanlik) alın: hedef ülke, branş ve kapasite çalışması. Kampanya bu çalışmanın ardından gelir.'],
      ],
    },
    {
      id: 'tecrube',
      title: 'Ajansın sağlık tecrübesi ve referansları nasıl doğrulanır?',
      intro: 'Logo duvarı tek başına kanıt değildir. Aşağıdaki dört kontrol, bir görüşmede yapılabilir.',
      steps: [
        ['Yapılan işi sorun', 'Referans kurum için tam olarak ne yapıldığını ve hangi dönemde çalışıldığını öğrenin. Yalnız logo tasarlamış olmak reklam yönetimi tecrübesi sayılmaz.'],
        ['Referansla konuşun', 'Ajansın izniyle kurumdaki sorumlu kişiyi arayın. Raporların zamanında gelip gelmediğini ve sorun çıkınca ne yapıldığını sorun.'],
        ['Rakamın kaynağını isteyin', 'Gösterilen sonucun hangi tarih aralığına, ülkeye ve bütçeye ait olduğunu sorun. Hasta bilgisi görünen bir ekran görüntüsü paylaşılıyorsa bu başlı başına bir uyarıdır.'],
        ['Yasal sınırı anlattırın', 'Yurt içi ve yurt dışı tanıtım arasındaki farkı kendi cümleleriyle açıklamasını isteyin. Yanıt belirsizse riski siz taşırsınız.'],
      ],
    },
    {
      id: 'kontrol-listesi',
      title: 'Sağlık turizmi reklam ajansı seçim kontrol listesi: 15 soru',
      intro: 'Bir tanıdığın sağlık turizmi reklam ajansı tavsiyesi iyi bir başlangıçtır, ama sizin branşınız ve ülkeniz farklı olabilir. Her adaya aynı soruları sorun ve yanıtları yazılı alın.',
      items: [
        ['Strateji', '1. İlk hangi ülke ve branşla başlarsınız, neden? 2. Hangi durumda bize reklam önermezsiniz? 3. İlk 30 günde ne teslim edersiniz?'],
        ['Ekip', '4. Hesabımızla her gün kim ilgilenecek? 5. Hedef dildeki metni kim yazıyor, kim kontrol ediyor? 6. Hangi işi dışarıya yaptırıyorsunuz?'],
        ['Hesap ve veri', '7. Reklam hesapları ve alan adı kimin üzerine olacak? 8. Ham veriye biz de erişebilecek miyiz? 9. Ayrılırsak neleri devralırız?'],
        ['Mevzuat', '10. Yetki belgemizi hangi aşamada istersiniz? 11. Türkiye’yi kampanya hedefinden nasıl çıkarıyorsunuz? 12. Tıbbi metni yayından önce kime onaylatıyorsunuz?'],
        ['Ölçüm ve sözleşme', '13. Uygun olmayan başvuruyu raporda nasıl ayırıyorsunuz? 14. Ücrete ne dahil, reklam harcaması ayrı mı? 15. Sözleşmeden çıkış süresi ve koşulu nedir?'],
      ],
    },
    {
      id: 'karsilastirma',
      title: 'Sağlık turizmi ajansları nasıl karşılaştırılır?',
      intro: 'Adayları izlenimle değil, aynı ölçütle karşılaştırın. Her satıra 0, 1 veya 2 puan verin; toplam puan yakınsa hesap sahipliği satırı belirleyici olsun.',
      table: {
        head: ['Ölçüt', '0 puan', '1 puan', '2 puan'],
        rows: [
          ['Hesap sahipliği', 'Hesaplar ajansın üzerinde', 'Sonradan devredileceği söyleniyor', 'Baştan kurumun üzerinde, sözleşmede yazılı'],
          ['Rapor', 'Yalnız tıklama ve form sayısı', 'Başvuru maliyeti var', 'Uygun başvuru ve randevu ayrı gösteriliyor'],
          ['Mevzuat bilgisi', 'Konu hiç açılmıyor', 'Genel bir uyarı yapılıyor', 'Yetki belgesi istiyor ve onay adımını gösteriyor'],
          ['Dil', 'Otomatik çeviri', 'Çevirmen var', 'Hedef dilde yazan ve kontrol eden kişi belli'],
          ['Vaat', 'Hasta sayısı garanti ediliyor', 'Belirsiz hedefler veriliyor', 'Varsayımlar ve riskler yazılı'],
          ['Çıkış', 'Koşul belirsiz', 'Uzun süreli bağlılık isteniyor', 'Süre ve devir listesi açık'],
        ],
      },
    },
    {
      id: 'ucret',
      title: 'Ajans ücretleri hangi modelle hesaplanır?',
      intro: 'Teklifleri yan yana koymadan önce modelin aynı olduğundan emin olun. Ajans ücreti ile Google veya Meta’ya ödenen reklam harcaması her zaman ayrı satırda durmalıdır.',
      table: {
        head: ['Model', 'Ne zaman uygun?', 'Dikkat edilecek nokta'],
        rows: [
          ['Sabit aylık ücret', 'Kapsam belli ve iş sürekli ise', 'Aya dahil işler tek tek yazılmalı'],
          ['Reklam harcamasının yüzdesi', 'Harcama yüksek ve düzenli ise', 'Harcamayı artırmak ajansın gelirini de artırır; bütçe onayı sizde kalmalı'],
          ['Proje ücreti', 'Web sitesi veya kurulum gibi bir kez yapılan işlerde', 'Teslim sonrası bakım ayrıca konuşulmalı'],
          ['Başvuru başına ücret', 'Uygun başvurunun tanımı net ise', 'Tanım gevşekse düşük kaliteli form sayısı artar'],
        ],
      },
      outro: 'Gelen hasta başına komisyon isteyen bir teklif, pazarlama işini aracılığa yaklaştırabilir. Böyle bir sözleşmeyi imzalamadan önce hukuk danışmanınıza gösterin.',
    },
    {
      id: 'uyari',
      title: 'Görüşmeyi bitirmeniz gereken işaretler',
      bullets: [
        'Belirli sayıda hasta veya Google’da birincilik sözü verilmesi.',
        'Reklam hesabına erişim istediğinizde konunun geçiştirilmesi.',
        'Yetki belgenizi sormadan yurt dışı kampanya takvimi çıkarılması.',
        'Satın alınmış yorum, takipçi veya hasta listesi önerilmesi.',
        'Teklifte reklam harcaması ile hizmet bedelinin tek kalemde yazılması.',
      ],
    },
    {
      id: 'overseas',
      title: 'Overseas bu tabloda nerede duruyor?',
      intro: 'Bu rehberi bir ajans olarak yazdık, bu yüzden tarafımızı açıkça belirtelim. Overseas, [İstanbul’da çalışan](/istanbul-saglik-turizmi-reklam-ajansi) bir [sağlık turizmi reklam ajansı](/). Aracı kuruluş değiliz: hasta kabul etmeyiz, konaklama ve transfer satmayız.',
      outro: 'Reklam hesapları kurumunuzun adına açılır ve hasta sayısı garantisi vermeyiz. Kampanya tarafında ne yaptığımızı [sağlık turizmi reklam yönetimi](/hizmetler/performans-pazarlama), bütün kanalların birlikte planlanmasını [sağlık turizmi dijital pazarlama](/saglik-turizmi-dijital-pazarlama) sayfasında görebilirsiniz. Yukarıdaki 15 soruyu bize de sorun.',
    },
  ],
  faqTitle: 'Sık sorulan sorular',
  faq: [
    ['En iyi sağlık turizmi reklam ajansı hangisi?', 'Herkes için geçerli bir sıralama yoktur ve bu sayfada ajans sıralaması yapmıyoruz. Size uygun ajans; branşınızda ve hedef ülkenizde yaptığı işi gösterebilen, hesapları kurumunuza bırakan ve sınırlarını yazılı anlatan ajanstır.'],
    ['Reklam ajansının sağlık turizmi yetki belgesi olması gerekir mi?', 'Yönetmelik yetki belgesini sağlık tesisi ve aracı kuruluş için zorunlu tutar. Yalnız kuruluşa pazarlama hizmeti veren ajans bu tanımın dışındadır. Ajans hastaya organizasyon, konaklama veya transfer de sunuyorsa durum değişir. Emin olmadığınız sözleşmede hukuki görüş alın.'],
    ['Aynı anda hem reklam ajansı hem aracı kuruluşla çalışılabilir mi?', 'Evet, işleri farklıdır. Hangi başvurunun hangi taraftan geldiğini baştan aynı kayıtta işaretleyin; yoksa aynı hasta iki kez sayılır.'],
    ['Aracı kuruluşun yetkili olduğunu nasıl anlarım?', 'Yetki belgesini isteyin ve üzerindeki unvanı sözleşmedeki ve internet sitesindeki unvanla karşılaştırın. Yönetmelik, sitedeki isim ile belgedeki unvanın uyumlu olmasını şart koşar.'],
    ['Sağlık turizmi reklam ajansının genel reklam ajansından farkı nedir?', 'Kanallar aynıdır, kurallar ve takip farklıdır. Sağlıkta kimin, hangi dilde ve hangi ülkeye reklam verebileceği yönetmelikle sınırlıdır. Hasta da formu doldurduğu gün satın almaz; belge gönderir, soru sorar ve seyahat planlar. Ajansa bu iki konuyu nasıl yönettiğini sorun: metni kim kontrol ediyor, başvuru randevuya kadar nasıl izleniyor?'],
    ['Kendi pazarlama ekibimizi mi kurmalıyız, ajansla mı çalışmalıyız?', 'Her gün reklam, içerik ve ölçüm işiniz varsa ve bu işleri yönetecek biri bulunuyorsa kendi ekibiniz anlamlıdır. İş dönemlikse ya da reklam, yazılım ve yabancı dil gibi ayrı uzmanlıklar gerekiyorsa ajans daha uygundur. İki durumda da gelen başvuruyu yanıtlayan kişi kliniğin içinde olmalıdır.'],
    ['Medikal turizm ajansı ile sağlık turizmi ajansı aynı şey mi?', 'Günlük dilde çoğu zaman aynı anlamda kullanılır. Önemli olan ad değil, yapılan iştir: tanıtımı mı yönetiyor, yoksa hastayı kuruma mı yönlendiriyor? İkincisi yetki belgesi ister.'],
    ['Sağlık turizmi ajansı fiyatları neden birbirinden farklı?', 'Çünkü teklifler aynı işi kapsamaz. Aylık ücrete ne dahil olmalı ve iki teklif nasıl karşılaştırılır, [ajans fiyatları rehberinde](/blog/saglik-turizmi-reklam-ajansi-fiyatlari) örnekle anlattık.'],
    ['İlk sözleşme ne kadar süreli olmalı?', 'Tek bir doğru süre yoktur. Reklamda kısa bir deneme dönemi anlamlı veri verebilir, organik arama ise daha uzun sürer. Süreden çok, dönem sonunda hangi ölçüte göre karar vereceğinizi ve nasıl ayrılacağınızı yazın.'],
  ],
  sourcesTitle: 'Kaynak',
  sources: [
    ['Resmî Gazete, 26 Nisan 2025: Uluslararası Sağlık Turizmi ve Turistin Sağlığı Hakkında Yönetmelik', 'https://www.resmigazete.gov.tr/eskiler/2025/04/20250426-2.htm'],
  ],
  related: {
    title: 'Konuyu derinleştirin',
    text: 'Yurt dışı tanıtımın sınırlarını [sağlık turizmi reklam mevzuatı](/blog/saglik-turizmi-reklam-mevzuati-2026), kurumunuza göre değişen kuralları [sağlık reklam ajansı](/saglik-reklam-ajansi) sayfasında okuyabilirsiniz. Bu rehber genel bilgidir, hukuki görüş yerine geçmez. Nasıl bir firma aradığınızdan emin değilseniz [sağlık turizmi firmaları](/saglik-turizmi/firmalari), reklam yerine danışmanlık arıyorsanız [danışmanlık şirketi seçimi](/saglik-turizmi/danismanlik-sirketleri) rehberine bakın.',
  },
  cta: {
    title: '15 soruyu bize de sorun',
    text: 'Görüşmeye hedef ülkenizi, branşınızı ve varsa elinizdeki diğer teklifleri getirebilirsiniz.',
    button: 'Strateji görüşmesi planla',
  },
};

// Görsel yalnız rehberin kendi içinde görünüyorsa bildirilir; genel görsel konmaz (GEO-08).
const articleImage = page => page.sections.find(section => section.image)?.image.name;

export const guideArticleSchema = page => ({
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: page.h1,
  description: page.description,
  inLanguage: page.lang ?? 'tr',
  datePublished: FIRST_PUBLISHED[page.path],
  dateModified: page.updated,
  mainEntityOfPage: `https://www.overseas.marketing${page.path}`,
  image: articleImage(page) && `https://www.overseas.marketing/images/${articleImage(page)}-1200.webp`,
  author: articleAuthor(page.lang),
  publisher: { '@type': 'Organization', '@id': 'https://www.overseas.marketing/#organization', name: 'Overseas Marketing', url: 'https://www.overseas.marketing' },
});

export const guideBreadcrumbSchema = page => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    [page.lang === 'en' ? 'Home' : 'Ana Sayfa', 'https://www.overseas.marketing/'],
    [page.lang === 'en' ? 'Knowledge Center' : 'Bilgi Merkezi', 'https://www.overseas.marketing/blog'],
    [page.h1, `https://www.overseas.marketing${page.path}`],
  ].map(([name, item], index) => ({ '@type': 'ListItem', position: index + 1, name, item })),
});
