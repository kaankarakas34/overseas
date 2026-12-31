// /saglik-turizmi-dijital-pazarlama Türkçe içeriğinin tek kaynağı: React sayfası ve scripts/prerender.js.
// Sınır: burada bütün kanalların birlikte yönetimi anlatılır. Yalnız ücretli reklam /hizmetler/performans-pazarlama,
// genel bilgi /blog/saglik-turizminde-dijital-pazarlama-rehberi sayfasınındır.

export const DIGITAL_MARKETING_PAGE = {
  path: '/saglik-turizmi-dijital-pazarlama',
  serviceName: 'Sağlık Turizmi Dijital Pazarlama',
  serviceCategory: 'Dijital pazarlama ve büyüme danışmanlığı',
  updated: '2026-12-31',
  hasEnglish: true,
  title: 'Sağlık Turizmi Dijital Pazarlama Ajansı | Overseas',
  description: 'Klinik, hastane ve aracı kuruluşlar için pazar seçimi, reklam, SEO, web sitesi ve başvuru takibini tek planda yöneten sağlık turizmi pazarlama danışmanlığı.',
  h1: 'Sağlık turizmi dijital pazarlama ajansı ve büyüme danışmanlığı',
  lede: 'Hangi ülkeye, hangi branşla ve hangi kanaldan gideceğinize birlikte karar veririz. Sonra reklamı, siteyi, aramayı ve başvuru takibini aynı plana bağlayıp yürütürüz.',
  answer: {
    title: 'Sağlık turizmi dijital pazarlama ajansı ne yapar?',
    text: 'Sağlık turizmi dijital pazarlama ajansı, yurt dışından hasta kabul eden kurumun bütün dijital kanallarını tek hedefe göre yönetir. Pazar ve branş seçimi, web sitesi, arama görünürlüğü, reklam, içerik ve başvuru takibi bu işin parçalarıdır. Overseas bu çalışmayı [İstanbul’daki ofisinden](/istanbul-saglik-turizmi-reklam-ajansi) yürütür. Yalnız reklam kampanyasına ihtiyacınız varsa [sağlık turizmi reklam yönetimi](/hizmetler/performans-pazarlama) hizmeti yeterlidir.',
  },
  sections: [
    {
      id: 'kimler-icin',
      title: 'Bu hizmet kime uygun, kime değil?',
      table: {
        head: ['Durumunuz', 'Önerimiz'],
        rows: [
          ['Birden çok kanal kullanıyorsunuz ama hangisinin işe yaradığını bilmiyorsunuz', 'Uygun. Önce ölçümü birleştirir, sonra kanalları yeniden sıralarız'],
          ['Yeni bir ülkeye veya branşa açılacaksınız', 'Uygun. Harcamadan önce pazar seçimini yaparız'],
          ['Siteniz, reklamınız ve satış ekibiniz ayrı ayrı çalışıyor', 'Uygun. Üçünü aynı başvuru kaydında buluştururuz'],
          ['Yalnız Google veya Meta kampanyası istiyorsunuz', 'Bu kapsam fazla gelir. Reklam yönetimiyle başlayın'],
          ['Gelen başvuruya cevap verecek kimse yok', 'Henüz erken. Önce karşılama düzeni kurulmalı'],
        ],
      },
    },
    {
      id: 'strateji',
      title: 'Sağlık turizmi pazarlama stratejisi nasıl kurulur?', outro: 'Kampanya yerine yalnız yol haritası arıyorsanız [uluslararası hasta kazanımı](/uluslararasi-hasta-kazanimi) sayfasına bakın.',
      intro: 'Strateji, neyi yapmayacağınızı da söyleyen kısa bir karar belgesidir. Biz onu dört adımda çıkarırız.',
      steps: [
        ['Kapasiteyi yazarız', 'Haftada kaç yabancı hasta kabul edebileceğinizi, hangi dillerde konuşabildiğinizi ve hangi branşta güçlü olduğunuzu öğreniriz. Pazarlama hedefi bu sınırın üstünde olamaz.'],
        ['Ülke ve branşı eşleştiririz', 'Aday ülkeleri aynı ölçütlerle puanlarız. İlk dönem için bir veya iki eşleşme seçer, kalanları bekletiriz.'],
        ['Kanala rol veririz', 'Her kanalın neden var olduğunu ve neyle ölçüleceğini yazarız. Rolü olmayan kanal açılmaz.'],
        ['Durma koşulunu belirleriz', 'Hangi sonuçta devam edeceğimizi, hangisinde değiştireceğimizi başlamadan kararlaştırırız.'],
      ],
    },
    {
      id: 'pazar-secimi',
      title: 'Hedef pazar ve branş analizi: puanlama örneği',
      intro: 'Aşağıdaki tablo yöntemi gösterir; ülke adları ve puanlar bilerek geneldir. Kendi tablonuzda 1 zayıf, 5 güçlü demektir.',
      table: {
        head: ['Ölçüt', 'Ülke A', 'Ülke B', 'Puanı neye göre veririz?'],
        rows: [
          ['Arama talebi', '4', '5', 'Hedef dilde tedavi aramaları'],
          ['Dilde karşılama', '5', '2', 'Ekipte o dili konuşan kişi ve çalışma saati'],
          ['Ulaşım', '4', '3', 'Doğrudan uçuş ve yolculuk süresi'],
          ['Yerel reklam kuralı', '3', '2', 'Ülkenin ve platformun sağlık reklamı koşulları'],
          ['Kurumun kanıtı', '4', '2', 'O ülkeye uygun içerik, hekim ve belge bilgisi'],
          ['Toplam', '20', '14', 'İlk dönem için A ülkesi seçilir'],
        ],
      },
      outro: 'B ülkesinde arama daha fazla olduğu halde A seçildi, çünkü kurum B’den gelen başvuruyu kendi dilinde karşılayamıyor. Çalıştığımız pazarları [hedef ülkeler](/ulkeler) sayfasında görebilirsiniz.',
    },
    {
      id: 'kanallar',
      title: 'Dijital pazarlama kanallarının rolleri', outro: 'Kanalların uygulama sırası [yurt dışından hasta nasıl bulunur](/blog/yurt-disindan-hasta-nasil-bulunur) rehberinde.',
      intro: 'Sağlık turizmi pazarlama ajansı ile çalışırken en çok burada zaman kaybedilir: her kanaldan aynı sonuç beklenir. Oysa görevleri farklıdır.',
      items: [
        ['Arama reklamı', 'Tedaviyi şimdi arayan kişiye ulaşır. Bütçe durunca görünürlük de durur.'],
        ['Sosyal medya reklamı', 'Henüz aramayan kişiye kurumu tanıtır. Doğrudan başvurudan önce tanınma ve yeniden ulaşma için kullanılır. Bu işi [sağlık turizmi Instagram ve Meta reklamları](/saglik-turizmi-meta-reklamlari) sayfasında anlattık.'],
        ['Organik arama', 'Hastanın sorularını kalıcı sayfalarla karşılar. Sonuç vermesi zaman ister; ayrıntısı [sağlık turizmi SEO ajansı](/saglik-turizmi-seo) sayfasındadır.'],
        ['Yapay zekâ yanıtları', 'Kurum bilgisinin ChatGPT ve benzeri araçlarda doğru anlatılmasına çalışır. Bu işi [sağlık turizmi GEO ajansı](/saglik-turizmi-geo) olarak ayrı ölçeriz.'],
        ['Web sitesi', 'Bütün kanalların vardığı yerdir. Zayıfsa diğer harcamaların etkisi düşer. Yaklaşımımız [web sitesi ve landing page](/hizmetler/web-sitesi-landing-page) hizmetindedir.'],
      ],
    },
    {
      id: 'sistem',
      title: 'Sağlık turizmi dijital dönüşüm sistemi', outro: 'Kayıt tarafının kurulumu [sağlık turizmi CRM nasıl kurulur](/blog/saglik-turizmi-crm-nasil-kurulur) rehberindedir.',
      intro: 'Hasta edinim sistemi dediğimiz şey tek bir yazılım değildir. İlk tıklamadan tedaviye kadar her başvurunun aynı kayıtta izlenmesidir.',
      image: { name: 'crm_ai_dashboard', width: 1200, height: 670, alt: 'Ülkelere göre başvuruları, aday hunisini ve kanal dağılımını gösteren örnek sağlık turizmi CRM paneli', caption: 'Temsilî panel görselidir, müşteri verisi içermez.' },
      items: [
        ['Reklam, sayfa ve dil birlikte', 'Almanca reklam Almanca sayfaya, o sayfa da Almanca karşılamaya gider. Zincirin bir halkası Türkçe kalırsa başvuru orada kaybolur.'],
        ['Kaynağı belli başvuru', 'Form, telefon ve mesajın hangi kanaldan geldiği kaydedilir. Böylece sağlık turizmi performans pazarlama raporu tıklamada bitmez.'],
        ['Satış ekibine görünür iş listesi', 'Kimin aranacağı, kimin teklif beklediği ve kimin vazgeçtiği görünür. Bunu [sağlık turizmi CRM](/hizmetler/saglik-turizmi-crm-yazilimi) üzerinde kurarız.'],
        ['Vazgeçme nedeni', 'Başvurunun neden kapandığı yazılır. Fiyat, tarih, dil veya tıbbi uygunluk; her neden farklı bir düzeltme ister.'],
      ],
    },
    {
      id: 'ilk-90-gun',
      title: 'İlk 90 günde ne teslim edilir?',
      table: {
        head: ['Dönem', 'Bizim teslim ettiğimiz', 'Sizden gereken'],
        rows: [
          ['1–15. gün', 'Mevcut durum raporu, ülke ve branş puan tablosu, karar belgesi', 'Kapasite bilgisi, yetki belgesi, hesap erişimleri'],
          ['16–45. gün', 'Ölçüm kurulumu, seçilen dil için ana sayfalar, başvuru kaydı düzeni', 'Tıbbi metin onayı, başvuruyu karşılayacak kişi'],
          ['46–75. gün', 'Seçilen kanalların yayına alınması, haftalık değerlendirme', 'Başvuruların sonucunun kayda işlenmesi'],
          ['76–90. gün', 'Kanal karşılaştırması, devam ve durdurma önerileri', 'Sonraki dönem bütçe kararı'],
        ],
      },
      outro: 'Süreler tipik bir plandır. Onay geç gelirse veya site baştan kurulacaksa takvim uzar. Doksan gün organik aramanın sonucunu görmek için çoğu zaman kısadır.',
    },
    {
      id: 'aylik-calisma',
      title: 'Dijital pazarlama ajansı her ay ne yapar?',
      intro: 'Kurulumdan sonra çalışma aylık yürür. Her ay aynı dört soruya cevap veririz; cevap yoksa yeni iş açmayız.',
      table: {
        head: ['Ayın sorusu', 'Yaptığımız iş', 'Elinize geçen'],
        rows: [
          ['Geçen ay ne değişti?', 'Arama, reklam ve başvuru kayıtlarını yan yana koyarız', 'Kısa durum raporu'],
          ['Hangi kanal uygun başvuru getirdi?', 'Başvuruların sonucunu kaynağıyla eşleştiririz', 'Kanal karşılaştırması'],
          ['Hangi sayfa veya reklam düzeltilecek?', 'Görünen ama başvuru getirmeyenleri seçeriz', 'Yapılacaklar listesi ve sorumlular'],
          ['Neyi durduruyoruz?', 'Baştan yazdığımız durma koşuluna bakarız', 'Gerekçesiyle durdurma önerisi'],
        ],
      },
    },
    {
      id: 'olcum',
      title: 'Sonuç hangi göstergelerle izlenir?',
      table: {
        head: ['Aşama', 'Gösterge', 'Hangi soruya cevap verir?'],
        rows: [
          ['Bulunma', 'Hedef ülkeden gelen ziyaret ve arama görünümü', 'Doğru ülkede görülüyor muyuz?'],
          ['Başvuru', 'Uygun başvuru sayısı ve maliyeti', 'Doğru kişi mi yazıyor?'],
          ['Karşılama', 'İlk cevaba kadar geçen süre', 'Başvuru bekletiliyor mu?'],
          ['Karar', 'Teklif, randevu ve vazgeçme nedenleri', 'Hasta nerede kopuyor?'],
          ['Gelir', 'Gerçekleşen tedavi ve kanal başına toplam maliyet', 'Hangi kanala devam edelim?'],
        ],
      },
      outro: 'Son iki satırı ancak kurum sonucu kayda işlerse hesaplayabiliriz. Raporda hastanın adı veya sağlık bilgisi yer almaz.',
    },
    {
      id: 'sinirlar',
      title: 'Çalışmanın sınırları',
      bullets: [
        'Yurt dışına ücretli tanıtım için kurumun sağlık turizmi yetki belgesini görmemiz gerekir.',
        'Belirli sayıda hasta veya ciro sözü vermeyiz; varsayımları ve riski yazarız.',
        'Tıbbi değerlendirme, fiyat teklifi ve hasta kabulü kurumun işidir.',
      ],
    },
  ],
  faqTitle: 'Sık sorulan sorular',
  faq: [
    ['Bu hizmetin reklam ajansı hizmetinden farkı nedir?', 'Reklam yönetimi yalnız ücretli kampanyaları kapsar. Bu hizmette pazar seçimi, site, organik arama, reklam ve başvuru takibi birlikte planlanır. Bizi tanımak için [sağlık turizmi reklam ajansı](/) sayfamızdan başlayabilirsiniz.'],
    ['Medikal turizm pazarlama ile sağlık turizminde pazarlama farklı mı?', 'Günlük dilde aynı işi anlatırlar. “Medikal turizm” çoğunlukla tedavi için yapılan yolculuğu, “sağlık turizmi” ise termal ve ileri yaş turizmini de kapsar. Bu sayfadaki hizmet tedavi için gelen hastaya yöneliktir.'],
    ['Önce SEO mu, reklam mı yapılmalı?', 'Kısa sürede veri gerekiyorsa seçilen dilde küçük bir arama reklamıyla başlamak mantıklıdır. Reklamda işe yarayan konular sonra organik sayfaya dönüşür. Site hazır değilse ikisinden önce site düzeltilmelidir.'],
    ['SEO ile reklamı aynı ajanstan almak gerekir mi?', 'Şart değil. Aynı ekipte olursa reklamda başvuru getiren aramalar SEO sayfalarına daha kolay aktarılır. Ayrı ajanslarla çalışıyorsanız iki tarafın aynı başvuru kaydını görmesini ve kimin hangi sayfayı değiştireceğinin yazılmasını isteyin.'],
    ['Pazarlama bütçesi nasıl belirlenir?', 'Önce kabul edebileceğiniz hasta sayısından geriye doğru hesap yaparız: kaç uygun başvuru gerekir ve ekip kaçını karşılayabilir? Hazır bir oran vermeyiz, çünkü tıklama maliyeti ülkeye ve branşa göre değişir. İlk dönem bütçesi öğrenme amacıyla sınırlı tutulur. Ajansa ödenen aylık ücret bundan ayrıdır; [ajans fiyatları](/blog/saglik-turizmi-reklam-ajansi-fiyatlari) yazısında anlattık.'],
    ['Mevcut ajansımız varken sizinle çalışabilir miyiz?', 'Evet. Bazı kurumlarda yalnız strateji ve ölçüm tarafını üstleniriz. Kimin hangi hesaptan sorumlu olduğunu baştan yazarız.'],
    ['Aracı kuruluşlara da hizmet veriyor musunuz?', 'Evet. Yetki belgeli aracı kuruluşlarda tanıtımın konusu tedavi değil, sunulan organizasyon hizmetidir. Bu yüzden site ve kampanya dili klinikten farklı kurulur.'],
  ],
  related: {
    title: 'Konuyu derinleştirin',
    text: 'Kanalları tek tek öğrenmek istiyorsanız [sağlık turizminde dijital pazarlama rehberi](/blog/saglik-turizminde-dijital-pazarlama-rehberi) uygun. Ajansları karşılaştırıyorsanız [ajans seçme rehberindeki](/saglik-turizmi-ajansi) 15 soruyu kullanabilirsiniz. Planı kendiniz kuracaksanız [sağlık turizmi pazarlaması nasıl yapılır](/blog/saglik-turizmi-pazarlamasi-nasil-yapilir) rehberindeki 90 günlük planla başlayın. Tanıtımdan önce [yetki belgesi](/saglik-turizmi-yetki-belgesi) şartlarına, [belge ücretine](/blog/saglik-turizmi-yetki-belgesi-ucreti) ve reklam giderleri için [teşviklere](/saglik-turizmi-tesvikleri) bakın. Pazarı tanımak için [Türkiye’de sağlık turizmi](/blog/turkiyede-saglik-turizmi) ve [ülkelerin resmî istatistikleri](/saglik-turizmi/istatistikler) yazıları, termal tesisler için [termal turizm](/saglik-turizmi/termal-turizm) yazısı var.',
  },
  cta: {
    title: 'İlk ülkenizi ve branşınızı birlikte seçelim',
    text: 'Görüşmeye kapasitenizi, karşılama yapabildiğiniz dilleri ve kullandığınız kanalları getirmeniz yeterli.',
    button: 'Pazarlama stratejisi görüşmesi planla',
  },
};
