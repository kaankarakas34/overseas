// /doktor-web-sitesi-tasarimi hizmet sayfasının (D02) iki dildeki tek kaynağı: React sayfası ve scripts/prerender.js.
// Bu sayfa hizmeti anlatır: kime gerekir, ne teslim edilir, nasıl ilerler, fiyatı ne belirler, yayından sonra kim bakar.
// “Sitede ne olmalı” kontrol listesi /blog/doktor-web-sitesi-nasil-olmali, klinik ve hastane sitesi /hizmetler/web-sitesi-landing-page sayfasınındır.
// Kural cümlelerinin dayanağı: 12.11.2025 tarihli ve 33075 sayılı Resmî Gazete'deki yönetmelik (25.12.2026'da okundu).
const RULE = 'https://www.resmigazete.gov.tr/eskiler/2025/11/20251112-2.htm';
const GUIDE = '/blog/doktor-web-sitesi-nasil-olmali';
const CLINIC_SITE = '/hizmetler/web-sitesi-landing-page';

const WEB = { name: 'web_landing_page_design', width: 1200, height: 670 };
const PAGE = { path: '/doktor-web-sitesi-tasarimi', updated: '2026-12-31', hasEnglish: true };

export const DOCTOR_WEBSITE_TR = {
  ...PAGE,
  lang: 'tr',
  serviceName: 'Doktor Web Sitesi Tasarımı',
  serviceCategory: 'Hekim web sitesi',
  title: 'Doktor Web Sitesi Tasarımı ve Yönetimi | Overseas',
  description: 'Doktor web sitesi tasarımı: sayfa planı, hekim onaylı metin, mevzuat kontrolü, taşıma ve bakım. Ne teslim edilir, fiyatı ne belirler?',
  h1: 'Doktor web sitesi tasarımı',
  lede: 'Adınızı aratan kişi önce sizin yazdığınız bilgiyi görsün. Sayfaları birlikte planlar, metni onayınızla yazar, siteyi sizin adınıza kurarız.',
  answer: {
    title: 'Doktor web sitesi tasarımı neyi kapsar?',
    text: 'Doktor web tasarım hizmeti; sayfa planını, hekim ve tedavi metinlerini, telefonda rahat okunan tasarımı, tanıtım kurallarına göre kontrolü ve yayından sonraki güncellemeyi kapsar. Overseas bu işi alan adı ve hesaplar hekimin adına olacak şekilde yürütür. Tıbbi bilgi hekimden gelir, son onay hekimindir.',
  },
  sections: [
    {
      id: 'kime-gerekir',
      title: 'Kişisel site mi, muayenehane sitesi mi gerekiyor?',
      intro: 'Cevap, nerede çalıştığınıza ve sitede kimi anlatacağınıza göre değişir.',
      table: {
        head: ['Durumunuz', 'Uygun olan', 'Neden?'],
        rows: [
          ['Hastanede çalışıyorsunuz', 'Kişisel hekim sitesi', 'Kurum değişse de özgeçmişiniz ve yazılarınız sizde kalır'],
          ['Kendi muayenehaneniz var', 'Muayenehane web sitesi', 'Hekim bilgisi, adres ve hasta kabul saatleri tek yerde durur'],
          ['Diş hekimisiniz', 'Diş hekimi web sitesi', 'Tedavi başına kısa sayfalar ve muayenehane bilgisi öne çıkar'],
          ['Akademisyensiniz', 'Yayın ağırlıklı akademik site', 'Yayın, ders ve kongre bilgisi hasta bilgisinden ayrı tutulur'],
          ['Birkaç hekimli bir kliniğiniz var', 'Klinik sitesi', 'Her hekime ayrı sayfa açılır, site kurumun adını taşır'],
          ['Yurt dışından hasta istiyorsunuz', 'Yetki belgeli tesisin ayrı sitesi', 'Yurt dışına tanıtım izni hekime değil, yetkili tesise verilir'],
        ],
      },
      outro: `Son iki durumda [klinik ve hastane web sitesi](${CLINIC_SITE}) hizmeti daha uygundur.`,
    },
    {
      id: 'teslim',
      title: 'İş bittiğinde elinizde ne olur?',
      image: { ...WEB, alt: 'Dizüstü bilgisayar ve telefonda açık örnek web sitesi tasarımı', caption: 'Temsilî tasarım görselidir.' },
      items: [
        ['Hekim sayfası', 'Tescilli uzmanlığınız, eğitiminiz, çalıştığınız yer ve yayınlarınız. Google ve yapay zekâ araçları için de asıl bilgi kaynağı burasıdır.'],
        ['Tedavi sayfaları', 'Her işlem için uygunluk, süreç, risk ve iyileşme bilgisi. Hastanın muayenede sorduğu sorulardan başlarız.'],
        ['İletişim sayfası', 'Adres, hasta kabul günleri ve telefon. Google kaydınızla aynı yazılır.'],
        ['Gizlilik ve çerez metinleri', 'Metnin yeri ve onay kutuları hazırlanır; içeriği hukuk danışmanınız onaylar.'],
        ['Ölçüm', 'Hangi sayfaların okunduğunu ve hangi aramalardan gelindiğini gösteren kurulum.'],
        ['Hesaplar', 'Alan adı, barındırma, site yönetimi ve ölçüm hesapları sizin adınıza açılır.'],
      ],
      outro: `Sayfalarda tek tek ne yazması gerektiğini [doktor web sitesi nasıl olmalı](${GUIDE}) rehberinde sıraladık. Siteyi kendiniz kuracaksanız o listeyi kullanabilirsiniz.`,
    },
    {
      id: 'surec',
      title: 'Doktor web sitesi nasıl hazırlanır?',
      steps: [
        ['Eski siteyi ve kayıtları inceleriz', 'Mevcut siteniz, hastane sayfanız ve Google kaydınız aynı unvanı ve adresi mi gösteriyor, ona bakarız.'],
        ['Sayfa listesini çıkarırız', 'Az sayıda ama eksiksiz sayfa seçeriz. Listeyi siz onaylamadan yazıma geçmeyiz.'],
        ['Metni yazarız', 'Kısa bir görüşmede anlattıklarınızı hasta diline çeviririz. Tıbbi bilgiyi siz kontrol edersiniz.'],
        ['Tasarlar ve kodlarız', 'Önce telefon ekranını tasarlarız. Taslağı gerçek metninizle gösteririz.'],
        ['Kuralları kontrol ederiz', 'Fiyat, üstünlük sözü, hasta teşekkürü ve yönlendiren ifadeleri işaretler, kararı size ve hukuk danışmanınıza bırakırız.'],
        ['Yayınlar ve izleriz', 'Eski adresleri yeni karşılıklarına yönlendirir, Google’ın sayfaları gördüğünü kontrol ederiz.'],
      ],
    },
    {
      id: 'mevzuat',
      title: 'Mevzuata uygun doktor web sitesi için neye bakarız?',
      intro: '12 Kasım 2025 tarihli yönetmelik hekimin bilgilendirme yapmasına izin verir, reklam yapmasını yasaklar. Tasarımda bunun karşılığı şudur:',
      table: {
        head: ['Sitede sık görülen', 'Sorun', 'Yerine ne yaparız?'],
        rows: [
          ['“Hemen randevu al” düğmesi', 'Hastayı belirli hekime yönlendiren çağrı gibi okunabilir', 'Sade iletişim bilgisi ve hasta kabul saatleri'],
          ['Açılışta fiyat veya indirim kutusu', 'Fiyat ve kampanya duyurulamaz', 'Süreci ve kapsamı anlatan bilgi'],
          ['Hasta teşekkürleri bölümü', 'Reklam niteliğinde paylaşılamaz', 'Sık sorulan sorular'],
          ['“En iyi”, “ağrısız”, “garantili”', 'Üstünlük ve sonuç vaadi', 'Riski de söyleyen açık anlatım'],
          ['Tarihi olmayan yazılar', 'Son güncelleme tarihi yazılmalıdır', 'Her sayfada tarih, sitede editör iletişimi'],
        ],
      },
      outro: 'Kuralların tamamı için [doktor reklam yönetmeliği](/doktor-reklam-yonetmeligi) sayfasına bakın. Bu kontrol hukuki görüş yerine geçmez.',
    },
    {
      id: 'seo',
      title: 'SEO uyumlu doktor web sitesi ne demek?',
      intro: 'Google’ın sayfayı açabilmesi, konusunu anlaması ve hangi hekime ait olduğunu bilmesi demektir. Bunun için her sayfaya tek konu veririz, başlıkları hastanın sorusuna göre yazarız ve hekim bilgisini arama motorlarının okuyacağı biçimde ekleriz.',
      outro: 'Bunlar başlangıç kurulumudur; sıralama sözü değildir. Yayından sonra düzenli içerik ve görünürlük çalışması isterseniz [doktorlar için SEO ve GEO](/doktorlar-icin-seo-ve-geo) hizmeti devreye girer. Reklam vermeden neler yapılabileceğini [doktor Google’da nasıl görünür](/blog/reklam-vermeden-doktor-googleda-nasil-gorunur) yazısında anlattık.',
    },
    {
      id: 'fiyat',
      title: 'Doktor web sitesi fiyatları neye göre değişir?',
      intro: 'Kapsamı görmeden rakam vermeyiz. Teklifte şu kalemleri ayrı yazarız; başka teklifleri de bunlarla karşılaştırabilirsiniz.',
      table: {
        head: ['Kalem', 'Fiyatı ne değiştirir?', 'Sormanız gereken'],
        rows: [
          ['Sayfa sayısı', 'Kaç tedavi sayfası yazılacağı', 'Teklif kaç sayfayı kapsıyor?'],
          ['Metin', 'Metnin hazır olması veya sıfırdan yazılması', 'Metni kim yazıyor, kaç düzeltme var?'],
          ['Taşıma', 'Eski sitedeki yazı ve adreslerin sayısı', 'Eski adresler yönlendirilecek mi?'],
          ['Fotoğraf ve video', 'Çekim yapılıp yapılmayacağı', 'Görsellerin kullanım hakkı kimde?'],
          ['Yıllık giderler', 'Alan adı, barındırma ve bakım', 'İkinci yıl ne ödeyeceğim?'],
        ],
      },
    },
    {
      id: 'yonetim',
      title: 'Yayından sonra siteyi kim yönetir?',
      intro: 'İki yol vardır ve ikisinde de site sizindir.',
      items: [
        ['Siz yönetirsiniz', 'Yazı ve saat değişikliğini kendiniz yaparsınız. Teslimde nasıl yapılacağını gösteririz.'],
        ['Biz yönetiriz', 'Doktor web sitesi yönetimi kapsamında güncelleme, yedek ve içerik takibini üstleniriz. Yeni metin yine onayınızla yayınlanır.'],
      ],
      outro: 'Unvanınız, adresiniz veya çalıştığınız kurum değişirse önce siteyi, sonra Google kaydını ve diğer profilleri güncelleyin. Hepsinin tek planda yürümesine [doktor marka yönetimi](/doktor-marka-yonetimi) diyoruz.',
    },
  ],
  faqTitle: 'Sık sorulan sorular',
  faq: [
    ['Doktor web sitesi yaptırmak zorunlu mu?', 'Hayır. Ancak siteniz yoksa adınızı aratan kişi yalnız başkalarının yazdığı bilgiyi görür. Tek sayfalık doğru bir hekim sayfası bile iyi bir başlangıçtır.'],
    ['Hekim web sitesi ile muayenehane web sitesi arasındaki fark nedir?', 'Hekim web sitesi kişiyi anlatır; iş yeri değişse de yaşar. Muayenehane web sitesi yeri anlatır: adres, saat, ekip ve sunulan işlemler. Tek hekimli muayenehanede ikisi aynı sitede birleşebilir.'],
    ['Diş hekimi web sitesi farklı mı hazırlanır?', 'Temel kurallar aynıdır. Dişte hasta çoğu zaman belirli bir işlemi arar; bu yüzden implant, ortodonti veya kanal tedavisi gibi gerçekten yaptığınız işlemlere ayrı sayfa açarız. Kampanya ve fiyat duyurusu kullanmayız; dayanağı [diş hekimi reklam yasağı](/dis-hekimi-reklam-yasagi) yazısında.'],
    ['Doktor web sitesi yaptırırken önce ne hazırlamalıyım?', 'Uzmanlık belgenizdeki unvan, eğitim ve yayın listesi, çalıştığınız yerin adresi ve hastaların en çok sorduğu beş soru. Bunlar varsa ilk taslağı gerçek metinle hazırlarız.'],
    ['Site ne kadar sürede hazır olur?', 'Süreyi en çok sayfa sayısı ve metin onayı belirler. Kapsam netleşince aşamaları ve tarihleri teklifte yazarız.'],
    ['Eski sitemdeki yazılar kaybolur mu?', 'Hayır, önce listeleriz. İşe yarayanları taşır, adresi değişenleri yönlendiririz. Kurala aykırı görünen yazıların kararını sizinle veririz.'],
    ['Doktor sitesi birden çok dilde olabilir mi?', 'Yurt dışına yönelik tanıtım izni hekime değil, yetki belgeli tesise ve aracı kuruluşa tanınmıştır. Kişisel sitenize yabancı dil eklemeden önce hukuk danışmanınıza sorun. Yetkili bir tesisiniz varsa ayrı ve çok dilli bir site kurarız.'],
    ['Hazır şablonla yapılan site yeterli mi?', 'Bilgi doğru ve eksiksizse yeterli olabilir. Sorun çoğu zaman şablonda değil, başka hekimlerle aynı olan metindedir. Tasarımdan önce metne zaman ayırın.'],
    ['Ajansla çalışmayı bırakırsam site ne olur?', 'Sizde kalır. Alan adı ve hesaplar baştan sizin adınıza açılır; giriş bilgilerini teslim ederiz.'],
  ],
  sourcesTitle: 'Kaynak',
  sources: [
    ['Resmî Gazete 33075: Sağlık Hizmetlerinde Tanıtım ve Bilgilendirme Yönetmeliği', RULE],
  ],
  related: {
    title: 'Konuyu derinleştirin',
    text: `Muayenehane açıyorsanız [muayenehane dijital kimlik rehberinden](/blog/muayenehane-dijital-kimlik-yonetimi) başlayın. Site, SEO ve sosyal medyayı birlikte düşünüyorsanız [doktor reklam ajansı](/doktor-reklam-ajansi) sayfasında bütün hizmetleri görebilirsiniz.`,
  },
  cta: { title: 'Sitenizi birlikte planlayalım', text: 'Varsa mevcut site adresinizi ve çalıştığınız kurumu yazın. Hangi sayfaların gerektiğini görüşmede birlikte çıkaralım. Hasta bilgisi göndermeyin.', button: 'Ön Görüşme Al' },
};

export const DOCTOR_WEBSITE_EN = {
  ...PAGE,
  lang: 'en',
  serviceName: 'Doctor Website Design',
  serviceCategory: 'Websites for doctors',
  title: 'Doctor Website Design in Turkey | Overseas Marketing',
  description: 'Website design for doctors in Turkey: page plan, physician-approved copy, a check against promotion rules, migration and maintenance.',
  h1: 'Doctor website design',
  lede: 'People who search your name should first see information you wrote. We plan the pages with you, write the copy with your approval and set up the site in your name.',
  answer: {
    title: 'What does doctor website design include?',
    text: 'Doctor website design covers the page plan, copy about the doctor and treatments, a design that reads well on a phone, a check against Turkey’s promotion rules and updates after launch. Overseas sets up the domain and accounts in the doctor’s name. The medical information and the final approval are the doctor’s.',
  },
  sections: [
    {
      id: 'kime-gerekir',
      title: 'Do you need a personal site or a practice site?',
      intro: 'It depends on where you work and who the site is about.',
      table: {
        head: ['Your situation', 'What fits', 'Why?'],
        rows: [
          ['You work at a hospital', 'A personal doctor website', 'Your biography and articles stay with you if you change jobs'],
          ['You have your own practice', 'A practice website', 'Doctor details, address and consulting hours are in one place'],
          ['You are an academic', 'A site built around publications', 'Papers, teaching and congresses are kept apart from patient information'],
          ['You run a clinic with several doctors', 'A clinic website', 'Each doctor has a page and the site carries the clinic’s name'],
          ['You want patients from abroad', 'A separate site for the authorised facility', 'Permission to promote abroad belongs to the authorised facility, not the doctor'],
        ],
      },
      outro: `For the last two, see our [clinic and hospital websites](${CLINIC_SITE}) service.`,
    },
    {
      id: 'teslim',
      title: 'What do you receive?',
      image: { ...WEB, alt: 'Sample website design shown on a laptop and phones', caption: 'Illustrative design.' },
      items: [
        ['Doctor page', 'Your registered specialty, training, workplace and publications. It is also the main source for Google and AI tools.'],
        ['Treatment pages', 'Suitability, process, risks and recovery for each procedure. We start with the questions patients ask in your consultations.'],
        ['Contact page', 'Address, consulting days and phone number, written the same way as on your Google listing.'],
        ['Privacy and cookie texts', 'We prepare the place and the consent boxes; your legal adviser approves the text.'],
        ['Measurement', 'A setup that shows which pages are read and which searches bring people.'],
        ['Accounts', 'The domain, hosting, site management and measurement accounts are opened in your name.'],
      ],
      outro: `Our [doctor website checklist](${GUIDE}) explains what each page should say. You can use it if you are building the site yourself.`,
    },
    {
      id: 'surec',
      title: 'How is a doctor website prepared?',
      steps: [
        ['We review the old site and listings', 'We check whether your current site, hospital page and Google listing show the same title and address.'],
        ['We agree the page list', 'We choose a small number of complete pages. Writing starts after you approve the list.'],
        ['We write the copy', 'We turn what you tell us in a short call into plain language. You check the medical information.'],
        ['We design and build', 'We design the phone screen first and show you the draft with your real text.'],
        ['We check the rules', 'We mark prices, claims of superiority, patient thanks and wording that steers patients. You and your legal adviser decide.'],
        ['We launch and follow up', 'We redirect old addresses to their new pages and check that Google can see them.'],
      ],
    },
    {
      id: 'mevzuat',
      title: 'What do we check against the rules?',
      intro: 'The regulation of 12 November 2025 lets doctors in Turkey inform but not advertise. In design terms this means:',
      table: {
        head: ['Often seen on websites', 'Problem', 'What we do instead'],
        rows: [
          ['A “Book now” button', 'May read as steering patients to a particular doctor', 'Plain contact details and consulting hours'],
          ['A price or discount box', 'Prices and campaigns may not be announced', 'Information about the process and scope'],
          ['A patient thank-you section', 'May not be shared as advertising', 'Frequently asked questions'],
          ['“Best”, “painless”, “guaranteed”', 'Claims of superiority and results', 'Clear wording that also states the risks'],
          ['Articles without a date', 'The date of the last update is required', 'A date on every page and the editor’s contact on the site'],
        ],
      },
      outro: 'See the [regulation on doctor promotion](/doktor-reklam-yonetmeligi) for the full rules. This check does not replace legal advice.',
    },
    {
      id: 'seo',
      title: 'What does an SEO-ready doctor website mean?',
      intro: 'It means Google can open the page, understand its topic and know which doctor it belongs to. We give each page one topic, write headings around patients’ questions and add the doctor’s details in a form search engines can read.',
      outro: 'This is a starting setup, not a promise of rankings. If you want ongoing content and visibility work after launch, see [SEO and GEO for doctors](/doktorlar-icin-seo-ve-geo). We also explain [how doctors can appear on Google without ads](/blog/reklam-vermeden-doktor-googleda-nasil-gorunur).',
    },
    {
      id: 'fiyat',
      title: 'What affects the price of a doctor website?',
      intro: 'We do not quote before seeing the scope. Our quote lists these items separately, and you can compare other quotes the same way.',
      table: {
        head: ['Item', 'What changes the price?', 'What to ask'],
        rows: [
          ['Number of pages', 'How many treatment pages are written', 'How many pages does the quote cover?'],
          ['Copy', 'Whether the text is ready or written from scratch', 'Who writes it, and how many revisions are included?'],
          ['Migration', 'How many articles and addresses the old site has', 'Will old addresses be redirected?'],
          ['Photos and video', 'Whether a shoot is needed', 'Who holds the usage rights?'],
          ['Yearly costs', 'Domain, hosting and maintenance', 'What will I pay in the second year?'],
        ],
      },
    },
    {
      id: 'yonetim',
      title: 'Who manages the site after launch?',
      intro: 'There are two ways, and the site is yours in both.',
      items: [
        ['You manage it', 'You change texts and hours yourself. We show you how at handover.'],
        ['We manage it', 'We take care of updates, backups and content. New text is still published with your approval.'],
      ],
      outro: 'If your title, address or workplace changes, update the website first, then your Google listing and other profiles. Running all of this under one plan is what we call [doctor brand management](/doktor-marka-yonetimi).',
    },
  ],
  faqTitle: 'Frequently asked questions',
  faq: [
    ['Does a doctor have to have a website?', 'No. Without one, however, people who search your name only see what others have written. Even a single accurate page is a good start.'],
    ['How long does it take?', 'The number of pages and text approvals affect the time most. Once the scope is clear, we put the stages and dates in the quote.'],
    ['Will I lose the articles on my old site?', 'No, we list them first. We move the useful ones and redirect addresses that change. We decide with you what to do with articles that seem to break the rules.'],
    ['Can a doctor’s site be in several languages?', 'Permission to promote abroad belongs to authorised facilities and facilitators, not to doctors. Ask your legal adviser before adding a foreign language to your personal site. If you have an authorised facility, we build a separate multilingual site.'],
    ['Is a template site good enough?', 'It can be, if the information is correct and complete. The problem is often not the template but text that is the same as other doctors’ sites. Spend time on the copy before the design.'],
    ['What happens to the site if I leave the agency?', 'It stays with you. The domain and accounts are opened in your name from the start, and we hand over the login details.'],
  ],
  sourcesTitle: 'Source',
  sources: [
    ['Official Gazette 33075: regulation on health promotion and information (Turkish)', RULE],
  ],
  related: {
    title: 'Read more',
    text: 'If you are opening a practice, start with our [practice guide](/blog/muayenehane-dijital-kimlik-yonetimi). If you are considering the website, SEO and social media together, our [doctor advertising agency](/doktor-reklam-ajansi) page lists every service.',
  },
  cta: { title: 'Let us plan your website together', text: 'Send us your current website address, if you have one, and where you work. We will work out which pages you need in the first call. Please do not send patient information.', button: 'Request a Consultation' },
};
