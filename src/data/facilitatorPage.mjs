// /saglik-turizmi-araci-kurulus-pazarlama sayfasının iki dilde gövde metni (BranchDetailPage.tsx ve scripts/prerender.js).
// Dayanaklar (24.12.2026'da okundu): Resmî Gazete 32882 madde 4-6, Resmî Gazete 33075 madde 8.
// Sınır: yetkili aracı kuruluşa sunulan pazarlama ve CRM hizmeti. Kuruluş ve belge başvurusu rehberlerdedir.

const REG_TOURISM = 'https://www.resmigazete.gov.tr/eskiler/2025/04/20250426-2.htm';
const REG_PROMOTION = 'https://www.resmigazete.gov.tr/eskiler/2025/11/20251112-2.htm';

export const FACILITATOR_TR = {
  cta: 'Başvuru akışınızı birlikte çıkaralım',
  sections: [
    {
      id: 'acente-icin-ajans',
      kicker: 'Hizmet',
      title: 'Sağlık turizmi acentası için pazarlama ajansı ne yapar?',
      image: 'hero_health_tech',
      alt: 'Hekim ve sağlık turizmi ekibi, dijital dünya haritası üzerinde hedef ülkeleri inceliyor',
      text: [
        'Sağlık turizmi aracı kuruluş pazarlama, kliniğin değil sizin işinizi anlatır: danışmanlık, tesis organizasyonu, konaklama ve transfer. Web sitenizi, reklamınızı ve başvuru takibini bu role göre kurarız.',
        'Overseas aracı kuruluş veya seyahat acentesi değildir. Yetki belgesi vermeyiz, hastane aracılığı yapmayız. Yetkili kuruluşlara reklam, web sitesi, arama ve CRM hizmeti veren bir [sağlık turizmi reklam ajansıyız](/).',
      ],
    },
    {
      id: 'iletisim-siniri',
      kicker: 'Kurallar',
      title: 'Aracı kuruluş tanıtımda ne söyleyebilir?',
      text: ['Yönetmelik aracı kuruluşa reklam hakkı tanır, ama sağlık tesisi gibi görünmesine izin vermez. Bir sağlık turizmi acentası reklam ajansı bu ayrımı her sayfada ve reklamda korumalıdır.'],
      table: {
        head: ['Konu', 'Kural', 'Sitede karşılığı'],
        rows: [
          ['Rol', 'Sağlık tesisi izlenimi verilemez', '“Sağlık tesisi değiliz” cümlesi açıkça yazılır'],
          ['Anlaşmalı tesis', 'Hizmeti protokol imzalanan tesisin verdiği belirtilir', 'Tesisin adı ve resmî sitesi gösterilir'],
          ['Yetki belgesi', 'Sitede veya sosyal medyada yayımlanır', 'Belge herkesin görebileceği yere konur'],
          ['Site adresi', 'Ticari unvanı, işletme adını veya kısaltmasını taşır', 'Alan adı yayından önce kontrol edilir'],
          ['Reklam', 'Türkçe dışındaki dillerde, yurt dışına yapılır', 'Türkiye ve otomatik hedef kitle kapatılır'],
        ],
      },
      sources: [['Resmî Gazete 33075, madde 8: yurt dışına yönelik tanıtım', REG_PROMOTION]],
    },
    {
      id: 'acente-web-sitesi',
      kicker: 'Web sitesi',
      title: 'Sağlık turizmi acentesi web sitesinde ne olmalı?',
      text: [
        'Aracı kuruluş web sitesi klinik sitesinin kopyası olmamalıdır. Ziyaretçi önce kiminle konuştuğunu, tedaviyi kimin vereceğini ve sizin hangi işi üstlendiğinizi anlamak ister.',
        'Tasarım, çok dilli yapı ve form tarafını [sağlık turizmi web sitesi tasarımı](/hizmetler/web-sitesi-landing-page) hizmetimizle birlikte yürütürüz.',
      ],
      table: {
        head: ['Sayfa', 'Ne anlatır?', 'Sık yapılan hata'],
        rows: [
          ['Biz kimiz', 'Aracı kuruluş olduğunuzu, unvanınızı ve belgenizi', 'Klinikmiş gibi “hastanemiz” demek'],
          ['Hizmetlerimiz', 'Danışmanlık, konaklama, transfer, tercüme ve takip', 'Tedaviyi kendi hizmetiniz gibi yazmak'],
          ['Anlaşmalı tesisler', 'Protokolü süren tesislerin adı ve resmî sitesi', 'Protokolü biten tesisi yayında bırakmak'],
          ['Süreç', 'İlk mesajdan eve dönüşe kadar kimin ne yaptığını', 'Tıbbi soruya acente adına cevap vermek'],
          ['Başvuru', 'Ülke, dil ve ilgilenilen alanı soran kısa form', 'Açık formda sağlık raporu istemek'],
        ],
      },
    },
    {
      id: 'baslamadan-once',
      kicker: 'Hazırlık',
      title: 'Reklamdan önce hangi bilgiler gerekir?',
      text: [
        'Geçerli [sağlık turizmi yetki belgesi](/saglik-turizmi-yetki-belgesi), protokol imzaladığınız tesisler, hedef ülke ve yanıt verebildiğiniz diller. Bunlardan biri eksikse önce onu tamamlamanızı öneririz.',
        'Belge sürecindeyseniz [aracı kuruluş yetki belgesi şartlarına](/blog/saglik-turizmi-araci-kurulus-yetki-belgesi), [başvuru formlarına](/blog/saglik-turizmi-yetki-belgesi-basvuru-formlari) ve [TÜRSAB belgesiyle farkına](/blog/tursab-saglik-turizmi-belgesi-farki) bakın. İşe yeni başlıyorsanız [acenta nasıl kurulur](/saglik-turizmi-acentesi-acmak) rehberi, belgeli kuruluşları görmek için [sorgulama rehberi](/blog/turkiyede-saglik-turizmi-yapan-acentalar) yardımcı olur. İşin günlük akışı ve gelir modeli [sağlık turizmi acentaları nasıl çalışır](/saglik-turizmi/acentalari) yazısında. Hangi belgenin size gerektiğini [seyahat acentası ile aracı kuruluş farkında](/saglik-turizmi/acente-araci-kurum-farki), gider ve gelir hesabını [sağlık turizmi şirketi kurmak](/blog/saglik-turizmi-sirketi-kurmak) rehberinde bulabilirsiniz. Antalya’da çalışıyorsanız [Antalya acentaları](/antalya-saglik-turizmi/acentalari) yazısı kliniklerin sizde neyi kontrol ettiğini gösterir.',
      ],
    },
    {
      id: 'acente-crm',
      kicker: 'CRM',
      title: 'Sağlık turizmi acente CRM neyi takip eder?',
      image: 'crm_ai_dashboard',
      alt: 'Ülkelere göre başvuruları, aday hunisini ve kanal dağılımını gösteren örnek sağlık turizmi CRM paneli',
      text: [
        'Klinikten farklı olarak başvuruyu bir de doğru tesise yönlendirmeniz gerekir. Bu yüzden kayıtta kaynak ve ülke yanında hangi tesise, ne zaman ve hangi izinle iletildiği de bulunur.',
        'Yönetmelik aracı kuruluştan en az iki yabancı dilde, 7 gün 24 saat çağrı karşılayacak bir altyapı ya da bunu sağlayan çağrı merkeziyle sözleşme ister. [CRM](/hizmetler/saglik-turizmi-crm-yazilimi) ve [chatbot](/blog/saglik-turizminde-chatbot) bu ekibin yerini tutmaz; gelen talebin kaybolmamasına yardım eder.',
      ],
      sources: [['Resmî Gazete 32882, madde 6: aracı kuruluşun hizmet standartları', REG_TOURISM]],
    },
    {
      id: 'surec',
      kicker: 'Süreç',
      title: 'Aracı kuruluş dijital pazarlama çalışması nasıl ilerler?',
      text: ['Bütün tesisleri ve ülkeleri aynı anda açmayız. Önce ekibinizin iyi yönetebildiği bir hizmetle başlarız.'],
      steps: [
        ['Tek hat seçeriz', 'Bir ülke, bir dil ve protokolü olan bir tesisle başlarız.'],
        ['Siteyi ve reklamı kurarız', 'Sayfa hizmetin kimden alınacağını açıkça yazar. Reklamı [reklam yönetimi](/hizmetler/performans-pazarlama) düzeninde yürütürüz.'],
        ['Yönlendirmeyi ölçeriz', 'İlk yanıtı, tesise iletilen ve tesisin uygun bulduğu başvuruyu ayrı sayar, sonra yeni hat açarız.'],
      ],
    },
  ],
};

export const FACILITATOR_EN = {
  cta: 'Map your inquiry process with us',
  sections: [
    {
      id: 'acente-icin-ajans',
      kicker: 'Service',
      title: 'What does a marketing agency do for medical tourism facilitators?',
      image: 'hero_health_tech',
      text: [
        'Marketing for a facilitator explains your work, not the clinic’s: advice, coordination with the facility, accommodation and transfers. We build your website, ads and inquiry tracking around that role.',
        'Overseas is not a facilitator or travel agency. We do not issue authorisations or refer patients to hospitals. We are a [medical tourism advertising agency](/) that provides advertising, websites, search and CRM to authorised organisations.',
      ],
    },
    {
      id: 'iletisim-siniri',
      kicker: 'Rules',
      title: 'What can a facilitator say in its promotion?',
      text: ['The Turkish regulation lets facilitators advertise but not present themselves as a health facility. That distinction must be clear on every page and in every ad.'],
      table: {
        head: ['Topic', 'Rule', 'On your website'],
        rows: [
          ['Role', 'You must not look like a health facility', 'A clear statement that you are not a health facility'],
          ['Partner facility', 'State that the facility with a signed protocol provides the care', 'Show the facility’s name and official website'],
          ['Authorisation', 'Publish it on your website or social media', 'Place the certificate where everyone can see it'],
          ['Web address', 'Must carry the trade name, business name or an abbreviation', 'Check the domain before launch'],
          ['Advertising', 'Aimed abroad, in languages other than Turkish', 'Exclude Türkiye and switch off automatic audiences'],
        ],
      },
      sources: [['Official Gazette 33075, article 8: promotion aimed abroad (in Turkish)', REG_PROMOTION]],
    },
    {
      id: 'baslamadan-once',
      kicker: 'Preparation',
      title: 'What do you need before advertising?',
      text: ['A valid health tourism authorisation, facilities with a signed protocol, a target country and the languages you can reply in. If one of these is missing, we recommend completing it first. For the daily workflow and revenue model, read [how health tourism agencies work](/saglik-turizmi/acentalari). To see which licence you need, read [travel agency or facilitator](/saglik-turizmi/acente-araci-kurum-farki); for costs and income, read [starting a health tourism company](/blog/saglik-turizmi-sirketi-kurmak). If you work in Antalya, our guide to [agencies in Antalya](/antalya-saglik-turizmi/acentalari) shows what clinics check about you.'],
    },
    {
      id: 'acente-crm',
      kicker: 'CRM',
      title: 'What does a facilitator CRM track?',
      image: 'crm_ai_dashboard',
      text: [
        'Unlike a clinic, you also have to route each inquiry to the right facility. So the record shows the source and country, and also which facility received it, when, and with what consent.',
        'The regulation requires facilitators to answer calls 24 hours a day, seven days a week in at least two foreign languages, or to have a contract with a call centre that can. A [CRM](/hizmetler/saglik-turizmi-crm-yazilimi) or chatbot does not replace that team; it helps make sure no request is lost.',
      ],
      sources: [['Official Gazette 32882, article 6: service standards (in Turkish)', REG_TOURISM]],
    },
    {
      id: 'surec',
      kicker: 'Process',
      title: 'How does the work progress?',
      text: ['We do not open every facility and country at once. We start with one service your team can manage well.'],
      steps: [
        ['Choose one line', 'We start with one country, one language and one facility with a signed protocol.'],
        ['Build the site and ads', 'The page clearly says who provides the care. Ads follow our [advertising management](/hizmetler/performans-pazarlama) process.'],
        ['Measure the routing', 'We count first replies, inquiries sent to the facility and those it found suitable, then open a new line.'],
      ],
    },
  ],
};
