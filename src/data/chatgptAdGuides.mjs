// ChatGPT reklamı ve hekimin ChatGPT'de görünmesi. Reklam kuralları 25.12.2026'da OpenAI sayfalarından okundu;
// tablo sık değiştiği için metin güncellenirken aşağıdaki kaynaklar yeniden açılmalıdır.
const ADS = '/blog/saglik-turizminde-chatgpt-reklami-verilebilir-mi';
const DOCTOR = '/blog/doktor-chatgptde-nasil-gorunur';
const CLINIC = '/blog/chatgptde-klinik-nasil-gorunur';
const UNKNOWN = '/blog/chatgpt-markami-neden-tanimiyor';
const MEASURE = '/blog/yapay-zeka-gorunurluk-analizi-nasil-yapilir';
const LAW = '/blog/saglik-turizmi-reklam-mevzuati-2026';
const BAN = '/blog/doktor-reklam-yasagi-2026';
const DOCTOR_GEO = '/doktorlar-icin-seo-ve-geo';
const GEO = '/hizmetler/geo-generative-engine-optimization';
const AD_MANAGEMENT = '/hizmetler/performans-pazarlama';

const URLS = {
  policy: 'https://openai.com/policies/ad-policies/',
  table: 'https://help.openai.com/en/articles/20001534-troubleshooting-common-onboarding-and-policy-issues',
  countries: 'https://help.openai.com/en/articles/20001245',
  ads: 'https://help.openai.com/en/articles/20001047-ads-and-privacy-controls-in-chatgpt',
  search: 'https://help.openai.com/en/articles/9237897-chatgpt-search',
  bots: 'https://developers.openai.com/api/docs/bots',
  regulation: 'https://www.resmigazete.gov.tr/eskiler/2025/11/20251112-2.htm',
};

const base = (path, lang) => ({
  path, guide: true, hasEnglish: true, lang, updated: '2026-12-25',
  serviceCategory: lang === 'tr' ? 'Rehber' : 'Guide',
  faqTitle: lang === 'tr' ? 'Sık sorulan sorular' : 'Frequently asked questions',
  sourcesTitle: lang === 'tr' ? 'Kaynaklar' : 'Sources',
});

export const CHATGPT_AD_GUIDES = [
  {
    path: ADS,
    tr: {
      ...base(ADS, 'tr'),
      serviceName: 'ChatGPT reklamı',
      title: 'Sağlık Turizminde ChatGPT Reklamı Verilebilir mi?',
      description: 'Klinikler ChatGPT’de reklam verebilir mi? OpenAI’ın sağlık kuralları, Türkiye’den hesap açma durumu ve reklam yerine yapılabilecek işler.',
      h1: 'Sağlık turizminde ChatGPT reklamı verilebilir mi?',
      lede: 'Türkiye’den hesap açılabiliyor. Tedavi reklamı ise başka bir konu.',
      answer: {
        title: 'Kısa cevap',
        text: 'Bugün pratikte hayır. OpenAI, ABD dışında sağlık hizmeti reklamını genel olarak kabul etmiyor; tıbbi işlem reklamı ise hiçbir ülkede yayınlanmıyor. Türkiye’den reklam hesabı açabilmeniz bunu değiştirmez. Klinikler ChatGPT’nin reklam dışı yanıtlarında yer almak için çalışabilir.',
      },
      sections: [
        {
          id: 'tablo',
          title: 'Hangi sağlık reklamına izin var?',
          intro: 'OpenAI’ın uygunluk tablosundan sağlık turizmini ilgilendiren satırlar. 25 Aralık 2026’da kontrol ettik.',
          table: {
            head: ['Konu', 'ABD', 'Diğer ülkeler'],
            rows: [
              ['Tıbbi işlemler ve deneysel tedavi', 'İzin yok', 'İzin yok'],
              ['Hastane ve acil bakım', 'Yalnız seçilmiş reklamverenler', 'İzin yok'],
              ['Küçük girişimli kozmetik işlemler', 'İzin var', 'İzin yok'],
              ['Uzaktan sağlık hizmeti', 'İzin yok', 'İzin yok'],
              ['Sağlık yazılımı ve altyapısı', 'İzin var', 'İzin var'],
            ],
          },
          outro: 'Kurallar sık değişiyor. Bütçe ayırmadan önce tabloyu yeniden açın.',
        },
        {
          id: 'hesap',
          title: 'Hesap açılıyorsa reklam neden çıkmıyor?',
          intro: 'Çünkü bunlar ayrı kontroller. Biri tamam diye diğeri tamam olmaz.',
          steps: [
            ['Ülke', 'Türkiye, OpenAI’ın kendi kendine hesap açılabilen ülkeler listesinde.'],
            ['İşletme', 'OpenAI kimliğinizi veya şirketinizi doğrulamak isteyebilir.'],
            ['Sektör', 'Ana işi sağlık gibi kısıtlı bir alanda olan işletme uygun bulunmayabilir.'],
            ['Reklam ve sayfa', 'Metin, görsel ve açılan sayfa birlikte incelenir. Onaylı reklam yasak içerikli sayfaya gidemez.'],
            ['Hedef ülke', 'İncelemeden geçen reklam bile seçtiğiniz ülkede yayınlanmayabilir.'],
          ],
        },
        {
          id: 'abd',
          title: 'Hedef ABD ise durum değişir mi?',
          intro: 'Kısmen. OpenAI, ABD’de onayladığı sağlık reklamverenlerine bazı alanları tek tek değerlendirerek açabiliyor. Diş hizmetleri, göz hizmetleri ve küçük girişimli kozmetik işlemler bu alanlar arasında.',
          bullets: [
            'Kurallar, Türkiye’deki bir kliniğin bu onayı alıp alamayacağını açıkça yazmıyor. OpenAI’dan yazılı cevap almadan plan yapmayın.',
            'Girişimli veya yüksek riskli tıbbi işlemler ABD’de de kapalı.',
            'Lisans veya uygunluk belgesi istenebilir.',
          ],
          outro: `Platform izin verse bile Türkiye’nin şartları sürer. Yurt dışı tanıtım için [sağlık turizmi reklam mevzuatına](${LAW}) bakın.`,
        },
        {
          id: 'fark',
          title: 'Reklam ile ChatGPT’nin yanıtı aynı şey mi?',
          table: {
            head: ['', 'Reklam', 'Yanıt'],
            rows: [
              ['Nerede çıkar?', 'Yanıtın altında, etiketli', 'Yanıtın içinde'],
              ['Para ile alınır mı?', 'Evet, uygun sektörde', 'Hayır'],
              ['Birbirini etkiler mi?', 'Yanıtı değiştirmez', 'Reklama bağlı değildir'],
              ['Kim görür?', 'Uygun ülkelerde Free ve Go kullanıcıları', 'Soruyu soran herkes'],
            ],
          },
          outro: 'Hastanın kişisel sağlık durumunu anlattığı sohbetlerde OpenAI reklam göstermediğini de yazıyor.',
        },
        {
          id: 'simdi',
          title: 'Klinik bugün ne yapabilir?',
          steps: [
            ['Siteyi arama tarayıcısına açın', 'OAI-SearchBot engelliyse siteniz ChatGPT arama yanıtlarında gösterilmez.'],
            ['Hastanın sorusunu cevaplayın', 'Kalış süresi, fiyata dahil olanlar ve dönüş sonrası takip açıkça yazsın.'],
            ['Bilgiyi eşitleyin', 'Klinik adı, adres, hekim ve yetki bilgisi her yerde aynı olsun.'],
            ['Ölçün', `Aynı soruları her ay sorup yanıtı kaydedin. [Ölçüm yöntemi](${MEASURE})`],
          ],
          outro: `Adımların ayrıntısı [ChatGPT’de klinik nasıl görünür](${CLINIC}) yazısında.`,
        },
      ],
      faq: [
        ['Türkiye’den ChatGPT reklam hesabı açılıyor mu?', 'Evet. Türkiye, OpenAI’ın 25 Aralık 2026’da kontrol ettiğimiz listesinde yer alıyor. Reklamı verecek ve faturayı ödeyecek şirketin listedeki bir ülkede kurulu olması gerekiyor.'],
        ['Saç ekimi veya implant için ChatGPT reklamı verebilir miyim?', 'ABD dışındaki ülkelere bugün hayır. ABD için de tıbbi işlemler kapalı; diş hizmetleri OpenAI’ın ayrı onayına bağlı.'],
        ['“ChatGPT’de reklamla birinci sıra” teklifi doğru mu?', 'Hayır. OpenAI, reklamverenlerin yanıtı ve sıralamayı değiştiremeyeceğini yazıyor.'],
        ['Sağlık turizmi acentesi reklam verebilir mi?', 'Tabloda acente diye bir satır yok. Tedavi tanıtan bir reklam ve sayfa sağlık kurallarına takılabilir; önce OpenAI’a sorun.'],
      ],
      related: {
        title: 'Hangi yazıyla devam etmelisiniz?',
        text: `Hekimseniz [doktor ChatGPT’de nasıl görünür](${DOCTOR}) yazısına geçin. Google ve Meta reklamı için [reklam yönetimi](${AD_MANAGEMENT}), yapay zekâ yanıtları için [GEO ajansı](${GEO}) sayfasına bakın.`,
      },
      cta: {
        title: 'Bütçeyi doğru yere ayıralım',
        text: 'Hangi ülkeden hasta beklediğinizi yazın. Hangi kanalın açık olduğunu birlikte bakalım.',
        button: 'Ön Görüşme Al',
      },
      sources: [
        ['OpenAI: reklam politikaları', URLS.policy],
        ['OpenAI: sektör ve ülke uygunluk tablosu', URLS.table],
        ['OpenAI: reklam hesabı açılabilen ülkeler', URLS.countries],
        ['OpenAI: ChatGPT’de reklamlar', URLS.ads],
        ['OpenAI: tarayıcılar', URLS.bots],
      ],
    },
    en: {
      ...base(ADS, 'en'),
      serviceName: 'Advertising in ChatGPT',
      title: 'Can Health Tourism Clinics Advertise in ChatGPT?',
      description: 'Can clinics advertise in ChatGPT? OpenAI’s rules on health ads, whether a company in Turkey can open an account, and what to do instead of ads.',
      h1: 'Can health tourism clinics advertise in ChatGPT?',
      lede: 'A company in Turkey can open an account. Advertising a treatment is another matter.',
      answer: {
        title: 'Short answer',
        text: 'In practice, not today. OpenAI generally does not accept healthcare ads outside the US, and ads for medical procedures do not run in any country. Being able to open an ad account in Turkey does not change that. Clinics can still work on appearing in ChatGPT’s unpaid answers.',
      },
      sections: [
        {
          id: 'tablo',
          title: 'Which health ads are allowed?',
          intro: 'These are the rows of OpenAI’s eligibility table that matter for health tourism. We checked them on 25 December 2026.',
          table: {
            head: ['Subject', 'US', 'Other countries'],
            rows: [
              ['Medical procedures and experimental care', 'Not allowed', 'Not allowed'],
              ['Hospitals and urgent care', 'Selected advertisers only', 'Not allowed'],
              ['Minimally invasive cosmetic procedures', 'Allowed', 'Not allowed'],
              ['Telehealth services', 'Not allowed', 'Not allowed'],
              ['Health software and infrastructure', 'Allowed', 'Allowed'],
            ],
          },
          outro: 'The rules change often. Open the table again before you set a budget.',
        },
        {
          id: 'hesap',
          title: 'If the account opens, why does the ad not run?',
          intro: 'Because these are separate checks. Passing one does not mean you pass the next.',
          steps: [
            ['Country', 'Turkey is on OpenAI’s list of countries with self-service accounts.'],
            ['Business', 'OpenAI may ask to verify your identity or your company.'],
            ['Industry', 'A business whose main work is in a restricted field such as healthcare may be ineligible.'],
            ['Ad and page', 'The text, image and landing page are reviewed together. An approved ad cannot lead to a page with prohibited content.'],
            ['Target country', 'Even an ad that passes review may not run in the country you chose.'],
          ],
        },
        {
          id: 'abd',
          title: 'Is it different if you target the US?',
          intro: 'Partly. OpenAI may open some areas, case by case, to health advertisers it has approved in the US. Dental services, vision services and minimally invasive cosmetic procedures are among them.',
          bullets: [
            'The rules do not say clearly whether a clinic in Turkey can get this approval. Do not plan around it without a written answer from OpenAI.',
            'Invasive or high-risk medical procedures are closed in the US as well.',
            'You may be asked for proof of licensing or compliance.',
          ],
          outro: `Even if the platform allows an ad, Turkey’s own conditions still apply. For promotion abroad, see [health tourism advertising law](${LAW}).`,
        },
        {
          id: 'fark',
          title: 'Is an ad the same as ChatGPT’s answer?',
          table: {
            head: ['', 'Ad', 'Answer'],
            rows: [
              ['Where does it appear?', 'Below the answer, with a label', 'Inside the answer'],
              ['Can you buy it?', 'Yes, in an eligible industry', 'No'],
              ['Does one affect the other?', 'It does not change the answer', 'It does not depend on ads'],
              ['Who sees it?', 'Free and Go users in eligible countries', 'Anyone who asks'],
            ],
          },
          outro: 'OpenAI also says it does not show ads in chats where someone describes their own sensitive health situation.',
        },
        {
          id: 'simdi',
          title: 'What can a clinic do today?',
          steps: [
            ['Open your site to the search crawler', 'If OAI-SearchBot is blocked, your site is not shown in ChatGPT search answers.'],
            ['Answer the patient’s question', 'State the length of stay, what the price includes and who follows up after the trip.'],
            ['Match your details', 'Keep the clinic name, address, doctors and authorisation the same everywhere.'],
            ['Measure', `Ask the same questions every month and record the answers. [How to measure](${MEASURE})`],
          ],
          outro: `The steps are explained in [how a clinic appears in ChatGPT](${CLINIC}).`,
        },
      ],
      faq: [
        ['Can a company in Turkey open a ChatGPT ad account?', 'Yes. Turkey was on OpenAI’s list when we checked it on 25 December 2026. The company that advertises and is billed must be based in a listed country.'],
        ['Can I advertise hair transplants or implants in ChatGPT?', 'Not today in countries outside the US. In the US, medical procedures are closed too, and dental services depend on separate approval from OpenAI.'],
        ['Is an offer of “first place in ChatGPT with ads” genuine?', 'No. OpenAI says advertisers cannot change or rank its answers.'],
        ['Can a health tourism agency advertise?', 'The table has no row for agencies. An ad and page that promote treatment may fall under the health rules, so ask OpenAI first.'],
      ],
      related: {
        title: 'What to read next',
        text: `Doctors can continue with [how doctors appear in ChatGPT](${DOCTOR}). For Google and Meta ads, see [ad management](${AD_MANAGEMENT}). For AI answers, see our [GEO agency](${GEO}) page.`,
      },
      cta: {
        title: 'Let us put the budget in the right place',
        text: 'Tell us which country you expect patients from. We will look at which channels are open to you.',
        button: 'Request a Consultation',
      },
      sources: [
        ['OpenAI: ad policies', URLS.policy],
        ['OpenAI: eligibility by industry and country', URLS.table],
        ['OpenAI: countries where ad accounts are available', URLS.countries],
        ['OpenAI: ads in ChatGPT', URLS.ads],
        ['OpenAI: crawlers', URLS.bots],
      ],
    },
  },
  {
    path: DOCTOR,
    tr: {
      ...base(DOCTOR, 'tr'),
      serviceName: 'Doktor ChatGPT görünürlüğü',
      title: 'Doktor ChatGPT’de Nasıl Görünür? | Overseas',
      description: 'ChatGPT beni nasıl önerir? Doktorların ChatGPT yanıtlarında doğru bilgilerle yer alması için yapılacak işler, reklam farkı ve ölçüm yöntemi.',
      h1: 'ChatGPT beni nasıl önerir? Doktorlar için yapay zekâ görünürlüğü',
      lede: 'Öneriyi satın alamazsınız. ChatGPT’nin hakkınızda bulduğu bilgiyi düzeltebilirsiniz.',
      answer: {
        title: 'Doktor ChatGPT’de nasıl görünür?',
        text: 'Adınız, uzmanlığınız ve çalıştığınız kurum her yerde aynı yazmalı, siteniz ChatGPT’nin arama tarayıcısına açık olmalı ve hastaların sorularını kaynaklı biçimde cevaplamalısınız. Bunlar görünme ihtimalini artırabilir; OpenAI yerleşimi garanti etmez.',
      },
      sections: [
        {
          id: 'kaynak',
          title: 'ChatGPT doktor bilgilerini nereden alıyor?',
          intro: 'Web araması yaptığında herkese açık sayfalardan. Bu sayfalar kendi siteniz, hastanenizin sitesi, meslek kayıtları veya haberler olabilir.',
          items: [
            ['ChatGPT doktorları neye göre öneriyor?', 'OpenAI birden çok etkene baktığını söylüyor, listenin tamamını açıklamıyor. Kesin formül satan teklife güvenmeyin.'],
            ['ChatGPT doktor kaydı var mı?', 'Yanıtlarda çıkmak için doldurulan bir doktor kayıt formu bilmiyoruz. ChatGPT hesabı açmak da sizi önerilere eklemez.'],
          ],
        },
        {
          id: 'neden',
          title: 'ChatGPT beni neden önermiyor veya yanlış tanıyor?',
          table: {
            head: ['Belirti', 'Olası neden', 'İlk iş'],
            rows: [
              ['Sizi hiç bulamıyor', 'Siteniz tarayıcıya kapalı veya hakkınızda az bilgi var', 'OAI-SearchBot iznine ve hekim sayfanıza bakın'],
              ['Eski kurumunuzu söylüyor', 'Eski profil hâlâ yayında', 'Eski kurumdan sayfayı güncellemesini isteyin'],
              ['Sizi başka biriyle karıştırıyor', 'Aynı adlı başka bir hekim var', 'Adınızı uzmanlık ve şehirle birlikte yazın'],
              ['Uzmanlığınızı yanlış yazıyor', 'Kaynaklarda farklı unvanlar geçiyor', 'Her yerde tescilli unvanınızı kullanın'],
            ],
          },
          outro: `İşletme adı için aynı kontrol [ChatGPT markamı neden tanımıyor](${UNKNOWN}) yazısında.`,
        },
        {
          id: 'adimlar',
          title: 'ChatGPT’de doktor olarak görünmek için beş iş',
          steps: [
            ['Tek bir hekim sayfası hazırlayın', 'Ad, tescilli uzmanlık, eğitim, çalıştığınız kurum ve hasta kabul saatleri aynı sayfada olsun.'],
            ['Diğer kayıtları eşitleyin', 'Hastane profili, harita kaydı ve LinkedIn aynı bilgiyi versin.'],
            ['Tarayıcıya izin verin', 'robots.txt dosyası ve güvenlik duvarı OAI-SearchBot’u engellemesin. Değişikliğin aramaya yansıması yaklaşık bir gün sürebilir.'],
            ['Hastanın sorusunu cevaplayın', 'Cevabı ilk cümlede verin; riskleri, kaynağı ve tarihi yazın.'],
            ['Yayınlarınızı bağlayın', 'Makale ve bildirilerinizi gerçek kayıtlarına bağlantı vererek listeleyin.'],
          ],
          outro: `Paylaşımlarınız tanıtım kurallarına da uymalı. Neyin serbest olduğu [doktor reklam yasağı](${BAN}) yazısında.`,
        },
        {
          id: 'reklam',
          title: 'Reklam verirsem ChatGPT beni önerir mi?',
          intro: 'Hayır. OpenAI, reklamların yanıtlardan ayrı ve etiketli çıktığını, yanıtı etkilemediğini yazıyor.',
          bullets: [
            'Tıbbi işlem reklamı hiçbir ülkede kabul edilmiyor.',
            'Hastane reklamı ABD dışında kapalı.',
            'Türkiye’de hekimin reklam vermesi ayrıca mevzuatla yasak.',
          ],
          outro: `Tablonun tamamı [sağlık turizminde ChatGPT reklamı](${ADS}) yazısında.`,
        },
        {
          id: 'olcum',
          title: 'Doktor ChatGPT görünürlüğü nasıl ölçülür?',
          intro: 'Her ay aynı soruları yeni bir sohbette, web araması açıkken sorun.',
          items: [
            ['Kimlik soruları', '“Dr. … kimdir?”, “Dr. … hangi hastanede çalışıyor?” Bilgi doğru mu, not edin.'],
            ['Konu soruları', '“Saç ekiminden önce doktora ne sormalıyım?” Sizin sayfanız kaynak gösteriliyor mu, bakın.'],
            ['Seçim soruları', '“İstanbul’da göz doktoru nasıl seçilir?” Adınız geçmese de hangi sitelerin kaynak olduğunu yazın.'],
          ],
          outro: `Tek bir yanıta bakıp karar vermeyin; yanıt soruya ve zamana göre değişir. Kayıt tablosu [görünürlük analizi](${MEASURE}) yazısında.`,
        },
      ],
      faq: [
        ['Doktor GEO ne demek?', 'Hekimin yapay zekâ yanıtlarında bulunabilmesi ve doğru anlatılması için yapılan çalışmadır. Google için yapılan SEO işinin üzerine kurulur.'],
        ['ChatGPT’ye kendimi tanıtsam herkese önerir mi?', 'Hayır. Kendi sohbetinize yazdığınız bilgi, başkalarının yanıtına eklenen bir kayıt değildir.'],
        ['Yapay zekâda doktor olarak çıkmak ne kadar sürer?', 'Kesin bir süre veremeyiz. Bilgi düzeltmek birkaç gün sürebilir; yanıta yansıyıp yansımayacağı belli değildir.'],
        ['Hasta yorumlarımı siteye koysam işe yarar mı?', 'Bunu görünürlük için yapmayın. Hekimin hasta yorumu ve teşekkür paylaşması Türkiye’deki tanıtım kurallarına aykırıdır. İstisna, yetki belgeli sağlık tesisinin yurt dışına yönelik ayrı sitesi veya hesabıdır.'],
      ],
      related: {
        title: 'Destek almak isterseniz',
        text: `Hekim sayfası, içerik ve ölçümü birlikte yürütmek için [doktorlar için SEO ve GEO](${DOCTOR_GEO}) sayfasına bakın. Klinik adına çalışıyorsanız [ChatGPT’de klinik nasıl görünür](${CLINIC}) yazısı daha uygun.`,
      },
      cta: {
        title: 'ChatGPT sizi nasıl anlatıyor?',
        text: 'Adınızı ve uzmanlığınızı yazın. Yanıttaki eksik ve yanlış bilgileri birlikte çıkaralım.',
        button: 'Ön Görüşme Al',
      },
      sources: [
        ['OpenAI: ChatGPT’de arama', URLS.search],
        ['OpenAI: tarayıcılar', URLS.bots],
        ['OpenAI: ChatGPT’de reklamlar', URLS.ads],
        ['OpenAI: sektör ve ülke uygunluk tablosu', URLS.table],
        ['Resmî Gazete 33075: sağlıkta tanıtım yönetmeliği', URLS.regulation],
      ],
    },
    en: {
      ...base(DOCTOR, 'en'),
      serviceName: 'Doctors in ChatGPT',
      title: 'How Do Doctors Appear in ChatGPT? | Overseas',
      description: 'How does ChatGPT recommend a doctor? What to correct so that answers describe you accurately, how ads differ from answers, and how to measure it.',
      h1: 'How does ChatGPT recommend me? AI visibility for doctors',
      lede: 'You cannot buy a recommendation. You can correct what ChatGPT finds about you.',
      answer: {
        title: 'How do doctors appear in ChatGPT?',
        text: 'Your name, specialty and workplace should read the same everywhere, your site should be open to ChatGPT’s search crawler, and you should answer patients’ questions with sources. This can improve your chances, but OpenAI does not guarantee placement.',
      },
      sections: [
        {
          id: 'kaynak',
          title: 'Where does ChatGPT get information about doctors?',
          intro: 'When it searches the web, from public pages. These may be your own site, your hospital’s site, professional records or news.',
          items: [
            ['How does ChatGPT choose which doctors to recommend?', 'OpenAI says it looks at several factors and does not publish the full list. Do not trust an offer that sells an exact formula.'],
            ['Is there a ChatGPT register for doctors?', 'We know of no form that doctors fill in to appear in answers. Opening a ChatGPT account does not add you to recommendations either.'],
          ],
        },
        {
          id: 'neden',
          title: 'Why does ChatGPT leave me out or get me wrong?',
          table: {
            head: ['What you see', 'Likely reason', 'First task'],
            rows: [
              ['It cannot find you', 'Your site is closed to the crawler, or there is little about you', 'Check OAI-SearchBot access and your profile page'],
              ['It names your old workplace', 'An old profile is still online', 'Ask the former workplace to update the page'],
              ['It confuses you with someone else', 'Another doctor has the same name', 'Write your name with your specialty and city'],
              ['It gets your specialty wrong', 'Sources use different titles', 'Use your registered title everywhere'],
            ],
          },
          outro: `For a business name, the same check is in [why ChatGPT does not know my brand](${UNKNOWN}).`,
        },
        {
          id: 'adimlar',
          title: 'Five tasks for appearing in ChatGPT as a doctor',
          steps: [
            ['Prepare one profile page', 'Put your name, registered specialty, education, workplace and consulting hours on the same page.'],
            ['Match your other records', 'Your hospital profile, map listing and LinkedIn should give the same details.'],
            ['Allow the crawler', 'Make sure robots.txt and the firewall do not block OAI-SearchBot. A change can take about a day to reach search.'],
            ['Answer the patient’s question', 'Give the answer in the first sentence, then state risks, source and date.'],
            ['Link your publications', 'List papers and conference talks with links to their real records.'],
          ],
          outro: `What you share must also follow Turkey’s promotion rules. See what is allowed in [the advertising ban for doctors](${BAN}).`,
        },
        {
          id: 'reklam',
          title: 'Will ChatGPT recommend me if I advertise?',
          intro: 'No. OpenAI says ads are labelled, kept separate from answers and do not influence them.',
          bullets: [
            'Ads for medical procedures are not accepted in any country.',
            'Hospital ads are closed outside the US.',
            'In Turkey, doctors are also barred from advertising by regulation.',
          ],
          outro: `The table is in [advertising in ChatGPT for health tourism](${ADS}).`,
        },
        {
          id: 'olcum',
          title: 'How do you measure a doctor’s visibility in ChatGPT?',
          intro: 'Ask the same questions every month in a new chat, with web search on.',
          items: [
            ['Identity questions', '“Who is Dr …?”, “Which hospital does Dr … work at?” Note whether the details are right.'],
            ['Topic questions', '“What should I ask a doctor before a hair transplant?” See whether your page is cited.'],
            ['Choice questions', '“How do I choose an eye doctor in Istanbul?” Even if your name is missing, note which sites are cited.'],
          ],
          outro: `Do not decide from a single answer, since answers change with the question and the time. The record table is in [visibility analysis](${MEASURE}).`,
        },
      ],
      faq: [
        ['What does GEO mean for a doctor?', 'It is the work of making sure a doctor can be found and described correctly in AI answers. It builds on SEO for Google.'],
        ['If I tell ChatGPT about myself, will it recommend me to others?', 'No. What you write in your own chat is not a record added to other people’s answers.'],
        ['How long does it take to appear in AI answers?', 'We cannot give a fixed time. Correcting your details may take a few days, and there is no certainty that answers will change.'],
        ['Would patient reviews on my site help?', 'Do not add them for visibility. Sharing patient reviews and thank-you messages is against Turkey’s promotion rules for doctors. The exception is the separate site or account that an authorised health facility runs for audiences abroad.'],
      ],
      related: {
        title: 'If you would like help',
        text: `To run your profile page, content and measurement together, see [SEO and GEO for doctors](${DOCTOR_GEO}). If you work for a clinic, [how a clinic appears in ChatGPT](${CLINIC}) is a better fit.`,
      },
      cta: {
        title: 'How does ChatGPT describe you?',
        text: 'Send us your name and specialty. We will list what is missing or wrong in the answer.',
        button: 'Request a Consultation',
      },
      sources: [
        ['OpenAI: ChatGPT search', URLS.search],
        ['OpenAI: crawlers', URLS.bots],
        ['OpenAI: ads in ChatGPT', URLS.ads],
        ['OpenAI: eligibility by industry and country', URLS.table],
        ['Official Gazette 33075: health promotion regulation (Turkish)', URLS.regulation],
      ],
    },
  },
];
