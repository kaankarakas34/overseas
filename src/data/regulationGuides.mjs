// DENETIM-05: sağlık turizmi yönetmeliğinin madde madde rehberi. /saglik-turizmi-yonetmeligi bu sayfaya yönlenir (27.12.2026 kullanıcı onayı).
// Konu ayrımı: başvuru belgeleri ve ücret /saglik-turizmi-yetki-belgesi, tanıtım kuralları /blog/saglik-turizmi-reklam-mevzuati-2026 sayfasınındır.
// Dayanak: 26.04.2025 tarihli ve 32882 sayılı Resmî Gazete metni ile Lexpera konsolide metni (ikisi de 27.12.2026'da okundu).
// Konsolide metindeki yürütmeyi durdurma notu: Danıştay 10. Daire, 25.12.2025, E. 2025/3198, madde 6/3 "komplikasyon ve" ibaresi.
// İDDK 21.05.2026, YD İtiraz 2026/286: 6/1-c (sigorta) ve geçici 1/2 için durdurma kaldırıldı, 6/3 ibaresi durdurulmuş kaldı.

const REGULATION = 'https://www.resmigazete.gov.tr/eskiler/2025/04/20250426-2.htm';
const AMENDMENT = 'https://www.resmigazete.gov.tr/eskiler/2026/12/20261229-3.htm';
const INSPECTION = 'https://www.resmigazete.gov.tr/eskiler/2026/12/20261229-2.htm';
const CONSOLIDATED = 'https://www.lexpera.com.tr/mevzuat/yonetmelikler/uluslararasi-saglik-turizmi-ve-turistin-sagligi-hakkinda-yonetmelik-4';

const COURT = 'https://ozelhastaneler.org.tr/wp-content/uploads/2026/09/2YDItiraz_6624365485770459499.pdf';

const CERTIFICATE = '/saglik-turizmi-yetki-belgesi';
const RULES = '/blog/saglik-turizmi-reklam-mevzuati-2026';
const UNIT = '/blog/uluslararasi-hasta-departmani-nasil-kurulur';
const WHAT = '/saglik-turizmi/nedir';
const PARTNERS = '/saglik-turizmi/araci-kurumlar';

export const REGULATION_GUIDE = {
  path: '/uluslararasi-saglik-turizmi-yonetmeligi',
  tr: {
    guide: true, hasEnglish: true, lang: 'tr', serviceCategory: 'Rehber', updated: '2026-12-31',
    faqTitle: 'Sık sorulan sorular', sourcesTitle: 'Kaynaklar',
    serviceName: 'Sağlık turizmi yönetmeliği rehberi',
    title: 'Sağlık Turizmi Yönetmeliği: Madde Madde Rehber',
    description: 'Uluslararası sağlık turizmi yönetmeliği ne istiyor? 29 Aralık 2026 değişikliği, klinik ve aracı kuruluş yükümlülükleri, fatura, denetim ve iptal.',
    h1: 'Sağlık turizmi yönetmeliği ne istiyor?',
    lede: 'Yürürlükteki metin 26 Nisan 2025’te yayımlandı ve 2017 yönetmeliğini kaldırdı. Son değişiklik 29 Aralık 2026 tarihli. Aşağıda kliniği ve aracı kuruluşu ilgilendiren maddeler sade dille var.',
    answer: {
      title: 'Kısa cevap',
      text: 'Yönetmelik, yurt dışından hasta kabul eden sağlık tesislerine ve aracı kuruluşlara yetki belgesi şartı getirir. Ayrıca sağlık turizmi birimi, Portal kaydı, kayıtlı elektronik posta adresi ve ayrıntılı fatura ister. USHAŞ kuruluşları performans ölçütleriyle izler; kurala uymayanın belgesi askıya alınabilir veya iptal edilebilir.',
    },
    sections: [
      {
        id: 'degisiklik-2026',
        title: '29 Aralık 2026’da ne değişti?',
        intro: 'Değişiklik 33475 sayılı Resmî Gazete’de yayımlandı ve aynı gün yürürlüğe girdi.',
        table: {
          head: ['Konu', 'Önceki kural', 'Yeni kural'],
          rows: [
            ['Akreditasyon ve sertifika süresi', '31 Aralık 2026', '1 Temmuz 2028'],
            ['Aracı kuruluş belgesinin süresi', 'Süre yazmıyordu', 'Beş yıl; çalışan kuruluşların belgesi 1 Ocak 2032’ye kadar geçerli'],
            ['Aracı kuruluşun şubesi', 'Her şubeye ayrı belge', 'Kuruluşun belgesi şubede de geçerli'],
            ['Acil hastadan alınacak ücret', 'Üst sınır yazmıyordu', 'Kamu fiyat tarifesinin en fazla iki katı'],
            ['Performans ölçütleri', 'EK-2’de yazılıydı, yılda en az bir değerlendirme', 'EK-2 kalktı; ölçütler Portal’da ilan edilecek'],
            ['Bir yıl hiç hasta almamak', 'Tesisin ve aracının belgesi iptal', 'Yalnız aracı kuruluşun belgesi iptal'],
            ['Kayıtlı elektronik posta (KEP)', 'Şart değildi', 'Zorunlu; bugünkü belge sahipleri için son gün 1 Temmuz 2027'],
          ],
        },
        outro: `Başvuru belgeleri de değişti. Tesis listesi [yetki belgesi](${CERTIFICATE}), şirket listesi [aracı kuruluş belgesi](/blog/saglik-turizmi-araci-kurulus-yetki-belgesi) rehberinde. Aynı gün sağlık hizmetlerinin denetimi için ayrı bir yönetmelik de yayımlandı; o metin 1 Ocak 2027’de yürürlüğe giriyor ve aracı kuruluşları da kapsıyor. Ne istediğini [hukuk rehberinde](/saglik-turizmi-hukuku#denetim) özetledik.`,
      },
      {
        id: 'maddeler',
        title: 'Hangi madde neyi düzenliyor?',
        table: {
          head: ['Madde', 'Konu', 'Kliniğe etkisi'],
          rows: [
            ['4', 'Tanımlar', 'Kimin sağlık turisti sayıldığını belirler'],
            ['5', 'Yetki belgesi', 'Belgesiz faaliyet yapılamaz, belge devredilemez; aracı kuruluşta beş yıl geçerli'],
            ['6', 'Hizmet standartları', 'Akreditasyon veya sertifika, sorumluluk'],
            ['7', 'Sağlık turizmi birimi', 'Birim, yabancı dil ve sorumlu personel'],
            ['8', 'Kayıt ve bildirim', 'Kayıtlı bilgi sistemi, Portal girişi ve KEP adresi'],
            ['9', 'Performans', 'Portal’da ilan edilen ölçütlerle izleme'],
            ['10', 'Turistin sağlığı', 'Acil hastanın kabulü'],
            ['11 ve 12', 'Fiyat ve fatura', 'Tarifeye uyum, acil hastada üst sınır ve kalemli döküm'],
            ['13', 'Tanıtım', 'Kasım 2025 tanıtım yönetmeliğine uyum'],
            ['15 ve 16', 'Denetim ve yaptırım', 'Askı ve iptal'],
          ],
        },
      },
      {
        id: 'tesis',
        title: 'Sağlık turizmi yapan kurumların bilmesi gerekenler',
        items: [
          ['Akreditasyon veya sertifika', 'Hastane, tıp merkezi, tıbbi laboratuvar ve diyaliz merkezi TÜSKA akreditasyonu, diğer tesisler Bakanlık sertifikası alır. Son tarih 1 Temmuz 2028’dir.'],
          ['Sağlık turizmi birimi', 'Hasta kabulünden taburculuğa, faturadan tercümanlığa kadar işleri yürütür. En az bir çalışanın yabancı dili belgeli olmalıdır.'],
          ['Hastaya sorumlu kişi', 'Her sağlık turisti için bir personel belirlenir ve Portal’a kaydedilir.'],
          ['Kayıt sistemi', 'Bakanlıkta kayıtlı bir sağlık bilgi yönetim sistemi kullanılır. Hasta verisi [KVKK’ya uygun](/blog/saglik-turizminde-kvkk-gdpr) işlenir.'],
          ['Yetkili iş ortağı', 'Aracılık işi, yetki belgesi olmayan kişi veya kuruluştan alınamaz.'],
          ['Komplikasyon sigortası', 'Ameliyathanede yapılan cerrahi ve girişimsel işlemler için zorunludur. Danıştay kararlarını ve cezayı [komplikasyon sigortası](/blog/saglik-turizmi-komplikasyon-sigortasi) yazısında anlattık.'],
        ],
        outro: `Birimi kurmak için [uluslararası hasta departmanı](${UNIT}), başvuru belgeleri için [yetki belgesi](${CERTIFICATE}) rehberine bakın.`,
      },
      {
        id: 'araci',
        title: 'Aracı kuruluş neleri yerine getirmeli?',
        bullets: [
          'En az iki yabancı dilde, 7 gün 24 saat çağrı karşılayacak altyapı kurar veya bu hizmeti bir çağrı merkezinden ya da USHAŞ’tan alır.',
          'Yetki belgesi olmayan sağlık tesisine aracılık yapmaz.',
          'Adı, işletme adı veya markasıyla sağlık tesisi izlenimi vermez.',
          'Adres, personel ve ortaklık değişikliğini 15 iş günü içinde Portal’da günceller.',
          'Konaklama, ulaşım ve transferi yetkili seyahat acentası üzerinden yapar. Kendisi yetkili acentaysa doğrudan yürütebilir.',
          'Sağlık turizminde çalışan bütün personelini Portal’a kaydeder; en az biri sorumlu personeldir.',
          'Bir personel aynı anda ikiden fazla aracı kuruluşta çalışamaz.',
          'Hasta isterse konaklama, ulaşım, tercümanlık ve danışmanlık ücretlerinin dökümünü ücretsiz verir.',
        ],
        outro: `Tesis ile aracı arasındaki iş bölümünü [aracı kurumlar](${PARTNERS}) rehberinde anlattık.`,
      },
      {
        id: 'fatura',
        title: 'Faturada ve sitede ne olmalı?',
        table: {
          head: ['Alan', 'Yönetmelikteki kural'],
          rows: [
            ['Fatura', 'Satış fişi veya fatura zorunlu; ekinde hizmet dökümü ve birim fiyat bulunur'],
            ['İstenirse verilecekler', 'İlaç ve malzeme listesi, tahlil sonuçları ve görüntüler, dışarıdan alınanların reçeteleri; ücretsiz'],
            ['Fiyat', 'Bakanlığın sağlık turizmi fiyat tarifesindeki kurallara uyulur'],
            ['Acil hasta ve ani hastalık', 'Ücret, kamu sağlık hizmetleri fiyat tarifesinin iki katını aşamaz'],
            ['İnternet sitesi', 'Madde 13’teki site kuralı 29 Aralık 2026’da kalktı; site için tanıtım yönetmeliğinin 8. maddesi geçerli'],
            ['Sitedeki ad ve belge', 'Yurt dışına yönelik sitede tesisin adı ruhsatla uyumlu olur, yetki belgesi yayımlanır'],
          ],
        },
        outro: `Reklam ve sosyal medya için ayrı bir yönetmelik de uygulanır. Onu [reklam mevzuatı](${RULES}) yazısında açıkladık.`,
      },
      {
        id: 'yaptirim',
        title: 'Belge ne zaman askıya alınır veya iptal edilir?',
        table: {
          head: ['Durum', 'Sonuç'],
          rows: [
            ['Kontrol değerlendirmesinde “kısmen yeterli” kalmak', 'Üç ay askı'],
            ['Kontrol değerlendirmesinde “yetersiz” kalmak', 'Altı ay askı'],
            ['Askıdan sonraki ikinci kontrolde de yeterli olmamak', 'İptal'],
            ['Kayıtların uygunsuz tutulması', 'Altı ay askı; bir yıl içinde tekrarında iptal'],
            ['Aracı kuruluşun son bir yılda hiç faaliyet göstermemesi', 'İptal'],
            ['1 Temmuz 2028’den sonra akreditasyon veya sertifikanın eksik olması', 'Askı; bir yıl içinde tamamlanmazsa iptal'],
            ['Hastanın güvenliğini tehlikeye sokan acil durum', 'Durum düzelene kadar askı'],
          ],
        },
        outro: 'Denetim yaptırımıyla belgesi iptal edilen kuruluşa bir yıl boyunca yeni belge verilmez. İlk değerlendirmede eksik çıkarsa kontrol değerlendirmesi üç ay içinde yapılır.',
      },
      {
        id: 'danistay',
        title: 'Yargı kararıyla değişen bir yer var mı?',
        intro: 'Evet. Yönetmeliğin 6. maddesi, tesis ve aracı kuruluşu verdiği hizmetten sorumlu tutar. Danıştay Onuncu Dairesi 25 Aralık 2025’te bu maddedeki “komplikasyon ve” ifadesinin yürütmesini durdurdu (E. 2025/3198); üst kurul 21 Mayıs 2026’da bu bölümü değiştirmedi. Tıbbi kötü uygulamayla ilgili bölüm metinde duruyor.',
        outro: 'Yürütmeyi durdurma kesin karar değildir. Sözleşme ve sigorta metninizi hazırlarken güncel durumu hukuk danışmanınızla kontrol edin. Bu sayfa hukuki görüş yerine geçmez.',
      },
    ],
    faq: [
      ['2017 yönetmeliği hâlâ geçerli mi?', 'Hayır. 13 Temmuz 2017 tarihli yönetmelik, 26 Nisan 2025’te yayımlanan yeni metinle yürürlükten kaldırıldı.'],
      ['Tatildeyken hastalanan yabancıyı belgesiz klinik tedavi edebilir mi?', 'Ani hastalıkta ve acil durumda hizmet verilebilir; acil hasta gecikmeden kabul edilir. Ücret, kamu tarifesinin iki katını geçemez. Acil durumdan sonra devam niteliğindeki hizmetler ise yetki belgesi olmayan tesiste sunulamaz.'],
      ['Doğrudan başvuran hasta için aracı kuruluş şart mı?', 'Hayır. Yetkili sağlık tesisi, doğrudan başvuran sağlık turistini kabul edebilir.'],
      ['Uzaktan görüşme yapılabilir mi?', 'Uzaktan sağlık hizmeti ayrı bir yönetmeliğe bağlıdır. Tesis o kurallara uygun hizmet verebilir ve bunu Portal üzerinden ilan eder.'],
    ],
    sources: [
      ['Resmî Gazete 32882: Uluslararası Sağlık Turizmi ve Turistin Sağlığı Hakkında Yönetmelik', REGULATION],
      ['Resmî Gazete 33475, 29 Aralık 2026: yönetmelikte değişiklik yapan metin', AMENDMENT],
      ['Resmî Gazete 33475, 29 Aralık 2026: Sağlık Hizmetlerinin Denetimine İlişkin Usul ve Esaslar Hakkında Yönetmelik', INSPECTION],
      ['Lexpera: yönetmelik metni ve Danıştay notu', CONSOLIDATED],
      ['Danıştay İdari Dava Daireleri Kurulu, 21 Mayıs 2026, YD İtiraz No 2026/286', COURT],
    ],
    related: { title: 'Bundan sonra', text: `Kapsama kimin girdiğini örneklerle görmek için [sağlık turizmi nedir](${WHAT}) sayfasına, hasta hakları ve sorumluluk için [sağlık turizmi hukuku](/saglik-turizmi-hukuku) rehberine bakın.` },
    cta: { title: 'Sitenizi bu kurallarla karşılaştıralım', text: 'İnternet sitenizi ve kurum türünüzü yazın. Unvan, dil ve belge alanlarını birlikte kontrol edelim.', button: 'Ön Görüşme Al' },
  },
  en: {
    guide: true, hasEnglish: true, lang: 'en', serviceCategory: 'Guide', updated: '2026-12-31',
    faqTitle: 'Frequently asked questions', sourcesTitle: 'Sources',
    serviceName: 'Turkey’s health tourism regulation',
    title: 'Turkey’s Health Tourism Regulation, Explained',
    description: 'What Turkey’s health tourism regulation asks of clinics and facilitators, what changed on 29 December 2026, and when a certificate is cancelled.',
    h1: 'What does Turkey’s health tourism regulation require?',
    lede: 'The current text was published on 26 April 2025 and replaced the 2017 regulation. It was last amended on 29 December 2026. Here are the articles that matter to clinics and facilitators, in plain language.',
    answer: {
      title: 'Short answer',
      text: 'The regulation requires health facilities and facilitators that serve patients from abroad to hold an authorisation. It also asks for a health tourism unit, records on the Ministry’s Portal, a registered e-mail address and itemised invoices. USHAŞ monitors performance, and an authorisation can be suspended or cancelled.',
    },
    sections: [
      {
        id: 'degisiklik-2026',
        title: 'What changed on 29 December 2026?',
        intro: 'The amendment was published in Official Gazette no. 33475 and took effect the same day.',
        table: {
          head: ['Subject', 'Before', 'Now'],
          rows: [
            ['Accreditation and certificate deadline', '31 December 2026', '1 July 2028'],
            ['Validity of the facilitator certificate', 'No period stated', 'Five years; active facilitators keep theirs until 1 January 2032'],
            ['Facilitator branches', 'A separate certificate each', 'Covered by the company’s certificate'],
            ['Charges for emergency patients', 'No ceiling stated', 'At most twice the public health tariff'],
            ['Performance criteria', 'Listed in Annex 2, assessed at least once a year', 'Annex 2 repealed; criteria to be announced on the Portal'],
            ['A year without any patients', 'Facility and facilitator lost the certificate', 'Only the facilitator loses it'],
            ['Registered e-mail address (KEP)', 'Not required', 'Required; current holders have until 1 July 2027'],
          ],
        },
        outro: `The application documents changed too. See the [authorisation](${CERTIFICATE}) guide for facilities and the [facilitator certificate](/blog/saglik-turizmi-araci-kurulus-yetki-belgesi) guide for companies. A separate regulation on the inspection of health services was published the same day. It takes effect on 1 January 2027 and also covers facilitators. We summarise it in the [law guide](/saglik-turizmi-hukuku#denetim).`,
      },
      {
        id: 'maddeler',
        title: 'Which article covers what?',
        table: {
          head: ['Article', 'Subject', 'What it means for a clinic'],
          rows: [
            ['4', 'Definitions', 'Decides who counts as a health tourist'],
            ['5', 'Authorisation', 'No activity without it; not transferable; valid for five years for facilitators'],
            ['6', 'Service standards', 'Accreditation or certificate, and liability'],
            ['7', 'Health tourism unit', 'A unit, a foreign language and responsible staff'],
            ['8', 'Records and notification', 'A registered information system, Portal entries and a KEP address'],
            ['9', 'Performance', 'Monitoring against criteria announced on the Portal'],
            ['10', 'Tourist health', 'Accepting emergency patients'],
            ['11 and 12', 'Prices and invoices', 'Following the tariff, a ceiling for emergencies and itemised costs'],
            ['13', 'Promotion', 'Following the promotion regulation of November 2025'],
            ['15 and 16', 'Inspection and sanctions', 'Suspension and cancellation'],
          ],
        },
      },
      {
        id: 'tesis',
        title: 'What must a health facility do?',
        items: [
          ['Accreditation or certificate', 'Hospitals, medical centres, medical laboratories and dialysis centres need TÜSKA accreditation. Other facilities need a Ministry certificate. The deadline is 1 July 2028.'],
          ['Health tourism unit', 'It handles everything from admission to discharge, invoices and interpreting. At least one employee must have a documented foreign language.'],
          ['A person responsible for each patient', 'A staff member is named for every health tourist and registered on the Portal.'],
          ['Record system', 'The facility uses a health information system registered with the Ministry. Patient data is processed under [Turkey’s data protection law](/blog/saglik-turizminde-kvkk-gdpr).'],
          ['Authorised partners', 'Facilitation may not be bought from a person or company without an authorisation.'],
          ['Complication insurance', 'Mandatory for surgical and interventional procedures in an operating theatre. The rule was stayed in December 2025; the Council of State’s higher board lifted the stay on 21 May 2026.'],
        ],
        outro: `See our guides to the [international patient department](${UNIT}) and to [authorisation](${CERTIFICATE}) for the application documents.`,
      },
      {
        id: 'araci',
        title: 'What must a facilitator do?',
        bullets: [
          'Answer calls 24 hours a day, 7 days a week in at least two foreign languages, or buy this service from a call centre or USHAŞ.',
          'Do not act for a health facility without an authorisation.',
          'Do not use a name or brand that suggests a health facility.',
          'Update changes of address, staff and ownership on the Portal within 15 working days.',
          'Provide accommodation, travel and transfers through a licensed travel agency. If it is a licensed agency itself, it can do this directly.',
          'Register all health tourism staff on the Portal, at least one of them as the responsible person.',
          'Make sure no employee works for more than two facilitators at once.',
          'Give patients a free breakdown of accommodation, travel, interpreting and advice fees on request.',
        ],
        outro: `Our guide to [facilitators](${PARTNERS}) explains how the work is divided.`,
      },
      {
        id: 'fatura',
        title: 'What must invoices and websites include?',
        table: {
          head: ['Area', 'Rule in the regulation'],
          rows: [
            ['Invoice', 'A receipt or invoice is required, with a breakdown of services and unit prices'],
            ['On request', 'List of medicines and supplies, test results and images, prescriptions for items bought elsewhere; free of charge'],
            ['Price', 'The rules in the Ministry’s health tourism tariff apply'],
            ['Emergencies and sudden illness', 'Charges may not exceed twice the public health tariff'],
            ['Website', 'The website rule in Article 13 ended on 29 December 2026; Article 8 of the promotion regulation applies'],
            ['Name and certificate on the website', 'On a site for people abroad, the facility’s name matches its licence and the authorisation is published'],
          ],
        },
        outro: `A separate regulation covers advertising and social media. We explain it in our guide to the [advertising rules](${RULES}).`,
      },
      {
        id: 'yaptirim',
        title: 'When is an authorisation suspended or cancelled?',
        table: {
          head: ['Situation', 'Result'],
          rows: [
            ['“Partly sufficient” at the follow-up assessment', 'Three-month suspension'],
            ['“Insufficient” at the follow-up assessment', 'Six-month suspension'],
            ['Still not sufficient at the second follow-up after the suspension', 'Cancellation'],
            ['Records kept improperly', 'Six-month suspension; cancellation if repeated within a year'],
            ['A facilitator with no activity in the last year', 'Cancellation'],
            ['No accreditation or certificate after 1 July 2028', 'Suspension; cancellation if not completed within a year'],
            ['An urgent situation that endangers patients', 'Suspension until it is resolved'],
          ],
        },
        outro: 'An institution whose authorisation is cancelled through an inspection sanction cannot get a new one for a year. If the first assessment finds shortcomings, the follow-up takes place within three months.',
      },
      {
        id: 'danistay',
        title: 'Has a court changed any part of it?',
        intro: 'Yes. Article 6 makes the facility and the facilitator liable for the services they provide. On 25 December 2025 the Tenth Chamber of the Council of State stayed the words “complications and” in that article (E. 2025/3198), and the higher board left that part unchanged on 21 May 2026. The part on medical malpractice remains in the text.',
        outro: 'A stay is not a final judgment. Check the current position with your legal adviser when you prepare contracts and insurance. This page is not legal advice.',
      },
    ],
    faq: [
      ['Is the 2017 regulation still in force?', 'No. The text published on 26 April 2025 repealed the regulation of 13 July 2017.'],
      ['Can a clinic without an authorisation treat a visitor who falls ill on holiday?', 'It can treat a sudden illness or emergency, and emergency patients must be accepted without delay. Charges may not exceed twice the public tariff. Follow-on services after the emergency cannot be provided at a facility without an authorisation.'],
      ['Does a patient who applies directly need a facilitator?', 'No. An authorised health facility can accept health tourists who apply directly.'],
      ['Are remote consultations allowed?', 'Remote health services have their own regulation. A facility can provide them under those rules and announces this on the Portal.'],
    ],
    sources: [
      ['Official Gazette 32882: Regulation on International Health Tourism and Tourist Health (Turkish)', REGULATION],
      ['Official Gazette 33475, 29 December 2026: amendment to the regulation (Turkish)', AMENDMENT],
      ['Official Gazette 33475, 29 December 2026: regulation on the inspection of health services (Turkish)', INSPECTION],
      ['Lexpera: text with the Council of State note (Turkish)', CONSOLIDATED],
      ['Council of State higher board, 21 May 2026, no. 2026/286 (Turkish)', COURT],
    ],
    related: { title: 'What comes next', text: `See [what health tourism is](${WHAT}) for examples of who falls within the scope.` },
    cta: { title: 'Let us compare your website with these rules', text: 'Send us your website and type of institution. We will check the name, language and document sections with you.', button: 'Request a Consultation' },
  },
};
