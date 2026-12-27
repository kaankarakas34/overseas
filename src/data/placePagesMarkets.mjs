// Almanya, Fransa ve Hollanda sayfalarının iki dildeki özgün metni.
// Kaynağı olmayan sayı, vaat ve müşteri örneği yazılmaz.
import { UK_PAGE } from './placePagesUk.mjs';

const RULE = 'https://www.resmigazete.gov.tr/eskiler/2025/11/20251112-2.htm';
const HWG = 'https://www.gesetze-im-internet.de/heilmwerbg/';
const EVZ = 'https://www.evz.de/reisen-verkehr/gesundheit/kosmetische-behandlungen/checkliste.html';
const VZ = 'https://www.verbraucherzentrale.de/wissen/gesundheit-pflege/aerzte-und-kliniken/schoenheitsoperationen-13852';
const CLEISS = 'https://www.cleiss.fr/particuliers/partir/vacances/turquie.html';
const SENAT = 'https://www.senat.fr/rap/l23-213/l23-213_mono.html';
const NLGOV = 'https://www.rijksoverheid.nl/onderwerpen/cosmetische-ingrepen/vraag-en-antwoord/cosmetische-ingreep-buitenland';
const TESTA = 'https://www.test-aankoop.be/gezond/gezondheidszorg/gezondheidsuitgaven-en-verzekeringen/nieuws/plastische-chirurgie';

const DE_TR = {
  h1: 'Almanya sağlık turizmi reklamları ve DACH pazarlama stratejisi',
  metaDesc: 'Almanya sağlık turizmi reklamları: Almanca sayfa ve Google Ads planı, Alman reklam yasasının sınırları, tüketici merkezlerinin uyarıları, SEO, GEO ve takip.',
  overview: 'Almanya’da hasta, kliniği tüketici kurumlarının kontrol listesiyle karşılaştırır: doktor kim, maliyet yazılı mı, dönüşte kim bakacak? Almanca sayfaları, reklamları ve başvuru takibini bu sorulara cevap verecek biçimde kurarız.',
  faq: [
    { q: 'Almanya’daki Türklere Türkçe reklam verebilir miyiz?', a: 'Bunu varsayılan yol saymıyoruz. Türkiye’deki yönetmelik yurt dışı tanıtımı Türkçe dışındaki dillere ve ayrı bir mecraya bağlar. Türkçe reklam düşünüyorsanız önce hukuk danışmanınızdan yazılı görüş alın.' },
    { q: 'Almanya için ayrı site gerekir mi?', a: 'Çoğu klinikte aynı alan adı altında tam çevrilmiş bir Almanca bölüm yeterlidir. Önemli olan formun, onay metninin ve cevap veren kişinin de Almanca olmasıdır.' },
    { q: 'Avusturya ve İsviçre aynı kampanyada olabilir mi?', a: 'Dil ortak olsa da ayrı kampanya öneriyoruz. Para birimi, reklam kuralı, uçuş ve arama maliyeti farklıdır; sonuçlar ayrı görülmelidir.' },
  ],
  cta: 'Almanya planı isteyin',
  sections: [
    {
      id: 'almanya-saglik-turizmi-pazarlama',
      kicker: 'Kısa cevap',
      title: 'Almanya sağlık turizmi pazarlama çalışması neyi kapsar?',
      text: [
        'Almanca arama yapan kişiye Almanca cevap veren bir sayfa, bu sayfaya bağlanan reklam ve gelen soruyu Almanca karşılayan bir ekip. Üçünden biri eksikse bütçe boşa gider.',
        'Alman pazarı sağlık turizmi için tek parça değildir. [Diş tedavisi](/dis-klinigi-reklam-ajansi) arayan kişi maliyet planı, [saç ekimi](/sac-ekimi-reklam-ajansi) arayan kişi işlemi kimin yaptığını, [estetik cerrahi](/plastik-cerrahi-reklam-ajansi) arayan kişi ise riskleri ve dönüş sonrasını sorar. Bu yüzden her branşı ayrı sayfada anlatırız.',
      ],
    },
    {
      id: 'alman-hasta-kontrol-listesi',
      kicker: 'Hedef pazar analizi',
      title: 'Alman hastaya klinik seçerken ne öğütleniyor?',
      text: ['Avrupa Tüketici Merkezi Almanya, yurt dışında estetik işlem düşünenler için bir kontrol listesi yayımlıyor; saç ekimi ve diş protezini de örnek veriyor. Listeyi web sitesi için iş listesine çevirdik.'],
      table: {
        head: ['Listedeki öğüt', 'Sitenizde karşılığı'],
        rows: [
          ['Doktorun uzmanlığını kontrol et, yorumlara eleştirel bak', 'Doktorun adı, uzmanlık alanı, üyelikleri ve doğrulanabilir belgeleri'],
          ['Yalnızca WhatsApp yazışmasıyla yapılan danışmadan uzak dur', 'Doktorla görüntülü görüşme seçeneği'],
          ['Büyük indirim duyurularına ve “en iyi doktor” sözüne şüpheyle bak', 'İndirim sayacı yerine neyin dahil olduğunu yazan sade bir maliyet sayfası'],
          ['Yazılı maliyet dökümü, ön ödeme ve iptal koşullarını iste', 'Almanca teklif örneği ve iptal kuralları'],
          ['Dönüşte kontrolü kimin yapacağını sor', 'Almanya’da anlaşmalı hekim varsa adı, yoksa bunun açıkça yazılması'],
        ],
      },
      sources: [['Avrupa Tüketici Merkezi Almanya: yurt dışında estetik operasyon kontrol listesi (Almanca)', EVZ]],
    },
    {
      id: 'almanca-saglik-reklami-kurallari',
      kicker: 'Reklam kuralları',
      title: 'Almanca sağlık reklamı yazarken hangi sınırlar var?',
      text: [
        'Almanya’da sağlık reklamını düzenleyen özel bir yasa vardır: Heilmittelwerbegesetz, kısaca HWG. Türkiye’den verilen reklama nasıl uygulanacağını Almanya’da çalışan bir avukat değerlendirmelidir. Biz taslağı baştan bu maddelere göre hazırlarız.',
      ],
      steps: [
        ['Önce ve sonra fotoğrafı', '11. madde, tıbbi zorunluluk olmadan yapılan plastik cerrahi ameliyatlarının halka yönelik reklamında önce ve sonra karşılaştırmasını yasaklar.'],
        ['Kesin sonuç sözü', '3. madde yanıltıcı reklamı yasaklar. Başarının kesin olduğu izlenimini vermek bu kapsamdadır.'],
        ['Hasta teşekkürü', '11. madde, üçüncü kişilerin övgü ve tavsiyelerinin yanıltıcı veya kötüye kullanılan biçimde reklama konmasına izin vermez.'],
      ],
      sources: [['HWG 11. madde (Almanca)', `${HWG}__11.html`], ['HWG 3. madde (Almanca)', `${HWG}__3.html`]],
    },
    {
      id: 'almanya-google-ads-plani',
      kicker: 'Reklam planı',
      title: 'Almanya Google Ads kampanyasını nasıl kurarız?',
      text: [
        'İlk ay tek branş ve tek dille başlarız. Kelimeleri çeviriyle değil, Almanya’daki gerçek arama sorgularıyla seçeriz: “Zahnimplantat Türkei” ile “Zahnersatz Kosten” aynı niyet değildir. Birincisi ülkeyi seçmiştir, ikincisi hâlâ maliyet araştırıyordur.',
        'Her başvuruda kampanya, kelime ve sayfa bilgisi tutulur. Haftalık raporda tık sayısını değil, doktorun incelediği dosyayı ve kabul edilen teklifi görürsünüz. Ayrıntılar [Almanya Google Ads rehberinde](/blog/almanya-saglik-turizmi-google-ads-rehberi) ve [sağlık turizmi Google Ads](/saglik-turizmi-google-ads) sayfasındadır.',
      ],
    },
    {
      id: 'almanya-seo-geo',
      kicker: 'SEO ve GEO',
      title: 'Almanya sağlık turizmi SEO ve yapay zekâ görünürlüğü',
      text: [
        'Reklam durunca trafik kesilir; Almanca içerik kalır. Tedavi sayfasını Almanca bilen bir sağlık editörü yazar, doktor onaylar. Sigorta, garanti, kontrol ve şikâyet sorularına ayrı cevap veririz.',
        'Tüketici merkezinin sorduğu sorulara açık cevap veren sayfa, ChatGPT ve Google yapay zekâ cevapları için de kullanılabilir bir kaynak olur. Yöntem için [Almanya SEO stratejisi](/blog/almanya-saglik-turizmi-seo-stratejisi), [uluslararası SEO](/hizmetler/uluslararasi-seo-hizmeti) ve [GEO](/saglik-turizmi-geo) sayfalarına bakın.',
      ],
    },
    {
      id: 'almanya-tedavi-sonrasi',
      kicker: 'Tedavi sonrası',
      title: 'Sigorta ve dönüş sorusuna nasıl cevap verilmeli?',
      text: [
        'Verbraucherzentrale, tıbben zorunlu olmayan estetik ameliyatları yasal sağlık sigortasının ödemediğini, sonradan çıkan sorunlarda hastanın masrafa katılacağını yazıyor. Yurt dışı tedavide takibin mesafe yüzünden zorlaştığını da ekliyor.',
        'Bunu saklamak yerine sayfada anlatın: kontrol takvimi, acil durumda aranacak numara, verilecek ameliyat raporu ve hangi masrafın kime ait olduğu. Türkiye tarafındaki şartlar için [yetki belgesi rehberi](/saglik-turizmi-yetki-belgesi) ve yönetmeliğin 8. maddesi esas alınır.',
      ],
      sources: [['Verbraucherzentrale: estetik ameliyatlar (Almanca)', VZ], ['Sağlık turizmi yönetmeliği, Resmî Gazete 33075', RULE]],
    },
  ],
};

const DE_EN = {
  h1: 'Germany health tourism advertising and DACH marketing strategy',
  metaDesc: 'Health tourism advertising in Germany: German pages and Google Ads, limits of the German health advertising act, consumer centre advice, SEO, GEO and tracking.',
  overview: 'Patients in Germany compare clinics with checklists from consumer bodies: who is the doctor, is the cost in writing, who looks after me at home? We build German pages, ads and inquiry tracking that answer those questions.',
  faq: [
    { q: 'Can we advertise in Turkish to Turkish speakers in Germany?', a: 'We do not treat that as the default. The Turkish regulation ties promotion abroad to languages other than Turkish and to a separate channel. Get a written legal opinion first.' },
    { q: 'Do we need a separate website for Germany?', a: 'For most clinics a fully translated German section on the same domain is enough. The form, the consent text and the person replying must also work in German.' },
    { q: 'Can Austria and Switzerland share the campaign?', a: 'The language is shared, but we suggest separate campaigns. Currency, advertising rules, flights and click costs differ, so results should be visible separately.' },
  ],
  cta: 'Request a Germany plan',
  sections: [
    {
      id: 'almanya-saglik-turizmi-pazarlama',
      kicker: 'Short answer',
      title: 'What does health tourism marketing in Germany include?',
      text: [
        'A page that answers a German search in German, an ad that leads to it, and a team that replies in German. If one of the three is missing, budget is wasted.',
        'Germany is not one single audience. People looking for [dental treatment](/dis-klinigi-reklam-ajansi) ask for a cost plan, those considering a [hair transplant](/sac-ekimi-reklam-ajansi) ask who performs it, and those considering [plastic surgery](/plastik-cerrahi-reklam-ajansi) ask about risks and care at home. Each branch gets its own page.',
      ],
    },
    {
      id: 'alman-hasta-kontrol-listesi',
      kicker: 'Market analysis',
      title: 'What are German patients told to check?',
      text: ['The European Consumer Centre Germany publishes a checklist for cosmetic procedures abroad and names hair transplants and dental prostheses as examples. We turned it into a website to-do list.'],
      table: {
        head: ['Advice on the list', 'What your site should show'],
        rows: [
          ['Check the doctor’s qualification and read reviews critically', 'Doctor’s name, specialty, memberships and verifiable certificates'],
          ['Avoid consultations held only by WhatsApp chat', 'An option for a video call with the doctor'],
          ['Be sceptical of loud discounts and “best doctor” claims', 'A plain cost page that says what is included, not a countdown'],
          ['Ask for a written cost breakdown, deposit and cancellation terms', 'A sample quote in German and clear cancellation rules'],
          ['Ask who provides follow-up at home', 'The name of a partner doctor in Germany, or a clear statement that there is none'],
        ],
      },
      sources: [['European Consumer Centre Germany: checklist for cosmetic surgery abroad (German)', EVZ]],
    },
    {
      id: 'almanca-saglik-reklami-kurallari',
      kicker: 'Advertising rules',
      title: 'Which limits apply to health ads in German?',
      text: ['Germany has a dedicated act on health advertising, the Heilmittelwerbegesetz (HWG). A lawyer practising in Germany should assess how it applies to ads placed from Turkey. We draft with these sections in mind from the start.'],
      steps: [
        ['Before and after photos', 'Section 11 bans before and after comparisons in public advertising for plastic surgery that is not medically necessary.'],
        ['Certain results', 'Section 3 bans misleading advertising, including the impression that success is certain.'],
        ['Patient praise', 'Section 11 does not allow third-party praise or recommendations to be used in a misleading or abusive way.'],
      ],
      sources: [['HWG section 11 (German)', `${HWG}__11.html`], ['HWG section 3 (German)', `${HWG}__3.html`]],
    },
    {
      id: 'almanya-google-ads-plani',
      kicker: 'Ad plan',
      title: 'How do we set up Google Ads for Germany?',
      text: [
        'We start the first month with one branch and one language. Keywords come from real German queries, not from translation: “Zahnimplantat Türkei” and “Zahnersatz Kosten” show different intent. The first person has chosen a country; the second is still comparing costs.',
        'Every inquiry keeps its campaign, keyword and page. The weekly report shows files reviewed by the doctor and accepted quotes, not just clicks. See our [Germany Google Ads guide](/blog/almanya-saglik-turizmi-google-ads-rehberi) and [health tourism Google Ads](/saglik-turizmi-google-ads).',
      ],
    },
    {
      id: 'almanya-seo-geo',
      kicker: 'SEO and GEO',
      title: 'SEO and AI visibility for the German market',
      text: [
        'Traffic stops when ads stop; German content stays. A health editor fluent in German writes the treatment page and the doctor approves it. Insurance, warranty, check-ups and complaints each get their own answer.',
        'A page that openly answers the consumer centre’s questions is also a usable source for ChatGPT and Google’s AI answers. See [Germany SEO strategy](/blog/almanya-saglik-turizmi-seo-stratejisi), [international SEO](/hizmetler/uluslararasi-seo-hizmeti) and [GEO](/saglik-turizmi-geo).',
      ],
    },
    {
      id: 'almanya-tedavi-sonrasi',
      kicker: 'After treatment',
      title: 'How should you answer questions on insurance and follow-up?',
      text: [
        'Verbraucherzentrale writes that statutory insurers do not pay for cosmetic surgery without medical need, and that patients share the cost of later complications. It adds that distance makes follow-up abroad difficult.',
        'Do not hide this. Publish the check-up schedule, an emergency number, the surgical report patients will receive and who pays for what. On the Turkish side, see the [authorisation guide](/saglik-turizmi-yetki-belgesi) and article 8 of the regulation.',
      ],
      sources: [['Verbraucherzentrale: cosmetic surgery (German)', VZ], ['Turkish health tourism regulation, Official Gazette 33075 (Turkish)', RULE]],
    },
  ],
};

const FR_TR = {
  h1: 'Fransa sağlık turizmi pazarlama ve reklam stratejisi',
  metaDesc: 'Fransa sağlık turizmi pazarlama planı: Fransızca sayfa ve reklam, influencer kısıtları, sigorta sorusu, SEO, GEO ve çok dilli CRM ile başvuru takibi.',
  overview: 'Fransa’da estetik tanıtımının sınırları dar, influencer reklamı ise yasayla kısıtlı. Bu pazarda bütçeyi Fransızca bilgi sayfasına, arama reklamına ve hızlı Fransızca cevaba koymak daha sağlam bir yoldur.',
  faq: [
    { q: 'Fransız influencer ile çalışabilir miyiz?', a: 'Estetik işlem için önermiyoruz. Fransa 9 Haziran 2023 tarihli yasayla bu alandaki ücretli tanıtımı kısıtladı, kapsamı sonradan yeniden düzenlendi. Karar vermeden önce Fransa’da çalışan bir avukata güncel metni sorun.' },
    { q: 'Belçika ve İsviçre için aynı Fransızca sayfa olur mu?', a: 'Tedavi anlatımı ortak kalabilir. Sigorta, telefon, para birimi ve reklam kuralı ülkeye göre değişir; bu bölümler ve kampanyalar ayrılmalıdır.' },
    { q: 'İngilizce sayfa yetmez mi?', a: 'Fransızca arayan kişiyi İngilizce sayfaya getirmek reklamla sayfayı koparır. Bütçe sınırlıysa bütün siteyi değil, tek bir branşın sayfasını eksiksiz Fransızca hazırlayın.' },
  ],
  cta: 'Fransa planı isteyin',
  sections: [
    {
      id: 'fransa-saglik-turizmi-reklamlari-nasil',
      kicker: 'Kısa cevap',
      title: 'Fransa sağlık turizmi reklamları nasıl planlanır?',
      text: [
        'Önce branş, sonra kanal seçilir. Diş tedavisi, [saç ekimi](/sac-ekimi-reklam-ajansi) ve [göz tedavisi](/goz-klinigi-reklam-ajansi) arayanlar farklı kelimeler kullanır, farklı belgeler ister. Tek “Türkiye’de tedavi” sayfası üçüne de yarım cevap verir.',
        'Reklam yalnızca [yetki belgesi](/saglik-turizmi-yetki-belgesi) olan kuruluş için ve yurt dışına yönelik ayrı bir mecradan yapılır. Hesap, konum ve dil ayarlarını Türkiye’deki kullanıcıyı dışarıda bırakacak biçimde kurarız.',
      ],
      sources: [['Uluslararası sağlık turizmi yönetmeliği, 8. madde', RULE]],
    },
    {
      id: 'fransa-influencer-kurali',
      kicker: 'Reklam sınırı',
      title: 'Estetikte influencer reklamı neden riskli?',
      text: [
        'Fransa, ücretli sosyal medya tanıtımını 9 Haziran 2023 tarihli yasayla düzenledi. Yasanın 4. maddesi estetik cerrahi tanıtımına sınır getiriyor. Senato raporu, bu yasağın kişilerin sağlığı için risk bulunan durumlara göre netleştirilmesinin planlandığını yazıyor.',
        'Bizim önerimiz sade: tedavi karşılığı paylaşım ve indirim kodu yok. Doktorun kendisi Fransızca altyazılı kısa videolarda işlemi, kimlere uygun olmadığını ve iyileşmeyi anlatır. Kliniğin kendi hesabı için de güncel metni hukukçuya kontrol ettirin.',
      ],
      sources: [['Fransa Senatosu raporu 213 (2023-2024), influencer yasasının 4. maddesi (Fransızca)', SENAT]],
    },
    {
      id: 'fransizca-sayfa-icerigi',
      kicker: 'Hedef pazar analizi',
      title: 'Fransızca sağlık turizmi sayfasında neler bulunmalı?',
      text: ['Fransızca metin Türkçeden kelime kelime çevrilmez. Hasta “devis” sözcüğünü arar; bu yalnızca fiyat değil, yapılacak işlemi satır satır gösteren yazılı tekliftir.'],
      table: {
        head: ['Bölüm', 'Hastanın sorusu', 'Hazırlanacak içerik'],
        rows: [
          ['Devis', 'Tam olarak neye para ödüyorum?', 'İşlem, malzeme, konaklama ve hariç kalanlar ayrı satırda'],
          ['Praticien', 'Beni kim tedavi edecek?', 'Hekimin adı, uzmanlığı ve konuştuğu diller'],
          ['Suivi', 'Eve dönünce kime yazacağım?', 'Kontrol günleri ve Fransızca iletişim saati'],
          ['Risques', 'Ne ters gidebilir?', 'Hekim onaylı risk listesi ve acil durum adımları'],
        ],
      },
    },
    {
      id: 'fransa-sigorta-sorusu',
      kicker: 'Sigorta',
      title: 'Fransız sigortası Türkiye’deki tedaviyi öder mi?',
      text: [
        'Cleiss’e göre Türkiye’deki kısa kalışta Fransız sigortası yalnızca beklenmedik bakımın masrafını sonradan ödeyebilir; bu da bir hak değil, bir olasılıktır. Planlı tedaviye gelen hastaya “sigortanız karşılar” denmemelidir.',
        'Sayfaya kısa bir cümle ekleyin: planlı tedavinin masrafı hastaya aittir, istisna için kendi kurumuna yazılı sormalıdır. Bu açıklık teklif aşamasında yaşanacak anlaşmazlığı önler.',
      ],
      sources: [['Cleiss: Türkiye’de geçici kalış ve sağlık masrafı (Fransızca)', CLEISS]],
    },
    {
      id: 'fransa-saglik-turizmi-seo',
      kicker: 'SEO ve GEO',
      title: 'Fransa sağlık turizmi SEO çalışması nereden başlar?',
      text: [
        'Search Console’da Fransa’dan gelen aramaları ayırarak başlarız. Hangi tedavinin arandığını gördükten sonra o branşın Fransızca sayfasını yazar, diğer dillerle hreflang bağlantısını kurarız.',
        'Sonraki içerikler hastanın gerçek sorularından çıkar: işlem kaç gün sürer, uçuşa ne zaman izin verilir, evrak hangi dilde verilir? Çalışma biçimimiz [uluslararası SEO](/hizmetler/uluslararasi-seo-hizmeti), [GEO](/saglik-turizmi-geo) ve [dijital pazarlama](/saglik-turizmi-dijital-pazarlama) sayfalarında açıklanır.',
      ],
    },
    {
      id: 'fransa-cok-dilli-crm',
      kicker: 'Başvuru takibi',
      title: 'Çok dilli CRM ne işe yarar?',
      text: ['Fransızca soruya iki gün sonra İngilizce cevap verilirse reklam doğru çalışsa bile hasta gider. [CRM](/hizmetler/saglik-turizmi-crm-yazilimi) bu yüzden kampanyadan önce kurulur.'],
      steps: [
        ['Dile göre yönlendirme', 'Form dili kayda geçer ve başvuru Fransızca bilen kişiye düşer.'],
        ['Onaylı cevaplar', 'Sık sorulan sorular için hekimin onayladığı Fransızca metinler hazır tutulur.'],
        ['Ülke raporu', 'Fransa, Belçika ve İsviçre başvuruları ayrı sayılır; kayıp nedeni yazılır.'],
      ],
    },
  ],
};

const FR_EN = {
  h1: 'France health tourism marketing and advertising strategy',
  metaDesc: 'Health tourism marketing plan for France: French pages and ads, influencer limits, the insurance question, SEO, GEO and inquiry tracking in a multilingual CRM.',
  overview: 'In France the limits on promoting cosmetic care are tight and influencer promotion is restricted by law. A French information page, search ads and quick replies in French are a safer use of budget here.',
  faq: [
    { q: 'Can we work with a French influencer?', a: 'We advise against it for cosmetic procedures. France restricted paid promotion in this field with the law of 9 June 2023 and later revised the scope. Ask a lawyer practising in France about the current text first.' },
    { q: 'Will one French page serve Belgium and Switzerland too?', a: 'The treatment text can be shared. Insurance, phone, currency and advertising rules differ by country, so those parts and the campaigns should be split.' },
    { q: 'Is an English page not enough?', a: 'Sending a French search to an English page breaks the link between ad and page. If budget is limited, prepare one branch fully in French instead of translating the whole site.' },
  ],
  cta: 'Request a France plan',
  sections: [
    {
      id: 'fransa-saglik-turizmi-reklamlari-nasil',
      kicker: 'Short answer',
      title: 'How do you plan health tourism ads for France?',
      text: [
        'Choose the branch first, then the channel. People looking for dental care, a [hair transplant](/sac-ekimi-reklam-ajansi) or [eye treatment](/goz-klinigi-reklam-ajansi) use different words and want different documents. A single “treatment in Turkey” page half-answers all three.',
        'Ads run only for a facility with an [authorisation](/saglik-turizmi-yetki-belgesi) and through a separate channel aimed abroad. We set account, location and language so that users in Turkey are excluded.',
      ],
      sources: [['Turkish health tourism regulation, article 8 (Turkish)', RULE]],
    },
    {
      id: 'fransa-influencer-kurali',
      kicker: 'Advertising limit',
      title: 'Why is influencer promotion of cosmetic care risky?',
      text: [
        'France regulated paid social media promotion with the law of 9 June 2023. Article 4 limits the promotion of cosmetic surgery. A Senate report says the ban was to be clarified so that it applies where there may be risks to people’s health.',
        'Our advice is simple: no posts in exchange for treatment and no discount codes. The doctor explains the procedure, who it does not suit and recovery in short videos with French subtitles. Have a lawyer check the current text for the clinic’s own account too.',
      ],
      sources: [['French Senate report 213 (2023-2024) on article 4 of the influencer law (French)', SENAT]],
    },
    {
      id: 'fransizca-sayfa-icerigi',
      kicker: 'Market analysis',
      title: 'What belongs on a French health tourism page?',
      text: ['French copy is not a word-for-word translation. Patients look for a “devis”, which is more than a price: it is a written quote that lists the work line by line.'],
      table: {
        head: ['Section', 'Patient’s question', 'Content to prepare'],
        rows: [
          ['Devis', 'What exactly am I paying for?', 'Procedure, materials, accommodation and exclusions on separate lines'],
          ['Praticien', 'Who will treat me?', 'Doctor’s name, specialty and languages spoken'],
          ['Suivi', 'Who do I write to once I am home?', 'Check-up dates and hours for contact in French'],
          ['Risques', 'What can go wrong?', 'Doctor-approved list of risks and emergency steps'],
        ],
      },
    },
    {
      id: 'fransa-sigorta-sorusu',
      kicker: 'Insurance',
      title: 'Does French insurance pay for treatment in Turkey?',
      text: [
        'According to Cleiss, French insurance may reimburse only unexpected care during a short stay in Turkey, and this is a possibility rather than a right. Never tell a patient coming for planned treatment that “your insurance covers it”.',
        'Add one short sentence to the page: planned treatment is paid by the patient, who should ask their own fund in writing about exceptions. It prevents disputes at the quote stage.',
      ],
      sources: [['Cleiss: temporary stay in Turkey and health costs (French)', CLEISS]],
    },
    {
      id: 'fransa-saglik-turizmi-seo',
      kicker: 'SEO and GEO',
      title: 'Where does SEO for France begin?',
      text: [
        'We start by isolating searches from France in Search Console. Once we see which treatment is searched, we write that branch page in French and connect it to the other languages with hreflang.',
        'Later content comes from real patient questions: how many days does it take, when may I fly, in which language are the documents? Our method is described under [international SEO](/hizmetler/uluslararasi-seo-hizmeti), [GEO](/saglik-turizmi-geo) and [digital marketing](/saglik-turizmi-dijital-pazarlama).',
      ],
    },
    {
      id: 'fransa-cok-dilli-crm',
      kicker: 'Inquiry tracking',
      title: 'What does a multilingual CRM do?',
      text: ['If a French question gets an English reply two days later, the patient leaves even when the ad worked. That is why the [CRM](/hizmetler/saglik-turizmi-crm-yazilimi) is set up before the campaign.'],
      steps: [
        ['Routing by language', 'The form language is saved and the inquiry goes to a French speaker.'],
        ['Approved replies', 'Doctor-approved French texts are ready for common questions.'],
        ['Country report', 'France, Belgium and Switzerland are counted separately, with the reason for each lost inquiry.'],
      ],
    },
  ],
};

const NL_TR = {
  h1: 'Hollanda sağlık turizmi pazarlama ve Benelüks stratejisi',
  metaDesc: 'Hollanda sağlık turizmi pazarlama planı: Felemenkçe sayfa, Hollanda hükümetinin beş sorusu, Belçika farkı, çok dilli SEO, reklam ve başvuru takibi.',
  overview: 'Hollanda hükümeti, yurt dışında estetik işlem yaptıracak kişiye beş konuda bilgi istemesini söylüyor. Bu beş cevabı Felemenkçe ve açık veren klinik, güven sorusunu reklamdan önce çözer.',
  faq: [
    { q: 'Hollandalı hastaya İngilizce sayfa yeterli mi?', a: 'İngilizce ile test başlatabilirsiniz, fakat onam, risk ve kontrol metinleri hastanın iyi anladığı dilde olmalıdır. Test sonuç verirse o branşın Felemenkçe sayfasını yazarız.' },
    { q: 'Flaman bölgesi için Hollanda reklamı kullanılabilir mi?', a: 'Hayır, ayrı ele alıyoruz. Dil benzer olsa da Belçika’nın plastik cerrahi reklamı konusundaki kuralları daha serttir.' },
    { q: 'Hollanda için ilk ay bütçesi ne olmalı?', a: 'Rakamı branş ve gerçek tık maliyeti belirler. Tek branşla küçük bir test yapar, nitelikli başvuru maliyetini görmeden bütçeyi artırmayız.' },
  ],
  cta: 'Hollanda planı isteyin',
  sections: [
    {
      id: 'hollanda-saglik-turizmi-pazarlama-nedir',
      kicker: 'Kısa cevap',
      title: 'Hollanda sağlık turizmi pazarlama planında neler var?',
      text: [
        'Felemenkçe tedavi sayfası, arama reklamı, doktorun kendi anlatımı ve başvuru takibi var. Sırayı da bu biçimde kurarız: sayfa hazır olmadan reklam açılmaz.',
        'Bu sayfa kliniklere yöneliktir. Pazarın genel anlatımı [Hollanda sağlık turizmi rehberinde](/hollanda-saglik-turizmi) yer alır.',
      ],
    },
    {
      id: 'hollanda-bes-soru',
      kicker: 'Hedef pazar analizi',
      title: 'Hollanda hükümeti hastaya hangi beş soruyu sorduruyor?',
      text: ['Rijksoverheid, yurt dışındaki sağlık kuruluşlarının Hollanda yasasına tabi olmadığını ve denetim kurumu IGJ’nin yalnızca Hollanda’daki işlemlere baktığını yazıyor. Sorumluluğun hastada olduğunu belirtip şu bilgileri istemesini öneriyor.'],
      table: {
        head: ['İstenen bilgi', 'Felemenkçe sayfadaki yeri'],
        rows: [
          ['İşlemin kendisi', 'Adım adım anlatım, süre ve kimlere uygun olmadığı'],
          ['Riskler', 'Sayfanın üst yarısında, küçük yazıya saklanmadan'],
          ['Hizmeti verenin uzmanlığı', 'Hekim sayfası, diploma ve uzmanlık bilgisi'],
          ['Sonraki bakım', 'Hollanda’ya dönüşten sonraki kontrol planı'],
          ['Şikâyet yolu', 'Yazılacak adres, cevap süresi ve Türkiye’deki resmî başvuru yolu'],
        ],
      },
      sources: [['Rijksoverheid: yurt dışında estetik işlem (Felemenkçe)', NLGOV]],
    },
    {
      id: 'beneluks-farki',
      kicker: 'Benelüks',
      title: 'Benelüks sağlık turizmi için tek kampanya neden yetmez?',
      text: [
        'Hollanda, Belçika ve Lüksemburg yan yana dursa da aynı pazar değildir. Belçikalı tüketici kuruluşu Testaankoop, ülkede plastik cerrahi reklamının yasak olduğunu ve Google ile Meta reklam arşivlerini kontrol ettiğini yazıyor.',
        'Bu yüzden Flaman bölgesini Hollanda kampanyasına eklemeyiz. Belçika ayrı hukuk kontrolü, ayrı metin ve çoğu zaman Felemenkçe ile birlikte Fransızca ister. Lüksemburg için önce mevcut aramalara bakarız; talep yoksa sayfa açmayız.',
      ],
      sources: [['Testaankoop: plastik cerrahi klinikleri araştırması, 2025 (Felemenkçe)', TESTA]],
    },
    {
      id: 'hollanda-saglik-turizmi-reklamlari-kurulum',
      kicker: 'Reklam',
      title: 'Hollanda sağlık turizmi reklamları nasıl kurulur?',
      text: ['Az sayıda kelimeyle, tek branşla başlanır. Örneğin [saç ekimi](/sac-ekimi-reklam-ajansi) ve [diş tedavisi](/dis-klinigi-reklam-ajansi) aynı reklam grubuna girmez.'],
      steps: [
        ['Arama reklamı', '“Haartransplantatie Turkije” gibi ülkeyi seçmiş aramalar önce gelir. Genel bilgi aramaları içerikle karşılanır.'],
        ['Reklam metni', 'Süre, hekim ve kontrol planı yazılır. Kesin sonuç, sahte indirim ve korkutan ifade kullanılmaz.'],
        ['Yeniden pazarlama', 'Sitenin onay ayarına, platformun sağlık verisi kuralına ve hukuk kontrolüne göre kurulur.'],
      ],
    },
    {
      id: 'hollanda-cok-dilli-seo',
      kicker: 'SEO',
      title: 'Hollanda sağlık turizmi SEO ve çok dilli SEO',
      text: [
        'Felemenkçe sayfa kendi adresinde durur, diğer dillerle hreflang üzerinden bağlanır. Belçika’ya ayrı metin yazıldığında nl-NL ve nl-BE sürümleri ayrılır; aynı metni iki adrese koymayız.',
        'Beş soruya kısa ve kaynaklı cevap vermek yapay zekâ aramalarında da işe yarar, çünkü alıntılanabilecek net bir cümle bırakır. Teknik kurulum [uluslararası SEO](/hizmetler/uluslararasi-seo-hizmeti), cevap yapısı [GEO](/saglik-turizmi-geo) hizmetindedir.',
      ],
    },
    {
      id: 'hollanda-basvuru-olcumu',
      kicker: 'Ölçüm',
      title: 'İlk üç ayda neyi ölçeriz?',
      text: [
        'Felemenkçe ve İngilizce sayfayı yan yana karşılaştırırız: hangisinden gelen başvuru doktor incelemesine kadar ilerliyor? Karar tık sayısına değil bu orana göre verilir.',
        'Kayıtlar [sağlık turizmi CRM](/hizmetler/saglik-turizmi-crm-yazilimi) içinde ülke, dil ve branşla tutulur. Tanıtımın Türkçe dışında bir dille ve ayrı mecradan yapılması gibi yönetmelik şartları da aynı kontrol listesinde yer alır.',
      ],
      sources: [['Resmî Gazete 33075: sağlık turizmi yönetmeliği', RULE]],
    },
  ],
};

const NL_EN = {
  h1: 'Netherlands health tourism marketing and Benelux strategy',
  metaDesc: 'Health tourism marketing for the Netherlands: a Dutch page, the government’s five questions, how Belgium differs, multilingual SEO, ads and inquiry tracking.',
  overview: 'The Dutch government tells people considering a cosmetic procedure abroad to ask about five things. A clinic that answers all five openly in Dutch settles the trust question before the ad does.',
  faq: [
    { q: 'Is an English page enough for Dutch patients?', a: 'You can start a test in English, but consent, risk and check-up texts must be in a language the patient understands well. If the test works, we write that branch page in Dutch.' },
    { q: 'Can Dutch ads be used for Flanders?', a: 'No, we treat it separately. The language is similar, but Belgium has stricter rules on advertising plastic surgery.' },
    { q: 'What budget do we need for the first month?', a: 'The branch and real click costs decide. We run a small test with one branch and do not raise the budget before seeing the cost of a qualified inquiry.' },
  ],
  cta: 'Request a Netherlands plan',
  sections: [
    {
      id: 'hollanda-saglik-turizmi-pazarlama-nedir',
      kicker: 'Short answer',
      title: 'What is in a marketing plan for the Netherlands?',
      text: [
        'A treatment page in Dutch, search ads, the doctor’s own explanation and inquiry tracking. That is also the order: ads do not start before the page is ready.',
        'This page is for clinics. A general description of the market is in our [Netherlands health tourism guide](/hollanda-saglik-turizmi).',
      ],
    },
    {
      id: 'hollanda-bes-soru',
      kicker: 'Market analysis',
      title: 'Which five questions does the Dutch government suggest?',
      text: ['Rijksoverheid writes that providers abroad are not covered by Dutch law and that the inspectorate IGJ only supervises procedures in the Netherlands. It says the responsibility lies with the patient and suggests asking for this information.'],
      table: {
        head: ['Information to ask for', 'Where it goes on the Dutch page'],
        rows: [
          ['The procedure itself', 'Step-by-step explanation, duration and who it does not suit'],
          ['Risks', 'In the top half of the page, not hidden in small print'],
          ['The provider’s expertise', 'Doctor page with degree and specialty'],
          ['Aftercare', 'Check-up plan after returning to the Netherlands'],
          ['What to do with a complaint', 'Contact address, reply time and the official route in Turkey'],
        ],
      },
      sources: [['Rijksoverheid: cosmetic procedure abroad (Dutch)', NLGOV]],
    },
    {
      id: 'beneluks-farki',
      kicker: 'Benelux',
      title: 'Why is one Benelux campaign not enough?',
      text: [
        'The Netherlands, Belgium and Luxembourg are neighbours, not one market. The Belgian consumer organisation Testaankoop writes that advertising plastic surgery is banned in Belgium and that it checked the Google and Meta ad libraries.',
        'So we do not add Flanders to the Dutch campaign. Belgium needs its own legal check, its own copy and often French as well as Dutch. For Luxembourg we look at existing searches first and open no page without demand.',
      ],
      sources: [['Testaankoop: investigation of plastic surgery clinics, 2025 (Dutch)', TESTA]],
    },
    {
      id: 'hollanda-saglik-turizmi-reklamlari-kurulum',
      kicker: 'Advertising',
      title: 'How are ads for the Netherlands set up?',
      text: ['We begin with few keywords and one branch. [Hair transplant](/sac-ekimi-reklam-ajansi) and [dental treatment](/dis-klinigi-reklam-ajansi), for example, never share an ad group.'],
      steps: [
        ['Search ads', 'Searches that already name the country, such as “haartransplantatie Turkije”, come first. General questions are answered with content.'],
        ['Ad copy', 'It states duration, doctor and check-up plan. No certain results, fake discounts or frightening wording.'],
        ['Remarketing', 'Set up according to the site’s consent settings, the platform’s health data rules and a legal check.'],
      ],
    },
    {
      id: 'hollanda-cok-dilli-seo',
      kicker: 'SEO',
      title: 'SEO in Dutch and other languages',
      text: [
        'The Dutch page has its own address and is linked to the other languages through hreflang. When Belgium gets its own copy, nl-NL and nl-BE are separated; we never place the same text at two addresses.',
        'Short, sourced answers to the five questions also help in AI search because they leave a clear sentence to quote. Technical setup is part of [international SEO](/hizmetler/uluslararasi-seo-hizmeti); answer structure is part of [GEO](/saglik-turizmi-geo).',
      ],
    },
    {
      id: 'hollanda-basvuru-olcumu',
      kicker: 'Measurement',
      title: 'What do we measure in the first three months?',
      text: [
        'We compare the Dutch and English pages side by side: which one brings inquiries that reach a doctor’s review? That rate decides, not the number of clicks.',
        'Records are kept by country, language and branch in the [health tourism CRM](/hizmetler/saglik-turizmi-crm-yazilimi). Regulatory conditions, such as promotion in a language other than Turkish and on a separate channel, are on the same checklist.',
      ],
      sources: [['Official Gazette 33075: Turkish health tourism regulation (Turkish)', RULE]],
    },
  ],
};

export const MARKET_PAGES = {
  'ingiltere-saglik-turizmi-reklamlari': UK_PAGE,
  'almanya-saglik-turizmi-reklamlari': { tr: DE_TR, en: DE_EN },
  'fransa-saglik-turizmi-reklamlari': { tr: FR_TR, en: FR_EN },
  'hollanda-saglik-turizmi-reklamlari': { tr: NL_TR, en: NL_EN },
};
