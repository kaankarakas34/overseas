// Hekimlere yönelik üç rehberin (CNT-14: D19, D20, D22) tek kaynağı; healthTourismGuides.mjs listesi üzerinden yayınlanır.
// Konu ayrımı: hizmet /doktor-marka-yonetimi, yasağın genel anlatımı /blog/doktor-reklam-yasagi-2026, hekim kaydının birbirine bağlanması /blog/doktor-entity-seo-nedir,
// yapay zekâ ölçüm yöntemi /blog/yapay-zeka-gorunurluk-analizi-nasil-yapilir sayfasındadır.
// Dayanak: 12.11.2025 tarihli ve 33075 sayılı Resmî Gazete'deki yönetmelik (madde 4, 5, 7, 8) ve Google Yardım; 25.12.2026'da okundu.

const RULE = 'https://www.resmigazete.gov.tr/eskiler/2025/11/20251112-2.htm';
const PROFILE = 'https://support.google.com/business/answer/3038177';
const PANEL = 'https://support.google.com/knowledgepanel/answer/7534842';
const REMOVE = 'https://support.google.com/websearch/answer/9673730';

const SITE = '/blog/doktor-web-sitesi-nasil-olmali';
const WEBSITE = '/doktor-web-sitesi-tasarimi';
const PRACTICE = '/blog/muayenehane-dijital-kimlik-yonetimi';
const AUDIT = '/blog/doktor-dijital-gorunurluk-analizi';
const ENTITY = '/blog/doktor-entity-seo-nedir';
const AI = '/blog/yapay-zeka-gorunurluk-analizi-nasil-yapilir';
const BAN = '/blog/doktor-reklam-yasagi-2026';
const SOCIAL = '/blog/doktor-sosyal-medya-kurallari';
const PHOTO = '/blog/doktor-oncesi-sonrasi-fotograf';
const REVIEWS = '/blog/doktor-hasta-yorumu-paylasabilir-mi';
const ABROAD = '/blog/doktor-yurt-disina-reklam-verebilir-mi';
const BRAND = '/doktor-marka-yonetimi';
const MULTI = '/saglik-turizmi/cok-dilli-web-sitesi';

const TR = { guide: true, hasEnglish: true, lang: 'tr', serviceCategory: 'Rehber', updated: '2026-12-25', faqTitle: 'Sık sorulan sorular', sourcesTitle: 'Kaynaklar' };
const EN = { guide: true, hasEnglish: true, lang: 'en', serviceCategory: 'Guide', updated: '2026-12-25', faqTitle: 'Frequently asked questions', sourcesTitle: 'Sources' };
const RULE_TR = ['Resmî Gazete 33075: Sağlık Hizmetlerinde Tanıtım ve Bilgilendirme Yönetmeliği', RULE];
const RULE_EN = ['Official Gazette 33075: regulation on health promotion and information (Turkish)', RULE];
const PROFILE_TR = ['Google İşletme Profili: hekim ve kurum kuralları (İngilizce)', PROFILE];
const PROFILE_EN = ['Google Business Profile: rules for practitioners and organisations', PROFILE];

const SITE_GUIDE = {
  path: SITE,
  tr: {
    ...TR,
    serviceName: 'Doktor web sitesi rehberi',
    title: 'Doktor Web Sitesi Nasıl Olmalı? Kontrol Listesi',
    description: 'Doktor web sitesi nasıl olmalı? Zorunlu bilgiler, hekim biyografisi, tedavi sayfası, yasak ifadeler ve yabancı hasta için ayrı site kuralı.',
    h1: 'Doktor web sitesi nasıl olmalı?',
    lede: 'İyi bir hekim sitesi övgüyle değil, kontrol edilebilir bilgiyle güven verir. Mevzuat da aynı şeyi ister.',
    answer: {
      title: 'Kısa cevap',
      text: 'Doktor web sitesinde uzmanlık, akademik unvan, hasta kabul yeri ve saati, eğitim, yayınlar ve sağlık bilgisi bulunabilir. Son güncelleme tarihi ile site editörünün iletişim bilgisi yazılmalıdır. Fiyat, kampanya, reklam niteliğinde hasta teşekkürü ve “en iyi” gibi üstünlük sözleri yer almaz.',
    },
    sections: [
      {
        id: 'sayfalar',
        title: 'Doktor sitesinde hangi sayfalar olmalı?',
        table: {
          head: ['Sayfa', 'Hastanın sorusu', 'İçinde ne olur?'],
          rows: [
            ['Hekim hakkında', 'Bu doktor kim?', 'Uzmanlık, eğitim, çalıştığı kurum, yayınlar'],
            ['İlgilendiği konular', 'Benim sorunuma bakıyor mu?', 'Uzmanlık alanındaki hastalık ve işlemler'],
            ['Tedavi bilgisi', 'Süreç nasıl, riski ne?', 'Uygunluk, aşamalar, riskler, iyileşme'],
            ['Sık sorulan sorular', 'Kısa cevabı ne?', 'Muayenede gerçekten sorulan sorular'],
            ['Yer ve iletişim', 'Nerede, ne zaman?', 'Adres, hasta kabul günleri, telefon'],
            ['Gizlilik', 'Bilgim nereye gidiyor?', 'Aydınlatma metni ve çerez tercihi'],
          ],
        },
        outro: 'Az sayıda ama eksiksiz sayfa yeterlidir. Aynı metni ilçe adını değiştirerek çoğaltmak hastaya bir şey katmaz.',
      },
      {
        id: 'biyografi',
        title: 'Hekim biyografisi nasıl yazılır?',
        steps: [
          ['İlk cümlede kim olduğunuzu söyleyin', 'Ad, tescilli uzmanlık ve çalıştığınız yer. Örnek: “Dr. Ad Soyad, İstanbul’da çalışan göz hastalıkları uzmanıdır.”'],
          ['Eğitimi yılıyla yazın', 'Tıp fakültesi, uzmanlık eğitimi ve varsa yan dal. Kurum adlarını kısaltmayın.'],
          ['Sertifikayı uzmanlık gibi göstermeyin', 'Yönetmelik, sertifikaya dayalı uzmanlık unvanı kullanılmasını yasaklar. Tescilli sertifikayı eğitimler bölümünde, kendi uzmanlık alanınız içindeyse yazabilirsiniz.'],
          ['Yayınlara bağlantı verin', 'Okuyan kişi yayını kendisi açıp görebilsin.'],
          ['Sayı yazacaksanız kaydı olsun', '“Binlerce başarılı ameliyat” kontrol edilemez ve üstünlük iddiası gibi okunabilir. Emin değilseniz yazmayın.'],
          ['Her yerde aynı bilgiyi kullanın', 'Hastane sayfası, Google profili ve kendi siteniz aynı unvanı ve adresi göstersin.'],
        ],
        outro: `Bu bilgilerin Google’da tek kişiye bağlanmasını [doktor entity SEO](${ENTITY}) yazısında anlattık.`,
      },
      {
        id: 'mevzuat',
        title: 'Yönetmeliğe göre sitede ne olur, ne olmaz?',
        table: {
          head: ['Konu', 'Kural'],
          rows: [
            ['Güncelleme tarihi', 'Açıkça yazılır'],
            ['Site editörüne ulaşma bilgisi', 'Açıkça yazılır'],
            ['Tedavi bilgisi', 'Yalnız konusunda yetkili sağlık meslek mensubu verir'],
            ['Fiyat, indirim, kampanya', 'Yer almaz'],
            ['Hasta teşekkürü', 'Reklam niteliğinde paylaşılmaz'],
            ['Kanıtlanmamış yöntem', 'Anlatılmaz, tedaviye yardımcı olduğu söylenmez'],
            ['Cihaz ve marka', 'Üstünlük iddiası, marka tanıtımı ve bağlantısı olmaz'],
            ['Hasta görüntüsü', 'Açık rıza, tarih ve uyarı metni gibi şartlara bağlıdır'],
            ['Ameliyat sırasındaki hasta görüntüsü', 'Paylaşılmaz'],
          ],
        },
        outro: `Görsel şartlarının tamamı için [öncesi ve sonrası fotoğraf](${PHOTO}), genel sınırlar için [doktor reklam yasağı](${BAN}) sayfasına bakın. Metin yayına girmeden hukuk danışmanınız da okumalıdır.`,
      },
      {
        id: 'tedavi-sayfasi',
        title: 'Tedavi sayfası nasıl yazılır?',
        bullets: [
          'İşlemin ne olduğunu ilk iki cümlede anlatın.',
          'Kimler için uygun olmayabileceğini de yazın.',
          'Riskleri ve iyileşme süresinin kişiden kişiye değiştiğini gizlemeyin.',
          'Alternatifleri kısaca söyleyin.',
          'Metni yazan veya kontrol eden hekimi ve tarihi gösterin.',
          '“Kesin sonuç”, “ağrısız” ve “en iyi” gibi sözleri çıkarın.',
        ],
      },
      {
        id: 'teknik',
        title: 'Teknik olarak ne kontrol edilir?', outro: 'Site yayında ama aramada çıkmıyorsa [doktor Google’da nasıl görünür](/blog/reklam-vermeden-doktor-googleda-nasil-gorunur) yazısına bakın.',
        steps: [
          ['Telefonda açın', 'Adres, telefon ve hasta kabul saatleri büyütmeden okunsun.'],
          ['Alan adını kendi adınıza alın', 'Ajans değişse de alan adı, barındırma ve ölçüm hesapları sizde kalsın.'],
          ['Her sayfanın tek konusu olsun', 'Başlık, sayfada cevaplanan soruyu söylesin.'],
          ['Formu kısa tutun', 'Ad, iletişim ve konu yeterlidir. Tahlil ve fotoğrafı açık formdan istemeyin.'],
          ['Arama motoruna kapalı kalmasın', 'Yayından sonra Google’da site adınızı aratıp sayfaların göründüğünü kontrol edin.'],
        ],
      },
      {
        id: 'yabanci-hasta',
        title: 'Yabancı hasta için ayrı site gerekir mi?',
        intro: 'Yurt dışına yönelik tanıtımın özel şartları, sağlık turizmi yetki belgesi olan sağlık tesisleri ve aracı kuruluşlar içindir. Hekimin kişisel sitesi bu belgeye sahip olmaz.',
        bullets: [
          'Yetkili tesis, yurt dışı tanıtımını ayrı bir site veya hesap üzerinden ve Türkçe dışındaki dillerde yapar.',
          'O sitede yetki belgesi ve HealthTürkiye logosu yer alır.',
          'Hekim, yetkili tesisin yabancı dildeki sitesinde gerçek uzmanlığı ve çalıştığı yerle tanıtılabilir.',
        ],
        outro: `Hekimin yurt dışına reklam vermesini [ayrı bir yazıda](${ABROAD}), dil yapısını [çok dilli web sitesi](${MULTI}) sayfasında ele aldık.`,
      },
    ],
    faq: [
      ['Doktorun kendi sitesi mi, hastane profili mi önemli?', 'İkisi farklı iş görür. Hastane profili nerede çalıştığınızı doğrular; kendi siteniz kurum değişse de sizde kalır. İkisindeki unvan ve uzmanlık aynı olmalıdır.'],
      ['Sitede randevu düğmesi olabilir mi?', 'Yönetmelik hastayı belirli bir hekime yönlendiren içeriği yasaklar; hasta kabul zamanı ve yeri ise yazılabilir. İletişim bilgisini sade biçimde verin, “hemen randevu alın” gibi çağrılardan kaçının ve düğme metnini hukuk danışmanınıza sorun.'],
      ['Hasta yorumlarını siteme koyabilir miyim?', 'Hekimin sitesinde hasta teşekkürünü reklam niteliğinde kullanmak yasaktır. Yurt dışına yönelik ayrı sitede yorum yayımlama imkânı yalnız yetkili sağlık tesisine, şartlı olarak tanınmıştır.'],
      ['Doktor sitesi için blog şart mı?', 'Hayır. Güncel tutamayacağınız bir blog yerine hastaların en çok sorduğu on soruyu iyi cevaplayan sayfalar yazın.'],
    ],
    sources: [RULE_TR, PROFILE_TR],
    related: { title: 'Sonraki adım', text: `Yeni açılan muayenehane için [muayenehane dijital kimlik](${PRACTICE}) rehberine geçin. Hakkınızda ne göründüğünü [görünürlük analiziyle](${AUDIT}) kontrol edin. Siteyi bizim hazırlamamızı isterseniz [doktor web sitesi tasarımı](${WEBSITE}) sayfasına bakın.` },
    cta: { title: 'Sitenizi birlikte kontrol edelim', text: 'Site adresinizi gönderin; eksik bilgileri ve riskli ifadeleri birlikte işaretleyelim.', button: 'Ön Görüşme Al' },
  },
  en: {
    ...EN,
    serviceName: 'Doctor website guide',
    title: 'What Should a Doctor’s Website Include? Checklist',
    description: 'What a doctor’s website in Turkey should include: required details, a clear biography, treatment pages, banned claims and the rules for foreign patients.',
    h1: 'What should a doctor’s website include?',
    lede: 'A good doctor’s website earns trust with facts people can check, not with praise. Turkish rules ask for the same.',
    answer: {
      title: 'Short answer',
      text: 'A doctor’s website in Turkey may show specialty, academic title, where and when patients are seen, training, publications and health information. It must state the last update and how to reach the site’s editor. Prices, campaigns, patient thank-you messages used as advertising and claims such as “the best” do not belong there.',
    },
    sections: [
      {
        id: 'sayfalar',
        title: 'Which pages does the website need?',
        table: {
          head: ['Page', 'The patient’s question', 'What it contains'],
          rows: [
            ['About the doctor', 'Who is this doctor?', 'Specialty, training, workplace, publications'],
            ['Areas of interest', 'Do they treat my problem?', 'Conditions and procedures within the specialty'],
            ['Treatment information', 'What happens, and what are the risks?', 'Suitability, steps, risks, recovery'],
            ['Common questions', 'What is the short answer?', 'Questions patients really ask'],
            ['Location and contact', 'Where and when?', 'Address, consultation days, phone'],
            ['Privacy', 'Where does my information go?', 'Privacy notice and cookie choices'],
          ],
        },
        outro: 'A few complete pages are enough. Copying the same text for every district gives patients nothing.',
      },
      {
        id: 'biyografi',
        title: 'How do you write a doctor’s biography?',
        steps: [
          ['Say who you are in the first sentence', 'Name, registered specialty and workplace. Example: “Dr Name Surname is an ophthalmologist working in Istanbul.”'],
          ['Give your training with dates', 'Medical school, specialist training and any subspecialty. Write the names of institutions in full.'],
          ['Do not present a certificate as a specialty', 'Turkish rules ban specialist titles based on certificates. You may list a registered certificate under training if it falls within your specialty.'],
          ['Link to your publications', 'Let readers open and check them.'],
          ['Keep evidence for every number', '“Thousands of successful operations” cannot be checked and may read as a claim of superiority. If in doubt, leave it out.'],
          ['Use the same details everywhere', 'Your hospital page, Google profile and website should show the same title and address.'],
        ],
        outro: `Our article on [doctor entity SEO](${ENTITY}) explains how Google connects these details to one person.`,
      },
      {
        id: 'mevzuat',
        title: 'What do Turkish rules allow on the site?',
        table: {
          head: ['Topic', 'Rule'],
          rows: [
            ['Date of last update', 'Must be clearly stated'],
            ['How to reach the site’s editor', 'Must be clearly stated'],
            ['Treatment information', 'Only from a health professional qualified in the subject'],
            ['Prices, discounts, campaigns', 'Not allowed'],
            ['Patient thank-you messages', 'Not allowed as advertising'],
            ['Unproven methods', 'Must not be described or said to help treatment'],
            ['Devices and brands', 'No superiority claims, brand promotion or links'],
            ['Patient images', 'Subject to conditions such as consent, dates and a warning text'],
            ['Patient images during surgery', 'Not allowed'],
          ],
        },
        outro: `See [before and after photos](${PHOTO}) for all the image conditions and the [doctor advertising ban](${BAN}) for the general limits. Your legal adviser should also read the text before it goes live.`,
      },
      {
        id: 'tedavi-sayfasi',
        title: 'How do you write a treatment page?',
        bullets: [
          'Explain what the procedure is in the first two sentences.',
          'Say who it may not suit.',
          'Be open about risks, and say that recovery differs from person to person.',
          'Mention the alternatives briefly.',
          'Show which doctor wrote or checked the text, and when.',
          'Remove words such as “guaranteed”, “painless” and “the best”.',
        ],
      },
      {
        id: 'teknik',
        title: 'What should you check technically?', outro: 'If the site is live but does not appear in search, see [how doctors appear on Google](/blog/reklam-vermeden-doktor-googleda-nasil-gorunur).',
        steps: [
          ['Open it on a phone', 'The address, phone number and consultation hours should be readable without zooming.'],
          ['Register the domain in your own name', 'Keep the domain, hosting and analytics accounts, even if you change agency.'],
          ['Give each page one topic', 'The title should name the question the page answers.'],
          ['Keep the form short', 'Name, contact and subject are enough. Do not ask for test results or photos in an open form.'],
          ['Make sure search engines can see it', 'After launch, search for your site on Google and check that the pages appear.'],
        ],
      },
      {
        id: 'yabanci-hasta',
        title: 'Do foreign patients need a separate site?',
        intro: 'The special rules for promotion abroad apply to health facilities and facilitators with a health tourism authorisation. A doctor’s personal website does not have one.',
        bullets: [
          'An authorised facility promotes itself abroad through a separate site or account, in languages other than Turkish.',
          'That site shows the authorisation certificate and the HealthTürkiye logo.',
          'The facility’s foreign-language site can present the doctor with their real specialty and workplace.',
        ],
        outro: `We cover [doctors advertising abroad](${ABROAD}) in a separate article and language structure on the [multilingual website](${MULTI}) page.`,
      },
    ],
    faq: [
      ['Which matters more, my own site or my hospital profile?', 'They do different jobs. The hospital profile confirms where you work; your own site stays with you if you move. Both should show the same title and specialty.'],
      ['Can the site have an appointment button?', 'The rules ban content that directs patients to a particular doctor, but you may state where and when you see patients. Give contact details plainly, avoid calls such as “book now” and ask your legal adviser about the button text.'],
      ['Can I publish patient reviews?', 'Using patient thanks as advertising on a doctor’s site is banned. Only authorised health facilities may publish reviews, under conditions, on a separate site aimed at people abroad.'],
      ['Does a doctor’s site need a blog?', 'No. If you cannot keep a blog up to date, write pages that answer the ten questions patients ask most.'],
    ],
    sources: [RULE_EN, PROFILE_EN],
    related: { title: 'Next step', text: `Opening a new practice? Read our guide to a [practice’s digital identity](${PRACTICE}). Use the [visibility check](${AUDIT}) to see what appears about you. If you would like us to build the site, see [doctor website design](${WEBSITE}).` },
    cta: { title: 'Let us check your website', text: 'Send us the address. We will mark missing details and risky wording together.', button: 'Request a Consultation' },
  },
};

const PRACTICE_GUIDE = {
  path: PRACTICE,
  tr: {
    ...TR,
    serviceName: 'Muayenehane rehberi',
    title: 'Muayenehane Tanıtımı ve Dijital Kimlik Nasıl Kurulur?',
    description: 'Yeni açılan muayenehane için tanıtım sınırları, açılış ayı kuralı, Google profili, web sitesi, sosyal medya ve ilk 30 günlük dijital kimlik planı.',
    h1: 'Yeni muayenehanenin dijital kimliği nasıl kurulur?',
    lede: 'Açılıştan önce iki soruyu çözün: Hasta sizi nerede bulacak, siz neyi yazabilirsiniz?',
    answer: {
      title: 'Kısa cevap',
      text: 'Önce ad, uzmanlık, adres ve telefonu tek belgede kesinleştirin. Sonra web sitesini, Google İşletme Profili’ni ve kullandığınız sosyal hesapları aynı bilgiyle açın. Muayenehane tanıtımı bilgilendirme sınırında kalır; fiyat, kampanya ve hediye duyurusu yapılmaz.',
    },
    sections: [
      {
        id: 'sinir',
        title: 'Muayenehane tanıtımında ne yapılabilir?',
        table: {
          head: ['Yapılabilir', 'Yapılamaz'],
          rows: [
            ['Adres, telefon, çalışma günü ve saati yazmak', 'Fiyat, indirim veya kampanya duyurmak'],
            ['Uzmanlık ve akademik unvanı göstermek', 'Sertifikayla uzmanlık unvanı kullanmak'],
            ['Uzmanlık alanında sağlık bilgisi vermek', 'Başka hekim veya kurumdan üstün olduğunu söylemek'],
            ['Google ve sosyal medyada ücretsiz kayıt açmak', 'Kaydı ücretle öne çıkarmak'],
            ['İzin veren kişiye bilgi göndermek', 'İzinsiz arama, SMS veya e-posta göndermek'],
            ['Açılışı sade biçimde haber vermek', 'Çekiliş, hediye veya ücretsiz muayene sunmak'],
          ],
        },
        outro: `Tablo, 12 Kasım 2025 tarihli yönetmeliğin 5. maddesine dayanır. İhlallerin sonucunu [doktor reklam yasağı](${BAN}) sayfasında bulabilirsiniz.`,
      },
      {
        id: 'acilis-ayi',
        title: 'Açılışta reklam verilebilir mi?',
        intro: 'Yönetmelik, sağlık tesislerine açılış tarihinden sonraki ilk bir ay için sponsorlu tanıtım ve bilgilendirme izni verir. İçerik yine bütün kurallara uymalıdır; fiyat ve kampanya bu ayda da yazılmaz.',
        bullets: [
          'İzin “sağlık tesisi” için yazılmıştır. Muayenehanenizin bu haktan yararlanıp yararlanmadığını reklamdan önce il sağlık müdürlüğüne yazılı sorun.',
          'Açılış tarihini gösteren belgeyi reklam kayıtlarıyla birlikte saklayın.',
          'Reklamın bitiş tarihini baştan girin; bir ay dolunca kendiliğinden dursun.',
          'Hastaya ait fotoğraf ve videolar bu dönemde de sponsorlu yayımlanamaz.',
        ],
      },
      {
        id: 'kimlik-belgesi',
        title: 'Önce hangi bilgiler kesinleşmeli?',
        intro: 'Şu bilgileri bir sayfaya yazın ve her kanala oradan kopyalayın.',
        table: {
          head: ['Bilgi', 'Nerede kullanılır?'],
          rows: [
            ['Hekimin adı ve unvanı', 'Tabela, site, Google, sosyal medya'],
            ['Tescilli uzmanlık', 'Site ve profil açıklamaları'],
            ['Tam adres ve kat bilgisi', 'Google, site, mesaj şablonu'],
            ['Tek telefon numarası', 'Bütün kanallar'],
            ['Hasta kabul günleri', 'Google ve iletişim sayfası'],
            ['Hesapların sahibi ve yedeği', 'Yalnız kendi kaydınız'],
          ],
        },
        outro: 'Önceki kurumun sayfasında adınız kalmışsa güncellemesini isteyin. İki ayrı adres gören hasta hangisinin doğru olduğunu bilemez. Doğru bilginin asıl adresi kendi sitenizdir; kapsamını [doktor web sitesi tasarımı](/doktor-web-sitesi-tasarimi) sayfasında bulabilirsiniz.',
      },
      {
        id: 'google-profili',
        title: 'Google İşletme Profili nasıl açılır?',
        steps: [
          ['Önce var olan kaydı arayın', 'Adınıza eskiden açılmış bir kayıt varsa yenisini açmadan onu düzeltin.'],
          ['Gerçek adınızı yazın', 'İsim alanına “en iyi”, ilçe adı veya tedavi eklemeyin.'],
          ['Doğru kategoriyi seçin', 'Uzmanlığınıza en yakın tek ana kategori yeterlidir.'],
          ['Adresi yerinde kontrol edin', 'Haritadaki iğne binanın girişini göstersin.'],
          ['Kendi fotoğraflarınızı kullanın', 'Bina girişi, bekleme alanı ve hekim. Hasta görünen kare kullanmayın.'],
          ['Yorumlara kişisel bilgi vermeden yanıt verin', 'Kişinin hastanız olduğunu bile doğrulamayın. Yorum karşılığında hediye veya indirim önermeyin.'],
        ],
        outro: `Yorumları sitenizde veya hesabınızda paylaşmanın sınırını [hasta yorumu yazısında](${REVIEWS}) anlattık.`,
      },
      {
        id: 'otuz-gun',
        title: 'İlk 30 gün ne yapılır?',
        table: {
          head: ['Dönem', 'Yapılacak iş', 'Bitti sayılması için'],
          rows: [
            ['1–7. gün', 'Bilgi sayfası, alan adı, telefon', 'Bütün kanallarda aynı bilgi'],
            ['8–14. gün', 'Site: hekim, iletişim ve üç tedavi sayfası', 'Telefonda okunuyor, tarih ve editör yazıyor'],
            ['15–21. gün', 'Google profili ve eski kayıtların düzeltilmesi', 'Adınız aranınca doğru adres çıkıyor'],
            ['22–30. gün', 'Bir sosyal hesap ve dört bilgilendirici paylaşım', 'Her paylaşım kural listesinden geçti'],
          ],
        },
        outro: `Paylaşım konusu seçerken [doktor sosyal medya kurallarına](${SOCIAL}) bakın. Her kanalı aynı anda açmayın; güncelleyebileceğiniz kadarını açın.`,
      },
      {
        id: 'olcum',
        title: 'İşe yaradığını nasıl anlarsınız?',
        bullets: [
          'Adınız arandığında ilk sayfada doğru adres ve telefon görünüyor mu?',
          'Yeni hastaya “Bizi nereden buldunuz?” diye soruluyor ve cevap yazılıyor mu?',
          'Google profilinden kaç arama ve yol tarifi isteği geldi?',
          'Hangi sayfa okunuyor, hangi soru telefonda hâlâ tekrar soruluyor?',
        ],
      },
    ],
    faq: [
      ['Muayenehane adı seçerken nelere dikkat edilir?', 'Uygunluğu yalnız reklam kurallarından ibaret değildir; ruhsat ve tabela kuralları da vardır. Adı il sağlık müdürlüğüyle netleştirmeden alan adı, logo ve tabela için ödeme yapmayın.'],
      ['Web sitesi olmadan yalnız Instagram yeter mi?', 'Başlangıçta hasta sizi bulabilir, ama hesap platforma bağlıdır ve aranan bilgi gönderiler arasında kaybolur. Tek sayfalık bir site bile adres, uzmanlık ve hasta kabul saatini sabit tutar.'],
      ['Tanıdıklarıma açılış mesajı atabilir miyim?', 'Yönetmelik, kişinin bilgisi ve rızası olmadan tanıtım iletisi gönderilmesini yasaklar. Eski hasta listesini toplu mesaj için kullanmayın.'],
      ['Açılış için gazeteye ilan verebilir miyim?', 'İlk bir ay için tanınan izin bütün platformları kapsar, ancak “sağlık tesisi” için yazılmıştır. Metni ve muayenehanenizin durumunu il sağlık müdürlüğüne sorun.'],
    ],
    sources: [RULE_TR, PROFILE_TR],
    related: { title: 'Kurulumdan sonra', text: `Sitenin içeriği için [doktor web sitesi kontrol listesini](${SITE}) kullanın. Bu işleri birlikte yürütmek isterseniz [doktor marka yönetimi](${BRAND}) sayfasına bakın.` },
    cta: { title: 'Açılış planınızı birlikte çıkaralım', text: 'Açılış tarihinizi ve uzmanlığınızı yazın; hangi kanalın önce açılacağını konuşalım.', button: 'Ön Görüşme Al' },
  },
  en: {
    ...EN,
    serviceName: 'Private practice guide',
    title: 'How to Build a New Medical Practice’s Online Identity',
    description: 'For new medical practices in Turkey: promotion limits, the opening month rule, Google profile, website, social media and a plan for the first 30 days.',
    h1: 'How do you build a new practice’s digital identity?',
    lede: 'Settle two questions before you open: where will patients find you, and what are you allowed to say?',
    answer: {
      title: 'Short answer',
      text: 'First, fix your name, specialty, address and phone number in one document. Then open your website, Google Business Profile and any social accounts with the same details. In Turkey, promoting a practice must stay within the limits of providing information; prices, campaigns and gifts cannot be advertised.',
    },
    sections: [
      {
        id: 'sinir',
        title: 'What can a practice do to promote itself?',
        table: {
          head: ['Allowed', 'Not allowed'],
          rows: [
            ['Giving the address, phone number and opening hours', 'Announcing prices, discounts or campaigns'],
            ['Showing specialty and academic title', 'Using a specialist title based on a certificate'],
            ['Giving health information within your specialty', 'Claiming to be better than other doctors or clinics'],
            ['Creating free listings on Google and social media', 'Paying to push a listing up'],
            ['Sending information to people who agreed', 'Calls, texts or emails without permission'],
            ['Announcing the opening in plain words', 'Prize draws, gifts or free consultations'],
          ],
        },
        outro: `The table is based on article 5 of the regulation of 12 November 2025. Our page on the [doctor advertising ban](${BAN}) covers the consequences of a breach.`,
      },
      {
        id: 'acilis-ayi',
        title: 'Can you advertise the opening?',
        intro: 'The regulation lets health facilities run sponsored promotion for the first month after opening. The content must still follow every other rule, so prices and campaigns stay out.',
        bullets: [
          'The permission is written for a “health facility”. Ask the provincial health directorate in writing whether your practice qualifies before you advertise.',
          'Keep the document showing your opening date with your ad records.',
          'Set the end date at the start, so the ad stops by itself after a month.',
          'Photos and videos of patients cannot be sponsored during this period either.',
        ],
      },
      {
        id: 'kimlik-belgesi',
        title: 'Which details should you settle first?',
        intro: 'Write these on one page and copy them to every channel from there.',
        table: {
          head: ['Detail', 'Where it is used'],
          rows: [
            ['Doctor’s name and title', 'Sign, website, Google, social media'],
            ['Registered specialty', 'Website and profile descriptions'],
            ['Full address, including the floor', 'Google, website, message template'],
            ['One phone number', 'Every channel'],
            ['Consultation days', 'Google and the contact page'],
            ['Account owner and backup', 'Your own records only'],
          ],
        },
        outro: 'If your name is still on a former employer’s page, ask them to update it. Patients who see two addresses cannot tell which is right.',
      },
      {
        id: 'google-profili',
        title: 'How do you set up a Google Business Profile?',
        steps: [
          ['Look for an existing profile first', 'If there is an old one in your name, correct it instead of opening another.'],
          ['Use your real name', 'Do not add “best”, a district or a treatment to the name.'],
          ['Choose the right category', 'One main category that is closest to your specialty is enough.'],
          ['Check the address on site', 'The pin should point to the entrance of the building.'],
          ['Use your own photos', 'The entrance, the waiting area and the doctor. Do not show patients.'],
          ['Reply to reviews without personal details', 'Do not even confirm that the person is your patient. Never offer gifts or discounts for a review.'],
        ],
        outro: `Our article on [patient reviews](${REVIEWS}) explains the limits on sharing them on your site or account.`,
      },
      {
        id: 'otuz-gun',
        title: 'What should you do in the first 30 days?',
        table: {
          head: ['Period', 'Task', 'Done when'],
          rows: [
            ['Days 1–7', 'Details page, domain, phone', 'Every channel shows the same details'],
            ['Days 8–14', 'Website: doctor, contact and three treatment pages', 'Readable on a phone, with a date and editor'],
            ['Days 15–21', 'Google profile and correcting old listings', 'A search for your name shows the right address'],
            ['Days 22–30', 'One social account and four informative posts', 'Each post has been checked against the rules'],
          ],
        },
        outro: `See the [social media rules for doctors](${SOCIAL}) when choosing topics. Open only as many channels as you can keep up to date.`,
      },
      {
        id: 'olcum',
        title: 'How do you know it is working?',
        bullets: [
          'Does a search for your name show the right address and phone number on the first page?',
          'Do you ask new patients how they found you, and write down the answer?',
          'How many calls and direction requests came from your Google profile?',
          'Which pages are read, and which questions do people still ask by phone?',
        ],
      },
    ],
    faq: [
      ['What should I consider when naming the practice?', 'Advertising rules are only part of it; licensing and signage rules apply too. Do not pay for a domain, logo or sign until you have cleared the name with the provincial health directorate.'],
      ['Is Instagram enough without a website?', 'Patients may find you at first, but the account depends on the platform and key details get lost among posts. Even a one-page site keeps your address, specialty and hours in one place.'],
      ['Can I message people I know about the opening?', 'The regulation bans promotional messages sent without the person’s knowledge and consent. Do not use an old patient list for bulk messages.'],
      ['Can I place a newspaper ad for the opening?', 'The first-month permission covers all platforms, but it is written for a “health facility”. Ask the provincial health directorate about your text and your practice’s status.'],
    ],
    sources: [RULE_EN, PROFILE_EN],
    related: { title: 'After the setup', text: `Use our [doctor website checklist](${SITE}) for the content. If you would like help with all of this, see [doctor branding](${BRAND}).` },
    cta: { title: 'Let us plan your opening', text: 'Tell us your opening date and specialty. We will discuss which channel to open first.', button: 'Request a Consultation' },
  },
};

const AUDIT_GUIDE = {
  path: AUDIT,
  tr: {
    ...TR,
    serviceName: 'Doktor görünürlük analizi',
    title: 'Doktor Dijital Görünürlük Analizi Nasıl Yapılır?',
    description: 'Doktorlar için dijital görünürlük analizi: Google’da ve yapay zekâda adınızı aratma, yanlış bilgiyi düzeltme ve dijital itibarı izleme adımları.',
    h1: 'Doktor dijital görünürlük analizi nasıl yapılır?',
    lede: 'Hasta muayeneden önce adınızı aratır. Bu analiz, onun gördüğünü sizin de görmenizi sağlar.',
    answer: {
      title: 'Kısa cevap',
      text: 'Gizli pencerede adınızı uzmanlığınız ve şehrinizle aratın, ilk iki sayfadaki sonuçları tabloya yazın. Her sonucu doğru, eski, yanlış veya size ait değil diye işaretleyin. Aynı soruyu yapay zekâ araçlarına da sorun. Önce yanlış adres ve unvanı düzeltin.',
    },
    sections: [
      {
        id: 'aramalar',
        title: 'Hangi aramalar yapılır?',
        table: {
          head: ['Arama', 'Neyi gösterir?'],
          rows: [
            ['Ad soyad', 'İlk izlenim ve adaşlarla karışma'],
            ['Ad soyad + uzmanlık', 'Uzmanlığınız doğru biliniyor mu?'],
            ['Ad soyad + şehir', 'Adres ve harita kaydı doğru mu?'],
            ['Ad soyad + çalıştığınız kurum', 'Eski kurum hâlâ görünüyor mu?'],
            ['Ad soyad + yorum', 'Hangi siteler hakkınızda sayfa açmış?'],
            ['Ad soyad, görseller', 'Eski veya izinsiz fotoğraf var mı?'],
          ],
        },
        outro: 'Aramayı oturumu kapalı bir pencerede yapın. Google sonuçları konuma ve geçmişe göre değiştiği için telefonla ve başka bir yerden de tekrarlayın.',
      },
      {
        id: 'tablo',
        title: 'Sonuçlar nasıl kaydedilir?',
        intro: 'Aşağıdaki satırlar uydurma örnektir; kendi tablonuzu aynı sütunlarla kurun.',
        table: {
          head: ['Sonuç', 'Durum', 'Sorun', 'Kim düzeltir?'],
          rows: [
            ['Kendi sitesi', 'Doğru', '—', '—'],
            ['Eski hastane sayfası', 'Eski', 'Hâlâ orada çalışıyor görünüyor', 'Hastane'],
            ['Doktor rehberi sitesi', 'Yanlış', 'Uzmanlık alanı hatalı', 'Rehber sitesi'],
            ['Harita kaydı', 'Yanlış', 'Telefon eski', 'Hekim'],
            ['Haber', 'Size ait değil', 'Adaş', 'Düzeltme gerekmez, not edilir'],
          ],
        },
      },
      {
        id: 'yapay-zeka',
        title: 'Yapay zekâ sizi nasıl anlatıyor?',
        steps: [
          ['Üç soru sorun', '“Dr. Ad Soyad kimdir?”, “Nerede çalışıyor?”, “Uzmanlığı nedir?”'],
          ['Birden fazla araçta deneyin', 'ChatGPT, Gemini ve Perplexity farklı kaynaklar kullanabilir.'],
          ['Cevabı ve kaynağı kaydedin', 'Yanlış cümlenin hangi sayfadan geldiğini bulun; düzeltilecek yer orasıdır.'],
          ['Tek cevaba güvenmeyin', 'Aynı soru farklı günlerde farklı cevap verebilir. Soruyu birkaç kez tekrarlayın.'],
        ],
        outro: `Soru listesi ve puanlama yöntemi [yapay zekâ görünürlük analizi](${AI}) rehberindedir. Adınız hiç geçmiyorsa [doktor ChatGPT’de nasıl görünür](/blog/doktor-chatgptde-nasil-gorunur) yazısındaki adımlara geçin.`,
      },
      {
        id: 'duzeltme',
        title: 'Yanlış bilgi nasıl düzeltilir?',
        table: {
          head: ['Yer', 'Ne yapılır?'],
          rows: [
            ['Kendi siteniz ve hesaplarınız', 'Aynı gün düzeltin; ötekilere örnek olur'],
            ['Eski çalıştığınız kurum', 'Yazılı güncelleme isteyin'],
            ['Google harita kaydı', 'Kaydın yönetimini isteyin veya düzenleme önerin'],
            ['Google bilgi paneli', '“Geri bildirim” bağlantısından düzeltme önerin'],
            ['Doktor rehberi siteleri', 'Belgeyle başvurun, tarihini not edin'],
            ['Kişisel telefon veya ev adresi', 'Google’dan arama sonucunun kaldırılmasını isteyin'],
          ],
        },
        outro: 'Google bir sonucu aramadan kaldırsa bile sayfa kendi sitesinde durur. Asıl düzeltme için o siteye de başvurun. Doğru bilgiyi kendi sitenizde de yayınlayın; siteniz yoksa [doktor web sitesi tasarımı](/doktor-web-sitesi-tasarimi) sayfasına bakın.',
      },
      {
        id: 'itibar',
        title: 'Olumsuz yorum görünce ne yapılır?',
        bullets: [
          'Yanıt vermeden önce yorumun ekran görüntüsünü ve tarihini saklayın.',
          'Kişinin hastanız olduğunu, tanısını veya tedavisini yazmayın. Genel bir cümleyle iletişim yolu gösterin.',
          'Sahte veya hakaret içeren yorumu platformun kendi bildirim yolundan iletin.',
          'Olumlu yorum satın almayın ve çalışanlara yazdırmayın.',
          'Haklı bir şikâyetse işleyişi düzeltin. Aynı konu tekrar ediyorsa sorun yorumda değildir.',
          'Hukuki adım gerekiyorsa cevap yazmadan önce avukatınıza danışın.',
        ],
      },
      {
        id: 'siralama',
        title: 'Önce hangisi düzeltilir?',
        steps: [
          ['Hastayı yanlış yere götüren bilgi', 'Adres, telefon ve hasta kabul günleri.'],
          ['Mesleki kimlik hatası', 'Unvan, uzmanlık ve çalışılan kurum.'],
          ['Mevzuata aykırı ifade', 'Kendi sitenizde kalan fiyat, kampanya veya üstünlük sözü.'],
          ['Eksik bilgi', 'Biyografi, yayınlar ve sık sorulan sorular.'],
        ],
        outro: 'Analizi üç ayda bir ve kurum değiştirdiğinizde tekrarlayın. Bu çalışma yanlış bilgiyi azaltır; belirli bir sırada çıkmayı garanti etmez.',
      },
    ],
    faq: [
      ['Bu analizi kendim yapabilir miyim?', 'Evet. Tek hekim için aramaları yapmak ve tabloyu doldurmak zor değildir. Kurum değiştiren, adaşı olan veya birkaç dilde görünen hekimlerde iş uzayabilir.'],
      ['Google’daki kötü haberi sildirebilir miyim?', 'Yalnız beğenmediğiniz için hayır. Google belirli kişisel bilgiler için kaldırma isteği alır. Yanlış veya hukuka aykırı içerikte önce yayımlayan siteye, gerekirse avukata başvurulur.'],
      ['Adaşım olan doktorla karışıyorum, ne yapmalıyım?', 'Adınızı her yerde aynı biçimde, uzmanlık, şehir ve kurumla birlikte yazın. Kendi sitenizdeki biyografiyi güncel tutun ve resmî profillerinize bağlantı verin.'],
      ['Doktor dijital itibar yönetimi ne demek?', 'Hakkınızdaki bilginin doğru olmasını sağlamak ve yeni içerikleri düzenli izlemektir. Yorum satın almak veya eleştiriyi gizlemek itibar yönetimi değildir.'],
    ],
    sources: [
      ['Google: bilgi panelini düzeltme (İngilizce)', PANEL],
      ['Google: kişisel bilgilerin aramadan kaldırılması (İngilizce)', REMOVE],
      PROFILE_TR,
      RULE_TR,
    ],
    related: { title: 'Düzeltmeden sonra', text: `Eksik kalan bilgiyi sitenize eklemek için [doktor web sitesi kontrol listesini](${SITE}) kullanın. Google’ın sizi tek kişi olarak tanıması için [doktor entity SEO](${ENTITY}) yazısını okuyun. Meslektaşlara dönük profil için [doktorlar için LinkedIn](/doktorlar-icin-linkedin-pazarlamasi), haberlerde doğru anılmak için [doktor PR ve medya](/doktor-pr-medya-tanitimi) sayfasına bakın. Düzenli takip [doktor marka yönetimi](${BRAND}) kapsamındadır.` },
    cta: { title: 'Adınızı birlikte aratalım', text: 'Adınızı, uzmanlığınızı ve çalıştığınız kurumu yazın; ilk sonuçları birlikte inceleyelim.', button: 'Ön Görüşme Al' },
  },
  en: {
    ...EN,
    serviceName: 'Doctor visibility check',
    title: 'How to Check a Doctor’s Online Visibility',
    description: 'A practical visibility check for doctors: search your name on Google and AI tools, correct wrong information and keep an eye on your online reputation.',
    h1: 'How do you check a doctor’s online visibility?',
    lede: 'Patients search your name before they see you. This check shows you what they see.',
    answer: {
      title: 'Short answer',
      text: 'In a private window, search for your name with your specialty and city, and list the results on the first two pages. Mark each one as correct, outdated, wrong or not about you. Ask AI tools the same question. Correct wrong addresses and titles first.',
    },
    sections: [
      {
        id: 'aramalar',
        title: 'Which searches should you run?',
        table: {
          head: ['Search', 'What it shows'],
          rows: [
            ['Your full name', 'The first impression, and confusion with namesakes'],
            ['Name + specialty', 'Is your specialty shown correctly?'],
            ['Name + city', 'Are the address and map listing right?'],
            ['Name + workplace', 'Does a former employer still appear?'],
            ['Name + reviews', 'Which sites have a page about you?'],
            ['Name, in images', 'Are there old or unauthorised photos?'],
          ],
        },
        outro: 'Use a window where you are signed out. Google results change with location and history, so repeat the search on a phone and from another place.',
      },
      {
        id: 'tablo',
        title: 'How do you record the results?',
        intro: 'The rows below are made-up examples. Use the same columns for your own table.',
        table: {
          head: ['Result', 'Status', 'Problem', 'Who corrects it'],
          rows: [
            ['Own website', 'Correct', '—', '—'],
            ['Former hospital’s page', 'Outdated', 'Still shown as working there', 'Hospital'],
            ['Doctor directory', 'Wrong', 'Incorrect specialty', 'Directory'],
            ['Map listing', 'Wrong', 'Old phone number', 'Doctor'],
            ['News article', 'Not about you', 'Namesake', 'No correction; make a note'],
          ],
        },
      },
      {
        id: 'yapay-zeka',
        title: 'What do AI tools say about you?',
        steps: [
          ['Ask three questions', '“Who is Dr Name Surname?”, “Where do they work?” and “What is their specialty?”'],
          ['Try more than one tool', 'ChatGPT, Gemini and Perplexity may use different sources.'],
          ['Save the answer and its source', 'Find the page a wrong sentence came from; that is the place to correct.'],
          ['Do not rely on one answer', 'The same question may get a different answer on another day. Ask it several times.'],
        ],
        outro: `Our [AI visibility analysis](${AI}) guide has a list of questions and a scoring method. If your name does not come up at all, follow [how doctors appear in ChatGPT](/blog/doktor-chatgptde-nasil-gorunur).`,
      },
      {
        id: 'duzeltme',
        title: 'How do you correct wrong information?',
        table: {
          head: ['Where', 'What to do'],
          rows: [
            ['Your own site and accounts', 'Correct them the same day; others can then follow'],
            ['A former employer', 'Ask for an update in writing'],
            ['Google map listing', 'Request access to the listing or suggest an edit'],
            ['Google knowledge panel', 'Suggest a correction through the “Feedback” link'],
            ['Doctor directories', 'Apply with proof and note the date'],
            ['Private phone number or home address', 'Ask Google to remove the search result'],
          ],
        },
        outro: 'Even if Google removes a result from search, the page stays on its own site. Contact that site too for a real correction.',
      },
      {
        id: 'itibar',
        title: 'What should you do about a negative review?',
        bullets: [
          'Save a screenshot and the date before you reply.',
          'Do not mention that the person is your patient, their diagnosis or treatment. Offer a way to get in touch in general terms.',
          'Report fake or abusive reviews through the platform’s own process.',
          'Do not buy positive reviews or ask staff to write them.',
          'If the complaint is fair, fix the process. If the same point keeps coming up, the review is not the problem.',
          'If legal steps may be needed, speak to your lawyer before replying.',
        ],
      },
      {
        id: 'siralama',
        title: 'What should you correct first?',
        steps: [
          ['Anything that sends patients to the wrong place', 'Address, phone number and consultation days.'],
          ['Mistakes in your professional identity', 'Title, specialty and workplace.'],
          ['Wording that breaks the rules', 'Prices, campaigns or claims of superiority left on your own site.'],
          ['Missing information', 'Biography, publications and common questions.'],
        ],
        outro: 'Repeat the check every three months and whenever you change workplace. It reduces wrong information; it does not guarantee a position in the results.',
      },
    ],
    faq: [
      ['Can I do this check myself?', 'Yes. For one doctor, running the searches and filling in the table is not hard. It may take longer if you have changed workplace, share a name with someone or appear in several languages.'],
      ['Can I have a bad news story removed from Google?', 'Not just because you dislike it. Google accepts removal requests for certain personal information. For false or unlawful content, contact the publisher first and a lawyer if necessary.'],
      ['I am confused with another doctor. What can I do?', 'Write your name the same way everywhere, with your specialty, city and workplace. Keep the biography on your own site up to date and link to your official profiles.'],
      ['What is online reputation management for doctors?', 'Making sure information about you is correct and keeping an eye on new content. Buying reviews or hiding criticism is not reputation management.'],
    ],
    sources: [
      ['Google: updating a knowledge panel', PANEL],
      ['Google: removing personal information from Search', REMOVE],
      PROFILE_EN,
      RULE_EN,
    ],
    related: { title: 'After the corrections', text: `Use our [doctor website checklist](${SITE}) to add missing details to your site. Read about [doctor entity SEO](${ENTITY}) to help Google recognise you as one person. For a profile aimed at colleagues, see [LinkedIn for doctors](/doktorlar-icin-linkedin-pazarlamasi); for being quoted correctly in the news, see [PR and media for doctors](/doktor-pr-medya-tanitimi). Regular monitoring is part of our [doctor branding](${BRAND}) service.` },
    cta: { title: 'Let us search your name together', text: 'Tell us your name, specialty and workplace. We will go through the first results with you.', button: 'Request a Consultation' },
  },
};

export const DOCTOR_GUIDES = [SITE_GUIDE, PRACTICE_GUIDE, AUDIT_GUIDE];
