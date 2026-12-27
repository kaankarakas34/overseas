// İngiltere pazar sayfasının iki dildeki özgün metni (MONEY-04). Resmî kaynaklar 27.12.2026'da okundu.
// Konu ayrımı: burada hizmetin kapsamı ve kurulumu var; ayrıntı ukGuides.mjs içindeki dört rehberde.
// Kaynağı olmayan sayı, vaat ve müşteri örneği yazılmaz. Çalışma planı ve ölçüm metni ukMarketEvidence.json dosyasından gelir.
import ukEvidence from './ukMarketEvidence.json' with { type: 'json' };
import { UK_EN, UK_TR } from './sourcedTables.mjs';

const NHS_COS = 'https://www.nhs.uk/tests-and-treatments/cosmetic-procedures/advice/cosmetic-surgery-abroad/';
const NHS_LIST = 'https://www.nhs.uk/using-the-nhs/healthcare-abroad/going-abroad-for-treatment/treatment-abroad-checklist/';
const REMIT = 'https://www.asa.org.uk/advice-online/remit-country-of-origin.html';
const GDPR = 'https://www.legislation.gov.uk/eur/2016/679/article';
const PECR = 'https://www.legislation.gov.uk/uksi/2003/2426/regulation/22';
const [ADS, PATIENTS, DENTAL, HAIR] = ukEvidence.paths;
const { tr, en } = ukEvidence;

const TR = {
  h1: 'İngiltere sağlık turizmi reklamları ve hasta kazanım stratejisi',
  metaDesc: 'İngiltere sağlık turizmi reklamları: İngilizce sayfa, Google Ads ve Meta planı, NHS’in hastaya öğütleri, ASA kapsamı, veri izni ve başvuru takibi.',
  overview: 'Türkiye’deki klinikler için İngiltere kampanyası kurarız: İngilizce sayfa, reklam, başvuruyu karşılayan ekip ve takip. İngiliz hastaya verilen resmî öğütleri ve İngiltere’nin reklam kurallarını işin başında hesaba katarız.',
  faq: [
    { q: 'İngiltere için .uk uzantılı alan adı almalı mıyız?', a: 'Şart değildir ve bir sonucu vardır: İngiliz reklam denetim kurumu ASA, .uk ile biten sitelerdeki tanıtım metinlerini kendi kapsamında sayar. Kararı arama hedefi, bakım yükü ve bu kuralla birlikte verin.' },
    { q: 'İngiltere’de temsilci bulundurmamız gerekir mi?', a: 'İngiltere’deki kişilere hizmet sunan ve orada kurulu olmayan işletmeler için veri koruma yasasının 27. maddesi yazılı temsilci atanmasını öngörür; istisnaları da vardır. Sizin için geçerli olup olmadığını İngiltere’de çalışan bir avukat değerlendirmelidir.' },
    { q: 'Londra ile başka şehirler için ayrı reklam gerekir mi?', a: 'Baştan ayırmayız. Ülke genelinde veya tek bir bölgede küçük bir pilotla başlar, başvurular geldikten sonra bölge raporuna göre ayırırız.' },
    { q: 'İngiltere’den hasta sayısı garanti ediyor musunuz?', a: 'Hayır. Hasta kararını hekim görüşmesi, uygunluk ve bedel belirler. Biz reklam harcamasını, nitelikli başvuruyu ve görüşmeyi ayrı ayrı gösteririz.' },
  ],
  cta: 'İngiltere planı isteyin',
  sections: [
    {
      id: 'ingiltere-reklam-calismasi',
      kicker: 'Kısa cevap',
      title: 'İngiltere sağlık turizmi reklam çalışması neyi kapsar?',
      text: [
        'Dört parçayı birlikte kurarız: tek tedaviyi anlatan İngilizce sayfa, o sayfaya bağlanan Google veya Meta reklamı, İngiltere saatinde cevap veren ekip ve başvurunun tedaviye kadar izlendiği kayıt. Biri eksikse diğerlerine harcanan bütçenin karşılığı görülmez.',
        'Tedaviye göre hastanın sorusu değişir. [Diş tedavisi](/dis-klinigi-reklam-ajansi) arayan kişi seyahat sayısını ve garantiyi, [saç ekimi](/sac-ekimi-reklam-ajansi) arayan kişi işlemi kimin yaptığını, [estetik cerrahi](/plastik-cerrahi-reklam-ajansi) arayan kişi riskleri ve dönüş sonrası kontrolü sorar. Bu yüzden pilotu tek branşla başlatırız.',
      ],
    },
    UK_TR,
    {
      id: 'nhs-ogutleri',
      kicker: 'Hastanın kararı',
      title: 'NHS hastaya ne öğütlüyor, teklifiniz buna nasıl uymalı?',
      text: ['İngiltere’nin sağlık sistemi NHS, yurt dışında tedavi düşünenlere açık öğütler veriyor. Hastanız bunları okuyarak geliyor. Teklifi ve görüşme düzenini bu öğütlerle çelişmeyecek biçimde kurarız.'],
      table: {
        head: ['NHS’in öğüdü', 'Klinikte kurduğumuz düzen'],
        rows: [
          ['Ameliyattan önce cerrahla iki görüşme yapın, düşünmek için zaman ayırın', 'İki görüşmelik takvim; “bugün karar verin” baskısı yok'],
          ['Tanışmadığınız cerraha ödeme yapmayın', 'Ön ödeme, hekim görüşmesinden sonra istenir'],
          ['Kur değişimini, uzayan konaklamayı ve ikinci yolculuğu hesaba katın', 'Sterlin teklif; dahil olan, olmayan ve ek masraf doğurabilen kalemler'],
          ['Dönüş sonrası kontrolü ve sorun çıkarsa ne olacağını sorun', 'Kontrol takvimi, ulaşılacak kişi ve verilecek tıbbi rapor'],
          ['Ameliyattan sonra uçuş için bekleyin (örneğin meme ameliyatı ve liposuction için 5–7 gün)', 'Dönüş gününü paket değil, ameliyatı yapan hekim belirler'],
        ],
      },
      sources: [['NHS: yurt dışında estetik ameliyat (İngilizce)', NHS_COS], ['NHS: yurt dışında tedavi kontrol listesi (İngilizce)', NHS_LIST]],
    },
    {
      id: 'asa-kapsami',
      kicker: 'Reklam kuralları',
      title: 'Hangi reklamınız İngiliz denetim kurumunun kapsamına girer?',
      text: [
        'ASA’nın Şubat 2026 tarihli açıklaması, reklamın nerede yayımlandığına ve kimi hedeflediğine bakıyor. Türkiye’deki bir klinik için ayrım şöyle:',
        'Kapsam dışında kalan metni de aynı ölçüyle yazmanızı öneririz. Reklam hastayı o sayfaya getirir; ikisi çelişirse güven kaybolur. Türkiye tarafındaki şartlar için [reklam mevzuatı](/blog/saglik-turizmi-reklam-mevzuati-2026) rehberine bakın.',
      ],
      table: {
        head: ['Yayın yeri', 'ASA kapsamı', 'Ne yapıyoruz?'],
        rows: [
          ['İngiltere’deki kişilere gösterilen ücretli reklam', 'Kapsamda; şirketin Türkiye’de olması değiştirmez', 'Metni yayından önce İngiliz kurallarına göre kontrol ederiz'],
          ['Ücret ödenip öne çıkarılan sosyal medya gönderisi', 'Ücretli reklam sayılır', 'Gönderiyi reklam metni gibi inceleriz'],
          ['.uk ile biten web sitesi', 'Tanıtım metinleri kapsamda', 'Alan adı kararında bunu baştan yazarız'],
          ['İngiltere’de kayıtlı olmayan şirketin kendi sitesi veya ücretsiz gönderisi', 'Kural olarak kapsam dışında; şikâyet başka ülkedeki kuruma yönlendirilebilir', 'Yine de aynı iddia ve kanıt ölçüsünü kullanırız'],
        ],
      },
      sources: [['ASA/CAP: hangi ülkenin reklamı kapsama girer? 26 Şubat 2026 (İngilizce)', REMIT]],
    },
    {
      id: 'ingiltere-veri-izni',
      kicker: 'Veri ve izin',
      title: 'Formdan gelen İngiliz hastanın bilgisi nasıl tutulmalı?',
      text: ['İngiltere’nin veri koruma yasası, orada kurulu olmayan ama oradaki kişilere hizmet sunan işletmeleri de kapsar. Size nasıl uygulanacağını hukuk danışmanınız belirler; biz formu ve kaydı buna hazır kurarız.'],
      steps: [
        ['İlk formda az bilgi', 'Ad, iletişim ve ilgilenilen tedavi yeter. Röntgen ve sağlık geçmişi sonra, güvenli kanaldan ve açık onayla istenir.'],
        ['Pazarlama izni ayrı', 'İngiliz kuralı, istenmemiş pazarlama e-postası için önceden onay arar; sınırlı istisnası vardır. “Teklif al” ile “kampanya gönder” onayını birleştirmeyiz.'],
        ['Silme isteği için sorumlu', 'Hasta bilgisini sildirmek isterse kime yazacağı sayfada, kimin yapacağı kayıtta belli olur.'],
      ],
      sources: [['İngiltere veri koruma yasası (UK GDPR), madde 3 (İngilizce)', `${GDPR}/3`], ['UK GDPR, madde 27: temsilci (İngilizce)', `${GDPR}/27`], ['Elektronik iletişim kuralları (PECR), madde 22 (İngilizce)', PECR]],
    },
    {
      id: 'ingiltere-saati',
      kicker: 'Cevap düzeni',
      title: 'İngiltere saatine göre ekip nasıl planlanır?',
      text: ['Türkiye saati yıl boyunca sabittir, İngiltere saati değişir. Bu yüzden aradaki fark kışın 3, yazın 2 saattir. İngiltere’de iş çıkışında gelen mesaj, İstanbul’da gece saatine denk gelir.'],
      table: {
        head: ['İngiltere’de saat', 'İstanbul’da kış', 'İstanbul’da yaz', 'Kim karşılar?'],
        rows: [
          ['09.00–12.00', '12.00–15.00', '11.00–14.00', 'Hasta danışmanı; hekim görüşmesi için uygun saat'],
          ['12.00–15.00', '15.00–18.00', '14.00–17.00', 'Hasta danışmanı; teklif ve belge takibi'],
          ['18.00–21.00', '21.00–00.00', '20.00–23.00', 'Akşam nöbeti veya sabah kesin dönüş saati veren mesaj'],
        ],
      },
    },
    {
      id: 'uk-klinik-plani',
      kicker: 'Çalışma planı',
      title: tr.heading,
      text: [tr.plan],
      steps: [
        ['Hazırlık', 'Branş, hedef bölge, İngilizce cevap verecek kişi ve sterlin teklif örneği netleşir.'],
        ['Sayfa ve kural kontrolü', 'İngilizce sayfayı yazar, hekime onaylatır, iddiaları İngiltere ve Türkiye kurallarına göre kontrol ederiz.'],
        ['Pilot reklam', 'Az sayıda kelime grubu ve tek açılış sayfasıyla başlarız. İlk hafta arama terimlerini ve konum raporunu inceleriz.'],
        ['Başvuru takibi', 'Her kayıt; kampanya, kelime, tedavi ve görüşme sonucuyla CRM’de tutulur.'],
        ['Aylık karar', 'Çalışma aylık ilerler. Hangi reklamın süreceğine nitelikli görüşme sayısına bakarak birlikte karar veririz.'],
        ['Kalıcı görünürlük', 'Reklamda en çok sorulan soruları İngilizce rehbere çevirir, arama ve yapay zekâ yanıtları için hazırlarız.'],
      ],
    },
    {
      id: 'ingiltere-olcum',
      kicker: 'Ölçüm',
      title: tr.measureTitle,
      text: [tr.measure, `Reklam hesabının kurulumunu [sağlık turizmi Google Ads](/saglik-turizmi-google-ads), başvuru kaydını [sağlık turizmi CRM](/hizmetler/saglik-turizmi-crm-yazilimi) sayfasında anlatıyoruz.`],
    },
    {
      id: 'ingiltere-seo-geo',
      kicker: 'SEO ve rehberler',
      title: 'İngiltere’de Google ve yapay zekâ görünürlüğü nasıl kurulur?',
      text: [
        'İngiliz hastanın sorduğu her önemli soruya tek bir İngilizce sayfa cevap vermeli: kaç seyahat gerekir, bedele ne dahil, dönüşte kim bakar? Bu sayfalar hem Google hem yapay zekâ yanıtları için kaynak olabilir. Yöntem için [uluslararası SEO](/hizmetler/uluslararasi-seo-hizmeti) ve [sağlık turizmi GEO](/saglik-turizmi-geo) sayfalarına bakın.',
        `${tr.evidence} Konuya göre devam edin: [${tr.labels[0]}](${ADS}), [${tr.labels[1]}](${PATIENTS}), [${tr.labels[2]}](${DENTAL}) ve [${tr.labels[3]}](${HAIR}).`,
      ],
    },
  ],
};

const EN = {
  h1: 'UK health tourism advertising and patient acquisition strategy',
  metaDesc: 'UK advertising for clinics in Türkiye: English pages, Google Ads and Meta plans, NHS advice to patients, ASA remit, data consent and enquiry tracking.',
  overview: 'We build UK campaigns for clinics in Türkiye: an English page, ads, a team that replies and enquiry tracking. Official advice to UK patients and UK advertising rules are part of the plan from the start.',
  faq: [
    { q: 'Should we buy a .uk domain?', a: 'It is not required, and it has a consequence: the Advertising Standards Authority (ASA) treats marketing content on .uk websites as within its remit. Weigh your search goals, the upkeep and this rule together.' },
    { q: 'Do we need a representative in the UK?', a: 'Article 27 of the UK GDPR provides for a written representative when a business without a UK establishment offers services to people there, with some exceptions. A lawyer practising in the UK should assess your case.' },
    { q: 'Do we need separate ads for London and other cities?', a: 'We do not split them at the start. We run a small pilot across the country or in one region and separate areas once the regional report shows real enquiries.' },
    { q: 'Do you guarantee a number of UK patients?', a: 'No. The consultation, suitability and price decide whether a patient goes ahead. We report ad spend, qualified enquiries and consultations separately.' },
  ],
  cta: 'Request a UK plan',
  sections: [
    {
      id: 'ingiltere-reklam-calismasi',
      kicker: 'Short answer',
      title: 'What does UK health tourism advertising include?',
      text: [
        'We set up four parts together: an English page about one treatment, a Google or Meta ad that leads to it, a team that replies during UK hours, and a record that follows each enquiry through to treatment. If one is missing, money spent on the others is hard to justify.',
        'The question changes with the treatment. People looking for [dental treatment](/dis-klinigi-reklam-ajansi) ask about the number of trips and the guarantee, those considering a [hair transplant](/sac-ekimi-reklam-ajansi) ask who performs it, and those considering [plastic surgery](/plastik-cerrahi-reklam-ajansi) ask about risks and check-ups at home. That is why the pilot starts with one branch.',
      ],
    },
    UK_EN,
    {
      id: 'nhs-ogutleri',
      kicker: 'The patient’s decision',
      title: 'What does the NHS advise, and how should your quote respond?',
      text: ['The NHS gives clear advice to people considering treatment abroad, and your patients read it before they write to you. We design the quote and consultation process so that they do not conflict with it.'],
      table: {
        head: ['NHS advice', 'What we set up at the clinic'],
        rows: [
          ['Have two consultations with the surgeon and time to think before surgery', 'A two-consultation schedule with no “decide today” pressure'],
          ['Do not pay to see a surgeon you have not met', 'A deposit is requested only after the doctor’s consultation'],
          ['Allow for exchange rates, a longer stay and return trips', 'A quote in pounds listing what is included, excluded and may cost extra'],
          ['Ask about check-ups at home and what happens if there are complications', 'A check-up schedule, a named contact and the medical report provided'],
          ['Wait before flying (for example, 5 to 7 days after breast surgery or liposuction)', 'The operating doctor sets the return date, not the package'],
        ],
      },
      sources: [['NHS: cosmetic surgery abroad', NHS_COS], ['NHS: treatment abroad checklist', NHS_LIST]],
    },
    {
      id: 'asa-kapsami',
      kicker: 'Advertising rules',
      title: 'Which of your ads fall within the ASA’s remit?',
      text: [
        'ASA/CAP guidance dated February 2026 looks at where an ad appears and whom it targets. For a clinic in Türkiye, the split is as follows.',
        'We suggest writing content outside the remit to the same standard. The ad brings the patient to that page, and a contradiction costs trust. For the Turkish side, see our [advertising law](/blog/saglik-turizmi-reklam-mevzuati-2026) guide.',
      ],
      table: {
        head: ['Where it appears', 'ASA remit', 'What we do'],
        rows: [
          ['Paid ads shown to people in the UK', 'Within remit, even if the company is in Türkiye', 'Check the copy against UK rules before publishing'],
          ['Social posts you pay to boost', 'Treated as paid ads', 'Review the post as ad copy'],
          ['A website ending in .uk', 'Marketing content is within remit', 'Raise this before you choose the domain'],
          ['The website or unpaid posts of a company not registered in the UK', 'Generally outside remit; complaints may be referred to a body in another country', 'Apply the same standard for claims and evidence'],
        ],
      },
      sources: [['ASA/CAP: remit and country of origin, 26 February 2026', REMIT]],
    },
    {
      id: 'ingiltere-veri-izni',
      kicker: 'Data and consent',
      title: 'How should you handle data from UK patients?',
      text: ['The UK GDPR also covers businesses without a UK establishment that offer services to people there. Your legal adviser decides how it applies to you; we set up the form and records with that in mind.'],
      steps: [
        ['Ask for little at first', 'Name, contact and treatment are enough. X-rays and medical history come later, through a secure channel and with explicit consent.'],
        ['Keep marketing consent separate', 'UK rules require prior consent for unsolicited marketing email, with a limited exception. We do not merge “get a quote” with “send me offers”.'],
        ['Name someone for deletion requests', 'The page says whom to contact, and the record shows who carries out the request.'],
      ],
      sources: [['UK GDPR, Article 3', `${GDPR}/3`], ['UK GDPR, Article 27: representatives', `${GDPR}/27`], ['PECR, regulation 22', PECR]],
    },
    {
      id: 'ingiltere-saati',
      kicker: 'Reply schedule',
      title: 'How do you staff for UK hours?',
      text: ['Türkiye keeps the same time all year while the UK changes its clocks, so the gap is 3 hours in winter and 2 in summer. A message sent after work in the UK arrives late in the evening in Istanbul.'],
      table: {
        head: ['Time in the UK', 'Istanbul, winter', 'Istanbul, summer', 'Who replies'],
        rows: [
          ['09:00–12:00', '12:00–15:00', '11:00–14:00', 'Patient adviser; a good time for doctor consultations'],
          ['12:00–15:00', '15:00–18:00', '14:00–17:00', 'Patient adviser; quotes and documents'],
          ['18:00–21:00', '21:00–00:00', '20:00–23:00', 'Evening cover, or a message giving a fixed reply time next morning'],
        ],
      },
    },
    {
      id: 'uk-klinik-plani',
      kicker: 'Work plan',
      title: en.heading,
      text: [en.plan],
      steps: [
        ['Preparation', 'We agree on the branch, target region, the person replying in English and a sample quote in pounds.'],
        ['Page and rule check', 'We write the English page, the doctor approves it, and we check claims against UK and Turkish rules.'],
        ['Pilot ads', 'We start with a few keyword groups and one landing page. In the first week we review search terms and the location report.'],
        ['Enquiry tracking', 'Each record keeps the campaign, keyword, treatment and consultation result in the CRM.'],
        ['Monthly decision', 'Work runs month by month. We decide together which ads continue, based on qualified consultations.'],
        ['Lasting visibility', 'We turn the most common questions from ads into English guides for search and AI answers.'],
      ],
    },
    {
      id: 'ingiltere-olcum',
      kicker: 'Measurement',
      title: en.measureTitle,
      text: [en.measure, 'Account setup is described on our [health tourism Google Ads](/saglik-turizmi-google-ads) page and enquiry records on the [health tourism CRM](/hizmetler/saglik-turizmi-crm-yazilimi) page.'],
    },
    {
      id: 'ingiltere-seo-geo',
      kicker: 'SEO and guides',
      title: 'How do you build Google and AI visibility in the UK?',
      text: [
        'Each important patient question needs one English page that answers it: how many trips, what the price includes, who provides care at home. Such pages can serve as sources for both Google and AI answers. See [international SEO](/hizmetler/uluslararasi-seo-hizmeti) and [health tourism GEO](/saglik-turizmi-geo).',
        `${en.evidence} Continue by topic: [${en.labels[0]}](${ADS}), [${en.labels[1]}](${PATIENTS}), [${en.labels[2]}](${DENTAL}) and [${en.labels[3]}](${HAIR}).`,
      ],
    },
  ],
};

export const UK_PAGE = { tr: TR, en: EN };
