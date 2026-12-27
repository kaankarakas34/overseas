// Branş sayfalarının iki dilde özgün metni. Burada kaydı olan branşta ortak tanım kutusu ve ortak maliyet tablosu gösterilmez.
// Kullanan yerler: branchFor (src/i18n/extraBranches.en.ts), BranchDetailPage.tsx ve scripts/prerender.js (Türkçe statik HTML).
// Dayanaklar (24.12.2026'da okundu): GDC yurt dışında diş tedavisi, ISHRS hasta soruları ve tüketici uyarısı,
// CDC medikal turizm, Meta kişisel nitelikler ilkesi, WordStream 2026 (ABD, medyan).

import { FACE_EN, FACE_TR } from './branchPagesFace.mjs';
import { EYE_EN, EYE_TR, IVF_EN, IVF_TR } from './branchPagesMedical.mjs';

const GDC = 'https://www.gdc-uk.org/standards-guidance/information-for-patients-public/going-abroad-for-dental-treatment';
const ISHRS_Q = 'https://ishrs.org/before-you-choose-a-surgeon/';
const ISHRS_ALERT = 'https://ishrs.org/patients/consumer-alert/';
const CDC = 'https://wwwnc.cdc.gov/travel/page/medical-tourism';
const M_ATTR = 'https://transparency.meta.com/policies/ad-standards/objectionable-content/privacy-violations-personal-attributes/';
const WS_GOOGLE = 'https://www.wordstream.com/blog/2026-google-ads-benchmarks';
const WS_META = 'https://www.wordstream.com/blog/facebook-ads-benchmarks-2026';

const DENTAL_TR = {
  h1: 'Diş klinikleri için reklam ajansı ve dental turizm pazarlaması',
  metaDesc: 'Diş kliniği reklam ajansı ne yapar? Yurt dışındaki hastanın sorduğu sorular, röntgenle ön değerlendirme, kanal seçimi ve başvuru maliyeti tek sayfada.',
  overview: 'Yurt dışındaki diş hastası önce şunu öğrenmek ister: Tedaviyi kim yapacak, kaç kez gelmem gerekecek, dönünce sorun çıkarsa ne olacak? Sitenizi, reklamınızı ve başvuru takibinizi bu soruların etrafında kurarız.',
  faq: [
    { q: 'Diş kliniği SEO hizmeti reklamdan ayrı alınabilir mi?', a: 'Evet. SEO çalışmasında tedavi sayfaları, hekim bilgisi ve hedef dildeki sorular ele alınır; reklam bütçesi gerekmez. Yakın dönemde başvuru bekliyorsanız reklamla birlikte planlamak daha uygundur.' },
    { q: 'Röntgen görmeden fiyat vermeli miyiz?', a: 'Kesin plan ve fiyat vermeyin. İngiltere’nin diş hekimliği kurumu GDC, hastaya tedavi planı ve maliyet verilmeden önce bir diş hekiminin değerlendirme yapması gerektiğini söylüyor. İlk yanıtta sürecin nasıl işlediğini ve hangi görüntünün gerektiğini anlatmak yeterlidir.' },
    { q: 'Dental reklam Türkiye’deki hastaya gösterilebilir mi?', a: 'Hayır. Türkiye’deki kişilerde talep oluşturmaya yönelik sağlık reklamı yasaktır. Yetki belgeli klinik, dental reklamı yurt dışına ve Türkçe dışındaki dillerde verebilir.' },
      { q: 'Diş kliniği reklama hangi tedaviyle başlamalı?', a: 'Ekibinizin sık yaptığı, seyahat planı net olan ve hedef dilde anlatabildiğiniz tek bir tedaviyle. Bütün tedavileri aynı anda açmak bütçeyi böler ve hangi sayfanın işe yaradığını gizler.' },
    { q: 'Kendi diş hekimi hesabımdan reklam verebilir miyim?', a: 'Hekimin kişisel hesabı ile sağlık turizmi yetki belgesi olan kliniğin yurt dışı hesabı aynı kurallara bağlı değildir. Önce belgenizi ve hesabın kime ait olduğunu kontrol ederiz.' },
  ],
  cta: 'Diş kliniğiniz için plan isteyin',
  sections: [
    {
      id: 'dis-klinigi-reklam-ajansi-ne-yapar',
      kicker: 'Kısa cevap',
      title: 'Diş kliniği reklam ajansı ne yapar?',
      image: 'dental_case_visual',
      alt: 'Diş hekimi muayenehanede hastaya tablet üzerinden tedavi planını anlatıyor',
      text: [
        'Diş kliniği reklam ajansı, kliniği doğru ülkede arayan kişiye gösterir, sorularını cevaplayan sayfayı hazırlar ve gelen başvuruyu takip eder. Dental turizm pazarlama işinde buna seyahat planı da eklenir: tedavi kaç ziyaret sürer, hasta arada nerede kalır, eve dönünce kimi arar?',
        'Yurt dışına reklam vermek için kliniğin [sağlık turizmi yetki belgesi](/saglik-turizmi-yetki-belgesi) olmalıdır. Belgeniz yoksa reklamdan önce onu konuşuruz.',
        'Yaptığımız işi görmek için [bir diş kliniğinin site ve SEO çalışmasını](/basari-hikayeleri#cevredent) veya [İngiltere’ye yönelik diş kliniği kampanyasını](/basari-hikayeleri#nova-dis) okuyabilirsiniz.',
      ],
    },
    {
      id: 'dis-hastasinin-sorulari',
      kicker: 'Hasta ne soruyor?',
      title: 'Diş hastası yurt dışına çıkmadan önce ne sorar?',
      text: ['GDC, yurt dışında tedavi düşünen hastalara sorulacak soruları tek tek yazıyor. İngiltere’den gelen hasta bu listeyle karşınıza çıkabilir. Cevapları sitenizde hazır tutmak, reklam metninden daha çok işe yarar.'],
      table: {
        head: ['Hastanın sorusu', 'Sayfada olması gereken', 'Bilgiyi veren'],
        rows: [
          ['Tedaviyi kim yapacak?', 'Diş hekiminin adı, eğitimi ve uzmanlığı', 'Hekim'],
          ['Ekip dilimi konuşuyor mu?', 'Konuşulan diller ve çevirmen bilgisi', 'Hasta koordinatörü'],
          ['İş garantili mi, süresi ne?', 'Yazılı garanti koşulları ve istisnaları', 'Klinik yönetimi'],
          ['Sorun çıkarsa uçak ve oteli kim öder?', 'Tekrar ziyaretin masraf kuralı', 'Yönetim ve hukuk danışmanı'],
          ['Şikâyetimi nereye yazarım?', 'Şikâyet yolu ve yanıt süresi', 'Hasta hakları sorumlusu'],
        ],
      },
      sources: [['GDC: yurt dışında diş tedavisi, hastalar için sorular (İngilizce)', GDC]],
    },
    {
      id: 'rontgenle-on-degerlendirme',
      kicker: 'Başvuru süreci',
      title: 'Röntgen ne zaman istenir?',
      text: ['İlk formda değil. Röntgen sağlık verisidir; önce kişiyle iletişim kurulur, sonra açık izinle ve güvenli bir yoldan istenir. İlk formda ad, ülke, dil, ilgilenilen tedavi ve iletişim izni yeterlidir.'],
      steps: [
        ['Kısa form', 'Hasta tedaviyi ve uygun tarih aralığını yazar. Başvuru kaynağıyla birlikte [CRM](/hizmetler/saglik-turizmi-crm-yazilimi) kaydına düşer.'],
        ['Hekim değerlendirmesi', 'İzin alındıktan sonra röntgen istenir. Neyin yapılabileceğine koordinatör değil, diş hekimi karar verir.'],
        ['Yazılı plan', 'Ziyaret sayısı, kalış süresi, kullanılacak malzeme ve ücretin neyi kapsadığı yazılı gider. Son karar muayenede verilir.'],
      ],
    },
    {
      id: 'dental-kanallar',
      kicker: 'Kanal seçimi',
      title: 'Hangi diş tedavisi için hangi kanal?',
      text: [
        'Diş kliniği dijital pazarlama planında kanalı tedavi belirler. İmplant arayan kişi Google’a yazar; gülüş tasarımını düşünen kişi çoğu zaman önce bir video görür. Aşağıdaki ayrım bizim başlangıç önerimizdir, sonuçlara göre değişir.',
        'Diş kliniği SEO çalışmasında her tedaviye ayrı sayfa açar, aynı metni ülke adı değiştirerek çoğaltmayız. Diş kliniği GEO çalışması ise ChatGPT gibi araçların klinik hakkında doğru bilgi bulabilmesi içindir. Ekibinizle başlamak için [diş kliniği SEO ve GEO](/blog/dis-klinigi-seo-ve-geo-stratejisi) rehberine, hizmetimiz için [sağlık turizmi SEO](/saglik-turizmi-seo) ve [sağlık turizmi GEO](/saglik-turizmi-geo) sayfalarına bakın.',
      ],
      table: {
        head: ['Tedavi', 'İlk kanal', 'Sayfanın ana konusu'],
        rows: [
          ['İmplant ve tam ağız', 'Google arama', 'Ziyaret sayısı, malzeme, uygunluk'],
          ['Gülüş tasarımı ve kaplama', 'Meta’da hekim videosu', 'Dişten ne kadar kesildiği, geri dönüşü olmayan adımlar'],
          ['Genel diş tedavisi', 'SEO ve rehber içerik', 'Seyahat bu tedavi için gerçekten gerekli mi?'],
        ],
      },
    },
    {
      id: 'ingilterede-dis-tanitim-gunu',
      kicker: 'İngiltere',
      title: 'İngiltere’de tanıtım günü yapmak isteyen klinik neye dikkat etmeli?',
      text: [
        'GDC, yurt dışındaki kliniklerin İngiltere’de otel gibi yerlerde düzenlediği tanıtım günlerini özellikle ele alıyor. Bu etkinliklerde ağız muayenesi yapmak veya tedavi önermek diş hekimliği sayılabilir ve bunu yalnız GDC’ye kayıtlı kişiler yapabilir.',
        'Bu yüzden etkinliğin tanıtımını hazırlamadan önce içeriğini sorarız. Ülkenin geneli için [İngiltere sağlık turizmi reklamları](/ingiltere-saglik-turizmi-reklamlari) sayfasına, hasta yolculuğu için [İngiltere’de diş hastasına ulaşma](/blog/ingilterede-dis-hastasina-nasil-ulasilir) rehberine bakın. Almanca konuşan hastalar için [Almanya sayfası](/almanya-saglik-turizmi-reklamlari) ayrıdır.',
      ],
    },
    {
      id: 'dental-reklam-maliyeti',
      kicker: 'Bütçe',
      title: 'Dental turizm reklamları için başvuru maliyeti ne kadar?',
      text: [
        'Türkiye’den yurt dışına verilen diş reklamları için herkese açık, bağımsız bir veri bulamadık. ABD’deki diş kliniklerinde ortanca başvuru maliyeti Google aramada 72,97 dolar, Facebook’ta 61,56 dolardır. Bu rakamlar yerel hastaya aittir; ölçek fikri verir, hedef değildir.',
        'Biz kliniğinizde tek başvurunun maliyetine değil, röntgeni değerlendirilen ve randevu veren hastanın maliyetine bakarız.',
      ],
      sources: [['WordStream: 2026 Google Ads verileri (İngilizce)', WS_GOOGLE], ['WordStream: 2026 Facebook reklam verileri (İngilizce)', WS_META]],
    },
  ],
};

const DENTAL_EN = {
  h1: 'Advertising agency for dental clinics and dental tourism',
  metaDesc: 'What a dental advertising agency does: the questions patients abroad ask, when to request X-rays, which channel suits which treatment, and what an inquiry costs.',
  overview: 'Dental patients abroad first want to know who will treat them, how many visits they need and what happens if something goes wrong at home. We build your website, ads and follow-up around those questions.',
  faq: [
    { q: 'Can we take dental SEO without advertising?', a: 'Yes. SEO covers treatment pages, dentist information and questions in the target language, and needs no ad budget. If you expect inquiries soon, planning it together with advertising works better.' },
    { q: 'Should we quote a price before seeing an X-ray?', a: 'Do not give a final plan or price. The UK dental regulator, the GDC, says patients should be assessed by a qualified dentist before they receive a treatment plan and cost estimate. In the first reply, explain how the process works and which images are needed.' },
    { q: 'Which treatment should a dental clinic advertise first?', a: 'One treatment your team performs often, with a clear travel plan, that you can explain in the patient’s language. Launching every treatment at once splits the budget and hides which page works.' },
    { q: 'Can I advertise from my personal dentist account?', a: 'A dentist’s personal account and the international account of a clinic with a health tourism authorisation are not under the same rules in Türkiye. We check the authorisation and the account owner first.' },
  ],
  cta: 'Request a plan for your dental clinic',
  sections: [
    {
      id: 'dis-klinigi-reklam-ajansi-ne-yapar',
      kicker: 'Short answer',
      title: 'What does a dental advertising agency do?',
      image: 'dental_case_visual',
      text: [
        'It shows the clinic to people searching in the right country, prepares a page that answers their questions and tracks each inquiry. Dental tourism adds a travel plan: how many visits, where the patient stays between them and whom to call after going home.',
        'To advertise abroad, a clinic in Türkiye needs a [health tourism authorisation](/saglik-turizmi-yetki-belgesi). If you do not have one, we discuss that before any advertising.',
        'See our work on [a dental clinic’s website and SEO](/basari-hikayeleri#cevredent) and [a dental campaign for the UK](/basari-hikayeleri#nova-dis) (case studies in Turkish).',
      ],
    },
    {
      id: 'dis-hastasinin-sorulari',
      kicker: 'Patient questions',
      title: 'What do dental patients ask before travelling?',
      text: ['The GDC publishes a list of questions for patients considering treatment abroad. Someone from the UK may arrive with that list. Having the answers ready on your website helps more than another advertising line.'],
      table: {
        head: ['Patient’s question', 'What the page should show', 'Who provides it'],
        rows: [
          ['Who will treat me?', 'The dentist’s name, training and specialty', 'Dentist'],
          ['Does the team speak my language?', 'Languages spoken and interpreter details', 'Patient coordinator'],
          ['Is the work guaranteed, and for how long?', 'Written guarantee terms and exclusions', 'Clinic management'],
          ['Who pays for flights and hotel if there is a problem?', 'The cost rule for a return visit', 'Management and legal adviser'],
          ['Where do I send a complaint?', 'The complaints route and reply time', 'Patient rights officer'],
        ],
      },
      sources: [['GDC: going abroad for dental treatment', GDC]],
    },
    {
      id: 'rontgenle-on-degerlendirme',
      kicker: 'Inquiry process',
      title: 'When should you ask for an X-ray?',
      text: ['Not in the first form. An X-ray is health data, so contact the person first, then request it with clear consent and through a secure channel. Name, country, language, treatment of interest and permission to contact are enough to begin.'],
      steps: [
        ['Short form', 'The patient states the treatment and possible dates. The inquiry enters the [CRM](/hizmetler/saglik-turizmi-crm-yazilimi) with its source.'],
        ['Assessment by the dentist', 'X-rays are requested after consent. The dentist, not the coordinator, decides what may be possible.'],
        ['Written plan', 'It states the number of visits, length of stay, materials and what the fee covers. The final decision is made at the examination.'],
      ],
    },
    {
      id: 'dental-kanallar',
      kicker: 'Channels',
      title: 'Which channel suits which dental treatment?',
      text: [
        'The treatment decides the channel. People who need implants type it into Google; people considering a smile makeover often see a video first. The split below is our suggested starting point and changes with results.',
        'For search, each treatment gets its own page instead of one text copied with a different country name. GEO helps tools such as ChatGPT find correct information about the clinic. To start with your own team, read [SEO and GEO for dental clinics](/blog/dis-klinigi-seo-ve-geo-stratejisi). Our services are [health tourism SEO](/saglik-turizmi-seo) and [health tourism GEO](/saglik-turizmi-geo).',
      ],
      table: {
        head: ['Treatment', 'First channel', 'Main topic of the page'],
        rows: [
          ['Implants and full mouth', 'Google Search', 'Visits, materials, suitability'],
          ['Smile makeover and veneers', 'Dentist video on Meta', 'How much tooth is removed and which steps are irreversible'],
          ['General dentistry', 'SEO and guides', 'Is travel really necessary for this treatment?'],
        ],
      },
    },
    {
      id: 'ingilterede-dis-tanitim-gunu',
      kicker: 'United Kingdom',
      title: 'What should a clinic check before holding an event in the UK?',
      text: [
        'The GDC specifically discusses promotional events that overseas clinics hold in UK hotels and other venues. Assessing patients or giving treatment advice there may count as practising dentistry, which only people registered with the GDC may do.',
        'We therefore ask what will happen at the event before promoting it. For the wider market, see [advertising in the UK](/ingiltere-saglik-turizmi-reklamlari); for the patient journey, read [how to reach dental patients in the UK](/blog/ingilterede-dis-hastasina-nasil-ulasilir). German-speaking patients have [a separate page](/almanya-saglik-turizmi-reklamlari).',
      ],
    },
    {
      id: 'dental-reklam-maliyeti',
      kicker: 'Budget',
      title: 'How much does a dental inquiry cost?',
      text: [
        'We found no independent public data for dental ads run abroad from Türkiye. Among dental businesses in the United States, the median cost per lead is $72.97 on Google Search and $61.56 on Facebook. Those are local patients, so use the figures for scale, not as a target.',
        'For your clinic, we look beyond the first inquiry to the cost of a patient whose X-ray was assessed and who booked.',
      ],
      sources: [['WordStream: 2026 Google Ads benchmarks', WS_GOOGLE], ['WordStream: 2026 Facebook Ads benchmarks', WS_META]],
    },
  ],
};

const HAIR_TR = {
  h1: 'Saç ekimi klinikleri için reklam ajansı ve sağlık turizmi stratejisi',
  metaDesc: 'Saç ekimi reklam ajansı seçerken: hastanın hekime sorduğu sorular, reklamda kaçınılacak sözler, fotoğrafla ön değerlendirme ve başvuru takibi.',
  overview: 'Saç ekiminde klinikler birbirine çok benzeyen paketler anlatıyor. Hastanın asıl sorusu ise ameliyatı kimin yapacağı. Reklamı ve sayfaları fiyat yarışına değil, bu sorunun açık cevabına kurarız.',
  faq: [
    { q: 'Saç ekim merkezi dijital pazarlama çalışmasına nereden başlamalı?', a: 'Tek ülke, tek dil ve ameliyatı kimin yaptığını açıkça yazan bir sayfayla. Sonra başvuru takibi kurulur, reklam en son açılır.' },
      { q: 'Saç ekimi SEO hizmeti neleri kapsar?', a: 'Hedef dilde yöntem, iyileşme ve kalış süresi sayfalarını, operasyonu kimin yaptığını anlatan hekim sayfasını ve teknik düzeltmeleri kapsar. Hangi sayfanın önce yazılacağını gelen başvurulardaki sorulara bakarak seçeriz.' },
    { q: 'Reklamda greft sayısı söylemek doğru mu?', a: 'Herkese aynı sayıyı söylemek doğru değildir. Sayı, hekimin değerlendirmesinden sonra kişiye göre belirlenir. Reklamda sayı vaadi yerine değerlendirmenin nasıl yapıldığını anlatmak daha güvenlidir.' },
    { q: 'DHI ve FUE için ayrı kampanya açmalı mıyız?', a: 'Yalnız ikisini de uyguluyorsanız ve hedef ülkede ikisi de aranıyorsa. Yöntemi sayfada hekim karşılaştırır; reklam bir yöntemin diğerinden üstün olduğunu söylemez.' },
    { q: 'Saç ekimi başvuruları neden randevuya dönmüyor?', a: 'En sık baktığımız üç yer şunlar: başvurunun geç yanıtlanması, hekim değerlendirmesinden önce fiyat gönderilmesi ve hastanın dilinde yanıt verilememesi. Önce son başvurularınızı okur, hangisi olduğunu buluruz.' },
  ],
  cta: 'Saç ekimi kliniğiniz için plan isteyin',
  sections: [
    {
      id: 'sac-ekimi-reklam-ajansi-ne-yapar',
      kicker: 'Kısa cevap',
      title: 'Saç ekimi reklam ajansı ne yapar?',
      image: 'aesthetic_case_visual',
      alt: 'Estetik klinik ekibi dijital masada tedavi planı üzerinde çalışıyor',
      text: [
        'Saç ekimi reklam ajansı hedef ülkeyi ve dili seçer, reklamı ve açılış sayfasını hazırlar, başvurunun hekim değerlendirmesine kadar gidip gitmediğini ölçer. İyi bir saç ekimi pazarlama ajansı, günde kaç hastaya hekim ayırabildiğinizi de sorar; bütçe bu sayıyı geçmemelidir.',
        'Saç ekimi sağlık turizmi reklamları, [yetki belgesi](/saglik-turizmi-yetki-belgesi) olan kurumlar için yurt dışına yönelik hazırlanır.',
        'Gerçek bir örnek için [saç ekimi kliniğiyle yürüttüğümüz sosyal medya ve reklam çalışmasına](/basari-hikayeleri#metropolmed) bakın.',
      ],
    },
    {
      id: 'ameliyati-kim-yapacak',
      kicker: 'Güven',
      title: 'Saç ekimi hastasının en önemli sorusu: Ameliyatı kim yapacak?',
      text: ['Uluslararası Saç Restorasyon Cerrahisi Derneği (ISHRS) hastaları, tıbbi yetkisi olmayan kişilerin yaptığı işlemlere karşı uyarıyor ve kliniğe sorulacak soruları yayımlıyor. Yurt dışındaki hasta bu uyarıları okumuş olabilir. Sayfanız bu soruları kaçamak yapmadan cevaplamalı.'],
      table: {
        head: ['ISHRS’nin önerdiği soru', 'Kliniğin göstereceği', 'Zayıf cevap'],
        rows: [
          ['Kim değerlendirecek?', 'Hekimin adı ve eğitimi', '“Uzman ekibimiz”'],
          ['Ameliyatta kim, hangi işi yapacak?', 'Her adımın sorumlusu', '“Hekim gözetiminde”'],
          ['Herkes sigorta kapsamında mı?', 'Mesleki sorumluluk bilgisi', 'Soruyu geçiştirmek'],
          ['Kaç işlem gerekebilir?', 'Kişiye göre değiştiği ve nedeni', '“Tek seansta çözüm”'],
        ],
      },
      sources: [['ISHRS: ameliyattan önce sorulacak sorular (İngilizce)', ISHRS_Q], ['ISHRS: tüketici uyarısı (İngilizce)', ISHRS_ALERT]],
    },
    {
      id: 'reklam-dili',
      kicker: 'Reklam dili',
      title: 'Saç ekimi reklamlarında hangi sözlerden kaçınılmalı?',
      text: [
        '“İzsiz saç ekimi” ve “işlemi tamamen robot yapıyor” sözlerinden. ISHRS iki iddiayı da yanlış ve abartılı buluyor: Hem FUT hem FUE iz bırakır ve bütün işlemi kendi başına yapan bir makine yoktur.',
        'Meta reklamında kişiye doğrudan “Saçınız mı dökülüyor?” diye seslenmek de sorun çıkarabilir; platform, kişinin sağlık durumunu bildiğini ima eden metinlere izin vermez. Sonuç fotoğrafı kullanmadan önce [öncesi-sonrası fotoğraf kurallarına](/blog/doktor-oncesi-sonrasi-fotograf) bakın.',
      ],
      sources: [['Meta: kişisel nitelikler ilkesi (İngilizce)', M_ATTR]],
    },
    {
      id: 'fotografla-degerlendirme',
      kicker: 'Başvuru süreci',
      title: 'Reklamdan ameliyat sonrasına başvuru nasıl ilerler?',
      text: ['Saç ekiminde başvuru çoktur, uygun hasta daha azdır. Bu yüzden ilk elemeyi satış ekibi değil hekim yapmalıdır.'],
      steps: [
        ['Başvuru ve izin', 'Ad, ülke, dil ve iletişim izni alınır. Fotoğraf ikinci adımda, ayrı izinle ve güvenli yoldan istenir.'],
        ['Hekim görüşü', 'Hekim fotoğrafa ve sağlık geçmişine bakar. Uygun olmayan kişiye bunu açıkça söylemek de sürecin parçasıdır.'],
        ['Dönüşten sonra takip', 'Sonuç aylar içinde görünür. Kontrol tarihleri [CRM](/hizmetler/saglik-turizmi-crm-yazilimi) kaydına girer; hasta kime yazacağını bilir.'],
      ],
    },
    {
      id: 'sac-ekimi-kanallar',
      kicker: 'SEO, GEO ve reklam',
      title: 'Saç ekimi SEO, GEO ve reklam birlikte nasıl çalışır?',
      text: [
        'Arama reklamı bugün klinik karşılaştıran kişiyi getirir. Saç ekimi SEO çalışması, haftalarca araştıran kişinin “kaç gün kalmalıyım” veya “ne zaman işe dönerim” gibi sorularına hedef dilde cevap verir. Saç ekimi GEO çalışmasında ise hekim adı, adres ve yöntem bilgisinin her yerde aynı olmasına bakarız; yapay zekâ araçları çelişkili bilgiyi yanlış aktarabilir. Sayfa sırası ve iyileşme takvimi örneği [saç ekimi SEO ve GEO](/blog/sac-ekimi-seo-ve-geo-stratejisi) rehberindedir.',
        'Daha önce sitenize gelen kişilere yeniden pazarlama, uygun izin ve platform kuralları içinde planlanır. Bütçe ve kanal düzeni [sağlık turizmi reklam yönetimi](/hizmetler/performans-pazarlama), arama tarafı [SEO](/saglik-turizmi-seo) ve [GEO](/saglik-turizmi-geo) sayfalarındadır.',
        'İngiltere’yi hedefliyorsanız [İngiltere saç ekimi reklam stratejisi](/blog/ingiltere-sac-ekimi-reklam-stratejisi) rehberiyle başlayın. Ülke sayfaları: [İngiltere](/ingiltere-saglik-turizmi-reklamlari) ve [Almanya](/almanya-saglik-turizmi-reklamlari).',
      ],
    },
    {
      id: 'sac-ekimi-maliyet',
      kicker: 'Ölçüm',
      title: 'Saç ekimi reklamında maliyet nasıl okunur?',
      text: ['Saç ekimi için herkese açık ve güvenilir bir başvuru maliyeti verisi bulamadık. Bu yüzden rakam vaat etmiyoruz. İlk ay kendi hesabınızda dört sayıyı yan yana koyarız; en ucuz başvuru çoğu zaman en iyi başvuru değildir.'],
      table: {
        head: ['Sayı', 'Ne gösterir?', 'Kötüyse nereye bakılır?'],
        rows: [
          ['Başvuru başına maliyet', 'Reklamın ilgi çekip çekmediği', 'Reklam metni ve ülke seçimi'],
          ['İlk yanıt süresi', 'Ekibin hızı', 'Vardiya ve dil kapasitesi'],
          ['Hekimin uygun bulduğu oran', 'Doğru kişinin gelip gelmediği', 'Hedefleme ve sayfa metni'],
          ['Tarih alan hasta başına maliyet', 'Gerçek sonuç', 'Görüşme kalitesi ve seyahat bilgisi'],
        ],
      },
    },
  ],
};

const HAIR_EN = {
  h1: 'Advertising agency for hair transplant clinics',
  metaDesc: 'Choosing a hair transplant advertising agency: what patients ask the surgeon, claims to avoid in ads, photo assessment and inquiry tracking.',
  overview: 'Hair transplant clinics often describe very similar packages, while the patient’s real question is who will perform the surgery. We build ads and pages around a clear answer instead of a price race.',
  faq: [
    { q: 'Where should a hair transplant centre start with digital marketing?', a: 'With one country, one language and a page that says clearly who performs the surgery. Then set up inquiry tracking, and start ads last.' },
      { q: 'What does hair transplant SEO include?', a: 'Pages in the target language on methods, recovery and length of stay, a physician page that explains who performs the operation, and technical fixes. We choose the first page from the questions in your inquiries.' },
    { q: 'Should an ad promise a graft number?', a: 'Not the same number for everyone. It is set for each person after a physician’s assessment. Explaining how that assessment works is safer than promising a figure.' },
    { q: 'Do DHI and FUE need separate campaigns?', a: 'Only if you offer both and people in the target country search for both. The physician compares the methods on the page; the ad does not claim that one is superior.' },
    { q: 'Why do hair transplant inquiries not become bookings?', a: 'We check three things first: slow replies, prices sent before a physician’s assessment and no reply in the patient’s language. We read your recent inquiries to see which applies.' },
  ],
  cta: 'Request a plan for your hair clinic',
  sections: [
    {
      id: 'sac-ekimi-reklam-ajansi-ne-yapar',
      kicker: 'Short answer',
      title: 'What does a hair transplant advertising agency do?',
      image: 'aesthetic_case_visual',
      text: [
        'It chooses the target country and language, prepares the ad and landing page, and measures whether an inquiry reaches a physician’s assessment. A good agency also asks how many patients a day your physicians can take, because the budget should not exceed that capacity.',
        'International campaigns are prepared for facilities in Türkiye that hold a [health tourism authorisation](/saglik-turizmi-yetki-belgesi).',
        'For a real example, see [our social media and advertising work for a hair transplant clinic](/basari-hikayeleri#metropolmed) (in Turkish).',
      ],
    },
    {
      id: 'ameliyati-kim-yapacak',
      kicker: 'Trust',
      title: 'The patient’s key question: who will perform the surgery?',
      text: ['The International Society of Hair Restoration Surgery (ISHRS) warns patients about procedures performed by unlicensed people and publishes questions to ask a clinic. Patients abroad may have read them. Your page should answer directly.'],
      table: {
        head: ['Question suggested by the ISHRS', 'What the clinic should show', 'Weak answer'],
        rows: [
          ['Who will evaluate me?', 'The physician’s name and training', '“Our expert team”'],
          ['Who does what during surgery?', 'The person responsible for each step', '“Under medical supervision”'],
          ['Is everyone insured?', 'Professional liability details', 'Avoiding the question'],
          ['How many procedures might I need?', 'That it varies, and why', '“Solved in one session”'],
        ],
      },
      sources: [['ISHRS: questions to ask before surgery', ISHRS_Q], ['ISHRS: consumer alert', ISHRS_ALERT]],
    },
    {
      id: 'reklam-dili',
      kicker: 'Ad wording',
      title: 'Which claims should hair transplant ads avoid?',
      text: [
        '“Scarless hair transplant” and “performed entirely by a robot”. The ISHRS calls both false or exaggerated: FUT and FUE both leave scars, and no machine performs the whole procedure alone.',
        'Addressing a person with “Losing your hair?” can also cause problems on Meta, which does not allow ads to imply knowledge of someone’s health condition. Before using result photos, check the [before-and-after photo rules](/blog/doktor-oncesi-sonrasi-fotograf).',
      ],
      sources: [['Meta: personal attributes policy', M_ATTR]],
    },
    {
      id: 'fotografla-degerlendirme',
      kicker: 'Inquiry process',
      title: 'How does an inquiry move from ad to aftercare?',
      text: ['Hair clinics can receive many inquiries but fewer suitable patients. The first medical screening belongs to the physician, not the sales team.'],
      steps: [
        ['Inquiry and consent', 'Collect name, country, language and permission to contact. Request photos in a second step, with separate consent and a secure channel.'],
        ['Physician’s opinion', 'The physician reviews the photos and medical history. Telling an unsuitable person clearly is part of the process.'],
        ['Follow-up at home', 'Results appear over months. Check-up dates go into the [CRM](/hizmetler/saglik-turizmi-crm-yazilimi), and the patient knows whom to contact.'],
      ],
    },
    {
      id: 'sac-ekimi-kanallar',
      kicker: 'SEO, GEO and ads',
      title: 'How do SEO, GEO and ads work together for hair clinics?',
      text: [
        'Search ads reach people comparing clinics today. SEO answers those who research for weeks: how long to stay, when to return to work. For GEO, we check that the physician’s name, address and method are the same everywhere, because AI tools may repeat conflicting information incorrectly. The page order and a sample recovery timeline are in our [hair transplant SEO and GEO](/blog/sac-ekimi-seo-ve-geo-stratejisi) guide.',
        'Remarketing to earlier visitors is planned with suitable consent and within platform rules. See [advertising management](/hizmetler/performans-pazarlama), [SEO](/saglik-turizmi-seo) and [GEO](/saglik-turizmi-geo) for the details.',
        'If you target the UK, begin with our [UK hair transplant advertising guide](/blog/ingiltere-sac-ekimi-reklam-stratejisi). Country pages: [United Kingdom](/ingiltere-saglik-turizmi-reklamlari) and [Germany](/almanya-saglik-turizmi-reklamlari).',
      ],
    },
    {
      id: 'sac-ekimi-maliyet',
      kicker: 'Measurement',
      title: 'How should you read hair transplant advertising costs?',
      text: ['We found no reliable public data on the cost of a hair transplant inquiry, so we do not promise a figure. In the first month, we compare four numbers from your own account. The cheapest inquiry is often not the best one.'],
      table: {
        head: ['Number', 'What it shows', 'Where to look if it is poor'],
        rows: [
          ['Cost per inquiry', 'Whether the ad attracts interest', 'Ad wording and country'],
          ['Time to first reply', 'Speed of the team', 'Shifts and language capacity'],
          ['Share accepted by the physician', 'Whether the right people arrive', 'Targeting and page wording'],
          ['Cost per booked patient', 'The real result', 'Consultation quality and travel information'],
        ],
      },
    },
  ],
};

const PLASTIC_TR = {
  h1: 'Plastik cerrahi için sağlık turizmi reklam ajansı ve dijital iletişim',
  metaDesc: 'Plastik cerrahi reklam ajansı: kurum ve cerrah tanıtımının farkı, ameliyat sonrası kalış ve uçuş bilgisi, görsel kuralları, SEO, GEO ve CRM takibi.',
  overview: 'Plastik cerrahide hasta bir uygulama değil, bir ameliyat satın alacağını düşünerek araştırır. Cerrahın kim olduğunu, ameliyatın nerede yapıldığını ve dönüşten sonra ne olacağını açıkça anlatan bir düzen kurarız.',
  faq: [
    { q: 'Estetik cerrahi SEO çalışması nereden başlar?', a: 'Tek bir ameliyat sayfasından. Sayfada cerrahın kim olduğu, ameliyatın yeri, riskler, kalış süresi ve kontrol planı hedef dilde yer alır. Bu sayfa düzgün çalışınca aynı düzen diğer ameliyatlara uygulanır.' },
    { q: 'Cerrahi hasta ne kadar sürede karar verir?', a: 'Bunun için genel bir süre vermiyoruz; ameliyata ve kişiye göre değişir. Kendi başvurularınızda ilk mesaj ile ameliyat tarihi arasındaki günü ölçer, hatırlatma ve yeniden pazarlama planını bu gerçek süreye göre kurarız.' },
    { q: 'Medikal estetik ile plastik cerrahi aynı kampanyada olur mu?', a: 'Ayırmanızı öneririz. Dolgu veya botoks düşünen kişi ile ameliyat düşünen kişinin soruları, riskleri ve seyahat süresi farklıdır. İki hizmetiniz de varsa sayfa, form ve bütçe ayrı olmalıdır.' },
    { q: 'Hasta yorumlarını reklamda kullanabilir miyiz?', a: 'Kurala bakmadan kullanmayın. Yorumun gerçek olması tek başına yetmez; izin, hesap türü ve ülke de önemlidir. Kullanacağınız metni ve görseli hukuk danışmanınız onaylamalıdır.' },
  ],
  cta: 'Cerrahi kliniğiniz için plan isteyin',
  sections: [
    {
      id: 'plastik-cerrahi-reklam-ajansi-ne-yapar',
      kicker: 'Kısa cevap',
      title: 'Plastik cerrahi reklam ajansı ne yapar?',
      text: [
        'Plastik cerrahi reklam ajansı, cerrahi kliniğin yurt dışında doğru hastaya ulaşmasını, hastanın ameliyatı ve riskini anlayarak başvurmasını ve başvurunun cerraha kadar takip edilmesini sağlar.',
        'Dolgu ve botoks gibi ameliyatsız uygulamaları aşağıda, [estetik kliniği ve medikal estetik](#estetik-klinigi-medikal-estetik) bölümünde ayrı ele aldık. Burun, yüz germe ve göz kapağı ameliyatlarını [yüz cerrahisi reklam ajansı](/yuz-cerrahisi-reklam-ajansi) sayfasında ayrıca anlattık.',
      ],
    },
    {
      id: 'kurum-ve-cerrah',
      kicker: 'Kurum ve hekim',
      title: 'Kurumu mu, cerrahı mı tanıtmalı?',
      text: ['İkisi ayrı iştir ve ayrı kurallara bağlıdır. Plastik cerrahi sağlık turizmi reklamını yetki belgesi olan sağlık tesisi verir. Cerrahın kişisel hesabı ise bilgilendirme yeridir. Karıştırılırsa hem hasta kime başvurduğunu anlamaz hem de hekim gereksiz risk alır.'],
      table: {
        head: ['Konu', 'Sağlık tesisi', 'Cerrahın kendisi'],
        rows: [
          ['Amaç', 'Yurt dışından başvuru almak', 'Uzmanlığını ve bilgisini anlatmak'],
          ['Ücretli reklam', 'Yetki belgesiyle, yurt dışına yönelik', 'Ayrı kurallara bağlı; önce rehbere bakılır'],
          ['Ana içerik', 'Ameliyat sayfası, hastane, seyahat planı', 'Eğitim, yayın, soru-cevap'],
          ['Ayrıntı', 'Bu sayfa', 'Doktor marka yönetimi'],
        ],
      },
    },
    {
      id: 'cerrah-marka-baglantilari',
      kicker: 'Hekim tarafı',
      title: 'Cerrah kendi adıyla ne yapabilir?',
      text: [
        'Kendi uzmanlığını, eğitimini ve bilimsel bilgiyi paylaşabilir. Bunun düzenini [doktor marka yönetimi](/doktor-marka-yonetimi) sayfasında, ücretli tanıtım sınırını [doktor yurt dışına reklam verebilir mi](/blog/doktor-yurt-disina-reklam-verebilir-mi) rehberinde anlattık.',
        'Kurum tarafındaki genel çerçeve için [sağlık turizmi reklam mevzuatı](/blog/saglik-turizmi-reklam-mevzuati-2026) ve [sağlık reklam ajansı](/saglik-reklam-ajansi) sayfalarını okuyabilirsiniz.',
      ],
    },
    {
      id: 'ameliyat-ve-seyahat',
      kicker: 'Ameliyat ve seyahat',
      title: 'Estetik cerrahi pazarlamada seyahat bilgisi neden reklam kadar önemli?',
      image: 'web_landing_page_design',
      alt: 'Dizüstü bilgisayar ve telefonda açık örnek sağlık turizmi web sitesi tasarımı',
      text: [
        'Çünkü ameliyattan sonra uçmak kan pıhtısı riskini artırabilir. ABD’nin halk sağlığı kurumu CDC, büyük ameliyatlardan sonra uçuşu 10–14 gün ertelemenin basınç değişimine bağlı riskleri azalttığını yazıyor. “Hafta sonu gelin, ameliyat olun, dönün” diyen bir reklam bu bilgiyle çelişir.',
        'Ameliyat sayfasında kalış süresini cerrah belirlemeli ve kişiye göre değişebileceği yazmalıdır. CDC hastaya ayrıca cerrahın yeterliliğini ve tesisin belgelerini kontrol etmesini, tıbbi kayıtlarının kopyasını almasını ve dönüş sonrası bakımı yola çıkmadan planlamasını öneriyor.',
      ],
      sources: [['CDC: medikal turizm ve riskleri (İngilizce)', CDC]],
    },
    {
      id: 'cerrahi-surec',
      kicker: 'Başvuru süreci',
      title: 'Başvuru cerraha nasıl ulaşır?',
      text: ['Temsilci randevu ve seyahati düzenler, ameliyat hakkında tıbbi görüş vermez. Bu sınırı görüşme metnine ve [sağlık turizmi CRM](/hizmetler/saglik-turizmi-crm-yazilimi) aşamalarına yazarız.'],
      steps: [
        ['Ön bilgi', 'Kişi düşündüğü ameliyatı ve ülkesini yazar. Fotoğraf ilk formda istenmez.'],
        ['Cerrah görüşmesi', 'Beklenti, risk ve uygunluk cerrahla konuşulur. Ameliyat önermemek de geçerli bir sonuçtur.'],
        ['Dönüş planı', 'Kontrol günleri, acil durumda aranacak kişi ve hastaya verilecek kayıtlar tarih alınmadan önce yazılır.'],
      ],
    },
    {
      id: 'cerrahi-seo-geo',
      kicker: 'Görünürlük',
      title: 'Plastik cerrahi SEO ve GEO çalışmasında neye bakılır?',
      text: [
        'Plastik cerrahi SEO için her ameliyata cerrahın kontrol ettiği ayrı bir sayfa gerekir: kimlere uygun olmayabilir, riskleri neler, iyileşme nasıl ilerler? Bölümlerin sırasını [estetik ameliyat sayfası](/blog/estetik-ameliyat-sayfasi-nasil-olmali) rehberinde verdik. Plastik cerrahi GEO tarafında ise cerrahın adı, uzmanlığı ve çalıştığı tesis bütün kaynaklarda aynı yazılmalıdır. [GEO hizmeti](/saglik-turizmi-geo) sayfasında ölçüm yöntemini görebilirsiniz.',
        'Öncesi-sonrası görselleri izin, çekim koşulu ve paylaşım yeri bakımından ayrı kurallara bağlıdır. Yayımlamadan önce [görsel kurallarını](/blog/doktor-oncesi-sonrasi-fotograf) okuyun.',
      ],
    },
    {
      id: 'estetik-klinigi-medikal-estetik',
      kicker: 'Ameliyatsız estetik',
      title: 'Estetik kliniği ve medikal estetik reklam ajansı ne yapar?',
      text: [
        'Estetik kliniği reklam ajansı, ameliyatsız uygulama düşünen kişinin doğru kliniğe ulaşmasını sağlar. Medikal estetik pazarlama ile cerrahi reklamı aynı kampanyaya koymayız; çünkü kişinin sorusu, riski ve kalış süresi farklıdır.',
        'Yurt dışına dönük estetik merkezi reklamlarını yalnız sağlık turizmi yetkisi olan kurum için planlarız. Botoks dolgu reklamları reçeteli ürün adı ve görsel bakımından ülkeye göre değişen sınırlara tabi olabilir; metni hedef ülkenin kuralına göre kontrol ederiz.',
        'Estetik hekim pazarlama başlığı altında hekimin kendi hesabı da varsa sınırları [doktor marka yönetimi](/doktor-marka-yonetimi) sayfasında okuyun. Estetik kliniği dijital pazarlama planının tamamı için [sağlık turizmi dijital pazarlama](/saglik-turizmi-dijital-pazarlama) sayfasına bakın.',
      ],
      table: {
        head: ['İş', 'Ameliyatsız estetik', 'Estetik cerrahi'],
        rows: [
          ['Hastanın ilk sorusu', 'Kim uygular, ne kadar kalıcıdır?', 'Cerrah kim, nerede kalırım?'],
          ['Medikal estetik SEO', 'Her uygulama için kısa ve ayrı sayfa', 'Her ameliyat için ayrıntılı sayfa'],
          ['Estetik kliniği dijital iletişim', 'Uygulayan hekimi ve kontrol randevusunu anlatır', 'Ameliyatı, riski ve iyileşmeyi anlatır'],
          ['Ameliyatsız estetik reklamı', 'Ayrı form ve bütçe', 'Cerrah görüşmesine giden form'],
        ],
      },
    },
    {
      id: 'cerrahi-maliyet',
      kicker: 'Bütçe',
      title: 'Cerrahi başvurunun maliyeti ne kadar?',
      text: ['Plastik cerrahi sağlık turizmi için açık bir veri bulamadık. En yakın rakam ABD’deki hekim ve cerrah işletmelerinindir: ortanca başvuru maliyeti Google aramada 40,04 dolar, Facebook’ta 32,14 dolar. Bu grupta her branş var, yalnız plastik cerrahi değil. Kararı kendi hesabınızda, cerrahla görüşen kişi başına maliyetle veririz; bütçe düzeni [reklam yönetimi](/hizmetler/performans-pazarlama) sayfasındadır.'],
      sources: [['WordStream: 2026 Google Ads verileri (İngilizce)', WS_GOOGLE], ['WordStream: 2026 Facebook reklam verileri (İngilizce)', WS_META]],
    },
  ],
};

const PLASTIC_EN = {
  h1: 'Advertising agency for plastic surgery clinics',
  metaDesc: 'Plastic surgery advertising: clinic and surgeon promotion, stay and flight information after surgery, image rules, SEO, GEO and CRM follow-up.',
  overview: 'People considering plastic surgery are researching an operation, not a quick treatment. We help you explain who the surgeon is, where the surgery takes place and what happens after the patient goes home.',
  faq: [
    { q: 'Where does SEO for plastic surgery start?', a: 'With one operation page. It explains, in the target language, who the surgeon is, where the operation takes place, the risks, the length of stay and the follow-up plan. Once that page works, the same structure is used for other operations.' },
    { q: 'How long do surgical patients take to decide?', a: 'We do not give a general figure because it depends on the operation and the person. We measure the days between first message and surgery date in your own inquiries, then plan reminders and remarketing around that.' },
    { q: 'Can medical aesthetics and plastic surgery share a campaign?', a: 'We suggest separating them. People considering fillers and people considering surgery have different questions, risks and travel times. If you offer both, use separate pages, forms and budgets.' },
    { q: 'Can we use patient reviews in ads?', a: 'Not without checking the rules. A genuine review is not enough; consent, account type and country also matter. Your legal adviser should approve the text and image.' },
  ],
  cta: 'Request a plan for your surgical clinic',
  sections: [
    {
      id: 'plastik-cerrahi-reklam-ajansi-ne-yapar',
      kicker: 'Short answer',
      title: 'What does a plastic surgery advertising agency do?',
      text: [
        'It helps a surgical clinic reach the right patients abroad, makes sure they understand the operation and its risks before contacting you, and follows each inquiry until it reaches the surgeon.',
        'Non-surgical treatments such as fillers and botox have their own [aesthetic clinics and medical aesthetics](#estetik-klinigi-medikal-estetik) section below. Rhinoplasty, facelift and eyelid surgery have their own [facial surgery](/yuz-cerrahisi-reklam-ajansi) page.',
      ],
    },
    {
      id: 'kurum-ve-cerrah',
      kicker: 'Clinic and surgeon',
      title: 'Should you promote the clinic or the surgeon?',
      text: ['They are separate jobs under separate rules in Türkiye. The authorised health facility advertises to patients abroad, while the surgeon’s personal account is a place for information. Mixing them confuses patients and exposes the surgeon to unnecessary risk.'],
      table: {
        head: ['Topic', 'Health facility', 'The surgeon'],
        rows: [
          ['Purpose', 'Receive inquiries from abroad', 'Explain expertise and knowledge'],
          ['Paid ads', 'With authorisation, aimed abroad', 'Under separate rules; check the guide first'],
          ['Main content', 'Operation page, hospital, travel plan', 'Training, publications, questions and answers'],
          ['Details', 'This page', 'Doctor brand management'],
        ],
      },
    },
    {
      id: 'cerrah-marka-baglantilari',
      kicker: 'For surgeons',
      title: 'What can surgeons do under their own name?',
      text: [
        'They can share their specialty, training and scientific information. We explain the setup in [doctor brand management](/doktor-marka-yonetimi) and the limits of paid promotion in [can doctors advertise abroad](/blog/doktor-yurt-disina-reklam-verebilir-mi).',
        'For the clinic’s framework, read the [health tourism advertising rules](/blog/saglik-turizmi-reklam-mevzuati-2026) and [healthcare advertising agency](/saglik-reklam-ajansi) pages.',
      ],
    },
    {
      id: 'ameliyat-ve-seyahat',
      kicker: 'Surgery and travel',
      title: 'Why does travel information matter as much as the ad?',
      image: 'web_landing_page_design',
      text: [
        'Because flying after surgery can increase the risk of blood clots. The US public health agency CDC says delaying air travel for 10–14 days after major surgery reduces risks linked to pressure changes. An ad that says “come for the weekend and fly home” conflicts with that.',
        'The surgeon should set the length of stay, and the page should say it can vary. The CDC also advises patients to check the clinician’s qualifications and the facility’s credentials, obtain copies of their medical records and arrange follow-up care before travelling.',
      ],
      sources: [['CDC: medical tourism and its risks', CDC]],
    },
    {
      id: 'cerrahi-surec',
      kicker: 'Inquiry process',
      title: 'How does an inquiry reach the surgeon?',
      text: ['The coordinator arranges appointments and travel but gives no medical opinion about surgery. We write that boundary into the call script and the [CRM](/hizmetler/saglik-turizmi-crm-yazilimi) stages.'],
      steps: [
        ['First details', 'The person states the operation they are considering and their country. Photos are not requested in the first form.'],
        ['Surgeon consultation', 'Expectations, risks and suitability are discussed with the surgeon. Not recommending surgery is also a valid outcome.'],
        ['Return plan', 'Check-up days, the emergency contact and the records given to the patient are written down before booking.'],
      ],
    },
    {
      id: 'cerrahi-seo-geo',
      kicker: 'Visibility',
      title: 'What matters in SEO and GEO for plastic surgery?',
      text: [
        'For SEO, each operation needs its own page reviewed by the surgeon: who may not be suitable, the risks and how recovery progresses. The order of sections is in our [cosmetic surgery page](/blog/estetik-ameliyat-sayfasi-nasil-olmali) guide. For GEO, the surgeon’s name, specialty and facility should be written the same way across sources. Our [GEO page](/saglik-turizmi-geo) explains how we measure it.',
        'Before-and-after images have separate rules on consent, photography and where they may appear. Read the [image rules](/blog/doktor-oncesi-sonrasi-fotograf) before publishing.',
      ],
    },
    {
      id: 'estetik-klinigi-medikal-estetik',
      kicker: 'Non-surgical aesthetics',
      title: 'What does an advertising agency do for aesthetic clinics?',
      text: [
        'It helps people considering a non-surgical treatment find the right clinic. We do not put medical aesthetics marketing and surgical advertising in the same campaign, because the questions, risks and length of stay differ.',
        'We plan advertising abroad only for facilities with health tourism authorisation. Botox and filler ads may face limits on prescription product names and images that vary by country, so we check the wording against the target country’s rules.',
        'If the physician also has a personal account, read the limits under [doctor brand management](/doktor-marka-yonetimi). For the full plan, see [health tourism digital marketing](/saglik-turizmi-dijital-pazarlama).',
      ],
      table: {
        head: ['Task', 'Non-surgical aesthetics', 'Cosmetic surgery'],
        rows: [
          ['First question', 'Who performs it and how long does it last?', 'Who is the surgeon and where do I stay?'],
          ['Medical aesthetics SEO', 'A short, separate page for each treatment', 'A detailed page for each operation'],
          ['Aesthetic clinic communication', 'Explains the physician and the check-up', 'Explains the operation, risks and recovery'],
          ['Ads', 'Separate form and budget', 'A form that leads to a surgeon consultation'],
        ],
      },
    },
    {
      id: 'cerrahi-maliyet',
      kicker: 'Budget',
      title: 'How much does a surgical inquiry cost?',
      text: ['We found no public data for plastic surgery tourism. The closest figures are for physician and surgeon businesses in the United States: a median cost per lead of $40.04 on Google Search and $32.14 on Facebook. That group covers every specialty. We base decisions on your own cost per person who speaks with the surgeon; see [advertising management](/hizmetler/performans-pazarlama) for budgets.'],
      sources: [['WordStream: 2026 Google Ads benchmarks', WS_GOOGLE], ['WordStream: 2026 Facebook Ads benchmarks', WS_META]],
    },
  ],
};

/** Özgün metni yazılmış branşlar; anahtar sayfa adresidir. */
export const BRANCH_PAGES = {
  'dis-klinigi-reklam-ajansi': { tr: DENTAL_TR, en: DENTAL_EN },
  'sac-ekimi-reklam-ajansi': { tr: HAIR_TR, en: HAIR_EN },
  'plastik-cerrahi-reklam-ajansi': { tr: PLASTIC_TR, en: PLASTIC_EN },
  'yuz-cerrahisi-reklam-ajansi': { tr: FACE_TR, en: FACE_EN },
  'tup-bebek-reklam-ajansi': { tr: IVF_TR, en: IVF_EN },
  'goz-klinigi-reklam-ajansi': { tr: EYE_TR, en: EYE_EN },
};

export const branchPage = (slug, isEn = false) => BRANCH_PAGES[slug]?.[isEn ? 'en' : 'tr'];
