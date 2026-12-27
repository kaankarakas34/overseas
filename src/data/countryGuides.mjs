// DENETIM-05 altıncı (son) partisi: Amerika ve Hollanda rehberleri; healthTourismGuides.mjs listesi üzerinden yayınlanır.
// Konu ayrımı: burada pazarın kendisi (hasta neyi sorar, sigorta, yol, dönüş bakımı) anlatılır.
// Hollanda'da reklam kurulumu, Rijksoverheid'ın beş sorusu ve Benelüks farkı /hollanda-saglik-turizmi-reklamlari sayfasınındır.
// Kaynaklar 27.12.2026'da okundu: CDC (gözden geçirme 01.06.2023), Medicare, Google Ads, Rijksoverheid, Nederland Wereldwijd, Your Europe.
// Türkiye'ye gelen Amerikalı veya Hollandalı hasta sayısı için güvenilir kaynak bulunmadı; sayı yazılmadı.

const CDC = 'https://wwwnc.cdc.gov/travel/page/medical-tourism';
const MEDICARE = 'https://www.medicare.gov/coverage/travel-outside-the-u.s.';
const GOOGLE_HEALTH = 'https://support.google.com/adspolicy/answer/16701855?hl=en';
const NLGOV = 'https://www.rijksoverheid.nl/onderwerpen/cosmetische-ingrepen/vraag-en-antwoord/cosmetische-ingreep-buitenland';
const NLTRAVEL = 'https://www.nederlandwereldwijd.nl/reisadvies/turkije';
const YOUR_EUROPE = 'https://europa.eu/youreurope/citizens/health/planned-healthcare/right-to-treatment/faq/index_en.htm';

const USA = '/amerika-saglik-turizmi';
const NETHERLANDS = '/hollanda-saglik-turizmi';

const TR = { guide: true, hasEnglish: true, lang: 'tr', serviceCategory: 'Rehber', updated: '2026-12-27', faqTitle: 'Sık sorulan sorular', sourcesTitle: 'Kaynaklar' };
const EN = { guide: true, hasEnglish: true, lang: 'en', serviceCategory: 'Guide', updated: '2026-12-27', faqTitle: 'Frequently asked questions', sourcesTitle: 'Sources' };

const S = {
  cdc: { tr: ['CDC: başka ülkede tedavi olmak (İngilizce)', CDC], en: ['CDC: Medical Tourism, travel to another country for medical care', CDC] },
  medicare: { tr: ['Medicare: ABD dışında sağlık hizmeti (İngilizce)', MEDICARE], en: ['Medicare: travel outside the U.S.', MEDICARE] },
  google: { tr: ['Google Ads: kişiselleştirilmiş reklamda sağlık kuralı (İngilizce)', GOOGLE_HEALTH], en: ['Google Ads: health in personalized advertising', GOOGLE_HEALTH] },
  nlgov: { tr: ['Rijksoverheid: yurt dışında estetik işlem (Felemenkçe)', NLGOV], en: ['Rijksoverheid: cosmetic procedures abroad (Dutch)', NLGOV] },
  nltravel: { tr: ['Nederland Wereldwijd: Türkiye seyahat tavsiyesi (Felemenkçe)', NLTRAVEL], en: ['Nederland Wereldwijd: travel advice for Turkey (Dutch)', NLTRAVEL] },
  europe: { tr: ['Avrupa Birliği, Your Europe: planlı tedavi hakkı (İngilizce)', YOUR_EUROPE], en: ['European Union, Your Europe: right to planned treatment', YOUR_EUROPE] },
};
const src = (lang, ...keys) => keys.map((key) => S[key][lang]);

const USA_GUIDE = {
  path: USA,
  tr: {
    ...TR,
    serviceName: 'Amerika sağlık turizmi rehberi',
    title: 'Amerika Sağlık Turizmi: Klinikler İçin Pazar Rehberi',
    description: 'Amerika sağlık turizmi pazarı: Amerikalı hasta neden yurt dışına gider, CDC ona ne söyler, sigorta neyi karşılamaz, saat farkı ve dönüş bakımı.',
    h1: 'Amerika sağlık turizmi: Türkiye’deki klinik nasıl hazırlanmalı?',
    lede: 'Amerikalı hasta için Türkiye yakın bir seçenek değil. Uzun yolu göze alan kişiye neyi, hangi sırayla anlatmanız gerektiğini yazdık.',
    answer: {
      title: 'Kısa cevap',
      text: 'ABD’nin sağlık kurumu CDC’ye göre her yıl milyonlarca Amerikalı tedavi için başka ülkeye gidiyor, ama en çok Meksika, Kanada ile Orta ve Güney Amerika seçiliyor. Türkiye’deki klinik yakınlıkla yarışamaz. Hekimi, kalış süresini ve ABD’ye dönüşten sonraki bakımı açık yazarak öne çıkabilir.',
    },
    sections: [
      {
        id: 'neden',
        title: 'Amerikalı hasta neden yurt dışına gidiyor?',
        intro: 'CDC üç neden sayıyor:',
        items: [
          ['Maliyet', 'Aynı işlem başka ülkede daha ucuz olabilir.'],
          ['Dil ve kültür', 'Hasta kendi dilini konuşan ve kültürünü bilen hekim isteyebilir. ABD’de yaşayan Türkler için Türkiye bu yüzden doğal bir seçenektir.'],
          ['Ülkede bulunmayan tedavi', 'İşlem ABD’de sunulmuyor veya onaylı değil. Bu nedenle gelen başvuruda hekim değerlendirmesi reklamdan önce gelir.'],
        ],
        outro: 'Aynı sayfada en sık yapılan işlemler arasında diş tedavisi, estetik cerrahi ve tüp bebek sayılıyor. Türkiye’ye kaç Amerikalı hasta geldiğini gösteren güvenilir bir rakam bulamadık; toplam sayılar [gelen sağlık turisti](/saglik-turizmi/gelen-turist-sayisi) sayfasında.',
      },
      {
        id: 'cdc',
        title: 'CDC hastaya ne söylüyor, siz ne hazırlamalısınız?',
        intro: 'Hasta yola çıkmadan önce bu tavsiyeleri okuyabilir. Medikal sağlık turizmi sayfanız aynı sorulara cevap vermeli.',
        table: {
          head: ['CDC’nin tavsiyesi', 'Sayfanızdaki karşılığı'],
          rows: [
            ['Hekimin ve tesisin belgelerini kontrol et', 'Hekimin adı, uzmanlığı ve tesisin yetki belgesi'],
            ['Dil bilmiyorsan nasıl anlaşacağını önceden belirle', 'Görüşmede ve işlem günü İngilizce konuşacak kişi'],
            ['Tıbbi kayıtlarını yanında götür', 'İstenen belge listesi ve güvenli gönderme yolu'],
            ['Dönmeden önce kayıtlarının kopyasını al', 'İngilizce işlem özeti ve ilaç listesi'],
            ['ABD’deki kontrolü yola çıkmadan ayarla', 'Dönüş sonrası kontrol takvimi ve yazılacak adres'],
            ['Büyük ameliyattan sonra uçuşu 10–14 gün ertele', 'Hekimin belirlediği en kısa kalış süresi'],
          ],
        },
        outro: 'CDC akreditasyonun iyi sonuç garantisi olmadığını da yazıyor. Belgenizi gösterin, ama “risksiz” demeyin.',
      },
      {
        id: 'sigorta',
        title: 'Sigorta masrafı karşılar mı?',
        bullets: [
          'ABD’nin 65 yaş üstü için devlet sigortası Medicare, ülke dışındaki sağlık hizmetini çoğu durumda karşılamıyor.',
          'CDC, dönüşten sonra çıkan sorunların tedavisinin pahalı olabileceğini ve sigortanın ödemeyebileceğini yazıyor.',
          'Özel sigortada kural poliçeye göre değişir. Hastadan sigortasına yazılı sormasını isteyin.',
        ],
        outro: 'Bu yüzden teklifinizde neyin dahil olduğu kadar neyin dahil olmadığı da yazmalı: ek gece, tekrar işlem, ilaç ve ABD’deki kontrol.',
      },
      {
        id: 'saat',
        title: 'Görüşme saatini nasıl ayarlarsınız?',
        table: {
          head: ['Hastanın bulunduğu yer', 'Türkiye’den fark (kış)', 'İstanbul’da 18.00 iken'],
          rows: [
            ['New York, Miami', '8 saat geri', '10.00'],
            ['Chicago, Houston', '9 saat geri', '09.00'],
            ['Denver', '10 saat geri', '08.00'],
            ['Los Angeles, Seattle', '11 saat geri', '07.00'],
          ],
        },
        outro: 'ABD’nin büyük bölümünde yaz saatinde fark bir saat azalır; Türkiye saatini değiştirmez. Formda eyaleti sorun ve randevuyu iki saatle birlikte yazın.',
      },
      {
        id: 'baslangic',
        title: 'Amerika için sağlık turizmi reklamı nereden başlar?',
        steps: [
          ['Tek branş seçin', 'Uzun yola değecek, planı belli bir işlemle başlayın.'],
          ['İngilizce sayfayı hazırlayın', 'Hekim, kalış süresi, dahil olanlar ve dönüş planı aynı sayfada dursun. Yapı için [sağlık turizmi web sitesi](/saglik-turizmi-web-sitesi) rehberine bakın.'],
          ['Tek eyalet veya şehirle deneyin', 'Bütün ülkeye açılan küçük bütçe dağılır ve hiçbir yerden yeterli veri gelmez.'],
          ['Reklam kuralını kontrol edin', 'Google, estetik cerrahi gibi işlemleri kişiselleştirilmiş reklamda hassas sağlık konusu sayıyor ve reklamverenin kendi oluşturduğu kitlelere bu reklamlarda izin vermiyor. Kurulumu [Google Ads yönetimi](/saglik-turizmi-google-ads) sayfasında anlattık.'],
          ['Gelen hastayı sayın', 'Başvuru sayısına değil, hekim değerlendirmesine ve gelişe bakın. Kayıt için [CRM](/hizmetler/saglik-turizmi-crm-yazilimi) kullanın.'],
        ],
      },
    ],
    faq: [
      ['Amerika ilk hedef ülke olmalı mı?', 'Çoğu klinik için hayır. Yol uzun, saat farkı büyük ve dönüş kontrolü zordur. Hâlihazırda ABD’den başvuru alıyorsanız denemeye değer. Karar için [hedef ülke seçimi](/blog/uluslararasi-seo-hedef-ulke-secimi) rehberini kullanın.'],
      ['Amerikalı hastaya fiyatı dolar olarak mı yazmalıyız?', 'Teklifi hastanın anlayacağı para biriminde, dahil olan ve olmayan kalemlerle verin. Kur değişirse hangi tutarın geçerli olacağını da yazın.'],
      ['Amerikalı hastanın vizeye ihtiyacı var mı?', 'Giriş kuralı değişebilir. Hastayı Dışişleri Bakanlığı’nın güncel vize sayfasına yönlendirin; kendi sitenize eski bilgi yazmayın.'],
    ],
    sources: src('tr', 'cdc', 'medicare', 'google'),
    related: { title: 'Bundan sonra', text: 'Daha yakın bir pazarla karşılaştırmak için [Hollanda sağlık turizmi](/hollanda-saglik-turizmi) rehberini okuyun.' },
    cta: { title: 'ABD’den gelen başvurularınıza birlikte bakalım', text: 'Son altı ayda hangi eyaletten, hangi işlem için yazıldığını paylaşın. Hasta adı veya sağlık bilgisi göndermeyin.', button: 'Ön Görüşme Al' },
  },
  en: {
    ...EN,
    serviceName: 'US health tourism guide',
    title: 'US Health Tourism: A Market Guide for Clinics in Turkey',
    description: 'The US health tourism market for clinics in Turkey: why Americans travel for care, what the CDC tells them, insurance gaps, time zones and aftercare.',
    h1: 'US health tourism: how should a clinic in Turkey prepare?',
    lede: 'Turkey is not a nearby option for an American patient. This guide covers what to explain, and in which order, to someone willing to make the long trip.',
    answer: {
      title: 'Short answer',
      text: 'According to the CDC, millions of US residents travel abroad for medical care each year, most commonly to Mexico, Canada, and Central and South America. A clinic in Turkey cannot compete on distance. It can stand out by being clear about the doctor, the length of stay and care after the return home.',
    },
    sections: [
      {
        id: 'neden',
        title: 'Why do American patients go abroad?',
        intro: 'The CDC lists three reasons:',
        items: [
          ['Cost', 'The same procedure may be cheaper in another country.'],
          ['Language and culture', 'Patients may want a clinician who shares their language and culture. That makes Turkey a natural option for Turkish people living in the US.'],
          ['Treatment not available at home', 'The procedure is not offered or not approved in the US. For these inquiries, medical assessment comes before advertising.'],
        ],
        outro: 'The same page names dental care, cosmetic surgery and fertility treatment among the most common procedures. We found no reliable figure for American patients visiting Turkey; overall totals are in our [health tourist numbers](/saglik-turizmi/gelen-turist-sayisi) guide.',
      },
      {
        id: 'cdc',
        title: 'What does the CDC tell patients, and what should you prepare?',
        intro: 'A patient may read this advice before travelling. Your treatment page should answer the same questions.',
        table: {
          head: ['CDC advice', 'What to show on your page'],
          rows: [
            ['Check the qualifications of the clinician and facility', 'The doctor’s name and specialty, and the facility’s authorisation'],
            ['Decide in advance how you will communicate', 'Who speaks English on the call and on the day of the procedure'],
            ['Bring copies of your medical records', 'A list of documents and a secure way to send them'],
            ['Get copies of your records before returning', 'A summary of the procedure and medicines in English'],
            ['Arrange follow-up care before you travel', 'A check-up schedule and a contact address'],
            ['Delay flying for 10–14 days after major surgery', 'The minimum stay set by the doctor'],
          ],
        },
        outro: 'The CDC also says accreditation does not guarantee a positive outcome. Show your certificate, but do not write “risk-free”.',
      },
      {
        id: 'sigorta',
        title: 'Does insurance pay?',
        bullets: [
          'Medicare usually does not cover health care outside the US.',
          'The CDC warns that treating complications after the return can be expensive and may not be covered.',
          'Private insurance depends on the policy. Ask patients to check with their insurer in writing.',
        ],
        outro: 'Your quote should therefore state what is excluded as clearly as what is included: extra nights, repeat procedures, medicines and check-ups in the US.',
      },
      {
        id: 'saat',
        title: 'How do you schedule a call?',
        table: {
          head: ['Patient’s location', 'Behind Turkey (winter)', 'When it is 18:00 in Istanbul'],
          rows: [
            ['New York, Miami', '8 hours', '10:00'],
            ['Chicago, Houston', '9 hours', '09:00'],
            ['Denver', '10 hours', '08:00'],
            ['Los Angeles, Seattle', '11 hours', '07:00'],
          ],
        },
        outro: 'In most of the US the gap is one hour smaller during daylight saving time; Turkey does not change its clocks. Ask for the state in your form and confirm appointments in both time zones.',
      },
      {
        id: 'baslangic',
        title: 'Where does advertising in the US start?',
        steps: [
          ['Choose one specialty', 'Start with a procedure that has a clear plan and justifies a long trip.'],
          ['Prepare the English page', 'Put the doctor, length of stay, inclusions and aftercare on one page. See our [health tourism website](/saglik-turizmi-web-sitesi) guide.'],
          ['Test one state or city', 'A small budget spread over the whole country brings too little data from any one place.'],
          ['Check the ad rules', 'Google treats procedures such as cosmetic surgery as a sensitive health topic in personalised advertising and does not allow advertiser-curated audiences for these ads. We explain the setup under [Google Ads management](/saglik-turizmi-google-ads).'],
          ['Count patients who arrive', 'Look at medical assessments and arrivals, not form numbers. Keep records in a [CRM](/hizmetler/saglik-turizmi-crm-yazilimi).'],
        ],
      },
    ],
    faq: [
      ['Should the US be our first target country?', 'For most clinics, no. The trip is long, the time difference is large and follow-up is harder. It is worth testing if you already receive inquiries from the US. Our [target country](/blog/uluslararasi-seo-hedef-ulke-secimi) guide helps with the decision.'],
      ['Should we quote prices in dollars?', 'Quote in a currency the patient understands, with included and excluded items. State which amount applies if the exchange rate changes.'],
      ['Do American patients need a visa?', 'Entry rules can change. Send patients to the current visa page of the Turkish Ministry of Foreign Affairs instead of keeping old information on your website.'],
    ],
    sources: src('en', 'cdc', 'medicare', 'google'),
    related: { title: 'What comes next', text: 'To compare it with a closer market, read our [Netherlands health tourism](/hollanda-saglik-turizmi) guide.' },
    cta: { title: 'Let us look at your US inquiries together', text: 'Tell us which states they came from in the last six months and for which procedures. Do not send patient names or health information.', button: 'Request a Consultation' },
  },
};

const NETHERLANDS_GUIDE = {
  path: NETHERLANDS,
  tr: {
    ...TR,
    serviceName: 'Hollanda sağlık turizmi rehberi',
    title: 'Hollanda Sağlık Turizmi: Hastanın Yolu ve Hazırlık',
    description: 'Hollanda sağlık turizmi rehberi: resmî seyahat tavsiyesi, sigorta, 150 gün kuralı, dönüş bakımı ve kliniğin Hollandalı hasta için hazırlayacakları.',
    h1: 'Hollanda sağlık turizmi: hasta Türkiye’ye gelmeden önce neye bakar?',
    lede: 'Hollanda devleti, Türkiye’de tedavi düşünen vatandaşına açık uyarılar yapıyor. Klinik bu uyarıları bilirse hastanın sorularına hazır olur.',
    answer: {
      title: 'Kısa cevap',
      text: 'Hollandalı hasta 90 güne kadar kalışta vize almadan gelebilir; pasaportu veya kimliği varışta en az 150 gün geçerli olmalıdır. Devlet ona kliniği araştırmasını ve önce Hollandalı bir hekime danışmasını söylüyor. Kliniğin işi, bu iki adımı kolaylaştıracak belgeyi baştan vermektir.',
    },
    sections: [
      {
        id: 'uyari',
        title: 'Hollanda’nın resmî tavsiyesi ne diyor?',
        intro: 'Hollanda Dışişleri’nin Türkiye sayfasında estetik veya tıbbi işlem için ayrı bir uyarı var:',
        bullets: [
          'İşlemden sonra ölen kişiler olduğu belirtiliyor.',
          'Seçilen kurumun iyi tanınıp tanınmadığını kontrol etmesi isteniyor.',
          'Önceden Hollandalı bir hekime danışması öneriliyor.',
          'İyi bir seyahat sigortası yaptırması, temel sağlık sigortasının masrafı her zaman tam ödemediği yazılıyor.',
        ],
        outro: 'Hasta bu uyarıyı sorarsa savunmaya geçmeyin. Hekimin belgesini, işlemin riskini ve acil durumda ne yapıldığını yazılı gönderin.',
      },
      {
        id: 'yolculuk',
        title: 'Hastanın yolu ve sizin hazırlayacağınız belge',
        table: {
          head: ['Adım', 'Hastanın ihtiyacı', 'Kliniğin vereceği'],
          rows: [
            ['Araştırma', 'Kurumun gerçek ve yetkili olduğunu görmek', 'Yetki belgesi, açık adres ve hekim sayfası'],
            ['Kendi hekimiyle görüşme', 'Hekime gösterecek bir metin', 'İşlemin adı, planı ve riskleri; Felemenkçe veya İngilizce'],
            ['Sigorta sorusu', 'Yazılı cevap alabilmek', 'Tedavi planı ve kalem kalem maliyet'],
            ['Yola çıkış', 'Geçerli kimlik ve sigorta', '150 gün kuralını hatırlatan randevu mesajı'],
            ['Dönüş', 'Kontrolü kimin yapacağını bilmek', 'İşlem özeti, ilaç listesi ve kontrol takvimi'],
          ],
        },
      },
      {
        id: 'sigorta',
        title: 'Hollanda sigortası Türkiye’deki tedaviyi öder mi?',
        intro: 'Buna klinik “evet” diyemez. Bilinenler şunlar:',
        bullets: [
          'AB’nin planlı tedavi hakkı başka bir AB ülkesindeki tedavi içindir; Türkiye AB üyesi değildir.',
          'Ödeme kararı hastanın sigortasınındır ve tedaviden önce sorulmalıdır.',
          'Sigorta karar vermek için tedavi planı ve maliyet dökümü isteyebilir.',
        ],
        outro: 'Sayfanıza “sigortanız öder” yazmayın. “Sigortanıza soracağınız belgeyi hazırlıyoruz” demek hem doğru hem işe yarar.',
      },
      {
        id: 'dil',
        title: 'Felemenkçe mi, İngilizce mi?',
        items: [
          ['Reklam ve ilk sayfa', 'Ekibiniz Felemenkçe cevap verebiliyorsa Felemenkçe. Veremiyorsa İngilizce başlayın ve bunu baştan söyleyin.'],
          ['Onam ve risk metni', 'Hastanın iyi anladığı dilde olmalı. Otomatik çeviriyi hekim ve çevirmen görmeden göndermeyin.'],
          ['Hollanda’daki Türkler', 'Türkçe rahat konuşan hasta bile belgeyi Hollandalı hekimine gösterecektir. İkinci dilde özet hazırlayın.'],
        ],
        outro: 'Türkiye ile Hollanda arasında kışın iki, yazın bir saat fark var. Bu yüzden aynı gün içinde cevap vermek Amerika’ya göre çok daha kolaydır.',
      },
      {
        id: 'hazirlik',
        title: 'Hollanda’dan hasta kazanmak için ilk dört iş',
        steps: [
          ['Kaydınıza bakın', 'Son altı ayda Hollanda’dan kaç kişi yazdı, kaçı geldi?'],
          ['Tek branş sayfası yazın', 'Hekim, risk, kalış süresi ve dönüş kontrolü aynı sayfada olsun. Genel yapı [sağlık turizmi web sitesi](/saglik-turizmi-web-sitesi) rehberinde.'],
          ['Dönüş bakımını netleştirin', 'Sorun çıkarsa hasta kime, hangi saatte yazacak?'],
          ['Sonra reklam açın', 'Kelime, metin ve ölçüm planı [Hollanda sağlık turizmi reklamları](/hollanda-saglik-turizmi-reklamlari) sayfasında.'],
        ],
      },
    ],
    faq: [
      ['Hollanda’dan Türkiye’ye yılda kaç hasta geliyor?', 'Bunu gösteren güvenilir bir resmî rakam bulamadık. Kesin sayı veren bir metin görürseniz kaynağını sorun.'],
      ['Hollanda ile Almanya’da sağlık turizmi aynı plan ile yürür mü?', 'Hayır. Dil, reklam kuralı ve hastanın baktığı resmî kaynak farklıdır. Almanya için [ayrı bir rehberimiz](/blog/almanyadan-turkiyeye-hasta-nasil-getirilir) var.'],
      ['Hollanda sağlık kurumu Türkiye’deki kliniği denetler mi?', 'Hayır. Hollanda hükümeti, denetim kurumu IGJ’nin yalnız Hollanda’daki işlemlere baktığını yazıyor. Hastaya Türkiye’deki resmî başvuru yolunu siz göstermelisiniz.'],
    ],
    sources: src('tr', 'nltravel', 'nlgov', 'europe'),
    related: { title: 'Bundan sonra', text: 'Hollanda’nın size uygun olup olmadığını [hedef ülke seçimi](/blog/uluslararasi-seo-hedef-ulke-secimi) rehberindeki sorularla kontrol edin.' },
    cta: { title: 'Hollanda sayfanızı birlikte okuyalım', text: 'Mevcut sayfanızın adresini gönderin; hastanın soracağı ama cevabı olmayan soruları işaretleyelim.', button: 'Ön Görüşme Al' },
  },
  en: {
    ...EN,
    serviceName: 'Netherlands health tourism guide',
    title: 'Netherlands Health Tourism: The Patient’s Path to Turkey',
    description: 'Netherlands health tourism guide for clinics: official travel advice, insurance, the 150-day passport rule, aftercare and what to prepare for Dutch patients.',
    h1: 'Netherlands health tourism: what do patients check before travelling to Turkey?',
    lede: 'The Dutch government gives clear warnings to people considering treatment in Turkey. A clinic that knows them is ready for the patient’s questions.',
    answer: {
      title: 'Short answer',
      text: 'Dutch patients can visit for up to 90 days without a visa, and their passport or ID card must be valid for at least 150 days on arrival. Their government tells them to research the clinic and to consult a doctor in the Netherlands first. The clinic’s job is to provide the documents that make both steps easier.',
    },
    sections: [
      {
        id: 'uyari',
        title: 'What does the official Dutch advice say?',
        intro: 'The Dutch Foreign Ministry’s page on Turkey has a separate warning on cosmetic and medical procedures:',
        bullets: [
          'It states that people have died after a procedure.',
          'It asks travellers to check that the chosen institution has a good reputation.',
          'It recommends asking a doctor in the Netherlands for advice first.',
          'It advises good travel insurance, as basic health insurance does not always pay the full cost.',
        ],
        outro: 'If a patient raises this warning, do not become defensive. Send the doctor’s credentials, the risks and your emergency procedure in writing.',
      },
      {
        id: 'yolculuk',
        title: 'The patient’s path and the documents you prepare',
        table: {
          head: ['Step', 'What the patient needs', 'What the clinic provides'],
          rows: [
            ['Research', 'Proof that the institution is real and authorised', 'Authorisation certificate, full address and doctor page'],
            ['Talking to their own doctor', 'A text to show', 'Name, plan and risks of the procedure in Dutch or English'],
            ['Insurance question', 'A written answer', 'Treatment plan and itemised costs'],
            ['Departure', 'Valid ID and insurance', 'An appointment message that mentions the 150-day rule'],
            ['Return', 'To know who does the check-ups', 'Procedure summary, medicine list and check-up schedule'],
          ],
        },
      },
      {
        id: 'sigorta',
        title: 'Does Dutch insurance pay for treatment in Turkey?',
        intro: 'A clinic cannot answer “yes”. This is what is known:',
        bullets: [
          'EU rights to planned treatment apply to care in another EU country; Turkey is not a member.',
          'The decision belongs to the patient’s insurer and should be requested before treatment.',
          'To decide, the insurer may ask for a treatment plan and a cost breakdown.',
        ],
        outro: 'Do not write “your insurance will pay”. “We prepare the documents your insurer asks for” is both accurate and useful.',
      },
      {
        id: 'dil',
        title: 'Dutch or English?',
        items: [
          ['Ads and first page', 'Dutch if your team can reply in Dutch. If not, start in English and say so from the beginning.'],
          ['Consent and risk texts', 'These must be in a language the patient understands well. Do not send machine translation without review by a doctor and a translator.'],
          ['Turkish people in the Netherlands', 'Even patients who are comfortable in Turkish will show documents to their Dutch doctor. Prepare a summary in a second language.'],
        ],
        outro: 'The time difference is two hours in winter and one in summer, so replying on the same day is far easier than with the US.',
      },
      {
        id: 'hazirlik',
        title: 'Four first steps to attract patients from the Netherlands',
        steps: [
          ['Check your records', 'How many people wrote from the Netherlands in the last six months, and how many came?'],
          ['Write one specialty page', 'Put the doctor, risks, length of stay and follow-up on the same page. The general structure is in our [health tourism website](/saglik-turizmi-web-sitesi) guide.'],
          ['Define aftercare', 'Whom does the patient contact if something goes wrong, and at what hours?'],
          ['Then start advertising', 'Keywords, copy and measurement are covered under [health tourism advertising in the Netherlands](/hollanda-saglik-turizmi-reklamlari).'],
        ],
      },
    ],
    faq: [
      ['How many Dutch patients visit Turkey each year?', 'We found no reliable official figure. If a text gives an exact number, ask for its source.'],
      ['Can the same plan be used for the Netherlands and Germany?', 'No. The language, advertising rules and official sources patients read are different. We have a [separate guide](/blog/almanyadan-turkiyeye-hasta-nasil-getirilir) on Germany.'],
      ['Does the Dutch inspectorate supervise clinics in Turkey?', 'No. The Dutch government says its inspectorate, the IGJ, only supervises procedures in the Netherlands. You should show patients the official complaint route in Turkey.'],
    ],
    sources: src('en', 'nltravel', 'nlgov', 'europe'),
    related: { title: 'What comes next', text: 'Use the questions in our [target country](/blog/uluslararasi-seo-hedef-ulke-secimi) guide to check whether the Netherlands suits you.' },
    cta: { title: 'Let us read your page for Dutch patients', text: 'Send us its address, and we will mark the questions it leaves unanswered.', button: 'Request a Consultation' },
  },
};

export const COUNTRY_GUIDES = [USA_GUIDE, NETHERLANDS_GUIDE];
