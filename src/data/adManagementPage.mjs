// /hizmetler/performans-pazarlama sayfasının Türkçe ve İngilizce gövde metni.
// Kullanan yerler: AdManagementSections.tsx (iki dil) ve scripts/prerender.js (Türkçe statik HTML).
// Sınır: burada ücretli reklamın bütünü anlatılır. Yalnız Google /saglik-turizmi-google-ads,
// yalnız Meta /saglik-turizmi-meta-reklamlari, bütün kanallar /saglik-turizmi-dijital-pazarlama sayfasınındır.
import { splitLinks } from './healthTourismSeoPage.mjs';

export const AD_MANAGEMENT_TR = {
  sections: [
    {
      id: 'reklam-planlama',
      kicker: 'Planlama',
      title: 'Sağlık turizmi reklamları nasıl planlanır?',
      image: 'hero_health_tech',
      alt: 'Hekim ve sağlık turizmi ekibi, dijital dünya haritası üzerinde hedef ülkeleri inceliyor',
      text: [
        'Sağlık turizmi reklam yönetimi, yurt dışında tedavi arayan kişiye doğru ülkede, doğru dilde ulaşmak ve gelen başvuruyu sonuca kadar izlemektir. Plan dört kararla başlar: hangi ülke, hangi tedavi, hangi platform ve başvuruya kim cevap verecek.',
        'İlk dönemde tek ülke ve tek tedaviyle başlamayı öneririz. Böylece bütçe bölünmez, hangi reklamın işe yaradığı da daha kolay görülür. Adımları kendiniz görmek isterseniz [sağlık turizmi reklamı nasıl verilir](/saglik-turizmi-reklami-nasil-verilir) rehberini okuyabilirsiniz.',
      ],
    },
    {
      id: 'yetki-kontrolu',
      kicker: 'Yayından önce',
      title: 'Reklama başlamadan yetki ve ülke kontrolü',
      text: [
        'Türkiye’deki kurallar, yurt dışına yönelik sponsorlu sağlık tanıtımını yetkili sağlık tesisi ve aracı kuruluşlar için, Türkçe dışındaki dillerde ve Türkiye’yi hedeflemeden mümkün kılar. Bu yüzden ilk işimiz [yetki belgenizi](/saglik-turizmi-yetki-belgesi) ve reklamın çıkacağı hesapla siteyi kontrol etmektir.',
        'Ardından hedef ülkenin sağlık reklamı kurallarına ve platformun politikasına bakarız. Tedavi sonucu vaadi, üstünlük iddiası veya kaynağı olmayan rakam içeren metni yayına almayız. Ayrıntılar [reklam mevzuatı rehberinde](/blog/saglik-turizmi-reklam-mevzuati-2026). Bu kontrol hukuki görüş yerine geçmez; son onay kurumunuzundur.',
      ],
    },
    {
      id: 'platform-secimi',
      kicker: 'Platformlar',
      title: 'Google Ads mi, Meta reklamları mı?',
      image: 'aesthetic_case_visual',
      alt: 'Estetik klinik ekibi dijital masada tedavi planı üzerinde çalışıyor',
      text: [
        'Google’da kişi zaten arıyordur; reklam onun sorusuna cevap verir. Instagram ve Facebook’ta ise henüz aramayan kişiye kliniği, hekimi ve süreci tanıtırsınız. İkisinin başarısı aynı ölçüyle değerlendirilmez.',
        'Yalnız birini istiyorsanız ayrıntı için [Google Ads yönetimi](/saglik-turizmi-google-ads) ve [Meta reklamları](/saglik-turizmi-meta-reklamlari) sayfalarına bakabilirsiniz. Bu sayfa, reklam platformlarının tek bütçeyle birlikte yönetilmesini anlatır. ChatGPT için durum farklıdır; [ChatGPT’de sağlık reklamı](/blog/saglik-turizminde-chatgpt-reklami-verilebilir-mi) yazısında açıkladık.',
      ],
      table: {
        head: ['Platform', 'Ne zaman seçeriz?', 'Neye dikkat ederiz?'],
        rows: [
          ['Google Ads', 'Hedef dilde tedavi araması varsa', 'Bilgi arayanla klinik arayanı ayırmak, ilgisiz aramaları dışlamak'],
          ['Meta (Instagram, Facebook)', 'Hekimi ve kliniği görüntüyle tanıtmak gerekiyorsa', 'Hasta görüntüsünde izin, kişinin sağlık durumunu ima eden cümleler'],
          ['Yandex Ads', 'Rusça konuşulan pazarlar hedefteyse', 'Hesap, ödeme ve ülke koşullarının güncel durumu'],
          ['TikTok Ads', 'Düzenli kısa video üretebiliyorsanız', 'Sağlık kategorisi kısıtları ve yaş hedeflemesi'],
          ['LinkedIn Ads', 'Hasta değil, iş ortağı arıyorsanız', 'Aracı kurum ve sigorta gibi kurumsal hedefler'],
        ],
      },
    },
    {
      id: 'acilis-sayfasi',
      kicker: 'Ülke ve tedavi',
      title: 'Hedef ülke, reklam metni ve açılış sayfası',
      text: [
        'Reklam ne söylüyorsa açılan sayfa da aynı dilde onu anlatmalıdır. Diş tedavisi arayan biri genel ana sayfaya düşerse cevabını kendisi aramak zorunda kalır. Bu nedenle her ülke ve tedavi için ayrı [açılış sayfası](/saglik-turizmi-landing-page) hazırlarız.',
      ],
      table: {
        caption: 'Örnek kampanya tasarımı. Gerçek müşteri kampanyası değildir; her kurum için yeniden hazırlanır.',
        head: ['Ülke ve tedavi', 'Hastanın sorusu', 'Sayfada olması gereken', 'Ölçülen adım'],
        rows: [
          ['İngiltere, diş implantı', 'Kaç kez gelmem gerekiyor, sonrasında kime ulaşırım?', 'Tedavi aşamaları, hekim bilgisi, dönüş sonrası iletişim', 'Form ve WhatsApp başlangıcı'],
          ['Almanya, saç ekimi', 'İşlemi kim yapıyor?', 'Hekimin ve ekibin görevi, tesis bilgisi, Almanca iletişim', 'Ön değerlendirme formu'],
          ['Körfez ülkeleri, obezite cerrahisi', 'Hangi hastanede, takip nasıl olacak?', 'Hastane ve hekim bilgisi, takip planı, refakatçi bilgisi', 'Form ve telefon araması'],
        ],
      },
    },
    {
      id: 'basvuru-karsilama',
      kicker: 'Başvurudan sonra',
      title: 'Gelen başvuruyu kim, nasıl karşılıyor?',
      image: 'crm_software_dashboard',
      alt: 'Uluslararası hasta sürecini, konuşma özetlerini ve otomatik takibi gösteren örnek CRM ekranı',
      text: [
        'Reklam başvuruyu getirir, görüşmeyi ekibiniz yürütür. Yayından önce hangi dilde kimin cevap vereceğini, mesai dışında ne yazılacağını ve ikinci aramanın ne zaman yapılacağını birlikte belirleriz.',
        'Form, WhatsApp ve telefon başvuruları tek kayıtta toplanırsa hangi reklamdan geldiği de görünür. Bunun için [CRM kurulumu](/hizmetler/saglik-turizmi-crm-yazilimi) yapılabilir; mevcut sisteminiz varsa onunla çalışırız. Tıbbi değerlendirme her zaman sağlık ekibinizindir.',
      ],
    },
    {
      id: 'olcum',
      kicker: 'Ölçüm',
      title: 'Performans pazarlama ve iş sonucu nasıl ölçülür?',
      image: 'international_seo_analytics',
      alt: 'Ülkelere göre arama sıralaması ve teknik SEO sonuçlarını gösteren örnek SEO paneli',
      text: [
        'Sağlık turizmi performans pazarlama çalışmasında tıklama sayısı tek başına sonuç değildir. Başvurunun ulaşılabilir olup olmadığına, görüşmeye ve tedaviye ilerleyip ilerlemediğine bakarız. Başvuru başına maliyetin düşmesi, nitelikli başvuru da azalıyorsa iyi haber değildir.',
        'Örnek hesap: 3.000 avro reklam harcaması 60 başvuru getirdiyse başvuru başına maliyet 50 avrodur. Bunların 15’i nitelikliyse nitelikli başvuru 200, 3’ü tedavi olduysa hasta başına medya maliyeti 1.000 avrodur. CAC ise ajans, ekip ve yazılım giderlerini de içerir. Rakamlar yalnız hesabı göstermek içindir.',
        'Formüllerin tamamı [hasta kazanma maliyeti rehberinde](/blog/saglik-turizminde-hasta-kazanma-maliyeti), kampanya ölçümünün ayrıntıları [performans pazarlama rehberinde](/blog/saglik-turizmi-performans-pazarlama).',
      ],
    },
    {
      id: 'reklam-butcesi',
      kicker: 'Bütçe',
      title: 'Sağlık turizmi reklam bütçesi nasıl belirlenir?',
      image: 'crm_ai_dashboard',
      alt: 'Ülkelere göre başvuruları, aday hunisini ve kanal dağılımını gösteren örnek sağlık turizmi CRM paneli',
      text: [
        'Bütçeyi hazır bir rakamdan değil, kapasitenizden çıkarırız: ayda kaç yeni yabancı hasta kabul edebilirsiniz, ekibiniz kaç başvuruya cevap verebilir ve bir hasta için en fazla ne harcayabilirsiniz? Hedef ülkedeki tıklama maliyetini de reklam hesabındaki güncel tahminle kontrol ederiz.',
        'Reklam platformuna ödenen tutar ile yönetim ücreti teklifte ayrı yazılır. Hesaplama adımları için [bütçe rehberine](/blog/saglik-turizmi-reklam-butcesi-nasil-belirlenir) bakabilirsiniz. Reklam dışındaki kanalları da planlıyorsanız [pazarlama rehberi](/blog/saglik-turizmi-pazarlamasi-nasil-yapilir) iyi bir başlangıçtır.',
      ],
    },
    {
      id: 'ilk-30-gun',
      kicker: 'Başlangıç',
      title: 'İlk 30 gün test planı',
      text: ['Süreler, belgeler ve hesap erişimleri hazır olduğunda geçerlidir. Platform incelemesi uzarsa takvim kayar.'],
      steps: [
        ['1–10. gün: Hazırlık', 'Yetki ve ülke kontrolü, hesap erişimleri, açılış sayfası, dönüşüm ölçümü ve başvuru kaydı.'],
        ['11–20. gün: Sınırlı yayın', 'Tek ülke ve tek tedaviyle küçük bütçeli yayın, arama terimlerinin temizlenmesi, cevap düzeninin denenmesi.'],
        ['21–30. gün: Karar', 'Başvuruların ekibinizle tek tek değerlendirilmesi; devam, değiştir veya durdur kararı.'],
      ],
    },
  ],
};

export const AD_MANAGEMENT_EN = {
  sections: [
    {
      id: 'reklam-planlama',
      kicker: 'Planning',
      title: 'How is medical tourism advertising planned?',
      image: 'hero_health_tech',
      text: [
        'Medical tourism advertising management means reaching people who are looking for treatment abroad in the right country and language, and following each inquiry through to its outcome. The plan starts with four decisions: which country, which treatment, which platform and who will answer.',
        'We suggest starting with one country and one treatment. The budget is not split, and it is easier to see which ad works.',
      ],
    },
    {
      id: 'yetki-kontrolu',
      kicker: 'Before launch',
      title: 'Authorisation and country checks before launch',
      text: [
        'Turkish rules allow sponsored health promotion abroad for authorised healthcare facilities and facilitators, in languages other than Turkish and without targeting Türkiye. So we first check your [authorisation certificate](/saglik-turizmi-yetki-belgesi) and the account and website the ads will run from.',
        'We then review the target country’s health advertising rules and the platform’s policy. We do not publish text that promises a treatment result, claims superiority or uses figures without a source. This check is not legal advice; final approval stays with your institution.',
      ],
    },
    {
      id: 'platform-secimi',
      kicker: 'Platforms',
      title: 'Google Ads or Meta Ads?',
      image: 'aesthetic_case_visual',
      text: [
        'On Google, people are already searching and the ad answers their question. On Instagram and Facebook, you introduce the clinic, the physician and the process to people who are not searching yet. The two should not be judged by the same measure.',
        'If you only need one of them, see [Google Ads management](/saglik-turizmi-google-ads) or [Meta Ads](/saglik-turizmi-meta-reklamlari). This page covers managing the platforms together under one budget.',
      ],
      table: {
        head: ['Platform', 'When we choose it', 'What we watch'],
        rows: [
          ['Google Ads', 'People search for the treatment in the target language', 'Separating information searches from clinic searches, excluding irrelevant terms'],
          ['Meta (Instagram, Facebook)', 'The physician and clinic need to be introduced visually', 'Consent for patient images, wording that implies a personal health condition'],
          ['Yandex Ads', 'Russian-speaking markets are a target', 'Current account, payment and country conditions'],
          ['TikTok Ads', 'You can produce short videos regularly', 'Health category restrictions and age targeting'],
          ['LinkedIn Ads', 'You are looking for partners, not patients', 'Business audiences such as facilitators and insurers'],
        ],
      },
    },
    {
      id: 'acilis-sayfasi',
      kicker: 'Country and treatment',
      title: 'Target country, ad copy and landing page',
      text: [
        'The page that opens should continue what the ad says, in the same language. Someone looking for dental treatment who lands on a general homepage has to search for the answer again. That is why we prepare a separate [landing page](/saglik-turizmi-landing-page) for each country and treatment.',
      ],
      table: {
        caption: 'Sample campaign design. This is not a real client campaign; it is prepared again for each institution.',
        head: ['Country and treatment', 'The patient’s question', 'What the page needs', 'Measured step'],
        rows: [
          ['United Kingdom, dental implants', 'How many visits do I need, and who do I contact afterwards?', 'Treatment stages, dentist information, contact after returning home', 'Form and WhatsApp start'],
          ['Germany, hair transplant', 'Who performs the procedure?', 'Role of the physician and team, facility information, contact in German', 'First assessment form'],
          ['Gulf countries, bariatric surgery', 'Which hospital, and how does follow-up work?', 'Hospital and surgeon information, follow-up plan, companion information', 'Form and phone call'],
        ],
      },
    },
    {
      id: 'basvuru-karsilama',
      kicker: 'After the inquiry',
      title: 'Who answers the inquiry, and how?',
      image: 'crm_software_dashboard',
      text: [
        'Advertising brings the inquiry; your team has the conversation. Before launch we agree who answers in which language, what is sent outside working hours and when the second call is made.',
        'When form, WhatsApp and phone inquiries sit in one record, you can also see which ad they came from. We can set up a [CRM](/hizmetler/saglik-turizmi-crm-yazilimi) for this or work with the one you have. Medical assessment always stays with your healthcare team.',
      ],
    },
    {
      id: 'olcum',
      kicker: 'Measurement',
      title: 'How are performance marketing results measured?',
      image: 'international_seo_analytics',
      text: [
        'Clicks alone are not a result. We look at whether the person could be reached and whether the inquiry moved on to a consultation and a treatment. A lower cost per inquiry is not good news if qualified inquiries fall as well.',
        'A worked example: if €3,000 of ad spend brings 60 inquiries, the cost per inquiry is €50. If 15 of them are qualified, a qualified inquiry costs €200; if 3 are treated, the media cost per patient is €1,000. CAC also includes agency, staff and software costs. The figures only illustrate the calculation.',
      ],
    },
    {
      id: 'reklam-butcesi',
      kicker: 'Budget',
      title: 'How is the advertising budget set?',
      image: 'crm_ai_dashboard',
      text: [
        'We work from your capacity, not from a ready-made figure: how many new international patients can you accept each month, how many inquiries can your team answer and what is the most you can spend per patient? We also check click costs against the current estimate in the ad account.',
        'The amount paid to the platforms and our management fee are listed separately in the proposal.',
      ],
    },
    {
      id: 'ilk-30-gun',
      kicker: 'Getting started',
      title: 'Test plan for the first 30 days',
      text: ['The timing applies once documents and account access are ready. A longer platform review moves the schedule.'],
      steps: [
        ['Days 1–10: Preparation', 'Authorisation and country checks, account access, landing page, conversion measurement and inquiry records.'],
        ['Days 11–20: Limited launch', 'A small-budget launch with one country and one treatment, search term clean-up and a test of the reply process.'],
        ['Days 21–30: Decision', 'Each inquiry reviewed with your team, followed by a decision to continue, change or stop.'],
      ],
    },
  ],
};

const esc = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const rich = text => splitLinks(text).map(part => part.href ? `<a href="${part.href}">${esc(part.text)}</a>` : esc(part.text)).join('');

/** JavaScript çalıştırmayan botlar için Türkçe gövdenin statik HTML'i. */
export function adManagementHtml() {
  return AD_MANAGEMENT_TR.sections.map(s => `<section id="${s.id}"><h2>${esc(s.title)}</h2>${[
    ...s.text.map(text => `<p>${rich(text)}</p>`),
    s.image && `<img src="/images/${s.image}-1200.webp" alt="${esc(s.alt)}" loading="lazy">`,
    s.table && `<table>${s.table.caption ? `<caption>${esc(s.table.caption)}</caption>` : ''}<thead><tr>${s.table.head.map(cell => `<th scope="col">${esc(cell)}</th>`).join('')}</tr></thead><tbody>${s.table.rows.map(row => `<tr>${row.map(cell => `<td>${esc(cell)}</td>`).join('')}</tr>`).join('')}</tbody></table>`,
    s.steps && `<ol>${s.steps.map(([title, text]) => `<li><h3>${esc(title)}</h3><p>${esc(text)}</p></li>`).join('')}</ol>`,
  ].filter(Boolean).join('')}</section>`).join('\n');
}
