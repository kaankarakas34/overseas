// Başvuru ölçümü (CNT-10) ve uluslararası SEO (CNT-03) rehberlerinin tek kaynağı; healthTourismGuides.mjs listesi üzerinden yayınlanır.
// Konu ayrımı: CPL/CAC hesabı /blog/saglik-turizminde-hasta-kazanma-maliyeti, lead tanımı /blog/saglik-turizminde-lead-kalitesi,
// hizmet /hizmetler/uluslararasi-seo-hizmeti sayfasındadır. Çok dilli site kurulumu /saglik-turizmi/cok-dilli-web-sitesi sayfasında anlatılır.
// Dayanak: Google Analytics Yardım, Meta İşletme Yardım, Google Arama Merkezi (25.12.2026'da okundu). Hesap örnekleri varsayımdır ve öyle yazılır.

const PII = 'https://support.google.com/analytics/answer/6366371';
const UTM = 'https://support.google.com/analytics/answer/10917952';
const KEY_EVENTS = 'https://support.google.com/analytics/answer/9267568';
const META_DATA = 'https://www.facebook.com/business/help/361948878201809';
const MULTI = 'https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites';
const HREFLANG_DOC = 'https://developers.google.com/search/docs/specialty/international/localized-versions';

const MEASURE = '/blog/saglik-turizmi-nitelikli-lead-olcumu';
const ABROAD = '/blog/yurtdisi-seo-nedir';
const COUNTRY = '/blog/uluslararasi-seo-hedef-ulke-secimi';
const HREFLANG = '/blog/saglik-sitelerinde-hreflang-canonical';
const COST = '/blog/saglik-turizminde-hasta-kazanma-maliyeti';
const LEADS = '/blog/saglik-turizminde-lead-kalitesi';
const BUDGET = '/blog/saglik-turizmi-reklam-butcesi-nasil-belirlenir';
const CRM = '/hizmetler/saglik-turizmi-crm-yazilimi';
const SEO = '/hizmetler/uluslararasi-seo-hizmeti';
const SITE_PLAN = '/saglik-turizmi/cok-dilli-web-sitesi';
const GERMANY = '/blog/almanya-saglik-turizmi-seo-stratejisi';

const TR = { guide: true, hasEnglish: true, lang: 'tr', serviceCategory: 'Rehber', updated: '2026-12-25', faqTitle: 'Sık sorulan sorular', sourcesTitle: 'Kaynaklar' };
const EN = { guide: true, hasEnglish: true, lang: 'en', serviceCategory: 'Guide', updated: '2026-12-25', faqTitle: 'Frequently asked questions', sourcesTitle: 'Sources' };

const MEASURE_GUIDE = {
  path: MEASURE,
  tr: {
    ...TR,
    serviceName: 'Nitelikli lead ölçümü',
    title: 'Sağlık Turizminde Nitelikli Lead Nasıl Ölçülür?',
    description: 'GA4 ve CRM verisini birleştirerek nitelikli lead ölçümü: kampanya etiketi, başvuru aşamaları, ROAS ve ROI hesabı, aylık pazarlama raporu.',
    h1: 'Sağlık turizminde nitelikli lead nasıl ölçülür?',
    lede: 'Reklam paneli başvuruyu, CRM ise sonrasını gösterir. İkisini birleştirmeden hangi kampanyanın hasta getirdiğini bilemezsiniz.',
    answer: {
      title: 'Kısa cevap',
      text: 'Her reklam bağlantısına kampanya etiketi koyun ve bu etiketi form ile birlikte CRM’e yazdırın. CRM’de az sayıda aşama kullanın: ulaşıldı, uygun, teklif, geldi. Ay sonunda harcamayı bu aşamalara bölün. Hasta bilgisini analitik ve reklam araçlarına göndermeyin.',
    },
    sections: [
      {
        id: 'hangi-arac',
        title: 'GA4 ve CRM hangi soruyu cevaplar?',
        table: {
          head: ['Soru', 'GA4', 'CRM'],
          rows: [
            ['Kişi hangi kampanyadan geldi?', 'Evet', 'Etiket kaydedilirse evet'],
            ['Formu gönderdi mi?', 'Evet, temel etkinlik olarak', 'Evet'],
            ['Ulaşıldı mı, uygun mu?', 'Hayır', 'Evet'],
            ['Tedaviye geldi mi?', 'Hayır', 'Evet'],
            ['Kişinin adı ve sağlık bilgisi', 'Asla gönderilmez', 'Yetkili ekip görür'],
          ],
        },
      },
      {
        id: 'kampanya-etiketi',
        title: 'Kampanya etiketleri nasıl yazılır?',
        intro: 'Etiket, bağlantının sonuna eklenen kısa bilgidir. Google Analytics kaynak, araç ve kampanya adını bu etiketlerden okur.',
        table: {
          head: ['Etiket', 'Örnek değer', 'Kural'],
          rows: [
            ['utm_source', 'google, meta', 'Platformun adı; hep aynı yazım'],
            ['utm_medium', 'cpc, social, email', 'Kanalın türü'],
            ['utm_campaign', 'de-implant-2027-01', 'Ülke, hizmet ve dönem; kişi bilgisi yok'],
            ['utm_content', 'video-hekim', 'Reklamın hangi sürümü olduğu'],
          ],
        },
        outro: 'Büyük-küçük harfi karıştırmayın; “Meta” ve “meta” raporda iki ayrı kaynak gibi görünebilir. Meta reklamlarında ek dikkat gerekir: Meta, adreslerde ve etkinlik adlarında sağlık durumu veya tedavi bilgisi paylaşılmasını yasaklar. Orada tedavi adı yerine kendi kodunuzu kullanın.',
      },
      {
        id: 'asamalar',
        title: 'CRM’de hangi aşamalar olmalı?',
        table: {
          head: ['Aşama', 'Ne zaman seçilir?', 'Kim seçer?'],
          rows: [
            ['Başvuru', 'Yeni ve tekil kayıt açıldığında', 'Sistem'],
            ['Ulaşıldı', 'Kişiyle gerçekten konuşulduğunda', 'Koordinatör'],
            ['Uygun', 'Kurumun yazılı ölçütü karşılandığında', 'Koordinatör'],
            ['Teklif', 'Hekim değerlendirmesinden sonra plan gönderildiğinde', 'Koordinatör'],
            ['Geldi', 'Kişi hizmet aldığında', 'Kurum'],
            ['Kapandı', 'Neden yazılarak', 'Koordinatör'],
          ],
        },
        outro: `Pazarlama uygunluğu tıbbi uygunluk değildir; tedavi kararını hekim verir. “Uygun” ölçütünü nasıl yazacağınızı [lead kalitesi rehberinde](${LEADS}) anlattık.`,
      },
      {
        id: 'roas-roi',
        title: 'ROAS ve ROI nasıl hesaplanır?',
        intro: 'Aşağıdaki sayılar varsayımdır. Sektör ortalaması veya müşteri sonucu değildir.',
        table: {
          head: ['Ölçü', 'Hesap', 'Örnek'],
          rows: [
            ['ROAS', 'Reklamdan gelen ciro / reklam harcaması', '300.000 / 60.000 = 5'],
            ['Toplam maliyet', 'Reklam + ajans + ekip + hizmetin maliyeti', '60.000 + 30.000 + 150.000 = 240.000 TL'],
            ['Kâr', 'Ciro − toplam maliyet', '300.000 − 240.000 = 60.000 TL'],
            ['ROI', 'Kâr / toplam maliyet', '60.000 / 240.000 = %25'],
          ],
        },
        outro: `ROAS 5 görünürken gerçek getiri %25’tir. Bu yüzden bütçe kararını yalnız ROAS ile vermeyin. Başvuru ve hasta başına maliyeti [hasta kazanma maliyeti rehberinde](${COST}) adım adım hesapladık.`,
      },
      {
        id: 'rapor',
        title: 'Aylık pazarlama raporunda hangi sütunlar olmalı?',
        intro: 'Bir klinik için pazarlama paneli tek tabloyla başlayabilir. Her satır bir ülke ve kampanyadır.',
        bullets: [
          'Harcama, para birimi ve dönem',
          'Tekil başvuru, ulaşılan ve uygun kişi sayısı',
          'Teklif alan ve gelen kişi sayısı',
          'Uygun başvuru başına ve gelen hasta başına maliyet',
          'En sık üç kapanış nedeni',
          'Bu ay değiştirilen şey ve gelecek ayın tek kararı',
        ],
        outro: `Kasımda başvuran kişi şubatta gelebilir. Bu yüzden sonucu başvuru ayına yazın ve eski ayları güncelleyin. Bütçeyi ülkelere ve hizmetlere paylaştırırken [reklam bütçesi rehberini](${BUDGET}) kullanın.`,
      },
      {
        id: 'gizlilik',
        title: 'Hangi veri analitik araçlarına gönderilmez?',
        bullets: [
          'Ad, e-posta, telefon ve pasaport numarası',
          'Tanı, tedavi, rapor ve fotoğraf',
          'Bu bilgileri içeren sayfa adresi veya sayfa başlığı',
          'Hastaya ait serbest metin ve sohbet kaydı',
        ],
        outro: 'Google Analytics, kişiyi tanımlayan bilginin gönderilmesini yasaklar. Teşekkür sayfasının adresinde e-posta veya telefon taşınmadığını ayrıca kontrol edin.',
      },
    ],
    faq: [
      ['Sağlık turizmi dönüşüm takibi için en az ne kurulmalı?', 'Üç şey: form, telefon ve WhatsApp tıklamasının ayrı ölçülmesi, her reklam bağlantısında kampanya etiketi ve CRM’de başvurunun kaynağı. Bunlar yoksa hangi reklamın başvuru getirdiği tahmin olarak kalır.'],
      ['MQL ve SQL ayrımı gerekli mi?', 'Küçük ekipte hayır. “Ulaşıldı” ve “uygun” çoğu zaman yeterlidir. Pazarlama ve satış ayrı ekiplerse, başvurunun hangi koşulda devredileceğini yazmak için MQL ve SQL ayrımı işe yarar.'],
      ['GA4 ile reklam panelindeki sayılar neden farklı?', 'Araçlar tıklamayı, süreyi ve izin vermeyen ziyaretçiyi farklı sayar. Karar için tek kaynak seçin: başvuru sayısını CRM’den, harcamayı reklam panelinden alın.'],
      ['Nitelikli lead oranı kaç olmalı?', 'Herkes için geçerli bir oran yok. Uygun kişi sayısını ulaşılan veya bütün başvurulara bölün, hangisini seçtiğinizi yazın ve kendi geçmiş aylarınızla karşılaştırın.'],
      ['Bunun için CRM yazılımı şart mı?', 'Az başvuruda düzenli bir tablo yeterlidir. Birden çok koordinatör, dil ve kanal varsa kayıtların karışmaması için CRM gerekir.'],
    ],
    sources: [
      ['Google Analytics: temel etkinlikler (İngilizce)', KEY_EVENTS],
      ['Google Analytics: kampanya etiketleri (İngilizce)', UTM],
      ['Google Analytics: kişisel bilgi göndermeme (İngilizce)', PII],
      ['Meta: paylaşılması yasak bilgiler (İngilizce)', META_DATA],
    ],
    related: { title: 'Kaydı düzenli tutmak için', text: `Başvuru, dil ve kaynak bilgisini tek yerde toplamak isterseniz [sağlık turizmi CRM yazılımı](${CRM}) sayfasına bakın.` },
    cta: { title: 'Raporunuzu birlikte okuyalım', text: 'Son ayın harcama ve başvuru sayılarını getirin; hangi aşamada kayıp olduğunu birlikte bulalım.', button: 'Ön Görüşme Al' },
  },
  en: {
    ...EN,
    serviceName: 'Measuring qualified leads',
    title: 'How to Measure Qualified Medical Tourism Leads',
    description: 'Combine GA4 and CRM data to measure qualified medical tourism leads: campaign tags, inquiry stages, ROAS and ROI, and a simple monthly marketing report.',
    h1: 'How do you measure qualified leads in medical tourism?',
    lede: 'Ad platforms show inquiries; your CRM shows what happened next. Without joining the two, you cannot tell which campaign brought patients.',
    answer: {
      title: 'Short answer',
      text: 'Add a campaign tag to every ad link and save it to your CRM with the form. Use a few stages: reached, suitable, offer, arrived. At the end of the month, divide the spend by each stage. Do not send patient information to analytics or advertising tools.',
    },
    sections: [
      {
        id: 'hangi-arac',
        title: 'Which questions do GA4 and a CRM answer?',
        table: {
          head: ['Question', 'GA4', 'CRM'],
          rows: [
            ['Which campaign did the person come from?', 'Yes', 'Yes, if the tag is saved'],
            ['Did they send the form?', 'Yes, as a key event', 'Yes'],
            ['Were they reached, and suitable?', 'No', 'Yes'],
            ['Did they come for treatment?', 'No', 'Yes'],
            ['Name and health information', 'Never sent', 'Seen by authorised staff'],
          ],
        },
      },
      {
        id: 'kampanya-etiketi',
        title: 'How do you write campaign tags?',
        intro: 'A tag is a short piece of information at the end of a link. Google Analytics reads the source, medium and campaign name from it.',
        table: {
          head: ['Tag', 'Example value', 'Rule'],
          rows: [
            ['utm_source', 'google, meta', 'The platform’s name, always spelled the same way'],
            ['utm_medium', 'cpc, social, email', 'The type of channel'],
            ['utm_campaign', 'de-implant-2027-01', 'Country, service and period; no personal information'],
            ['utm_content', 'video-doctor', 'Which version of the ad it is'],
          ],
        },
        outro: 'Keep capital letters consistent; “Meta” and “meta” may appear as two sources. Take extra care with Meta ads: Meta bans sharing health conditions or treatments in addresses and event names. Use your own code there instead of the treatment name.',
      },
      {
        id: 'asamalar',
        title: 'Which stages should the CRM have?',
        table: {
          head: ['Stage', 'When to choose it', 'Who chooses it'],
          rows: [
            ['Inquiry', 'A new, unique record is created', 'System'],
            ['Reached', 'You have really spoken to the person', 'Coordinator'],
            ['Suitable', 'Your written criteria are met', 'Coordinator'],
            ['Offer', 'A plan is sent after the medical assessment', 'Coordinator'],
            ['Arrived', 'The person received the service', 'Clinic'],
            ['Closed', 'With a reason', 'Coordinator'],
          ],
        },
        outro: `Suitable for marketing does not mean medically suitable; the doctor decides on treatment. Our [lead quality guide](${LEADS}) helps you write the criteria.`,
      },
      {
        id: 'roas-roi',
        title: 'How do you calculate ROAS and ROI?',
        intro: 'The figures below are assumptions. They are not industry averages or client results.',
        table: {
          head: ['Measure', 'Calculation', 'Example'],
          rows: [
            ['ROAS', 'Revenue from ads / ad spend', '300,000 / 60,000 = 5'],
            ['Total cost', 'Ads + agency + team + cost of the service', '60,000 + 30,000 + 150,000 = TRY 240,000'],
            ['Profit', 'Revenue − total cost', '300,000 − 240,000 = TRY 60,000'],
            ['ROI', 'Profit / total cost', '60,000 / 240,000 = 25%'],
          ],
        },
        outro: `ROAS shows 5 while the real return is 25%, so do not decide on budgets by ROAS alone. The [patient acquisition cost guide](${COST}) works through the cost per inquiry and per patient.`,
      },
      {
        id: 'rapor',
        title: 'Which columns belong in a monthly report?',
        intro: 'A clinic’s marketing dashboard can start as a single table, with one row per country and campaign.',
        bullets: [
          'Spend, currency and period',
          'Unique inquiries, people reached and suitable people',
          'People who received an offer and people who arrived',
          'Cost per suitable inquiry and per patient who arrived',
          'The three most common reasons for closing',
          'What changed this month and one decision for the next',
        ],
        outro: `Someone who inquires in November may arrive in February. Record results under the month of the inquiry and update earlier months. Use the [budget guide](${BUDGET}) to divide spend between countries and services.`,
      },
      {
        id: 'gizlilik',
        title: 'What should never go to analytics tools?',
        bullets: [
          'Names, emails, phone numbers and passport numbers',
          'Diagnoses, treatments, reports and photos',
          'Page addresses or titles that contain any of these',
          'Free text and chat records from patients',
        ],
        outro: 'Google Analytics bans sending information that identifies a person. Check that the address of your thank-you page does not carry an email or phone number.',
      },
    ],
    faq: [
      ['What is the minimum setup for conversion tracking?', 'Three things: separate measurement of forms, calls and WhatsApp clicks, a campaign tag on every ad link, and the source of each inquiry in the CRM. Without them, knowing which ad brought an inquiry is guesswork.'],
      ['Do we need separate MQL and SQL stages?', 'Not in a small team: “reached” and “suitable” are usually enough. If marketing and sales are separate, MQL and SQL help you define when an inquiry is handed over.'],
      ['Why do GA4 and ad platforms show different numbers?', 'They count clicks, time periods and visitors without consent differently. Choose one source per decision: inquiries from the CRM, spend from the ad platform.'],
      ['What should the qualified lead rate be?', 'There is no rate that fits everyone. Divide suitable people by people reached or by all inquiries, note which one you chose and compare it with your own earlier months.'],
      ['Do we need CRM software for this?', 'With few inquiries, a tidy spreadsheet is enough. With several coordinators, languages and channels, a CRM keeps records from getting mixed up.'],
    ],
    sources: [
      ['Google Analytics: key events', KEY_EVENTS],
      ['Google Analytics: campaign tags', UTM],
      ['Google Analytics: avoid sending personal information', PII],
      ['Meta: prohibited information', META_DATA],
    ],
    related: { title: 'Keeping records in order', text: `To keep inquiries, languages and sources in one place, see our [medical tourism CRM](${CRM}).` },
    cta: { title: 'Let us read your report together', text: 'Bring last month’s spend and inquiry numbers. We will find the stage where people drop out.', button: 'Request a Consultation' },
  },
};

const ABROAD_GUIDE = {
  path: ABROAD,
  tr: {
    ...TR,
    updated: '2026-12-30',
    serviceName: 'Yurt dışı SEO rehberi',
    title: 'Yurtdışı SEO Nedir? Uluslararası SEO Rehberi',
    description: 'Yurtdışı SEO nedir, yerel SEO’dan farkı ne? Hedef ülke ve dil seçimi, kelime araştırması, yerelleştirme, rakip analizi ve sonucun ölçümü.',
    h1: 'Yurtdışı SEO nedir, uluslararası SEO nasıl planlanır?',
    lede: 'Başka bir ülkedeki müşteri başka sözcüklerle arar ve başka rakipler görür. Yurtdışı SEO, sitenizi o aramaya göre hazırlama işidir.',
    answer: {
      title: 'Kısa cevap',
      text: 'Yurtdışı SEO, sitenizin başka bir ülkedeki veya dildeki aramalarda bulunması için yapılan çalışmadır. Uluslararası SEO ve global SEO da aynı iş için kullanılır. Hedef ülkeyi seçmek, o dilde aranan kelimeleri bulmak, içeriği yerelleştirmek ve dil sürümlerini Google’a doğru tanıtmak bu işin parçalarıdır.',
    },
    sections: [
      {
        id: 'fark',
        title: 'Yurtdışı SEO ile yerel SEO arasındaki fark nedir?',
        table: {
          head: ['Konu', 'Yerel SEO', 'Yurtdışı SEO'],
          rows: [
            ['Müşteri nerede?', 'Yakın çevrede', 'Başka ülkede'],
            ['Nasıl arar?', '“Yakınımdaki diş hekimi”', '“Dental implants Istanbul”'],
            ['Öne çıkan araç', 'Google İşletme Profili ve harita', 'Dil sayfaları ve rehberler'],
            ['Rakipler', 'Aynı ilçedeki işletmeler', 'O ülkedeki klinikler, portallar ve diğer ülkeler'],
            ['Ek soru', 'Ne zaman açıksınız?', 'Nasıl gelirim, dönünce kim takip eder?'],
          ],
        },
        outro: 'İkisi birbirinin yerine geçmez. [İstanbul’daki bir klinik](/istanbul-saglik-turizmi-reklam-ajansi) hem haritada doğru görünmeli hem de hedef dilde cevap vermelidir.',
      },
      {
        id: 'surec',
        title: 'Uluslararası SEO nasıl yapılır?',
        steps: [
          ['Tek ülke ve dil seçin', 'Talebi, rakipleri ve o dilde cevap verecek ekibi birlikte değerlendirin.'],
          ['Kelimeleri o dilde araştırın', 'Türkçe listeyi çevirmeyin. O ülkedeki kişinin yazdığı sözcüğü bulun.'],
          ['Rakiplere bakın', 'İlk sayfada klinik mi, haber sitesi mi, portal mı var? Ne tür sayfa hazırlayacağınızı bu gösterir.'],
          ['Sayfaları yazın', 'Her sayfa tek soruya cevap versin; ulaşım, takip ve yerel kaygılar da yer alsın.'],
          ['Teknik bağlantıyı kurun', 'Her dile ayrı adres verin ve dil sürümlerini birbirine bağlayın.'],
          ['Ülke ülke ölçün', 'Search Console’da ülke filtresiyle bakın, başvuruları CRM ile eşleştirin.'],
        ],
      },
      {
        id: 'ulke-dil',
        title: 'Ülke hedefli SEO mu, dil hedefli SEO mu?',
        intro: 'Hedefiniz bir ülkeyse sayfayı o ülkedeki kişiye, bir dilse o dili konuşan herkese yazarsınız.',
        table: {
          head: ['Durum', 'Dil hedefi', 'Ülke hedefi'],
          rows: [
            ['Örnek', 'Almanca konuşan herkes', 'Yalnız Almanya'],
            ['Hreflang kodu', 'de', 'de-DE'],
            ['Sayfada değişen', 'Yalnız dil', 'Dil, para birimi, uçuş, kurallar ve örnekler'],
            ['Ne zaman seçilir?', 'Başlangıçta; ülkeler arasında cevap değişmiyorsa', 'Aynı dilde iki ülkeye farklı cevap veriyorsanız'],
          ],
        },
        outro: `Çoğu klinik dille başlayabilir. Google ülkeyi alan adından (.de gibi), hreflang etiketinden, sayfadaki yerel adres ve para biriminden, o ülkedeki sitelerin verdiği bağlantılardan anlamaya çalışır. Alt klasör, alt alan adı ve ülke alan adını [çok dilli site yazısında](${SITE_PLAN}) karşılaştırdık.`,
      },
      {
        id: 'kelime',
        title: 'Yabancı dilde kelime nasıl seçilir?',
        intro: 'Aynı tedavi için birkaç sözcük kullanılabilir. Biri hastanın, diğeri hekimin sözcüğüdür.',
        bullets: [
          'O dili ana dili gibi bilen birine hastaların ne yazdığını sorun.',
          'Google’ın o ülkedeki önerilerine ve ilgili aramalarına bakın.',
          'Gelen e-posta ve WhatsApp mesajlarındaki sözcükleri not edin.',
          'Her kelimeyi bir sayfaya bağlayın; iki sayfa aynı kelime için yarışmasın.',
          'Arama hacmi tahmindir. Küçük görünen bir kelime, doğru kişiyi getiriyorsa değerlidir.',
        ],
      },
      {
        id: 'rakip',
        title: 'Ülke bazlı rakip analizi nasıl yapılır?',
        table: {
          head: ['Bakılacak yer', 'Size söylediği'],
          rows: [
            ['İlk sayfadaki site türü', 'Google’ın bu aramada ne tür sayfa gösterdiği'],
            ['Rakibin cevaplamadığı soru', 'Sizin için içerik fırsatı'],
            ['Kaynak ve hekim bilgisi', 'O konuda beklenen güven düzeyi'],
            ['Kullanılan dil', 'Çeviri mi, yerel bir metin mi olduğu'],
          ],
        },
        outro: 'Rakibin metnini kopyalamayın. Eksik bıraktığı soruyu kendi bilginizle cevaplayın.',
      },
      {
        id: 'saglik',
        title: 'Sağlık kuruluşlarında ne değişir?',
        intro: 'Google, sağlık gibi insanın hayatını etkileyen konularda güvenilirliğe daha çok önem verir. Hekim onayı, açık kaynak ve doğru kurum bilgisi bu yüzden önce gelir. Hedef ülkenin sağlık reklamı kuralları da metni etkiler.',
        outro: `Almanca bir örnek için [Almanya sağlık turizmi SEO rehberine](${GERMANY}) bakabilirsiniz.`,
      },
    ],
    faq: [
      ['Yurtdışı SEO ne kadar sürede sonuç verir?', 'Kesin süre verilemez. Sitenin geçmişi, rekabet ve yayınladığınız içerik süreyi değiştirir. İlk aylarda sayfaların dizine girip girmediğine ve hangi aramalarda göründüğüne bakın.'],
      ['Siteyi hedef ülkede barındırmak şart mı?', 'Hayır. Sayfanın o ülkede hızlı açılması ve dilin, adresin, içeriğin doğru olması daha önemlidir.'],
      ['Yurtdışı SEO mu, Google Ads mi?', 'Reklam talebi daha erken gösterir ama ödeme durunca biter. SEO daha yavaş başlar. Yeni bir ülkede küçük bir reklam denemesi, hangi sayfaları yazacağınızı seçmeye yardım eder.'],
      ['Yurtdışı SEO danışmanlığı neleri kapsar?', 'Ülke ve kelime araştırması, sayfa planı, teknik kontrol, içerik ve ölçüm. Teklifte hangi ülkenin, kaç sayfanın ve metni kimin onaylayacağının yazmasını isteyin.'],
    ],
    sources: [
      ['Google Arama Merkezi: çok bölgeli ve çok dilli siteler (İngilizce)', MULTI],
      ['Google Arama Merkezi: faydalı ve güvenilir içerik (İngilizce)', 'https://developers.google.com/search/docs/fundamentals/creating-helpful-content'],
    ],
    related: { title: 'Sıradaki adımlar', text: `Ülkeye karar vermek için [hedef ülke seçimi](${COUNTRY}), dil etiketleri için [hreflang rehberi](${HREFLANG}) hazır. Çalışmayı bizim yürütmemizi isterseniz kapsam [uluslararası SEO hizmeti](${SEO}) sayfasındadır.` },
    cta: { title: 'İlk ülkenizi konuşalım', text: 'Sitenizi ve hedeflediğiniz ülkeyi yazın; o ülkedeki arama sonuçlarına birlikte bakalım.', button: 'Ön Görüşme Al' },
  },
  en: {
    ...EN,
    updated: '2026-12-30',
    serviceName: 'International SEO guide',
    title: 'What Is International SEO? A Practical Guide',
    description: 'What is international SEO and how does it differ from local SEO? Choosing a country and language, keyword research, localisation, competitors and tracking.',
    h1: 'What is international SEO, and how do you plan it?',
    lede: 'Customers in another country use other words and see other competitors. International SEO prepares your site for their searches.',
    answer: {
      title: 'Short answer',
      text: 'International SEO is the work that helps your site appear in searches in another country or language. It is also called global SEO. It includes choosing a target country, finding the words people use there, localising content and telling Google correctly about your language versions.',
    },
    sections: [
      {
        id: 'fark',
        title: 'How does it differ from local SEO?',
        table: {
          head: ['Topic', 'Local SEO', 'International SEO'],
          rows: [
            ['Where is the customer?', 'Nearby', 'In another country'],
            ['How do they search?', '“Dentist near me”', '“Dental implants Istanbul”'],
            ['Main tool', 'Google Business Profile and maps', 'Language pages and guides'],
            ['Competitors', 'Businesses in the same district', 'Clinics there, portals and other countries'],
            ['Extra question', 'When are you open?', 'How do I get there, and who follows up?'],
          ],
        },
        outro: 'One does not replace the other. [A clinic in Istanbul](/istanbul-saglik-turizmi-reklam-ajansi) should be correct on the map and also answer questions in the target language.',
      },
      {
        id: 'surec',
        title: 'How do you do international SEO?',
        steps: [
          ['Choose one country and language', 'Look at demand, competitors and who can reply in that language.'],
          ['Research words in that language', 'Do not translate your existing list. Find what people there really type.'],
          ['Study the competitors', 'Does the first page show clinics, news sites or portals? This tells you what kind of page to prepare.'],
          ['Write the pages', 'Each page answers one question and covers travel, follow-up and local concerns.'],
          ['Set up the technical links', 'Give each language its own address and connect the versions.'],
          ['Measure by country', 'Use the country filter in Search Console and match inquiries with your CRM.'],
        ],
      },
      {
        id: 'ulke-dil',
        title: 'Should you target a country or a language?',
        intro: 'If you target a country, you write for people who live there. If you target a language, you write for everyone who speaks it.',
        table: {
          head: ['Topic', 'Language target', 'Country target'],
          rows: [
            ['Example', 'Everyone who speaks German', 'Germany only'],
            ['Hreflang code', 'de', 'de-DE'],
            ['What changes on the page', 'Only the language', 'Language, currency, flights, rules and examples'],
            ['When to choose it', 'At the start, if the answer is the same in each country', 'When two countries share a language but need different answers'],
          ],
        },
        outro: `Most clinics can start with a language. Google looks for the country in the domain (such as .de), hreflang tags, local addresses and currency on the page, and links from sites in that country. Our [multilingual website guide](${SITE_PLAN}) compares subfolders, subdomains and country domains.`,
      },
      {
        id: 'kelime',
        title: 'How do you choose keywords in another language?',
        intro: 'The same treatment can have several names. One is the patient’s word, another is the doctor’s.',
        bullets: [
          'Ask a native speaker what patients would type.',
          'Look at Google’s suggestions and related searches in that country.',
          'Note the words used in the emails and WhatsApp messages you receive.',
          'Connect each keyword to one page, so that two pages do not compete.',
          'Search volume is an estimate. A small keyword is valuable if it brings the right person.',
        ],
      },
      {
        id: 'rakip',
        title: 'How do you analyse competitors by country?',
        table: {
          head: ['Where to look', 'What it tells you'],
          rows: [
            ['Type of site on the first page', 'What kind of page Google shows for this search'],
            ['Questions competitors leave open', 'A content opportunity for you'],
            ['Sources and doctor details', 'The level of trust expected on this topic'],
            ['The language used', 'Whether the text is a translation or truly local'],
          ],
        },
        outro: 'Do not copy a competitor’s text. Answer the question they missed with your own knowledge.',
      },
      {
        id: 'saglik',
        title: 'What changes for healthcare organisations?',
        intro: 'Google puts more weight on trust for topics that affect people’s lives, such as health. A doctor’s approval, clear sources and correct company details therefore come first. The target country’s health advertising rules also affect the text.',
        outro: `For an example in German, see our [SEO guide for Germany](${GERMANY}).`,
      },
    ],
    faq: [
      ['How long does international SEO take?', 'Nobody can give a fixed period. The history of the site, the competition and your content all matter. In the first months, check whether pages are indexed and which searches they appear for.'],
      ['Does the site have to be hosted in the target country?', 'No. It matters more that the page loads quickly there and that the language, address and content are right.'],
      ['International SEO or Google Ads?', 'Ads show demand sooner but stop when you stop paying. SEO starts more slowly. In a new country, a small ad test helps you decide which pages to write.'],
      ['What does international SEO consulting include?', 'Country and keyword research, a page plan, technical checks, content and measurement. Ask the offer to state the country, the number of pages and who approves the text.'],
    ],
    sources: [
      ['Google Search Central: multi-regional and multilingual sites', MULTI],
      ['Google Search Central: helpful, reliable content', 'https://developers.google.com/search/docs/fundamentals/creating-helpful-content'],
    ],
    related: { title: 'Next steps', text: `Use [choosing a target country](${COUNTRY}) to decide where to start, and the [hreflang guide](${HREFLANG}) for language tags. If you would like us to do the work, see our [international SEO service](${SEO}).` },
    cta: { title: 'Let us talk about your first country', text: 'Tell us your site and the country you have in mind. We will look at the search results there together.', button: 'Request a Consultation' },
  },
};

const COUNTRY_GUIDE = {
  path: COUNTRY,
  tr: {
    ...TR,
    serviceName: 'Hedef ülke seçimi',
    title: 'Uluslararası SEO’da Hedef Ülke Nasıl Seçilir?',
    description: 'Yurtdışı SEO için hedef ülke seçimi: talep, rekabet, dil, ekip ve mevzuat puanı, veri yokken karar verme yolu ve 90 günlük deneme planı.',
    h1: 'Uluslararası SEO’da hedef ülke nasıl seçilir?',
    lede: 'En kalabalık ülke, sizin için en iyi ülke olmayabilir. Bu rehber, kararı beş soruyla puanlamanızı sağlar.',
    answer: {
      title: 'Kısa cevap',
      text: 'Hedef ülkeyi talebe, rekabete, dil gücünüze, hizmeti sunabilme durumunuza ve o ülkenin kurallarına göre seçin. Her ölçüte 1 ile 5 arasında puan verin. Kendi başvuru kayıtlarınız, genel pazar rakamlarından daha değerlidir. Önce tek ülkeyle 90 günlük bir deneme yapın, sonra genişleyin.',
    },
    sections: [
      {
        id: 'olcutler',
        title: 'Hangi beş ölçüte bakılır?', outro: 'Konuya yeni başlıyorsanız önce [yurt dışı SEO nedir](/blog/yurtdisi-seo-nedir) yazısını okuyun. Seçimi birlikte yapmak isterseniz [uluslararası SEO danışmanlığı](/hizmetler/uluslararasi-seo-hizmeti) sayfasına bakın.',
        table: {
          head: ['Ölçüt', 'Sorulacak soru', 'Nereden bakılır?'],
          rows: [
            ['Talep', 'Bu ülkeden başvuru veya ziyaret geliyor mu?', 'CRM, Search Console, reklam denemesi'],
            ['Rekabet', 'İlk sayfada bizim gibi kurumlar var mı?', 'O ülkenin arama sonuçları'],
            ['Dil', 'O dilde kim yazacak, kim cevap verecek?', 'Ekip listesi'],
            ['Hizmet', 'Ulaşım, kalış ve dönüş takibi mümkün mü?', 'Hasta koordinasyonu'],
            ['Kurallar', 'Sağlık reklamında ne yasak?', 'Yerel hukuk danışmanı'],
          ],
        },
      },
      {
        id: 'puanlama',
        title: 'Ülke puanlama tablosu nasıl doldurulur?',
        intro: 'Aşağıdaki puanlar uydurulmuş bir klinik içindir ve yalnız yöntemi gösterir. Gerçek ülkeler hakkında bir değerlendirme değildir.',
        table: {
          head: ['Ölçüt (ağırlık)', 'Ülke A', 'Ülke B', 'Ülke C'],
          rows: [
            ['Talep (×3)', '4', '5', '2'],
            ['Rekabet, 5 = düşük (×1)', '3', '1', '4'],
            ['Dil (×2)', '5', '2', '4'],
            ['Hizmet (×2)', '4', '3', '4'],
            ['Kurallar, 5 = net (×1)', '3', '3', '3'],
            ['Toplam', '36', '29', '29'],
          ],
        },
        outro: 'Ülke B’nin talebi daha yüksek, ama ekip o dilde zayıf. Bu yüzden klinik A ile başlar, B için önce dil ekibini kurar. Ağırlıkları kendi kurumunuza göre değiştirin.',
      },
      {
        id: 'veri-yoksa',
        title: 'Elinizde veri yoksa nasıl karar verirsiniz?',
        steps: [
          ['Son başvuruları sayın', 'Son 12 ayda gelen e-posta, form ve mesajları ülkeye göre ayırın.'],
          ['Ekibe sorun', 'En kolay hangi dilde konuşuyor, hangi ülkede takipte zorlanıyorsunuz?'],
          ['Arama sonuçlarına bakın', 'Üç ana kelimeyi o ülkenin dilinde aratın ve çıkan sayfaları yazın.'],
          ['Küçük bir deneme yapın', 'Tek sayfa ve küçük bir reklamla gerçek ilgiyi görün.'],
        ],
      },
      {
        id: 'ingiltere-almanya',
        title: 'İngiltere ile Almanya’yı aynı planla hedefleyebilir misiniz?',
        intro: 'Hayır. İki ülke dilde, reklam kurallarında ve arama sonuçlarında ayrılır.',
        table: {
          head: ['Konu', 'İngiltere', 'Almanya'],
          rows: [
            ['Dil', 'İngilizce; başka ülkeler de aynı sayfayı okur', 'Almanca; Avusturya ve İsviçre de okuyabilir'],
            ['Kelime', '“Turkey teeth” gibi günlük ifadeler çıkabilir', 'Tıbbi ve günlük ad birlikte aranabilir'],
            ['Reklam kuralı', 'ASA ve CAP kuralları', 'İlaç ve tedavi reklamı yasası (HWG)'],
          ],
        },
        outro: 'Bu tablo ayrımın nerede başladığını gösterir. Kuralları yayından önce o ülkedeki bir hukukçuya danışın.',
      },
      {
        id: 'deneme',
        title: '90 günlük deneme nasıl planlanır?',
        table: {
          head: ['Dönem', 'Yapılacak iş', 'Bakılacak sonuç'],
          rows: [
            ['1–30. gün', 'Tek tedavi sayfası, form ve iletişim yolu', 'Sayfa dizine girdi mi, form çalışıyor mu?'],
            ['31–60. gün', 'İki rehber yazısı ve küçük reklam denemesi', 'Hangi aramalarda görünüyor, kim başvuruyor?'],
            ['61–90. gün', 'Gelen sorulara göre düzeltme', 'Uygun başvuru var mı, ekip yetişiyor mu?'],
          ],
        },
        outro: '90 günde sıralama garantisi verilemez. Bu süre, ülkeye devam edip etmeyeceğinize karar verecek kadar bilgi toplamak içindir.',
      },
    ],
    faq: [
      ['Aynı anda kaç ülke hedeflenmeli?', 'Çoğu klinik için bir ülkeyle başlamak yeterlidir. İlk ülkede sayfa, cevap ve takip düzeni oturunca ikincisini ekleyin.'],
      ['Ülke mi, dil mi hedeflenmeli?', 'İçerik her ülkede aynıysa dili hedefleyin. Fiyat, kural, ulaşım veya sorular değişiyorsa ülkeye özel sayfa hazırlayın.'],
      ['Sağlık turizmi istatistikleri karar için yeterli mi?', 'Yön gösterir ama yeterli değildir. Genel rakamlar sizin tedavinizi ve ekibinizi bilmez. Kendi başvurularınızla birlikte okuyun.'],
      ['Yanlış ülke seçtiysek ne olur?', 'Hazırladığınız düzen boşa gitmez. Sayfayı silmeden önce başvuru nedenlerini inceleyin; sorun ülkede değil, dilde veya cevap süresinde olabilir.'],
    ],
    sources: [
      ['Google Arama Merkezi: çok bölgeli ve çok dilli siteler (İngilizce)', MULTI],
      ['ASA: Birleşik Krallık reklam kuralları (İngilizce)', 'https://www.asa.org.uk/codes-and-rulings/advertising-codes.html'],
    ],
    related: { title: 'Ülkeyi seçtikten sonra', text: `Siteyi [çok dilli site planıyla](${SITE_PLAN}) kurabilir, ülke bilgileri için [sağlık turizmi pazarları](/ulkeler) sayfasına bakabilirsiniz. Destek isterseniz [uluslararası SEO hizmetini](${SEO}) inceleyin.` },
    cta: { title: 'Puan tablonuzu birlikte dolduralım', text: 'Son bir yılın başvurularını ülkeye göre getirin; ilk hedefi birlikte seçelim.', button: 'Ön Görüşme Al' },
  },
  en: {
    ...EN,
    serviceName: 'Choosing a target country',
    title: 'How to Choose a Target Country for SEO',
    description: 'Choose a target country for international SEO by scoring demand, competition, language, service and rules. Includes a method without data and a 90-day test.',
    h1: 'How do you choose a target country for international SEO?',
    lede: 'The biggest country may not be the best one for you. This guide helps you score the decision with five questions.',
    answer: {
      title: 'Short answer',
      text: 'Choose a target country by demand, competition, your language skills, your ability to deliver the service and local rules. Score each from 1 to 5. Your own inquiry records are worth more than general market figures. Test one country for 90 days before you expand.',
    },
    sections: [
      {
        id: 'olcutler',
        title: 'Which five criteria matter?', outro: 'If the topic is new to you, first read [what international SEO is](/blog/yurtdisi-seo-nedir).',
        table: {
          head: ['Criterion', 'Question to ask', 'Where to look'],
          rows: [
            ['Demand', 'Do we get inquiries or visits from there?', 'CRM, Search Console, ad test'],
            ['Competition', 'Are organisations like ours on the first page?', 'Search results in that country'],
            ['Language', 'Who will write, and who will reply?', 'Team list'],
            ['Service', 'Can we manage travel, the stay and follow-up?', 'Patient coordination'],
            ['Rules', 'What is banned in health advertising?', 'Local legal adviser'],
          ],
        },
      },
      {
        id: 'puanlama',
        title: 'How do you fill in the score table?',
        intro: 'These scores belong to an invented clinic and only show the method. They do not assess real countries.',
        table: {
          head: ['Criterion (weight)', 'Country A', 'Country B', 'Country C'],
          rows: [
            ['Demand (×3)', '4', '5', '2'],
            ['Competition, 5 = low (×1)', '3', '1', '4'],
            ['Language (×2)', '5', '2', '4'],
            ['Service (×2)', '4', '3', '4'],
            ['Rules, 5 = clear (×1)', '3', '3', '3'],
            ['Total', '36', '29', '29'],
          ],
        },
        outro: 'Country B has more demand, but the team is weak in its language. The clinic starts with A and builds a language team for B first. Adjust the weights to suit your organisation.',
      },
      {
        id: 'veri-yoksa',
        title: 'How do you decide without data?',
        steps: [
          ['Count recent inquiries', 'Sort the emails, forms and messages of the last 12 months by country.'],
          ['Ask the team', 'Which language is easiest, and where is follow-up difficult?'],
          ['Look at search results', 'Search three main keywords in that language and note the pages you see.'],
          ['Run a small test', 'Use one page and a small ad to see real interest.'],
        ],
      },
      {
        id: 'ingiltere-almanya',
        title: 'Can one plan cover the UK and Germany?',
        intro: 'No. The two differ in language, advertising rules and search results.',
        table: {
          head: ['Topic', 'UK', 'Germany'],
          rows: [
            ['Language', 'English; other countries read the same page', 'German; Austria and Switzerland may read it too'],
            ['Keywords', 'Everyday phrases such as “Turkey teeth” may appear', 'Medical and everyday names may both be searched'],
            ['Advertising rules', 'ASA and CAP rules', 'The law on advertising medicines and treatments (HWG)'],
          ],
        },
        outro: 'This table shows where the differences begin. Consult a lawyer in that country before you publish.',
      },
      {
        id: 'deneme',
        title: 'How do you plan a 90-day test?',
        table: {
          head: ['Period', 'What to do', 'What to check'],
          rows: [
            ['Days 1–30', 'One treatment page, a form and a contact route', 'Is the page indexed, and does the form work?'],
            ['Days 31–60', 'Two guides and a small ad test', 'Which searches show it, and who gets in touch?'],
            ['Days 61–90', 'Corrections based on the questions received', 'Are there suitable inquiries, and can the team keep up?'],
          ],
        },
        outro: 'Nobody can guarantee rankings in 90 days. The period gives you enough information to decide whether to continue with the country.',
      },
    ],
    faq: [
      ['How many countries should we target at once?', 'One is enough for most clinics. Add a second when pages, replies and follow-up run smoothly in the first.'],
      ['Should we target a country or a language?', 'Target a language if the content is the same everywhere. Prepare country pages if prices, rules, travel or questions differ.'],
      ['Are medical tourism statistics enough to decide?', 'They give direction but are not enough. General figures do not know your treatment or your team. Read them together with your own inquiries.'],
      ['What if we chose the wrong country?', 'The work is not wasted. Before deleting pages, study why inquiries failed. The problem may be the language or the reply time, not the country.'],
    ],
    sources: [
      ['Google Search Central: multi-regional and multilingual sites', MULTI],
      ['ASA: UK advertising codes', 'https://www.asa.org.uk/codes-and-rulings/advertising-codes.html'],
    ],
    related: { title: 'After you choose', text: `Build the site with our [multilingual site plan](${SITE_PLAN}) and see [medical tourism markets](/ulkeler) for country information. If you need help, look at our [international SEO service](${SEO}).` },
    cta: { title: 'Let us fill in your score table', text: 'Bring last year’s inquiries by country, and we will choose the first target together.', button: 'Request a Consultation' },
  },
};

const HREFLANG_GUIDE = {
  path: HREFLANG,
  tr: {
    ...TR,
    serviceName: 'Hreflang ve canonical rehberi',
    title: 'Hreflang Nedir? Çok Dilli SEO’da Doğru Kullanım',
    description: 'Hreflang nedir, nasıl eklenir? Dil ve ülke kodları, x-default, canonical uyumu, HTML ve sitemap yöntemi, sık hatalar ve kontrol listesi.',
    h1: 'Hreflang nedir ve çok dilli sitede nasıl kullanılır?',
    lede: 'Alman hastaya İngilizce sayfanız mı çıkıyor? Hreflang, Google’a aynı sayfanın hangi dilde nerede olduğunu söyler.',
    answer: {
      title: 'Kısa cevap',
      text: 'Hreflang, bir sayfanın dil ve ülke sürümlerini Google’a bildiren etikettir. Her sürüm kendisini ve bütün diğer sürümleri tam adresleriyle listeler. Bağlantı karşılıklı olmazsa Google etiketi dikkate almayabilir. Hreflang sıralamayı yükseltmez; doğru dil sürümünün gösterilmesine yardım eder.',
    },
    sections: [
      {
        id: 'kodlar',
        title: 'Dil ve ülke kodları nasıl yazılır?',
        table: {
          head: ['Kod', 'Anlamı', 'Ne zaman?'],
          rows: [
            ['de', 'Almanca, bütün ülkeler', 'Almanca sayfanız tekse'],
            ['de-AT', 'Avusturya’daki Almanca', 'Avusturya için ayrı sayfa varsa'],
            ['en', 'İngilizce, bütün ülkeler', 'İngilizce sayfanız tekse'],
            ['en-GB', 'Birleşik Krallık’taki İngilizce', 'İngiltere için ayrı sayfa varsa'],
            ['x-default', 'Eşleşmeyen diller', 'Dil seçme sayfası veya genel sürüm'],
          ],
        },
        outro: 'Önce dil, sonra ülke yazılır. Yalnız ülke kodu kullanılamaz. Birleşik Krallık için “UK” değil “GB” yazın.',
      },
      {
        id: 'ornek',
        title: 'Hreflang nasıl eklenir?',
        intro: 'Üç yöntem vardır ve Google için eşdeğerdir. Birini seçin; üçünü birden kullanmanın yararı yoktur.',
        table: {
          head: ['Yöntem', 'Uygun olduğu durum'],
          rows: [
            ['Sayfanın head bölümü', 'Az dil ve kolay düzenlenen site'],
            ['XML sitemap', 'Çok sayfa ve çok dil'],
            ['HTTP başlığı', 'PDF gibi HTML olmayan dosyalar'],
          ],
        },
        outro: 'Adresleri “https://” ile başlayacak şekilde tam yazın. Türkçe, İngilizce ve Almanca sürümü olan bir sayfada üç adresin her birinde aynı üç satır bulunur.',
      },
      {
        id: 'canonical',
        title: 'Hreflang ile canonical birlikte nasıl çalışır?',
        intro: 'Canonical, aynı içeriğin asıl adresini gösterir. Çevrilmiş sayfa ayrı bir içeriktir ve kendi asıl adresidir.',
        bullets: [
          'Almanca sayfanın canonical etiketi Almanca adresi göstersin.',
          'Bütün dillerin canonical etiketini Türkçe sayfaya vermeyin; diğer diller aramada görünmeyebilir.',
          'Hreflang’da yazan adres ile canonical adresi aynı olsun; www ve sondaki eğik çizgi de dahil.',
          'Yönlenen, dizine kapalı veya bulunamayan sayfaya hreflang vermeyin.',
        ],
      },
      {
        id: 'hatalar',
        title: 'Sağlık sitelerinde sık görülen hatalar',
        table: {
          head: ['Hata', 'Sonuç', 'Çözüm'],
          rows: [
            ['Karşılıklı bağlantı yok', 'Etiket dikkate alınmayabilir', 'Bütün sürümlere aynı listeyi koyun'],
            ['Tedavi sayfası ana sayfaya bağlanmış', 'Hasta yanlış sayfaya gelir', 'Aynı tedavinin karşılığını yazın'],
            ['Yalnız menü çevrilmiş', 'Sayfalar kopya sayılabilir', 'Ana metni de çevirin'],
            ['Konuma göre zorunlu yönlendirme', 'Hasta ve Google diğer dilleri göremeyebilir', 'Dil seçimini bağlantı olarak sunun'],
            ['Kapatılan dil listede kalmış', 'Bulunamayan adrese gider', 'Dil kapanınca listeyi güncelleyin'],
          ],
        },
      },
      {
        id: 'kontrol',
        title: 'Hreflang kontrol listesi',
        steps: [
          ['Eşleştirme tablosu yapın', 'Her satır bir sayfa, her sütun bir dil. Boş hücre için etiket eklemeyin.'],
          ['Beş sayfa seçin', 'Ana sayfa, iki tedavi, bir hekim ve iletişim sayfasını elle kontrol edin.'],
          ['Karşı sayfaya geçin', 'Almanca sayfadaki bağlantıdan Türkçeye gidin; geri dönüş satırı orada mı?'],
          ['Yanıtı denetleyin', 'Listelenen her adres açılıyor ve yönlenmiyor olmalı.'],
          ['Search Console’a bakın', 'Ülke filtresiyle hangi dil sayfasının göründüğünü izleyin.'],
        ],
      },
    ],
    faq: [
      ['Hreflang sıralamayı yükseltir mi?', 'Hayır. Doğru sürümün doğru kişiye gösterilmesine yardım eder. Sıralama için içerik, güven ve erişim yine gerekir.'],
      ['Tek dilli sitede hreflang gerekir mi?', 'Hayır. Aynı sayfanın başka dil veya ülke sürümü yoksa ekleyecek bir şey de yoktur.'],
      ['HTML lang özelliği hreflang yerine geçer mi?', 'Hayır. Google sayfanın dilini belirlerken lang özelliğini kullanmadığını söyler. Yine de ekran okuyucular için doğru yazılmalıdır.'],
      ['Dil düğmesiyle değişen tek adres yeterli mi?', 'Arama için hayır. Google her dil sürümü için ayrı adres önerir. Tek adreste değişen metin, arama sonucunda yalnız bir dille görünebilir.'],
    ],
    sources: [
      ['Google Arama Merkezi: hreflang (İngilizce)', HREFLANG_DOC],
      ['Google Arama Merkezi: çok bölgeli ve çok dilli siteler (İngilizce)', MULTI],
    ],
    related: { title: 'Sitenin bütünü', text: `Hangi sayfanın önce çevrileceğini [çok dilli site planında](${SITE_PLAN}), konunun temelini [yurtdışı SEO nedir](${ABROAD}) yazısında bulabilirsiniz. Kontrolü bizim yapmamızı isterseniz [uluslararası SEO](${SEO}) sayfasına bakın.` },
    cta: { title: 'Dil etiketlerinizi kontrol edelim', text: 'Sitenizin adresini ve dillerini yazın; yanlış eşleşen sayfaları birlikte bulalım.', button: 'Ön Görüşme Al' },
  },
  en: {
    ...EN,
    serviceName: 'Hreflang and canonical guide',
    title: 'What Is Hreflang? Using It on Multilingual Sites',
    description: 'What hreflang is and how to add it: language and country codes, x-default, canonical tags, HTML and sitemap methods, common mistakes and a checklist.',
    h1: 'What is hreflang, and how do you use it?',
    lede: 'Do German patients see your English page? Hreflang tells Google where each language version of a page is.',
    answer: {
      title: 'Short answer',
      text: 'Hreflang is a tag that tells Google about the language and country versions of a page. Each version lists itself and all the others with full addresses. If the links are not mutual, Google may ignore the tag. Hreflang does not raise rankings; it helps the right language version appear.',
    },
    sections: [
      {
        id: 'kodlar',
        title: 'How do you write language and country codes?',
        table: {
          head: ['Code', 'Meaning', 'When?'],
          rows: [
            ['de', 'German, all countries', 'You have one German page'],
            ['de-AT', 'German in Austria', 'You have a separate page for Austria'],
            ['en', 'English, all countries', 'You have one English page'],
            ['en-GB', 'English in the United Kingdom', 'You have a separate page for the UK'],
            ['x-default', 'Languages without a match', 'A language selector or general version'],
          ],
        },
        outro: 'Write the language first, then the country. A country code alone is not valid. For the United Kingdom, use “GB”, not “UK”.',
      },
      {
        id: 'ornek',
        title: 'How do you add hreflang?',
        intro: 'There are three methods, and Google treats them equally. Choose one; using all three brings no benefit.',
        table: {
          head: ['Method', 'When it fits'],
          rows: [
            ['The head section of the page', 'Few languages and a site that is easy to edit'],
            ['XML sitemap', 'Many pages and languages'],
            ['HTTP header', 'Files that are not HTML, such as PDFs'],
          ],
        },
        outro: 'Write full addresses starting with “https://”. If a page has Turkish, English and German versions, the same three lines appear on all three.',
      },
      {
        id: 'canonical',
        title: 'How do hreflang and canonical tags work together?',
        intro: 'A canonical tag shows the main address of the same content. A translated page is separate content with its own main address.',
        bullets: [
          'The canonical tag of the German page should point to the German address.',
          'Do not point every language to the Turkish page; the others may not appear in search.',
          'Use the same address in hreflang and canonical tags, including www and the final slash.',
          'Do not add hreflang to pages that redirect, are blocked from indexing or do not exist.',
        ],
      },
      {
        id: 'hatalar',
        title: 'Common mistakes on healthcare sites',
        table: {
          head: ['Mistake', 'Result', 'Fix'],
          rows: [
            ['No return link', 'The tag may be ignored', 'Put the same list on every version'],
            ['A treatment page linked to a homepage', 'Patients land on the wrong page', 'Link the same treatment'],
            ['Only the menu is translated', 'Pages may count as duplicates', 'Translate the main text too'],
            ['Forced redirects by location', 'Patients and Google may miss other languages', 'Offer languages as links'],
            ['A closed language is still listed', 'It leads to a missing page', 'Update the list when you close a language'],
          ],
        },
      },
      {
        id: 'kontrol',
        title: 'Hreflang checklist',
        steps: [
          ['Make a matching table', 'One row per page, one column per language. Add no tag for an empty cell.'],
          ['Choose five pages', 'Check the homepage, two treatments, a doctor and the contact page by hand.'],
          ['Go to the other version', 'Follow the link from the German page to the Turkish one. Is the return line there?'],
          ['Check the response', 'Every listed address should open without redirecting.'],
          ['Look at Search Console', 'Use the country filter to see which language page appears.'],
        ],
      },
    ],
    faq: [
      ['Does hreflang improve rankings?', 'No. It helps show the right version to the right person. Rankings still need content, trust and access.'],
      ['Does a site in one language need hreflang?', 'No. If a page has no other language or country version, there is nothing to add.'],
      ['Can the HTML lang attribute replace hreflang?', 'No. Google says it does not use the lang attribute to detect a page’s language. It should still be correct for screen readers.'],
      ['Is one address with a language button enough?', 'Not for search. Google recommends a separate address for each language version. Text that changes on one address may appear in search in only one language.'],
    ],
    sources: [
      ['Google Search Central: hreflang', HREFLANG_DOC],
      ['Google Search Central: multi-regional and multilingual sites', MULTI],
    ],
    related: { title: 'The whole site', text: `The [multilingual site plan](${SITE_PLAN}) shows what to translate first, and [what is international SEO](${ABROAD}) covers the basics. If you would like us to check your site, see [international SEO](${SEO}).` },
    cta: { title: 'Let us check your language tags', text: 'Tell us your site’s address and languages. We will find the pages that do not match.', button: 'Request a Consultation' },
  },
};

export const SEO_GUIDES = [MEASURE_GUIDE, ABROAD_GUIDE, COUNTRY_GUIDE, HREFLANG_GUIDE];
