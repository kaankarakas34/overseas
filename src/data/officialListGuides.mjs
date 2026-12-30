// Mevzuat özeti (CNT-12) ile merkez ve acenta listesi rehberlerinin (CNT-15) iki dildeki tek kaynağı; healthTourismGuides.mjs listesi üzerinden yayınlanır.
// Konu ayrımı: mevzuat yazısı hangi kuralın hangi işe uygulandığını gösterir; madde ayrıntısı /uluslararasi-saglik-turizmi-yonetmeligi,
// reklam şartları /blog/saglik-turizmi-reklam-mevzuati-2026 sayfasındadır. Acenta yazısı yalnız listeden doğrulamayı, merkez yazısı şehir ve tesis türünü anlatır.
// Şehir sayıları Bakanlık listelerinden 27 Aralık 2026'da sayıldı (cityGuides.mjs, placePagesCities.mjs ile aynı). Madde ve yaptırımlar Resmî Gazete metnine dayanır.

const RULE = 'https://www.resmigazete.gov.tr/eskiler/2025/04/20250426-2.htm';
const ANNEX = 'https://www.resmigazete.gov.tr/eskiler/2025/04/20250426-2-1.pdf';
const AMENDMENT = 'https://www.resmigazete.gov.tr/eskiler/2026/12/20261229-3.htm';
const INSPECTION = 'https://www.resmigazete.gov.tr/eskiler/2026/12/20261229-2.htm';
const NEW_ANNEXES = 'https://www.resmigazete.gov.tr/eskiler/2026/12/20261229-3-1.pdf';
const PROMO = 'https://www.resmigazete.gov.tr/eskiler/2025/11/20251112-2.htm';
const FACILITIES = 'https://shgmturizmdb.saglik.gov.tr/TR-76664/yetkili-saglik-tesisleri.html';
const AGENTS = 'https://healthturkiye.gov.tr/tr/agency';
const NOTICE = 'https://shgmturizmdb.saglik.gov.tr/TR-118173/uluslararasi-saglik-turizmi-yetki-belgesi-sahibi-araci-kuruluslar.html';

const DETAIL = '/uluslararasi-saglik-turizmi-yonetmeligi';
const AD_RULES = '/blog/saglik-turizmi-reklam-mevzuati-2026';
const LEGAL = '/saglik-turizmi-hukuku';
const CERT = '/saglik-turizmi-yetki-belgesi';
const FORMS = '/blog/saglik-turizmi-yetki-belgesi-basvuru-formlari';
const FACILITATOR_CERT = '/blog/saglik-turizmi-araci-kurulus-yetki-belgesi';
const FACILITATORS = '/saglik-turizmi/araci-kurumlar';
const HOW_AGENCIES = '/saglik-turizmi/acentalari';
const TURSAB = '/blog/tursab-saglik-turizmi-belgesi-farki';
const COMPANIES = '/saglik-turizmi/firmalari';
const UNIT = '/blog/uluslararasi-hasta-departmani-nasil-kurulur';
const AGENCY_LIST = '/blog/turkiyede-saglik-turizmi-yapan-acentalar';
const CENTRES = '/blog/turkiyede-saglik-turizmi-merkezleri';
const FACILITATOR_MARKETING = '/saglik-turizmi-araci-kurulus-pazarlama';
const DIGITAL = '/saglik-turizmi-dijital-pazarlama';
const ISTANBUL = '/istanbul-saglik-turizmi';
const ANTALYA = '/antalya-saglik-turizmi';
const IZMIR = '/izmir-saglik-turizmi/pazarlama';
const ANKARA = '/ankara-saglik-turizmi';
const BURSA = '/bursa-saglik-turizmi';

const TR = { guide: true, hasEnglish: true, lang: 'tr', serviceCategory: 'Rehber', updated: '2026-12-27', faqTitle: 'Sık sorulan sorular', sourcesTitle: 'Kaynaklar' };
const EN = { guide: true, hasEnglish: true, lang: 'en', serviceCategory: 'Guide', updated: '2026-12-27', faqTitle: 'Frequently asked questions', sourcesTitle: 'Sources' };

const RULES_2026 = {
  path: '/blog/saglik-bakanligi-saglik-turizmi-mevzuati-2026',
  tr: {
    ...TR, updated: '2026-12-30',
    serviceName: 'Sağlık turizmi mevzuatı 2026 özeti',
    title: 'Sağlık Bakanlığı Sağlık Turizmi Mevzuatı 2026 Özeti',
    description: 'Sağlık Bakanlığı sağlık turizmi mevzuatı 2026: yürürlükteki iki yönetmelik, kalkan eski kurallar, 29 Aralık değişikliği ve hangi işte hangi madde geçerli.',
    h1: 'Sağlık Bakanlığı sağlık turizmi mevzuatı 2026: hangi kural geçerli?',
    lede: 'İnternette hâlâ 2017 ve 2023 tarihli kuralları anlatan sayfalar var. İkisi de yürürlükten kalktı. Son değişiklik ise 29 Aralık 2026’da yayımlandı.',
    answer: {
      title: 'Kısa cevap',
      text: 'Sağlık turizminde 2026’da iki temel yönetmelik geçerlidir. 26 Nisan 2025 tarihli yönetmelik yetki belgesini, sağlık turizmi birimini, kaydı ve denetimi düzenler; 29 Aralık 2026’da değiştirildi. 12 Kasım 2025 tarihli yönetmelik sağlıkta tanıtımı düzenler. 2017 tarihli sağlık turizmi ve 2023 tarihli tanıtım yönetmelikleri yürürlükten kalkmıştır.',
    },
    sections: [
      {
        id: 'eski-yeni',
        title: 'Hangi yönetmelik kalktı, yerine ne geldi?',
        table: {
          head: ['Konu', 'Artık geçerli olmayan', 'Bugün geçerli olan'],
          rows: [
            ['Sağlık turizmi faaliyeti', '13 Temmuz 2017 tarihli yönetmelik', '26 Nisan 2025, sayı 32882; 29 Aralık 2026 değişikliğiyle'],
            ['Sağlık tesisi ve aracı kuruluş denetimi', '17 Kasım 2023 tarihli yönetmelik (31 Aralık 2026’ya kadar)', '29 Aralık 2026, sayı 33475; 1 Ocak 2027’de yürürlüğe giriyor'],
            ['Sağlıkta tanıtım ve bilgilendirme', '29 Temmuz 2023 tarihli yönetmelik', '12 Kasım 2025, sayı 33075'],
          ],
        },
        outro: 'Bir danışman veya sözleşme eski tarihi yazıyorsa hangi metne baktığını sorun. Eski forma göre hazırlanan başvuru dosyası eksik kalabilir.',
      },
      {
        id: 'is-kural',
        title: 'Yapacağınız iş hangi kurala bağlı?',
        table: {
          head: ['Yapacağınız iş', 'Bakılacak kural', 'Ayrıntısı'],
          rows: [
            ['Yurt dışından hasta kabul etmek', '2025 sağlık turizmi yönetmeliği, madde 5', `[Yetki belgesi](${CERT})`],
            ['Hastayı kliniğe yönlendirmek', 'Aynı yönetmelik, madde 5 ve 6', `[Aracı kuruluş belgesi](${FACILITATOR_CERT})`],
            ['Yabancı hasta birimi kurmak', 'Aynı yönetmelik, madde 7', `[Hasta departmanı](${UNIT})`],
            ['Hastayı ve personeli kaydetmek', 'Aynı yönetmelik, madde 8', `[Yönetmelik rehberi](${DETAIL})`],
            ['Yurt dışına reklam vermek', 'Kasım 2025 tanıtım yönetmeliği, madde 8', `[Reklam mevzuatı](${AD_RULES})`],
            ['Onam ve hasta kaydı', 'Hasta Hakları Yönetmeliği ve KVKK', `[Sağlık turizmi hukuku](${LEGAL})`],
          ],
        },
        outro: 'Yönetmeliğin tamamını madde madde okumak için uluslararası sağlık turizmi yönetmeliği rehberine geçin. Bu sayfa yalnız doğru yere yönlendirir.',
      },
      {
        id: 'tesis-araci',
        title: 'Sağlık tesisi ve aracı kuruluş için ne farklı?',
        table: {
          head: ['Konu', 'Sağlık tesisi', 'Aracı kuruluş'],
          rows: [
            ['Belgeyi veren', 'Sağlık Bakanlığı', 'USHAŞ'],
            ['Başvuru yeri', 'EKİP', 'USHAŞ'],
            ['Belge listesi', 'EK-1/A', 'EK-1/B'],
            ['Yapabileceği iş', 'Muayene ve tedavi', 'Danışmanlık ve organizasyon; tedavi yapamaz'],
            ['Yurt dışı tanıtımı', 'Yapabilir', 'Aracılık hizmetiyle sınırlı yapabilir'],
          ],
        },
        outro: `Dosyada istenen evrak [başvuru formları](${FORMS}) yazısında tek tek açıklanıyor.`,
      },
      {
        id: 'yil-sonu',
        title: '29 Aralık 2026 değişikliğinden sonra hangi tarihler önemli?',
        intro: 'Akreditasyon için yıl sonunda dolacak süre uzatıldı. Takviminize yazılacak tarihler bunlar:',
        table: {
          head: ['Tarih', 'Kim?', 'Ne yapılmalı?'],
          rows: [
            ['1 Ocak 2027', 'Tesis ve aracı kuruluş', `[Yeni denetim yönetmeliği](${LEGAL}#denetim) yürürlüğe giriyor`],
            ['Mayıs 2027’nin son haftası', 'Tesis ve aracı kuruluş', 'Yıllık öz denetimi tamamlamak'],
            ['30 Haziran 2027', 'Hastane, diş tesisi, tıp merkezi ve poliklinik', `[Hasta ve çalışan hakları birimini](${LEGAL}#sikayet) kurmak; Bakanlık süreyi altı ay uzatabilir`],
            ['1 Temmuz 2027', 'Bugün belgesi olan tesis ve aracı kuruluş', 'Kayıtlı elektronik posta (KEP) adresi alıp portala bildirmek'],
            ['1 Temmuz 2027', 'Bugün belgesi olan aracı kuruluş', 'Personel eğitimini tamamlamak; sağlık tesisi izlenimi veren adı veya markayı değiştirmek'],
            ['1 Temmuz 2028', 'Sağlık tesisi', 'Hastane, tıp merkezi, tıbbi laboratuvar ve diyaliz merkezinde TÜSKA akreditasyonu; diğerlerinde Bakanlık sertifikası'],
            ['1 Ocak 2032', 'Bugün belgesi olan aracı kuruluş', 'Belgeyi yenilemiş olmak; başvuru en az 60 gün önce'],
          ],
        },
        outro: 'Kendi durumunuzu İl Sağlık Müdürlüğü’ne yazılı sorun. Telefonla alınan bilgi dosyaya girmez.',
      },
      {
        id: 'pazarlama',
        title: 'Mevzuata göre pazarlama kontrol listesi',
        steps: [
          ['Yetki', 'Yurt dışına sponsorlu tanıtımı yetki belgeli kuruluş yapar.'],
          ['Ayrı mecra', 'Yurt dışına yönelik ayrı site veya hesap, Türkçe dışında dil.'],
          ['Hedef', 'Reklamda Türkiye seçilmez, konum ayarının ekran görüntüsü saklanır.'],
          ['Zorunlu bilgi', 'Yetki belgesi, tesis için HealthTürkiye logosu ve varsa akreditasyon veya sertifika görünür.'],
          ['Unvan', 'Sitedeki ad belgeyle, hekimin unvanı tesciliyle aynıdır.'],
          ['Fiyat', 'Yetkili kuruluş yurt dışına indirim ve fiyat duyurusu yapabilir. Hedef ülkenin kuralı ayrıca kontrol edilir.'],
          ['Metin', '“En iyi klinik”, “sıfır risk” ve kesin sonuç sözü çıkarılır.'],
        ],
        outro: 'Türkiye’deki kişilere yönelik sağlık hizmeti reklamı ise yasaktır. Yetki belgesi bu yasağı kaldırmaz.',
      },
      {
        id: 'yaptirim',
        title: 'Yetkisiz sağlık turizmi yapana ne olur?',
        intro: 'Yönetmeliğin ekindeki denetim formları yaptırımı tespit sayısına göre artırır.',
        table: {
          head: ['Durum', 'Yaptırım'],
          rows: [
            ['Belgesiz tesis, ilk tespit', 'Hizmet durdurulur; en az 451.544 TL olmak üzere önceki ayın brüt gelirinin yüzde 5’i kadar ceza ve suç duyurusu'],
            ['Belgesiz tesis, üçüncü tespit', 'Ruhsat veya faaliyet izni iptal edilir'],
            ['Belgesiz aracı', 'Faaliyet durdurulur, en az 451.544 TL ceza ve suç duyurusu'],
            ['Belgesiz aracıyla çalışan tesis, ilk tespit', 'Sağlık turizmi faaliyeti üç ay durdurulur'],
          ],
        },
        outro: 'Tutarlar 29 Aralık 2026’da yenilenen formlardaki alt sınırdır ve her takvim yılı başında yeniden değerleme oranında artar. 1 Ocak 2027’den önce ilan edilen son oran yüzde 27,83’tür. Güncel rakamı İl Sağlık Müdürlüğü’nden veya avukatınızdan öğrenin.',
      },
      {
        id: 'takip',
        title: 'Değişiklik nasıl takip edilir?',
        bullets: [
          'Yönetmelik için Resmî Gazete, belge ve liste duyuruları için Bakanlığın sağlık turizmi sayfası',
          'Okuduğunuz sayfanın tarihini ve kaynağını kontrol etmek',
          'Mahkeme kararlarını ayrıca sormak; bir madde metinde dursa da uygulaması durdurulmuş olabilir',
          'Kurumda her ay bu işe bakan bir kişiyi yazmak',
        ],
        outro: 'Bu sayfa genel bilgidir, hukuki görüş yerine geçmez. Kararınızı sağlık hukuku çalışan bir avukatla verin.',
      },
    ],
    faq: [
      ['2023 tarihli tanıtım yönetmeliği hâlâ geçerli mi?', 'Hayır. 12 Kasım 2025’te yayımlanan yeni yönetmelikle yürürlükten kaldırıldı.'],
      ['2026’da yeni bir sağlık turizmi yönetmeliği çıktı mı?', `Yeni bir yönetmelik çıkmadı, 2025 metni 29 Aralık 2026’da değiştirildi. Akreditasyon süresi, aracı kuruluş belgesinin geçerliliği ve şube kuralı değişti; önceki ve yeni kuralı yan yana [yönetmelik rehberinde](${DETAIL}#degisiklik-2026) yazdık.`],
      ['Yurt dışına reklam hedeflemesinde Türkiye’yi seçmemek yeterli mi?', 'Hayır. Yetki belgesi, ayrı mecra, Türkçe dışındaki dil ve zorunlu bilgiler de gerekir.'],
      ['Reklam ajansının yetki belgesi olması gerekir mi?', 'Yalnız kuruma tanıtım hizmeti veriyorsa gerekmez; [sağlık turizmi reklam ajansı](/) olarak biz bu gruptayız. Hastaya tedavi organizasyonu, konaklama veya transfer sunuyorsa durum değişir.'],
    ],
    sources: [
      ['Resmî Gazete 32882, 26 Nisan 2025: Uluslararası Sağlık Turizmi ve Turistin Sağlığı Hakkında Yönetmelik', RULE],
      ['Resmî Gazete 33475, 29 Aralık 2026: yönetmelikte değişiklik yapan metin', AMENDMENT],
      ['29 Aralık 2026’da yenilenen ekler: EK-1/A, EK-1/B, EK-3/B, EK-4 ve EK-5', NEW_ANNEXES],
      ['Resmî Gazete 33475, 29 Aralık 2026: Sağlık Hizmetlerinin Denetimine İlişkin Usul ve Esaslar Hakkında Yönetmelik', INSPECTION],
      ['Resmî Gazete 33075, 12 Kasım 2025: Sağlık Hizmetlerinde Tanıtım ve Bilgilendirme Yönetmeliği', PROMO],
      ['Resmî Gazete 33440, 24 Kasım 2026: yeniden değerleme oranı yüzde 27,83', 'https://www.resmigazete.gov.tr/eskiler/2026/11/20261124-3.htm'],
    ],
    related: { title: 'Ayrıntıya geçin', text: `Maddelerin açıklaması [sağlık turizmi yönetmeliği](${DETAIL}) rehberinde, reklamın bütün şartları [reklam mevzuatı](${AD_RULES}) yazısında.` },
    cta: { title: 'Tanıtımınızı bu listeyle birlikte kontrol edelim', text: 'Yetki belgenizi, sitenizi ve yayındaki reklamlarınızı getirin; eksik görünen yeri işaretleyelim. Son hukuki kontrol avukatınızındır.', button: 'Strateji görüşmesi planla' },
  },
  en: {
    ...EN, updated: '2026-12-30',
    serviceName: 'Health tourism rules in 2026',
    title: 'Turkish Ministry of Health Tourism Rules in 2026',
    description: 'Turkish health tourism rules in 2026: the two regulations in force, the old ones they replaced, which article covers which task and a year-end checklist.',
    h1: 'Turkish Ministry of Health tourism rules in 2026: which ones apply?',
    lede: 'Many pages still explain the rules of 2017 and 2023. Neither is in force any more.',
    answer: {
      title: 'Short answer',
      text: 'Two main regulations govern health tourism in Turkey in 2026. The regulation of 26 April 2025 covers authorisation, the health tourism unit, records and inspection. The regulation of 12 November 2025 covers promotion in healthcare. The health tourism regulation of 2017 and the promotion regulation of 2023 have been repealed.',
    },
    sections: [
      {
        id: 'eski-yeni',
        title: 'Which regulation was repealed, and what replaced it?',
        table: {
          head: ['Topic', 'No longer in force', 'In force today'],
          rows: [
            ['Health tourism activity', 'Regulation of 13 July 2017', '26 April 2025, no. 32882, as amended on 29 December 2026'],
            ['Inspection of facilities and facilitators', 'Regulation of 17 November 2023 (until 31 December 2026)', '29 December 2026, no. 33475; in force from 1 January 2027'],
            ['Promotion and information in healthcare', 'Regulation of 29 July 2023', '12 November 2025, no. 33075'],
          ],
        },
        outro: 'If an adviser or contract cites an old date, ask which text they used. An application based on old forms may be incomplete.',
      },
      {
        id: 'is-kural',
        title: 'Which rule covers what you plan to do?',
        table: {
          head: ['Your task', 'Rule to check', 'Details'],
          rows: [
            ['Accept patients from abroad', '2025 health tourism regulation, Article 5', `[Authorisation certificate](${CERT})`],
            ['Refer patients to a clinic', 'Same regulation, Articles 5 and 6', `[Facilitator certificate](${FACILITATOR_CERT})`],
            ['Set up a unit for foreign patients', 'Same regulation, Article 7', `[Patient department](${UNIT})`],
            ['Register patients and staff', 'Same regulation, Article 8', `[Regulation guide](${DETAIL})`],
            ['Advertise abroad', 'November 2025 promotion regulation, Article 8', `[Advertising rules](${AD_RULES})`],
            ['Consent and patient records', 'Patient Rights Regulation and data protection law', `[Health tourism law](${LEGAL})`],
          ],
        },
        outro: 'To read the whole regulation article by article, open our guide to the international health tourism regulation. This page only points you to the right place.',
      },
      {
        id: 'tesis-araci',
        title: 'What differs for health facilities and facilitators?',
        table: {
          head: ['Topic', 'Health facility', 'Facilitator'],
          rows: [
            ['Issued by', 'Ministry of Health', 'USHAŞ'],
            ['Where to apply', 'EKİP system', 'USHAŞ'],
            ['Document list', 'Annex 1/A', 'Annex 1/B'],
            ['Permitted work', 'Examination and treatment', 'Advice and organisation, no treatment'],
            ['Promotion abroad', 'Allowed', 'Allowed for facilitation services only'],
          ],
        },
        outro: `Each required document is explained in [application forms](${FORMS}).`,
      },
      {
        id: 'yil-sonu',
        title: 'Which dates matter after the amendment of 29 December 2026?',
        intro: 'The accreditation deadline at the end of the year was extended. These dates belong in your calendar:',
        table: {
          head: ['Date', 'Who?', 'What to do'],
          rows: [
            ['1 January 2027', 'Facilities and facilitators', `The new [inspection regulation](${LEGAL}#denetim) takes effect`],
            ['Last week of May 2027', 'Facilities and facilitators', 'Complete the yearly self-inspection'],
            ['30 June 2027', 'Hospitals, dental facilities, medical centres and outpatient clinics', `Set up the [patient and staff rights unit](${LEGAL}#sikayet); the Ministry may extend this by six months`],
            ['1 July 2027', 'Facilities and facilitators authorised today', 'Get a registered e-mail (KEP) address and report it on the portal'],
            ['1 July 2027', 'Facilitators authorised today', 'Complete staff training; change any name or brand that suggests a health facility'],
            ['1 July 2028', 'Health facilities', 'TÜSKA accreditation for hospitals, medical centres, medical laboratories and dialysis centres; a Ministry certificate for others'],
            ['1 January 2032', 'Facilitators authorised today', 'Have the certificate renewed; apply at least 60 days earlier'],
          ],
        },
        outro: 'Ask the Provincial Health Directorate about your case in writing. Information by phone leaves nothing in the file.',
      },
      {
        id: 'pazarlama',
        title: 'A marketing checklist under the rules',
        steps: [
          ['Authorisation', 'Sponsored promotion abroad is for authorised organisations.'],
          ['Separate channel', 'A separate website or account for people abroad, in a language other than Turkish.'],
          ['Targeting', 'Turkey is not selected in ads, and a screenshot of the location setting is kept.'],
          ['Required information', 'The certificate, the HealthTürkiye logo for facilities and any accreditation or certificate are visible.'],
          ['Names', 'The name on the site matches the certificate; the doctor’s title matches its registration.'],
          ['Price', 'Authorised organisations may announce discounts and prices abroad. Check the target country’s rules separately.'],
          ['Text', '“Best clinic”, “zero risk” and promises of certain results are removed.'],
        ],
        outro: 'Advertising health services to people in Turkey remains banned. The certificate does not lift that ban.',
      },
      {
        id: 'yaptirim',
        title: 'What happens to unauthorised providers?',
        intro: 'The inspection forms annexed to the regulation raise the penalty with each finding.',
        table: {
          head: ['Case', 'Penalty'],
          rows: [
            ['Unauthorised facility, first finding', 'Service stopped; a fine of 5 per cent of the previous month’s gross income, at least TRY 451,544, and a criminal complaint'],
            ['Unauthorised facility, third finding', 'Licence or operating permit cancelled'],
            ['Unauthorised facilitator', 'Activity stopped, a fine of at least TRY 451,544 and a criminal complaint'],
            ['Facility working with an unauthorised facilitator, first finding', 'Health tourism activity suspended for three months'],
          ],
        },
        outro: 'The amounts are the minimums in the forms renewed on 29 December 2026 and rise at the start of each calendar year by the official revaluation rate. The last rate announced before 1 January 2027 is 27.83 per cent. Ask the Provincial Health Directorate or your lawyer for the current figure.',
      },
      {
        id: 'takip',
        title: 'How do you keep up with changes?',
        bullets: [
          'The Official Gazette for regulations, the Ministry’s health tourism pages for certificates and lists',
          'Checking the date and source of any page you read',
          'Asking about court decisions; an article may still be in the text while its application is suspended',
          'Naming one person in the organisation who checks every month',
        ],
        outro: 'This page is general information, not legal advice. Decide with a lawyer who works in health law.',
      },
    ],
    faq: [
      ['Is the 2023 promotion regulation still in force?', 'No. The new regulation published on 12 November 2025 repealed it.'],
      ['Was a new health tourism regulation issued in 2026?', `No new one, but the 2025 text was amended on 29 December 2026. The accreditation deadline, the validity of the facilitator certificate and the branch rule changed. We list the old and new rules side by side in the [regulation guide](${DETAIL}#degisiklik-2026).`],
      ['Is it enough not to select Turkey in ad targeting?', 'No. You also need the certificate, a separate channel, a language other than Turkish and the required information.'],
      ['Does an advertising agency need an authorisation certificate?', 'Not if it only provides promotion for the organisation; as a [medical tourism advertising agency](/), we are in this group. If it offers patients treatment organisation, accommodation or transfer, the situation changes.'],
    ],
    sources: [
      ['Official Gazette 32882, 26 April 2025: Regulation on International Health Tourism and Tourist Health (Turkish)', RULE],
      ['Official Gazette 33475, 29 December 2026: amendment to the regulation (Turkish)', AMENDMENT],
      ['Annexes renewed on 29 December 2026: 1/A, 1/B, 3/B, 4 and 5 (Turkish)', NEW_ANNEXES],
      ['Official Gazette 33475, 29 December 2026: regulation on the inspection of health services (Turkish)', INSPECTION],
      ['Official Gazette 33075, 12 November 2025: Regulation on Promotion and Information in Health Services (Turkish)', PROMO],
      ['Official Gazette 33440, 24 November 2026: revaluation rate of 27.83 per cent (Turkish)', 'https://www.resmigazete.gov.tr/eskiler/2026/11/20261124-3.htm'],
    ],
    related: { title: 'Go into detail', text: `Articles are explained in the [health tourism regulation](${DETAIL}) guide, and all advertising conditions in [advertising rules](${AD_RULES}).` },
    cta: { title: 'Let’s check your promotion against this list', text: 'Bring your certificate, website and current ads and we will mark what looks missing. The final legal check is your lawyer’s.', button: 'Plan a strategy call' },
  },
};

const CENTRE_GUIDE = {
  path: CENTRES,
  tr: {
    ...TR,
    serviceName: 'Sağlık turizmi merkezleri',
    title: 'Sağlık Turizmi Merkezleri: Türkiye’de Nerede Yapılır?',
    description: 'Sağlık turizmi merkezleri nerede? İstanbul, Antalya, İzmir, Ankara ve Bursa’daki yetkili tesis sayıları, şehir farkları ve yetki kontrolünün adımları.',
    h1: 'Sağlık turizmi merkezleri Türkiye’de nerelerde bulunur?',
    lede: 'Sağlık turizmi nerelerde yapılır? Aslında bir şehre değil, yetki belgesi olan kuruma bağlıdır. Yine de tesislerin yoğunlaştığı şehirler var.',
    answer: {
      title: 'Kısa cevap',
      text: 'Türkiye’de sağlık turizmi; yetki belgesi olan hastane, tıp merkezi, poliklinik ve muayenehanelerde yapılır. Bakanlık listelerinde İstanbul’da 2.198, Antalya’da 558, İzmir’de 338, Ankara’da 334 ve Bursa’da 77 yetkili tesis saydık. “Sağlık turizmi merkezi” adında ayrı bir ruhsat türü yoktur.',
    },
    sections: [
      {
        id: 'sehirler',
        title: 'Türkiye’nin sağlık turizmi şehirleri hangileri?',
        table: {
          head: ['Şehir', 'Yetkili tesis', 'Listede dikkat çeken', 'Şehir rehberi'],
          rows: [
            ['İstanbul', '2.198', 'Kayıtların 1.257’si muayenehane', `[İstanbul](${ISTANBUL})`],
            ['Antalya', '558', '33 hastane; “diğer” grubundaki 303 kaydın çoğu diş polikliniği', `[Antalya](${ANTALYA})`],
            ['İzmir', '338', '12 tıp merkezinin bir bölümü göz merkezi', `[İzmir](${IZMIR})`],
            ['Ankara', '334', '52 hastane ve 179 muayenehane', `[Ankara](${ANKARA})`],
            ['Bursa', '77', '15 hastane ve 33 muayenehane', `[Bursa](${BURSA})`],
          ],
        },
        outro: 'Bakanlığın listelerinden 27 Aralık 2026’da saydık. Sayı tesis yoğunluğunu gösterir; kaç yabancı hastanın geldiğini veya hizmetin kalitesini göstermez.',
      },
      {
        id: 'tesis-turu',
        title: 'Sağlık turizmi yapılan yerler hangi tesislerdir?',
        table: {
          head: ['Tesis', 'Ne zaman uygundur?', 'Hastanın soracağı'],
          rows: [
            ['Hastane', 'Ameliyat, yatış veya birden çok bölüm gerekiyorsa', 'Yoğun bakım var mı, gece kim bakacak?'],
            ['Tıp merkezi', 'Tek alanda ayaktan veya kısa süreli işlemde', 'Komplikasyonda hangi hastaneye gidilir?'],
            ['Poliklinik', 'Diş tedavisi gibi yatış gerektirmeyen işlerde', 'Kaç seans var, ara dönemde kim takip edecek?'],
            ['Muayenehane', 'Belirli bir hekimle görüşmek isteyen için', 'İşlem nerede yapılacak?'],
          ],
        },
        outro: 'Hangi tesisin uygun olduğuna hastalığın durumu ve hekim karar verir. Şehir ikinci sorudur.',
      },
      {
        id: 'sehir-secimi',
        title: 'Hasta için şehir seçimi neyi değiştirir?',
        bullets: [
          'Doğrudan uçuş varsa kontrol için tekrar gelmek kolaylaşır.',
          'Büyük şehirde tesis çoktur, ama klinikle otel arasındaki yol uzayabilir.',
          'Tatil şehrinde yaz döneminde otel bulmak zorlaşabilir.',
          'Termal konaklama dinlenme içindir; ameliyattan sonra sıcak suya girmeye hekim karar verir.',
          'Hastanın dilini konuşan kişi, şehrin ününden daha önemlidir.',
        ],
      },
      {
        id: 'sorgulama',
        title: 'Yetkili klinik ve merkez nasıl sorgulanır?',
        steps: [
          ['Tam unvanı alın', 'Tabeladaki marka adı listedeki adla aynı olmayabilir.'],
          ['Bakanlık listesini açın', 'Listeler tesis türüne göre ayrılır. Şehri ve unvanı arayın.'],
          ['Belgeyi isteyin', 'Belgedeki unvan, adres ve sitedeki ad birbirini tutmalı.'],
          ['Hekimi sorun', 'Tedaviyi yapacak hekimin adını ve uzmanlığını yazılı alın.'],
          ['Tarihi yazın', 'Listeler değişir; kontrol ettiğiniz günü not edin.'],
        ],
        outro: 'Listede bulamamak tek başına belgesiz olduğunu kanıtlamaz; unvan farklı yazılmış olabilir. Belge gösterilemiyorsa ilerlemeyin.',
      },
      {
        id: 'klinik-icin',
        title: 'Klinikseniz bu liste size ne söyler?',
        items: [
          ['Rekabet', 'İstanbul’da binlerce kayıt var. Genel bir “sağlık turizmi” sayfası yerine tek tedaviyi anlatın.'],
          ['Fark', 'Hastane sayısı fazlaysa bölüm ve takip düzeninizi, muayenehane fazlaysa hekiminizi öne çıkarın.'],
          ['Küçük şehir', 'Yolculuğu haritayla ve süreyle anlatın. Hasta en çok oraya nasıl geleceğini merak eder.'],
          ['Termal', 'Dinlenme hizmetini tedavi gibi sunmayın.'],
        ],
        outro: `Şehrinizde hangi ülkeyi hedefleyeceğinizi birlikte planlamak için [sağlık turizmi dijital pazarlama](${DIGITAL}) sayfasına bakın.`,
      },
    ],
    faq: [
      ['Sağlık turizmi merkezi resmî bir unvan mı?', 'Hayır. Ayrı bir ruhsat türü değildir. Yetki belgesi olan hastane, tıp merkezi, poliklinik veya muayenehane için günlük dilde kullanılır.'],
      ['En çok sağlık turisti hangi ile geliyor?', 'İl bazında hasta sayısını gösteren güncel bir resmî rakam bulamadık. En çok yetkili tesis İstanbul’da; saydığımız şehirler içinde ikinci sırada Antalya var.'],
      ['Sağlık turizmi yetki belgesi olan kurumlar nerede listelenir?', 'Sağlık Bakanlığı’nın sağlık turizmi sayfasında, tesis türüne göre ayrılmış hâlde. Bağlantı aşağıdaki kaynaklarda.'],
      ['Overseas hastaya klinik öneriyor mu?', 'Hayır. Biz [klinik ve hastanelere reklam hizmeti](/klinik-reklam-ajansi) veririz; hasta yönlendirmeyiz.'],
    ],
    sources: [
      ['Sağlık Bakanlığı: yetkili sağlık tesisleri listeleri', FACILITIES],
      ['Resmî Gazete 32882: Uluslararası Sağlık Turizmi ve Turistin Sağlığı Hakkında Yönetmelik', RULE],
    ],
    related: { title: 'Aracı mı arıyorsunuz?', text: `Yolculuğu bir kuruluşa bırakmak istiyorsanız [yetkili acentaları doğrulama](${AGENCY_LIST}) adımlarını okuyun. Sektörün bütünü [Türkiye’de sağlık turizmi](/blog/turkiyede-saglik-turizmi) rehberinde.` },
    cta: { title: 'Şehrinizdeki yerinizi birlikte belirleyelim', text: 'Şehrinizi, tesis türünüzü ve öne çıkarmak istediğiniz tedaviyi getirin; hedef ülke ve sayfa planını konuşalım.', button: 'Strateji görüşmesi planla' },
  },
  en: {
    ...EN,
    serviceName: 'Health tourism centres',
    title: 'Health Tourism Centres in Turkey: Cities and Facilities',
    description: 'Where are Turkey’s health tourism centres? Authorised facility counts for Istanbul, Antalya, Izmir, Ankara and Bursa, and how to check authorisation.',
    h1: 'Where are health tourism centres in Turkey?',
    lede: 'Health tourism depends on an authorised facility, not on a city. Still, the cities where facilities cluster are clear.',
    answer: {
      title: 'Short answer',
      text: 'In Turkey, health tourism takes place in authorised hospitals, medical centres, outpatient clinics and private practices. On the Ministry’s lists we counted 2,198 authorised facilities in Istanbul, 558 in Antalya, 338 in Izmir, 334 in Ankara and 77 in Bursa. There is no separate licence called “health tourism centre”.',
    },
    sections: [
      {
        id: 'sehirler',
        title: 'Which cities are Turkey’s health tourism cities?',
        table: {
          head: ['City', 'Authorised facilities', 'What stands out in the list', 'City guide'],
          rows: [
            ['Istanbul', '2,198', '1,257 of the entries are private practices', `[Istanbul](${ISTANBUL})`],
            ['Antalya', '558', '33 hospitals; most of the 303 “other” entries are dental clinics', `[Antalya](${ANTALYA})`],
            ['Izmir', '338', 'Some of the 12 medical centres are eye centres', `[Izmir](${IZMIR})`],
            ['Ankara', '334', '52 hospitals and 179 private practices', `[Ankara](${ANKARA})`],
            ['Bursa', '77', '15 hospitals and 33 private practices', `[Bursa](${BURSA})`],
          ],
        },
        outro: 'Counted on the Ministry’s lists on 27 December 2026. The number shows how many facilities there are, not how many foreign patients come or how good the care is.',
      },
      {
        id: 'tesis-turu',
        title: 'Which types of facility offer health tourism?',
        table: {
          head: ['Facility', 'When it fits', 'What patients should ask'],
          rows: [
            ['Hospital', 'Surgery, an overnight stay or several departments', 'Is there intensive care, and who is on duty at night?'],
            ['Medical centre', 'Outpatient or short procedures in one field', 'Which hospital do I go to if there is a complication?'],
            ['Outpatient clinic', 'Treatment without a stay, such as dental work', 'How many sessions, and who follows up in between?'],
            ['Private practice', 'People who want to see a particular doctor', 'Where will the procedure take place?'],
          ],
        },
        outro: 'The patient’s condition and the doctor decide which facility is suitable. The city comes second.',
      },
      {
        id: 'sehir-secimi',
        title: 'What does the choice of city change for patients?',
        bullets: [
          'With direct flights it is easier to return for a check-up.',
          'A big city has many facilities, but the way between clinic and hotel may be long.',
          'In holiday cities, hotels may be hard to find in summer.',
          'Thermal stays are for rest; the doctor decides about hot water after surgery.',
          'Someone who speaks the patient’s language matters more than the city’s fame.',
        ],
      },
      {
        id: 'sorgulama',
        title: 'How do you check that a clinic is authorised?',
        steps: [
          ['Get the full legal name', 'The brand on the sign may differ from the name on the list.'],
          ['Open the Ministry’s list', 'Lists are divided by type of facility. Search for the city and name.'],
          ['Ask for the certificate', 'The name, address and website should match.'],
          ['Ask about the doctor', 'Get the treating doctor’s name and specialty in writing.'],
          ['Note the date', 'Lists change, so write down the day you checked.'],
        ],
        outro: 'Not finding a name does not prove there is no certificate; it may be spelt differently. If the certificate cannot be shown, do not go ahead.',
      },
      {
        id: 'klinik-icin',
        title: 'If you run a clinic, what does this list tell you?',
        items: [
          ['Competition', 'Istanbul has thousands of entries. Explain one treatment instead of publishing a general “health tourism” page.'],
          ['Difference', 'Where hospitals dominate, show your department and follow-up. Where private practices do, show your doctor.'],
          ['Smaller cities', 'Explain the journey with a map and times. Patients wonder most how to get there.'],
          ['Thermal', 'Do not present rest as treatment.'],
        ],
        outro: `To plan which country to target from your city, see [health tourism digital marketing](${DIGITAL}).`,
      },
    ],
    faq: [
      ['Is “health tourism centre” an official title?', 'No. It is not a separate licence. People use it for authorised hospitals, medical centres, outpatient clinics and practices.'],
      ['Which province receives most health tourists?', 'We found no current official patient figure by province. Istanbul has the most authorised facilities, followed by Antalya among the cities we counted.'],
      ['Where is the list of authorised facilities?', 'On the Ministry of Health’s health tourism pages, divided by type of facility. The link is in the sources below.'],
      ['Does Overseas recommend clinics to patients?', 'No. We provide [advertising for clinics](/klinik-reklam-ajansi) and hospitals and do not refer patients.'],
    ],
    sources: [
      ['Turkish Ministry of Health: lists of authorised facilities (Turkish)', FACILITIES],
      ['Official Gazette 32882: Regulation on International Health Tourism and Tourist Health (Turkish)', RULE],
    ],
    related: { title: 'Looking for a facilitator?', text: `If you want an organisation to arrange the journey, read how to [verify authorised agencies](${AGENCY_LIST}). For the whole sector, see [health tourism in Turkey](/blog/turkiyede-saglik-turizmi).` },
    cta: { title: 'Let’s define your place in your city', text: 'Bring your city, type of facility and the treatment you want to promote, and we will discuss the target country and page plan.', button: 'Plan a strategy call' },
  },
};

const AGENCY_LIST_GUIDE = {
  path: AGENCY_LIST,
  tr: {
    ...TR,
    serviceName: 'Yetkili acenta listesi',
    title: 'Türkiye’de Sağlık Turizmi Yapan Acentalar ve Listesi',
    description: 'Türkiye’de sağlık turizmi yapan acentalar listesi nerede? USHAŞ yetkili acentaları HealthTürkiye’de doğrulama, unvan kontrolü ve belgesizde yaptırım.',
    h1: 'Türkiye’de sağlık turizmi yapan acentalar: resmî liste nasıl okunur?',
    lede: 'Resmî bir liste var, ama bir sıralama yok. Bu yüzden isim ezberlemek yerine listede nasıl kontrol yapacağınızı bilin.',
    answer: {
      title: 'Kısa cevap',
      text: 'Türkiye’de sağlık turizmi yapan acentaların mevzuattaki adı yetkili aracı kuruluştur. Yetki belgesini USHAŞ verir, güncel sağlık turizmi acentaları listesi HealthTürkiye portalında yayımlanır. Şirketin tam ticari unvanını listede arayın, belgeyi isteyin ve sitedeki adla karşılaştırın. “En iyi acentalar” listeleri resmî değildir.',
    },
    sections: [
      {
        id: 'nerede',
        title: 'Türkiye’deki yetkili aracı kuruluşlar nerede listelenir?',
        items: [
          ['HealthTürkiye portalı', 'Yetkili acentelerin yayımlandığı yer. Kontrolü buradan yapın.'],
          ['Sağlık Bakanlığı sayfası', 'Bakanlık 17 Haziran 2026 tarihli duyurusunda listenin yerini HealthTürkiye olarak gösterdi.'],
          ['TÜRSAB', 'Seyahat acentalarını gösterir. Buradaki kayıt tek başına sağlık turizmi yetkisi değildir.'],
        ],
        outro: `Bilgisayarınıza indirilmiş eski bir tabloya güvenmeyin. Belge askıya alınabilir veya iptal edilebilir. TÜRSAB ile USHAŞ belgesinin farkı [ayrı rehberde](${TURSAB}).`,
      },
      {
        id: 'dogrulama',
        title: 'USHAŞ yetkili acentalar nasıl doğrulanır?',
        steps: [
          ['Ticari unvanı isteyin', 'Instagram adı veya marka yetmez. Faturadaki ve sözleşmedeki unvanı alın.'],
          ['Listede arayın', 'Unvanın ilk kelimesiyle arayın; “Turizm”, “Sağlık”, “Ltd.” gibi ekler farklı yazılmış olabilir.'],
          ['Belgeyi görün', 'Yetki belgesinin kopyasında unvanı, adresi ve şubeyi kontrol edin.'],
          ['Siteyi karşılaştırın', 'Yönetmelik, sitedeki unvanın belgeyle uyumlu olmasını ister.'],
          ['Telefonla doğrulayın', 'Listedeki veya resmî sitedeki numarayı arayın, size mesaj atan numarayı değil.'],
          ['Tarih atın', 'Ekran görüntüsünü kontrol günüyle birlikte dosyaya koyun.'],
        ],
      },
      {
        id: 'sonuc',
        title: 'Aramanın sonucuna göre ne yapmalısınız?',
        table: {
          head: ['Sonuç', 'Ne anlama gelebilir?', 'Yapılacak iş'],
          rows: [
            ['Unvan aynı', 'Kuruluş listede', 'Belgeyi ve şubeyi de kontrol edin'],
            ['Benzer unvan var', 'Aynı grubun başka şirketi olabilir', 'Sözleşmeyi hangi şirketin imzalayacağını yazılı sorun'],
            ['Listede yok', 'Yeni belge, farklı yazım veya belgesizlik', 'Belgeyi isteyin; gösterilemezse ilerlemeyin'],
            ['Yalnız TÜRSAB belgesi var', 'Seyahat acentasıdır', 'Tedavi organizasyonu için yeterli değildir'],
            ['“Belgeli bir firmayla çalışıyoruz” diyor', 'Belge başkasınındır', 'Hizmeti kimin verdiğini sorun; yetki belgesi devredilemez'],
          ],
        },
      },
      {
        id: 'listeler',
        title: 'İnternetteki acenta listeleri güvenilir mi?',
        intro: 'Resmî bir “en iyi” sıralaması yoktur. Böyle bir sayfayı okurken üç şeye bakın:',
        bullets: [
          'Listeyi kim hazırladı, listedekiler ödeme yaptı mı?',
          'Seçim ölçütü ve kontrol tarihi yazıyor mu?',
          'Hastane, reklam ajansı ve aracı kuruluş aynı listede karıştırılmış mı?',
        ],
        outro: `Bu yüzden biz de isim vermiyoruz. Firma türlerini [sağlık turizmi firmaları](${COMPANIES}) sayfasında ayırdık. İzmir’de arıyorsanız [İzmir sağlık turizmi acentaları](/izmir-saglik-turizmi/acentalari) yazısına bakın.`,
      },
      {
        id: 'klinik',
        title: 'Klinik, belgesiz acentayla çalışırsa ne olur?',
        intro: 'Yönetmelik, aracı kuruluşun işini yetki belgesi olmayan birinden almayı yasaklar. Denetim formu tesise şu yaptırımları yazar:',
        table: {
          head: ['Tespit', 'Sağlık tesisine sonucu'],
          rows: [
            ['İlk', 'Sağlık turizmi faaliyeti üç ay durdurulur'],
            ['İkinci', 'Faaliyet altı ay durdurulur'],
            ['Üçüncü', 'Yetki belgesi iptal edilir'],
          ],
        },
        outro: `Belgesiz çalışan aracıya da ayrıca para cezası ve suç duyurusu uygulanır. İş birliği sözleşmesinde olması gerekenler [aracı kurumlar](${FACILITATORS}) rehberinde.`,
      },
      {
        id: 'overseas',
        title: 'Overseas bu listede neden yok?',
        intro: 'Çünkü Overseas bir aracı kuruluş veya seyahat acentası değildir. Hastayla tedavi sözleşmesi yapmaz, hasta yönlendirmez, otel veya transfer satmaz.',
        outro: `Biz hastanelere, kliniklere ve yetkili aracı kuruluşlara reklam, web sitesi, SEO ve CRM hizmeti veririz. Aracı kuruluşsanız [size özel pazarlama sayfasına](${FACILITATOR_MARKETING}) bakın.`,
      },
    ],
    faq: [
      ['Yurt dışından hasta getiren acenteler nasıl bulunur?', 'HealthTürkiye’deki yetkili aracı kuruluş listesinden başlayın. Çalıştıkları ülkeyi, dili ve tedaviyi sorun, sonra şirket unvanını belgeyle karşılaştırın.'], ['Türkiye’de kaç yetkili sağlık turizmi acentası var?', 'Güncel toplamı veren resmî bir metin bulamadığımız için sayı yazmıyoruz. HealthTürkiye’deki liste anlık durumu gösterir.'],
      ['Listede olmak acentanın iyi olduğunu gösterir mi?', 'Hayır, yalnız yetkili olduğunu gösterir. Hizmeti; yazılı teklif, sorumlu kişi, şikâyet yolu ve önceki iş birlikleriyle değerlendirin.'],
      ['Yurt dışındaki bir acenta Türkiye’ye hasta gönderebilir mi?', 'Aracı kuruluşun yaptığı işler için yetki belgesi aranır. Yurt dışından gelen teklifi imzalamadan önce avukatınıza gösterin.'],
      ['Hasta acenta olmadan doğrudan kliniğe başvurabilir mi?', 'Evet. Yetkili sağlık tesisi doğrudan başvuran hastayı kabul edebilir.'],
    ],
    sources: [
      ['HealthTürkiye: yetkili acenteler', AGENTS],
      ['Sağlık Bakanlığı, 17 Haziran 2026: yetkili aracı kuruluş listesinin yeri', NOTICE],
      ['Resmî Gazete 32882: Uluslararası Sağlık Turizmi ve Turistin Sağlığı Hakkında Yönetmelik', RULE],
      ['Aynı yönetmeliğin ekleri: denetim formları', ANNEX],
    ],
    related: { title: 'Acentayı daha yakından tanıyın', text: `Bir acentanın günlük işini ve ücret düzenini [sağlık turizmi acentaları nasıl çalışır](${HOW_AGENCIES}) yazısında, yetkili tesislerin şehirlere dağılımını [sağlık turizmi merkezleri](${CENTRES}) rehberinde bulabilirsiniz.` },
    cta: { title: 'Acenteye bağlı kalmadan başvuru almak ister misiniz?', text: 'Hastalarınızın ne kadarının acenteden geldiğini söyleyin; kendi kanalınız için ilk adımı birlikte seçelim.', button: 'Strateji görüşmesi planla' },
  },
  en: {
    ...EN,
    serviceName: 'List of authorised agencies',
    title: 'Health Tourism Agencies in Turkey: The Official List',
    description: 'Where to find the list of authorised health tourism agencies in Turkey, how to verify USHAŞ certificates on HealthTürkiye, and penalties without one.',
    h1: 'Health tourism agencies in Turkey: how do you read the official list?',
    lede: 'There is an official list, but no official ranking. Rather than memorising names, learn how to check one.',
    answer: {
      title: 'Short answer',
      text: 'Turkish law calls health tourism agencies authorised facilitators. USHAŞ issues the certificate, and the current list is published on the HealthTürkiye portal. Search the list for the company’s full legal name, ask for the certificate and compare it with the name on the website. “Best agencies” lists are not official.',
    },
    sections: [
      {
        id: 'nerede',
        title: 'Where are Turkey’s authorised facilitators listed?',
        items: [
          ['HealthTürkiye portal', 'Where authorised agencies are published. Do your check here.'],
          ['Ministry of Health page', 'In a notice of 17 June 2026 the Ministry named HealthTürkiye as the place for the list.'],
          ['TÜRSAB', 'Shows travel agencies. An entry there alone is not authorisation for health tourism.'],
        ],
        outro: `Do not rely on an old downloaded table. Certificates can be suspended or cancelled. The difference between TÜRSAB and USHAŞ documents is in a [separate guide](${TURSAB}).`,
      },
      {
        id: 'dogrulama',
        title: 'How do you verify a USHAŞ-authorised agency?',
        steps: [
          ['Ask for the legal name', 'An Instagram name or brand is not enough. Get the name on invoices and contracts.'],
          ['Search the list', 'Search by the first word; additions such as “Turizm”, “Sağlık” or “Ltd.” may be written differently.'],
          ['See the certificate', 'Check the name, address and branch on a copy.'],
          ['Compare the website', 'The regulation requires the name on the site to match the certificate.'],
          ['Confirm by phone', 'Call the number on the list or official site, not the one that messaged you.'],
          ['Date it', 'File a screenshot with the day you checked.'],
        ],
      },
      {
        id: 'sonuc',
        title: 'What should you do with the result?',
        table: {
          head: ['Result', 'What it may mean', 'What to do'],
          rows: [
            ['Same name', 'The organisation is listed', 'Check the certificate and branch too'],
            ['Similar name', 'It may be another company in the group', 'Ask in writing which company will sign'],
            ['Not listed', 'New certificate, different spelling or no certificate', 'Ask for the certificate; if it cannot be shown, stop'],
            ['Only a TÜRSAB document', 'It is a travel agency', 'Not enough to organise treatment'],
            ['“We work with a certified company”', 'The certificate belongs to someone else', 'Ask who provides the service; certificates cannot be transferred'],
          ],
        },
      },
      {
        id: 'listeler',
        title: 'Can you trust agency lists on the internet?',
        intro: 'There is no official “best” ranking. When you read such a page, check three things:',
        bullets: [
          'Who made the list, and did those listed pay?',
          'Does it state the criteria and the date of the check?',
          'Does it mix hospitals, advertising agencies and facilitators?',
        ],
        outro: `That is why we name no companies either. We separate the types on the [health tourism companies](${COMPANIES}) page. Looking in Izmir? See [Izmir health tourism agencies](/izmir-saglik-turizmi/acentalari).`,
      },
      {
        id: 'klinik',
        title: 'What if a clinic works with an unauthorised agency?',
        intro: 'The regulation forbids taking facilitator services from anyone without a certificate. The inspection form lists these penalties for the facility:',
        table: {
          head: ['Finding', 'Result for the facility'],
          rows: [
            ['First', 'Health tourism activity suspended for three months'],
            ['Second', 'Activity suspended for six months'],
            ['Third', 'Authorisation certificate cancelled'],
          ],
        },
        outro: `The unauthorised facilitator also faces a fine and a criminal complaint. What the agreement should contain is in the [facilitators](${FACILITATORS}) guide.`,
      },
      {
        id: 'overseas',
        title: 'Why is Overseas not on this list?',
        intro: 'Because Overseas is not a facilitator or travel agency. We sign no treatment contracts with patients, refer no patients and sell no hotels or transfers.',
        outro: `We provide advertising, websites, SEO and CRM for hospitals, clinics and authorised facilitators. If you are a facilitator, see our [marketing page for you](${FACILITATOR_MARKETING}).`,
      },
    ],
    faq: [
      ['How many authorised health tourism agencies are there in Turkey?', 'We found no official text with a current total, so we give no number. The list on HealthTürkiye shows the present state.'],
      ['Does being listed mean an agency is good?', 'No, only that it is authorised. Judge the service by its written quote, contact person, complaints process and past partnerships.'],
      ['Can an agency abroad send patients to Turkey?', 'A certificate is required for the work of a facilitator. Show offers from abroad to your lawyer before signing.'],
      ['Can patients apply to a clinic without an agency?', 'Yes. An authorised facility can accept patients who apply directly.'],
    ],
    sources: [
      ['HealthTürkiye: authorised agencies', AGENTS],
      ['Turkish Ministry of Health, 17 June 2026: where the facilitator list is published (Turkish)', NOTICE],
      ['Official Gazette 32882: Regulation on International Health Tourism and Tourist Health (Turkish)', RULE],
      ['Annexes to the same regulation: inspection forms (Turkish)', ANNEX],
    ],
    related: { title: 'Get to know agencies better', text: `An agency’s daily work and fees are in [how health tourism agencies work](${HOW_AGENCIES}); the spread of facilities across cities is in [health tourism centres](${CENTRES}).` },
    cta: { title: 'Want enquiries without depending on agencies?', text: 'Tell us what share of your patients comes from agencies and we will choose the first step for your own channel.', button: 'Plan a strategy call' },
  },
};

export const OFFICIAL_LIST_GUIDES = [RULES_2026, CENTRE_GUIDE, AGENCY_LIST_GUIDE];
