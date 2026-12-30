// DENETIM-05 ikinci partisi: Ankara, Bursa, İzmir (iki sayfa), Antalya klinik-acenta seçimi ve fiyat listesi rehberleri; healthTourismGuides.mjs listesi üzerinden yayınlanır.
// Konu ayrımı: şehir ajans sayfaları (…-reklam-ajansi) bizim hizmetimizi anlatır; buradakiler kliniğin kendi başına kullanacağı rehberdir.
// Antalya'daki acentaların belge kontrolü /antalya-saglik-turizmi/acentalari, diş teklifinin içeriği /saglik-turizmi/dis-fiyatlari sayfasınındır.
// Dayanak: Bakanlık tesis listeleri (25.12.2026 tarihli listeler, 27.12.2026 sayımı), DHMİ Kasım 2026 tablosu, 26.04.2025 tarihli ve 32882 sayılı yönetmelik,
// 12.11.2025 tarihli ve 33075 sayılı tanıtım yönetmeliği, HealthTürkiye acente sayfası. Hasta sayısı veya uçuş hattı iddiası yazılmaz.

const REGULATION = 'https://www.resmigazete.gov.tr/eskiler/2025/04/20250426-2.htm';
const PROMOTION = 'https://www.resmigazete.gov.tr/eskiler/2025/11/20251112-2.htm';
const FACILITIES = 'https://shgmturizmdb.saglik.gov.tr/TR-76664/yetkili-saglik-tesisleri.html';
const AGENCIES = 'https://healthturkiye.gov.tr/tr/agency';
const DHMI = 'https://www.dhmi.gov.tr/Sayfalar/Istatistikler.aspx';

const ANKARA = '/ankara-saglik-turizmi';
const BURSA = '/bursa-saglik-turizmi';
const IZMIR_AGENTS = '/izmir-saglik-turizmi/acentalari';
const IZMIR_MARKETING = '/izmir-saglik-turizmi/pazarlama';
const PRICE_LIST = '/saglik-turizmi-fiyat-listesi';
const ANTALYA_CHOICE = '/antalya-saglik-turizmi/acenta-klinik';

const UNIT = '/blog/uluslararasi-hasta-departmani-nasil-kurulur';
const TARGET = '/blog/uluslararasi-seo-hedef-ulke-secimi';
const PARTNERS = '/saglik-turizmi/araci-kurumlar';
const AGENTS_WORK = '/saglik-turizmi/acentalari';
const COMPANIES = '/saglik-turizmi/firmalari';
const CERTIFICATE = '/saglik-turizmi-yetki-belgesi';
const RULES = '/blog/saglik-turizmi-reklam-mevzuati-2026';
const DENTAL_PRICES = '/saglik-turizmi/dis-fiyatlari';
const BUDGET = '/blog/saglik-turizmi-reklam-butcesi-nasil-belirlenir';
const LANDING = '/blog/saglik-turizmi-landing-page-nasil-olmali';
const WHATSAPP = '/blog/saglik-turizmi-whatsapp-otomasyonu';
const ANKARA_AGENCY = '/ankara-saglik-turizmi-reklam-ajansi';
const IZMIR_AGENCY = '/izmir-saglik-turizmi-reklam-ajansi';
const ANTALYA_AGENCY = '/antalya-saglik-turizmi-reklam-ajansi';
const ANTALYA_AGENTS = '/antalya-saglik-turizmi/acentalari';
const DIGITAL = '/saglik-turizmi-dijital-pazarlama';

const TR = { guide: true, hasEnglish: true, lang: 'tr', serviceCategory: 'Rehber', updated: '2026-12-27', faqTitle: 'Sık sorulan sorular', sourcesTitle: 'Kaynaklar' };
const EN = { guide: true, hasEnglish: true, lang: 'en', serviceCategory: 'Guide', updated: '2026-12-27', faqTitle: 'Frequently asked questions', sourcesTitle: 'Sources' };

const REG_TR = ['Resmî Gazete 32882: Uluslararası Sağlık Turizmi ve Turistin Sağlığı Hakkında Yönetmelik', REGULATION];
const REG_EN = ['Official Gazette 32882: Regulation on International Health Tourism (Turkish)', REGULATION];
const PRO_TR = ['Resmî Gazete 33075: sağlıkta tanıtım ve bilgilendirme yönetmeliği, madde 8', PROMOTION];
const PRO_EN = ['Official Gazette 33075: regulation on health promotion, article 8 (Turkish)', PROMOTION];
const FAC_TR = ['Sağlık Bakanlığı: yetkili sağlık tesisleri listeleri', FACILITIES];
const FAC_EN = ['Ministry of Health: lists of authorised facilities (Turkish)', FACILITIES];
const AG_TR = ['HealthTürkiye: yetkili acenteler', AGENCIES];
const AG_EN = ['HealthTürkiye: authorised agencies (Turkish)', AGENCIES];
const DH_TR = ['DHMİ havalimanı yolcu istatistikleri', DHMI];
const DH_EN = ['DHMİ airport passenger statistics (Turkish)', DHMI];

const ANKARA_GUIDE = {
  path: ANKARA,
  tr: {
    ...TR,
    serviceName: 'Ankara sağlık turizmi rehberi',
    title: 'Ankara Sağlık Turizmi Rehberi: Hastaneler İçin',
    description: 'Ankara sağlık turizmi: 334 yetkili tesis, 52 hastane. Yabancı hastayı doğru bölüme ulaştırma, aktarmalı yolculuk ve refakatçi planı rehberi.',
    h1: 'Ankara sağlık turizmi rehberi',
    lede: 'Ankara’nın gücü hastaneleridir. Zorluğu da aynı yerdedir: yabancı hasta, büyük bir kurumda kiminle konuşacağını bilemez.',
    answer: {
      title: 'Kısa cevap',
      text: 'Ankara’da Bakanlık listelerine göre 334 yetkili sağlık tesisi var ve bunların 52’si hastane. Şehirde sağlık turizmi yapmak isteyen kurum önce tek bir bölüm, tek bir iletişim kişisi ve aktarmalı yolculuğu da kapsayan yazılı bir geliş planı hazırlamalıdır. Reklam bundan sonra gelir.',
    },
    sections: [
      {
        id: 'rakamlar',
        title: 'Ankara’nın rakamları ne söylüyor?',
        table: {
          head: ['Gösterge', 'Rakam', 'Kurum için anlamı'],
          rows: [
            ['Yetkili sağlık tesisi', '334', 'Rekabet İstanbul ve Antalya’dan az'],
            ['Hastane', '52', 'Bölüm ve onay düzeni belirleyici olur'],
            ['Muayenehane', '179', 'Hekim adıyla aranan hasta da vardır'],
            ['Esenboğa dış hat yolcusu, Ocak–Kasım 2026', 'Yaklaşık 3,7 milyon', 'Hastanın bir bölümü aktarmayla gelir'],
          ],
        },
        outro: 'Tesisler Bakanlık listelerinden 27 Aralık 2026’da sayıldı. Yolcu sayısı DHMİ’nin kesin olmayan verisidir ve hasta sayısını göstermez.',
      },
      {
        id: 'bolum',
        title: 'Yabancı hasta büyük hastanede nasıl kaybolmaz?',
        steps: [
          ['Tek numara verin', 'Genel santral yerine yabancı hasta biriminin hattını yazın.'],
          ['Tek isim söyleyin', 'Hastanın bütün sorularını takip edecek kişinin adı ilk mesajda geçsin.'],
          ['Bölümü siz bulun', 'Hastadan “hangi bölüm?” diye sormasını beklemeyin. Şikâyetini yazsın, yönlendirmeyi ekip yapsın.'],
          ['Cevap süresini bölümle anlaşın', 'Belge hekime gittikten sonra kaç günde dönüleceği yazılı olsun.'],
          ['Randevu gününü tek sayfaya indirin', 'Kapı, kat, saat, tercüman ve ödeme bilgisi aynı kâğıtta dursun.'],
        ],
        outro: `Birimin kurulumunu ve personel şartlarını [uluslararası hasta departmanı](${UNIT}) rehberinde anlattık.`,
      },
      {
        id: 'yolculuk',
        title: 'Aktarmalı gelen hasta için plan nasıl yapılır?',
        items: [
          ['Uçuş', 'Doğrudan uçuş olup olmadığını randevu vermeden önce birlikte kontrol edin. Uçuşlar mevsime göre değişir.'],
          ['Aktarma', 'Yürümekte zorlanan hasta için havalimanı yardımının havayolundan önceden istendiğini hatırlatın.'],
          ['İlk gün', 'Aktarmalı yolculuktan sonraki sabaha muayene koymayın.'],
          ['Refakatçi', 'Kalacak yeri, hastaneye uzaklığı ve yatış sırasında odada kalıp kalamayacağını yazın.'],
          ['Dönüş', 'Uçuş iznini hekim verir. Aktarma süresini de hekime söyleyin.'],
        ],
      },
      {
        id: 'baslangic',
        title: 'Hangi bölümle başlanmalı?',
        intro: 'Bütün hastaneyi aynı anda tanıtmak yerine şu soruların hepsine “evet” diyen bölümü seçin.',
        bullets: [
          'Hekim, yabancı hastaya haftada kaç saat ayırabileceğini söylüyor mu?',
          'Tedavi ve kalış süresi önceden anlatılabiliyor mu?',
          'O dilde cevap verecek biri var mı?',
          'Geçmişte gelen yabancı hastanın kaydı duruyor mu?',
          'Dönüşten sonraki kontrol uzaktan yapılabiliyor mu?',
        ],
        outro: `Ülkeyi seçerken de aynı kayıtlardan başlayın; yöntemi [hedef ülke seçimi](${TARGET}) yazısında bulabilirsiniz.`,
      },
    ],
    faq: [
      ['Ankara sağlık turizmi için uygun bir şehir mi?', 'Hastane ağırlıklı kurumlar için uygundur. Deniz ve tatil arayan hasta için aynı çekiciliği taşımaz; bu yüzden tanıtım tedaviye ve hekime dayanmalıdır.'],
      ['Ankara’daki muayenehane yabancı hasta kabul edebilir mi?', 'Sağlık turizmi yetki belgesi varsa edebilir. Bakanlık listelerinde Ankara için 179 muayenehane saydık.'],
      ['Hastaya İstanbul üzerinden gelmesi önerilebilir mi?', 'Doğrudan uçuş yoksa bu bir seçenektir. Aktarma süresini, bagajı ve yorgunluğu plana ekleyin.'],
    ],
    sources: [FAC_TR, DH_TR],
    related: { title: 'Bundan sonra', text: `Tanıtımı birlikte yürütmek isterseniz [Ankara sağlık turizmi reklam ajansı](${ANKARA_AGENCY}) sayfasında onay düzenini ve reklam planını görebilirsiniz.` },
    cta: { title: 'İlk bölümü birlikte seçelim', text: 'Hastanenizin yabancı hastaya açık bölümlerini ve konuşulan dilleri yazın. Hasta bilgisi göndermeyin.', button: 'Ön Görüşme Al' },
  },
  en: {
    ...EN,
    serviceName: 'Ankara health tourism guide',
    title: 'Ankara Health Tourism: A Guide for Hospitals',
    description: 'Health tourism in Ankara: 334 authorised facilities, 52 of them hospitals. Guiding patients to the right department and planning connecting flights.',
    h1: 'Ankara health tourism guide',
    lede: 'Ankara’s strength is its hospitals. So is its difficulty: a patient from abroad does not know whom to talk to in a large institution.',
    answer: {
      title: 'Short answer',
      text: 'The Ministry’s lists show 334 authorised health facilities in Ankara, 52 of them hospitals. An institution that wants international patients should first prepare one department, one contact person and a written travel plan that covers connecting flights. Advertising comes after that.',
    },
    sections: [
      {
        id: 'rakamlar',
        title: 'What do Ankara’s figures say?',
        table: {
          head: ['Indicator', 'Figure', 'What it means'],
          rows: [
            ['Authorised facilities', '334', 'Less competition than Istanbul or Antalya'],
            ['Hospitals', '52', 'Departments and approvals matter most'],
            ['Private practices', '179', 'Some patients search for a doctor by name'],
            ['International passengers at Esenboğa, January–November 2026', 'About 3.7 million', 'Some patients will arrive on a connecting flight'],
          ],
        },
        outro: 'We counted the facilities on 27 December 2026 from the Ministry’s lists. The passenger figure is provisional DHMİ data and is not a number of patients.',
      },
      {
        id: 'bolum',
        title: 'How do you stop patients getting lost in a large hospital?',
        steps: [
          ['Give one number', 'Use the line of the international patient unit, not the main switchboard.'],
          ['Give one name', 'The first message should name the person who will follow every question.'],
          ['Find the department for them', 'Do not expect patients to know it. They describe the problem and your team directs them.'],
          ['Agree a reply time with the department', 'Write down how many days the physician has to answer once the documents arrive.'],
          ['Put the appointment on one page', 'Entrance, floor, time, interpreter and payment details together.'],
        ],
        outro: `Our guide to the [international patient department](${UNIT}) covers setup and staffing.`,
      },
      {
        id: 'yolculuk',
        title: 'How do you plan for a patient with a connecting flight?',
        items: [
          ['Flights', 'Check together whether there is a direct flight before you confirm the appointment. Schedules change with the season.'],
          ['Connection', 'Remind patients who have difficulty walking to request airport assistance from the airline in advance.'],
          ['First day', 'Do not book an examination for the morning after a long connection.'],
          ['Companion', 'Say where they can stay, how far it is and whether they may stay in the room during admission.'],
          ['Return', 'The physician decides when the patient may fly. Mention the connection time too.'],
        ],
      },
      {
        id: 'baslangic',
        title: 'Which department should you start with?',
        intro: 'Do not promote the whole hospital at once. Choose the department that can say yes to all of these.',
        bullets: [
          'Can the physician say how many hours a week they have for international patients?',
          'Can the treatment and length of stay be explained in advance?',
          'Is there someone to reply in that language?',
          'Do you have records of earlier patients from abroad?',
          'Can follow-up after the return be done remotely?',
        ],
        outro: `Start from the same records when you choose the country. See [choosing a target country](${TARGET}).`,
      },
    ],
    faq: [
      ['Is Ankara suitable for health tourism?', 'Yes, for hospital-based institutions. It does not have the same appeal for patients who want sea and holiday, so promotion should rely on the treatment and the physician.'],
      ['Can a private practice in Ankara accept international patients?', 'Yes, if it holds a health tourism authorisation. We counted 179 practices in Ankara on the Ministry’s lists.'],
      ['Can we suggest travelling through Istanbul?', 'It is an option when there is no direct flight. Include the connection time, luggage and tiredness in the plan.'],
    ],
    sources: [FAC_EN, DH_EN],
    related: { title: 'What comes next', text: `If you would like help with promotion, our [Ankara health tourism agency](${ANKARA_AGENCY}) page explains approvals and the advertising plan.` },
    cta: { title: 'Let us choose the first department together', text: 'Tell us which departments are open to international patients and which languages you speak. Please do not send patient data.', button: 'Request a Consultation' },
  },
};

const BURSA_GUIDE = {
  path: BURSA,
  tr: {
    ...TR,
    serviceName: 'Bursa sağlık turizmi rehberi',
    title: 'Bursa Sağlık Turizmi Rehberi: Ulaşım ve Tanıtım',
    description: 'Bursa sağlık turizmi: 77 yetkili tesis, İstanbul üzerinden ulaşım ve termal konaklama. Klinikler için geliş planı ve tanıtım rehberi.',
    h1: 'Bursa sağlık turizmi rehberi',
    lede: 'Bursa’yı bilmeyen hasta için ilk soru tedavi değil, “oraya nasıl gelirim?” olur. Tanıtım bu cevapla başlamalıdır.',
    answer: {
      title: 'Kısa cevap',
      text: 'Bursa’da Bakanlık listelerine göre 77 yetkili sağlık tesisi var. Yabancı hastaların çoğu şehre İstanbul üzerinden ulaşır. Bu yüzden kliniğin havalimanından kapısına kadar olan yolu, süresini ve karşılayacak kişiyi baştan yazması gerekir. Termal konaklama ayrı bir hizmettir, tedavi gibi sunulmaz.',
    },
    sections: [
      {
        id: 'rakamlar',
        title: 'Bursa’da kaç yetkili sağlık tesisi var?',
        table: {
          head: ['Tür', 'Kayıt', 'Klinik için anlamı'],
          rows: [
            ['Hastane', '15', 'Bölüm ve yabancı hasta birimi gerekir'],
            ['Tıp merkezi', '5', 'Tek alanda derinleşmek kolaydır'],
            ['Muayenehane', '33', 'Hekimin adı ve uzmanlığı öne çıkar'],
            ['Diğer sağlık tesisi', '24', 'Diş poliklinikleri de bu listededir'],
          ],
        },
        outro: 'Sağlık Bakanlığı listelerinden 27 Aralık 2026’da saydık. Güncel durum için listenin kendisine bakın.',
      },
      {
        id: 'ulasim',
        title: 'Hastaya Bursa’ya geliş nasıl anlatılır?',
        intro: 'Aşağıdaki beş satırı kendi bilginizle doldurup hastanın dilinde gönderin.',
        steps: [
          ['Hangi havalimanı?', 'İstanbul’daki iki havalimanından hangisinin yolculuğa daha uygun olduğunu söyleyin. Bursa’ya doğrudan uçuş varsa ayrıca yazın.'],
          ['Karşılama', 'Hastayı kimin, nerede ve hangi isim levhasıyla bekleyeceğini belirtin.'],
          ['Yol süresi', 'Trafik ve deniz geçişi süreyi değiştirir. Tek rakam yerine bir aralık verin.'],
          ['Mola', 'Ameliyatlı veya yaşlı hasta için molayı plana ekleyin.'],
          ['Dönüş', 'Kontrol ile uçuşu aynı güne koymayın; yol da zaman ister.'],
        ],
      },
      {
        id: 'termal',
        title: 'Termal otel ile tedavi nasıl ayrılır?',
        table: {
          head: ['Konu', 'Termal konaklama', 'Sağlık hizmeti'],
          rows: [
            ['Kim sunar?', 'Otel veya tesis', 'Yetkili sağlık tesisi'],
            ['Ne söylenebilir?', 'Dinlenme, su ve konaklama özellikleri', 'Hekimin planladığı tedavi'],
            ['Ne söylenmez?', 'Bir hastalığı iyileştirdiği', 'Kesin sonuç'],
            ['Fatura', 'Konaklama', 'Sağlık hizmeti dökümü'],
          ],
        },
        outro: 'Ameliyattan sonra sıcak suya girilip girilemeyeceğini yalnız hekim söyler. Paketi hazırlarken bu soruyu önceden sorun.',
      },
      {
        id: 'tanitim',
        title: 'Bursa’daki klinik tanıtıma nereden başlamalı?',
        items: [
          ['Şehri kısa anlatın', 'Bir harita, yol süresi ve iki fotoğraf yeter. Sayfanın geri kalanı tedaviye ayrılsın.'],
          ['Tek tedavi seçin', 'Hastanın yolu uzatmasına değecek nedeni açık yazın: hekim, plan veya takip.'],
          ['İstanbul ile kıyaslamayın', '“Daha ucuz” demek yerine kendi sürecinizi anlatın.'],
          ['Bildiğiniz dilden başlayın', 'Cevap veremeyeceğiniz dilde reklam açmayın.'],
        ],
        outro: `Sayfanın bölümlerini [landing page rehberindeki](${LANDING}) sırayla hazırlayabilirsiniz.`,
      },
      {
        id: 'dernek',
        title: 'Bursa Sağlık Turizmi Derneği ve şehirdeki sektör yapısı',
        intro: 'Bursa Sağlık Turizmi Derneği (BUSAT), Dünya gazetesinin 2015 tarihli haberine göre 2011’de kuruldu. Aynı haberde dernek; Valilik, Büyükşehir Belediyesi, BEBKA, TÜRSAB ve GÜMTOB ile ortak çalıştığını söylüyor.',
        bullets: [
          'Dernek tanışma ve şehir tanıtımı içindir; yetki belgesi vermez.',
          'Üyelik koşulunu, aidatı ve güncel yönetimi derneğin kendisine sorun.',
          'Sağlık turizmi firmaları ile çalışırken USHAŞ belgesini ayrıca kontrol edin.',
        ],
        outro: 'Etkinlik tarihleri için [sağlık turizmi fuarı](/saglik-turizmi-fuari) takvimine bakabilirsiniz.',
      },
    ],
    faq: [
      ['Bursa’da sağlık turizmi derneğine üye olmak gerekir mi?', 'Zorunlu değildir ve yetki belgesinin yerine geçmez. Yurt dışından hasta kabulü için Sağlık Bakanlığı’nın yetki belgesi gerekir.'],
      ['Hasta İstanbul’da kalıp Bursa’da tedavi olabilir mi?', 'Tek muayene için mümkün olabilir. Birden çok kontrol gerekiyorsa Bursa’da kalmak hasta için daha rahattır.'],
      ['Transferi klinik sağlayabilir mi?', 'Konaklama, ulaşım ve transfer yetkili seyahat acentası üzerinden yürütülür. Hizmeti kimin verdiğini hastaya yazılı bildirin.'],
    ],
    sources: [FAC_TR, REG_TR, ['Dünya: Bursa Sağlık Turizmi Derneği haberi, 2015', 'https://www.dunya.com/is-dunyasi/busatda-doc-dr-sedat-demir-donemi-haberi-281570']],
    related: { title: 'Bundan sonra', text: `Transfer ve konaklama için yetkili bir kuruluşla çalışacaksanız [aracı kurumlarla iş birliği](${PARTNERS}) rehberini okuyun. Tanıtım planını birlikte kurmak isterseniz [dijital pazarlama](${DIGITAL}) sayfasına bakın.` },
    cta: { title: 'Geliş planınızı birlikte yazalım', text: 'Kliniğinizin yerini, tedavinizi ve hedeflediğiniz ülkeyi yazın; hastanın soracağı yol sorularını çıkaralım.', button: 'Ön Görüşme Al' },
  },
  en: {
    ...EN,
    serviceName: 'Bursa health tourism guide',
    title: 'Bursa Health Tourism: Travel and Promotion Guide',
    description: 'Health tourism in Bursa: 77 authorised facilities, travel through Istanbul and thermal hotels. How clinics can plan arrivals and promotion.',
    h1: 'Bursa health tourism guide',
    lede: 'A patient who does not know Bursa first asks how to get there, not how the treatment works. Promotion should start with that answer.',
    answer: {
      title: 'Short answer',
      text: 'The Ministry’s lists show 77 authorised health facilities in Bursa. Most patients from abroad reach the city through Istanbul, so a clinic should explain the route from the airport to its door, the time it takes and who will meet the patient. A thermal hotel is a separate service and is not presented as treatment.',
    },
    sections: [
      {
        id: 'rakamlar',
        title: 'How many authorised facilities are there in Bursa?',
        table: {
          head: ['Type', 'Records', 'What it means'],
          rows: [
            ['Hospital', '15', 'Needs departments and an international patient unit'],
            ['Medical centre', '5', 'Easier to specialise in one field'],
            ['Private practice', '33', 'The doctor’s name and specialty come first'],
            ['Other facility', '24', 'Dental clinics are on this list too'],
          ],
        },
        outro: 'We counted these on 27 December 2026 from the Ministry of Health’s lists. Check the lists themselves for the current position.',
      },
      {
        id: 'ulasim',
        title: 'How do you explain the journey to Bursa?',
        intro: 'Fill in these five lines and send them in the patient’s language.',
        steps: [
          ['Which airport?', 'Say which of Istanbul’s two airports suits the journey better. If there is a direct flight to Bursa, mention it separately.'],
          ['Meeting point', 'Say who will wait, where and with which name sign.'],
          ['Travel time', 'Traffic and the sea crossing change it. Give a range, not one figure.'],
          ['Breaks', 'Plan a stop for older patients or those who have had surgery.'],
          ['Return', 'Do not put the last check-up and the flight on the same day.'],
        ],
      },
      {
        id: 'termal',
        title: 'How do you separate a thermal hotel from treatment?',
        table: {
          head: ['Topic', 'Thermal stay', 'Health service'],
          rows: [
            ['Who provides it?', 'The hotel', 'An authorised health facility'],
            ['What can you say?', 'Rest, water and accommodation', 'The treatment planned by the physician'],
            ['What can you not say?', 'That it cures a disease', 'That the result is certain'],
            ['Invoice', 'Accommodation', 'Itemised health service'],
          ],
        },
        outro: 'Only the physician can say whether hot water is allowed after surgery. Ask before you prepare a package.',
      },
      {
        id: 'tanitim',
        title: 'Where should a clinic in Bursa start?',
        items: [
          ['Keep the city short', 'A map, the travel time and two photos are enough. Use the rest of the page for the treatment.'],
          ['Choose one treatment', 'Explain why it is worth the longer journey: the physician, the plan or the follow-up.'],
          ['Do not compare yourself with Istanbul', 'Describe your own process instead of saying “cheaper”.'],
          ['Start with a language you know', 'Do not advertise in a language you cannot answer in.'],
        ],
        outro: `Our [landing page guide](${LANDING}) gives an order for the sections of the page.`,
      },
      {
        id: 'dernek',
        title: 'Bursa Health Tourism Association and local organisations',
        intro: 'According to a 2015 report in the newspaper Dünya, the Bursa Health Tourism Association (BUSAT) was founded in 2011. The report says it works with the governor’s office, the metropolitan municipality and local development and travel bodies.',
        bullets: [
          'An association is for contacts and city promotion. It does not issue authorisations.',
          'Ask the association itself about membership, fees and current management.',
          'When you work with health tourism companies, check their USHAŞ certificate as well.',
        ],
        outro: 'For event dates, see our [health tourism fair](/saglik-turizmi-fuari) calendar.',
      },
    ],
    faq: [
      ['Does a clinic have to join a health tourism association in Bursa?', 'No, and membership does not replace authorisation. Accepting patients from abroad requires the Ministry of Health’s certificate.'],
      ['Can a patient stay in Istanbul and be treated in Bursa?', 'It may work for a single examination. If several check-ups are needed, staying in Bursa is easier for the patient.'],
      ['Can the clinic provide the transfer?', 'Accommodation, travel and transfers are arranged through an authorised travel agency. Tell the patient in writing who provides the service.'],
    ],
    sources: [FAC_EN, REG_EN, ['Dünya: Bursa Health Tourism Association, 2015 (Turkish)', 'https://www.dunya.com/is-dunyasi/busatda-doc-dr-sedat-demir-donemi-haberi-281570']],
    related: { title: 'What comes next', text: `If you plan to work with an authorised company for transfers and hotels, read our guide to [working with facilitators](${PARTNERS}).` },
    cta: { title: 'Let us write your arrival plan together', text: 'Tell us where your clinic is, your treatment and your target country. We will list the travel questions patients will ask.', button: 'Request a Consultation' },
  },
};

const IZMIR_AGENTS_GUIDE = {
  path: IZMIR_AGENTS,
  tr: {
    ...TR,
    serviceName: 'İzmir sağlık turizmi acentaları rehberi',
    title: 'İzmir Sağlık Turizmi Acentaları Nasıl Seçilir?',
    description: 'İzmir sağlık turizmi acentaları: yetkili kuruluş nerede aranır, klinik hangi soruları sorar, sözleşmede ne yazar, ilk hasta nasıl denenir?',
    h1: 'İzmir sağlık turizmi acentaları nasıl seçilir?',
    lede: 'Bu sayfa İzmir’deki klinik ve hastaneler için yazıldı. Firma sıralaması yapmaz; doğru kuruluşu kendiniz bulmanız için yol gösterir.',
    answer: {
      title: 'Kısa cevap',
      text: 'İzmir’de hasta getirecek bir acenta arıyorsanız önce HealthTürkiye’nin acente sayfasında yetkili olup olmadığına bakın. Sonra hangi ülkeden, hangi dilde hasta getirdiğini ve İzmir’de hastayı kimin karşılayacağını sorun. Unvan, belge ve sözleşme aynıysa tek bir hastayla deneyin.',
    },
    sections: [
      {
        id: 'nerede',
        title: 'İzmir’de yetkili acenta nerede aranır?',
        steps: [
          ['HealthTürkiye’yi açın', 'Yetkili acenteler sayfasında kuruluşun adını arayın.'],
          ['Unvanı isteyin', 'Marka adı farklı olabilir. Ticari unvanı ve yetki belgesinin kopyasını isteyin.'],
          ['Seyahat tarafını sorun', 'Otel ve transferi kendisi mi yapıyor, yoksa sözleşmeli bir seyahat acentasıyla mı?'],
          ['Şehirdeki kişiyi öğrenin', 'Merkezi başka şehirde olabilir. İzmir’de hastanın yanında kimin olacağını isimle yazdırın.'],
        ],
        outro: 'İzmir’deki yetkili acentaların toplamını veren resmî bir rakam bulamadık; bu yüzden sayı yazmıyoruz.',
      },
      {
        id: 'uygunluk',
        title: 'Acenta kliniğinize uyuyor mu?',
        table: {
          head: ['Soru', 'İyi cevap', 'Zayıf cevap'],
          rows: [
            ['Hangi ülkeden hasta getiriyorsunuz?', 'Bir iki ülke ve nedeni', '“Her yerden”'],
            ['Bizim tedavimizde çalıştınız mı?', 'Süreci anlatabiliyor', '“Fark etmez, hepsi aynı”'],
            ['Tıbbi soru gelirse?', 'Aynı gün size iletiyor', 'Kendisi cevaplıyor'],
            ['Ücretinizi hastaya nasıl gösteriyorsunuz?', 'Ayrı kalem olarak', '“Paket fiyatın içinde”'],
            ['Hasta vazgeçerse?', 'Yazılı iptal koşulu var', '“O zaman bakarız”'],
          ],
        },
      },
      {
        id: 'sozlesme',
        title: 'Klinikle acenta arasında neler yazılı olmalı?',
        bullets: [
          'İki tarafın unvanı ve yetki belgesi bilgisi',
          'Hastayı karşılama, tercüme ve transferin kimde olduğu',
          'Hastaya verilen teklifte tedavi bedelinin ayrı yazılacağı',
          'Hasta belgelerinin hangi yoldan paylaşılacağı',
          'Uçuş gecikmesi, erteleme ve iptalde kimin ne yapacağı',
          'Aynı hasta size doğrudan da yazarsa hangi kaydın geçerli olacağı',
        ],
        outro: `Sorumluluk ve iş bölümünün ayrıntısı [aracı kurumlar](${PARTNERS}) rehberinde.`,
      },
      {
        id: 'deneme',
        title: 'İlk hastadan sonra neye bakılır?',
        items: [
          ['Belge', 'Hekimin istediği bilgi eksiksiz ve zamanında geldi mi?'],
          ['Beklenti', 'Hasta geldiğinde planı ve fiyatı biliyor muydu, yoksa ilk kez mi duydu?'],
          ['Şehirdeki destek', 'Karşılama ve tercüme söylendiği gibi oldu mu?'],
          ['Dönüş', 'Kontrol soruları size ulaştı mı?'],
        ],
        outro: 'Dört cevap da olumluysa çerçeve sözleşmeye geçin. Biri bile takıldıysa önce onu düzeltin.',
      },
    ],
    faq: [
      ['Yalnız İzmir’deki acentalarla mı çalışmalıyız?', 'Hayır. Başka şehirdeki yetkili kuruluşla da çalışabilirsiniz. Önemli olan hastayı İzmir’de kimin karşılayacağının belli olmasıdır.'],
      ['Acenta olmadan yabancı hasta kabul edebilir miyiz?', 'Evet. Yetkili sağlık tesisi doğrudan başvuran hastayı kabul edebilir.'],
      ['Overseas bu acentalardan biri mi?', 'Hayır. [İstanbul’da çalışan bir sağlık turizmi reklam ajansıyız](/istanbul-saglik-turizmi-reklam-ajansi); hasta yönlendirmez, konaklama veya transfer satmayız.'],
    ],
    sources: [AG_TR, REG_TR],
    related: { title: 'Bundan sonra', text: `Acentaların bir hastayı nasıl yürüttüğünü [şu rehberde](${AGENTS_WORK}) okuyabilirsiniz. Kendi hastanızı doğrudan bulmak istiyorsanız [İzmir’de pazarlama planı](${IZMIR_MARKETING}) sayfasına geçin.` },
    cta: { title: 'Doğrudan başvuru kanalınızı da kurun', text: 'Bugün başvurularınızın ne kadarının acentadan geldiğini yazın; kendi kanalınızı nasıl açacağınızı konuşalım.', button: 'Ön Görüşme Al' },
  },
  en: {
    ...EN,
    serviceName: 'Guide to health tourism agencies in Izmir',
    title: 'How to Choose a Health Tourism Agency in Izmir',
    description: 'Health tourism agencies in Izmir: where to look for an authorised one, what a clinic should ask, what to put in the contract and how to test it.',
    h1: 'How do you choose a health tourism agency in Izmir?',
    lede: 'This page is for clinics and hospitals in Izmir. It does not rank companies; it shows how to find the right one yourself.',
    answer: {
      title: 'Short answer',
      text: 'If you are looking for an agency to bring patients to Izmir, first check on HealthTürkiye that it is authorised. Then ask which country and language its patients come from and who will meet them in Izmir. If the legal name, certificate and contract match, test the arrangement with one patient.',
    },
    sections: [
      {
        id: 'nerede',
        title: 'Where do you look for an authorised agency?',
        steps: [
          ['Open HealthTürkiye', 'Search for the company on the page of authorised agencies.'],
          ['Ask for the legal name', 'The brand name may differ. Request the trade name and a copy of the certificate.'],
          ['Ask about travel', 'Does it arrange hotels and transfers itself or through a contracted travel agency?'],
          ['Find out who is in the city', 'Its head office may be elsewhere. Have the name of the person in Izmir written down.'],
        ],
        outro: 'We found no official total for authorised agencies in Izmir, so we do not give a number.',
      },
      {
        id: 'uygunluk',
        title: 'Is the agency right for your clinic?',
        table: {
          head: ['Question', 'Good answer', 'Weak answer'],
          rows: [
            ['Which countries do your patients come from?', 'One or two, with reasons', '“Everywhere”'],
            ['Have you worked with our treatment?', 'Can describe the process', '“It is all the same”'],
            ['What if a medical question comes in?', 'Passes it to you the same day', 'Answers it alone'],
            ['How do you show your fee to the patient?', 'As a separate item', '“It is in the package”'],
            ['What if the patient cancels?', 'There are written terms', '“We will see”'],
          ],
        },
      },
      {
        id: 'sozlesme',
        title: 'What should the contract say?',
        bullets: [
          'Legal names and authorisation details of both sides',
          'Who is responsible for meeting the patient, interpreting and transfers',
          'That the treatment cost is shown separately in the patient’s quote',
          'How patient documents are shared',
          'Who does what if a flight is late or the visit is postponed or cancelled',
          'Which record counts if the same patient also contacts you directly',
        ],
        outro: `Our guide to [facilitators and hospitals](${PARTNERS}) covers responsibilities in detail.`,
      },
      {
        id: 'deneme',
        title: 'What do you review after the first patient?',
        items: [
          ['Documents', 'Did the information the physician asked for arrive complete and on time?'],
          ['Expectations', 'Did the patient already know the plan and price on arrival?'],
          ['Support in the city', 'Were the meeting and interpreting as promised?'],
          ['After the return', 'Did follow-up questions reach you?'],
        ],
        outro: 'If all four answers are good, move on to a framework contract. If one is not, fix that first.',
      },
    ],
    faq: [
      ['Should we only work with agencies based in Izmir?', 'No. An authorised company in another city is fine, as long as it is clear who will meet the patient in Izmir.'],
      ['Can we accept patients without an agency?', 'Yes. An authorised facility may accept patients who apply directly.'],
      ['Is Overseas one of these agencies?', 'No. We are a [health tourism advertising agency in Istanbul](/istanbul-saglik-turizmi-reklam-ajansi). We do not refer patients or sell accommodation or transfers.'],
    ],
    sources: [AG_EN, REG_EN],
    related: { title: 'What comes next', text: `Read [how these agencies work](${AGENTS_WORK}). If you want to reach patients directly, see our [marketing plan for Izmir](${IZMIR_MARKETING}).` },
    cta: { title: 'Build your direct channel as well', text: 'Tell us what share of your inquiries comes from agencies, and we will discuss how to open your own channel.', button: 'Request a Consultation' },
  },
};

const IZMIR_MARKETING_GUIDE = {
  path: IZMIR_MARKETING,
  tr: {
    ...TR,
    serviceName: 'İzmir sağlık turizmi pazarlama rehberi',
    title: 'İzmir’de Sağlık Turizmi Nasıl Pazarlanır?',
    description: 'İzmir’de sağlık turizmi pazarlaması: şehri nasıl anlatmalı, hangi içeriklerle başlamalı, yaz ve kış planı nasıl kurulmalı? Kendi ekibiniz için plan.',
    h1: 'İzmir’de sağlık turizmi nasıl pazarlanır?',
    lede: 'İzmir güzel bir şehirdir, ama hasta şehir için değil tedavi için karar verir. Bu plan, küçük bir ekibin kendi başına yapabileceği işleri sıralar.',
    answer: {
      title: 'Kısa cevap',
      text: 'İzmir’deki bir klinik pazarlamaya tek tedavi, tek ülke ve üç içerikle başlamalıdır: tedavi sayfası, hekim sayfası ve geliş planı. Şehrin havası ve sahili ancak hekimin onayladığı iyileşme planıyla birlikte anlatılır. Yaz yoğunluğu beklenmeden, hazırlık kışın yapılır.',
    },
    sections: [
      {
        id: 'sehir',
        title: 'İzmir hastaya nasıl anlatılmalı?',
        table: {
          head: ['Sık yazılan cümle', 'Sorun', 'Daha yararlı cümle'],
          rows: [
            ['“Ege’nin incisinde tedavi”', 'Hastaya bilgi vermez', '“Klinik ile otel arası on dakikadır”'],
            ['“Denize girip iyileşin”', 'Tıbben yanlış olabilir', '“Denize ne zaman girebileceğinizi hekiminiz söyler”'],
            ['“Her ülkeden kolay ulaşım”', 'Doğru olmayabilir', '“Şu şehirden doğrudan uçuş var, diğerlerinden aktarmalı”'],
            ['“Çeşme’de tatil paketi”', 'Kontrol gününü bozar', '“İlk üç gün kliniğe yakın kalın”'],
          ],
        },
        outro: 'Tablodaki süre ve gün örnektir; kendi kliniğinizin gerçek bilgisini yazın.',
      },
      {
        id: 'ilk-uc',
        title: 'İlk üç içerik ne olmalı?',
        steps: [
          ['Tedavi sayfası', 'Kimlere uygun olmayabileceği, süreç, risk ve kaç gün kalınacağı. Hekim onaylar.'],
          ['Hekim sayfası', 'Uzmanlık, eğitim ve çalıştığı yer. Övgü değil, kontrol edilebilir bilgi.'],
          ['Geliş planı', 'Havalimanı, transfer, otel bölgesi, kontrol günleri ve gece aranacak numara.'],
        ],
        outro: `Bu üçü hazır olmadan reklam açmayın. Gelen mesajı karşılamak için [WhatsApp düzenini](${WHATSAPP}) de kurun.`,
      },
      {
        id: 'takvim',
        title: 'Yıllık plan nasıl kurulur?',
        items: [
          ['Kasım–Ocak', 'Sayfaları yazın, fotoğrafları çekin, geçen yılın başvurularını okuyun.'],
          ['Şubat–Mart', 'Tek ülkede küçük bir deneme reklamı açın. Hangi sorunun geldiğini not edin.'],
          ['Nisan–Haziran', 'Uygun başvuru getiren konuya ağırlık verin. Randevu takvimini reklamdan önce kontrol edin.'],
          ['Temmuz–Ağustos', 'Otel ve uçuş dolabilir. Yeni hastaya gerçek boş tarihleri verin.'],
          ['Eylül–Ekim', 'Gelen hastaların sorularından yeni sayfa çıkarın.'],
        ],
        outro: 'Aylar bir öneridir. Kendi başvuru kayıtlarınız başka bir yoğunluk gösteriyorsa ona uyun.',
      },
      {
        id: 'veri',
        title: 'Şehrin verisi neyi gösterir, neyi göstermez?',
        bullets: [
          'Bakanlık listelerinde İzmir için 338 yetkili tesis saydık. Bu, rakip sayısını gösterir.',
          'Adnan Menderes’ten Ocak–Kasım 2026’da 4,76 milyon dış hat yolcusu geçti. Bu, ulaşımı gösterir.',
          'İzmir’e tedavi için gelen kişi sayısını veren resmî bir rakam bulamadık.',
          'Hangi ülkenin size uygun olduğunu ancak kendi başvurularınız gösterir.',
        ],
        outro: `Bütçeyi şehir ortalamasıyla değil, [kendi kapasitenizle](${BUDGET}) hesaplayın.`,
      },
    ],
    faq: [
      ['Kendi ekibimizle başlayabilir miyiz?', 'Evet. Üç içerik ve tek dilde cevap düzeni küçük bir ekiple yapılabilir. Reklam hesabı, ölçüm ve çok dilli site işin içine girince destek gerekebilir.'],
      ['İzmir adını reklamda kullanmalı mıyız?', 'Hasta çoğu zaman önce tedaviyi ve ülkeyi arar. İzmir’i ulaşım ve kalış bilgisinde anlatmak genellikle daha yararlıdır.'],
      ['Yurt dışına reklam için hangi belge gerekir?', 'Sağlık turizmi yetki belgesi. Tanıtım Türkçe dışındaki bir dilde ve Türkiye hedeflenmeden yapılır.'],
    ],
    sources: [FAC_TR, DH_TR, PRO_TR],
    related: { title: 'Bundan sonra', text: `İşi bizimle yürütmek isterseniz kapsamı [İzmir sağlık turizmi reklam ajansı](${IZMIR_AGENCY}) sayfasındadır. Hasta yönlendiren bir kuruluş arıyorsanız [İzmir acentaları](${IZMIR_AGENTS}) rehberine bakın.` },
    cta: { title: 'İlk üç içeriğinizi birlikte seçelim', text: 'Tedavinizi, konuştuğunuz dilleri ve sitenizin adresini yazın. Nereden başlayacağınızı söyleyelim.', button: 'Ön Görüşme Al' },
  },
  en: {
    ...EN,
    serviceName: 'Izmir health tourism marketing guide',
    title: 'How to Market Health Tourism in Izmir',
    description: 'Marketing health tourism in Izmir: how to describe the city, which content comes first and how to plan summer and winter. A plan for your own team.',
    h1: 'How do you market health tourism in Izmir?',
    lede: 'Izmir is a beautiful city, but patients decide on the treatment, not the city. This plan lists work a small team can do by itself.',
    answer: {
      title: 'Short answer',
      text: 'A clinic in Izmir should start with one treatment, one country and three pieces of content: a treatment page, a physician page and an arrival plan. Mention the weather and the coast only together with a recovery plan the physician approves. Prepare in winter instead of waiting for the summer rush.',
    },
    sections: [
      {
        id: 'sehir',
        title: 'How should you describe Izmir?',
        table: {
          head: ['Often written', 'Problem', 'More useful'],
          rows: [
            ['“Treatment in the pearl of the Aegean”', 'Tells the patient nothing', '“The clinic is ten minutes from the hotel”'],
            ['“Swim and recover”', 'May be medically wrong', '“Your physician will say when you can swim”'],
            ['“Easy to reach from every country”', 'May not be true', '“There is a direct flight from this city; others need a connection”'],
            ['“Holiday package in Çeşme”', 'Disrupts check-ups', '“Stay near the clinic for the first three days”'],
          ],
        },
        outro: 'The times and days are examples. Use your own clinic’s real details.',
      },
      {
        id: 'ilk-uc',
        title: 'What are the first three pieces of content?',
        steps: [
          ['A treatment page', 'Who it may not suit, the process, the risks and how many days to stay. The physician approves it.'],
          ['A physician page', 'Specialty, training and workplace. Facts people can check, not praise.'],
          ['An arrival plan', 'Airport, transfer, hotel area, check-up days and a night-time number.'],
        ],
        outro: `Do not advertise before these are ready. Set up your [WhatsApp replies](${WHATSAPP}) too.`,
      },
      {
        id: 'takvim',
        title: 'How do you plan the year?',
        items: [
          ['November–January', 'Write the pages, take the photos and read last year’s inquiries.'],
          ['February–March', 'Run a small test ad in one country. Note which questions come in.'],
          ['April–June', 'Focus on the topic that brings suitable inquiries. Check the appointment calendar before you advertise.'],
          ['July–August', 'Hotels and flights may be full. Offer new patients dates that are really free.'],
          ['September–October', 'Turn patients’ questions into new pages.'],
        ],
        outro: 'The months are a suggestion. If your own records show a different busy period, follow them.',
      },
      {
        id: 'veri',
        title: 'What do the city’s figures show?',
        bullets: [
          'We counted 338 authorised facilities in Izmir on the Ministry’s lists. That shows how many competitors there are.',
          'Adnan Menderes Airport handled 4.76 million international passengers in January–November 2026. That shows access.',
          'We found no official figure for people who come to Izmir for treatment.',
          'Only your own inquiries show which country suits you.',
        ],
        outro: `Work out your budget from [your own capacity](${BUDGET}), not from a city average.`,
      },
    ],
    faq: [
      ['Can we start with our own team?', 'Yes. A small team can handle three pieces of content and replies in one language. You may need help with ad accounts, measurement and a multilingual website.'],
      ['Should we use the name Izmir in ads?', 'Patients usually search for the treatment and the country first. It is often more useful to describe Izmir in the travel and stay information.'],
      ['Which document do we need to advertise abroad?', 'A health tourism authorisation. Promotion must be in a language other than Turkish and must not target Turkey.'],
    ],
    sources: [FAC_EN, DH_EN, PRO_EN],
    related: { title: 'What comes next', text: `If you would like us to do the work, see our [Izmir health tourism agency](${IZMIR_AGENCY}) page. If you want a company that refers patients, read about [agencies in Izmir](${IZMIR_AGENTS}).` },
    cta: { title: 'Let us choose your first three pieces of content', text: 'Send us your treatment, languages and website address, and we will say where to begin.', button: 'Request a Consultation' },
  },
};

const PRICE_LIST_GUIDE = {
  path: PRICE_LIST,
  tr: {
    ...TR,
    serviceName: 'Sağlık turizmi fiyat listesi hazırlama rehberi',
    title: 'Sağlık Turizmi Fiyat Listesi Nasıl Hazırlanır?',
    description: 'Sağlık turizmi fiyat listesinde hangi sütunlar olur, dahil ve hariç nasıl yazılır, fiyat nerede yayınlanabilir? Klinikler için boş liste örneği.',
    h1: 'Sağlık turizmi fiyat listesi nasıl hazırlanır?',
    lede: 'İyi bir fiyat listesi rakamdan önce kapsamı anlatır. Amaç ucuz görünmek değil, sonradan tartışma çıkmamasıdır.',
    answer: {
      title: 'Kısa cevap',
      text: 'Fiyat listesinde her işlem için kapsam, hariç kalanlar, para birimi, geçerlilik tarihi ve fiyatı değiştirebilecek durumlar yazmalıdır. Türkiye’deki hastaya fiyat duyurusu yapılamaz. Yetki belgesi olan kuruluş, yurt dışına yönelik ayrı mecrasında fiyat duyurabilir. Kesin tutar hekim değerlendirmesinden sonra teklifle verilir.',
    },
    sections: [
      {
        id: 'sutunlar',
        title: 'Listede hangi sütunlar olmalı?',
        table: {
          head: ['Sütun', 'Ne yazılır?', 'Örnek ifade'],
          rows: [
            ['İşlem', 'Hastanın anlayacağı ad', '“Tek diş implantı”'],
            ['Kapsam', 'Fiyata dahil olan her şey', '“Muayene, cerrahi, geçici diş”'],
            ['Hariç', 'Ayrıca ödenecekler', '“Kemik işlemi, otel, uçak”'],
            ['Tutar', 'Başlangıç mı, sabit mi?', '“… avrodan başlar”'],
            ['Ziyaret', 'Kaç geliş, kaç gün?', '“İki ziyaret”'],
            ['Geçerlilik', 'Son tarih', '“… tarihine kadar”'],
            ['Değişebilir', 'Tutarı ne değiştirir?', '“Muayenede ek işlem gerekirse”'],
          ],
        },
        outro: `Diş tedavisi için daha ayrıntılı kalem listesi [diş fiyatları](${DENTAL_PRICES}) sayfasında.`,
      },
      {
        id: 'nerede',
        title: 'Fiyat nerede yayınlanabilir?',
        table: {
          head: ['Yer', 'Yayınlanabilir mi?', 'Not'],
          rows: [
            ['Türkiye’ye yönelik Türkçe site', 'Hayır', 'Genel tanıtım kuralı fiyat ve kampanya duyurusunu yasaklar'],
            ['Hekimin kişisel hesabı', 'Hayır', 'Yurt dışı istisnası hekime tanınmaz'],
            ['Yetkili kuruluşun yurt dışı sitesi', 'Evet', 'Türkçe dışındaki dilde ve Türkiye hedeflenmeden'],
            ['Kişiye özel teklif', 'Evet', 'Hekim değerlendirmesine dayanmalı'],
          ],
        },
        outro: `Maddelerin ayrıntısı [sağlık turizmi reklam mevzuatı](${RULES}) yazısında. Hedef ülkenin kendi kuralını da kontrol edin.`,
      },
      {
        id: 'hazirlik',
        title: 'Liste adım adım nasıl hazırlanır?',
        steps: [
          ['En çok sorulan beş işlemi seçin', 'Bütün işlemleri yazmak listeyi okunmaz yapar.'],
          ['Hekimle kapsamı yazın', 'Hangi durumda ek işlem gerektiğini hekim söyler.'],
          ['Muhasebeyle kontrol edin', 'Tutar, faturada görünecek kalemlerle aynı olmalıdır.'],
          ['Bir para birimi seçin', 'Kur değişince hangi tutarın geçerli olacağını yazın.'],
          ['Hedef dilde okutun', '“Dahil” ve “hariç” sözleri yanlış çevrilirse tartışma çıkar.'],
          ['Sorumlu ve tarih koyun', 'Listeyi kimin, ne zaman güncelleyeceği belli olsun.'],
        ],
        outro: 'Yönetmelik, faturaya hizmetin ayrıntılı dökümünün eklenmesini ister. Listeyi baştan aynı kalemlerle kurmak işi kolaylaştırır.',
      },
      {
        id: 'hatalar',
        title: 'Hangi hatalar güven kaybettirir?',
        bullets: [
          'Düşük bir başlangıç fiyatı yazıp görüşmede iki katını söylemek',
          'Otel ve transferi “ücretsiz” diye göstermek; bedeli başka kaleme eklenmişse hasta anlar',
          'Süresi geçmiş listeyi yayında bırakmak',
          'Üstü çizili eski fiyat kullanıp gerçek bir indirim yapmamak',
          'Sitede, mesajda ve teklifte farklı tutar yazmak',
        ],
      },
    ],
    faq: [
      ['Fiyat yazmazsak hasta kaybeder miyiz?', 'Bazı kişiler vazgeçebilir. Rakam yazmıyorsanız fiyatı nelerin belirlediğini ve teklifin ne kadar sürede geleceğini açıkça yazın.'],
      ['Paket fiyat verilebilir mi?', 'Verilebilir. Tedavi bedelini, konaklamayı ve transferi yine ayrı satırlarda gösterin; hizmeti kimin verdiği belli olsun.'],
      ['Liste ne sıklıkla güncellenmeli?', 'Kur, malzeme veya kapsam değiştiğinde. Hiçbir şey değişmese bile geçerlilik tarihi dolmadan kontrol edin.'],
      ['Buradaki örnek tutarlar neden boş?', 'Kaynağı olmayan bir ortalama yazmak sizi ve hastayı yanıltır. Kendi maliyetinize göre doldurmanız için boş bıraktık.'],
    ],
    sources: [PRO_TR, REG_TR],
    related: { title: 'Bundan sonra', text: `Fiyatı sayfanın neresine koyacağınızı [landing page rehberinde](${LANDING}) bulabilirsiniz. Belgeniz yoksa önce [yetki belgesi](${CERTIFICATE}) sayfasından başlayın.` },
    cta: { title: 'Listenizi yayından önce birlikte okuyalım', text: 'Kapsam ve hariç sütunlarını hasta gözüyle kontrol edelim. Hukuki uygunluk için avukatınıza da danışın.', button: 'Ön Görüşme Al' },
  },
  en: {
    ...EN,
    serviceName: 'Guide to preparing a health tourism price list',
    title: 'How to Prepare a Health Tourism Price List',
    description: 'Which columns a health tourism price list needs, how to show what is included and where clinics in Turkey may publish prices, with a blank example.',
    h1: 'How do you prepare a health tourism price list?',
    lede: 'A good price list explains the scope before the figure. The aim is not to look cheap but to avoid disputes later.',
    answer: {
      title: 'Short answer',
      text: 'For each procedure, a price list should show what is included, what is not, the currency, an expiry date and what may change the amount. Prices may not be announced to patients in Turkey. An authorised institution may publish them on a separate channel aimed abroad. The final amount is given in a quote after a physician’s assessment.',
    },
    sections: [
      {
        id: 'sutunlar',
        title: 'Which columns should the list have?',
        table: {
          head: ['Column', 'What to write', 'Example wording'],
          rows: [
            ['Procedure', 'A name patients understand', '“Single dental implant”'],
            ['Included', 'Everything covered by the price', '“Examination, surgery, temporary tooth”'],
            ['Not included', 'What is paid separately', '“Bone treatment, hotel, flight”'],
            ['Amount', 'Starting or fixed?', '“From € …”'],
            ['Visits', 'How many trips and days?', '“Two visits”'],
            ['Valid until', 'An end date', '“Until …”'],
            ['May change', 'What alters the amount?', '“If the examination shows extra work”'],
          ],
        },
        outro: `Our guide to [dental prices](${DENTAL_PRICES}) has a more detailed list of items.`,
      },
      {
        id: 'nerede',
        title: 'Where may prices be published?',
        table: {
          head: ['Place', 'Allowed?', 'Note'],
          rows: [
            ['Turkish website aimed at Turkey', 'No', 'General promotion rules ban price and campaign announcements'],
            ['A doctor’s personal account', 'No', 'The exception for abroad does not cover doctors'],
            ['An authorised institution’s site aimed abroad', 'Yes', 'In a language other than Turkish and not targeting Turkey'],
            ['A personal quote', 'Yes', 'It should rest on a physician’s assessment'],
          ],
        },
        outro: `See the [health tourism advertising rules](${RULES}) for the articles. Check the rules of the target country too.`,
      },
      {
        id: 'hazirlik',
        title: 'How do you prepare the list step by step?',
        steps: [
          ['Choose the five most requested procedures', 'A list of everything is hard to read.'],
          ['Write the scope with the physician', 'The physician says when extra work is needed.'],
          ['Check it with accounting', 'The amount should match the items on the invoice.'],
          ['Choose one currency', 'Say which amount applies if the exchange rate changes.'],
          ['Have a speaker of the language read it', 'A wrong translation of “included” leads to disputes.'],
          ['Add an owner and a date', 'Decide who updates the list and when.'],
        ],
        outro: 'The regulation requires an itemised breakdown with the invoice. Using the same items in the list makes this easier.',
      },
      {
        id: 'hatalar',
        title: 'Which mistakes damage trust?',
        bullets: [
          'Publishing a low starting price and quoting double in the call',
          'Calling the hotel and transfer “free” when the cost is added elsewhere',
          'Leaving an expired list online',
          'Crossing out an old price without a real discount',
          'Showing different amounts on the site, in messages and in the quote',
        ],
      },
    ],
    faq: [
      ['Will we lose patients if we do not publish prices?', 'Some may leave. If you give no figure, explain what determines the price and how soon the quote will arrive.'],
      ['Can we offer a package price?', 'Yes. Still show treatment, accommodation and transfer on separate lines and say who provides each service.'],
      ['How often should the list be updated?', 'When the exchange rate, materials or scope change. Check it before the expiry date even if nothing has changed.'],
      ['Why are the example amounts blank?', 'An average without a source would mislead you and the patient. Fill them in from your own costs.'],
    ],
    sources: [PRO_EN, REG_EN],
    related: { title: 'What comes next', text: `Our [landing page guide](${LANDING}) shows where to put prices. If you have no certificate yet, start with [authorisation](${CERTIFICATE}).` },
    cta: { title: 'Let us read your list before you publish it', text: 'We will check the included and not included columns as a patient would. Ask your lawyer about legal compliance.', button: 'Request a Consultation' },
  },
};

const ANTALYA_CHOICE_GUIDE = {
  path: ANTALYA_CHOICE,
  tr: {
    ...TR,
    serviceName: 'Antalya’da klinik veya acenta seçme rehberi',
    title: 'Antalya Sağlık Turizmi: Klinik mi, Acenta mı?',
    description: 'Antalya’da sağlık turizmi için doğrudan klinikle mi, acentayla mı ilerlemeli? Farkı, maliyet kalemleri, tatil ve kontrol planı, sorulacak sorular.',
    h1: 'Antalya’da sağlık turizmi: klinikle mi, acentayla mı?',
    lede: 'İkisi rakip değildir; farklı işleri yapar. Doğru seçim, yolculuğun ne kadarını kendiniz planlamak istediğinize bağlıdır.',
    answer: {
      title: 'Kısa cevap',
      text: 'Tedaviyi her durumda klinik verir. Randevusunu, otelini ve transferini kendisi ayarlayabilen kişi yetkili kliniğe doğrudan başvurabilir. Dil desteği, karşılama ve konaklamayı tek yerden isteyen kişi için yetkili acenta daha rahattır. İki yolda da hekimin adı, tedavi bedeli ve kontrol günleri yazılı istenmelidir.',
    },
    sections: [
      {
        id: 'fark',
        title: 'Doğrudan klinik ile acenta arasındaki fark ne?',
        table: {
          head: ['Konu', 'Doğrudan klinik', 'Yetkili acenta'],
          rows: [
            ['Tedavi kararı', 'Hekim', 'Yine hekim; acenta belgeyi iletir'],
            ['Dil', 'Kliniğin konuştuğu diller', 'En az iki yabancı dilde destek vermesi gerekir'],
            ['Otel ve transfer', 'Hasta ayarlar veya klinik yönlendirir', 'Acenta düzenler'],
            ['Ödeme', 'Tedavi bedeli kliniğe', 'Tedavi, konaklama ve danışmanlık ayrı kalemlerde'],
            ['Sorun çıkarsa', 'Klinikle görüşülür', 'Tıbbi konu klinik, yolculuk konusu acenta'],
          ],
        },
        outro: `Kuruluş türlerinin tamamı için [hangi firma ne iş yapar](${COMPANIES}) sayfasına bakın.`,
      },
      {
        id: 'kime',
        title: 'Hangi yol kime uygun?',
        items: [
          ['Antalya’yı tanıyorsanız', 'Doğrudan klinikle ilerlemek kolaydır. Kontrol günlerini aldıktan sonra oteli kendiniz seçersiniz.'],
          ['Yalnız geliyorsanız', 'Karşılama ve gece ulaşılacak kişi önemlidir. Bunu klinik sağlıyorsa acenta şart değildir.'],
          ['Dil bilmiyorsanız', 'Tercümanın kim olduğunu ve muayenede yanınızda olup olmayacağını sorun.'],
          ['Birden çok klinik arasında kaldıysanız', 'Acentanın size neden o kliniği önerdiğini ve aralarındaki ilişkiyi sorun.'],
        ],
      },
      {
        id: 'tatil',
        title: 'Tatil ile tedavi nasıl planlanır?',
        steps: [
          ['Önce tedavi tarihini alın', 'Otel ve gezi bundan sonra ayarlanır.'],
          ['Kısıtları hekime sorun', 'Güneş, deniz, havuz, alkol ve uçuş için ayrı ayrı cevap isteyin.'],
          ['Tatili öne almayı düşünün', 'Bazı tedavilerde gezmek işlemden önce daha rahattır. Bunu hekim söyler.'],
          ['Kontrol günlerini boş bırakın', 'Şehir dışı tur, kontrol günüyle çakışmamalıdır.'],
          ['Dönüşü esnek tutun', 'Değiştirilebilir bilet, uzayan bir kontrolde işe yarar.'],
        ],
      },
      {
        id: 'gorusme-sorulari',
        title: 'İkisine de sorulacak sorular',
        bullets: [
          'Yetki belgenizi ve tam ticari unvanınızı gönderir misiniz?',
          'Tedaviyi hangi hekim yapacak?',
          'Tutara neler dahil, neler değil?',
          'Kaç gün kalmam ve kaç kez kontrole gelmem gerekiyor?',
          'Planım muayenede değişirse ne olur?',
          'Döndükten sonra kime, hangi dilde yazacağım?',
        ],
        outro: `Antalya’da Bakanlık listelerinde 558 yetkili tesis saydık (27 Aralık 2026). Acentaların belgesini nasıl kontrol edeceğinizi [Antalya acentaları](${ANTALYA_AGENTS}) sayfasında anlattık.`,
      },
    ],
    faq: [
      ['Acentayla gitmek daha mı pahalı?', 'Danışmanlık ve organizasyon ücreti eklenebilir. Karşılaştırırken kendi ayarlayacağınız otel, transfer ve tercümanı da hesaba katın.'],
      ['Otel bana bir klinik önerdi, güvenebilir miyim?', 'Öneri başlangıç olabilir. Yine de kliniğin yetki belgesini ve hekimin adını kendiniz isteyin.'],
      ['Klinik acentayla çalıştığını söylemeli mi?', 'Hizmeti kimin verdiği hastaya açık olmalıdır. Kime ödeme yaptığınızı ve faturayı kimin keseceğini yazılı isteyin.'],
    ],
    sources: [FAC_TR, AG_TR, REG_TR],
    related: { title: 'Klinik veya acentaysanız', text: `Hastanın bu soruları size gelmeden önce sitenizde cevaplanmış olmalı. Tanıtım tarafı için [Antalya sağlık turizmi reklam ajansı](${ANTALYA_AGENCY}) sayfasına bakın. Bu sayfa tedavi önerisi değildir.` },
    cta: { title: 'Kliniğinizin cevaplarını hazırlayalım', text: 'Antalya’da klinik veya yetkili acentaysanız hastaların en çok sorduğu beş soruyu yazın. Hasta başvurusu almıyoruz.', button: 'Ön Görüşme Al' },
  },
  en: {
    ...EN,
    serviceName: 'Guide to choosing a clinic or agency in Antalya',
    title: 'Antalya Health Tourism: Clinic or Agency?',
    description: 'Should you go to a clinic in Antalya directly or through an agency? The differences, cost items, planning a holiday around check-ups and what to ask.',
    h1: 'Health tourism in Antalya: a clinic or an agency?',
    lede: 'They are not rivals; they do different jobs. The right choice depends on how much of the trip you want to plan yourself.',
    answer: {
      title: 'Short answer',
      text: 'The clinic provides the treatment in either case. If you can arrange your own appointment, hotel and transfer, you can apply to an authorised clinic directly. If you want language support, someone to meet you and accommodation from one place, an authorised agency is easier. Either way, ask for the physician’s name, the treatment cost and check-up dates in writing.',
    },
    sections: [
      {
        id: 'fark',
        title: 'What is the difference?',
        table: {
          head: ['Topic', 'Directly with a clinic', 'Authorised agency'],
          rows: [
            ['Treatment decision', 'The physician', 'Still the physician; the agency passes on documents'],
            ['Language', 'The languages the clinic speaks', 'Must offer support in at least two foreign languages'],
            ['Hotel and transfer', 'You arrange it or the clinic directs you', 'The agency arranges it'],
            ['Payment', 'Treatment cost to the clinic', 'Treatment, accommodation and consulting as separate items'],
            ['If something goes wrong', 'You talk to the clinic', 'Medical matters to the clinic, travel matters to the agency'],
          ],
        },
        outro: `See [which company does what](${COMPANIES}) for every type of company.`,
      },
      {
        id: 'kime',
        title: 'Which way suits whom?',
        items: [
          ['You know Antalya', 'Going directly to a clinic is easy. Choose a hotel after you have the check-up dates.'],
          ['You are travelling alone', 'Being met and having someone to call at night matter. If the clinic provides this, you do not need an agency.'],
          ['You do not speak the language', 'Ask who the interpreter is and whether they will be at the examination.'],
          ['You are choosing between clinics', 'Ask the agency why it recommends one and what its relationship with that clinic is.'],
        ],
      },
      {
        id: 'tatil',
        title: 'How do you combine a holiday with treatment?',
        steps: [
          ['Get the treatment date first', 'Arrange the hotel and trips afterwards.'],
          ['Ask the physician about limits', 'Get separate answers about sun, sea, pool, alcohol and flying.'],
          ['Consider the holiday first', 'With some treatments it is easier to travel around before the procedure. The physician will tell you.'],
          ['Keep check-up days free', 'Trips outside the city should not clash with them.'],
          ['Keep the return flexible', 'A ticket you can change helps if a check-up takes longer.'],
        ],
      },
      {
        id: 'gorusme-sorulari',
        title: 'What should you ask both?',
        bullets: [
          'Can you send your authorisation and full legal name?',
          'Which physician will treat me?',
          'What does the amount include and not include?',
          'How many days should I stay, and how many check-ups are there?',
          'What happens if my plan changes at the examination?',
          'Whom do I write to after I return, and in which language?',
        ],
        outro: 'We counted 558 authorised facilities in Antalya on the Ministry’s lists (27 December 2026).',
      },
    ],
    faq: [
      ['Is it more expensive to go through an agency?', 'A consulting and organisation fee may be added. When you compare, include the hotel, transfer and interpreter you would arrange yourself.'],
      ['My hotel recommended a clinic. Can I trust it?', 'It can be a starting point. Still ask for the clinic’s authorisation and the physician’s name yourself.'],
      ['Should a clinic say that it works with an agency?', 'Patients should know who provides each service. Ask in writing whom you are paying and who issues the invoice.'],
    ],
    sources: [FAC_EN, AG_EN, REG_EN],
    related: { title: 'If you are a clinic or agency', text: `Your website should answer these questions before patients ask. For promotion, see our [Antalya health tourism agency](${ANTALYA_AGENCY}) page. This page is not treatment advice.` },
    cta: { title: 'Let us prepare your clinic’s answers', text: 'If you are a clinic or authorised agency in Antalya, send us the five questions patients ask most. We do not take patient applications.', button: 'Request a Consultation' },
  },
};

export const CITY_GUIDES = [ANKARA_GUIDE, BURSA_GUIDE, IZMIR_AGENTS_GUIDE, IZMIR_MARKETING_GUIDE, PRICE_LIST_GUIDE, ANTALYA_CHOICE_GUIDE];
