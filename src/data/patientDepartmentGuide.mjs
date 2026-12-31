// /blog/uluslararasi-hasta-departmani-nasil-kurulur rehberinin tek kaynağı: React sayfası (TR ve EN) ve scripts/prerender.js (TR) buradan okur.
// Mevzuat cümlelerinin dayanağı: 26.04.2025 tarihli ve 32882 sayılı Resmî Gazete, madde 5, 6, 7, 8, 9, 12 ile EK-1/A, EK-2 ve EK-4 (25.12.2026'da okundu).
// Rol dağılımı, koordinatör görevleri ve kurulum adımları Overseas önerisidir; metinde yönetmelik şartından ayrı tutulur.

const REGULATION = 'https://www.resmigazete.gov.tr/eskiler/2025/04/20250426-2.htm';
const AMENDMENT = 'https://www.resmigazete.gov.tr/eskiler/2026/12/20261229-3.htm';
const NEW_ANNEXES = 'https://www.resmigazete.gov.tr/eskiler/2026/12/20261229-3-1.pdf';
const ANNEXES = 'https://www.resmigazete.gov.tr/eskiler/2025/04/20250426-2-1.pdf';

export const PATIENT_DEPARTMENT_GUIDE = {
  path: '/blog/uluslararasi-hasta-departmani-nasil-kurulur',
  guide: true,
  hasEnglish: true,
  lang: 'tr',
  serviceName: 'Uluslararası hasta departmanı kurma',
  serviceCategory: 'Rehber',
  updated: '2026-12-30',
  title: 'Uluslararası Hasta Departmanı Nasıl Kurulur? | Overseas',
  description: 'Hastanede uluslararası hasta departmanı kurmak için yönetmelik şartları, dil belgesi, ekip rolleri, hasta koordinatörünün görevleri ve ölçülecek süreler.',
  h1: 'Hastanede uluslararası hasta departmanı nasıl kurulur?',
  lede: 'Hastane, tıp merkezi ve klinik yöneticileri için kurulum rehberi. Yönetmeliğin istediğini ve bizim önerdiğimizi ayrı ayrı yazdık.',
  answer: {
    title: 'Kısa cevap',
    text: 'Yönetmelikteki adı “uluslararası sağlık turizmi birimi”dir ve yetki belgesi alan her sağlık tesisinde kurulması zorunludur. Birimde çalışanlardan en az biri yabancı dil bilmeli ve bunu belgelemelidir. Personel EKİP üzerinden bildirilir, her hastaya bir sorumlu personel atanır ve bu kişi HealthTürkiye portalına kaydedilir. İyi çalışan bir birim bunun üstüne üç şey ekler: tek başvuru kaydı, yazılı yanıt süresi ve net görev paylaşımı.',
  },
  sections: [
    {
      id: 'yonetmelik',
      title: 'Yönetmelik bu birimden ne istiyor?',
      intro: '26 Nisan 2025 tarihli yönetmeliğin 7. maddesi birimi, 8. maddesi kayıt düzenini anlatır. Aşağıdakiler tercih değil, şarttır.',
      table: {
        head: ['Konu', 'Şart', 'Dayanak'],
        rows: [
          ['Birimin işi', 'Kabul, kayıt, teşhis, tedavi, faturalandırma, taburculuk, tercümanlık ve aracı kuruluş işlerini koordine etmek', 'Madde 7/1'],
          ['Yabancı dil', 'Çalışanlardan en az birinin yabancı dil bilmesi ve belgelemesi', 'Madde 7/2'],
          ['Personel bildirimi', 'Birim çalışanlarının EKİP üzerinden il veya ilçe sağlık müdürlüğüne bildirilmesi', 'Madde 7/3'],
          ['Sorumlu personel', 'Her uluslararası hasta için bir kişinin belirlenip portala kaydedilmesi', 'Madde 7/4'],
          ['Turist hastalar', 'Tatildeyken hastalanan yabancılara da yönlendirme ve rehberlik verilmesi', 'Madde 7/5'],
          ['Portal kaydı', 'HealthTürkiye portalına üyelik; eksiksiz, doğru ve güncel veri girişi', 'Madde 8/4'],
        ],
      },
      outro: 'Birim, yetki belgesi başvurusunun da parçasıdır. Başvurunun tamamını [sağlık turizmi yetki belgesi](/saglik-turizmi-yetki-belgesi) rehberinde bulabilirsiniz.',
    },
    {
      id: 'dil-belgesi',
      title: 'Hangi dil belgesi geçerli?',
      intro: 'Yönetmeliğin EK-1/A listesi dört yol tanır. İngilizce ya da hizmet verilecek başka bir dil için bunlardan biri yeterlidir.',
      bullets: [
        'YÖK’ün yaptığı veya yaptırdığı sınavdan ya da ÖSYM’nin YDS sınavından 100 üzerinden en az 65 puan; ÖSYM’nin denk saydığı uluslararası belge de olur.',
        'Avrupa Dil Portfolyosu’na göre B2 düzeyini gösteren belge.',
        'En az doçent unvanı.',
        'Yabancı dilde eğitim veren bir bölümden ya da dil, edebiyat, öğretmenlik, mütercim tercümanlık gibi bir bölümden lisans diploması.',
      ],
      outro: 'Yönetmelik sağlık tesisi için “en az iki dil” demez; iki dilde 7 gün 24 saat çağrı karşılama şartı aracı kuruluşlar içindir (madde 6/2). Yine de Almanca konuşan hastaya reklam verip yalnız İngilizce yanıtlamak başvuru kaybettirir. Reklam verdiğiniz her dil için yanıt verecek birini planlayın.',
    },
    {
      id: 'roller',
      title: 'Ekipte kimler olmalı?',
      intro: 'Yönetmelik kadro sayısı vermez. Aşağıdaki dağılım bizim önerimizdir. Küçük bir klinikte bir kişi birkaç rolü birlikte yürütebilir; önemli olan her işin tek sahibinin olmasıdır.',
      table: {
        head: ['Rol', 'Sahip olduğu iş', 'Sık yapılan hata'],
        rows: [
          ['Birim sorumlusu', 'Portal ve EKİP kayıtları, süre takibi, aylık rapor', 'Görevin kâğıt üzerinde bir hekime yazılması'],
          ['Hasta koordinatörü', 'Hastanın ilk mesajdan kontrol randevusuna kadar tek muhatabı', 'Aynı kişinin hem satış hedefi hem tıbbi yanıt vermesi'],
          ['Değerlendiren hekim', 'Görüntü ve raporlara bakıp uygunluğu ve planı yazması', 'Koordinatörün hekim yerine tedavi önermesi'],
          ['Tercüman', 'Muayene, onam ve taburculuk görüşmeleri', 'Onam formunun çevrilmeden imzalatılması'],
          ['Finans', 'Yazılı teklif, fatura ve hizmet dökümü', 'Fiyatın mesajlaşmada kalması'],
          ['Pazarlama', 'Başvurunun hangi ülke ve reklamdan geldiğini kaydetmesi', 'Kaynağın sorulmadan silinmesi'],
        ],
      },
    },
    {
      id: 'koordinator',
      title: 'Hasta koordinatörünün görevleri nelerdir?',
      intro: 'Koordinatör hastaya tedavi önermez, süreci taşır. Görev tanımını yolculuğun aşamalarına göre yazmak en kolayıdır.',
      items: [
        ['Başvuru geldiğinde', 'Dili, ülkeyi, istenen tedaviyi ve uygun arama saatini kaydeder. Hastanın iletişim ve [veri iznini](/blog/saglik-turizminde-kvkk-gdpr) kontrol eder.'],
        ['Değerlendirme sırasında', 'Eksik rapor ve görüntüleri ister, dosyayı hekime iletir, hekimin yanıtını hastanın dilinde aktarır.'],
        ['Teklif aşamasında', 'Tedavi planını, dahil olan ve olmayan kalemleri, kalış süresini ve iptal koşulunu yazılı gönderir.'],
        ['Hasta geldiğinde', 'Karşılama, kayıt, tercüman ve randevuları sıraya koyar. Hasta soru soracağı kişinin adını bilir.'],
        ['Taburculukta', 'Epikriz, reçete, fatura ve hizmet dökümünün hastaya verildiğini doğrular.'],
        ['Döndükten sonra', 'Kontrol tarihlerini takip eder, şikâyeti kaydeder ve ilgili hekime ulaştırır.'],
      ],
    },
    {
      id: 'cok-dilli-ekip',
      title: 'Çok dilli iletişim ekibi nasıl yönetilir?',
      bullets: [
        'Dili reklamdan önce seçin. Yanıt verecek kişi yoksa o dilde kampanya açmayın.',
        'Her dil için bir asıl, bir yedek kişi yazın. İzin ve hastalık günleri böyle boş kalmaz.',
        'Hazır yanıtları önce Türkçe yazın, tıbbi kısmı hekime onaylatın, sonra çevirtin. Her çevirinin tarihini tutun.',
        'Tıbbi soruyu ayırın. Koordinatörün yanıtlayabileceği ve hekime gidecek soruların listesi duvarda değil, ekranda dursun.',
        'Mesai dışını açıkça söyleyin. Otomatik mesaj, hastaya ne zaman yanıt alacağını yazsın. Bu işi [chatbot](/blog/saglik-turizminde-chatbot) da yapabilir, ama tıbbi yanıt vermemelidir. Kurulum adımları [sağlık turizmi yapay zekâ otomasyonu](/hizmetler/yapay-zeka-otomasyon) sayfasındadır.',
        'Ayda bir kez her dilden birkaç yazışmayı okuyun. Hata çoğu zaman çeviride değil, eksik bırakılan bilgidedir.',
      ],
    },
    {
      id: 'olcutler',
      title: 'Birim hangi sayılarla değerlendirilir?',
      intro: 'USHAŞ; hasta memnuniyeti, yanıt süresi, randevu bekleme, şikâyet ve finansal performansı izler (madde 9). Bu ölçütlerin sınırları EK-2’de yazılıydı; ek 29 Aralık 2026’da kaldırıldı ve yenilerinin HealthTürkiye portalında ilan edileceği yazıldı. Yenileri çıkana kadar eski sınırları iç hedef olarak kullanabilirsiniz:',
      table: {
        head: ['Ölçüt', 'Yeterli', 'Kısmen yeterli', 'Yetersiz'],
        rows: [
          ['Hasta memnuniyeti (genel)', '%85 üstü', '%75–85', '%75 altı'],
          ['En geç 2 iş gününde (48 saat) yanıtlanan talep', '%90 üstü', '%80–90', '%80 altı'],
          ['Randevuyu 1 aydan az bekleyen hasta', '%90 üstü', '%80–90 arası', '%80’in altı'],
          ['Hasta şikâyeti', '%3 altı', '%3–5', '%5 üstü'],
          ['Önceki yıla göre ciro', 'En az %20 artış', '%1–20 artış', 'Aynı veya daha az'],
        ],
      },
      outro: 'Tablo eski EK-2’dendir, bugün bağlayıcı değildir. Hasta aynı anda birkaç kliniğe yazdığı için kendi hedefinizi daha kısa tutun. Başvurunun kalitesini ölçmek için [lead kalitesi rehberine](/blog/saglik-turizminde-lead-kalitesi), maliyetini hesaplamak için [hasta kazanma maliyeti rehberine](/blog/saglik-turizminde-hasta-kazanma-maliyeti) bakın.',
    },
    {
      id: 'kurulum',
      title: 'Birim adım adım nasıl kurulur?',
      steps: [
        ['Kapsamı yazın', 'Hangi branş, hangi ülke, hangi dil? Bir branş ve bir iki dille başlamak yönetimi kolaylaştırır.'],
        ['Sorumluyu ve yedeğini atayın', 'Dil belgesini, diplomayı ve çalışma belgesini dosyalayın. Personeli EKİP üzerinden bildirin.'],
        ['Tek kayıt yeri seçin', 'Telefon, form, WhatsApp ve aracı kuruluş başvuruları aynı listeye düşsün. Bunu [sağlık turizmi CRM](/hizmetler/saglik-turizmi-crm-yazilimi) ile kurabilirsiniz; adımlar [CRM kurulum rehberinde](/blog/saglik-turizmi-crm-nasil-kurulur).'],
        ['Yanıt akışını yazın', 'İlk yanıt, hekim değerlendirmesi ve teklif için ayrı süre koyun. Süre aşılınca kimin uyarılacağını belirleyin.'],
        ['Belgeleri hazırlayın', 'Onam, aydınlatma metni, teklif ve taburculuk belgelerini hizmet verdiğiniz dillerde hazırlayın.'],
        ['Üç deneme hastasıyla prova yapın', 'Ekipten biri hasta gibi yazsın. Aksayan yeri gerçek başvuru gelmeden düzeltin.'],
        ['Reklamı en son açın', 'Birim yanıt verebildiğini gösterdikten sonra bütçeyi artırın. Sıralamayı [reklam verme rehberinde](/saglik-turizmi-reklami-nasil-verilir) anlattık.'],
      ],
    },
    {
      id: 'araci-kurulus',
      title: 'Aracı kuruluşla iş nasıl bölünür?',
      intro: 'Hastane, doğrudan başvuran yabancı hastayı aracı olmadan kabul edebilir (madde 6/1-ç). Aracı kuruluşun yapması gereken işlerde ise yetki belgesi olmayan kişi veya kuruluştan hizmet alamaz (madde 6/1-e).',
      bullets: [
        'Çalışmadan önce yetki belgesini isteyin ve unvanı sözleşmedekiyle karşılaştırın.',
        'Hastanın sorumlu personelini yine hastane belirler; aracı kuruluş bunun yerine geçmez.',
        'Konaklama, ulaşım ve transferin kimde olduğunu, ücret dökümünü kimin vereceğini yazın.',
        'Aynı hasta iki kanaldan gelirse hangisinin sayılacağını baştan kararlaştırın.',
      ],
      outro: 'Aradaki farkı [aracı kurumlar](/saglik-turizmi/araci-kurumlar) sayfasında okuyabilirsiniz.',
    },
    {
      id: 'denetim',
      title: 'Denetimde ne sorulur?',
      intro: 'EK-4 denetim formu bu birimi ayrı bir başlıkta sorar. İlk tespitte öngörülen yaptırımlar şöyledir:',
      table: {
        head: ['Denetim sorusu', 'İlk tespitte ceza', 'Düzeltme süresi'],
        rows: [
          ['Birim kurulmuş mu?', 'Bir önceki ayın brüt hizmet gelirinin %1’i, en az 180.617 TL', '30 gün'],
          ['En az bir çalışanın belgeli yabancı dili var mı?', 'Yukarıdakiyle aynı oran ve alt sınır', 'Otuz gün'],
          ['Personel EKİP üzerinden bildirilmiş mi?', 'Bir önceki ayın brüt hizmet gelirinin %2’si, en az 90.308 TL', '15 gün'],
          ['Her hastaya sorumlu personel atanıp portala işlenmiş mi?', 'Personel bildirimiyle aynı oran ve alt sınır', 'On beş gün'],
        ],
      },
      outro: 'İkinci tespitte ceza bir kat artırılır, üçüncüde yetki belgesi iptal edilir. Tutarlar 29 Aralık 2026’da yenilenen formdandır ve her takvim yılı başında yeniden değerleme oranında artar; 1 Ocak 2027’den önce ilan edilen son oran yüzde 27,83’tür. Yönetmeliğin bazı hükümleri Danıştay’da dava konusu oldu; işlem yapmadan önce güncel metni ve tutarı kontrol edin.',
    },
  ],
  faqTitle: 'Sık sorulan sorular',
  faq: [
    ['Küçük bir klinik de bu birimi kurmak zorunda mı?', 'Uluslararası sağlık turizmi yetki belgesi alan her sağlık tesisi için şarttır; yönetmelik yatak sayısına veya büyüklüğe göre ayrım yapmaz. Küçük klinikte birim bir iki kişiden oluşabilir.'],
    ['Birimde kaç kişi çalışmalı?', 'Yönetmelik sayı vermez. En az birinin belgeli yabancı dili olmalıdır. Kadroyu başvuru sayınıza, dillerinize ve yanıt sürenize göre belirleyin.'],
    ['Tercüman kadrolu olmak zorunda mı?', 'Yönetmelik tercümanlığı birimin koordine edeceği işler arasında sayar, kadro şartı yazmaz. Dışarıdan tercümanla çalışıyorsanız gizlilik ve veri koruma koşullarını sözleşmeye ekleyin.'],
    ['Koordinatör hastaya tedavi önerebilir mi?', 'Bunu hekime bırakın. Koordinatör bilgiyi toplar, iletir ve randevuyu yönetir; uygunluğa ve tedavi planına hekim karar verir.'],
    ['Pazarlama ajansı bu birimin yerine geçer mi?', 'Hayır. Ajans başvuru getirir ve ölçer. Hastayı kabul eden, sorumlu personel atayan ve kayıtları tutan sağlık tesisidir.'],
  ],
  sourcesTitle: 'Kaynaklar',
  sources: [
    ['Resmî Gazete, 26 Nisan 2025, sayı 32882: Uluslararası Sağlık Turizmi ve Turistin Sağlığı Hakkında Yönetmelik', REGULATION],
    ['Resmî Gazete 33475, 29 Aralık 2026: yönetmelikte değişiklik yapan metin', AMENDMENT],
    ['29 Aralık 2026’da yenilenen ekler: EK-1/A, EK-1/B, EK-3/B, EK-4 ve EK-5', NEW_ANNEXES],
    ['Yönetmeliğin 2025’teki ekleri: kaldırılan EK-2 performans kriterleri', ANNEXES],
    ['Resmî Gazete 33440, 24 Kasım 2026: yeniden değerleme oranı yüzde 27,83', 'https://www.resmigazete.gov.tr/eskiler/2026/11/20261124-3.htm'],
  ],
  related: {
    title: 'Konuyu derinleştirin',
    text: 'Hastanenin bütün branşlarda dijital düzenini [hastane reklam ajansı](/hastane-reklam-ajansi) sayfasında anlattık. Bu rehber genel bilgidir, hukuki görüş yerine geçmez.',
  },
  cta: {
    title: 'Birim hazır, sırada başvuru var',
    text: 'Görüşmeye hizmet verdiğiniz dilleri, branşınızı ve bugünkü yanıt sürenizi getirin; hangi ülkeyle başlanacağını birlikte belirleyelim.',
    button: 'Strateji görüşmesi planla',
  },
};

export const PATIENT_DEPARTMENT_GUIDE_EN = {
  ...PATIENT_DEPARTMENT_GUIDE,
  lang: 'en',
  serviceName: 'Setting up an international patient department',
  serviceCategory: 'Guide',
  title: 'How to Set Up an International Patient Department | Overseas',
  description: 'What Turkish regulation requires of an international patient department: language proof, staff roles, coordinator duties, response times and audit questions.',
  h1: 'How do you set up an international patient department in a hospital?',
  lede: 'A set-up guide for managers of hospitals, medical centres and clinics in Turkey. We keep what the regulation requires apart from what we recommend.',
  answer: {
    title: 'Short answer',
    text: 'Turkish regulation calls it the “international health tourism unit”, and every health facility that holds the authorisation certificate must have one. At least one member of staff must speak a foreign language and prove it. Staff are reported through the Ministry’s EKİP system, and each patient gets a named contact who is recorded on the HealthTürkiye portal. A unit that works well adds three things: one enquiry record, a written response time and clear ownership of each task.',
  },
  sections: [
    {
      id: 'yonetmelik',
      title: 'What does the regulation require?',
      intro: 'Article 7 of the regulation dated 26 April 2025 describes the unit and Article 8 covers record keeping. These points are mandatory.',
      table: {
        head: ['Subject', 'Requirement', 'Basis'],
        rows: [
          ['Scope of the unit', 'Coordinate admission, registration, diagnosis, treatment, billing, discharge, interpreting and work with facilitators', 'Article 7/1'],
          ['Foreign language', 'At least one member of staff speaks a foreign language and documents it', 'Article 7/2'],
          ['Staff notification', 'Unit staff are reported to the local health directorate through EKİP', 'Article 7/3'],
          ['Named contact', 'One person is assigned to each international patient and recorded on the portal', 'Article 7/4'],
          ['Tourists who fall ill', 'Foreign visitors who need care during a stay also receive guidance', 'Article 7/5'],
          ['Portal record', 'Membership of the HealthTürkiye portal with complete, correct and current data', 'Article 8/4'],
        ],
      },
      outro: 'The unit is also part of the application for the certificate. The whole process is in our [health tourism authorisation guide](/saglik-turizmi-yetki-belgesi).',
    },
    {
      id: 'dil-belgesi',
      title: 'Which language documents count?',
      intro: 'Annex 1/A accepts four routes. One of them is enough, for English or for another language you serve patients in.',
      bullets: [
        'At least 65 out of 100 in an exam run or commissioned by the Council of Higher Education or in the national YDS exam, or an international certificate that ÖSYM treats as equivalent.',
        'A document showing level B2 of the European Language Portfolio.',
        'The academic title of associate professor or higher.',
        'A bachelor’s degree taught in a foreign language, or in a field such as languages, literature, teaching or translation.',
      ],
      outro: 'The regulation does not ask health facilities for two languages. The rule on answering calls in two languages around the clock applies to facilitators (Article 6/2). Even so, advertising in German and replying only in English loses enquiries. Plan a person for every language you advertise in.',
    },
    {
      id: 'roller',
      title: 'Who should be on the team?',
      intro: 'The regulation sets no headcount. The split below is our recommendation. In a small clinic one person can hold several roles, as long as every task has a single owner.',
      table: {
        head: ['Role', 'Owns', 'Common mistake'],
        rows: [
          ['Unit manager', 'Portal and EKİP records, response times, monthly report', 'Naming a doctor on paper only'],
          ['Patient coordinator', 'Being the one contact from first message to follow-up', 'Giving the same person sales targets and medical questions'],
          ['Assessing doctor', 'Reviewing images and reports, then writing suitability and plan', 'Letting a coordinator suggest treatment'],
          ['Interpreter', 'Consultation, consent and discharge conversations', 'Having consent forms signed without translation'],
          ['Finance', 'Written quote, invoice and itemised list', 'Leaving the price in a chat message'],
          ['Marketing', 'Recording which country and campaign an enquiry came from', 'Losing the source before anyone asks'],
        ],
      },
    },
    {
      id: 'koordinator',
      title: 'What does a patient coordinator do?',
      intro: 'A coordinator does not suggest treatment. They carry the process. The easiest way to write the job description is by stage.',
      items: [
        ['When the enquiry arrives', 'Records language, country, requested treatment and a good time to call. Checks contact and [data consent](/blog/saglik-turizminde-kvkk-gdpr).'],
        ['During assessment', 'Asks for missing reports and images, passes the file to the doctor and relays the answer in the patient’s language.'],
        ['At the quote stage', 'Sends the treatment plan, what is and is not included, length of stay and cancellation terms in writing.'],
        ['On arrival', 'Puts reception, registration, interpreter and appointments in order. The patient knows whom to ask.'],
        ['At discharge', 'Confirms that the patient has the medical summary, prescription, invoice and itemised list.'],
        ['Back at home', 'Follows up check dates, records complaints and passes them to the right doctor.'],
      ],
    },
    {
      id: 'cok-dilli-ekip',
      title: 'How do you manage a multilingual team?',
      bullets: [
        'Choose the language before the campaign. If nobody can reply, do not advertise in it.',
        'Name a main and a backup person for each language, so leave and sick days are covered.',
        'Write standard replies in one language first, have a doctor approve the medical part, then translate. Date every version.',
        'Separate medical questions. Keep a list of what a coordinator may answer and what goes to the doctor.',
        'Be open about out-of-hours. The automatic message should say when a reply will come. A [chatbot](/blog/saglik-turizminde-chatbot) can do this, but it should not give medical answers.',
        'Read a few conversations in every language once a month. The problem is often missing information, not translation.',
      ],
    },
    {
      id: 'olcutler',
      title: 'Which numbers is the unit judged on?',
      intro: 'The state company USHAŞ monitors satisfaction, response time, waiting time, complaints and financial performance (Article 9). The limits used to be in Annex 2, which was repealed on 29 December 2026; new ones will be announced on the HealthTürkiye portal. Until then you can use the old limits as internal targets:',
      table: {
        head: ['Criterion', 'Sufficient', 'Partly sufficient', 'Insufficient'],
        rows: [
          ['Patient satisfaction (overall)', 'Above 85%', '75–85%', 'Below 75%'],
          ['Requests answered within 2 working days (48 hours)', 'Above 90%', '80–90%', 'Below 80%'],
          ['Patients waiting less than 1 month for an appointment', 'Over 90%', 'From 80% to 90%', 'Under 80%'],
          ['Patient complaints', 'Below 3%', '3–5%', 'Above 5%'],
          ['Turnover compared with last year', 'At least 20% higher', '1–20% higher', 'Equal or lower'],
        ],
      },
      outro: 'The table comes from the old Annex 2 and is no longer binding. Patients often write to several clinics at once, so set a shorter target. To judge enquiries, see our [lead quality guide](/blog/saglik-turizminde-lead-kalitesi); for cost, see the [patient acquisition cost guide](/blog/saglik-turizminde-hasta-kazanma-maliyeti).',
    },
    {
      id: 'kurulum',
      title: 'How do you set it up, step by step?',
      steps: [
        ['Write down the scope', 'Which specialty, which country, which language? One specialty and one or two languages are easier to run.'],
        ['Appoint a manager and a backup', 'File the language proof, diploma and work document. Report the staff through EKİP.'],
        ['Choose one place for records', 'Phone, form, WhatsApp and facilitator enquiries should land in one list. A [health tourism CRM](/hizmetler/saglik-turizmi-crm-yazilimi) can do this; our [CRM setup guide](/blog/saglik-turizmi-crm-nasil-kurulur) lists the steps.'],
        ['Write the response flow', 'Set separate times for first reply, medical review and quote. Decide who is alerted when time runs out.'],
        ['Prepare the documents', 'Have consent, privacy notice, quote and discharge papers ready in every language you serve.'],
        ['Rehearse with three test patients', 'Let a colleague write in as a patient. Fix what breaks before real enquiries come.'],
        ['Open advertising last', 'Raise the budget once the unit has shown it can reply. The order is explained in our [advertising guide](/saglik-turizmi-reklami-nasil-verilir).'],
      ],
    },
    {
      id: 'araci-kurulus',
      title: 'How do you share work with a facilitator?',
      intro: 'A hospital may accept a foreign patient who applies directly, without a facilitator (Article 6/1-ç). For work that belongs to a facilitator, it may not use a person or company without the certificate (Article 6/1-e).',
      bullets: [
        'Ask for the certificate first and compare the company name with the contract.',
        'The hospital still assigns the patient’s named contact. The facilitator does not replace that person.',
        'Write down who handles accommodation, travel and transfer, and who gives the patient the cost breakdown.',
        'Agree in advance which channel counts when the same patient arrives through both.',
      ],
      outro: 'The difference is explained on our [facilitators](/saglik-turizmi/araci-kurumlar) page.',
    },
    {
      id: 'denetim',
      title: 'What do inspectors ask?',
      intro: 'The Annex 4 inspection form has its own heading for this unit. These are the sanctions listed for a first finding:',
      table: {
        head: ['Inspection question', 'Fine at first finding', 'Time to correct'],
        rows: [
          ['Has the unit been set up?', '1% of the previous month’s gross service revenue, at least TRY 180,617', '30 days'],
          ['Does at least one employee have documented language skills?', 'Same rate and floor as above', 'Thirty days'],
          ['Have staff been reported through EKİP?', '2% of the previous month’s gross service revenue, at least TRY 90,308', '15 days'],
          ['Is a named contact assigned to each patient and entered on the portal?', 'Same rate and floor as staff notification', 'Fifteen days'],
        ],
      },
      outro: 'A second finding doubles the fine and a third cancels the certificate. The amounts come from the form renewed on 29 December 2026 and rise at the start of each calendar year by the official revaluation rate; the last rate announced before 1 January 2027 is 27.83 per cent. Some provisions have been challenged before the Council of State, so check the current text and amounts before you act.',
    },
  ],
  faqTitle: 'Frequently asked questions',
  faq: [
    ['Does a small clinic need this unit too?', 'Yes, if it holds the international health tourism certificate. The regulation makes no distinction by size or number of beds. In a small clinic the unit can be one or two people.'],
    ['How many people should work in it?', 'The regulation gives no number. At least one must have documented foreign language skills. Decide the rest by enquiry volume, languages and response time.'],
    ['Must the interpreter be an employee?', 'The regulation lists interpreting among the tasks the unit coordinates and does not require a staff position. If you use an outside interpreter, add confidentiality and data protection terms to the contract.'],
    ['Can a coordinator recommend treatment?', 'Leave that to the doctor. The coordinator collects and passes on information and manages appointments. The doctor decides on suitability and the treatment plan.'],
    ['Can a marketing agency replace the unit?', 'No. An agency brings and measures enquiries. The health facility accepts the patient, assigns the named contact and keeps the records.'],
  ],
  sourcesTitle: 'Sources (in Turkish)',
  sources: [
    ['Official Gazette, 26 April 2025, no. 32882: Regulation on International Health Tourism and Tourist Health', REGULATION],
    ['Official Gazette 33475, 29 December 2026: amendment to the regulation (Turkish)', AMENDMENT],
    ['Annexes renewed on 29 December 2026: 1/A, 1/B, 3/B, 4 and 5 (Turkish)', NEW_ANNEXES],
    ['The 2025 annexes: repealed Annex 2 performance criteria (Turkish)', ANNEXES],
    ['Official Gazette 33440, 24 November 2026: revaluation rate of 27.83 per cent (Turkish)', 'https://www.resmigazete.gov.tr/eskiler/2026/11/20261124-3.htm'],
  ],
  related: {
    title: 'Read more',
    text: 'Our [hospital advertising agency](/hastane-reklam-ajansi) page covers digital work across all departments. This guide is general information, not legal advice.',
  },
  cta: {
    title: 'The unit is ready. Enquiries come next.',
    text: 'Bring your languages, your specialty and your current response time, and we will decide together which country to start with.',
    button: 'Plan a strategy call',
  },
};
