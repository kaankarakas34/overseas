// Tüp bebek ve göz sayfalarının iki dilde özgün metni; branchPages.mjs üzerinden kullanılır.
// Dayanaklar (24.12.2026'da okundu): Üremeye Yardımcı Tedavi Yönetmeliği (RG 29135) madde 1, 24, 28; RG 33075 madde 8;
// HFEA yurt dışında tedavi; FDA LASIK sayfaları.

const IVF_REG = 'https://www.resmigazete.gov.tr/eskiler/2014/09/20140930-4.htm';
const PROMO_REG = 'https://www.resmigazete.gov.tr/eskiler/2025/11/20251112-2.htm';
const HFEA = 'https://www.hfea.gov.uk/treatments/explore-all-treatments/fertility-treatment-abroad/';
const FDA_LASIK = 'https://www.fda.gov/medical-devices/lasik/what-are-risks-and-how-can-i-find-right-doctor-me';
const FDA_EXPECT = 'https://www.fda.gov/medical-devices/lasik/what-should-i-expect-during-and-after-surgery';
const FDA_NOT = 'https://www.fda.gov/medical-devices/lasik/when-lasik-not-me';

export const IVF_TR = {
  h1: 'Tüp bebek ve IVF klinikleri için sağlık turizmi iletişim stratejisi',
  metaDesc: 'Tüp bebek reklam ajansı ararken önce kural: üremeye yardımcı tedavide reklam yasağı, başarı oranı paylaşımı, web sitesi, mahremiyet ve hasta soruları.',
  overview: 'Tüp bebekte iletişim diğer branşlardan farklıdır: tedavinin kendi yönetmeliği vardır ve reklamı ayrıca sınırlar. Bu yüzden kampanyadan değil, neyi yayımlayabileceğinizi netleştirmekten başlarız.',
  faq: [
    { q: 'Başarı oranımızı sitede yazabilir miyiz?', a: 'Bakanlık izni olmadan yazmayın. Üremeye yardımcı tedavi yönetmeliği, istatistiki bilgilerin bilimsel yayın organları dışında izinsiz yayımlanmasını ve abartılı başarı oranı bildirimini yasaklıyor.' },
    { q: 'Tüp bebek başvurusunda ilk formda ne sorulmalı?', a: 'Ad, ülke, dil ve iletişim izni yeterlidir. Teşhis, önceki denemeler ve test sonuçları çok özel bilgilerdir; bunlar sonra, ayrı izinle ve hekimin görebileceği güvenli bir yoldan alınır.' },
    { q: 'Hasta hikâyesi paylaşabilir miyiz?', a: 'Hukuk danışmanınız onaylamadan paylaşmayın. Hem tüp bebek yönetmeliğinin reklam yasağı hem de hastanın mahremiyeti söz konusudur. İzin alınmış olması tek başına yeterli değildir.' },
  ],
  cta: 'IVF iletişiminizi birlikte gözden geçirelim',
  sections: [
    {
      id: 'tup-bebekte-reklam-kurali',
      kicker: 'Önce kural',
      title: 'Tüp bebek merkezi reklam verebilir mi?',
      text: [
        'Hukuki görüş almadan vermeyin. Üremeye yardımcı tedavi yönetmeliğinin 24. maddesi, bu uygulamalar için bilgilendirme amacıyla bile olsa basın ve iletişim araçlarıyla reklam yapılmasını yasaklıyor.',
        'Öte yandan 2025 tarihli tanıtım yönetmeliği, yetki belgesi olan tesislere yurt dışına yönelik sponsorlu tanıtım imkânı veriyor. İki kuralın tüp bebekte birlikte nasıl uygulanacağını biz yorumlamayız; yazılı görüşü hukuk danışmanınızdan veya Sağlık Bakanlığı’ndan isteriz. Bir tüp bebek reklam ajansı bunu size ilk görüşmede söylemelidir.',
      ],
      sources: [['Resmî Gazete 29135, madde 24: bilgilendirme ve tanıtım', IVF_REG], ['Resmî Gazete 33075, madde 8: yurt dışına yönelik tanıtım', PROMO_REG]],
    },
    {
      id: 'ivf-ne-yayimlanir',
      kicker: 'İçerik',
      title: 'IVF pazarlama ajansı hangi işi yapabilir?',
      text: ['Reklam sorusu netleşene kadar yapılacak iş vardır: doğru, sade ve kolay bulunan bir kurum sitesi. Yine de her metni yayından önce mesul müdür ve hukuk danışmanı onaylamalıdır.'],
      table: {
        head: ['Konu', 'Yaklaşımımız', 'Onay'],
        rows: [
          ['Kurum ve ekip bilgisi', 'Ruhsat, hekim, dil ve iletişim bilgisi açık yazılır', 'Mesul müdür'],
          ['Tedavinin nasıl ilerlediği', 'Aşamalar ve kaç kez gelmek gerektiği vaat olmadan anlatılır', 'Hekim'],
          ['Başarı oranı', 'Bakanlık izni yoksa kullanılmaz', 'Hukuk danışmanı ve Bakanlık'],
          ['Ücretli reklam', 'Yazılı hukuki görüş olmadan başlatılmaz', 'Hukuk danışmanı'],
        ],
      },
    },
    {
      id: 'ivf-hasta-sorulari',
      kicker: 'Hasta ne soruyor?',
      title: 'Yurt dışındaki çift kliniğe ne sorar?',
      text: [
        'İngiltere’nin üreme tedavisi kurumu HFEA, hastalarına şunları sormalarını öneriyor: Klinik hangi kurallara bağlı? Tedavinin hangi aşamasında, kaç kez gelmem gerekecek? Yazılı ve ücretli bir tedavi planı verilecek mi? Çoğul gebelik oranı ne ve nasıl azaltılıyor? Kayıtlarımın kopyasını alabilir miyim?',
        'HFEA yüksek başarı oranlarına da temkinli bakılmasını istiyor; oran yalnız genç hastaları veya doğum yerine gebeliği gösteriyor olabilir. Türkiye’deki yönetmelik tedaviyi evli çiftler için düzenliyor. Bunu baştan yazmak, uygun olmayan kişilerin boşuna umutlanmasını önler.',
      ],
      sources: [['HFEA: yurt dışında üreme tedavisi (İngilizce)', HFEA]],
    },
    {
      id: 'ivf-site-sayfalari',
      kicker: 'Web sitesi',
      title: 'Tüp bebek merkezinin sitesinde hangi sayfalar olmalı?',
      text: ['Yurt dışındaki çift çoğu soruyu mesaj atmadan önce sitede arar. Aşağıdaki altı sayfa, reklam olmadan da işinize yarar. Her birini her hizmet dilinde ayrı hazırlayın.'],
      table: {
        head: ['Sayfa', 'Cevaplayacağı soru', 'Dikkat edilecek nokta'],
        rows: [
          ['Kurum ve yetki', 'Bu merkez izinli mi, tedaviyi kim yapıyor?', 'Ruhsat, yetki belgesi ve hekim adları güncel olmalı'],
          ['Kimler başvurabilir?', 'Bizim durumumuz Türkiye’de uygun mu?', 'Evlilik ve donör kuralı açık yazılmalı'],
          ['Süreç ve geliş planı', 'Kaç kez, kaç gün gelmeliyiz?', 'Kesin gün yerine hekimin belirleyeceği aralık verilmeli'],
          ['Ücret planı', 'Teklife ne dahil, ne değil?', 'İlaç, tetkik, ek işlem ve iptal koşulu ayrı satırda olmalı'],
          ['Belgeler ve kayıtlar', 'Eski sonuçlarımı nasıl gönderirim, kopya alabilir miyim?', 'Güvenli yükleme yolu ve saklama süresi yazılmalı'],
          ['İletişim', 'Hangi dilde, kaç saatte cevap alırım?', 'Tıbbi soruyu kimin cevapladığı belli olmalı'],
        ],
      },
    },
    {
      id: 'ivf-mahremiyet',
      kicker: 'Mahremiyet',
      title: 'Fertilite kliniği başvuruyu nasıl karşılamalı?',
      text: ['Bu başvurular çoğu zaman uzun bir sürecin ve hayal kırıklıklarının ardından gelir. Hızlı satış dili burada zarar verir.'],
      steps: [
        ['Sakin ilk yanıt', 'Kişiye adıyla ve dilinde yanıt verilir. Tedavi önerilmez, sonuç vaat edilmez.'],
        ['Ayrı izin, dar erişim', 'Sağlık bilgisi için ayrı izin alınır. [CRM](/hizmetler/saglik-turizmi-crm-yazilimi) kaydını yalnız ilgili ekip görür.'],
        ['Hekim görüşmesi', 'Uygunluğu hekim değerlendirir. Kişi vazgeçerse ısrar mesajı gönderilmez.'],
      ],
    },
    {
      id: 'ivf-seo-geo',
      kicker: 'Görünürlük',
      title: 'Tüp bebek SEO ve IVF GEO nasıl ele alınır?',
      text: [
        'Tüp bebek SEO çalışmasında amaç talep yaratmak değil, zaten kurumunuzu veya süreci arayan kişinin doğru bilgiye ulaşmasıdır. Sayfalar kaynak gösterir, hekim kontrol tarihi taşır ve vaat içermez. IVF GEO tarafında yapay zekâ araçlarının kurum adını, ruhsatını ve hizmet dilini doğru aktarıp aktarmadığına bakarız.',
        'Fertilite sağlık turizmi içeriğinin sınırını yine hukuki görüş belirler. Ülke seçmeden önce evlilik ve donör kuralını [tüp bebek hedef ülke araştırması](/blog/tup-bebek-hedef-ulke-arastirmasi) rehberinde okuyun. Yöntem için [sağlık turizmi SEO](/saglik-turizmi-seo) ve [GEO](/saglik-turizmi-geo), genel kurallar için [reklam mevzuatı](/blog/saglik-turizmi-reklam-mevzuati-2026) sayfasına bakın. Birden çok branşınız varsa [sağlık reklam ajansı](/saglik-reklam-ajansi) sayfasından başlayın.',
      ],
    },
  ],
};

export const IVF_EN = {
  h1: 'Communication strategy for IVF and fertility clinics',
  metaDesc: 'IVF marketing in Türkiye starts with the rules: the advertising ban for assisted reproduction, success rates, website content, privacy and patient questions.',
  overview: 'Fertility communication differs from other specialties: assisted reproduction has its own regulation in Türkiye, with an extra limit on advertising. We begin by clarifying what you may publish, not with a campaign.',
  faq: [
    { q: 'Can we publish our success rate?', a: 'Not without permission from the Ministry of Health. The regulation prohibits publishing statistics outside scientific publications without permission, as well as exaggerated success claims.' },
    { q: 'What should the first inquiry form ask?', a: 'Name, country, language and permission to contact are enough. Diagnosis, earlier attempts and test results are highly private; collect them later with separate consent through a secure channel for the physician.' },
    { q: 'Can we share patient stories?', a: 'Not before your legal adviser approves. Both the advertising ban and the patient’s privacy are involved, and consent alone is not enough.' },
  ],
  cta: 'Review your IVF communication with us',
  sections: [
    {
      id: 'tup-bebekte-reklam-kurali',
      kicker: 'Rules first',
      title: 'Can an IVF centre in Türkiye advertise?',
      text: [
        'Do not start without legal advice. Article 24 of the Turkish regulation on assisted reproduction prohibits advertising these treatments through the press and other media, even for information.',
        'The 2025 promotion regulation, on the other hand, allows authorised health tourism facilities to run sponsored promotion aimed abroad. We do not interpret how the two apply together to IVF; we ask for a written opinion from your legal adviser or the Ministry of Health. An IVF marketing agency should tell you this at the first meeting.',
      ],
      sources: [['Official Gazette 29135, article 24 (in Turkish)', IVF_REG], ['Official Gazette 33075, article 8 (in Turkish)', PROMO_REG]],
    },
    {
      id: 'ivf-ne-yayimlanir',
      kicker: 'Content',
      title: 'What work can an IVF marketing agency do?',
      text: ['While the advertising question is open, there is still work to do: an accurate, simple website that is easy to find. The responsible manager and legal adviser should approve every text before publication.'],
      table: {
        head: ['Topic', 'Our approach', 'Approval'],
        rows: [
          ['Clinic and team', 'Licence, physicians, languages and contact details stated clearly', 'Responsible manager'],
          ['How treatment progresses', 'Stages and number of visits, without promises', 'Physician'],
          ['Success rate', 'Not used without Ministry permission', 'Legal adviser and Ministry'],
          ['Paid advertising', 'Not started without a written legal opinion', 'Legal adviser'],
        ],
      },
    },
    {
      id: 'ivf-hasta-sorulari',
      kicker: 'Patient questions',
      title: 'What do couples abroad ask a clinic?',
      text: [
        'The UK fertility regulator, the HFEA, suggests asking: Which rules does the clinic follow? At which stages, and how often, must I travel? Will I receive a costed treatment plan? What is the multiple birth rate, and how is it reduced? Can I have a copy of my records?',
        'The HFEA also advises caution with very high success rates, which may cover only younger patients or count pregnancies rather than births. The Turkish regulation covers treatment for married couples. Saying so early avoids false hope for people who are not eligible.',
      ],
      sources: [['HFEA: fertility treatment abroad', HFEA]],
    },
    {
      id: 'ivf-site-sayfalari',
      kicker: 'Website',
      title: 'Which pages does an IVF clinic website need?',
      text: ['Couples abroad look for most answers on the website before they write. These six pages are useful even without advertising. Prepare each one separately in every language you serve.'],
      table: {
        head: ['Page', 'Question it answers', 'What to watch'],
        rows: [
          ['Clinic and authorisation', 'Is this centre licensed, and who treats us?', 'Keep the licence, authorisation and physician names current'],
          ['Who can apply?', 'Is treatment in Türkiye possible for us?', 'State the marriage and donor rules clearly'],
          ['Process and travel plan', 'How often and for how long must we come?', 'Give a range set by the physician, not a fixed date'],
          ['Cost plan', 'What does the quote include and exclude?', 'List medicine, tests, extra procedures and cancellation separately'],
          ['Documents and records', 'How do we send earlier results, and can we get copies?', 'Describe the secure upload route and storage period'],
          ['Contact', 'In which language and how soon will we get a reply?', 'Say who answers medical questions'],
        ],
      },
    },
    {
      id: 'ivf-mahremiyet',
      kicker: 'Privacy',
      title: 'How should a fertility clinic receive an inquiry?',
      text: ['These inquiries often follow a long process and several disappointments. Fast sales language does harm here.'],
      steps: [
        ['A calm first reply', 'Address the person by name and in their language. Do not recommend treatment or promise a result.'],
        ['Separate consent, limited access', 'Ask separately for health information. Only the responsible team sees the [CRM](/hizmetler/saglik-turizmi-crm-yazilimi) record.'],
        ['Physician consultation', 'The physician assesses suitability. If the person steps back, no pressing messages follow.'],
      ],
    },
    {
      id: 'ivf-seo-geo',
      kicker: 'Visibility',
      title: 'How do we approach SEO and GEO for IVF?',
      text: [
        'The aim of SEO here is not to create demand, but to help people already looking for your clinic or the process find correct information. Pages cite sources, carry a physician review date and make no promises. For GEO, we check whether AI tools state the clinic’s name, licence and languages correctly.',
        'The legal opinion also sets the limits of this content. Before choosing a country, read about the marriage and donor rules in [target country research for IVF clinics](/blog/tup-bebek-hedef-ulke-arastirmasi). For the method, see [health tourism SEO](/saglik-turizmi-seo) and [GEO](/saglik-turizmi-geo); for general rules, read [advertising regulation](/blog/saglik-turizmi-reklam-mevzuati-2026). If you have several specialties, begin with [healthcare advertising](/saglik-reklam-ajansi).',
      ],
    },
  ],
};

export const EYE_TR = {
  h1: 'Göz klinikleri için sağlık turizmi dijital iletişim',
  metaDesc: 'Göz kliniği reklam ajansı: lazer, akıllı lens ve katarakt sayfalarının farkı, uygun olmayan hastayı baştan anlatmak, reklam dili, SEO, GEO ve başvuru takibi.',
  overview: 'Göz ameliyatında yanlış beklenti, eksik tanıtımdan daha pahalıya mal olur. Hastaya “gözlükten kurtulun” demek yerine kimin uygun olduğunu ve hangi riskler bulunduğunu anlatan bir iletişim kurarız.',
  faq: [
    { q: 'Hangi ülkeye reklam vermeliyiz?', a: 'Önce göz hekiminizin ve hasta ekibinizin hangi dilde görüşebildiğine bakın. Ardından o dilin konuşulduğu ülkede tedavinin aranıp aranmadığını kontrol ederiz. Hazır bir “en iyi ülke” listesi vermiyoruz.' },
    { q: 'Online ön değerlendirme yapılabilir mi?', a: 'Hastanın reçetesi ve eski ölçümleri ön fikir verebilir. Uygunluk kararı yüz yüze ölçüm ve muayeneden sonra hekime aittir. Hastaya, muayenede ameliyat önerilmeyebileceğini yola çıkmadan yazın.' },
    { q: 'Paket fiyat reklamı doğru mu?', a: 'Önermiyoruz. FDA, hastaları göz ameliyatında paket fırsatlara ve para iadeli görme vaatlerine karşı uyarıyor. Ücretin neyi kapsadığını yazılı planda anlatmak daha sağlamdır.' },
  ],
  cta: 'Göz kliniğiniz için plan isteyin',
  sections: [
    {
      id: 'goz-klinigi-reklam-ajansi-ne-yapar',
      kicker: 'Kısa cevap',
      title: 'Göz kliniği reklam ajansı ne yapar?',
      text: [
        'Göz kliniği reklam ajansı, lazer, lens ve katarakt gibi farklı ihtiyaçları ayırır, her biri için doğru sayfayı ve kanalı hazırlar, gelen kişinin muayeneye uygun olup olmadığını takip eder.',
        'Göz sağlık turizmi için ücretli tanıtım, [yetki belgesi](/saglik-turizmi-yetki-belgesi) olan tesisler adına ve yurt dışına yönelik yapılır. Bütçe düzenini [sağlık turizmi reklam yönetimi](/hizmetler/performans-pazarlama) sayfasında anlattık. Yabancı hasta kabulüne yeni başlıyorsanız önce [medikal turizm sürecini](/saglik-turizmi/medikal) ve kliniğinize uyan [sağlık turizmi çeşidini](/saglik-turizmi/cesitleri) okuyun.',
      ],
    },
    {
      id: 'uc-ayri-hasta',
      kicker: 'Hasta grupları',
      title: 'Lazer, akıllı lens ve katarakt neden aynı sayfada anlatılmamalı?',
      text: ['Çünkü üç ayrı kişi arıyor. Tek “göz ameliyatı” sayfası hiçbirinin sorusunu tam cevaplamaz. Aşağıdaki ayrımı başlangıç için kullanırız; tıbbi içeriği göz hekiminiz yazar veya onaylar.'],
      table: {
        head: ['Sayfa', 'Kişinin asıl sorusu', 'Sayfada mutlaka olmalı'],
        rows: [
          ['Lazer', 'Benim gözüm uygun mu?', 'Uygun olmama nedenleri ve muayene adımları'],
          ['Akıllı lens', 'Gözlüğü tamamen bırakır mıyım?', 'Bırakmayabileceği ve lens türlerinin farkı'],
          ['Katarakt', 'Ameliyat ne zaman gerekli, kim takip edecek?', 'Kontrol takvimi ve eve dönünce izleyecek hekim'],
        ],
      },
    },
    {
      id: 'uygun-olmayan-hasta',
      kicker: 'Uygunluk',
      title: 'Sayfada kimin uygun olmayabileceğini yazmak hasta kaybettirir mi?',
      text: [
        'Uygun olmayan başvuruyu azaltır, ki istenen de budur. ABD Gıda ve İlaç Dairesi (FDA) lazer için uygun olmayabilecek kişileri açıkça sayıyor: son bir yılda gözlük numarası değişenler, hamile veya emziren kişiler, yara iyileşmesini etkileyen hastalığı ya da ilacı olanlar.',
        'FDA ayrıca bazı hastaların ameliyattan sonra gözlük kullanmaya devam edebildiğini, gece ışık saçılması ve kalıcı olabilen göz kuruluğu yaşayabildiğini yazıyor. Bunları ameliyattan önce sizin sitenizde okuyan hasta, muayeneye daha gerçekçi gelir.',
      ],
      sources: [['FDA: LASIK kimler için uygun olmayabilir? (İngilizce)', FDA_NOT], ['FDA: LASIK riskleri ve hekim seçimi (İngilizce)', FDA_LASIK]],
    },
    {
      id: 'goz-gelis-plani',
      kicker: 'Geliş planı',
      title: 'Yurt dışından gelen göz hastasına yola çıkmadan ne söylenmeli?',
      text: [
        'Lens kullanan hasta, lensini çıkarmadan gelirse ölçüm yanlış çıkabilir ve yolculuk boşa gidebilir. FDA ilk ölçümden önce yumuşak lens için iki hafta, torik yumuşak ve gaz geçirgen lens için en az üç hafta ara verilmesini yazıyor. Son kararı ve sert lens süresini göz hekiminiz belirler.',
        'FDA ameliyattan sonraki ilk kontrolün 24–48 saat içinde yapılmasını, takibin de en az altı ay sürmesini öneriyor. Dönüş biletini ilk kontrolden önceye almayın; sonraki kontrolleri kimin yapacağını yola çıkmadan yazılı verin.',
      ],
      steps: [
        ['Randevu verilmeden', 'Lens türü, gözlük numarasındaki değişim ve eski ölçümler sorulur.'],
        ['Bilet alınmadan', 'Lense ne zaman ara verileceği ve muayenede ameliyat önerilmeyebileceği yazılı bildirilir.'],
        ['Dönmeden', 'İlk kontrol yapılır, damla ve ilaç kullanımı hastanın dilinde verilir.'],
        ['Evdeyken', 'Kontrol tarihleri [CRM](/hizmetler/saglik-turizmi-crm-yazilimi) üzerinden hatırlatılır, şikâyet hekime iletilir.'],
      ],
      sources: [['FDA: LASIK öncesinde ve sonrasında ne beklenir? (İngilizce)', FDA_EXPECT]],
    },
    {
      id: 'goz-reklam-dili',
      kicker: 'Reklam dili',
      title: 'Göz ameliyatı reklamında ne söylenmemeli?',
      text: ['Kesin görme sonucu, ağrısızlık garantisi ve “ya görürsünüz ya paranız iade” gibi sözler. FDA hastalara tıpta garanti olmadığını ve yalnız fiyata bakarak karar vermemelerini söylüyor. Cihaz adını öne çıkaran reklam da hekimi ve muayeneyi gölgede bırakır.'],
      steps: [
        ['Reklam', 'Muayene ve hekim öne çıkar; sonuç vaat edilmez.'],
        ['Açılış sayfası', 'Uygunluk, risk ve kontrol takvimi ilk ekranlarda yer alır. [Web sitesi ve açılış sayfası](/hizmetler/web-sitesi-landing-page) düzenimiz buna göre kurulur.'],
        ['Muayene', 'Hekim ameliyat önermezse kişi için bir sonraki adım hazırdır. Bu sonuç da rapora yazılır.'],
      ],
    },
    {
      id: 'goz-seo-geo',
      kicker: 'SEO ve GEO',
      title: 'Göz kliniği SEO ve GEO çalışması nereden başlar?',
      text: [
        'Göz kliniği dijital pazarlama planında önce hekimin en çok duyduğu yirmi soruyu toplarız. Göz kliniği SEO sayfaları bu soruları hedef dilde cevaplar; Almanca sayfa Türkçeden çevrilmez, Almanya’daki arama diliyle yazılır. [Almanya sayfamızda](/almanya-saglik-turizmi-reklamlari) pazarın farklarını bulabilirsiniz.',
        'Göz kliniği GEO için aynı bilgiyi kısa ve kaynaklı veririz: hekim kim, hangi ölçümler yapılıyor, kimler uygun değil? Ayrıntılar [SEO](/saglik-turizmi-seo) ve [GEO](/saglik-turizmi-geo) sayfalarında. Sonucu tıklamayla değil, muayeneye gelen ve hekimin uygun bulduğu kişi sayısıyla ölçeriz.',
      ],
    },
  ],
};

export const EYE_EN = {
  h1: 'Digital marketing for eye clinics in health tourism',
  metaDesc: 'Eye clinic advertising: separate pages for laser, lenses and cataract, explaining who may not be suitable, ad wording, SEO, GEO and inquiry tracking.',
  overview: 'In eye surgery, a wrong expectation costs more than a missing ad. Instead of promising “life without glasses”, we help you explain who may be suitable and what the risks are.',
  faq: [
    { q: 'Which country should we advertise in?', a: 'Start with the languages your eye surgeon and patient team speak. We then check whether people search for the treatment where that language is spoken. We do not offer a ready-made list of best countries.' },
    { q: 'Can suitability be assessed online?', a: 'A prescription and earlier measurements may give a first idea. The physician decides after measurements and an examination in person. Tell patients before they travel that surgery may not be recommended.' },
    { q: 'Should we advertise package prices?', a: 'We advise against it. The FDA warns patients about package deals and money-back vision promises. Explaining what the fee covers in a written plan is sounder.' },
  ],
  cta: 'Request a plan for your eye clinic',
  sections: [
    {
      id: 'goz-klinigi-reklam-ajansi-ne-yapar',
      kicker: 'Short answer',
      title: 'What does an eye clinic advertising agency do?',
      text: [
        'It separates needs such as laser, lens and cataract surgery, prepares the right page and channel for each, and tracks whether people who inquire are suitable for an examination.',
        'Paid promotion is run abroad on behalf of facilities in Türkiye with a [health tourism authorisation](/saglik-turizmi-yetki-belgesi). We explain budgets on the [advertising management](/hizmetler/performans-pazarlama) page. If receiving foreign patients is new to you, start with [how medical tourism works](/saglik-turizmi/medikal) and the [types of health tourism](/saglik-turizmi/cesitleri).',
      ],
    },
    {
      id: 'uc-ayri-hasta',
      kicker: 'Patient groups',
      title: 'Why should laser, premium lenses and cataract have separate pages?',
      text: ['Because three different people are searching. One “eye surgery” page answers none of them fully. We use the split below as a start; your eye surgeon writes or approves the medical content.'],
      table: {
        head: ['Page', 'The person’s real question', 'What the page must include'],
        rows: [
          ['Laser', 'Are my eyes suitable?', 'Reasons for not being suitable and the examination steps'],
          ['Premium lens', 'Will I stop wearing glasses completely?', 'That this may not happen, and how lens types differ'],
          ['Cataract', 'When is surgery needed, and who will follow up?', 'Check-up schedule and the doctor at home'],
        ],
      },
    },
    {
      id: 'uygun-olmayan-hasta',
      kicker: 'Suitability',
      title: 'Does saying who may not be suitable cost you patients?',
      text: [
        'It reduces unsuitable inquiries, which is the point. The US Food and Drug Administration (FDA) lists people who may not be good candidates for laser surgery, including those whose prescription changed in the past year, who are pregnant or breastfeeding, or who have a condition or medicine that affects healing.',
        'The FDA also says some patients still need glasses after surgery and may have glare at night or dry eyes that can be permanent. A patient who reads this on your website first arrives with more realistic expectations.',
      ],
      sources: [['FDA: when is LASIK not for me?', FDA_NOT], ['FDA: LASIK risks and choosing a doctor', FDA_LASIK]],
    },
    {
      id: 'goz-gelis-plani',
      kicker: 'Travel plan',
      title: 'What should an eye patient know before travelling?',
      text: [
        'If a patient arrives still wearing contact lenses, the measurements can be wrong and the trip wasted. The FDA advises stopping soft lenses for two weeks, and toric soft or gas permeable lenses for at least three weeks, before the first evaluation. Your eye surgeon makes the final decision and sets the time for hard lenses.',
        'The FDA recommends a first check within 24 to 48 hours after surgery and follow-up for at least six months. Do not book the return flight before the first check, and tell the patient in writing who will do the later ones.',
      ],
      steps: [
        ['Before the appointment', 'Ask about lens type, changes in prescription and earlier measurements.'],
        ['Before the ticket', 'Explain in writing when to stop wearing lenses and that surgery may not be recommended.'],
        ['Before the return', 'Do the first check and give instructions for drops and medicine in the patient’s language.'],
        ['Back home', 'The [CRM](/hizmetler/saglik-turizmi-crm-yazilimi) sends check-up reminders, and complaints go to the physician.'],
      ],
      sources: [['FDA: what to expect before, during and after LASIK', FDA_EXPECT]],
    },
    {
      id: 'goz-reklam-dili',
      kicker: 'Ad wording',
      title: 'What should eye surgery ads not say?',
      text: ['Avoid guaranteed vision, guaranteed painlessness and “perfect sight or your money back”. The FDA tells patients there are no guarantees in medicine and that they should not decide on cost alone. Ads led by a device name also push the surgeon and examination into the background.'],
      steps: [
        ['Ad', 'The examination and surgeon come first; no result is promised.'],
        ['Landing page', 'Suitability, risks and check-ups appear early. We build the [website and landing page](/hizmetler/web-sitesi-landing-page) around them.'],
        ['Examination', 'If the surgeon does not recommend surgery, the next step is ready. That outcome is reported too.'],
      ],
    },
    {
      id: 'goz-seo-geo',
      kicker: 'SEO and GEO',
      title: 'Where does SEO and GEO work for an eye clinic begin?',
      text: [
        'We first collect the twenty questions your surgeon hears most. SEO pages answer them in the target language; a German page is written in the words people in Germany use, not translated from Turkish. Our [Germany page](/almanya-saglik-turizmi-reklamlari) explains how that market differs.',
        'For GEO, we give the same facts briefly and with sources: who the surgeon is, which measurements are taken and who is not suitable. See [SEO](/saglik-turizmi-seo) and [GEO](/saglik-turizmi-geo). We measure people examined and accepted by the surgeon, not clicks.',
      ],
    },
  ],
};
