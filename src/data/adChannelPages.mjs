// /saglik-turizmi-google-ads, /saglik-turizmi-meta-reklamlari ve /saglik-turizmi-landing-page sayfalarının iki dilde gövde metni.
// Kullanan yerler: ServiceSections.tsx (iki dil) ve scripts/prerender.js (Türkçe statik HTML).
// Dayanaklar (24.12.2026'da okundu): Google konum hedefleme ve sağlık reklamları sayfaları, Meta kişisel nitelikler ve
// sağlık ilkeleri, Resmî Gazete 33075 madde 5, 7, 8. Sınır: bütçe, 30 günlük plan ve kanal seçimi reklam yönetimi sayfasındadır.

const REG = 'https://www.resmigazete.gov.tr/eskiler/2025/11/20251112-2.htm';
const G_LOC = 'https://support.google.com/google-ads/answer/1722038';
const G_HEALTH = 'https://support.google.com/adspolicy/answer/176031';
const M_ATTR = 'https://transparency.meta.com/policies/ad-standards/objectionable-content/privacy-violations-personal-attributes/';
const M_REVIEW = 'https://transparency.meta.com/policies/ad-standards/';
const M_HEALTH = 'https://transparency.meta.com/policies/ad-standards/restricted-goods-services/health-wellness/';

export const GOOGLE_ADS_TR = {
  cta: 'Google Ads hesabınızı birlikte inceleyelim',
  sections: [
    {
      id: 'kimler-icin',
      kicker: 'Uygunluk',
      title: 'Sağlık turizmi Google reklamları kimler için uygundur?',
      image: 'international_seo_analytics',
      alt: 'Ülkelere göre arama sıralaması ve teknik SEO sonuçlarını gösteren örnek SEO paneli',
      text: [
        'Sağlık turizmi Google Ads, yurt dışında bir tedaviyi veya kliniği zaten arayan kişilere ulaşır. Sağlık turizmi yetki belgesi olan, hedef dilde yanıt verebilen ve başvuruyu kaydeden kurumlar için uygundur.',
        'Bir Google Ads ajansı aramayı artıramaz; var olan aramada doğru kişiye doğru cevabı göstermeye çalışır. Tedavinizi hedef ülkede az kişi arıyorsa [Meta reklamları](/saglik-turizmi-meta-reklamlari) daha iyi bir başlangıç olabilir.',
      ],
    },
    {
      id: 'kurallar',
      kicker: 'Kurallar',
      title: 'Hedefleme ayarında hangi kurallar geçerli?',
      text: ['Sağlık reklamında bazı alışılmış ayarlar kullanılamaz. Hesabı kurmadan önce bu üç konuyu kontrol ederiz.'],
      table: {
        head: ['Konu', 'Kural', 'Hesapta karşılığı'],
        rows: [
          ['Türkiye', 'Türkiye’de yaşayanlara dönük talep oluşturulamaz', 'Yalnız hedef ülkede bulunan kişiler seçilir; ilgi gösterenler ayarı kapatılır'],
          ['Dil', 'Sponsorlu tanıtım Türkçe dışındaki dillerde yapılır', 'Reklam ve açılış sayfası hedef dilde hazırlanır'],
          ['İlaç ve özel tedaviler', 'Bazı konular ülkeye göre onay ister ya da yasaktır', 'Reklam metni ve açılış sayfası önceden taranır'],
        ],
      },
      sources: [
        ['Google: konum hedefleme seçenekleri (İngilizce)', G_LOC],
        ['Google: sağlık ve ilaç reklamları (İngilizce)', G_HEALTH],
        ['Resmî Gazete 33075, madde 8: yurt dışına yönelik tanıtım', REG],
      ],
    },
    {
      id: 'arama-niyeti',
      kicker: 'Anahtar kelime',
      title: 'Hangi aramalara reklam verilir?',
      text: ['Aynı tedaviyi arayan iki kişi aynı şeyi istemeyebilir. Kampanyayı kelime sayısına göre değil, kişinin ne istediğine göre ayırırız. Örnekler hedef ülkenin dilinde yeniden araştırılır. Kendi listenizi hazırlamak için [anahtar kelime ve negatif kelime rehberine](/blog/saglik-turizmi-google-ads-anahtar-kelime-secimi) bakabilirsiniz.'],
      table: {
        head: ['Arama', 'Kişi ne istiyor?', 'Ne yaparız?'],
        rows: [
          ['Tedavi + Türkiye veya İstanbul', 'Klinik karşılaştırıyor', 'Önce bu grubu açarız'],
          ['Yalnız tedavi adı', 'Kendi ülkesinde de arıyor olabilir', 'Küçük bütçeyle deneriz'],
          ['Nedir, riskleri, iyileşme', 'Bilgi topluyor', 'Reklam yerine rehber hazırlarız'],
          ['İş ilanı, eğitim, ücretsiz', 'Hasta değil', 'Negatif listeye ekleriz'],
        ],
      },
    },
    {
      id: 'yonetim',
      kicker: 'Yönetim',
      title: 'Google Ads yönetimi nasıl ilerler?',
      text: ['Google tarafı, bütün [sağlık turizmi reklam yönetimi](/hizmetler/performans-pazarlama) çalışmasının bir parçasıdır. Kendiniz kurmak isterseniz [Google Ads kurulum rehberine](/blog/saglik-turizmi-icin-google-ads-nasil-yapilir) bakabilirsiniz.'],
      steps: [
        ['Ölçümü kurarız', 'Form, telefon ve WhatsApp tıklamasını ayrı ayrı sayarız. Ölçüm çalışmadan bütçe açmayız.'],
        ['Dar başlarız', 'Tek ülke, tek dil ve birkaç tedaviyle başlarız. Her tedavi kendi açılış sayfasına gider.'],
        ['Arama terimlerini okuruz', 'Gerçekte ne arandığına bakar, ilgisiz aramaları çıkarır, işe yarayan grubu büyütürüz.'],
      ],
    },
    {
      id: 'ajans-mi-ekip-mi',
      kicker: 'Karar',
      title: 'Google Ads yönetimini ajansa mı vermeli, ekibiniz mi yapmalı?',
      text: ['Doğru cevap hesabın büyüklüğünden çok, işe her hafta kimin bakacağına bağlıdır.'],
      table: {
        head: ['Durumunuz', 'Uygun yol', 'Neden?'],
        rows: [
          ['Tek ülke, tek tedavi ve hedef dili bilen bir çalışan var', 'Kendi ekibiniz', 'Arama terimlerini kendisi okuyup hızlı karar verebilir'],
          ['Hesap açık ama başvurular uygun değil', 'Google Ads danışmanlığı', 'Önce konum, ölçüm ve arama terimleri incelenir; uygulamayı ekibiniz yapabilir'],
          ['Birden çok ülke, dil veya tedavi var', 'Google Ads yönetimi', 'Kampanya, metin ve açılış sayfası her dil için ayrı izlenmelidir'],
          ['Başvuruya aynı gün dönecek kimse yok', 'Reklamı bekletmek', 'Gelen başvuru karşılanmazsa bütçe boşa gider'],
        ],
      },
    },
    {
      id: 'rapor',
      kicker: 'Rapor',
      title: 'Google Ads ajansından hangi raporu istemelisiniz?',
      text: ['Tıklama sayısı tek başına yeterli değildir. Raporda en az şu beş bilgi bulunmalıdır.'],
      table: {
        head: ['Raporda ne olmalı?', 'Size ne gösterir?'],
        rows: [
          ['Reklamın çıktığı gerçek aramalar ve çıkarılanlar', 'Bütçenin ilgisiz kişilere gidip gitmediğini'],
          ['Ülke ve dile göre harcama', 'Hangi pazarın ne kadar tükettiğini'],
          ['Form, telefon ve WhatsApp sayıları, ayrı ayrı', 'Kişilerin size hangi yoldan ulaştığını'],
          ['Ulaşılan ve uygun bulunan başvuru', 'Sayının gerçek görüşmeye dönüşüp dönüşmediğini'],
          ['O ay yapılan değişiklik ve sonraki adım', 'Yönetim ücretinin karşılığını'],
        ],
      },
    },
    {
      id: 'butce-ve-lead',
      kicker: 'Bütçe ve sonuç',
      title: 'Google Ads bütçesi neye göre artırılır?',
      image: 'crm_ai_dashboard',
      alt: 'Ülkelere göre başvuruları, aday hunisini ve kanal dağılımını gösteren örnek sağlık turizmi CRM paneli',
      text: [
        'Form sayısı arttığı için değil, ekibin görüşebildiği uygun başvuru arttığı için. Bu yüzden lead takibi reklam hesabında değil, CRM kaydında biter. Kaynak bilgisi olmayan başvuru hangi kelimenin işe yaradığını göstermez.',
        'Google’a sağlık bilgisi göndermeyiz. Başvurunun hangi aşamaya geldiğini paylaşmak gerekiyorsa bunun izin ve hukuk tarafını önce kurumunuzla netleştiririz. Tutarı hesaplamak için [reklam bütçesi rehberini](/blog/saglik-turizmi-reklam-butcesi-nasil-belirlenir) kullanabilirsiniz.',
      ],
    },
  ],
};

export const GOOGLE_ADS_EN = {
  cta: 'Review your Google Ads account with us',
  sections: [
    {
      id: 'kimler-icin',
      kicker: 'Suitability',
      title: 'Who are Google Ads suitable for in medical tourism?',
      image: 'international_seo_analytics',
      text: [
        'Google Ads reaches people abroad who are already searching for a treatment or clinic. It suits organisations that hold a health tourism authorisation, can reply in the target language and record every inquiry.',
        'An agency cannot create more searches. It works to show the right answer to the right person in searches that already exist. If few people search for your treatment in the target country, [Meta Ads](/saglik-turizmi-meta-reklamlari) may be a better start.',
      ],
    },
    {
      id: 'kurallar',
      kicker: 'Rules',
      title: 'Which targeting rules apply?',
      text: ['Some familiar settings cannot be used for health advertising. We check these three points before building the account.'],
      table: {
        head: ['Topic', 'Rule', 'In the account'],
        rows: [
          ['Türkiye', 'Demand must not be created among people living in Türkiye', 'Only people present in the target country are selected; the interest option is switched off'],
          ['Language', 'Sponsored promotion must be in languages other than Turkish', 'Ads and landing pages are prepared in the target language'],
          ['Medicines and special treatments', 'Some topics need approval or are banned, depending on the country', 'Ad text and landing pages are checked first'],
        ],
      },
      sources: [
        ['Google: location targeting options', G_LOC],
        ['Google: healthcare and medicines policy', G_HEALTH],
        ['Official Gazette 33075, article 8: promotion aimed abroad (in Turkish)', REG],
      ],
    },
    {
      id: 'arama-niyeti',
      kicker: 'Keywords',
      title: 'Which searches should trigger your ads?',
      text: ['Two people searching for the same treatment may want different things. We separate campaigns by what the person wants, not by the number of keywords. The examples are researched again in the target language. To build your own list, see our [keyword and negative keyword guide](/blog/saglik-turizmi-google-ads-anahtar-kelime-secimi).'],
      table: {
        head: ['Search', 'What does the person want?', 'What do we do?'],
        rows: [
          ['Treatment + Türkiye or Istanbul', 'Comparing clinics', 'Open this group first'],
          ['Treatment name only', 'May be looking in their own country', 'Test with a small budget'],
          ['What is it, risks, recovery', 'Collecting information', 'Prepare a guide instead of an ad'],
          ['Jobs, courses, free', 'Not a patient', 'Add to the negative list'],
        ],
      },
    },
    {
      id: 'yonetim',
      kicker: 'Management',
      title: 'How does Google Ads management work?',
      text: ['Google is one part of our wider [advertising management](/hizmetler/performans-pazarlama) work.'],
      steps: [
        ['Set up measurement', 'We count forms, calls and WhatsApp clicks separately. We do not start spending until measurement works.'],
        ['Start narrow', 'We begin with one country, one language and a few treatments. Each treatment has its own landing page.'],
        ['Read the search terms', 'We look at what people really searched for, remove irrelevant searches and grow the groups that work.'],
      ],
    },
    {
      id: 'butce-ve-lead',
      kicker: 'Budget and results',
      title: 'When should the Google Ads budget grow?',
      image: 'crm_ai_dashboard',
      text: [
        'When your team can speak to more suitable patients, not simply when there are more forms. That is why tracking ends in the CRM, not in the ad account. An inquiry without a source cannot show which keyword worked.',
        'We do not send health information to Google. If sharing the stage of an inquiry is necessary, we first settle consent and the legal side with your organisation.',
      ],
    },
  ],
};

export const META_ADS_TR = {
  cta: 'İlk reklam fikirlerini birlikte seçelim',
  sections: [
    {
      id: 'ne-ise-yarar',
      kicker: 'Tanım',
      title: 'Sağlık turizmi Meta reklamları ne işe yarar?',
      image: 'aesthetic_case_visual',
      alt: 'Estetik klinik ekibi dijital masada tedavi planı üzerinde çalışıyor',
      text: [
        'Sağlık turizmi Meta reklamları, tedaviyi henüz aramayan ama ilgilenebilecek kişilere kliniği, hekimi ve süreci tanıtır. Reklamlar Instagram ve Facebook’ta görünür; kişi forma, web sitesine veya WhatsApp’a geçer.',
        'Ücretsiz paylaşımla karıştırılmamalıdır. Hesabın günlük yönetimini [sosyal medya yönetimi](/hizmetler/sosyal-medya-yonetimi) sayfasında, reklamı kendiniz kurmanın adımlarını [sağlık turizmi Instagram reklamları](/blog/saglik-turizmi-icin-instagram-reklamlari-nasil-verilir) rehberinde anlattık.',
      ],
    },
    {
      id: 'ajans-ne-yapar',
      kicker: 'Kapsam',
      title: 'Sağlık turizmi Meta reklam ajansı ne yapar?',
      text: ['Reklamı yayına almak işin küçük parçasıdır. Asıl iş, doğru ülkede doğru şeyi anlatmak ve gelen kişiyi takip etmektir. Google tarafıyla birlikte yürütülecekse [sağlık turizmi reklam yönetimi](/hizmetler/performans-pazarlama) sayfasına bakın.'],
      steps: [
        ['Yetkiyi ve hesabı kontrol ederiz', 'Kurumun yetki belgesine, reklamın çıkacağı Instagram ve Facebook hesabına ve açılacak sayfaya bakarız.'],
        ['Ülkeyi ve dili ayırırız', 'Her ülke kendi reklam setinde kalır. Metni o dilde yeniden yazarız; Türkçe metni kelime kelime çevirmeyiz.'],
        ['Videoyu ve metni hazırlarız', 'Hekim anlatımı, süreç videosu ve klinik turuyla başlarız. Tıbbi bilgiyi hekiminiz onaylar.'],
        ['Başvuru yolunu kurarız', 'Formu, WhatsApp’ı veya açılış sayfasını başvuru kaydına bağlar, gerçek bir deneme mesajıyla sınarız.'],
        ['Sonucu okur, reklamı değiştiririz', 'Hangi reklamın görüşülebilen başvuru getirdiğine bakar, zayıf olanı kapatırız.'],
      ],
    },
    {
      id: 'kurallar',
      kicker: 'Kurallar',
      title: 'Meta sağlık reklamlarında neye izin veriyor?',
      text: ['Reklam iki kapıdan geçer: Meta’nın ilkeleri ve Türkiye’deki yönetmelik. Birinin izin verdiğini diğeri sınırlayabilir.'],
      table: {
        head: ['Konu', 'Meta', 'Türkiye’deki yönetmelik'],
        rows: [
          ['Yaş', 'Kozmetik işlem reklamı en az 18 yaşa gösterilir', 'Küçüklerin görseli için veli veya vasi rızası gerekir'],
          ['Öncesi/sonrası', '18 yaş üstüne gösterilebilir', 'Hasta rızası, aynı çekim koşulu ve tarih gerekir; düzeltme yapılamaz'],
          ['Hitap', 'Kişinin sağlık durumunu bildiğinizi ima edemezsiniz', 'Yanıltıcı ve üstünlük bildiren ifade kullanılamaz'],
          ['Hedef kitle', 'Ülke ve yaş seçilir', 'Türkiye seçilemez, otomatik hedef kitle kapatılır'],
        ],
      },
      sources: [
        ['Meta: sağlık ve zindelik reklamları', M_HEALTH],
        ['Meta: gizlilik ihlalleri ve kişisel nitelikler', M_ATTR],
        ['Resmî Gazete 33075, madde 5, 7 ve 8', REG],
      ],
    },
    {
      id: 'reklam-metni',
      kicker: 'Reklam metni',
      title: 'Kurala uygun reklam metni nasıl yazılır?',
      image: 'dental_case_visual',
      alt: 'Diş hekimi muayenehanede hastaya tablet üzerinden tedavi planını anlatıyor',
      text: [
        'Kişiyi değil, hizmeti anlatın. “Saçlarınız mı dökülüyor?” sorusu kişinin sağlık durumuna gönderme yapar. “Saç ekimi süreci İstanbul’da nasıl ilerliyor?” ise süreci anlatır. Onayı yine Meta verir; hiçbir ajans bunu garanti edemez.',
        'Bedeninden utandıran veya kesin sonuç vadeden metin kullanmayız. Yönetmelik genel tanıtımda fiyatı yasaklar, yetkili kurumların yurt dışına dönük tanıtımında ise fiyat ve indirim duyurusuna izin verir. Fiyat yazılacaksa neyi kapsadığını da yazarız.',
      ],
    },
    {
      id: 'reddedilen-reklam',
      kicker: 'Reddedilen reklam',
      title: 'Meta sağlık reklamı neden reddedilir?',
      text: [
        'Meta yalnız metne bakmaz. Görseli, videoyu, hedeflemeyi ve reklamın açtığı sayfayı da inceler. Reklam metni doğru olsa bile açılış sayfasındaki “garantili sonuç” cümlesi sorun çıkarabilir.',
        'Reddedilen reklamı yeni hesapla yeniden göndermeyiz. Gerekçeyi okur, metni ve sayfayı birlikte düzeltir, hata Meta’daysa itiraz ederiz. Tekrarlayan ihlaller reklam hesabının kısıtlanmasına yol açabildiği için reddedilen cümlelerin kaydını tutarız. Adımları [Instagram reklamları rehberinde](/blog/saglik-turizmi-icin-instagram-reklamlari-nasil-verilir#ret) bulabilirsiniz.',
      ],
      sources: [['Meta: reklam standartları ve inceleme (İngilizce)', M_REVIEW]],
    },
    {
      id: 'branslar',
      kicker: 'Branşlar',
      title: 'Hangi branşta reklam neyi anlatmalı?',
      text: ['Akışta gezinen kişi henüz karar vermemiştir. Bu yüzden ilk reklam fiyat veya sonuç değil, o branşta en çok merak edilen soruyu cevaplar.'],
      table: {
        head: ['Branş', 'İlk reklamın konusu', 'Kaçınılacak anlatım'],
        rows: [
          ['Saç ekimi', 'Ekimi kimin yaptığı ve ilk ayların nasıl geçtiği', 'Kesin greft sayısı veya yoğunluk sözü'],
          ['Diş', 'Kaç ziyaret gerektiği ve kontrolün nasıl yapılacağı', 'Muayene olmadan kesin plan'],
          ['Estetik cerrahi', 'Cerrahın kim olduğu ve kararın nasıl verildiği', 'Bedeni kusurlu gösteren cümle'],
          ['Yüz cerrahisi', 'İyileşme sürecinin gerçek görünümü', 'Kısa sürede bitecekmiş izlenimi'],
          ['Göz', 'Uygunluğun hangi muayeneyle belli olduğu', 'Herkese uygunmuş gibi anlatım'],
          ['Tüp bebek', 'Sürecin adımları ve mahremiyetin nasıl korunduğu', 'Başarı oranı veya gebelik vaadi'],
        ],
      },
    },
    {
      id: 'form-mu-whatsapp-mi',
      kicker: 'Başvuru',
      title: 'Form mu, WhatsApp mı, web sitesi mi?',
      text: ['Sağlık turizmi lead reklamları hızlı başvuru getirir, ama kolay doldurulan form daha az düşünülmüş olabilir. Seçimi ekibin yanıt düzenine göre yaparız. Ayrıntılı karşılaştırma [lead formu mu, WhatsApp mı](/blog/saglik-turizmi-reklam-lead-formu-ve-whatsapp) rehberindedir.'],
      table: {
        head: ['Yol', 'Ne zaman uygundur?', 'Zayıf yanı'],
        rows: [
          ['Meta formu', 'Ekip gün içinde arayabiliyorsa', 'İlgisi zayıf kişiler de doldurabilir'],
          ['WhatsApp', 'Hedef dilde hızlı yazışılabiliyorsa', 'Kaydedilmezse takip kaybolur'],
          ['Açılış sayfası', 'Tedavi açıklama istiyorsa', 'Sayfa yavaşsa ziyaretçi ayrılır'],
        ],
      },
    },
    {
      id: 'olcum',
      kicker: 'Ölçüm',
      title: 'Meta reklam yönetiminde CPL yeterli mi?',
      image: 'crm_ai_dashboard',
      alt: 'Ülkelere göre başvuruları, aday hunisini ve kanal dağılımını gösteren örnek sağlık turizmi CRM paneli',
      text: [
        'Değil. CPL, yani başvuru başına maliyet, ucuz ama ulaşılamayan başvuruları da iyi gösterir. Biz ulaşılan, uygun bulunan ve randevu alan kişi başına maliyete de bakarız. Uygunluğun ölçüsünü [lead kalitesi](/blog/saglik-turizminde-lead-kalitesi) rehberinde bulabilirsiniz.',
        'Reklam fikirlerini tek tek deneriz: önce konu, sonra ilk cümle, sonra biçim. Hepsini birden değiştirince neyin işe yaradığı anlaşılmaz.',
      ],
    },
  ],
};

export const META_ADS_EN = {
  cta: 'Choose the first ad ideas with us',
  sections: [
    {
      id: 'ne-ise-yarar',
      kicker: 'Definition',
      title: 'What can Meta Ads do for medical tourism?',
      image: 'aesthetic_case_visual',
      text: [
        'Meta Ads introduce the clinic, physician and process to people who are not searching yet but may be interested. Ads appear on Instagram and Facebook and lead to a form, website or WhatsApp.',
        'This is different from unpaid posting, which we cover on our [social media management](/hizmetler/sosyal-medya-yonetimi) page.',
      ],
    },
    {
      id: 'ajans-ne-yapar',
      kicker: 'Scope',
      title: 'What does a medical tourism Meta Ads agency do?',
      text: ['Publishing the ad is the small part. The real work is saying the right thing in the right country and following up with the people who reply. If Google runs alongside it, see our [advertising management](/hizmetler/performans-pazarlama) page.'],
      steps: [
        ['Check the authorisation and account', 'We look at the organisation’s certificate, the Instagram and Facebook account that will run the ad, and the page it opens.'],
        ['Separate countries and languages', 'Each country has its own ad set. We rewrite the text in that language instead of translating it word for word.'],
        ['Prepare the videos and text', 'We start with a physician explaining, a process video and a clinic tour. Your physician approves medical information.'],
        ['Set up the inquiry route', 'We connect the form, WhatsApp or landing page to your inquiry records and check it with a real test message.'],
        ['Read the results and change the ads', 'We look at which ad brings inquiries your team can speak to, and switch off the weak ones.'],
      ],
    },
    {
      id: 'kurallar',
      kicker: 'Rules',
      title: 'What does Meta allow in health advertising?',
      text: ['An ad passes two gates: Meta’s policies and the Turkish regulation. What one allows, the other may restrict.'],
      table: {
        head: ['Topic', 'Meta', 'Turkish regulation'],
        rows: [
          ['Age', 'Ads for cosmetic procedures must target people aged 18 or over', 'Images of minors need consent from a parent or guardian'],
          ['Before and after', 'Can be shown to people aged 18 or over', 'Needs patient consent, the same shooting conditions and dates; no retouching'],
          ['Wording', 'You must not imply that you know a person’s health condition', 'No misleading or superiority claims'],
          ['Audience', 'Country and age are selected', 'Türkiye cannot be selected and automatic audiences are switched off'],
        ],
      },
      sources: [
        ['Meta: health and wellness advertising', M_HEALTH],
        ['Meta: privacy violations and personal attributes', M_ATTR],
        ['Official Gazette 33075, articles 5, 7 and 8 (in Turkish)', REG],
      ],
    },
    {
      id: 'reklam-metni',
      kicker: 'Ad text',
      title: 'How do you write an ad that respects the rules?',
      image: 'dental_case_visual',
      text: [
        'Describe the service, not the person. “Are you losing your hair?” refers to someone’s health. “How does a hair transplant in Istanbul work?” explains the process. Meta still makes the decision, and no agency can guarantee approval.',
        'We do not use text that shames people or promises certain results. The Turkish regulation bans prices in general promotion, but allows price and discount announcements in promotion aimed abroad by authorised organisations. If a price is shown, we also state what it covers.',
      ],
    },
    {
      id: 'reddedilen-reklam',
      kicker: 'Rejected ads',
      title: 'Why does Meta reject health ads?',
      text: [
        'Meta does not only read the text. It also reviews the image, video, targeting and the page the ad opens. Even if the ad is fine, a “guaranteed results” line on the landing page can cause a problem.',
        'We do not resubmit a rejected ad from a new account. We read the reason, correct the text and page together, and ask for a review if Meta made the mistake. Repeated violations can lead to a restricted ad account, so we keep a record of rejected wording. The steps are in our [Instagram ads guide](/blog/saglik-turizmi-icin-instagram-reklamlari-nasil-verilir#ret).',
      ],
      sources: [['Meta: advertising standards and review', M_REVIEW]],
    },
    {
      id: 'branslar',
      kicker: 'Specialties',
      title: 'What should the ad explain in each specialty?',
      text: ['People scrolling through their feed have not decided yet. The first ad should answer the most common question in that specialty, not lead with a price or result.'],
      table: {
        head: ['Specialty', 'Topic of the first ad', 'What to avoid'],
        rows: [
          ['Hair transplant', 'Who performs it and what the first months are like', 'Promising a fixed graft count or density'],
          ['Dental', 'How many visits are needed and how follow-up works', 'A final plan without an examination'],
          ['Plastic surgery', 'Who the surgeon is and how the decision is made', 'Wording that presents the body as flawed'],
          ['Facial surgery', 'What recovery really looks like', 'Suggesting it will be over quickly'],
          ['Eye care', 'Which examination shows whether it is suitable', 'Suggesting it suits everyone'],
          ['IVF', 'The steps and how privacy is protected', 'Success rates or promises of pregnancy'],
        ],
      },
    },
    {
      id: 'form-mu-whatsapp-mi',
      kicker: 'Inquiries',
      title: 'Form, WhatsApp or website?',
      text: ['Lead ads bring quick inquiries, but a form that is easy to fill in may also be less considered. We choose according to how your team replies. See our [lead form or WhatsApp](/blog/saglik-turizmi-reklam-lead-formu-ve-whatsapp) guide for a detailed comparison.'],
      table: {
        head: ['Route', 'When does it suit?', 'Weak point'],
        rows: [
          ['Meta form', 'The team can call the same day', 'People with little interest may also fill it in'],
          ['WhatsApp', 'The team can reply quickly in the target language', 'Follow-up is lost if chats are not recorded'],
          ['Landing page', 'The treatment needs explaining', 'Visitors leave if the page is slow'],
        ],
      },
    },
    {
      id: 'olcum',
      kicker: 'Measurement',
      title: 'Is cost per lead enough?',
      image: 'crm_ai_dashboard',
      text: [
        'No. Cost per lead also makes cheap inquiries that nobody can reach look good. We also look at the cost per person reached, found suitable and booked.',
        'We test one idea at a time: first the topic, then the opening line, then the format. If everything changes at once, nobody knows what worked.',
      ],
    },
  ],
};

export const LANDING_PAGE_TR = {
  cta: 'İlk açılış sayfanızı planlayalım',
  sections: [
    {
      id: 'ne-zaman',
      kicker: 'İhtiyaç',
      title: 'Sağlık turizmi landing page ne zaman gerekir?',
      image: 'web_landing_page_design',
      alt: 'Dizüstü bilgisayar ve telefonda açık örnek sağlık turizmi web sitesi tasarımı',
      text: [
        'Belirli bir tedavi için, belirli bir ülkeye reklam verecekseniz gerekir. Landing page, reklamı tıklayan kişinin geldiği tek konulu sayfadır: bir tedavi, bir dil ve bir sonraki adım.',
        'Kurumun bütün hizmetlerini anlatacaksanız önce [sağlık turizmi web sitesi tasarımı](/hizmetler/web-sitesi-landing-page) gerekir. Sayfayı kendiniz hazırlayacaksanız [landing page rehberini](/blog/saglik-turizmi-landing-page-nasil-olmali) kullanabilirsiniz.',
      ],
    },
    {
      id: 'reklamla-uyum',
      kicker: 'Sayfa planı',
      title: 'Sayfada hangi soru nerede yanıtlanır?',
      text: ['Kişi reklamda ne okuduysa sayfanın başında onu bulmalıdır. Sıra, hastanın sorma sırasını izler.'],
      table: {
        head: ['Bölüm', 'Hastanın sorusu', 'Ne yazılır?'],
        rows: [
          ['Giriş', 'Doğru yere mi geldim?', 'Reklamdaki tedavi ve şehir, tek iletişim yolu'],
          ['Süreç', 'Kaç gün kalacağım, ne olacak?', 'Başvurudan kontrole kadar adımlar'],
          ['Hekim ve tesis', 'Kime güveneceğim?', 'Hekimin adı, uzmanlığı ve doğrulanabilir yetki belgesi'],
          ['Riskler', 'Bana uygun olmayabilir mi?', 'Hekim onaylı kısa bilgi'],
          ['Başvuru', 'Şimdi ne yapmalıyım?', 'Kısa form ve ne zaman aranacağı'],
        ],
      },
    },
    {
      id: 'fiyat-ve-gorsel',
      kicker: 'Kurallar',
      title: 'Landing page’e fiyat ve hasta görseli konur mu?',
      text: [
        'Yönetmelik genel sağlık tanıtımında fiyatı yasaklar. Yetkili kurumların yurt dışına dönük tanıtımında ise fiyat, indirim ve kampanya duyurusuna izin verir. Fiyat yazılacaksa neyi kapsadığını ve nelerin değiştirdiğini de açıklarız; kesin plan hekim değerlendirmesinden sonra belli olur.',
        'Hasta görseli ve yorumu yalnız yetki belgeli sağlık tesisinin yurt dışına dönük sitesinde, belgelenmiş açık rızayla kullanılır. Yetki belgesi ve HealthTürkiye logosu da bu sitede bulunmalıdır.',
      ],
      sources: [['Resmî Gazete 33075, madde 5, 7 ve 8', REG]],
    },
    {
      id: 'surec',
      kicker: 'Süreç',
      title: 'Bir açılış sayfası nasıl hazırlanır?',
      text: ['Her dil için sayfayı yeniden kurmayız; ama metni kelime kelime de çevirmeyiz. O ülkedeki kişinin sorularına göre düzenleriz.'],
      steps: [
        ['Soruları toplarız', 'Reklam metnini, arama terimlerini ve ekibinize gelen mesajları birlikte okuruz.'],
        ['Yazar ve tasarlarız', 'Önce telefon ekranını hazırlarız. Tıbbi bilgiyi hekim onaylar.'],
        ['Bağlar ve deneriz', 'Form, WhatsApp ve ölçümü gerçek bir deneme başvurusuyla sınarız, sonra reklamı açarız.'],
      ],
    },
    {
      id: 'olcum',
      kicker: 'İyileştirme',
      title: 'Yayından sonra ne değiştirilir?',
      image: 'crm_ai_dashboard',
      alt: 'Ülkelere göre başvuruları, aday hunisini ve kanal dağılımını gösteren örnek sağlık turizmi CRM paneli',
      text: [
        'Tek seferde tek şey: başlık, form uzunluğu veya bölüm sırası. Az ziyaretçiyle yapılan karşılaştırma yanıltır; böyle durumda kişilerin sayfayı nerede bıraktığına ve ekibe ne sorduğuna bakarız.',
        'Başarıyı form sayısıyla değil, görüşülebilen uygun başvuruyla ölçeriz. Reklam tarafı için [Google Ads](/saglik-turizmi-google-ads) ve [Meta reklamları](/saglik-turizmi-meta-reklamlari) sayfalarına bakabilirsiniz.',
      ],
    },
  ],
};

export const LANDING_PAGE_EN = {
  cta: 'Plan your first landing page with us',
  sections: [
    {
      id: 'ne-zaman',
      kicker: 'When you need one',
      title: 'When does a clinic need a landing page?',
      image: 'web_landing_page_design',
      text: [
        'You need one when you advertise a specific treatment in a specific country. A landing page is the single-topic page people reach after clicking the ad: one treatment, one language and one next step.',
        'If you want to present everything your organisation offers, start with a [medical tourism website](/hizmetler/web-sitesi-landing-page).',
      ],
    },
    {
      id: 'reklamla-uyum',
      kicker: 'Page plan',
      title: 'Which question is answered where?',
      text: ['Visitors should find what they read in the ad at the top of the page. The order follows the order in which patients ask.'],
      table: {
        head: ['Section', 'Patient’s question', 'What do we write?'],
        rows: [
          ['Opening', 'Am I in the right place?', 'The treatment and city from the ad, and one way to get in touch'],
          ['Process', 'How long will I stay and what happens?', 'The steps from inquiry to follow-up'],
          ['Physician and facility', 'Who can I trust?', 'The physician’s name and specialty, and an authorisation that can be verified'],
          ['Risks', 'Could it be unsuitable for me?', 'Short information approved by the physician'],
          ['Inquiry', 'What should I do now?', 'A short form and when to expect a call'],
        ],
      },
    },
    {
      id: 'fiyat-ve-gorsel',
      kicker: 'Rules',
      title: 'Can the page show prices and patient images?',
      text: [
        'The Turkish regulation bans prices in general health promotion, but allows price, discount and campaign announcements in promotion aimed abroad by authorised organisations. If a price is shown, we explain what it covers and what can change it; the final plan depends on the medical assessment.',
        'Patient images and reviews may appear only on the website for abroad of an authorised health facility, with documented explicit consent. The authorisation certificate and HealthTürkiye logo must also be on that site.',
      ],
      sources: [['Official Gazette 33075, articles 5, 7 and 8 (in Turkish)', REG]],
    },
    {
      id: 'surec',
      kicker: 'Process',
      title: 'How is a landing page prepared?',
      text: ['We do not rebuild the page for each language, but we do not translate word for word either. The text is adapted to the questions people ask in that country.'],
      steps: [
        ['Collect the questions', 'We read the ad text, search terms and messages your team receives.'],
        ['Write and design', 'We design for the phone screen first. The physician approves medical information.'],
        ['Connect and test', 'We check the form, WhatsApp and measurement with a real test inquiry, then start the ads.'],
      ],
    },
    {
      id: 'olcum',
      kicker: 'Improvement',
      title: 'What changes after launch?',
      image: 'crm_ai_dashboard',
      text: [
        'One thing at a time: the headline, form length or section order. Comparisons with few visitors are misleading, so in that case we look at where people leave and what they ask your team.',
        'We measure success by suitable inquiries your team can speak to, not by the number of forms. See also [Google Ads](/saglik-turizmi-google-ads) and [Meta Ads](/saglik-turizmi-meta-reklamlari).',
      ],
    },
  ],
};
