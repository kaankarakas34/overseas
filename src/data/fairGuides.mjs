// DENETIM-05 beşinci partisi: fuar rehberi, Konya, sık sorulan sorular ve diş kliniği bulma sayfası; healthTourismGuides.mjs listesi üzerinden yayınlanır.
// /antalya-saglik-turizmi-fuari fuar rehberine, /saglik-turizmi/dis-hekimligi dental sayfasına, /bursa-saglik-turizmi-dernegi Bursa rehberine yönlenir (27.12.2026 kullanıcı onayı).
// Fuar tarihleri 27.12.2026'da organizatör, TOBB, TÜRSAB, USTE ve sektör haberlerinden okundu; tarihi geçen satır silinir, yenisi kaynağıyla eklenir.
// Konya sayısı Bakanlığın 25.12.2026 listelerinden sayıldı. Dernek yöneticisi adı, üyelik ücreti ve hasta sayısı yazılmaz.

const REGULATION = 'https://www.resmigazete.gov.tr/eskiler/2025/04/20250426-2.htm';
const PROMOTION = 'https://www.resmigazete.gov.tr/eskiler/2025/11/20251112-2.htm';
const FACILITIES = 'https://shgmturizmdb.saglik.gov.tr/TR-76664/yetkili-saglik-tesisleri.html';
const TURSAB = 'https://www.tursab.org.tr/ihtisas-baskanliklari/saglik-turizmi';
const GESUND = 'https://www.turizmajansi.com/haber/saglik-turizminin-buyuk-bulusmasi-gesundreisen-icin-geri-sayim-basladi-h73647';
const HAGUE = 'https://www.uste.org.tr/hollanda-uluslararasi-saglik-turizmi-fuari-icin-geri-sayim-basladi/';
const LONDON = 'https://healthtourismexpos.com/';
const TOBB = 'https://fuarlar.tobb.org.tr/FuarTakvimi/2027';
const ETHEXPO = 'https://www.fuarvakti.com/fuar/ethexpo-eurasia-turizm-ve-saglik-fuari-2027/';
const KTB = 'https://antalya.ktb.gov.tr/TR-175454/kongre-turizmi.html';
const KONYA_NEWS = 'https://www.konyaninsesi.com.tr/konya-saglik-turizminde-yukselise-gecti/30514/';
const KONYA_COLUMN = 'https://www.anadoludabugun.com.tr/kose-yazisi/4824/saglik-turizmi-konya-icin-bicilmis-kaftandir';
const GDC = 'https://www.gdc-uk.org/standards-guidance/information-for-patients-public/going-abroad-for-dental-treatment';

const FAIRS = '/saglik-turizmi-fuari';
const KONYA = '/konya-saglik-turizmi-dernegi';
const QUESTIONS = '/saglik-turizmi/sorular';
const DENTAL_FIND = '/saglik-turizmi/dis-klinikleri';

const HOW_TO = '/saglik-turizmi/nasil-yapilir';
const WHAT = '/saglik-turizmi/nedir';
const LICENCE = '/saglik-turizmi-yetki-belgesi';
const RULES = '/uluslararasi-saglik-turizmi-yonetmeligi';
const INCENTIVES = '/saglik-turizmi-tesvikleri';
const FACILITATORS = '/saglik-turizmi/acentalari';
const PARTNERS = '/blog/saglik-turizminde-is-ortakligi';
const ADS = '/saglik-turizmi-reklami-nasil-verilir';
const DEPARTMENT = '/blog/uluslararasi-hasta-departmani-nasil-kurulur';
const VISITORS = '/saglik-turizmi/gelen-turist-sayisi';
const DENTAL = '/saglik-turizmi/dental';
const DENTAL_JOURNEY = '/saglik-turizmi/dis-saglik-turizmi';
const DENTAL_PRICES = '/saglik-turizmi/dis-fiyatlari';
const DENTAL_AGENCY = '/dis-klinigi-reklam-ajansi';
const DENTAL_SEO = '/blog/dis-klinigi-seo-ve-geo-stratejisi';
const PRICES = '/saglik-turizmi-fiyat-listesi';
const CAREER = '/saglik-turizmi-isletmeciligi';

const TR = { guide: true, hasEnglish: true, lang: 'tr', serviceCategory: 'Rehber', updated: '2026-12-27', faqTitle: 'Sık sorulan sorular', sourcesTitle: 'Kaynaklar' };
const EN = { guide: true, hasEnglish: true, lang: 'en', serviceCategory: 'Guide', updated: '2026-12-27', faqTitle: 'Frequently asked questions', sourcesTitle: 'Sources' };

const REG_TR = ['Resmî Gazete 32882: Uluslararası Sağlık Turizmi ve Turistin Sağlığı Hakkında Yönetmelik', REGULATION];
const REG_EN = ['Official Gazette 32882: Regulation on International Health Tourism and Tourist Health (Turkish)', REGULATION];
const FAC_TR = ['Sağlık Bakanlığı: yetkili sağlık tesisleri listeleri', FACILITIES];
const FAC_EN = ['Ministry of Health: lists of authorised health facilities (Turkish)', FACILITIES];
const PROMO_TR = ['Resmî Gazete 33075: sağlık hizmetlerinde tanıtım kuralları', PROMOTION];
const PROMO_EN = ['Official Gazette 33075: rules on promoting health services (Turkish)', PROMOTION];

const FAIRS_GUIDE = {
  path: FAIRS,
  tr: {
    ...TR, updated: '2026-12-30',
    serviceName: 'Sağlık turizmi fuarı rehberi',
    title: 'Sağlık Turizmi Fuarı 2027: Tarihler ve Hazırlık',
    description: '2027 sağlık turizmi fuarları: Stuttgart, Lahey, Londra ve İstanbul tarihleri, Antalya’daki durum, fuar desteği ve klinikler için hazırlık planı.',
    h1: 'Sağlık turizmi fuarı rehberi: 2027 tarihleri ve hazırlık',
    lede: 'Fuara gitmek kolay, dönüşte elinizde işe yarar görüşme kalması zordur. Önce doğru fuarı seçin, sonra stant yerine randevu planlayın.',
    answer: {
      title: 'Kısa cevap',
      text: '2027’nin ilk aylarında Stuttgart, Lahey ve Londra’da sağlık turizmine ayrılmış fuarlar var. İstanbul’daki EMITT’in konuları arasında da sağlık turizmi bulunuyor. Antalya’da 2027 için tarihi kesinleşmiş, yalnız sağlık turizmine ayrılmış bir fuar bulamadık. Kayıt olmadan önce tarihi organizatörden doğrulayın.',
    },
    sections: [
      {
        id: 'takvim',
        title: '2027 sağlık turizmi fuarları takvimi',
        table: {
          head: ['Fuar', 'Tarih ve yer', 'Kime uygun?'],
          rows: [
            ['GesundReisen (CMT içinde)', '21–24 Ocak, Stuttgart', 'Almanya’dan hasta arayan klinik'],
            ['Hollanda Uluslararası Sağlık Turizmi Fuarı', '23–24 Ocak, Lahey', 'Hollanda pazarına giren klinik ve aracı kuruluş'],
            ['EMITT', '4–6 Şubat, İstanbul Fuar Merkezi', 'Acente ve otelle iş birliği arayan'],
            ['Health Tourism Expo London', '5–6 Şubat, Londra', 'İngiltere’den hasta arayan klinik'],
            ['Ethexpo Eurasia', '2–4 Eylül, İstanbul', 'Turizm ve sağlık firmaları'],
          ],
        },
        outro: 'Tarihleri 27 Aralık 2026’da kontrol ettik. Ethexpo bilgisi organizatörün kendi sitesinden değil, bir fuar takviminden alındı.',
      },
      {
        id: 'antalya',
        title: 'Antalya sağlık turizmi fuarı var mı?',
        intro: 'Antalya’da bu alanda bilinen fuar HESTOUREX’tir. Kültür ve Turizm Müdürlüğünün sayfasına göre 2017 ve 2018’de Antalya’da düzenlendi. 2027 için açıklanmış bir tarihe ulaşamadık.',
        bullets: [
          'Antalya’da fuar duyurusu görürseniz organizatörün adını ve salon sözleşmesini sorun.',
          'Şehirdeki turizm fuarlarında sağlık bölümü olabilir; katılımcı listesini isteyin.',
          'Fuar beklemek yerine Antalya’daki otel ve acentelerle doğrudan görüşme planlayabilirsiniz.',
        ],
        outro: `Şehirdeki yetkili kuruluşları nasıl kontrol edeceğinizi [Antalya sağlık turizmi acentaları](/antalya-saglik-turizmi/acentalari) sayfasında anlattık.`,
      },
      {
        id: 'secim',
        title: 'Hangi fuara katılmalı?',
        items: [
          ['Hasta mı, iş ortağı mı?', 'Halka açık fuarda hastayla, sektör fuarında acente ve sigortayla konuşursunuz. İkisi ayrı hazırlık ister.'],
          ['Önce hedef ülke', 'O ülkenin dilinde [klinik web siteniz](/hizmetler/web-sitesi-landing-page) ve cevap verecek kişiniz yoksa fuarı bir yıl erteleyin.'],
          ['Katılımcı listesi', 'Geçen yılın listesini isteyin. Size benzeyen klinikler tekrar gelmişse iyi bir işarettir.'],
          ['Toplam maliyet', 'Stant, yol, konaklama, çevirmen ve klinikten uzak kalınan günler birlikte hesaplanır.'],
        ],
      },
      {
        id: 'hazirlik',
        title: 'Fuara hazırlık planı',
        steps: [
          ['Altı hafta önce', 'Görüşmek istediğiniz 20 kurumu yazın ve randevu isteyin.'],
          ['Dört hafta önce', 'O ülkenin dilinde tek sayfalık bir tanıtım hazırlayın: hekim, tedavi, süreç, iletişim.'],
          ['İki hafta önce', 'Görüşme formunu belirleyin: ad, kurum, konu, sonraki adım ve iletişim izni.'],
          ['Fuar günü', 'Her görüşmenin sonunda sonraki adımı ve tarihi yazın. Sağlık bilgisi içeren belgeyi stantta toplamayın.'],
          ['İki iş günü içinde', 'Herkese kısa bir teşekkür ve söz verdiğiniz belgeyi gönderin.'],
        ],
        outro: `Görüşmeyi anlaşmaya çevirme adımları [acente ve kurum iş ortaklığı](${PARTNERS}) rehberinde.`,
      },
      {
        id: 'destek',
        title: 'Sağlık turizmi teşvikleri fuarı karşılar mı?',
        intro: 'Yurt dışı fuar ve kongre katılımında temel destek oranı yüzde 50’dir. 2026 üst limiti etkinlik başına 1.500.000 TL’dir; 30 Aralık 2026’da 2027 limiti henüz yayımlanmamıştı. Bazı etkinliklerde Bakanlığın listesinde olma şartı aranır.',
        outro: `Sözleşme imzalamadan önce fuarın destek kapsamında olup olmadığını sorun. Şartların tamamı [sağlık turizmi teşvikleri](${INCENTIVES}) sayfasında.`,
      },
    ],
    faq: [
      ['Yetki belgesi olmadan fuara katılınabilir mi?', 'Ziyaretçi olarak gidebilirsiniz. Yurt dışından hasta kabulüne yönelik tanıtım yapacaksanız önce [yetki belgesini](/saglik-turizmi-yetki-belgesi) alın.'],
      ['Fuarda indirim kampanyası duyurabilir miyim?', 'Hem Türkiye’deki tanıtım kurallarını hem fuarın yapıldığı ülkenin kurallarını kontrol edin. Tıbbi sonuç sözü vermeyin.'],
      ['Sağlık turizmi firmaları ile fuar dışında nasıl tanışılır?', 'Yetkili aracı kuruluş listesinden seçip doğrudan yazabilirsiniz. Kısa ve kuruma özel bir mesaj, toplu e-postadan daha iyi karşılık bulur.'],
      ['Fuarın işe yaradığını nasıl anlarım?', 'Toplanan kart sayısına değil, üç ay içinde devam eden görüşmeye ve gelen uygun dosyaya bakın.'],
    ],
    sources: [
      ['TÜRSAB Sağlık Turizmi İhtisas Başkanlığı: CMT Stuttgart 2027 duyurusu', TURSAB],
      ['Turizm Ajansı: GesundReisen 2027', GESUND],
      ['USTE: Hollanda Uluslararası Sağlık Turizmi Fuarı', HAGUE],
      ['ALZ International: Health Tourism Expo London 2027 (İngilizce)', LONDON],
      ['TOBB: 2027 fuar takvimi', TOBB],
      ['Fuar Vakti: Ethexpo Eurasia 2027', ETHEXPO],
      ['Antalya İl Kültür ve Turizm Müdürlüğü: kongre turizmi', KTB],
    ],
    related: { title: 'Bundan sonra', text: `Fuardan gelen kişilere kimin cevap vereceğini [uluslararası hasta departmanı](${DEPARTMENT}) rehberiyle planlayın. Reklamla karşılaştırmak için [sağlık turizmi reklamı nasıl verilir](${ADS}) sayfasına bakın.` },
    cta: { title: 'Fuar öncesi hazırlığınızı birlikte yapalım', text: 'Hangi fuarı düşündüğünüzü, hedef ülkenizi ve hazır olan dilleri yazın.', button: 'Ön Görüşme Al' },
  },
  en: {
    ...EN, updated: '2026-12-30',
    serviceName: 'Health tourism fair guide',
    title: 'Health Tourism Fairs 2027: Dates and Preparation',
    description: 'Health tourism fairs in 2027: dates in Stuttgart, The Hague, London and Istanbul, the situation in Antalya, fair support and a plan for clinics.',
    h1: 'Health tourism fairs: 2027 dates and preparation',
    lede: 'Going to a fair is easy. Coming home with useful contacts is not. Choose the right fair first, then plan meetings rather than a stand.',
    answer: {
      title: 'Short answer',
      text: 'Fairs dedicated to health tourism take place in Stuttgart, The Hague and London in early 2027. EMITT in Istanbul also lists health tourism among its topics. We found no confirmed 2027 date for a fair in Antalya dedicated only to health tourism. Check the date with the organiser before you register.',
    },
    sections: [
      {
        id: 'takvim',
        title: 'Health tourism fairs in 2027',
        table: {
          head: ['Fair', 'Date and place', 'Who is it for?'],
          rows: [
            ['GesundReisen (part of CMT)', '21–24 January, Stuttgart', 'Clinics looking for patients from Germany'],
            ['Netherlands International Health Tourism Fair', '23–24 January, The Hague', 'Clinics and facilitators entering the Dutch market'],
            ['EMITT', '4–6 February, Istanbul Fair Centre', 'Those looking for agency and hotel partners'],
            ['Health Tourism Expo London', '5–6 February, London', 'Clinics looking for patients from the UK'],
            ['Ethexpo Eurasia', '2–4 September, Istanbul', 'Travel and health companies'],
          ],
        },
        outro: 'We checked the dates on 27 December 2026. The Ethexpo entry comes from a fair calendar, not from the organiser’s own website.',
      },
      {
        id: 'antalya',
        title: 'Is there a health tourism fair in Antalya?',
        intro: 'The best-known one is HESTOUREX. According to the provincial culture and tourism directorate, it was held in Antalya in 2017 and 2018. We found no announced date for 2027.',
        bullets: [
          'If you see a fair advertised in Antalya, ask for the organiser’s name and the venue contract.',
          'General travel fairs in the city may have a health section. Ask for the list of exhibitors.',
          'Instead of waiting for a fair, you can arrange direct meetings with hotels and agencies in Antalya.',
        ],
        outro: 'Our page on [health tourism agencies in Antalya](/antalya-saglik-turizmi/acentalari) explains how to check authorised companies.',
      },
      {
        id: 'secim',
        title: 'Which fair should you choose?',
        items: [
          ['Patients or partners?', 'At a public fair you talk to patients; at a trade fair, to agencies and insurers. Each needs different preparation.'],
          ['Target country first', 'Without a website in that language and someone to answer, postpone the fair by a year.'],
          ['List of exhibitors', 'Ask for last year’s list. Clinics like yours coming back is a good sign.'],
          ['Total cost', 'Add up the stand, travel, hotel, interpreter and days away from the clinic.'],
        ],
      },
      {
        id: 'hazirlik',
        title: 'Preparation plan',
        steps: [
          ['Six weeks before', 'List 20 organisations you want to meet and ask for appointments.'],
          ['Four weeks before', 'Prepare one page in the local language: physician, treatment, process and contact.'],
          ['Two weeks before', 'Agree on a meeting form: name, organisation, topic, next step and contact consent.'],
          ['On the day', 'End each meeting by writing down the next step and date. Do not collect medical documents at the stand.'],
          ['Within two working days', 'Send everyone a short thank-you and the document you promised.'],
        ],
        outro: `Our guide to [agency and institution partnerships](${PARTNERS}) shows how to turn a meeting into an agreement.`,
      },
      {
        id: 'destek',
        title: 'Do Turkish incentives cover fairs?',
        intro: 'The basic support rate for fairs and congresses abroad is 50 percent. The 2026 ceiling is TRY 1,500,000 per event; on 30 December 2026 the 2027 ceiling had not been published yet. Some events must be on the Ministry’s list.',
        outro: `Ask whether the fair is covered before you sign. All conditions are on our [government incentives](${INCENTIVES}) page.`,
      },
    ],
    faq: [
      ['Can a clinic attend without an authorisation?', 'You can go as a visitor. If you plan to promote treatment to patients from abroad, get the [authorisation](/saglik-turizmi-yetki-belgesi) first.'],
      ['Can we announce discounts at a fair?', 'Check both the Turkish promotion rules and those of the host country. Do not promise a medical result.'],
      ['How else can we meet health tourism companies?', 'Choose from the list of authorised facilitators and write to them directly. A short, specific message works better than a mass email.'],
      ['How do we know whether the fair worked?', 'Do not count business cards. Look at the talks still active after three months and the suitable cases you received.'],
    ],
    sources: [
      ['TÜRSAB health tourism committee: CMT Stuttgart 2027 (Turkish)', TURSAB],
      ['Turizm Ajansı: GesundReisen 2027 (Turkish)', GESUND],
      ['USTE: Netherlands International Health Tourism Fair (Turkish)', HAGUE],
      ['ALZ International: Health Tourism Expo London 2027', LONDON],
      ['TOBB: 2027 fair calendar (Turkish)', TOBB],
      ['Fuar Vakti: Ethexpo Eurasia 2027 (Turkish)', ETHEXPO],
      ['Antalya Provincial Directorate of Culture and Tourism: congress tourism (Turkish)', KTB],
    ],
    related: { title: 'What comes next', text: `Decide who will answer new contacts with our guide to the [international patient department](${DEPARTMENT}). To compare fairs with advertising, see [how to advertise health tourism](${ADS}) (in Turkish).` },
    cta: { title: 'Let us prepare for the fair together', text: 'Tell us which fair you have in mind, your target country and the languages you have ready.', button: 'Request a Consultation' },
  },
};

const KONYA_GUIDE = {
  path: KONYA,
  tr: {
    ...TR,
    serviceName: 'Konya sağlık turizmi rehberi',
    title: 'Konya Sağlık Turizmi Derneği ve Yetkili Tesisler',
    description: 'Konya Sağlık Turizmi Derneği ne yapar, üyelik gerekli mi? Konya’daki 40 yetkili sağlık tesisi, iş birliği yolları ve klinikler için ilk adımlar.',
    h1: 'Konya Sağlık Turizmi Derneği ve şehirdeki yapı',
    lede: 'Dernek tanışma ve ortak tanıtım için işe yarar. Hasta kabul etme hakkını ise yalnız yetki belgesi verir.',
    answer: {
      title: 'Kısa cevap',
      text: 'Yerel basına göre Konya Sağlık Turizmi Derneği’nin kuruluşu Temmuz 2017’de duyuruldu. Amacı, yurt içinden ve yurt dışından daha çok hastanın Konya’yı seçmesini sağlamaktır. Üyelik zorunlu değildir. Konya’da Bakanlık listelerine göre 40 yetkili sağlık tesisi var; bunların 14’ü hastane.',
    },
    sections: [
      {
        id: 'rakamlar',
        title: 'Konya’da kaç yetkili sağlık tesisi var?',
        table: {
          head: ['Tür', 'Kayıt', 'Ne anlama gelir?'],
          rows: [
            ['Hastane', '14', 'Üniversite, kamu ve özel hastaneler birlikte'],
            ['Tıp merkezi', '0', 'Listede Konya kaydı yok'],
            ['Muayenehane', '20', 'Tanıtımda hekimin adı öne çıkar'],
            ['Diğer sağlık tesisi', '6', 'Diş poliklinikleri de bu listededir'],
          ],
        },
        outro: 'Sağlık Bakanlığı’nın 25 Aralık 2026 tarihli listelerinden saydık. Başvurmadan önce listenin güncel hâline bakın.',
      },
      {
        id: 'dernek',
        title: 'Dernek bir kliniğe ne sağlar, ne sağlamaz?',
        table: {
          head: ['Konu', 'Dernekten beklenebilir', 'Dernekten beklenmez'],
          rows: [
            ['Tanışma', 'Hastane, hekim ve acentelerle buluşma', 'Hazır hasta listesi'],
            ['Tanıtım', 'Şehrin ortak tanıtımı', 'Kliniğin kendi reklamı'],
            ['Mevzuat', 'Duyuru ve eğitim', 'Yetki belgesi'],
            ['Sorun çözme', 'Kurumlara ortak görüş iletme', 'Hasta şikâyetinin yanıtı'],
          ],
        },
        outro: 'Derneğin güncel bir internet sitesine ulaşamadık. Yönetim, üyelik koşulu ve aidat için derneğin kendisine sorun.',
      },
      {
        id: 'soru',
        title: 'Üye olmadan önce sorulacak beş soru',
        bullets: [
          'Son bir yılda hangi etkinlikler yapıldı, kimler katıldı?',
          'Üyeler arasında yetki belgeli kaç kurum var?',
          'Yıllık aidat ne kadar, neyi kapsıyor?',
          'Şehir tanıtımında klinikler hangi ölçüyle seçiliyor?',
          'Gelen hasta başvurusu üyeler arasında nasıl paylaşılıyor?',
        ],
      },
      {
        id: 'baslangic',
        title: 'Konya’daki klinik nereden başlamalı?',
        items: [
          ['Yolu anlatın', 'Hasta Konya’ya nasıl geleceğini bilmeyebilir. Aktarma, yol süresi ve karşılamayı kendi dilinde yazın.'],
          ['Güçlü olduğunuz tedaviyi seçin', 'Bütün bölümleri listelemek yerine tek tedavi ve tek ülkeyle başlayın.'],
          ['Gurbetçi hastayı ayırın', 'Yurt dışında yaşayan Konyalılar Türkçe konuşabilir ama tedavi takibi yine yaşadığı ülkede olur.'],
          ['Aracı kuruluşu kontrol edin', 'Çalışacağınız şirketin USHAŞ yetki belgesini görün.'],
        ],
        outro: `İzin sırasını [sağlık turizmi nasıl yapılır](${HOW_TO}) rehberinde bulabilirsiniz.`,
      },
    ],
    faq: [
      ['Konya’da sağlık turizmi yapmak için derneğe üye olmak şart mı?', 'Hayır. Yönetmelikte dernek üyeliği şartı yoktur; [yetki belgesi](/saglik-turizmi-yetki-belgesi) gerekir.'],
      ['Sağlık turizmi danışmanlık hizmetini dernek mi verir?', 'Dernek bilgi paylaşabilir. Kliniğin site, reklam ve başvuru takibi gibi işleri için [klinik reklam ajansı](/klinik-reklam-ajansi) gibi ayrı bir hizmet gerekir.'],
      ['Overseas Konya’daki kliniklerle çalışıyor mu?', 'Hizmet bölgemiz İstanbul ve Antalya. Bu sayfa bilgi amaçlıdır; dernekle bir bağımız yoktur.'],
    ],
    sources: [FAC_TR, ['Konyanın Sesi: Konya Sağlık Turizmi Derneği’nin kuruluş amacı', KONYA_NEWS], ['Anadolu’da Bugün: derneğin kuruluşu üzerine köşe yazısı', KONYA_COLUMN], REG_TR],
    related: { title: 'Bundan sonra', text: `Başka şehirleri karşılaştırmak için [Ankara](/ankara-saglik-turizmi) ve [Bursa sağlık turizmi](/bursa-saglik-turizmi) rehberlerine, etkinlikler için [sağlık turizmi fuarı](${FAIRS}) takvimine bakın.` },
    cta: { title: 'Tanıtım planınızı konuşalım', text: 'Bulunduğunuz şehri, yetki belgenizin durumunu ve hedef ülkenizi yazın; uygun olup olmadığımızı açıkça söyleriz.', button: 'Ön Görüşme Al' },
  },
  en: {
    ...EN,
    serviceName: 'Konya health tourism guide',
    title: 'Konya Health Tourism Association and Facilities',
    description: 'What the Konya Health Tourism Association does and whether clinics need to join, plus the 40 authorised facilities in Konya and first steps.',
    h1: 'Konya Health Tourism Association and the local scene',
    lede: 'An association helps you meet people and promote the city. Only the authorisation gives a clinic the right to accept patients from abroad.',
    answer: {
      title: 'Short answer',
      text: 'According to the local press, the Konya Health Tourism Association was announced in July 2017. Its aim is to bring more patients to Konya from Turkey and abroad. Membership is not compulsory. The Ministry’s lists show 40 authorised health facilities in Konya, 14 of them hospitals.',
    },
    sections: [
      {
        id: 'rakamlar',
        title: 'How many authorised facilities are there in Konya?',
        table: {
          head: ['Type', 'Records', 'What it means'],
          rows: [
            ['Hospital', '14', 'University, public and private hospitals together'],
            ['Medical centre', '0', 'No Konya entry on the list'],
            ['Private practice', '20', 'The physician’s name leads the promotion'],
            ['Other health facility', '6', 'Dental clinics are on this list'],
          ],
        },
        outro: 'We counted the Ministry of Health lists dated 25 December 2026. Check the current version before you apply.',
      },
      {
        id: 'dernek',
        title: 'What can an association do for a clinic?',
        table: {
          head: ['Topic', 'What to expect', 'What not to expect'],
          rows: [
            ['Contacts', 'Meetings with hospitals, physicians and agencies', 'A ready list of patients'],
            ['Promotion', 'Joint promotion of the city', 'Your clinic’s own advertising'],
            ['Rules', 'Announcements and training', 'The authorisation'],
            ['Problems', 'A shared view passed to the authorities', 'An answer to a patient complaint'],
          ],
        },
        outro: 'We could not find a current website for the association. Ask it directly about management, membership and fees.',
      },
      {
        id: 'soru',
        title: 'Five questions before you join',
        bullets: [
          'Which events took place in the past year, and who attended?',
          'How many members hold an authorisation?',
          'What is the annual fee and what does it cover?',
          'How are clinics chosen for city promotion?',
          'How are patient inquiries shared among members?',
        ],
      },
      {
        id: 'baslangic',
        title: 'Where should a clinic in Konya start?',
        items: [
          ['Explain the journey', 'Patients may not know how to reach Konya. Describe transfers, travel time and pick-up in their language.'],
          ['Choose your strongest treatment', 'Start with one treatment and one country instead of listing every department.'],
          ['Treat the diaspora separately', 'People from Konya who live abroad may speak Turkish, but follow-up still happens where they live.'],
          ['Check the facilitator', 'Ask to see the company’s USHAŞ certificate.'],
        ],
        outro: `Our guide on [how to start health tourism](${HOW_TO}) shows the order of permits.`,
      },
    ],
    faq: [
      ['Do clinics in Konya have to join the association?', 'No. The regulation does not require membership; it requires an [authorisation](/saglik-turizmi-yetki-belgesi).'],
      ['Does the association provide consulting?', 'It may share information. Your website, advertising and inquiry follow-up need a separate service, such as a [clinic advertising agency](/klinik-reklam-ajansi).'],
      ['Does Overseas work with clinics in Konya?', 'Our service area is Istanbul and Antalya. This page is for information, and we have no link to the association.'],
    ],
    sources: [FAC_EN, ['Konyanın Sesi: aims of the Konya Health Tourism Association (Turkish)', KONYA_NEWS], ['Anadolu’da Bugün: column on the founding of the association (Turkish)', KONYA_COLUMN], REG_EN],
    related: { title: 'What comes next', text: `Compare other cities in our [Ankara](/ankara-saglik-turizmi) and [Bursa](/bursa-saglik-turizmi) guides, and see the [health tourism fair](${FAIRS}) calendar.` },
    cta: { title: 'Let us talk about your promotion plan', text: 'Tell us your city, the status of your authorisation and your target country. We will say plainly whether we are a good fit.', button: 'Request a Consultation' },
  },
};

const QUESTIONS_GUIDE = {
  path: QUESTIONS,
  tr: {
    ...TR,
    serviceName: 'Sağlık turizmi soruları',
    title: 'Sağlık Turizmi Hakkında Sık Sorulan 18 Soru',
    description: 'Sağlık turizmi soruları ve kısa cevapları: tanım, yetki belgesi, aracı kuruluş, reklam kuralları, fiyat, teşvik ve hasta süreci tek sayfada.',
    h1: 'Sağlık turizmi hakkında sık sorulan sorular',
    lede: 'Kliniklerin en çok sorduğu sorulara kısa cevaplar. Ayrıntı gereken yerde ilgili rehbere bağlantı var.',
    answer: {
      title: 'Kısa cevap',
      text: 'Türkiye’de sağlık turizmi yapmak isteyen sağlık tesisi Sağlık Bakanlığı’ndan, aracı kuruluş USHAŞ’tan yetki belgesi alır. Belgeden sonra yabancı dilde site, dil bilen personel, kayıt sistemi ve yazılı teklif düzeni gerekir. Reklam en son adımdır; Türkçe dışındaki dillerde ve Türkiye dışına yapılır.',
    },
    sections: [
      {
        id: 'temel',
        title: 'Temel sorular',
        items: [
          ['Sağlık turizmi nedir?', `Bir kişinin tedavi için geçici olarak başka ülkeye gitmesidir. Kimin kapsama girdiği [sağlık turizmi nedir](${WHAT}) sayfasında.`],
          ['Sağlık turizmi nasıl yapılır?', `Önce belge, sonra ekip ve site, en son reklam. Sıranın tamamı [sağlık turizmi nasıl yapılır](${HOW_TO}) rehberinde.`],
          ['Türkiye’ye kaç kişi geliyor?', `USHAŞ verisini aktaran habere göre 2025’te 1.398.580 kişi. Yıllara göre tablo [gelen turist sayısı](${VISITORS}) sayfasında.`],
          ['Yurt dışında yaşayan Türk vatandaşı sayılır mı?', 'Evet. Tedavi için gelen, yurt dışında yaşayan Türk vatandaşları da kapsamdadır.'],
        ],
      },
      {
        id: 'belge',
        title: 'Sağlık turizmi yetki belgesi soruları',
        items: [
          ['Kim yetki belgesi almalı?', `Yurt dışından hasta kabul eden her sağlık tesisi ve aracılık yapan her kuruluş. Şartlar [yetki belgesi](${LICENCE}) sayfasında.`],
          ['Muayenehane başvurabilir mi?', 'Evet. Bakanlığın listelerinde muayenehaneler ayrı bir grup olarak yer alıyor.'],
          ['Belge başkasına devredilebilir mi?', `Hayır. Belge verildiği kuruma aittir. İlgili maddeler [yönetmelik rehberinde](${RULES}).`],
          ['Aracı kuruluş ne yapar?', `Hastayı yetkili tesisle buluşturur, konaklama ve ulaşımı düzenler. Tedavi etmez. Ayrıntı [acentalar](${FACILITATORS}) sayfasında.`],
        ],
      },
      {
        id: 'hasta',
        title: 'Hasta süreci soruları',
        items: [
          ['Hastaya fotoğrafla kesin fiyat verilir mi?', `Hayır, ön fiyat verilir. Muayenede değişebileceği yazılır. Teklifte olması gerekenler [fiyat listesi](${PRICES}) rehberinde.`],
          ['Hastayla hangi dilde konuşulmalı?', 'Anlaştığınız dilde yazılı onay ve bilgilendirme hazırlayın. Sağlık turizmi biriminde en az bir çalışanın belgeli yabancı dili olmalıdır.'],
          ['Dönüşten sonra kim takip eder?', 'Taburcu olmadan önce kontrol tarihi ve sorumlu kişi yazılır. Hastaya kendi hekimine verebileceği bir özet verin.'],
          ['Hasta belgelerini WhatsApp’tan istemek doğru mu?', 'İlk yazışmada istemeyin. Önce verinin nasıl saklanacağını anlatın ve güvenli bir yol gösterin.'],
        ],
      },
      {
        id: 'tanitim',
        title: 'Reklam ve destek soruları',
        items: [
          ['Sağlık turizmi reklamı yasak mı?', `Yurt dışına yönelik tanıtımın kendi kuralları var: başka dilde yapılır ve Türkiye’yi hedeflemez. Kanallar [reklam nasıl verilir](${ADS}) rehberinde.`],
          ['Sosyal medyada hasta fotoğrafı paylaşılabilir mi?', 'Hastanın açık ve yazılı izni olmadan paylaşmayın. İzin olsa bile sonuç sözü sayılacak anlatımdan kaçının.'],
          ['Devlet desteği var mı?', `Evet. Tanıtım, belge ve fuar gibi giderlerde temel oran yüzde 50’dir. Koşullar [teşvikler](${INCENTIVES}) sayfasında.`],
          ['Reklam vermeden hasta gelir mi?', 'Gelebilir: arama sonuçları, mevcut hastaların önerisi ve iş ortakları birer kaynaktır. Hepsi zaman ister.'],
        ],
      },
      {
        id: 'ajans',
        title: 'Ajansla çalışma soruları',
        items: [
          ['Reklam ajansı hasta getirir mi?', 'Ajans kurumu tanıtır ve başvuru sürecini ölçer. Hastayla anlaşmayı ve tedaviyi kurum yapar.'],
          ['Ajansa hangi bilgiler verilmeli?', 'Yetki belgesi, öne çıkan tedaviler, hedef ülke, cevap verilen diller ve başvuruları kimin takip ettiği.'],
        ],
      },
    ],
    faq: [
      ['En sık yapılan hata nedir?', 'Belge, dil ve cevap ekibi hazır olmadan reklama başlamak.'],
      ['Bu cevaplar hukuki görüş yerine geçer mi?', 'Hayır. Kendi durumunuz için il sağlık müdürlüğüne veya avukatınıza danışın.'],
      ['Sorum burada yok, ne yapmalıyım?', 'Ön görüşme formundan yazın. Tıbbi tedavi sorularını ise yalnız hekim yanıtlayabilir.'],
    ],
    sources: [REG_TR, FAC_TR, PROMO_TR],
    related: { title: 'Bundan sonra', text: `Ekip kurmayı düşünüyorsanız [uluslararası hasta departmanı](${DEPARTMENT}), bu alanda çalışmak istiyorsanız [sağlık turizmi işletmeciliği](${CAREER}) sayfasına bakın.` },
    cta: { title: 'Kliniğinize özel sorunuzu yazın', text: 'Bulunduğunuz şehri, branşınızı ve hedef ülkenizi eklemeniz yeterli. Hasta bilgisi göndermeyin.', button: 'Ön Görüşme Al' },
  },
  en: {
    ...EN,
    serviceName: 'Health tourism questions',
    title: '18 Common Questions About Health Tourism in Turkey',
    description: 'Short answers to common health tourism questions: definition, authorisation, facilitators, advertising rules, prices, incentives and patient care.',
    h1: 'Common questions about health tourism',
    lede: 'Short answers to what clinics ask most often, with links to the full guides.',
    answer: {
      title: 'Short answer',
      text: 'In Turkey, health facilities that want to treat patients from abroad need an authorisation from the Ministry of Health, and facilitators need one from USHAŞ. After that come a website in a foreign language, staff who speak it, a record system and written quotes. Advertising is the last step. It must be in a language other than Turkish and aimed outside Turkey.',
    },
    sections: [
      {
        id: 'temel',
        title: 'The basics',
        items: [
          ['What is health tourism?', `Travelling to another country for a limited time to receive treatment. Our page on [what health tourism is](${WHAT}) explains who is covered.`],
          ['How does a clinic start?', `Authorisation first, then team and website, advertising last. See the full order in [how to start health tourism](${HOW_TO}).`],
          ['How many people come to Turkey?', `1,398,580 in 2025, according to a news report of USHAŞ data. The yearly table is on our [visitor numbers](${VISITORS}) page.`],
          ['Do Turkish citizens living abroad count?', 'Yes. Turkish citizens who live abroad and come for treatment are covered too.'],
        ],
      },
      {
        id: 'belge',
        title: 'Questions about authorisation',
        items: [
          ['Who needs it?', `Every health facility that accepts patients from abroad and every company that acts as a facilitator. See the conditions in our [authorisation guide](${LICENCE}).`],
          ['Can a private practice apply?', 'Yes. Private practices are a separate group on the Ministry’s lists.'],
          ['Can the certificate be transferred?', `No. It belongs to the institution it was issued to. See the articles in our [regulation guide](${RULES}).`],
          ['What does a facilitator do?', `It connects patients with an authorised facility and arranges accommodation and transport. It does not treat. More on our [agencies](${FACILITATORS}) page.`],
        ],
      },
      {
        id: 'hasta',
        title: 'Questions about patients',
        items: [
          ['Can we give a firm price from photos?', `No, only an estimate. Say that it may change after the examination. Our [price list guide](${PRICES}) shows what a quote needs.`],
          ['Which language should we use?', 'Prepare consent forms and information in the language you agreed on. At least one person in the health tourism unit must have a documented foreign language.'],
          ['Who follows up after the return?', 'Write down the check-up date and the contact person before discharge. Give patients a summary for their own physician.'],
          ['Should we ask for medical files on WhatsApp?', 'Not in the first message. Explain how data is stored and offer a secure way first.'],
        ],
      },
      {
        id: 'tanitim',
        title: 'Questions about advertising and support',
        items: [
          ['Is advertising health tourism banned?', `Promotion abroad has its own rules: it is in another language and does not target Turkey. Channels are compared in [how to advertise](${ADS}) (in Turkish).`],
          ['Can we post patient photos?', 'Not without explicit written consent. Even with consent, avoid wording that promises a result.'],
          ['Is there government support?', `Yes. The basic rate is 50 percent for costs such as promotion, certificates and fairs. See the [incentives](${INCENTIVES}) page.`],
          ['Can patients come without ads?', 'Yes, through search results, recommendations and partners. All of them take time.'],
        ],
      },
      {
        id: 'ajans',
        title: 'Questions about working with an agency',
        items: [
          ['Does an advertising agency bring patients?', 'It promotes the institution and measures inquiries. The institution makes the agreement with the patient and provides the treatment.'],
          ['What should we give the agency?', 'Your authorisation, main treatments, target country, languages you answer in and who handles inquiries.'],
        ],
      },
    ],
    faq: [
      ['What is the most common mistake?', 'Starting ads before the authorisation, languages and response team are ready.'],
      ['Do these answers replace legal advice?', 'No. For your own case, ask the provincial health directorate or your lawyer.'],
      ['My question is not here. What should I do?', 'Write to us through the consultation form. Only a physician can answer questions about medical treatment.'],
    ],
    sources: [REG_EN, FAC_EN, PROMO_EN],
    related: { title: 'What comes next', text: `If you are building a team, read about the [international patient department](${DEPARTMENT}). If you want to work in the field, see [health tourism management](${CAREER}).` },
    cta: { title: 'Ask a question about your clinic', text: 'Your city, specialty and target country are enough. Please do not send patient data.', button: 'Request a Consultation' },
  },
};

const DENTAL_FIND_GUIDE = {
  path: DENTAL_FIND,
  tr: {
    ...TR,
    serviceName: 'Sağlık turizmi yapan diş klinikleri rehberi',
    title: 'Sağlık Turizmi Yapan Diş Klinikleri Nasıl Bulunur?',
    description: 'Sağlık turizmi yapan diş klinikleri Bakanlık listesinden nasıl bulunur, belge nasıl kontrol edilir? Aracı kuruluş ve klinikler için kontrol adımları.',
    h1: 'Sağlık turizmi yapan diş klinikleri nasıl bulunur?',
    lede: 'Aracı kuruluş, otel ve hasta aynı soruyu sorar: bu klinik gerçekten yetkili mi? Kontrol etmenin yolu ve kliniğin bu kontrolde nasıl öne çıkacağı burada.',
    answer: {
      title: 'Kısa cevap',
      text: 'Yetkili diş klinikleri Sağlık Bakanlığı’nın yayımladığı listelerden bulunur. Ağız ve diş sağlığı poliklinikleri çoğunlukla “diğer sağlık tesisleri” listesindedir. Hastane ve muayenehane listelerine de bakılmalıdır. Klinikteki tabela, site ve sözleşmedeki ad, listedeki adla aynı olmalıdır.',
    },
    sections: [
      {
        id: 'kontrol',
        title: 'Yetkili diş kliniği dört adımda nasıl kontrol edilir?',
        steps: [
          ['Listeyi açın', 'Bakanlığın yetkili sağlık tesisleri sayfasında kurum türünü seçin.'],
          ['Adı ve şehri arayın', 'Marka adı ile resmî ad farklı olabilir. Klinikten belgedeki tam adı isteyin.'],
          ['Belgeyi isteyin', 'Belgenin adı, adresi ve kapsamı randevu verilen yerle aynı mı?'],
          ['Hekimi doğrulayın', 'Tedaviyi yapacak diş hekiminin adı, uzmanlığı ve klinikte çalıştığı günler yazılı olsun.'],
        ],
        outro: 'Listede bulamadığınız kliniğe hemen “yetkisiz” demeyin. Liste yenilenmemiş olabilir; klinikten güncel belgeyi isteyin.',
      },
      {
        id: 'karsilastir',
        title: 'Diş klinikleri neye göre karşılaştırılır?',
        table: {
          head: ['Ölçü', 'İyi işaret', 'Dikkat edin'],
          rows: [
            ['Teklif', 'Her diş ve malzeme ayrı yazılı', 'Tek satırlık paket fiyat'],
            ['Ziyaret sayısı', 'Nedeni açıklanmış', 'Her hastaya aynı süre'],
            ['Garanti', 'Koşulları ve yol masrafı belli', '“Ömür boyu” sözü'],
            ['Takip', 'Dönüşten sonra yazılacak kişi belli', 'Yalnız satış numarası'],
            ['Yorumlar', 'Farklı tarihlerde, ayrıntılı', 'Aynı günlerde yazılmış benzer cümleler'],
          ],
        },
        outro: `Fiyat satırlarını [diş tedavisi fiyatları](${DENTAL_PRICES}) sayfasındaki tabloyla karşılaştırabilirsiniz.`,
      },
      {
        id: 'araci',
        title: 'Aracı kuruluş klinik seçerken ne istemeli?',
        bullets: [
          'Yetki belgesi ve akreditasyon veya sertifika durumu.',
          'Hangi dillerde, hangi saatlerde cevap verildiği.',
          'Röntgenden sonra ön planın kaç günde çıktığı.',
          'Plan değişirse hastaya kimin haber vereceği.',
          'Şikâyet ve düzeltme işleminin yazılı kuralı.',
        ],
        outro: `Sözleşmede bulunması gerekenleri [acente ve kurum iş ortaklığı](${PARTNERS}) rehberinde topladık.`,
      },
      {
        id: 'gorunurluk',
        title: 'Klinik bu aramada nasıl öne çıkar?',
        items: [
          ['Belgeyi görünür yapın', 'Belgedeki adı ve belge türünü sitenin alt bölümünde ve iletişim sayfasında yazın.'],
          ['Hekim sayfası açın', 'Her diş hekimi için ad, eğitim ve ilgilendiği tedaviler.'],
          ['Aynı adı kullanın', 'Sitede, haritada ve sosyal medyada ad, adres ve telefon aynı olsun.'],
          ['Sorulan soruyu yanıtlayın', 'Kaç gün kalınır, kaç kez gelinir, garanti neyi kapsar? Cevaplar hastanın dilinde olsun.'],
        ],
        outro: `Arama ve yapay zekâ cevapları için yapılacak işler [diş kliniği SEO ve GEO](${DENTAL_SEO}) rehberinde.`,
      },
    ],
    faq: [
      ['Bakanlık listesi en iyi klinikleri mi gösterir?', 'Hayır. Yalnız yetkili olanları gösterir. Kalite sıralaması değildir.'],
      ['Dental sağlık turizmi için ayrı bir belge var mı?', 'Hayır. Diş klinikleri de aynı sağlık turizmi yetki belgesini alır.'],
      ['Klinik “en iyi” diye reklam yapabilir mi?', 'Kanıtlanamayan üstünlük sözlerinden kaçının. Bunun yerine hekimi, süreci ve belgeyi anlatın.'],
      ['Overseas klinik öneriyor mu?', 'Hayır. Biz kliniklere dijital pazarlama hizmeti veririz; hastaya klinik seçmeyiz.'],
    ],
    sources: [FAC_TR, REG_TR, ['GDC: yurt dışında diş tedavisi, hastalar için sorular (İngilizce)', GDC]],
    related: { title: 'Bundan sonra', text: `Kliniğin hazırlığı için [dental turizm](${DENTAL}), hastanın bütün yolu için [diş sağlık turizmi](${DENTAL_JOURNEY}) sayfasına bakın. Tanıtım hizmetimiz [diş kliniği reklam ajansı](${DENTAL_AGENCY}) sayfasında.` },
    cta: { title: 'Kliniğiniz aramada bulunuyor mu, bakalım', text: 'Kliniğinizin adını, şehrini ve hedef ülkenizi yazın. Hasta bilgisi göndermeyin.', button: 'Ön Görüşme Al' },
  },
  en: {
    ...EN,
    serviceName: 'Finding authorised dental clinics in Turkey',
    title: 'How to Find Authorised Dental Clinics in Turkey',
    description: 'How to find dental clinics in Turkey that may treat patients from abroad: the Ministry’s list, checking the certificate and comparing clinics.',
    h1: 'How to find dental clinics authorised for health tourism',
    lede: 'Facilitators, hotels and patients ask the same thing: is this clinic really authorised? Here is how to check, and how a clinic can pass the check easily.',
    answer: {
      title: 'Short answer',
      text: 'Authorised dental clinics are on the lists published by the Turkish Ministry of Health. Most dental clinics appear under “other health facilities”, but hospitals and private practices have their own lists. The name on the sign, website and contract should match the name on the list.',
    },
    sections: [
      {
        id: 'kontrol',
        title: 'How do you check a dental clinic in four steps?',
        steps: [
          ['Open the list', 'Choose the type of institution on the Ministry’s page of authorised facilities.'],
          ['Search by name and city', 'The brand may differ from the legal name. Ask the clinic for the exact name on the certificate.'],
          ['Ask for the certificate', 'Do the name, address and scope match the place of the appointment?'],
          ['Verify the dentist', 'Get the name, specialty and working days of the treating dentist in writing.'],
        ],
        outro: 'If a clinic is missing, do not assume it is unauthorised. The list may not be up to date, so ask for the current certificate.',
      },
      {
        id: 'karsilastir',
        title: 'How do you compare dental clinics?',
        table: {
          head: ['Point', 'Good sign', 'Be careful'],
          rows: [
            ['Quote', 'Every tooth and material listed', 'A one-line package price'],
            ['Number of visits', 'The reason is explained', 'The same length for everyone'],
            ['Guarantee', 'Clear terms, including travel costs', 'A “lifetime” promise'],
            ['Follow-up', 'A named contact after the return', 'Only a sales number'],
            ['Reviews', 'Detailed, from different dates', 'Similar sentences from the same days'],
          ],
        },
        outro: `Compare the lines of a quote with the table on our [dental prices](${DENTAL_PRICES}) page.`,
      },
      {
        id: 'araci',
        title: 'What should a facilitator ask for?',
        bullets: [
          'The authorisation and the status of accreditation or certification.',
          'Languages and hours in which the clinic answers.',
          'How many days a preliminary plan takes after the X-ray.',
          'Who tells the patient if the plan changes.',
          'Written rules for complaints and corrections.',
        ],
        outro: `Our guide to [agency and institution partnerships](${PARTNERS}) lists what the contract needs.`,
      },
      {
        id: 'gorunurluk',
        title: 'How can a clinic stand out in this search?',
        items: [
          ['Show the certificate', 'Put the certified name and type in the footer and on the contact page.'],
          ['Create dentist pages', 'Name, training and treatments for each dentist.'],
          ['Use one name', 'Keep name, address and phone the same on the website, maps and social media.'],
          ['Answer real questions', 'How many days, how many visits, what does the guarantee cover? Answer in the patient’s language.'],
        ],
        outro: `Our [dental SEO and GEO](${DENTAL_SEO}) guide covers search and AI answers.`,
      },
    ],
    faq: [
      ['Does the Ministry’s list show the best clinics?', 'No. It shows only those that are authorised. It is not a quality ranking.'],
      ['Is there a separate certificate for dental tourism?', 'No. Dental clinics get the same health tourism authorisation.'],
      ['Can a clinic advertise itself as the best?', 'Avoid claims you cannot prove. Describe the dentist, the process and the certificate instead.'],
      ['Does Overseas recommend clinics?', 'No. We provide digital marketing to clinics and do not choose clinics for patients.'],
    ],
    sources: [FAC_EN, REG_EN, ['GDC: going abroad for dental treatment', GDC]],
    related: { title: 'What comes next', text: `For clinic preparation, see [dental tourism](${DENTAL}); for the whole route, see [the dental patient’s journey](${DENTAL_JOURNEY}). Our service is described on the [dental advertising agency](${DENTAL_AGENCY}) page.` },
    cta: { title: 'Let us see whether patients can find you', text: 'Tell us your clinic’s name, city and target country. Please do not send patient data.', button: 'Request a Consultation' },
  },
};

export const FAIR_GUIDES = [FAIRS_GUIDE, KONYA_GUIDE, QUESTIONS_GUIDE, DENTAL_FIND_GUIDE];
