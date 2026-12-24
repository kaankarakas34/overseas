// Tüp bebek, göz ve ortopedi sayfalarının iki dilde özgün metni; branchPages.mjs üzerinden kullanılır.
// Dayanaklar (24.12.2026'da okundu): Üremeye Yardımcı Tedavi Yönetmeliği (RG 29135) madde 1, 24, 28; RG 33075 madde 8;
// HFEA yurt dışında tedavi; FDA LASIK sayfaları; MedlinePlus diz protezi; CDC medikal turizm.

const IVF_REG = 'https://www.resmigazete.gov.tr/eskiler/2014/09/20140930-4.htm';
const PROMO_REG = 'https://www.resmigazete.gov.tr/eskiler/2025/11/20251112-2.htm';
const HFEA = 'https://www.hfea.gov.uk/treatments/explore-all-treatments/fertility-treatment-abroad/';
const FDA_LASIK = 'https://www.fda.gov/medical-devices/lasik/what-are-risks-and-how-can-i-find-right-doctor-me';
const FDA_NOT = 'https://www.fda.gov/medical-devices/lasik/when-lasik-not-me';
const KNEE = 'https://medlineplus.gov/ency/article/002974.htm';
const CDC = 'https://wwwnc.cdc.gov/travel/page/medical-tourism';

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
        'Fertilite sağlık turizmi içeriğinin sınırını yine hukuki görüş belirler. Yöntem için [sağlık turizmi SEO](/saglik-turizmi-seo) ve [GEO](/saglik-turizmi-geo), genel kurallar için [reklam mevzuatı](/blog/saglik-turizmi-reklam-mevzuati-2026) sayfasına bakın. Birden çok branşınız varsa [sağlık reklam ajansı](/saglik-reklam-ajansi) sayfasından başlayın.',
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
        'The legal opinion also sets the limits of this content. For the method, see [health tourism SEO](/saglik-turizmi-seo) and [GEO](/saglik-turizmi-geo); for general rules, read [advertising regulation](/blog/saglik-turizmi-reklam-mevzuati-2026). If you have several specialties, begin with [healthcare advertising](/saglik-reklam-ajansi).',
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
        'Göz sağlık turizmi için ücretli tanıtım, [yetki belgesi](/saglik-turizmi-yetki-belgesi) olan tesisler adına ve yurt dışına yönelik yapılır. Bütçe düzenini [sağlık turizmi reklam yönetimi](/hizmetler/performans-pazarlama) sayfasında anlattık.',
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
        'Paid promotion is run abroad on behalf of facilities in Türkiye with a [health tourism authorisation](/saglik-turizmi-yetki-belgesi). We explain budgets on the [advertising management](/hizmetler/performans-pazarlama) page.',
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

export const ORTHO_TR = {
  h1: 'Ortopedi klinikleri için sağlık turizmi ve dijital pazarlama',
  metaDesc: 'Ortopedi reklam ajansı: protez, omurga ve spor cerrahisi için ayrı sayfa, refakatçi ve rehabilitasyon planı, MR paylaşımı, SEO, GEO ve CRM takibi.',
  overview: 'Ortopedi hastası yalnız ameliyatı değil, sonraki haftaları da planlamak zorundadır: yürüteç, uçuş, refakatçi, fizik tedavi. Sayfalarınızı ve başvuru takibinizi bu uzun yola göre kurarız.',
  faq: [
    { q: 'Bekleme süresini reklamda kullanabilir miyiz?', a: 'Güncel ve resmî bir kaynağınız varsa sayfada tarihiyle yazabilirsiniz. Kaynaksız “şu kadar ay bekliyorsunuz” cümlesi kullanmayız; süre bölgeye ve ameliyata göre değişir.' },
    { q: 'Hasta MR görüntüsünü WhatsApp’tan gönderebilir mi?', a: 'Bunu standart yol yapmayın. İlk mesajda görüntü istemeyin; izin alındıktan sonra güvenli bir yükleme yolu gönderin ve dosyayı yalnız tıbbi ekibin açabildiğinden emin olun.' },
    { q: 'Robotik cerrahiyi öne çıkarmalı mıyız?', a: 'Kullanıyorsanız anlatın, ama “daha iyi sonuç” sözü vermeyin. Hangi hastada, neden kullanıldığını cerrahınız açıklasın. Reklamın ana konusu cihaz değil, hastanın süreci olmalıdır.' },
  ],
  cta: 'Ortopedi kliniğiniz için plan isteyin',
  sections: [
    {
      id: 'ortopedi-reklam-ajansi-ne-yapar',
      kicker: 'Kısa cevap',
      title: 'Ortopedi reklam ajansı ne yapar?',
      text: [
        'Ortopedi reklam ajansı, ortopedi kliniğini yurt dışında tedavi seçeneği arayan kişilere tanıtır, ameliyat ve iyileşme bilgisini anlaşılır hâle getirir, başvuruyu ortopedi ekibine düzenli iletir. Kimin ameliyat olacağına ajans değil, cerrah karar verir.',
        'Cerrahınızın kendi adı ve uzmanlığı için yapılacak çalışma ayrıdır; onu [doktor marka yönetimi](/doktor-marka-yonetimi) sayfasında anlattık.',
      ],
    },
    {
      id: 'ortopedi-sayfa-ayrimi',
      kicker: 'Sayfa düzeni',
      title: 'Ortopedi sağlık turizmi için hangi sayfalar gerekir?',
      text: ['Diz protezi düşünen 68 yaşındaki kişiyle bağ yaralanması olan sporcu aynı sayfayı okumaz. Ortopedi kliniği pazarlama planında her gruba kendi sorusundan başlayan bir sayfa veririz.'],
      table: {
        head: ['Grup', 'İlk sorusu', 'Seyahat ayrıntısı'],
        rows: [
          ['Diz ve kalça protezi', 'Ne zaman yardımsız yürürüm?', 'Refakatçi, merdivensiz konaklama, havaalanı desteği'],
          ['Omurga', 'Ameliyatsız seçenek var mı?', 'İkinci görüş ve uzun oturma sorunu'],
          ['Spor yaralanması', 'Spora ne zaman dönerim?', 'Ülkesinde fizyoterapiye devam'],
        ],
      },
    },
    {
      id: 'ortopedi-iyilesme-plani',
      kicker: 'İyileşme',
      title: 'Protez hastasına ameliyattan sonrası nasıl anlatılmalı?',
      text: [
        'Rakam vermeden önce süreci anlatın. ABD Ulusal Tıp Kütüphanesi’nin MedlinePlus sayfasına göre bazı diz protezi hastaları hastaneden sonra eve gitmeden önce kısa süre rehabilitasyon merkezinde kalır ve sonrasında cerrahıyla düzenli kontrole devam eder. Yurt dışından gelen kişi için bu, “kim takip edecek?” sorusunun cevabının baştan verilmesi demektir.',
        'Uçuş da planın parçasıdır. ABD’nin halk sağlığı kurumu CDC, ameliyattan sonra uçmanın kan pıhtısı riskini artırabileceğini yazıyor. Dönüş tarihini satış ekibi değil cerrah belirlemeli, bilet değişikliği olasılığı da teklifte yazmalıdır.',
      ],
      sources: [['MedlinePlus: diz protezi (İngilizce)', KNEE], ['CDC: medikal turizm ve uçuş (İngilizce)', CDC]],
    },
    {
      id: 'ortopedi-basvuru',
      kicker: 'Klinik CRM',
      title: 'Klinik CRM ortopedi başvurusunda neyi göstermeli?',
      text: ['Ortopedide karar yavaştır ve işin içinde çoğu zaman aile de vardır. Başvuru kaydı bu yüzden yalnız telefon numarasından oluşmamalıdır.'],
      steps: [
        ['Kim başvurdu?', 'Hastanın kendisi mi, çocuğu mu? Bilgi paylaşmadan önce hastanın izni kaydedilir.'],
        ['Cerrah ne dedi?', 'Görüntü istendi, değerlendirildi, muayene önerildi veya ameliyat önerilmedi. Her sonuç [CRM](/hizmetler/saglik-turizmi-crm-yazilimi) içinde ayrı aşamadır.'],
        ['Evde kim ilgilenecek?', 'Ülkesindeki hekim, fizyoterapist ve kontrol tarihleri yazılmadan ameliyat günü verilmez.'],
      ],
    },
    {
      id: 'ortopedi-seo-geo',
      kicker: 'Görünürlük',
      title: 'Ortopedi kliniği SEO ve ortopedi GEO için ne yazılmalı?',
      text: [
        'Ortopedi kliniği SEO çalışmasında en değerli sayfalar çoğu zaman ameliyat tanıtımı değil, hazırlık ve iyileşme rehberleridir: evi nasıl hazırlamalı, hangi soruları sormalı, hangi belirtide hekimi aramalı? Bu metinleri cerrah veya fizik tedavi uzmanı kontrol eder ve tarihini yazar.',
        'Ortopedi GEO için cerrahın uzmanlığı, yapılan ameliyatlar ve hastane bilgisi bütün kaynaklarda aynı olmalıdır. Teknik tarafı [web sitesi](/hizmetler/web-sitesi-landing-page), yöntemi [SEO](/saglik-turizmi-seo) ve [GEO](/saglik-turizmi-geo) sayfalarında anlattık. Başarıyı form sayısıyla değil, cerrahın değerlendirdiği dosya ve planlanan muayeneyle ölçeriz.',
      ],
    },
  ],
};

export const ORTHO_EN = {
  h1: 'Health tourism marketing for orthopaedic clinics',
  metaDesc: 'Orthopaedic advertising: separate pages for joint, spine and sports surgery, companion and rehabilitation plans, sharing scans, SEO, GEO and CRM.',
  overview: 'Orthopaedic patients must plan the weeks after surgery as well as the operation: walking aids, flights, a companion and physiotherapy. We build your pages and follow-up around that longer journey.',
  faq: [
    { q: 'Can we mention waiting times in ads?', a: 'With a current official source, you can state them on the page with the date. We do not use unsourced claims about months of waiting, because times vary by region and operation.' },
    { q: 'Can patients send MRI scans by WhatsApp?', a: 'Do not make it the standard route. Do not request scans in the first message; after consent, send a secure upload link and make sure only the medical team can open the file.' },
    { q: 'Should we promote robotic surgery?', a: 'Explain it if you use it, but do not promise better results. Let the surgeon say when and why it is used. The ad should focus on the patient’s journey, not the device.' },
  ],
  cta: 'Request a plan for your orthopaedic clinic',
  sections: [
    {
      id: 'ortopedi-reklam-ajansi-ne-yapar',
      kicker: 'Short answer',
      title: 'What does an orthopaedic advertising agency do?',
      text: [
        'It presents the clinic to people abroad who are looking at treatment options, makes surgery and recovery easy to understand, and passes inquiries to the orthopaedic team in an orderly way. The surgeon, not the agency, decides who has surgery.',
        'Work on the surgeon’s own name and expertise is separate; see [doctor brand management](/doktor-marka-yonetimi).',
      ],
    },
    {
      id: 'ortopedi-sayfa-ayrimi',
      kicker: 'Page structure',
      title: 'Which pages does orthopaedic health tourism need?',
      text: ['A 68-year-old considering a knee replacement and an athlete with a ligament injury do not read the same page. Each group gets a page that begins with its own question.'],
      table: {
        head: ['Group', 'First question', 'Travel detail'],
        rows: [
          ['Knee and hip replacement', 'When will I walk without help?', 'Companion, step-free accommodation, airport assistance'],
          ['Spine', 'Is there an option without surgery?', 'Second opinion and difficulty sitting for long'],
          ['Sports injury', 'When can I return to sport?', 'Continuing physiotherapy at home'],
        ],
      },
    },
    {
      id: 'ortopedi-iyilesme-plani',
      kicker: 'Recovery',
      title: 'How should recovery be explained to joint replacement patients?',
      text: [
        'Explain the process before giving numbers. According to MedlinePlus, from the US National Library of Medicine, some knee replacement patients stay briefly in a rehabilitation centre between hospital and home, then have regular check-ups with their surgeon. For someone from abroad, “who will follow up?” needs an answer from the start.',
        'The flight is part of the plan. The US public health agency CDC says flying after surgery can increase the risk of blood clots. The surgeon, not the sales team, should set the return date, and the offer should mention possible ticket changes.',
      ],
      sources: [['MedlinePlus: knee joint replacement', KNEE], ['CDC: medical tourism and air travel', CDC]],
    },
    {
      id: 'ortopedi-basvuru',
      kicker: 'Clinic CRM',
      title: 'What should the CRM show for an orthopaedic inquiry?',
      text: ['Orthopaedic decisions are slow and often involve the family. The record needs more than a phone number.'],
      steps: [
        ['Who contacted you?', 'The patient or a son or daughter? Record the patient’s permission before sharing information.'],
        ['What did the surgeon say?', 'Scan requested, assessed, examination suggested or surgery not advised: each is a separate [CRM](/hizmetler/saglik-turizmi-crm-yazilimi) stage.'],
        ['Who helps at home?', 'No surgery date is given until the local doctor, physiotherapist and check-up dates are written down.'],
      ],
    },
    {
      id: 'ortopedi-seo-geo',
      kicker: 'Visibility',
      title: 'What should SEO and GEO content for orthopaedics cover?',
      text: [
        'The most useful pages are often guides to preparation and recovery rather than pages promoting an operation: how to prepare the home, what to ask and which symptoms need a call to the doctor. A surgeon or rehabilitation physician checks and dates them.',
        'For GEO, the surgeon’s specialty, operations and hospital details should match across sources. See [website design](/hizmetler/web-sitesi-landing-page), [SEO](/saglik-turizmi-seo) and [GEO](/saglik-turizmi-geo). We measure files assessed by the surgeon and planned examinations, not the number of forms.',
      ],
    },
  ],
};
