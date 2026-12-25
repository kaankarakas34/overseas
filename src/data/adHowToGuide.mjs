// /saglik-turizmi-reklami-nasil-verilir rehberinin tek kaynağı: React sayfası ve scripts/prerender.js buradan okur.
// "Nasıl verilir" ve "nasıl yapılır" sorularının tek sahibi bu sayfadır; hizmet anlatımı /hizmetler/performans-pazarlama sayfasınındır.
// Mevzuat cümlelerinin dayanağı: 12.11.2025 tarihli ve 33075 sayılı Resmî Gazete'deki yönetmelik, madde 5, 7 ve 8.

export const AD_HOWTO_PAGE = {
  path: '/saglik-turizmi-reklami-nasil-verilir',
  guide: true,
  serviceName: 'Sağlık turizmi reklamı verme',
  serviceCategory: 'Rehber',
  updated: '2026-12-24',
  title: 'Sağlık Turizmi Reklamı Nasıl Verilir? Adım Adım Rehber',
  description: 'Sağlık turizmi reklamı nasıl yapılır? Yetki kontrolü, ülke seçimi, Google Ads ve Meta kurulumu, eşleme türleri, form soruları ve ölçüm adımları.',
  h1: 'Sağlık turizmi reklamı nasıl verilir?',
  lede: 'Yurt dışından hasta kabul eden klinik ve hastaneler için uygulama rehberi. Reklamı kendiniz de yönetseniz, ajansla da çalışsanız aynı sırayı izleyebilirsiniz.',
  answer: {
    title: 'Kısa cevap',
    text: 'Sağlık turizmi reklamı, uluslararası sağlık turizmi yetkisi olan sağlık tesisi veya aracı kuruluş tarafından, Türkçe dışındaki bir dilde ve Türkiye hedeflenmeden verilir. Önce yetki ve ülke kuralları kontrol edilir. Sonra tek ülke ve tek tedavi seçilir, açılış sayfası ve ölçüm kurulur, küçük bütçeyle yayına çıkılır. Bütçe, başvuru sayısına değil nitelikli başvuruya bakılarak artırılır.',
  },
  sections: [
    {
      id: 'sartlar',
      title: 'Sağlık turizmi reklam verme şartları',
      intro: 'Kampanya açmadan önce aşağıdaki satırların hepsi tamam olmalıdır. Biri eksikse bütçe harcamak yerine önce onu çözün.',
      table: {
        head: ['Kontrol', 'Hazır sayılması için'],
        rows: [
          ['Yetki', 'Sağlık tesisinin veya aracı kuruluşun uluslararası sağlık turizmi yetki belgesi geçerli'],
          ['Hesap ve site', 'Yurt dışı tanıtımı için ayrı hesap ve site kullanılıyor'],
          ['Dil', 'Reklam ve açılan sayfa Türkçe dışında, hedef ülkenin dilinde'],
          ['Konum', 'Türkiye hedeflenmiyor ve hariç tutulan konumlara eklenmiş'],
          ['Hedef ülke', 'O ülkenin sağlık reklamı kuralları okunmuş'],
          ['Platform', 'Google veya Meta’nın sağlık politikası ve istenen onaylar kontrol edilmiş'],
          ['Metin', 'Tedavi sonucu vaadi, üstünlük iddiası ve hasta teşekkürü yok'],
        ],
      },
      outro: 'Belge sürecini [sağlık turizmi yetki belgesi](/saglik-turizmi-yetki-belgesi), kuralların ayrıntısını [sağlık turizmi reklam mevzuatı](/blog/saglik-turizmi-reklam-mevzuati-2026) rehberinde anlattık. Bu tablo genel bilgidir; emin olmadığınız metni hukuk danışmanınıza gösterin.',
    },
    {
      id: 'strateji',
      title: 'Sağlık turizmi reklam stratejisi nasıl planlanır?',
      intro: 'Sağlık turizminde reklam yapmak kampanya panelinden önce, bir sayfalık planla başlar.',
      steps: [
        ['Tek ülke ve tek tedavi seçin', 'Birden çok ülkeyi aynı kampanyaya koyarsanız dil, saat ve maliyet farkı birbirine karışır. Ekibinizin konuşabildiği dili ve en iyi anlattığınız tedaviyi seçin.'],
        ['Hastanın sorusunu yazın', 'Fiyatı mı, kaç gün kalacağını mı, işlemi kimin yapacağını mı merak ediyor? Reklam metni ve sayfa bu soruya cevap vermelidir.'],
        ['Açılış sayfasını hazırlayın', 'Reklamdaki tedaviyi, hekimi, tesisi, süreci ve iletişim yolunu tek sayfada toplayın. Genel ana sayfaya göndermeyin.'],
        ['Ölçümü kurun', 'Form, WhatsApp ve telefon başvurusunu ayrı ayrı sayın. Kendi deneme başvurunuzu gönderip kayda düştüğünü görün.'],
        ['Cevap düzenini belirleyin', 'Hangi dilde kimin cevap vereceğini ve mesai dışında ne olacağını yazın. Cevap verecek kimse yoksa reklamı açmayın.'],
        ['Küçük bütçeyle başlayın', 'İlk dönemin amacı hasta sayısı değil, hangi arama ve görselin işe yaradığını öğrenmektir.'],
      ],
    },
    {
      id: 'platform',
      title: 'Google Ads mi, Meta Ads mi?',
      intro: 'Hedef dilde tedaviniz aranıyorsa sağlık turizmi Google Ads kampanyası daha anlaşılır bir başlangıçtır, çünkü kişi ihtiyacını kendisi yazmıştır. Aranmıyor ya da hekimi tanıtmak gerekiyorsa sağlık turizmi Meta Ads tarafı öne çıkar.',
      table: {
        head: ['Soru', 'Google Ads', 'Meta Ads'],
        rows: [
          ['Kişi ne yapıyor?', 'Arıyor', 'Akışta geziniyor'],
          ['Ne hazırlamalısınız?', 'Arama terimleri, metin, açılış sayfası', 'Kısa video, görsel, form veya WhatsApp akışı'],
          ['En sık sorun', 'İlgisiz aramalara bütçe gitmesi', 'Çok form, az ulaşılabilen kişi'],
          ['İlk bakılacak yer', 'Arama terimleri raporu', 'Başvuruların kaçına ulaşıldığı'],
        ],
      },
      outro: 'İkisini ilk günden birlikte açmak zorunda değilsiniz. Bütçe küçükse bir platformla öğrenip diğerini sonra ekleyin.',
    },
    {
      id: 'google-ads',
      title: 'Google Ads kampanyası nasıl kurulur?',
      intro: '“Hair” veya “dentist” gibi tek kelimeler bilgi arayanı, iş arayanı ve öğrenciyi de getirir. Tedaviyi ve yeri birlikte anlatan aramalarla başlayın: “hair transplant in Istanbul” veya “dental implants Turkey” gibi.',
      table: {
        head: ['Eşleme türü', 'Yazımı', 'Ne yapar?', 'Ne zaman kullanılır?'],
        rows: [
          ['Tam', '[dental implants turkey]', 'Aynı anlama gelen aramalarda çıkar', 'Başlangıçta, bütçe darsa'],
          ['Sıralı', '"hair transplant in istanbul"', 'Bu anlamı içeren daha uzun aramalarda da çıkar', 'Yeni arama terimi bulmak için'],
          ['Geniş', 'hair transplant turkey', 'İlgili gördüğü çok sayıda aramada çıkar', 'Dönüşüm ölçümü oturduktan sonra'],
          ['Negatif', 'jobs, salary, course', 'Bu kelimeyi içeren aramalarda reklamı göstermez', 'İlk günden itibaren'],
        ],
      },
      outro: 'İlk hafta arama terimleri raporuna sık bakın ve ilgisiz kelimeleri negatif listeye ekleyin. Listeyi körlemesine kopyalamayın: “cost” kelimesini dışlarsanız karar aşamasındaki kişiyi de kaybedebilirsiniz. Ayrıntılar [anahtar kelime ve negatif kelime rehberindedir](/blog/saglik-turizmi-google-ads-anahtar-kelime-secimi). Adım adım kurulum için [sağlık turizmi için Google Ads](/blog/saglik-turizmi-icin-google-ads-nasil-yapilir) yazısına bakın.',
    },
    {
      id: 'meta-ads',
      title: 'Meta’da sağlık turizmi reklamı nasıl yapılır?',
      image: { name: 'aesthetic_case_visual', width: 1200, height: 896, alt: 'Estetik klinik ekibi dijital masada tedavi planı üzerinde çalışıyor', caption: 'Hekimi ve süreci gösteren görseller, yalnız sonucu gösterenlerden daha çok bilgi verir.' },
      items: [
        ['Hedefleme', 'Ülke, dil ve yaş aralığıyla başlayın. Kişinin bir hastalığı veya kusuru olduğunu ima eden cümle kullanmayın; bu tür metinler reddedilebilir.'],
        ['Görsel ve video', 'Hekimin bir soruyu cevapladığı kısa video iyi bir başlangıçtır. Hasta görüntüsünü yalnız yazılı izinle ve ilgili kurallar uygunsa kullanın.'],
        ['Hasta listesi yüklemeyin', 'Eski hasta telefonlarını veya e-postalarını benzer kitle oluşturmak için reklam platformuna yüklemek sağlık verisi açısından ciddi risktir. Hukuki görüş ve açık rıza olmadan yapmayın.'],
        ['Form veya WhatsApp', 'Form daha düzenli kayıt verir, WhatsApp konuşmayı hızlı başlatır. Hangisini seçerseniz seçin, başvurunun kaynağını kaydedin.'],
      ],
      outro: 'Instagram tarafının ayrıntıları için [Instagram reklamları nasıl verilir](/blog/saglik-turizmi-icin-instagram-reklamlari-nasil-verilir) yazısını okuyabilirsiniz.',
    },
    {
      id: 'form',
      title: 'Başvuru formunda ne sorulmalı?',
      intro: 'Form, tıbbi değerlendirme yeri değildir. Kişiye ulaşmanıza yetecek kadar bilgi isteyin.',
      bullets: [
        'Ad, telefon veya WhatsApp numarası ve ülke.',
        'İlgilendiği tedavi.',
        'Hangi dilde ve günün hangi saatinde aranmak istediği.',
        'Aydınlatma metni ve gerekli onay kutuları.',
        'Röntgen, fotoğraf ve hastalık geçmişini ilk formda istemeyin; bunları sağlık ekibi güvenli bir yoldan alsın.',
      ],
    },
    {
      id: 'butce-olcum',
      title: 'Bütçe, CRM ve dönüşüm ölçümü',
      intro: 'Tek bir doğru sağlık turizmi reklam bütçesi yoktur. Kapasitenizden geriye doğru hesaplayın: kaç hasta kabul edebilirsiniz, bunun için kaç nitelikli başvuru gerekir, bir başvuruya ne kadar ödeyebilirsiniz?',
      table: {
        head: ['Ölçü', 'Nasıl hesaplanır?', 'Ne anlatır?'],
        rows: [
          ['Başvuru maliyeti', 'Reklam harcaması ÷ başvuru sayısı', 'Reklamın ilgi çekip çekmediğini'],
          ['Ulaşma oranı', 'Ulaşılan kişi ÷ başvuru sayısı', 'Formun ve cevap düzeninin durumunu'],
          ['Nitelikli başvuru maliyeti', 'Reklam harcaması ÷ nitelikli başvuru', 'Bütçenin doğru kişilere gidip gitmediğini'],
          ['Hasta başına medya maliyeti', 'Reklam harcaması ÷ tedavi olan hasta', 'Reklamın iş sonucunu'],
        ],
      },
      outro: 'Bu tabloyu doldurabilmek için her başvurunun kaynağı ve son durumu tek kayıtta durmalıdır. Bunu bir [sağlık turizmi CRM yazılımı](/hizmetler/saglik-turizmi-crm-yazilimi) ile yapabilirsiniz; başlangıçta düzenli tutulan bir tablo da iş görür. Hesaplama örnekleri [reklam bütçesi rehberinde](/blog/saglik-turizmi-reklam-butcesi-nasil-belirlenir).',
    },
    {
      id: 'neden-calismiyor',
      title: 'Sağlık turizmi reklamları neden çalışmıyor?',
      intro: 'Sorunu reklam panelinde aramadan önce başvurunun nerede durduğuna bakın.',
      table: {
        head: ['Gördüğünüz', 'Olası neden', 'İlk yapılacak'],
        rows: [
          ['Reklam gösterilmiyor', 'Onay, politika veya bütçe sorunu', 'Reklam durumunu ve hesap uyarılarını okuyun'],
          ['Tıklama var, başvuru yok', 'Sayfa reklamdaki sorunun cevabını vermiyor', 'Sayfayı telefondan, hedef dilde baştan sona deneyin'],
          ['Başvuru var, ulaşılamıyor', 'Yanlış saat, geç cevap veya özensiz form', 'Aranma saati sorusunu ekleyin, ilk mesajı yazılı gönderin'],
          ['Görüşme var, hasta yok', 'Fiyat, güven veya takip sorunu', 'Kaybedilen başvuruların nedenini tek tek yazın'],
        ],
      },
    },
  ],
  faqTitle: 'Sık sorulan sorular',
  faq: [
    ['Yetki belgesi olmadan sağlık turizmi reklamı verilebilir mi?', 'Yönetmelik yurt dışına yönelik sponsorlu tanıtımı yetkili sağlık tesisi ve aracı kuruluşlar için mümkün kılar. Belgeniz yoksa önce belge sürecini tamamlayın.'],
    ['Türkiye’de yaşayan yabancılara reklam gösterebilir miyim?', 'Yurt dışı tanıtım istisnası Türkiye’yi hedeflemeyen tanıtım içindir. Dil farklı olsa da Türkiye konumunu hedeflemeyin ve bu konuda hukuki görüş alın.'],
    ['Reklam ne kadar sürede sonuç verir?', 'İlk tıklamalar reklam onaylanınca gelir. Hangi başvurunun hastaya dönüştüğünü görmek ise tedavinin karar süresine bağlıdır. Bu yüzden ilk ay hasta sayısına değil, nitelikli başvuruya bakın.'],
    ['Reklamı kendim mi yönetmeliyim, ajansla mı çalışmalıyım?', 'Hedef dili bilen, rapora her hafta bakabilecek bir çalışanınız varsa küçük bir kampanyayı kendiniz yürütebilirsiniz. Birden çok ülke veya platform varsa ajans işi kolaylaştırır. Her iki durumda da hesaplar kurumunuzun adına açılmalıdır.'],
  ],
  sourcesTitle: 'Kaynaklar',
  sources: [
    ['Resmî Gazete, 12 Kasım 2025, sayı 33075: Sağlık hizmetlerinde tanıtım ve bilgilendirme yönetmeliği', 'https://www.resmigazete.gov.tr/eskiler/2025/11/20251112-2.htm'],
    ['Google Ads: Sağlık ve ilaç politikası', 'https://support.google.com/adspolicy/answer/176031'],
  ],
  related: {
    title: 'Uygulamayı bize bırakmak isterseniz',
    text: 'Bütün reklam platformları için [sağlık turizmi reklam yönetimi](/hizmetler/performans-pazarlama), yalnız arama için [Google Ads yönetimi](/saglik-turizmi-google-ads), yalnız Instagram ve Facebook için [Meta reklamları](/saglik-turizmi-meta-reklamlari) sayfasına bakabilirsiniz.',
  },
  cta: {
    title: 'İlk kampanyanızı birlikte planlayalım',
    text: 'Görüşmeye hedef ülkenizi, öncelikli tedavinizi ve varsa mevcut reklam raporunuzu getirmeniz yeterli.',
    button: 'Strateji görüşmesi planla',
  },
};
