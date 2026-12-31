// Almanya yazılarının tek kaynağı (TR ve EN); healthTourismGuides.mjs listesi üzerinden yayınlanır.
// Konu ayrımı: hizmet kapsamı /almanya-saglik-turizmi-reklamlari sayfasındadır. Burada dört ayrı soru cevaplanır:
// hasta nasıl bulunur (pazar ve güven), Google Ads, SEO ve Almanca sayfa, Türkçe mi Almanca mı.
// Dayanak (25.12.2026'da okundu): EVZ Almanya kontrol listesi, Verbraucherzentrale yazıları, DVKA Türkiye broşürü, Destatis 377/2026,
// Google Ads ve Arama Merkezi yardım sayfaları, 33075 sayılı Resmî Gazete madde 8. HWG 3. ve 11. madde 31.12.2026'da kanun sitesinden yeniden okundu.
// Kaynağı belirtilmeyen düzenler Overseas önerisidir. Tıklama maliyeti ve hasta sayısı yazılmaz; elimizde ölçülmüş veri yoktur.

const PROMOTION = 'https://www.resmigazete.gov.tr/eskiler/2025/11/20251112-2.htm';
const EVZ = 'https://www.evz.de/reisen-verkehr/gesundheit/kosmetische-behandlungen/checkliste.html';
const VZ = 'https://www.verbraucherzentrale.de/wissen/gesundheit-pflege/aerzte-und-kliniken';
const VZ_SURGERY = `${VZ}/schoenheitsoperationen-13852`;
const VZ_DENTAL = `${VZ}/zahnbehandlung-im-ausland-das-sollten-sie-beachten-12944`;
const VZ_PROSTHESIS = `${VZ}/zahnersatz-im-ausland-darauf-sollten-sie-achten-12895`;
const DVKA = 'https://www.dvka.de/media/dokumente/merkblaetter/urlaub-im-ausland/urlaub_tuerkei.pdf';
const DESTATIS = 'https://www.destatis.de/DE/Presse/Pressemitteilungen/2026/10/PD26_377_122.html';
const HWG = 'https://www.gesetze-im-internet.de/heilmwerbg';
const BGH = 'https://www.verbraucherzentrale.nrw/urteilsdatenbank/gesundheit-pflege/bgh-verbietet-werbung-mit-vorhernachherbildern-bei-unterspritzungen-100036';
const ADS_LOCATION = 'https://support.google.com/google-ads/answer/1722038';
const ADS_LANGUAGE = 'https://support.google.com/google-ads/answer/1722078';
const ADS_CLAIMS = 'https://support.google.com/adspolicy/answer/6020955';
const G = 'https://developers.google.com/search/docs';

const PATIENTS = '/blog/almanyadan-turkiyeye-hasta-nasil-getirilir';
const ADS = '/blog/almanya-saglik-turizmi-google-ads-rehberi';
const SEO = '/blog/almanya-saglik-turizmi-seo-stratejisi';
const LANGUAGE = '/blog/almanyada-turkce-ve-almanca-saglik-reklami';
const SERVICE = '/almanya-saglik-turizmi-reklamlari';

const TR = { guide: true, hasEnglish: true, lang: 'tr', serviceCategory: 'Rehber', updated: '2026-12-25', faqTitle: 'Sık sorulan sorular', sourcesTitle: 'Kaynaklar' };
const EN = { guide: true, hasEnglish: true, lang: 'en', serviceCategory: 'Guide', updated: '2026-12-25', faqTitle: 'Frequently asked questions', sourcesTitle: 'Sources' };

const PATIENT_GUIDE = {
  path: PATIENTS,
  tr: {
    ...TR,
    serviceName: 'Almanya’dan hasta bulma',
    title: 'Almanya’dan Sağlık Turizmi Hastası Nasıl Bulunur?',
    description: 'Almanya’dan hasta bulmak isteyen klinikler için: Alman tüketici kurumlarının öğütleri, diş tedavisi, sigorta sorusu, dönüş sonrası takip ve ilk adımlar.',
    h1: 'Almanya’dan Türkiye’ye hasta nasıl getirilir?',
    lede: 'Almanya’daki hasta, kliniğinizi aramadan önce tüketici kurumlarının uyarılarını okuyabilir. Bu rehber o uyarılardan yola çıkarak neyi hazırlamanız gerektiğini anlatır.',
    answer: {
      title: 'Kısa cevap',
      text: 'Önce Almanca karşılayabileceğiniz tek bir tedavi seçin. Hekimi, yazılı maliyeti, riskleri ve dönüşteki takibi Almanca anlatan bir sayfa hazırlayın. Soruları yanıtlayacak kişi belli olmadan reklama başlamayın. Sigortanın ne ödediği konusunda söz vermeyin; hastayı kendi sigortasına yönlendirin.',
    },
    sections: [
      {
        id: 'hasta-ne-okuyor',
        title: 'Almanya’daki hastaya ne öğütleniyor?',
        intro: 'Avrupa Tüketici Merkezi Almanya, estetik işlem için yurt dışına gidecekleri uyarırken saç ekimi ve diş protezini de sayıyor. Türkiye’yi, Almanca tekliflerin sık görüldüğü ülkeler arasında anıyor. Bu öğütler, hastanın size soracağı soruların listesidir.',
        table: {
          head: ['Hastaya verilen öğüt', 'Klinikte hazır olması gereken'],
          rows: [
            ['Yalnız yazışmayla danışmanlık veren yerden uzak dur', 'Tedaviyi yapacak hekimle görüntülü görüşme ve gerekiyorsa tercüman'],
            ['Görüşmeye güvendiğin birini de al', 'Yakınının katılabileceği randevu'],
            ['Masrafı kendi dilinde ve yazılı iste', 'Almanca teklif: işlem, ön ödeme, kontrol ve ek masraflar ayrı satırda'],
            ['Cayarsan ön ödemenin ne olacağını sor', 'İptal ve iade koşullarının yazılı hâli'],
            ['Aracının komisyon aldığını unutma', 'Sizi kimin temsil ettiğini açıkça yazan bir sayfa'],
            ['Baskı altında karar verme', 'Son gün indirimi yerine düşünme süresi'],
          ],
        },
        outro: 'Verbraucherzentrale de estetik ameliyattan önce en az bir gün düşünme süresi öneriyor. Teklifin geçerlilik süresini buna göre belirleyin.',
      },
      {
        id: 'dis-tedavisi',
        title: 'Almanya’dan diş tedavisi için gelecek kişi neye bakar?',
        intro: 'Verbraucherzentrale’nin diş tedavisi yazıları dört noktada toplanıyor. Diş kliniğinin Almanca sayfası bu dört soruyu açıkça yanıtlamalı.',
        items: [
          ['Tedavi ve maliyet planı', 'Hastaya, protez planını tedaviden önce Almanca olarak sigortasına vermesi söyleniyor. Planı işlem işlem yazın.'],
          ['Kaç seyahat gerekir?', 'Geniş tedavilerde birden çok randevu gerekebileceği hatırlatılıyor. İyileşme arasını ve ikinci gelişi baştan yazın.'],
          ['Düzeltme gerekirse', 'Sözleşmede sorun çıktığında ne yapılacağının yazması öneriliyor. Neyin karşılandığını ve yol masrafının kime ait olduğunu belirtin.'],
          ['Belgeler', 'Teşhis, yapılan işlemler ve kullanılan malzemelerin yazılı verilmesi isteniyor. Hastaya Almanca bir çıkış dosyası verin.'],
        ],
        outro: 'Diş kliniğine özel çalışma alanları [diş kliniği reklam ajansı](/dis-klinigi-reklam-ajansi) sayfasındadır.',
      },
      {
        id: 'sigorta',
        title: 'Alman sigortası Türkiye’deki tedaviyi öder mi?',
        intro: 'Bu soruya klinik adına kesin cevap vermeyin. Kaynaklarda yazan genel çerçeve şöyledir:',
        bullets: [
          'Alman yasal sigortalarının yurt dışı kurumu DVKA, Türkiye tatili broşüründe hakkın 24 saat içinde gereken acil tedaviyle sınırlı olduğunu yazıyor. Diğer tedavileri hastanın kendisi ödüyor.',
          'Aynı broşüre göre özel hastane masrafı ve Almanya’ya dönüş nakli de hastaya kalıyor.',
          'Tıbben gerekli olmayan estetik ameliyatı yasal sigorta ödemiyor. Sonradan sorun çıkarsa hasta tedavi masrafına katılıyor.',
          'Verbraucherzentrale, protez için sabit sigorta katkısının AB ülkelerindeki tedavide sürdüğünü yazıyor. Türkiye AB üyesi olmadığı için bu bilgiyi sitenize kendi hastanız için geçerliymiş gibi koymayın.',
          'Özel sigortada ortak bir kural yok; sözleşmeye bakılması gerekiyor.',
        ],
        outro: 'Sayfaya şu anlamda bir cümle koyabilirsiniz: “Masrafın karşılanıp karşılanmadığını tedaviden önce sigortanıza yazılı olarak sorun; istediği belgeleri biz hazırlarız.”',
      },
      {
        id: 'donus-sonrasi',
        title: 'Hasta Almanya’ya döndükten sonra ne olur?',
        intro: 'Verbraucherzentrale, yurt dışındaki ameliyatlarda uzaklık yüzünden takibin zorlaştığını, bazen hiç sunulmadığını yazıyor. Bu kaygıyı gidermenin yolu somut bir plan göstermektir.',
        steps: [
          ['Kontrol günlerini yazın', 'Kontrolün hangi günlerde, görüntülü mü yüz yüze mi yapılacağını teklifle birlikte verin.'],
          ['Almanya’daki hekimi açıklayın', 'Anlaşmalı bir hekim varsa adını ve kapsamını yazın. Yoksa bunu da söyleyin.'],
          ['Acil durum yolunu ayırın', 'Acilde yerel acil servise gidilmesini, ardından klinikte kimin aranacağını tek sayfada gösterin.'],
          ['Dosyayı teslim edin', 'Ameliyat raporu, ilaçlar ve malzeme bilgisi hasta yola çıkmadan elinde olsun.'],
        ],
        outro: 'Bu işi üstlenecek birimin kuruluşunu [uluslararası hasta departmanı](/blog/uluslararasi-hasta-departmani-nasil-kurulur) rehberinde anlattık.',
      },
      {
        id: 'nereden-baslamali',
        title: 'Almanya pazarına hangi sırayla girilir?',
        intro: 'Aşağıdaki sıra bizim önerimizdir. Her adım bir öncekine dayanır.',
        table: {
          head: ['Adım', 'Tamam sayılması için', 'Ayrıntı'],
          rows: [
            ['1. Yetki ve kanal', 'Yetki belgesi yayında, yurt dışına ayrı site veya hesap var', 'Yetki belgesi rehberi'],
            ['2. Tek tedavi', 'Hekim, süre ve maliyet planı yazılı', 'Klinik içi hazırlık'],
            ['3. Almanca karşılama', 'Mesai saatlerinde Almanca yanıt veren kişi belli', 'Klinik içi hazırlık'],
            ['4. Almanca sayfa', 'Hekim onaylı metin yayında', 'Almanya SEO rehberi'],
            ['5. Küçük reklam denemesi', 'Başvurunun kaynağı kayda geçiyor', 'Almanya Google Ads rehberi'],
          ],
        },
        outro: `Ayrıntılar [yetki belgesi](/saglik-turizmi-yetki-belgesi), [Almanya SEO](${SEO}) ve [Almanya Google Ads](${ADS}) rehberlerindedir. Rakip kliniklere bakarken reklam sayısını değil, hastanın sorularından kaçına cevap verdiklerini karşılaştırın.`,
      },
    ],
    faq: [
      ['Almanca bilmeyen bir ekip Almanya’dan hasta alabilir mi?', 'Tüketici kurumları hastaya, hekimle anladığı dilde görüşmesini öğütlüyor ve tercümanı seçenek olarak sayıyor. Tercüman ilk dönemde yeterli olabilir. Teklif, onam ve acil durum bilgisinin de Almanca verilmesi gerekir.'],
      ['Almanya’dan hasta için aracı kuruluş şart mı?', 'Hayır. Yetkili sağlık tesisi kendi başvurusunu doğrudan alabilir. Aracıyla çalışacaksanız yetki belgesini kontrol edin ve hastaya aranızdaki ilişkiyi açıkça yazın.'],
      ['Avusturya ve İsviçre aynı planla yürür mü?', 'Dil ortak olsa da sigorta ve reklam kuralları farklıdır. Bu rehberdeki kaynaklar Almanya içindir. Diğer iki ülke için ayrı kontrol yapın.'],
      ['Almanya’dan ayda kaç hasta gelir?', 'Tedavi, maliyet, ekip ve bütçe bilinmeden sayı verilemez. İlk dönemde kaç başvurunun hekim incelemesine ulaştığını ve kaç teklifin kabul edildiğini ölçün.'],
    ],
    sources: [
      ['Avrupa Tüketici Merkezi Almanya: yurt dışında estetik operasyon (Almanca)', EVZ],
      ['Verbraucherzentrale: estetik ameliyatlar (Almanca)', VZ_SURGERY],
      ['Verbraucherzentrale: yurt dışında diş tedavisi (Almanca)', VZ_DENTAL],
      ['Verbraucherzentrale: yurt dışında diş protezi (Almanca)', VZ_PROSTHESIS],
      ['DVKA: Türkiye tatili sağlık sigortası broşürü, Nisan 2026 (Almanca, PDF)', DVKA],
      ['Resmî Gazete, 12 Kasım 2025, sayı 33075, madde 8', PROMOTION],
    ],
    related: { title: 'Konuyu derinleştirin', text: `Çalışmayı bizimle yürütmek isterseniz kapsamı [Almanya sağlık turizmi reklamları](${SERVICE}) sayfasındadır. Reklam dilini seçerken [Türkçe mi, Almanca mı](${LANGUAGE}) yazısına bakın. Ülkeden bağımsız kanallar [sağlık turizminde hasta bulma](/blog/saglik-turizminde-hasta-nasil-bulunur) rehberinde. Sigorta ve hukuk bölümleri genel bilgidir, kişiye özel görüş yerine geçmez.` },
    cta: { title: 'Almanya için ilk tedaviyi seçelim', text: 'Görüşmeye tedavi listenizi, Almanca konuşan ekibinizi ve örnek bir teklifinizi getirin.', button: 'Strateji görüşmesi planla' },
  },
  en: {
    ...EN,
    serviceName: 'Finding patients in Germany',
    title: 'How to Find Health Tourism Patients in Germany',
    description: 'For clinics in Turkey: what German consumer bodies tell patients, dental questions, insurance limits, follow-up at home and the first steps in the market.',
    h1: 'How can clinics in Turkey attract patients from Germany?',
    lede: 'A patient in Germany may read consumer warnings before contacting your clinic. This guide starts from those warnings and shows what to prepare.',
    answer: {
      title: 'Short answer',
      text: 'Start with one treatment you can support in German. Prepare a German page that explains the doctor, the written cost, the risks and follow-up at home. Do not start ads until someone is responsible for replies. Never promise what an insurer will pay; send patients to their own insurer.',
    },
    sections: [
      {
        id: 'hasta-ne-okuyor',
        title: 'What are patients in Germany told?',
        intro: 'The European Consumer Centre Germany includes hair transplants and dental prostheses in its advice on cosmetic procedures abroad. It names Turkey among the countries whose offers often appear in German. Its advice is a list of questions patients will ask you.',
        table: {
          head: ['Advice to patients', 'What the clinic should have ready'],
          rows: [
            ['Avoid providers that consult only by chat', 'A video call with the treating doctor, with an interpreter if needed'],
            ['Bring someone you trust to the consultation', 'An appointment a relative can join'],
            ['Ask for costs in writing and in your language', 'A German quote with procedure, deposit, check-ups and extras on separate lines'],
            ['Ask what happens to the deposit if you withdraw', 'Written cancellation and refund terms'],
            ['Remember that intermediaries earn commission', 'A page that states who represents you'],
            ['Do not decide under pressure', 'Time to think instead of a last-day discount'],
          ],
        },
        outro: 'Verbraucherzentrale also recommends at least one day to think before cosmetic surgery. Set the validity of your quote accordingly.',
      },
      {
        id: 'dis-tedavisi',
        title: 'What do dental patients from Germany look for?',
        intro: 'Verbraucherzentrale’s dental articles come down to four points. A dental clinic’s German page should answer each of them clearly.',
        items: [
          ['Treatment and cost plan', 'Patients are told to submit the plan for a prosthesis to their insurer in German before treatment. List each procedure separately.'],
          ['Number of trips', 'Extensive treatment may take several appointments. State the healing interval and the second visit from the start.'],
          ['If correction is needed', 'The contract should say what happens if there is a problem. State what is covered and who pays for travel.'],
          ['Records', 'Patients are advised to get diagnoses, procedures and materials in writing. Give them a discharge file in German.'],
        ],
        outro: 'Our work for dental clinics is described on the [dental clinic advertising](/dis-klinigi-reklam-ajansi) page.',
      },
      {
        id: 'sigorta',
        title: 'Does German insurance pay for treatment in Turkey?',
        intro: 'The clinic should not give a definite answer. The sources describe this general framework:',
        bullets: [
          'DVKA, the foreign liaison body of German statutory insurers, says in its Turkey holiday leaflet that cover is limited to urgent treatment needed within 24 hours. Patients pay for other treatment.',
          'According to the same leaflet, patients also bear private hospital costs and transport back to Germany.',
          'Statutory insurers do not pay for cosmetic surgery without medical need. If problems follow, patients share the cost of treating them.',
          'Verbraucherzentrale says the fixed subsidy for dental prostheses continues for treatment in other EU countries. Turkey is not an EU member, so do not present this as valid for your patients.',
          'Private insurance has no common rule; the contract decides.',
        ],
        outro: 'Your page can say something like: “Ask your insurer in writing before treatment whether costs are covered; we will prepare the documents they request.”',
      },
      {
        id: 'donus-sonrasi',
        title: 'What happens after the patient returns to Germany?',
        intro: 'Verbraucherzentrale notes that distance makes follow-up difficult after surgery abroad and that some providers offer none. A concrete plan is the best answer to that concern.',
        steps: [
          ['Write down check-up dates', 'Include the dates and whether each check-up is by video or in person in the quote.'],
          ['Be open about doctors in Germany', 'Name any partner doctor and what they cover. If there is none, say so.'],
          ['Separate the emergency route', 'Show on one page that urgent cases go to local emergency care first, then who to call at the clinic.'],
          ['Hand over the file', 'Patients should have the surgical report, medication and material details before they travel.'],
        ],
        outro: 'Our [international patient department](/blog/uluslararasi-hasta-departmani-nasil-kurulur) guide explains how to set up the team for this work.',
      },
      {
        id: 'nereden-baslamali',
        title: 'In what order should you enter the German market?',
        intro: 'This order is our recommendation. Each step depends on the one before it.',
        table: {
          head: ['Step', 'Done when', 'Details'],
          rows: [
            ['1. Authorisation and channel', 'The certificate is published and a separate site or account serves audiences abroad', 'Authorisation guide'],
            ['2. One treatment', 'Doctor, duration and cost plan are in writing', 'Clinic preparation'],
            ['3. Replies in German', 'A named person replies in German during working hours', 'Clinic preparation'],
            ['4. German page', 'Doctor-approved text is live', 'Germany SEO guide'],
            ['5. Small ad test', 'The source of each enquiry is recorded', 'Germany Google Ads guide'],
          ],
        },
        outro: `Details are in the guides on [authorisation](/saglik-turizmi-yetki-belgesi), [SEO in Germany](${SEO}) and [Google Ads in Germany](${ADS}). When you review competing clinics, compare how many patient questions they answer, not how many ads they run.`,
      },
    ],
    faq: [
      ['Can a team without German speakers serve patients from Germany?', 'Consumer bodies tell patients to speak with the doctor in a language they understand and mention interpreters as an option. An interpreter can be enough at first. The quote, consent and emergency information also need to be in German.'],
      ['Do we need a facilitator?', 'No. An authorised health facility can take enquiries directly. If you use a facilitator, check its authorisation and explain your relationship to patients.'],
      ['Does the same plan work for Austria and Switzerland?', 'They share the language, but insurance and advertising rules differ. The sources in this guide cover Germany. Check the other two countries separately.'],
      ['How many patients per month can we expect?', 'No honest number is possible without knowing the treatment, cost, team and budget. At first, measure how many enquiries reach a doctor’s review and how many quotes are accepted.'],
    ],
    sources: [
      ['European Consumer Centre Germany: cosmetic surgery abroad (German)', EVZ],
      ['Verbraucherzentrale: cosmetic surgery (German)', VZ_SURGERY],
      ['Verbraucherzentrale: dental treatment abroad (German)', VZ_DENTAL],
      ['Verbraucherzentrale: dental prostheses abroad (German)', VZ_PROSTHESIS],
      ['DVKA: health insurance leaflet for holidays in Turkey, April 2026 (German, PDF)', DVKA],
      ['Turkish Official Gazette, 12 November 2025, no. 33075, article 8 (Turkish)', PROMOTION],
    ],
    related: { title: 'Read more', text: `Our scope of work is on the [Germany health tourism advertising](${SERVICE}) page. For the choice of ad language, see [Turkish or German](${LANGUAGE}). Channels that work in any country are in [how to find health tourism patients](/blog/saglik-turizminde-hasta-nasil-bulunur). The insurance and legal sections are general information, not individual advice.` },
    cta: { title: 'Choose your first treatment for Germany', text: 'Bring your treatment list, your German-speaking team and a sample quote to the call.', button: 'Plan a strategy call' },
  },
};

const ADS_GUIDE = {
  path: ADS,
  tr: {
    ...TR,
    serviceName: 'Almanya sağlık turizmi Google Ads',
    title: 'Almanya Sağlık Turizmi Google Ads Rehberi',
    description: 'Almanya’ya Google reklamı verecek klinikler için konum ayarı, Almanca kelime grupları, Alman sağlık reklamı sınırları, açılış sayfası ve başvuru ölçümü.',
    h1: 'Almanya sağlık turizmi Google Ads rehberi',
    lede: 'Kampanyayı açmadan önce bakılacak ayarlar, reklam metninin sınırları ve ilk ay izlenecek sayılar.',
    answer: {
      title: 'Kısa cevap',
      text: 'Almanya hedefli Google Ads kampanyasında konum olarak Almanya’yı seçin ve yalnız orada bulunan kişileri hedefleyin. Kelimeler, reklam ve açılış sayfası Almanca olsun. Metni hem Türkiye’deki tanıtım yönetmeliğine hem Alman sağlık reklamı yasasına göre kontrol ettirin. Başarıyı tıklamayla değil, hekimin incelediği başvuruyla ölçün.',
    },
    sections: [
      {
        id: 'ayarlar',
        title: 'Almanya kampanyasında hangi ayarlar kontrol edilmeli?',
        intro: 'Türkiye’deki yönetmelik, burada yaşayanlarda talep oluşturmaya yönelik tanıtımı yasaklar. Bu yüzden konum ayarı yalnız bütçe değil, uygunluk konusudur.',
        table: {
          head: ['Ayar', 'Öneri', 'Neden'],
          rows: [
            ['Konum', 'Almanya', 'Avusturya ve İsviçre ayrı kampanyada izlenir'],
            ['Konum seçeneği', '“Bulunma”: orada olan veya düzenli bulunan kişiler', 'Google’ın varsayılan seçeneği, bölgeye yalnız ilgi gösterenleri de kapsar'],
            ['Hariç tutulan konum', 'Türkiye', 'Yurt içine gösterimi önlemek için ek kontrol'],
            ['Reklam ve kelime dili', 'Almanca', 'Google, Arama kampanyalarında dil ayarının Eylül 2026’dan itibaren kalktığını ve reklamın arama diline göre eşleştiğini yazıyor'],
            ['Açılış sayfası', 'Yurt dışına yönelik ayrı sitede, Almanca', 'Yönetmelik sponsorlu tanıtımı bu şarta bağlar (madde 8/1-a)'],
          ],
        },
        outro: 'Google hesabınızdaki ekran farklı olabilir. Yayından önce konum raporunu, ilk haftada da gösterimin geldiği ülkeleri kontrol edin.',
      },
      {
        id: 'kelimeler',
        title: 'Almanca anahtar kelimeler nasıl gruplanır?',
        intro: 'Kelimeyi tedaviye göre değil, kişinin ne kadar karar verdiğine göre ayırın. Aşağıdaki örnekler başlangıç içindir; arama hacmi veya maliyet bilgisi değildir.',
        table: {
          head: ['Niyet', 'Örnek arama', 'Götürülecek sayfa'],
          rows: [
            ['Ülkeyi seçmiş', '“Zahnimplantat Türkei”, “Haartransplantation Istanbul”', 'Tedavi sayfası ve teklif isteme'],
            ['Maliyet soruyor', '“Haartransplantation Türkei Kosten”', 'Neyin dahil olduğunu yazan maliyet sayfası'],
            ['Deneyim arıyor', '“Zahnklinik Istanbul Erfahrungen”', 'Hekim, süreç ve belgeli hasta yorumları'],
            ['Riskten çekiniyor', '“Augenlasern Türkei Risiken”', 'Risk, uygunluk ve takip bilgisi'],
            ['Henüz genel araştırıyor', '“Zahnersatz Kosten”', 'İlk ayda ayrı tutun veya kapatın'],
          ],
        },
        outro: 'Arama terimleri raporunu ilk ay her hafta okuyun. İş ilanı, eğitim, sigorta başvurusu ve sunmadığınız tedavilerle ilgili aramaları negatif listeye ekleyin.',
      },
      {
        id: 'reklam-metni',
        title: 'Almanya’da sağlık reklamı kısıtlamaları neler?',
        intro: 'Almanya’da sağlık reklamlarını Heilmittelwerbegesetz (HWG) düzenler. Türkiye’den verilen reklama nasıl uygulanacağını Alman hukuku bilen bir avukata sorun.',
        items: [
          ['Kesin sonuç sözü', 'HWG 3. madde yanıltıcı reklamı yasaklar; başarının kesin olduğu izlenimi buna girer. Google da gerçekleşmesi zor bir sonucu olağan gibi göstermeye izin vermez.'],
          ['Önce ve sonra görseli', 'HWG 11. madde, tıbbi gereklilik olmayan plastik cerrahide bu karşılaştırmayı yasaklar. Federal Mahkeme 31 Temmuz 2025’te yasağın dolgu enjeksiyonunu da kapsadığını onayladı.'],
          ['Hasta yorumu', 'HWG 11. madde, övgü ve tavsiyenin yanıltıcı veya kötüye kullanan biçimde reklama konmasına izin vermez. Türkiye’de de hastanın belgeli açık rızası gerekir.'],
          ['Gençlere yönelik reklam', 'Verbraucherzentrale, çocuk ve gençleri hedefleyen estetik ameliyat reklamının 2020’den beri yasak olduğunu yazıyor.'],
        ],
        outro: 'Türkiye’deki yönetmelik yurt dışına yönelik indirim duyurusuna izin verir. Alman tüketici kurumu ise büyük indirimlere şüpheyle bakılmasını öğütler. İzinli olması, bu pazarda güven vereceği anlamına gelmez.',
      },
      {
        id: 'acilis-sayfasi',
        title: 'Reklam hangi sayfaya gitmeli?',
        intro: 'Reklamda verilen bilgi, sayfanın ilk ekranında aynı kelimelerle karşılık bulsun.',
        steps: [
          ['Tek tedavi, tek sayfa', 'İmplant reklamını genel klinik sayfasına götürmeyin.'],
          ['Hekim ve kurum', 'Tedaviyi yapacak hekim, klinik unvanı ve yetki belgesi görünür olsun.'],
          ['Maliyet ve kapsam', 'Neyin dahil olduğunu, ön ödemeyi ve iptal koşulunu yazın.'],
          ['Kısa form', 'İlk adımda iletişim bilgisi ve tedavi yeterlidir. Fotoğraf ve sağlık bilgisini güvenli kanaldan, onayla isteyin.'],
        ],
        outro: `Almanca sayfanın yazımı ve kontrolü için [Almanya SEO rehberine](${SEO}) bakın.`,
      },
      {
        id: 'olcum',
        title: 'İlk ay hangi sayılara bakılmalı?',
        intro: 'Almanya için güvenilir bir tıklama maliyeti yayınlamıyoruz, çünkü tedaviye, şehre ve rekabete göre değişir. Kendi hesabınızdan şu zinciri çıkarın:',
        table: {
          head: ['Aşama', 'Sorulacak soru', 'Sorun varsa bakılacak yer'],
          rows: [
            ['Tıklama', 'Doğru aramadan mı geldi?', 'Arama terimleri ve negatif liste'],
            ['Başvuru', 'Almanya’dan ve ilgili tedavi için mi?', 'Reklam metni ve form'],
            ['Hekim incelemesi', 'Dosya tamamlandı mı?', 'Ekibin yanıt süresi ve istenen belgeler'],
            ['Teklif', 'Neden kabul edilmedi?', 'Maliyet, takip ve güven bilgisi'],
          ],
        },
        outro: 'Harcamayı başvuruya değil, hekimin incelediği dosyaya bölün. Hesabın tamamı [sağlık turizmi Google Ads](/saglik-turizmi-google-ads) sayfasındadır.',
      },
    ],
    faq: [
      ['Almanya’da sağlık reklamı tıklaması kaç euro?', 'Tek bir doğru rakam yoktur. Google Ads’in Anahtar Kelime Planlayıcı aracında kendi kelimeleriniz ve Almanya konumuyla tahmin alın, ardından küçük bir denemeyle karşılaştırın.'],
      ['Almanya’daki Türklere Türkçe Google reklamı verebilir miyiz?', `Yönetmelik yurt dışına yönelik sponsorlu tanıtıma Türkçe dışındaki resmî dillerde izin veriyor. Ayrıntı [Türkçe mi, Almanca mı](${LANGUAGE}) yazısındadır.`],
      ['Alman reklam yasası Türkiye’deki kliniğe uygulanır mı?', 'Reklam Almanya’daki kişilere yöneldiği için bu ihtimali baştan hesaba katın. Kesin değerlendirmeyi Alman hukuku bilen bir avukat yapmalıdır.'],
      ['İlk kampanyada kaç tedavi olmalı?', 'Bir tane öneririz. Aynı bütçeyi birçok tedaviye bölünce hangi sayfanın veya kelimenin çalıştığını görmek zorlaşır.'],
    ],
    sources: [
      ['Google Ads Yardım: konum seçenekleri', ADS_LOCATION],
      ['Google Ads Yardım: dil hedefleme', ADS_LANGUAGE],
      ['Google Reklam Politikaları: yanıltıcı beyan', ADS_CLAIMS],
      ['HWG 3. madde (Almanca)', `${HWG}/__3.html`],
      ['HWG 11. madde (Almanca)', `${HWG}/__11.html`],
      ['Verbraucherzentrale NRW: I ZR 170/24 sayılı karar özeti (Almanca)', BGH],
      ['Verbraucherzentrale: estetik ameliyatlar (Almanca)', VZ_SURGERY],
      ['Resmî Gazete, 12 Kasım 2025, sayı 33075, madde 8', PROMOTION],
    ],
    related: { title: 'Konuyu derinleştirin', text: `Pazarı ve hastanın sorularını [Almanya’dan hasta bulma](${PATIENTS}) rehberinde, hizmet kapsamımızı [Almanya sağlık turizmi reklamları](${SERVICE}) sayfasında bulabilirsiniz. Genel kurulum için [Google Ads nasıl yapılır](/blog/saglik-turizmi-icin-google-ads-nasil-yapilir) yazısı var. Mevzuat bölümü hukuki görüş yerine geçmez.` },
    cta: { title: 'Almanya kampanyanızı birlikte kontrol edelim', text: 'Görüşmeye reklam hesabınızın konum raporunu ve Almanca açılış sayfanızı getirin.', button: 'Strateji görüşmesi planla' },
  },
  en: {
    ...EN,
    serviceName: 'Google Ads for health tourism in Germany',
    title: 'Google Ads Guide for Health Tourism in Germany',
    description: 'Google Ads in Germany for clinics in Turkey: location settings, German keyword groups, limits of German health advertising law, landing pages and tracking.',
    h1: 'Google Ads guide for health tourism in Germany',
    lede: 'Settings to check before launch, limits on ad copy and the numbers to follow in the first month.',
    answer: {
      title: 'Short answer',
      text: 'Target Germany and only people who are physically or regularly there. Keep keywords, ads and the landing page in German. Have the copy checked against both the Turkish promotion regulation and German health advertising law. Measure enquiries reviewed by a doctor, not clicks.',
    },
    sections: [
      {
        id: 'ayarlar',
        title: 'Which settings need checking?',
        intro: 'The Turkish regulation bans promotion that creates demand among people living in Turkey. Location settings are therefore a compliance matter as well as a budget matter.',
        table: {
          head: ['Setting', 'Recommendation', 'Why'],
          rows: [
            ['Location', 'Germany', 'Austria and Switzerland are tracked in separate campaigns'],
            ['Location option', '“Presence”: people in or regularly in the location', 'Google’s default also includes people who only show interest in the location'],
            ['Excluded location', 'Turkey', 'An extra check against domestic impressions'],
            ['Ad and keyword language', 'German', 'Google says the language setting is removed from Search campaigns from September 2026 and ads match the language of the search'],
            ['Landing page', 'In German, on a separate site for audiences abroad', 'The regulation makes this a condition for sponsored promotion (article 8/1-a)'],
          ],
        },
        outro: 'Your account may look different. Check the location report before launch and the countries of your impressions in the first week.',
      },
      {
        id: 'kelimeler',
        title: 'How should German keywords be grouped?',
        intro: 'Group keywords by how far the person has decided, not only by treatment. These examples are a starting point, not search volume or cost data.',
        table: {
          head: ['Intent', 'Example search', 'Landing page'],
          rows: [
            ['Country chosen', '“Zahnimplantat Türkei”, “Haartransplantation Istanbul”', 'Treatment page with quote request'],
            ['Asking about cost', '“Haartransplantation Türkei Kosten”', 'Cost page that states what is included'],
            ['Looking for experiences', '“Zahnklinik Istanbul Erfahrungen”', 'Doctor, process and documented patient reviews'],
            ['Worried about risk', '“Augenlasern Türkei Risiken”', 'Risks, suitability and follow-up'],
            ['Still researching', '“Zahnersatz Kosten”', 'Keep separate or switch off in month one'],
          ],
        },
        outro: 'Read the search terms report every week in the first month. Add jobs, training, insurance claims and treatments you do not offer to the negative list.',
      },
      {
        id: 'reklam-metni',
        title: 'What limits apply to health advertising in Germany?',
        intro: 'Health advertising in Germany is governed by the Heilmittelwerbegesetz (HWG). Ask a lawyer who knows German law how it applies to ads placed from Turkey.',
        items: [
          ['Certain results', 'HWG section 3 bans misleading advertising, including the impression that success is certain. Google also bans presenting an improbable result as the likely outcome.'],
          ['Before and after images', 'HWG section 11 bans this comparison for plastic surgery without medical need. On 31 July 2025 the Federal Court of Justice confirmed that the ban also covers filler injections.'],
          ['Patient reviews', 'HWG section 11 does not allow praise or recommendations to be used in a misleading or abusive way. Turkey also requires documented patient consent.'],
          ['Ads aimed at young people', 'Verbraucherzentrale says advertising cosmetic surgery to children and teenagers has been banned since 2020.'],
        ],
        outro: 'The Turkish regulation allows discount announcements to audiences abroad. The German consumer centre tells patients to be wary of loud discounts. Permitted does not mean trusted in this market.',
      },
      {
        id: 'acilis-sayfasi',
        title: 'Where should the ad lead?',
        intro: 'What the ad says should appear in the same words on the first screen of the page.',
        steps: [
          ['One treatment, one page', 'Do not send an implant ad to a general clinic page.'],
          ['Doctor and clinic', 'Show the treating doctor, the clinic’s legal name and its authorisation certificate.'],
          ['Cost and scope', 'State what is included, the deposit and the cancellation terms.'],
          ['Short form', 'Contact details and the treatment are enough at first. Request photos and health data through a secure channel, with consent.'],
        ],
        outro: `See the [Germany SEO guide](${SEO}) for writing and checking a German page.`,
      },
      {
        id: 'olcum',
        title: 'Which numbers matter in the first month?',
        intro: 'We do not publish a cost per click for Germany because it varies by treatment, city and competition. Build this chain from your own account:',
        table: {
          head: ['Stage', 'Question', 'Where to look if there is a problem'],
          rows: [
            ['Click', 'Did it come from the right search?', 'Search terms and negative list'],
            ['Enquiry', 'Is it from Germany and for this treatment?', 'Ad copy and form'],
            ['Doctor’s review', 'Is the file complete?', 'Team response time and requested documents'],
            ['Quote', 'Why was it declined?', 'Cost, follow-up and trust information'],
          ],
        },
        outro: 'Divide spend by files reviewed by a doctor, not by enquiries. The full calculation is on our [health tourism Google Ads](/saglik-turizmi-google-ads) page.',
      },
    ],
    faq: [
      ['How much does a health ad click cost in Germany?', 'There is no single correct figure. Get an estimate in Google’s Keyword Planner with your own keywords and Germany as the location, then compare it with a small test.'],
      ['Can we run Turkish Google ads for Turkish speakers in Germany?', `The regulation allows sponsored promotion abroad in official languages other than Turkish. See [Turkish or German](${LANGUAGE}).`],
      ['Does German advertising law apply to a clinic in Turkey?', 'The ads address people in Germany, so plan for that possibility from the start. A lawyer who knows German law should give the definite assessment.'],
      ['How many treatments should the first campaign cover?', 'We suggest one. If the same budget is split across many treatments, it is harder to see which page or keyword works.'],
    ],
    sources: [
      ['Google Ads Help: location options', ADS_LOCATION],
      ['Google Ads Help: language targeting', ADS_LANGUAGE],
      ['Google Advertising Policies: misrepresentation', ADS_CLAIMS],
      ['HWG section 3 (German)', `${HWG}/__3.html`],
      ['HWG section 11 (German)', `${HWG}/__11.html`],
      ['Verbraucherzentrale NRW: summary of ruling I ZR 170/24 (German)', BGH],
      ['Verbraucherzentrale: cosmetic surgery (German)', VZ_SURGERY],
      ['Turkish Official Gazette, 12 November 2025, no. 33075, article 8 (Turkish)', PROMOTION],
    ],
    related: { title: 'Read more', text: `Patients’ questions are covered in [finding patients in Germany](${PATIENTS}), and our scope on the [Germany health tourism advertising](${SERVICE}) page. For general setup, read [how to run Google Ads for health tourism](/blog/saglik-turizmi-icin-google-ads-nasil-yapilir). The legal section is not legal advice.` },
    cta: { title: 'Review your Germany campaign with us', text: 'Bring your account’s location report and your German landing page to the call.', button: 'Plan a strategy call' },
  },
};

const SEO_GUIDE = {
  path: SEO,
  tr: {
    ...TR,
    serviceName: 'Almanya sağlık turizmi SEO',
    title: 'Almanya Sağlık Turizmi SEO: Almanca Sayfa Rehberi',
    description: 'Almanya sağlık turizmi SEO için site adresi ve hreflang seçimi, Almanca sayfada bulunması gerekenler, çeviri kontrolü, GEO ve ölçüm adımları.',
    h1: 'Almanya sağlık turizmi SEO ve Almanca sayfa stratejisi',
    lede: 'Alman hastalara yönelik SEO, Türkçe siteyi çevirmek değildir. Bu rehber site yapısını, Almanca tedavi sayfasını ve yayın öncesi kontrolü anlatır.',
    answer: {
      title: 'Kısa cevap',
      text: 'Bir tedavi seçin ve Almanca için sabit bir adres açın. Sayfayı Almanca yazan bir sağlık editörü hazırlasın, tedaviyi yapan hekim onaylasın. Türkçe ve Almanca sürümleri hreflang ile karşılıklı bağlayın. Almanya’dan gelen aramaları Search Console’da ayrı izleyin ve ikinci tedaviye bu veriye göre geçin.',
    },
    sections: [
      {
        id: 'site-yapisi',
        title: 'Almanca için hangi site yapısı seçilmeli?',
        intro: 'Google ülke uzantılı alan adını, alt alan adını ve alt klasörü kabul eder. Klinikte kararı çoğu zaman tanıtım yönetmeliği ve bakım gücü belirler.',
        table: {
          head: ['Seçenek', 'Güçlü yanı', 'Dikkat'],
          rows: [
            ['Yurt dışına ayrı site, içinde /de/', 'Yönetmeliğin istediği ayrı kanalla uyumlu; diğer diller eklenebilir', 'İkinci sitenin güncel tutulması gerekir'],
            ['Ayrı .de alan adı', 'Almanya için olduğu açık', 'Her ülke için yeni site demektir; alan adı ruhsattaki unvanla uyumlu olmalı'],
            ['Türkçe sitede /de/', 'Yönetimi en kolay', 'Reklam verilecekse ayrı site veya hesap şartını hukukçunuzla netleştirin'],
          ],
        },
        outro: 'Avusturya ve İsviçre için ayrı içeriğiniz yoksa hreflang değeri olarak yalnız “de” yeterlidir. “de-DE” de geçerlidir; bölge kodunu gerçekten o ülkeye özel sayfanız olduğunda kullanın. Etiketlerin kontrolü [sağlık sitelerinde hreflang ve canonical](/blog/saglik-sitelerinde-hreflang-canonical) rehberinde.',
      },
      {
        id: 'almanca-sayfa',
        title: 'Almanca tedavi sayfasında neler bulunmalı?',
        intro: 'Almanca [açılış sayfasını](/saglik-turizmi-landing-page), hastaya verilen tüketici öğütlerinin sırasıyla kurabilirsiniz.',
        steps: [
          ['İlk ekran', 'Tedavinin adı, yapıldığı şehir, hekim ve tek bir iletişim düğmesi. “En iyi” ve “garantili” gibi sözler kullanmayın.'],
          ['Uygunluk', 'Tedavinin kimler için uygun olmadığını da yazın. Kararı hekim muayenesine bırakın.'],
          ['Süreç', 'Görüşme, seyahat, işlem, kontrol ve dönüş günleri sırayla görünsün.'],
          ['Maliyet', 'Dahil olanlar, olmayanlar, ön ödeme ve iptal koşulu aynı yerde dursun.'],
          ['Risk ve takip', 'Olası sorunları ve Almanya’ya dönüşte kimin aranacağını yazın.'],
          ['Kurum bilgisi', 'Unvan, adres, yetki belgesi, sorumlu kişi, iptal koşulları ve veri koruma metni kolay bulunsun. Avrupa Tüketici Merkezi hastaya künye ve sözleşme koşullarını aramasını öğütlüyor.'],
        ],
      },
      {
        id: 'ceviri',
        title: 'Yapay zekâ çevirisi Almanca SEO için yeterli mi?',
        intro: 'Google yapay zekâ kullanımını tek başına yasaklamaz; değer katmadan çok sayıda sayfa üretilmesini spam sayar. Sağlık metninde asıl sorun anlam hatasıdır. Taslağı araçla hazırlayabilirsiniz, yayından önce şu kontrolleri insan yapsın:',
        items: [
          ['Arama dili', 'Hastanın yazdığı kelime ile hekimin terimi farklı olabilir. “Zahnersatz” ile “Zahnimplantat” aynı şey değildir.'],
          ['Hitap', 'Sayfada, formda ve e-postada aynı hitabı kullanın. Klinik için “Sie” daha güvenli bir başlangıçtır.'],
          ['Biçim', 'Tarih, telefon, para birimi ve ondalık yazımını Almancaya göre düzeltin.'],
          ['Tıbbi onay', 'Çeviriyi hekim Almanca bilmiyorsa geri çeviriyle veya Almanca bilen bir sağlık uzmanıyla kontrol edin. Onaylayanın adını ancak kontrol yapıldıysa yazın.'],
        ],
      },
      {
        id: 'icerik-plani',
        title: 'Almanya için hangi içeriklerle başlanır?',
        intro: 'Bir tedavi için dört sayfa, on tedavi için yüzeysel sayfalardan daha faydalıdır. Diş tedavisi için örnek küme:',
        table: {
          head: ['Sayfa', 'Cevapladığı soru'],
          rows: [
            ['Tedavi sayfası', 'İşlem nedir, kim yapar, kaç gelişte biter?'],
            ['Maliyet ve kapsam', 'Neyi ödüyorum, neler ayrıca ödenir?'],
            ['Takip ve düzeltme', 'Almanya’ya dönünce sorun olursa ne olur?'],
            ['Hekim sayfası', 'Beni kim tedavi edecek, uzmanlığı ne?'],
          ],
        },
        outro: 'Aynı düzen [saç ekimi](/sac-ekimi-reklam-ajansi), göz tedavileri, tüp bebek ve estetik cerrahi için de kurulabilir; soruları hekiminizle birlikte değiştirin.',
      },
      {
        id: 'geo-olcum',
        title: 'Almanya’da SEO ve GEO nasıl ölçülür?',
        intro: 'GEO, yapay zekâ yanıtlarında doğru yer alma çalışmasıdır. Google bunun için özel dosya veya işaretleme istemez; sayfanın dizinde olması ve metin önizlemesine izin vermesi gerekir.',
        bullets: [
          'Search Console’da ülkeyi Almanya, sayfayı Almanca klasör olarak süzün. Türkiye verisiyle karıştırmayın.',
          'Görünen ama tıklanmayan aramalarda başlığı ve açıklamayı yeniden yazın.',
          'Her ay aynı Almanca soruları yapay zekâ araçlarına sorun; yanıtı, tarihi ve gösterilen kaynağı kaydedin.',
          'Yanlış hekim veya adres çıkıyorsa önce kendi sitenizdeki bilgiyi düzeltin.',
          'Form ve WhatsApp başvurularında dili ve geldiği sayfayı tutun.',
        ],
        outro: 'Yöntemin tamamı [sağlık turizmi SEO](/saglik-turizmi-seo) ve [sağlık turizmi GEO](/saglik-turizmi-geo) sayfalarındadır.',
      },
    ],
    faq: [
      ['Almanca SEO için .de alan adı şart mı?', 'Hayır. Google farklı yapıları kabul eder. Önemli olan Almanca sayfanın sabit bir adresi olması ve dil sürümlerinin birbirini göstermesidir.'],
      ['Ziyaretçiyi otomatik olarak Almanca sayfaya yönlendirelim mi?', 'Google, tahmin edilen dile göre otomatik yönlendirmeyi önermez. Görünür bir dil bağlantısı kullanın.'],
      ['Almanya SEO çalışması ne kadar sürer?', 'Kesin süre verilemez. Sitenin geçmişi, rekabet ve onay hızı sonucu değiştirir. İlk hedef, Almanca sayfanın dizine girmesi ve doğru aramalarda görünmesidir.'],
      ['Almanca hasta yorumları sayfaya konabilir mi?', 'Türkiye’deki yönetmelik, yurt dışına yönelik sitede belgeli açık rızayla izin verir. Alman yasası ise yorumun yanıltıcı kullanılmasını yasaklar. İki koşulu da kontrol edin.'],
    ],
    sources: [
      ['Google: çok bölgeli ve çok dilli siteler', `${G}/specialty/international/managing-multi-regional-sites`],
      ['Google: sayfaların dil sürümleri ve hreflang', `${G}/specialty/international/localized-versions`],
      ['Google: yapay zekâ özellikleri ve siteniz', `${G}/appearance/ai-features`],
      ['Google: spam politikaları', `${G}/essentials/spam-policies`],
      ['Avrupa Tüketici Merkezi Almanya: yurt dışında estetik operasyon (Almanca)', EVZ],
      ['HWG 11. madde (Almanca)', `${HWG}/__11.html`],
      ['Resmî Gazete, 12 Kasım 2025, sayı 33075, madde 8', PROMOTION],
    ],
    related: { title: 'Konuyu derinleştirin', text: `Hastanın sorularını [Almanya’dan hasta bulma](${PATIENTS}) rehberinde topladık. Reklam tarafı için [Almanya Google Ads](${ADS}), uygulama desteği için [uluslararası SEO hizmeti](/hizmetler/uluslararasi-seo-hizmeti) sayfasına bakın. Mevzuat notları hukuki görüş yerine geçmez.` },
    cta: { title: 'Almanca sayfanızı birlikte inceleyelim', text: 'Görüşmeye site adresinizi ve Almanya için öncelikli tedavinizi getirin.', button: 'Strateji görüşmesi planla' },
  },
  en: {
    ...EN,
    serviceName: 'SEO for health tourism in Germany',
    title: 'Germany Health Tourism SEO: German Page Guide',
    description: 'SEO for health tourism in Germany: choosing a site structure and hreflang, what a German treatment page needs, translation checks, GEO and measurement.',
    h1: 'SEO and German page strategy for health tourism in Germany',
    lede: 'SEO for patients in Germany is not a translation of the Turkish site. This guide covers site structure, the German treatment page and checks before publishing.',
    answer: {
      title: 'Short answer',
      text: 'Choose one treatment and give German its own permanent address. A health editor who writes in German prepares the page and the treating doctor approves it. Link the Turkish and German versions to each other with hreflang. Track searches from Germany separately in Search Console and use that data to choose the second treatment.',
    },
    sections: [
      {
        id: 'site-yapisi',
        title: 'Which site structure suits German?',
        intro: 'Google accepts country domains, subdomains and subfolders. For a clinic, the promotion regulation and maintenance capacity usually decide.',
        table: {
          head: ['Option', 'Strength', 'Watch out for'],
          rows: [
            ['Separate site for audiences abroad, with /de/', 'Fits the separate channel the regulation requires; other languages can be added', 'A second site must be kept up to date'],
            ['Separate .de domain', 'Clearly intended for Germany', 'Each country means a new site; the domain must match the licensed name'],
            ['/de/ on the Turkish site', 'Easiest to manage', 'If you plan to advertise, clarify the separate site or account condition with your lawyer'],
          ],
        },
        outro: 'If you have no separate content for Austria and Switzerland, the hreflang value “de” is enough. “de-DE” is also valid; use region codes only for pages made for that country. Checking the tags is covered in [hreflang and canonical on health sites](/blog/saglik-sitelerinde-hreflang-canonical).',
      },
      {
        id: 'almanca-sayfa',
        title: 'What should a German treatment page contain?',
        intro: 'You can build a German landing page in the order of the advice consumer bodies give patients.',
        steps: [
          ['First screen', 'Treatment name, city, doctor and one contact button. Avoid words such as “best” and “guaranteed”.'],
          ['Suitability', 'Also say who the treatment is not suitable for. Leave the decision to the doctor’s examination.'],
          ['Process', 'Show consultation, travel, procedure, check-up and return days in order.'],
          ['Cost', 'Keep inclusions, exclusions, deposit and cancellation terms in one place.'],
          ['Risks and follow-up', 'Describe possible problems and who to call after returning to Germany.'],
          ['Clinic details', 'Make the legal name, address, authorisation certificate, responsible person, cancellation terms and privacy notice easy to find. The European Consumer Centre tells patients to look for a legal notice and contract terms.'],
        ],
      },
      {
        id: 'ceviri',
        title: 'Is AI translation enough for German SEO?',
        intro: 'Google does not ban AI use in itself; it treats mass-produced pages without added value as spam. In health content the main risk is a wrong meaning. A tool can prepare the draft, but a person should check these points before publishing:',
        items: [
          ['Search language', 'Patients’ words may differ from the doctor’s terms. “Zahnersatz” and “Zahnimplantat” are not the same.'],
          ['Form of address', 'Use the same form of address on the page, in forms and in emails. “Sie” is the safer start for a clinic.'],
          ['Format', 'Adapt dates, phone numbers, currency and decimals to German conventions.'],
          ['Medical approval', 'If the doctor does not read German, use a back-translation or a German-speaking health professional. Name the reviewer only if the review took place.'],
        ],
      },
      {
        id: 'icerik-plani',
        title: 'Which content comes first for Germany?',
        intro: 'Four pages on one treatment are more useful than thin pages on ten. An example set for dental treatment:',
        table: {
          head: ['Page', 'Question it answers'],
          rows: [
            ['Treatment page', 'What is it, who performs it and how many visits does it take?'],
            ['Cost and scope', 'What am I paying for, and what costs extra?'],
            ['Follow-up and correction', 'What if there is a problem after I return to Germany?'],
            ['Doctor page', 'Who will treat me and what is their specialty?'],
          ],
        },
        outro: 'The same structure works for [hair transplants](/sac-ekimi-reklam-ajansi), eye treatment, IVF and plastic surgery. Adapt the questions with your doctor.',
      },
      {
        id: 'geo-olcum',
        title: 'How do you measure SEO and GEO in Germany?',
        intro: 'GEO is the work of appearing correctly in AI answers. Google asks for no special file or markup; the page must be indexed and allow text snippets.',
        bullets: [
          'In Search Console, filter by Germany and by the German folder. Do not mix this with data from Turkey.',
          'Rewrite the title and description for searches with impressions but no clicks.',
          'Ask AI tools the same German questions every month; record the answer, date and cited source.',
          'If a wrong doctor or address appears, correct your own site first.',
          'Record the language and source page of form and WhatsApp enquiries.',
        ],
        outro: 'The full method is on our [health tourism SEO](/saglik-turizmi-seo) and [health tourism GEO](/saglik-turizmi-geo) pages.',
      },
    ],
    faq: [
      ['Do we need a .de domain for German SEO?', 'No. Google accepts different structures. The German page needs a permanent address, and the language versions must point to each other.'],
      ['Should we redirect visitors to the German page automatically?', 'Google advises against automatic redirects based on a guessed language. Use a visible language link.'],
      ['How long does SEO in Germany take?', 'No exact time can be given. Site history, competition and approval speed all matter. The first goal is for the German page to be indexed and appear for the right searches.'],
      ['Can we publish patient reviews in German?', 'The Turkish regulation allows them on a site for audiences abroad with documented consent. German law bans misleading use. Check both conditions.'],
    ],
    sources: [
      ['Google: multi-regional and multilingual sites', `${G}/specialty/international/managing-multi-regional-sites`],
      ['Google: localized versions and hreflang', `${G}/specialty/international/localized-versions`],
      ['Google: AI features and your website', `${G}/appearance/ai-features`],
      ['Google: spam policies', `${G}/essentials/spam-policies`],
      ['European Consumer Centre Germany: cosmetic surgery abroad (German)', EVZ],
      ['HWG section 11 (German)', `${HWG}/__11.html`],
      ['Turkish Official Gazette, 12 November 2025, no. 33075, article 8 (Turkish)', PROMOTION],
    ],
    related: { title: 'Read more', text: `Patients’ questions are collected in [finding patients in Germany](${PATIENTS}). For ads, see [Google Ads in Germany](${ADS}); for support, see our [international SEO service](/hizmetler/uluslararasi-seo-hizmeti). Regulatory notes are not legal advice.` },
    cta: { title: 'Review your German page with us', text: 'Bring your website address and your priority treatment for Germany to the call.', button: 'Plan a strategy call' },
  },
};

const LANGUAGE_GUIDE = {
  path: LANGUAGE,
  tr: {
    ...TR,
    serviceName: 'Almanya’da reklam dili',
    title: 'Almanya’da Sağlık Reklamı: Türkçe mi, Almanca mı?',
    description: 'Almanya’daki Türklere Türkçe sağlık reklamı verilebilir mi? Yönetmeliğin dil şartı, Almanca reklam, Türkçe hasta karşılama ve kayıt düzeni.',
    h1: 'Almanya’da sağlık reklamı Türkçe mi, Almanca mı olmalı?',
    lede: 'Almanya’daki Türkler birçok kliniğin ilk düşündüğü kitledir. Ücretli reklamda ise dil seçimi yalnız pazarlama kararı değildir.',
    answer: {
      title: 'Kısa cevap',
      text: 'Ücretli reklam Almanca olmalı. Sağlık turizmi tanıtımını düzenleyen yönetmelik, yurt dışına yönelik sponsorlu tanıtıma “Türkçe hariç diğer resmî dillerde” izin veriyor. Almanya’daki Türklere ulaşmak yine mümkündür: reklam ve sayfa Almanca olur, başvuran kişi isterse Türkçe karşılanır.',
    },
    sections: [
      {
        id: 'yonetmelik',
        title: 'Yönetmelik yurt dışı reklamının dili için ne diyor?',
        intro: '12 Kasım 2025 tarihli ve 33075 sayılı Resmî Gazete’de yayımlanan yönetmeliğin 8. maddesi, sağlık turizmi yetki belgesi olan tesis ve aracı kuruluşlara dört şart getiriyor:',
        items: [
          ['Dil', 'Sponsorlu tanıtım Türkçe dışındaki resmî dillerde yapılabilir (8/1-a).'],
          ['Kanal', 'Yurt dışına yönelik ayrı bir site veya [sosyal medya hesabı](/hizmetler/sosyal-medya-yonetimi) kullanılır ve sağlık turizmi hizmeti verildiği açıkça yazılır (8/1-a).'],
          ['Hedef', 'Türkiye’de yaşayanlarda talep oluşturmaya yönelik tanıtım yasaktır. Sosyal medyada yurt içi hedef seçilemez (8/1-c).'],
          ['Otomatik kitle', 'Sosyal medyada otomatik hedef kitle tanımları kapatılır (8/1-c).'],
        ],
        outro: 'Reklamı yalnız Almanya’da göstermek dil şartını ortadan kaldırmaz. Metinde bunun için bir istisna görmedik; farklı düşünüyorsanız Bakanlıktan veya hukukçunuzdan yazılı görüş alın.',
      },
      {
        id: 'hangi-is-hangi-dil',
        title: 'Hangi işte hangi dil kullanılır?',
        intro: 'Reklam dili ile hastayla konuşma dilini ayırınca plan kolaylaşır.',
        table: {
          head: ['İş', 'Dil', 'Not'],
          rows: [
            ['Google ve sosyal medya reklamı', 'Almanca', 'Türkçe sponsorlu tanıtım yapılmaz'],
            ['Reklamın gittiği sayfa', 'Almanca', 'Yurt dışına yönelik ayrı sitede durur'],
            ['Başvuruya yanıt', 'Hastanın seçtiği dil', 'Formda Almanca ve Türkçe seçeneği sunulabilir'],
            ['Hekim görüşmesi', 'Hastanın anladığı dil', 'Gerekirse tercüman bulunur'],
            ['Teklif, onam ve çıkış belgesi', 'Hastanın okuduğu dil', 'Almanya’daki hekim için Almanca kopya ekleyin'],
            ['Ücretsiz Türkçe içerik', 'Hukukçuya danışarak', 'Yönetmeliğin genel tanıtım ilkeleri geçerlidir; ücretli öne çıkarma yapılmaz'],
          ],
        },
        outro: 'Bu tablodaki karşılama düzeni bizim önerimizdir. Yalnız sponsorlu tanıtımın dili ve ayrı kanal şartı doğrudan yönetmelikten gelir.',
      },
      {
        id: 'kitle',
        title: 'Almanya’daki Türk nüfusu tek bir kitle mi?',
        intro: 'Alman İstatistik Kurumu’nun 2025 verisine göre Almanya’da Türkiye kökenli yaklaşık 2,6 milyon kişi yaşıyor. Bunların 1,5 milyonu göç ederek gelmiş, 1,2 milyonu Almanya’da doğmuş.',
        bullets: [
          'Bu sayı nüfustur; tedavi arayan kişi sayısı değildir.',
          'Türkiye doğumlular Almanya’da ortalama 32,4 yıldır yaşıyor. Almanca reklamın bu kitleye hiç ulaşmayacağını baştan varsaymayın.',
          'Hangi dilde arama yaptıklarını ve tedaviyi ne zaman planladıklarını kendi başvuru kaydınızdan öğrenin. Genel kabullere göre bütçe ayırmayın.',
          'Soyada veya kökene göre liste hazırlamayın. Dil tercihini kişiye sorun.',
        ],
      },
      {
        id: 'almanca-kampanya',
        title: 'Almanca reklam iki kitleye birlikte nasıl hizmet eder?',
        steps: [
          ['Aynı bilgiyi verin', 'Hekim, maliyet, risk ve takip bilgisi herkes için aynıdır. Kökene göre farklı söz vermeyin.'],
          ['Dil desteğini yazın', 'Sayfaya “Beratung auf Deutsch und Türkisch” gibi kısa bir not koyabilirsiniz. Ekip gerçekten iki dilde yanıt veriyorsa yazın.'],
          ['Tercihi formda sorun', 'Dil seçimi başvuruyu doğru kişiye iletir ve sonradan ölçmenizi sağlar.'],
          ['İlk ayın kaydını okuyun', 'Dillere göre hekim incelemesine ulaşan başvuruları karşılaştırın. Karşılama ekibini bu sonuca göre planlayın.'],
        ],
        outro: `Konum ayarı ve kelimeler [Almanya Google Ads rehberinde](${ADS}), Almanca sayfanın içeriği [Almanya SEO rehberindedir](${SEO}).`,
      },
      {
        id: 'mevcut-reklamlar',
        title: 'Yayında Türkçe reklamınız varsa ne yapmalısınız?',
        intro: 'Panik yapmadan, kayıt tutarak ilerleyin:',
        steps: [
          ['Listeleyin', 'Bütün reklam hesaplarında Türkçe metin, görsel ve videoları çıkarın.'],
          ['Durdurun ve görüş alın', 'Yurt dışını hedefleyen Türkçe sponsorlu içeriği durdurup hukukçunuza gönderin.'],
          ['Hedefi kontrol edin', 'Konum raporunda Türkiye’den gösterim olup olmadığına bakın.'],
          ['Almancasını hazırlayın', 'Türkçe metni kelime kelime çevirmek yerine Almanca aramaya göre yeniden yazın.'],
        ],
      },
    ],
    faq: [
      ['Yalnız Almanya’da gösterilen Türkçe reklam serbest mi?', 'Yönetmelik yurt dışına yönelik sponsorlu tanıtımda Türkçeyi hariç tutuyor. Reklamın yalnız Almanya’da görünmesi için ayrı bir istisna yazmıyor.'],
      ['Almanya’dan yazan hastaya Türkçe cevap verebilir miyiz?', 'Evet, bizim okumamıza göre dil şartı sponsorlu tanıtım içindir. Size başvuran kişiyle anladığı dilde konuşmanız hem doğal hem de güvenlidir.'],
      ['İngilizce reklam verebilir miyiz?', 'Yönetmelik Türkçe dışındaki resmî dillere izin verir. Ancak Almanya’da Almanca arayan kişiye Almanca sayfa sunmak daha anlaşılırdır.'],
      ['Alman reklam kuralları da geçerli mi?', 'Almanca reklam hazırlarken Alman sağlık reklamı yasasını da hesaba katın. Uygulanma kapsamını Alman hukuku bilen bir avukat değerlendirmelidir.'],
    ],
    sources: [
      ['Resmî Gazete, 12 Kasım 2025, sayı 33075, madde 8', PROMOTION],
      ['Destatis, 29 Ekim 2026: Almanya’da Türkiye kökenli nüfus (Almanca)', DESTATIS],
      ['Avrupa Tüketici Merkezi Almanya: yurt dışında estetik operasyon (Almanca)', EVZ],
    ],
    related: { title: 'Konuyu derinleştirin', text: `Pazara giriş sırası [Almanya’dan hasta bulma](${PATIENTS}) rehberinde, hizmet kapsamımız [Almanya sağlık turizmi reklamları](${SERVICE}) sayfasındadır. Bu yazı genel bilgidir, hukuki görüş yerine geçmez.` },
    cta: { title: 'Reklam dilinizi birlikte kontrol edelim', text: 'Görüşmeye yayındaki reklamlarınızı ve hedef ülke listenizi getirin.', button: 'Strateji görüşmesi planla' },
  },
  en: {
    ...EN,
    serviceName: 'Ad language in Germany',
    title: 'Health Ads in Germany: Turkish or German?',
    description: 'Can clinics advertise in Turkish to Turkish speakers in Germany? The regulation’s language condition, German ads, bilingual replies and record keeping.',
    h1: 'Should health ads in Germany be in Turkish or German?',
    lede: 'Turkish speakers in Germany are the first audience many clinics think of. In paid advertising, however, language is not only a marketing choice.',
    answer: {
      title: 'Short answer',
      text: 'Paid ads should be in German. The Turkish regulation on health promotion allows sponsored promotion abroad in official languages other than Turkish. You can still reach people of Turkish origin: the ad and page are in German, and anyone who contacts you can be answered in Turkish if they wish.',
    },
    sections: [
      {
        id: 'yonetmelik',
        title: 'What does the regulation say about ad language abroad?',
        intro: 'Article 8 of the regulation in Official Gazette no. 33075 of 12 November 2025 sets four conditions for facilities and facilitators with a health tourism certificate:',
        items: [
          ['Language', 'Sponsored promotion is allowed in official languages other than Turkish (8/1-a).'],
          ['Channel', 'A separate site or social media account for audiences abroad is used, and it clearly states that health tourism services are offered (8/1-a).'],
          ['Audience', 'Promotion that creates demand among people living in Turkey is banned. Domestic audiences cannot be selected on social media (8/1-c).'],
          ['Automatic audiences', 'Automatic audience definitions are switched off on social media (8/1-c).'],
        ],
        outro: 'Showing the ad only in Germany does not remove the language condition. We found no exception for this in the text. If you read it differently, get a written opinion from the Ministry or your lawyer.',
      },
      {
        id: 'hangi-is-hangi-dil',
        title: 'Which language suits which task?',
        intro: 'Planning is easier when you separate the ad language from the language you speak with patients.',
        table: {
          head: ['Task', 'Language', 'Note'],
          rows: [
            ['Google and social media ads', 'German', 'No sponsored promotion in Turkish'],
            ['Landing page', 'German', 'On a separate site for audiences abroad'],
            ['Reply to an enquiry', 'The patient’s choice', 'The form can offer German and Turkish'],
            ['Doctor’s consultation', 'A language the patient understands', 'With an interpreter if needed'],
            ['Quote, consent and discharge papers', 'A language the patient reads', 'Add a German copy for doctors in Germany'],
            ['Unpaid Turkish content', 'Ask your lawyer first', 'The regulation’s general promotion principles apply; do not pay to boost it'],
          ],
        },
        outro: 'The reply arrangement in this table is our recommendation. Only the language of sponsored promotion and the separate channel come directly from the regulation.',
      },
      {
        id: 'kitle',
        title: 'Are people of Turkish origin in Germany one audience?',
        intro: 'According to Germany’s statistical office, about 2.6 million people of Turkish origin lived in Germany in 2025. Of these, 1.5 million had immigrated and 1.2 million were born in Germany.',
        bullets: [
          'This is a population figure, not the number of people looking for treatment.',
          'Those born in Turkey have lived in Germany for 32.4 years on average. Do not assume German ads will never reach them.',
          'Learn from your own enquiry records which language they search in and when they plan treatment. Do not set budgets on assumptions.',
          'Do not build lists by surname or origin. Ask people which language they prefer.',
        ],
      },
      {
        id: 'almanca-kampanya',
        title: 'How can German ads serve both audiences?',
        steps: [
          ['Give the same information', 'Doctor, cost, risk and follow-up details are the same for everyone. Do not make different promises by origin.'],
          ['Mention language support', 'You can add a short note such as “Beratung auf Deutsch und Türkisch” if your team really replies in both languages.'],
          ['Ask in the form', 'A language choice sends the enquiry to the right person and lets you measure it later.'],
          ['Read the first month’s records', 'Compare enquiries that reached a doctor’s review by language, then plan your team accordingly.'],
        ],
        outro: `Location settings and keywords are in the [Germany Google Ads guide](${ADS}), and page content is in the [Germany SEO guide](${SEO}).`,
      },
      {
        id: 'mevcut-reklamlar',
        title: 'What if you already run ads in Turkish?',
        intro: 'Work calmly and keep records:',
        steps: [
          ['List them', 'Find Turkish copy, images and videos in every ad account.'],
          ['Pause and get advice', 'Pause sponsored Turkish content aimed abroad and send it to your lawyer.'],
          ['Check the audience', 'Look for impressions from Turkey in the location report.'],
          ['Prepare the German version', 'Rewrite for German searches instead of translating word for word.'],
        ],
      },
    ],
    faq: [
      ['Is a Turkish ad shown only in Germany allowed?', 'The regulation excludes Turkish from sponsored promotion abroad. It contains no separate exception for ads shown only in Germany.'],
      ['Can we reply in Turkish to a patient who writes from Germany?', 'Yes. In our reading, the language condition concerns sponsored promotion. Speaking with someone who contacted you in a language they understand is natural and safer.'],
      ['Can we advertise in English?', 'The regulation allows official languages other than Turkish. For someone searching in German, a German page is clearer.'],
      ['Do German advertising rules also apply?', 'Take German health advertising law into account when you prepare German ads. A lawyer who knows German law should assess how far it applies.'],
    ],
    sources: [
      ['Turkish Official Gazette, 12 November 2025, no. 33075, article 8 (Turkish)', PROMOTION],
      ['Destatis, 29 October 2026: people of Turkish origin in Germany (German)', DESTATIS],
      ['European Consumer Centre Germany: cosmetic surgery abroad (German)', EVZ],
    ],
    related: { title: 'Read more', text: `The order of market entry is in [finding patients in Germany](${PATIENTS}), and our scope is on the [Germany health tourism advertising](${SERVICE}) page. This article is general information, not legal advice.` },
    cta: { title: 'Check your ad language with us', text: 'Bring your live ads and your list of target countries to the call.', button: 'Plan a strategy call' },
  },
};

export const GERMANY_GUIDES = [PATIENT_GUIDE, ADS_GUIDE, SEO_GUIDE, LANGUAGE_GUIDE];
