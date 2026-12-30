// /hastane-reklam-ajansi içeriğinin tek kaynağı: React sayfası ve scripts/prerender.js aynı metni buradan okur.
// Mevzuat cümlelerinin dayanağı: 12.11.2025 tarihli ve 33075 sayılı Resmî Gazete, madde 5, 7 ve 8.

export const HOSPITAL_AD_PAGE = {
  path: '/hastane-reklam-ajansi',
  hasEnglish: true,
  serviceName: 'Hastane Reklam Ajansı',
  serviceCategory: 'Hastane dijital pazarlama',
  updated: '2026-12-23',
  title: 'Hastane Reklam Ajansı | Hastane Dijital Pazarlama | Overseas',
  description: 'Çok branşlı hastaneler için branş önceliği, hastane SEO ve GEO, içerik onay düzeni, başvuru yönlendirme ve yetki belgesiyle yurt dışı reklam yönetimi.',
  h1: 'Hastaneler için reklam ajansı ve kurumsal dijital büyüme',
  lede: 'Hastanede sorun çoğu zaman reklam eksikliği değildir. Onlarca branş aynı siteyi, aynı bütçeyi ve aynı onay sırasını paylaşır. Biz önce bu düzeni kurar, sonra görünürlüğü artırırız.',
  answer: {
    title: 'Hastane reklam ajansı ne yapar?',
    text: 'Hastane reklam ajansı; branşların dijital önceliğini belirler, hastane sitesini ve içerik onayını düzenler, başvuruların doğru birime ulaşmasını sağlar ve sonucu yönetime raporlar. Türkiye’deki hastaya yönelik iletişim bilgilendirmeyle sınırlıdır. Ücretli kampanya, sağlık turizmi yetki belgesi olan hastane için yurt dışına yönelik kurulur.',
  },
  sections: [
    {
      id: 'hastane-farki',
      title: 'Hastane dijital pazarlama ve sağlık iletişimi neden farklıdır?',
      intro: 'Tek branşlı bir merkezde karar iki kişi arasında alınır. Hastanede aynı karar birkaç birimden geçer.',
      table: {
        head: ['Sık görülen durum', 'Sonucu', 'Kurduğumuz düzen'],
        rows: [
          ['Her branş ana sayfada yer ister', 'Site, hastanın aradığını bulamadığı bir listeye döner', 'Yönetimle belirlenen branş öncelik sırası'],
          ['Tıbbi metin haftalarca onay bekler', 'Sayfalar eskir, güncelleme tarihi ilerlemez', 'Branş başına tek onaylayan ve yazılı süre'],
          ['Aynı tedavi üç sayfada anlatılır', 'Google hangisini göstereceğini seçemez', 'Her konu için tek ana sayfa'],
          ['Başvuru genel santrale düşer', 'Doğru birime geç ulaşır veya kaybolur', 'Branşa ve dile göre yönlendirme'],
          ['Ayrılan hekim sitede kalır', 'Hasta yanlış bilgi alır', 'Hekim kadrosu için düzenli kontrol'],
        ],
      },
    },
    {
      id: 'kapsam',
      title: 'Hastane SEO, GEO, reklam ve raporlama',
      items: [
        ['Hastane SEO', 'Branş, tedavi ve hekim sayfalarını birbirine bağlı bir yapıya oturturuz. Tekrar eden ve sahipsiz kalan sayfaları ayıklarız.'],
        ['Hastane GEO', 'Hastane adı, branş ve hekim bilgisinin her yerde aynı olmasını sağlarız. Yapay zekâ yanıtlarında kurumun nasıl anlatıldığını ölçeriz. Yöntemi [sağlık turizmi GEO](/saglik-turizmi-geo) sayfasında açıkladık. Kendi ekibinizle başlamak için [hastane SEO ve GEO](/blog/hastane-seo-geo-stratejisi) rehberine bakabilirsiniz.'],
        ['Kurumsal web sitesi', 'Branşlar, birimler ve diller büyüdükçe dağılmayan bir yapı kurarız. Ayrıntısı [web sitesi tasarımı](/hizmetler/web-sitesi-landing-page) sayfasındadır.'],
        ['Sosyal medya', 'Branşların paylaşım isteklerini tek takvimde toplar, hasta görseli kurallarını yayından önce kontrol ederiz. Bkz. [sosyal medya yönetimi](/hizmetler/sosyal-medya-yonetimi).'],
        ['Yurt dışı reklamı', 'Yetki belgeli hastane için ülke, dil ve branş seçerek kampanya kurarız. Hizmetin tamamı [sağlık turizmi reklam yönetimi](/hizmetler/performans-pazarlama) sayfasındadır.'],
        ['Başvuru yönlendirme', 'Yurt dışından gelen talebi uluslararası hasta birimine, dosyasıyla birlikte ulaştırırız. Altyapı için [sağlık turizmi CRM](/hizmetler/saglik-turizmi-crm-yazilimi) sayfasına bakabilirsiniz.'],
      ],
    },
    {
      id: 'kim-karar-verir',
      title: 'Hastanede kim neye karar verir?',
      intro: 'Çalışmaya başlarken bu tabloyu kurumunuzdaki isimlerle doldururuz. İşin yarıda kalmasını en çok bu önler.',
      table: {
        head: ['Birim', 'Kararı', 'Bizden aldığı'],
        rows: [
          ['Yönetim', 'Öncelikli branş, ülke ve bütçe', 'Seçenekler ve aylık özet'],
          ['Branş hekimi', 'Tıbbi bilginin doğruluğu', 'Onaya hazır metin'],
          ['Mesul müdür ve hukuk', 'Yayının kurallara uygunluğu', 'Yayın listesi ve dayanak maddeler'],
          ['Uluslararası hasta birimi', 'Karşılanabilecek dil ve kapasite', 'Yönlendirilmiş başvuru'],
          ['Bilgi işlem', 'Site erişimi ve veri güvenliği', 'Teknik iş listesi'],
        ],
      },
    },
    {
      id: 'surec',
      title: 'Çalışma nasıl ilerler?',
      steps: [
        ['Envanter çıkarırız', 'Bütün branş, hekim ve dil sayfalarını listeler; güncel, eksik ve tekrar edenleri ayırırız.'],
        ['Pilot branşları seçeriz', 'Bütün hastaneyle başlamayız. Kapasitesi ve onaylayanı hazır olan bir iki branş seçeriz.'],
        ['Onay düzenini deneriz', 'Pilot branşta metin, onay ve yayın akışını gerçek içerikle çalıştırırız.'],
        ['Diğer branşlara yayarız', 'İşleyen düzeni sırayla genişletir, takılan adımı pilotta düzeltiriz.'],
        ['Yönetime raporlarız', 'Branş bazında görünürlüğü, başvuruyu ve cevapsız kalanları aynı raporda gösteririz.'],
      ],
    },
    {
      id: 'sinirlar',
      title: 'Hangi sınırlar içinde çalışırız?',
      bullets: [
        'Türkiye’deki hastaya sponsorlu sağlık reklamı kurmayız. Yeni açılan tesisin ilk bir aylık bilgilendirme istisnasını ayrıca değerlendiririz.',
        'Yurt dışı tanıtımını Türkçe dışındaki dillerde, ayrı site veya hesapta yürütürüz.',
        'Akreditasyon, cihaz ve kapasite bilgisini belgesini görmeden yayınlamayız.',
        'Hasta sayısı, sıralama veya tedavi sonucu için garanti vermeyiz.',
      ],
      outro: 'Bu bölüm 12 Kasım 2025 tarihli tanıtım yönetmeliğine dayanır, hukuki görüş değildir. Kurum türlerinin karşılaştırması [sağlık reklam ajansı](/saglik-reklam-ajansi) sayfasındadır.',
    },
  ],
  faqTitle: 'Sık sorulan sorular',
  faq: [
    ['Hastane reklamları Türkiye’deki hastaya gösterilebilir mi?', 'Ücretli olarak hayır; Türkiye’de hastane bilgilendirme yapabilir. Yeni açılan tesisler için ilk bir aylık istisna bulunur. Sağlık turizmi yetki belgesi olan hastane, yurt dışına yönelik ayrı hesabından Türkçe dışındaki dillerde reklam verebilir.'],
    ['Hastanenin kendi pazarlama ekibi varken ajans ne ekler?', 'Kurum bilgisi ve onay ekibinizde kalır. Biz arama, içerik yapısı, yurt dışı kampanyası ve ölçüm gibi uzmanlık isteyen işleri üstleniriz. Görev paylaşımı başlangıçta yazılı hale gelir.'],
    ['Bütün branşlar aynı anda tanıtılabilir mi?', 'Teknik olarak mümkündür, ama onay ve bütçe bölündüğü için çoğu branş yarım kalır. Bu nedenle bir iki branşla başlayıp düzeni genişletmeyi öneririz.'],
    ['Hastane grubunda her şube için ayrı site gerekir mi?', 'Her zaman gerekmez. Şubelerin branşı, hekimi ve adresi farklıysa tek sitede ayrı şube sayfaları çoğu zaman yeterlidir. Kararı mevcut adresleri ve içeriği inceledikten sonra veririz.'],
    ['Sigorta şirketleri ve aracı kuruluşlar için de çalışıyor musunuz?', 'Evet. Bu kurumlar hastadan farklı bilgi arar: kapasite, belgeler, süreç ve iletişim kişisi. Onlar için ayrı bir kurumsal bilgi sayfası hazırlarız.'],
    ['Tek branşlı bir merkeziz, bu sayfa bize uygun mu?', 'Sizin için [klinik reklam ajansı](/klinik-reklam-ajansi) hizmeti daha uygundur. Diş merkezleri [diş kliniği reklam ajansı](/dis-klinigi-reklam-ajansi) sayfasına bakabilir.'],
  ],
  sourcesTitle: 'Kaynak',
  sources: [
    ['Resmî Gazete, 12 Kasım 2025, sayı 33075: Sağlık Hizmetlerinde Tanıtım ve Bilgilendirme Faaliyetleri Hakkında Yönetmelik', 'https://www.resmigazete.gov.tr/eskiler/2025/11/20251112-2.htm'],
  ],
  related: {
    title: 'Konuyu derinleştirin',
    text: 'Yurt dışından hasta kabul etmek için gereken belgeyi [sağlık turizmi yetki belgesi](/saglik-turizmi-yetki-belgesi) rehberinde, birimin nasıl kurulacağını [uluslararası hasta departmanı](/blog/uluslararasi-hasta-departmani-nasil-kurulur) rehberinde okuyabilirsiniz. İstanbul’daki hastaneler için [şehre özel reklam planını](/istanbul-saglik-turizmi-reklam-ajansi) ayrıca hazırladık. Aracı kuruluşla çalışacaksanız önce [aracı kurumların hastaneyle nasıl çalıştığını](/saglik-turizmi/araci-kurumlar) okuyun.',
  },
  cta: {
    title: 'Pilot branşı birlikte seçelim',
    text: 'Görüşmeye branş listenizi, site adresinizi ve varsa yetki belgesi bilginizi getirmeniz yeterli.',
    button: 'Strateji görüşmesi planla',
  },
};
