// /saglik-reklam-ajansi içeriğinin tek kaynağı: React sayfası ve scripts/prerender.js aynı metni buradan okur.
// Sayfa sınırı: kurumun ne yapabileceğini ve hangi hizmete gideceğini anlatır.
// Yurt dışına ücretli reklam /hizmetler/performans-pazarlama sayfasınındır.
// Mevzuat cümlelerinin dayanağı: 12.11.2025 tarihli ve 33075 sayılı Resmî Gazete, madde 5, 7 ve 8.

export const HEALTH_AD_PAGE = {
  path: '/saglik-reklam-ajansi',
  hasEnglish: true,
  serviceName: 'Sağlık Reklam Ajansı',
  serviceCategory: 'Sağlık iletişimi ve reklam',
  updated: '2026-12-23',
  title: 'Sağlık Reklam Ajansı | Doktor, Klinik, Hastane | Overseas',
  description: 'İstanbul merkezli Overseas; doktor, klinik ve hastanelerin dijital iletişimini, yurt içi bilgilendirme ile yurt dışı reklam kurallarını ayırarak yürütür.',
  h1: 'Sağlık reklam ajansı: doktor, klinik ve hastane iletişimi',
  lede: 'Sağlıkta reklam, başka sektörlerdeki gibi yapılamaz. Önce kurumunuzun neyi, kime ve hangi dilde yayınlayabileceğini netleştirir, sonra buna uygun iletişimi kurarız.',
  answer: {
    title: 'Sağlık reklam ajansı ne yapar?',
    text: 'Sağlık reklam ajansı; doktor, klinik ve hastanelerin web sitesi, arama görünürlüğü, içerik ve kampanya çalışmalarını sağlık tanıtım kurallarına göre yürütür. Türkiye’deki hastaya yönelik iş, reklam değil bilgilendirmedir. Yurt dışındaki hastaya yönelik ücretli kampanyayı yalnızca sağlık turizmi yetki belgesi olan kurumlar yapabilir. Overseas İstanbul’dadır ve asıl uzmanlığı sağlık turizmidir.',
  },
  sections: [
    {
      id: 'yetki',
      title: 'Hangi kurum ne yapabilir?',
      intro: 'Aşağıdaki özet, 12 Kasım 2025’te Resmî Gazete’de yayımlanan tanıtım yönetmeliğine dayanır.',
      table: {
        head: ['Durumunuz', 'Yapılabilen', 'Yapılamayan'],
        rows: [
          ['Hekim veya diş hekimi, yurt içi', 'Uzmanlık, unvan, çalışma yeri ve sağlık bilgisi paylaşmak; arama motorunda ve sosyal medyada ücretsiz yer almak', 'Sponsorlu gönderi, arama reklamı, fiyat ve kampanya duyurusu'],
          ['Klinik veya hastane, yurt içi', 'Adres, çalışma saatleri, uzmanlık dalları, hekim kadrosu ve sağlık bilgisi yayınlamak', 'Ücretli öne çıkma, indirim, çekiliş, hasta teşekkürünü reklam olarak kullanmak'],
          ['Yeni açılan sağlık tesisi', 'Açılıştan sonraki ilk bir ay, kurallara uygun sponsorlu bilgilendirme', 'Bir ay dolduktan sonra aynı yayını sürdürmek'],
          ['Yetki belgeli sağlık tesisi, yurt dışı', 'Ayrı bir site veya hesaptan, Türkçe dışındaki dillerde sponsorlu tanıtım', 'Türkiye’deki kişileri hedeflemek'],
          ['Yetki belgeli aracı kuruluş, yurt dışı', 'Aracılık hizmetini sponsorlu tanıtmak', 'Sağlık tesisi izlenimi vermek'],
        ],
      },
      outro: 'Bu tablo hukuki görüş değildir ve bütün koşulları içermez. Yayından önce kurumunuzun hukuk danışmanı veya mesul müdürü metni kontrol etmelidir. Hekimler için ayrıntı [doktor reklam yönetmeliği](/doktor-reklam-yonetmeligi) rehberindedir.',
    },
    {
      id: 'hizmetler',
      title: 'Size uygun çalışma hangisi?', outro: 'Klinik sahibiyseniz [klinik reklam ajansı](/klinik-reklam-ajansi) sayfası size daha yakındır. Yalnız hesap yönetimi arıyorsanız [sosyal medya yönetimi](/hizmetler/sosyal-medya-yonetimi) sayfasına geçin.',
      items: [
        ['Hekimseniz', 'Uzmanlığınızın Google’da ve yapay zekâ yanıtlarında doğru görünmesi için çalışırız. Kapsamı [doktor reklam ajansı](/doktor-reklam-ajansi) sayfasında bulabilirsiniz.'],
        ['Hastaneyseniz', 'Birden çok branşın sayfasını, hekim profilini ve dil sürümünü tek düzende toplarız. Ayrıntısı [hastane reklam ajansı](/hastane-reklam-ajansi) sayfasındadır.'],
        ['Yurt dışından hasta kabul ediyorsanız', 'Yetki belgeniz varsa hedef ülkelerde ücretli kampanya kurarız. Bu işi [sağlık turizmi reklam yönetimi](/hizmetler/performans-pazarlama) hizmetimizde yürütürüz.'],
        ['Yalnız yurt içinde çalışıyorsanız', 'Reklam yerine web sitesi, tedavi bilgisi ve organik arama üzerinde çalışırız. Site tarafını [web sitesi tasarımı](/hizmetler/web-sitesi-landing-page) hizmetimiz karşılar.'],
      ],
    },
    {
      id: 'surec',
      title: 'Sağlık iletişimi çalışması nasıl ilerler?',
      steps: [
        ['Yetki ve hedefi netleştiririz', 'Ruhsat, uzmanlık alanı ve varsa sağlık turizmi yetki belgesine bakarız. Hangi kanalın açık olduğu bu adımda belli olur.'],
        ['Yayındaki içeriği gözden geçiririz', 'Site ve hesaplardaki fiyat, kampanya, hasta yorumu ve öncesi-sonrası görsellerini listeler; riskli gördüklerimizi hukuk danışmanınızın kararına sunarız.'],
        ['Yurt içi ve yurt dışını ayırırız', 'Yurt dışı tanıtım için ayrı site veya hesap, dil ve hedef ülke ayarı kurarız. Türkiye’yi kampanya hedefinin dışında tutarız.'],
        ['Hazırlar ve onaya sunarız', 'Metni ve görseli biz hazırlarız. Tıbbi bilgiyi hekiminiz, yayını kurumunuzun sorumlusu onaylar.'],
        ['Ölçer ve raporlarız', 'Hangi sayfanın görüntülendiğini, hangisinin iletişim başlattığını ve başvurunun uygunluğunu ayrı ayrı izleriz.'],
      ],
    },
    {
      id: 'ajans-secimi',
      title: 'Medikal reklam ajansı seçerken ne sorulmalı?',
      bullets: [
        'Yurt içi ve yurt dışı yayınları nasıl ayırıyorsunuz?',
        'Yetki belgemiz yoksa hangi hizmeti vermezsiniz?',
        'Reklam hesabı, site ve ölçüm verisi kimin adına açılacak?',
        'Hasta görselinde açık rızayı ve tarih bilgisini nasıl kontrol ediyorsunuz?',
        'Yayından önce son onayı kim veriyor?',
      ],
      outro: 'Bizim cevabımız: hesaplar kurumunuzun adına açılır, yetki belgesi olmayan kuruma yurt dışı reklam kampanyası kurmayız, son onay kurumunuzdadır.',
    },
    {
      id: 'sinirlar',
      title: 'Neyi vaat etmiyoruz?',
      bullets: [
        'Reklam yasağını aşmanın yolunu satmayız; örtülü reklam da yasaktır.',
        'Ceza almayacağınıza dair garanti vermeyiz. Değerlendirmeyi il sağlık müdürlüğündeki komisyon yapar.',
        'Hasta sayısı, sıralama veya tedavi sonucu vaat etmeyiz.',
      ],
    },
  ],
  faqTitle: 'Sık sorulan sorular',
  faq: [
    ['Sağlık pazarlama ajansı ile sağlık iletişim ajansı aynı işi mi yapar?', 'Tam olarak değil. Sağlık iletişim ajansı daha çok kurumun ne söylediğiyle ilgilenir: basın, kurumsal metin ve bilgilendirme. Sağlık pazarlama ajansı başvuruya giden yolu yönetir: site, arama, reklam ve takip. Teklif alırken ada değil, yazılan işlere bakın.'],
    ['Klinikler Google’a reklam verebilir mi?', 'Türkiye’deki hastaya yönelik ücretli arama reklamı veremez; arama motorunda ücretsiz yer alabilir. Yeni açılan tesisler için ilk bir aylık bir istisna vardır. Sağlık turizmi yetki belgesi olan tesisler ise yurt dışına, Türkçe dışındaki dillerde sponsorlu tanıtım yapabilir.'],
    ['Sağlık turizmi yetki belgemiz yok, sizinle çalışabilir miyiz?', 'Evet, ama ücretli yurt dışı kampanyası olmadan. Web sitesi, tedavi bilgisi, hekim profili ve organik arama üzerinde çalışabiliriz.'],
    ['Sosyal medyada öncesi ve sonrası fotoğraf paylaşılabilir mi?', 'Koşulları vardır: hastanın açık rızası, aynı çekim koşulları ve tarih bilgisi gerekir, görsel üzerinde düzeltme yapılamaz ve paylaşım yoruma kapatılır. Yurt içinde bu görseller ücretli olarak öne çıkarılamaz. Ayrıntı için [öncesi-sonrası fotoğraf rehberine](/blog/doktor-oncesi-sonrasi-fotograf) bakın.'],
    ['Kurallara uyulmazsa ajans mı, kurum mu sorumlu olur?', 'Yönetmelik, aykırı tanıtımı yapanı ve paylaşanı aynı derecede sorumlu tutar. Görselin başkası tarafından paylaşılması da sağlık tesisinin sorumluluğunu kaldırmaz. Bu yüzden son onay adımını atlamayız.'],
    ['Bu sayfanın sağlık turizmi reklam ajansı hizmetinden farkı nedir?', 'Bu sayfa, sağlık alanındaki bir kurumun hangi iletişimi yapabileceğini ve hangi hizmete ihtiyacı olduğunu anlatır. Yurt dışından hasta almak isteyen kurumlar için [sağlık turizmi reklam ajansı](/) sayfamızdan başlayın. Yurt dışındaki hastaya yönelik ücretli kampanyaların kapsamı [sağlık turizmi reklam yönetimi](/hizmetler/performans-pazarlama) sayfasındadır.'],
  ],
  sourcesTitle: 'Kaynak',
  sources: [
    ['Resmî Gazete, 12 Kasım 2025, sayı 33075: Sağlık Hizmetlerinde Tanıtım ve Bilgilendirme Faaliyetleri Hakkında Yönetmelik', 'https://www.resmigazete.gov.tr/eskiler/2025/11/20251112-2.htm'],
  ],
  related: {
    title: 'Konuyu derinleştirin',
    text: 'Yurt dışına yönelik tanıtımın kurallarını [sağlık turizmi reklam mevzuatı](/blog/saglik-turizmi-reklam-mevzuati-2026) rehberinde okuyabilirsiniz. Şehirdeki rekabeti ve ofisimizi [İstanbul sağlık turizmi reklam ajansı](/istanbul-saglik-turizmi-reklam-ajansi) sayfasında anlattık. Hangi kuralın yürürlükte olduğunu [2026 sağlık turizmi mevzuatı](/blog/saglik-bakanligi-saglik-turizmi-mevzuati-2026), hasta hakları ve kayıt tarafını [sağlık turizmi hukuku](/saglik-turizmi-hukuku) rehberinde bulabilirsiniz. Teklif topluyorsanız [ajans fiyatları](/blog/saglik-turizmi-reklam-ajansi-fiyatlari) rehberi iki teklifi nasıl karşılaştıracağınızı anlatır.',
  },
  cta: {
    title: 'Kurumunuz için hangi iletişim mümkün, birlikte bakalım',
    text: 'Görüşmeye site adresinizi, kurum türünüzü ve varsa yetki belgesi bilginizi getirmeniz yeterli.',
    button: 'Strateji görüşmesi planla',
  },
};
