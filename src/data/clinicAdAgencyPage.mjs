// /klinik-reklam-ajansi içeriğinin tek kaynağı: React sayfası ve scripts/prerender.js aynı metni buradan okur.
// Mevzuat cümlelerinin dayanağı: 12.11.2025 tarihli ve 33075 sayılı Resmî Gazete, madde 5, 7 ve 8.

export const CLINIC_AD_PAGE = {
  path: '/klinik-reklam-ajansi',
  hasEnglish: true,
  serviceName: 'Klinik Reklam Ajansı',
  serviceCategory: 'Klinik dijital pazarlama',
  updated: '2026-12-23',
  title: 'Klinik Reklam Ajansı | Klinik Dijital Pazarlama | Overseas',
  description: 'Klinik, poliklinik ve tıp merkezleri için web sitesi, organik arama ve başvuru takibi; sağlık turizmi yetki belgesi olan kliniklere yurt dışı reklam yönetimi.',
  h1: 'Klinik reklam ajansı: yetkili kliniklerde dijital pazarlama',
  lede: 'Poliklinik, tıp merkezi ve butik kliniklerin internette doğru bulunmasını ve gelen başvurunun kaybolmamasını sağlarız. Ücretli reklamı yalnızca kuralların izin verdiği yerde kullanırız.',
  answer: {
    title: 'Klinik reklam ajansı ne yapar?',
    text: 'Klinik reklam ajansı; kliniğin web sitesini, Google’daki görünürlüğünü, sosyal medya içeriğini ve başvuru takibini yürütür. Türkiye’deki hastaya yönelik çalışma bilgilendirmeyle sınırlıdır, ücretli öne çıkarma yapılmaz. Sağlık turizmi yetki belgesi olan klinik için hedef ülkelerde Google ve Meta kampanyası da kurulabilir. Overseas bu hizmeti İstanbul’dan verir.',
  },
  sections: [
    {
      id: 'iki-ayri-is',
      title: 'Yurt içi ve yurt dışı neden iki ayrı iş?',
      intro: 'Aynı klinik iki kitleye farklı kurallarla seslenir. Bu iki çalışmayı aynı hesapta karıştırmayız.',
      table: {
        head: ['Konu', 'Türkiye’deki hasta', 'Yurt dışındaki hasta (yetki belgesiyle)'],
        rows: [
          ['Ücretli reklam', 'Yapılmaz; yeni açılan tesis için ilk bir aylık istisna vardır', 'Türkçe dışındaki dillerde yapılabilir, Türkiye hedeflenmez'],
          ['Site ve hesap', 'Kliniğin Türkçe sitesi ve hesapları', 'Yurt dışına yönelik ayrı site veya hesap'],
          ['Fiyat ve kampanya', 'Yayınlanmaz', 'Yetkili tesis duyurabilir'],
          ['Hasta yorumu', 'Reklam amacıyla paylaşılmaz', 'Hastanın belgelenmiş açık rızasıyla kullanılabilir'],
          ['Zorunlu bilgi', 'Güncelleme tarihi ve site editörüne ulaşma bilgisi', 'Ayrıca yetki belgesi ve HealthTürkiye logosu'],
        ],
      },
      outro: 'Özet, 12 Kasım 2025 tarihli tanıtım yönetmeliğine dayanır ve hukuki görüş değildir. Hangi kurumun ne yapabildiğini [sağlık reklam ajansı](/saglik-reklam-ajansi) sayfasında karşılaştırdık.',
    },
    {
      id: 'kapsam',
      title: 'Klinik dijital pazarlama hizmetinin kapsamı',
      items: [
        ['Klinik web sitesi', 'Tedavileri, hekim kadrosunu, adresi ve çalışma saatlerini güncel tutan, telefonda rahat okunan bir site kurarız. Yaklaşımımız [web sitesi tasarımı](/hizmetler/web-sitesi-landing-page) sayfasındadır.'],
        ['Organik arama', 'Hastanın semptom, tedavi ve konum aramalarına cevap veren sayfalar hazırlarız. Google İşletme Profili bilgisini siteyle aynı tutarız.'],
        ['Sosyal medya içeriği', 'Sağlık bilgisini sade anlatan içerik planı çıkarırız. Hasta görselinde rıza, tarih ve yoruma kapatma koşullarını yayından önce kontrol ederiz.'],
        ['Başvuru takibi', 'Form, telefon ve WhatsApp başvurularını tek yerde toplarız. Böylece hangi başvurunun cevapsız kaldığı görünür. Altyapıyı [sağlık turizmi CRM](/hizmetler/saglik-turizmi-crm-yazilimi) sayfasında anlattık.'],
        ['Yurt dışı kampanyası', 'Yetki belgenizi gördükten sonra hedef ülke ve dilde kampanya kurarız. Ayrıntısı [sağlık turizmi reklam yönetimi](/hizmetler/performans-pazarlama) hizmetindedir.'],
      ],
    },
    {
      id: 'surec',
      title: 'Çalışmaya nasıl başlanır?',
      steps: [
        ['Kliniği tanırız', 'Branşlarınızı, kapasitenizi, ruhsat ve yetki bilginizi öğreniriz. Başvuruyu kimin, hangi dilde karşıladığını sorarız.'],
        ['Mevcut durumu çıkarırız', 'Sitenin dizin durumunu, eksik sayfaları ve cevapsız kalan başvuruları listeleriz.'],
        ['İlk üç işi seçeriz', 'Her şeye aynı anda başlamayız. Kliniğe en yakın faydayı sağlayacak üç işi birlikte belirleriz.'],
        ['Hazırlar, onayınızla yayınlarız', 'Tıbbi metni hekiminiz, yayını mesul müdürünüz veya yetkilendirdiğiniz kişi onaylar.'],
        ['Aylık değerlendiririz', 'Hangi sayfanın başvuru getirdiğini ve başvuruların nerede kaybolduğunu gösterir, sonraki işi buna göre seçeriz.'],
      ],
    },
    {
      id: 'olcum',
      title: 'Kliniğin sonucu nasıl ölçülür?',
      table: {
        head: ['Ne ölçülür', 'Nereden okunur', 'Ne işe yarar'],
        rows: [
          ['Aramada görünme', 'Search Console', 'Hangi tedavi sayfasının bulunduğunu gösterir'],
          ['İletişim başlatma', 'Form, telefon ve WhatsApp kayıtları', 'Hangi sayfanın başvuru getirdiğini gösterir'],
          ['İlk cevap süresi', 'CRM kaydı', 'Başvurunun bekleyip beklemediğini gösterir'],
          ['Randevuya dönüşme', 'Kliniğin randevu kaydı', 'Başvurunun doğru hastadan gelip gelmediğini gösterir'],
        ],
      },
      outro: 'Son iki satır için kliniğin kayıt tutması gerekir. Hasta sağlık bilgisi pazarlama raporuna girmez.',
    },
    {
      id: 'sinirlar',
      title: 'Neyi yapmıyoruz?',
      bullets: [
        'Türkiye’deki hastaya sponsorlu sağlık reklamı kurmayız.',
        'İzin vermemiş kişilere toplu mesaj veya tanıtım araması yapmayız.',
        'Hasta sayısı, sıralama veya tedavi sonucu için garanti vermeyiz.',
      ],
    },
  ],
  faqTitle: 'Sık sorulan sorular',
  faq: [
    ['Klinik pazarlama ile klinik reklamı aynı şey mi?', 'Hayır. Reklam, pazarlamanın yalnız ücretli kısmıdır. Klinik pazarlama; siteyi, Google kaydını, bilgilendirici içeriği ve başvuru takibini de kapsar. Türkiye’deki hasta için bu ücretsiz kanallar kullanılır.'], ['Poliklinik reklam ajansı ayrı bir hizmet mi?', 'Kurallar klinikle aynıdır, düzen biraz farklıdır. Poliklinikte birden çok branş olduğu için önce hangi branşın öne çıkacağı seçilir. Her branşın sayfası, hekimi ve başvuru sorumlusu ayrı yazılır.'],
    ['Klinik Instagram’da sponsorlu gönderi çıkabilir mi?', 'Türkiye’deki kişileri hedefleyerek çıkamaz. Yeni açılan tesisler için ilk bir aylık istisna bulunur. Yetki belgeli klinik, yurt dışına yönelik ayrı hesabından Türkçe dışındaki dillerde sponsorlu içerik yayınlayabilir ve otomatik hedef kitleyi kapatmak zorundadır.'],
    ['Google Haritalar’da görünmek reklam sayılır mı?', 'Yönetmelik, ücretli ve öne çıkmaya yönelik olmamak şartıyla arama motorlarında kayıt yaptırılmasına izin verir. Profildeki bilgilerin de tanıtım kurallarına uyması gerekir.'],
    ['Küçük bir klinik nereden başlamalı?', 'Önce adres, saat, hekim ve tedavi bilgisini sitede ve Google’da doğru hale getirmek gerekir. Ardından gelen başvuruların cevapsız kalmadığından emin olunur. Bu ikisi tamamlanmadan yeni içerik üretmek çoğu zaman erken olur.'],
    ['Diş veya saç ekimi kliniğiyiz, ayrı bir sayfanız var mı?', 'Evet. Branşa özel yaklaşımı [diş kliniği reklam ajansı](/dis-klinigi-reklam-ajansi) ve [saç ekimi reklam ajansı](/sac-ekimi-reklam-ajansi) sayfalarında bulabilirsiniz.'],
    ['Hastaneler için de aynı hizmet mi geçerli?', 'Temel kurallar aynıdır, iş farklıdır. Hastanede birden çok branşın, onay sürecinin ve dil sürümünün birlikte yönetilmesi gerekir. Bunun için [hastane reklam ajansı](/hastane-reklam-ajansi) sayfasına bakın.'],
  ],
  sourcesTitle: 'Kaynak',
  sources: [
    ['Resmî Gazete, 12 Kasım 2025, sayı 33075: Sağlık Hizmetlerinde Tanıtım ve Bilgilendirme Faaliyetleri Hakkında Yönetmelik', 'https://www.resmigazete.gov.tr/eskiler/2025/11/20251112-2.htm'],
  ],
  related: {
    title: 'Konuyu derinleştirin',
    text: 'Yurt dışına yönelik tanıtımın kurallarını [sağlık turizmi reklam mevzuatı](/blog/saglik-turizmi-reklam-mevzuati-2026) rehberinde okuyabilirsiniz. Kliniğiniz İstanbul’daysa [İstanbul’daki klinikler için çalışmamıza](/istanbul-saglik-turizmi-reklam-ajansi) bakın.',
  },
  cta: {
    title: 'Kliniğinizin ilk üç işini birlikte seçelim',
    text: 'Görüşmeye site adresinizi, branşlarınızı ve varsa yetki belgesi bilginizi getirmeniz yeterli.',
    button: 'Strateji görüşmesi planla',
  },
};
