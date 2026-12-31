// CNT-05: sosyal medya, video ve içerik takvimi metinleri (P09, D21, P10 blog yazıları ve D05 doktor sayfası).
// Konu ayrımı: hizmetin kendisi /hizmetler/sosyal-medya-yonetimi, çekim /hizmetler/icerik-produksiyon,
// neyin paylaşılabileceği /blog/doktor-sosyal-medya-kurallari. YouTube ve Google kuralları 26.12.2026'da okundu.
const CLINIC = '/blog/klinik-sosyal-medya-yonetimi-nasil-yapilir';
const CALENDAR = '/blog/doktor-sosyal-medya-icerik-takvimi';
const AGENCY = '/blog/saglik-turizmi-sosyal-medya-ajansi-secimi';
const VIDEO = '/doktorlar-icin-youtube-instagram-icerik-pazarlamasi';
const SERVICE = '/hizmetler/sosyal-medya-yonetimi';
const PRODUCTION = '/hizmetler/icerik-produksiyon';
const AD_MANAGEMENT = '/hizmetler/performans-pazarlama';
const RULES = '/blog/doktor-sosyal-medya-kurallari';
const PHOTO = '/blog/doktor-oncesi-sonrasi-fotograf';
const REVIEW = '/blog/doktor-hasta-yorumu-paylasabilir-mi';
const LAW = '/blog/saglik-turizmi-reklam-mevzuati-2026';
const INSTA = '/blog/doktor-instagram-reklami-verebilir-mi';

const RULE = 'https://www.resmigazete.gov.tr/eskiler/2025/11/20251112-2.htm';
const RULE_TR = ['Resmî Gazete 33075: Sağlık Hizmetlerinde Tanıtım ve Bilgilendirme Yönetmeliği', RULE];
const RULE_EN = ['Official Gazette 33075: regulation on health promotion and information (Turkish)', RULE];
const YT_SEARCH = 'https://support.google.com/youtube/answer/16090438';
const YT_CHAPTERS = 'https://support.google.com/youtube/answer/9884579';
const YT_HEALTH = 'https://support.google.com/youtube/answer/12796915';
const G_VIDEO = 'https://developers.google.com/search/docs/appearance/video';

const PAGE_TR = { hasEnglish: true, lang: 'tr', updated: '2026-12-26', faqTitle: 'Sık sorulan sorular', sourcesTitle: 'Kaynaklar' };
const PAGE_EN = { hasEnglish: true, lang: 'en', updated: '2026-12-26', faqTitle: 'Frequently asked questions', sourcesTitle: 'Sources' };
const TR = { ...PAGE_TR, guide: true, serviceCategory: 'Rehber' };
const EN = { ...PAGE_EN, guide: true, serviceCategory: 'Guide' };

export const SOCIAL_CONTENT_GUIDES = [
  {
    path: CLINIC,
    tr: {
      ...TR, path: CLINIC,
      serviceName: 'Klinik sosyal medya yönetimi',
      title: 'Klinik Sosyal Medya Yönetimi Nasıl Yapılır? | Overseas',
      description: 'Klinik sosyal medya yönetimi nasıl yapılır? Hesap kurulumu, konu seçimi, hekim onayı, haftalık düzen ve rapor için uygulanabilir kontrol listesi.',
      h1: 'Klinik sosyal medya yönetimi nasıl yapılır? Kontrol listesi',
      lede: 'Çok paylaşım yapmak şart değil. Hastanın sorusunu doğru kişiye cevaplatmak ve gelen mesajı kaybetmemek yeter.',
      answer: {
        title: 'Klinik sosyal medya yönetimi nasıl yapılır?',
        text: 'Önce hesaptaki kurum bilgisini doğrulayın. Sonra hastaların en çok sorduğu soruları listeleyin, her içeriği hekime onaylatın ve mesajlara kimin cevap vereceğini belirleyin. Her ay sonunda hangi içeriğin soru veya başvuru getirdiğine bakın.',
      },
      sections: [
        {
          id: 'hazirlik',
          title: 'İlk paylaşımdan önce ne hazır olmalı?',
          bullets: [
            'Hesapların sahibi klinik olsun; şifre tek kişide veya ajansta kalmasın.',
            'Klinik adı, adres, telefon ve uzmanlık bilgisi [klinik web sitesiyle](/hizmetler/web-sitesi-landing-page) aynı yazsın.',
            'Türkiye’ye ve yurt dışına dönük hesapları ayırın. Kuralları farklıdır.',
            'Tıbbi metni kimin, son hâlini kimin onaylayacağını yazın.',
            'Hastanın göründüğü her çekim için izin formu ve saklama yeri belli olsun.',
          ],
          outro: `Yurt dışı hesabının şartları [sağlık turizmi reklam mevzuatı](${LAW}) yazısında.`,
        },
        {
          id: 'konular',
          title: 'Klinik ne paylaşmalı? Konu nasıl seçilir?',
          intro: 'Fikir aramadan önce hasta danışmanınıza bu ay en çok ne sorulduğunu sorun. Cevaplar konu listenizdir.',
          table: {
            head: ['Hastanın sorusu', 'Uygun biçim', 'Bilgiyi kim verir?'],
            rows: [
              ['İmplant kaç aşamada yapılır?', 'Kaydırmalı görsel', 'Diş hekimi'],
              ['Saç ekiminden sonra ne zaman uçabilirim?', 'Kısa video', 'Hekim'],
              ['Lazer göz ameliyatı herkese uygun mu?', 'Hekim anlatımı', 'Göz hekimi'],
              ['Havalimanından beni kim alacak?', 'Kısa video veya hikâye', 'Hasta danışmanı'],
            ],
          },
          outro: `Video için çekim listesi [içerik ve prodüksiyon](${PRODUCTION}) sayfasında. Hekimin kendi kanalı için [doktorlar için YouTube ve Instagram](${VIDEO}) sayfasına bakın.`,
        },
        {
          id: 'blog',
          title: 'Blog ile sosyal medya nasıl birlikte çalışır?',
          intro: 'Uzun cevap sitede durur, kısa hâli sosyal medyaya çıkar. Böylece aynı soruyu iki kez araştırmazsınız.',
          steps: [
            ['Hekimle konuşun', 'Beş soru sorup cevabı kaydedin. Ezber metin okutmayın.'],
            ['Yazıya çevirin', 'Konuşmayı sitede kaynaklı bir yazı yapın ve hekime onaylatın.'],
            ['Parçalayın', 'Yazıdan bir kısa video ve bir kaydırmalı görsel çıkarın.'],
            ['Bağlayın', 'Sosyal medyadan yazıya yönlendirin; ayrıntı orada kalsın.'],
          ],
        },
        {
          id: 'hafta',
          title: 'Klinik içerik takvimi: bir hafta nasıl geçer?',
          intro: 'Bu bir örnektir. Ekibiniz küçükse haftada bir içerikle başlayın.',
          table: {
            head: ['Gün', 'İş', 'Kim yapar?'],
            rows: [
              ['Pazartesi', 'Gelen soruları topla, konuyu seç', 'Hasta danışmanı ve içerik ekibi'],
              ['Salı', 'Metni ve görseli hazırla', 'İçerik ekibi'],
              ['Çarşamba', 'Tıbbi bilgiyi kontrol et', 'Hekim'],
              ['Perşembe', 'İzinleri kontrol et, yayımla', 'Hesap sorumlusu'],
              ['Her gün', 'Mesajları cevapla veya yönlendir', 'Hasta danışmanı'],
            ],
          },
          outro: `Hekimin kişisel hesabı için ayrı bir [dört haftalık takvim](${CALENDAR}) hazırladık.`,
        },
        {
          id: 'reklam',
          title: 'Gönderi ile reklam nasıl ayrılır?',
          intro: 'Gönderiyi ücretle öne çıkardığınız anda sponsorlu tanıtım kuralları başlar. Türkiye’ye dönük hesapta bu, açılışı izleyen ilk ay gibi dar istisnalar dışında yapılamaz.',
          bullets: [
            'Fiyat, kampanya ve “en iyi” gibi üstünlük sözleri kullanmayın.',
            `Teşekkür ve memnuniyet paylaşımından önce [hasta yorumu kurallarına](${REVIEW}) bakın.`,
            `Öncesi/sonrası görseli için [ayrı şartlar](${PHOTO}) var.`,
          ],
        },
        {
          id: 'rapor',
          title: 'Ay sonunda neye bakılır?',
          items: [
            ['Bilgi doğru mu?', 'Çalışma saati, hekim ve hizmet bilgisi değiştiyse düzeltin.'],
            ['Hangi konu işe yaradı?', 'Kaydedilen, sonuna kadar izlenen ve soru getiren içeriği not edin.'],
            ['Mesajlar cevaplandı mı?', 'Cevapsız kalanları ve cevap süresini yazın.'],
            ['Kaç kişi başvurdu?', 'Takipçi sayısını değil, danışmanın gerçekten görüştüğü kişileri sayın.'],
          ],
        },
      ],
      faq: [
        ['Klinik haftada kaç paylaşım yapmalı?', 'Sabit bir sayı yok. Hekimin onaylayabildiği ve ekibin mesajlarına cevap verebildiği kadar paylaşın.'],
        ['Hangi kanalla başlamalıyız?', 'Hastalarınızın size yazdığı kanalla. Tek kanalı düzgün yönetmek, dört kanalı yarım bırakmaktan iyidir.'],
        ['Hasta fotoğrafını izinle paylaşabilir miyiz?', 'Şartları var: yönetmeliğin formuyla açık rıza, rötuşsuz görsel ve kapalı yorumlar bunlardan bazıları. Ameliyat sırasındaki hasta görüntüsü ise paylaşılamaz.'],
        ['Mesajlara yapay zekâ cevap verebilir mi?', 'Adres ve çalışma saati gibi sorularda yardımcı olabilir. Tıbbi soruyu bir sağlık çalışanına aktarmalıdır.'],
      ],
      related: {
        title: 'Bunu sizin için biz yapalım mı?',
        text: `Çalışma biçimimiz [sosyal medya yönetimi](${SERVICE}) sayfasında. Teklif topluyorsanız [ajans seçerken sorulacak 12 soruyu](${AGENCY}) kullanın.`,
      },
      cta: { title: 'Hesabınıza birlikte bakalım', text: 'Hesap adresinizi yazın. Eksik bilgiyi ve ilk ayın konularını konuşalım.', button: 'Ön Görüşme Al' },
      sources: [RULE_TR],
    },
    en: {
      ...EN, path: CLINIC,
      serviceName: 'Social media for clinics',
      title: 'How to Manage Social Media for a Clinic | Overseas',
      description: 'How to manage social media for a clinic in Turkey: account setup, choosing topics, doctor approval, a weekly routine and a monthly report checklist.',
      h1: 'How to manage social media for a clinic: a checklist',
      lede: 'You do not have to post a lot. Have the right person answer the patient’s question, and do not lose the messages that come in.',
      answer: {
        title: 'How do you manage social media for a clinic?',
        text: 'First check that the clinic details on the account are correct. Then list the questions patients ask most, have a doctor approve each post and decide who replies to messages. At the end of each month, look at which posts brought questions or enquiries.',
      },
      sections: [
        {
          id: 'hazirlik',
          title: 'What should be ready before the first post?',
          bullets: [
            'The clinic should own the accounts. Do not leave the password with one person or an agency.',
            'The clinic name, address, phone number and specialties should match the website.',
            'Separate the accounts for Turkey and for audiences abroad, because the rules differ.',
            'Write down who approves medical text and who approves the final version.',
            'Have a consent form, and a place to keep it, for every shoot that shows a patient.',
          ],
          outro: `The conditions for an account aimed abroad are in [health tourism advertising law](${LAW}).`,
        },
        {
          id: 'konular',
          title: 'What should a clinic post, and how do you choose topics?',
          intro: 'Before looking for ideas, ask your patient coordinator what people asked most this month. That is your topic list.',
          table: {
            head: ['Patient’s question', 'Suitable format', 'Who provides the information?'],
            rows: [
              ['How many stages does an implant take?', 'Carousel', 'Dentist'],
              ['When can I fly after a hair transplant?', 'Short video', 'Doctor'],
              ['Is laser eye surgery suitable for everyone?', 'Doctor explaining on camera', 'Eye doctor'],
              ['Who will meet me at the airport?', 'Short video or story', 'Patient coordinator'],
            ],
          },
          outro: `There is a list of what to film on our [content production](${PRODUCTION}) page.`,
        },
        {
          id: 'blog',
          title: 'How do a blog and social media work together?',
          intro: 'The long answer stays on your site and a short version goes to social media. That way you research each question only once.',
          steps: [
            ['Talk to the doctor', 'Ask five questions and record the answers. Do not have them read a script.'],
            ['Turn it into an article', 'Publish the conversation as an article with sources, approved by the doctor.'],
            ['Split it up', 'Take one short video and one carousel from the article.'],
            ['Link back', 'Point social posts to the article, where the detail stays.'],
          ],
        },
        {
          id: 'hafta',
          title: 'A clinic content calendar: what does a week look like?',
          intro: 'This is an example. If your team is small, start with one post a week.',
          table: {
            head: ['Day', 'Task', 'Who does it?'],
            rows: [
              ['Monday', 'Collect questions, choose the topic', 'Patient coordinator and content team'],
              ['Tuesday', 'Prepare the text and visuals', 'Content team'],
              ['Wednesday', 'Check the medical information', 'Doctor'],
              ['Thursday', 'Check consents, then publish', 'Account manager'],
              ['Every day', 'Answer or pass on messages', 'Patient coordinator'],
            ],
          },
          outro: `For a doctor’s personal account, we prepared a separate [four-week calendar](${CALENDAR}).`,
        },
        {
          id: 'reklam',
          title: 'Where does a post end and an ad begin?',
          intro: 'Once you pay to boost a post, the rules for sponsored promotion apply. On an account aimed at Turkey this is not allowed, apart from narrow exceptions such as the first month after opening.',
          bullets: [
            'Do not use prices, campaigns or claims such as “the best”.',
            `Before sharing thanks or praise, read the [patient review rules](${REVIEW}).`,
            `Before-and-after images have [their own conditions](${PHOTO}).`,
          ],
        },
        {
          id: 'rapor',
          title: 'What do you check at the end of the month?',
          items: [
            ['Are the details right?', 'Correct opening hours, doctors and services if they have changed.'],
            ['Which topic worked?', 'Note the posts people saved, watched to the end or asked about.'],
            ['Were messages answered?', 'Record the ones left unanswered and how long replies took.'],
            ['How many people enquired?', 'Count the people your coordinator really spoke to, not followers.'],
          ],
        },
      ],
      faq: [
        ['How often should a clinic post?', 'There is no fixed number. Post as often as a doctor can approve and your team can answer the messages.'],
        ['Which channel should we start with?', 'The one your patients already use to write to you. One well-run channel is better than four half-finished ones.'],
        ['Can we share a patient’s photo with consent?', 'There are conditions, including explicit consent on the regulation’s form, an unretouched image and closed comments. Images of a patient during surgery cannot be shared.'],
        ['Can AI answer our messages?', 'It can help with questions such as address and opening hours. It should pass medical questions to a health professional.'],
      ],
      related: {
        title: 'Would you like us to do this for you?',
        text: `See how we work on our [social media management](${SERVICE}) page. If you are collecting offers, use the [12 questions to ask an agency](${AGENCY}).`,
      },
      cta: { title: 'Let us look at your account together', text: 'Send us your account address. We will talk through missing details and topics for the first month.', button: 'Request a Consultation' },
      sources: [RULE_EN],
    },
  },
  {
    path: CALENDAR,
    tr: {
      ...TR, path: CALENDAR,
      serviceName: 'Doktor sosyal medya içerik takvimi',
      title: 'Doktor Sosyal Medya İçerik Takvimi Örneği | Overseas',
      description: 'Doktor sosyal medya içerik takvimi nasıl hazırlanır? Dört haftalık örnek plan, konu fikirleri, hekim onayı ve yayından önce yapılacak kontroller.',
      h1: 'Doktorlar için sosyal medya içerik takvimi nasıl hazırlanır?',
      lede: 'Takvimi günlerle değil, hastalarınızın sorularıyla doldurun.',
      answer: {
        title: 'Doktor sosyal medya içerik takvimi nasıl hazırlanır?',
        text: 'Hastaların son bir ayda sorduğu soruları yazın, uzmanlık alanınıza girenleri seçin ve her haftaya bir soru verin. Her içerik için kaynağı, onay gününü ve yayın gününü belirleyin. Haftada bir düzenli içerik, bir ay yoğun paylaşıp susmaktan daha kolay sürer.',
      },
      sections: [
        {
          id: 'takvim',
          title: 'Dört haftalık örnek takvim',
          intro: 'Örnek bir göz hekimi için hazırlandı. Konuları kendi uzmanlığınıza göre değiştirin.',
          table: {
            head: ['Hafta', 'Soru', 'Biçim', 'Yayından önce'],
            rows: [
              ['1', 'Göz muayenesi ne sıklıkla yapılmalı?', 'Kısa video', 'Kaynağı ve tarihi ekleyin'],
              ['2', 'Katarakt belirtileri nelerdir?', 'Kaydırmalı görsel', 'Korkutucu dili çıkarın'],
              ['3', 'Lazer ameliyatı kimlere uygun olmayabilir?', 'Uzun video', 'Sonuç vaadi olmadığını kontrol edin'],
              ['4', 'Lens kullanırken yapılan hatalar', 'Kısa video ve yazı', 'Ürün markası görünmesin'],
            ],
          },
          outro: 'Tablodaki sorular birer başlık önerisidir. Tıbbi cevabı siz verirsiniz.',
        },
        {
          id: 'fikir',
          title: 'Doktor Instagram içerik fikirleri nereden bulunur?',
          items: [
            ['Muayenede tekrar eden sorular', 'Aynı soruyu haftada üç kez cevaplıyorsanız videosunu çekin.'],
            ['Randevu öncesi hazırlık', 'Hangi belge getirilir, aç mı gelinir, süreç nasıl ilerler?'],
            ['Yanlış bilinenler', 'Yanlış bilgiyi büyütmeden doğrusunu anlatın.'],
            ['Yeni bir çalışma', 'Araştırmanın ne söylediğini ve neyi söylemediğini açıklayın; bağlantısını verin.'],
          ],
          outro: `Konunun kurala uyup uymadığını [doktor sosyal medya kuralları](${RULES}) yazısındaki yedi soruyla kontrol edin.`,
        },
        {
          id: 'akis',
          title: 'Bir içerik yayına nasıl hazırlanır?', outro: 'Çekim ve montaj desteği için [içerik prodüksiyon](/hizmetler/icerik-produksiyon) sayfasına bakın.',
          steps: [
            ['Soruyu yazın', 'Hastanın kullandığı kelimelerle, tek cümle.'],
            ['Kaynağı bulun', 'Kılavuz, hakemli çalışma veya resmî sağlık kurumu.'],
            ['Cevabı kaydedin', 'Telefon kamerası ve sessiz bir oda başlangıç için yeterlidir.'],
            ['Son hâlini siz onaylayın', 'Metni ekip yazsa da tıbbi bilginin sorumluluğu sizdedir.'],
            ['Tarih koyun', 'Bilgiyi ne zaman yeniden kontrol edeceğinizi takvime ekleyin.'],
          ],
        },
        {
          id: 'onay',
          title: 'Hekim onayı nasıl hızlı yürür?',
          intro: 'Onay çoğu zaman mesajlar arasında kaybolur. Tek bir tablo işi kolaylaştırır.',
          bullets: [
            'İçerik, kaynak, onaylayan kişi ve tarih aynı satırda dursun.',
            'Hekime haftada tek seferde toplu gönderin; sabit bir gün seçin.',
            'Değişiklik istenen cümleyi ekip değil, hekim yeniden yazsın.',
            'Onaysız içerik yayına çıkmasın; o hafta boş kalabilir.',
          ],
        },
        {
          id: 'olcum',
          title: 'Takvimin işe yaradığı nasıl anlaşılır?',
          table: {
            head: ['Ne görüyorsunuz?', 'Ne yapın?'],
            rows: [
              ['İçerik çok kaydediliyor', 'Aynı konunun devam sorusunu çekin'],
              ['Video ilk saniyelerde bırakılıyor', 'Cevabı en başa alın'],
              ['Aynı soru yeniden geliyor', 'Eski içeriği güncelleyin, yenisini açmayın'],
              ['Tıbbi bilgi değişti', 'Eski gönderiyi düzeltin veya kaldırın'],
            ],
          },
        },
      ],
      faq: [
        ['Haftada kaç paylaşım yapmalıyım?', 'Kontrol edebildiğiniz kadar. Haftada bir içerikle başlayıp düzen oturunca artırın.'],
        ['Özel günleri takvime koymalı mıyım?', 'Uzmanlığınızla ilgili sağlık günleri iyi bir vesiledir. Kampanya, indirim veya çekiliş eklemeyin.'],
        ['İçeriği yapay zekâya yazdırabilir miyim?', 'Taslak için kullanabilirsiniz. Her tıbbi cümleyi kaynağıyla kontrol edin ve hasta bilgisi yazmayın.'],
        ['İyi giden gönderiyi ücretle öne çıkarabilir miyim?', 'Hayır. Hekim, Türkiye’deki hastaya yönelik ücretli tanıtım yapamaz.'],
      ],
      related: {
        title: 'Sonraki adım',
        text: `Video ve kanal düzeni için [doktorlar için YouTube ve Instagram](${VIDEO}) sayfasına bakın. Takvimi klinik adına hazırlıyorsanız [klinik sosyal medya kontrol listesi](${CLINIC}) daha uygun.`,
      },
      cta: { title: 'İlk ayın konularını birlikte seçelim', text: 'Uzmanlığınızı ve hastalarınızın en sık sorduğu üç soruyu yazın.', button: 'Ön Görüşme Al' },
      sources: [RULE_TR],
    },
    en: {
      ...EN, path: CALENDAR,
      serviceName: 'Social media calendar for doctors',
      title: 'Social Media Content Calendar for Doctors | Overseas',
      description: 'How to prepare a social media calendar for doctors in Turkey: a four-week example, topic ideas, medical approval and checks to make before you publish.',
      h1: 'How to prepare a social media content calendar for doctors',
      lede: 'Fill the calendar with your patients’ questions, not with dates.',
      answer: {
        title: 'How do you prepare a doctor’s content calendar?',
        text: 'Write down what patients asked over the past month, choose the questions within your specialty and give each week one question. For each post, set the source, the approval day and the publishing day. One regular post a week is easier to keep up than a busy month followed by silence.',
      },
      sections: [
        {
          id: 'takvim',
          title: 'A sample four-week calendar',
          intro: 'This example is for an eye doctor. Change the topics to suit your specialty.',
          table: {
            head: ['Week', 'Question', 'Format', 'Before publishing'],
            rows: [
              ['1', 'How often should you have an eye examination?', 'Short video', 'Add the source and date'],
              ['2', 'What are the symptoms of cataracts?', 'Carousel', 'Remove alarming language'],
              ['3', 'Who may not be suitable for laser surgery?', 'Long video', 'Check that no result is promised'],
              ['4', 'Common mistakes with contact lenses', 'Short video and article', 'Keep product brands out of view'],
            ],
          },
          outro: 'The questions in the table are suggested topics. The medical answer comes from you.',
        },
        {
          id: 'fikir',
          title: 'Where do doctors find ideas for Instagram?',
          items: [
            ['Questions that repeat in consultations', 'If you answer the same question three times a week, film it.'],
            ['Preparing for an appointment', 'Which documents to bring, whether to fast and what will happen.'],
            ['Common misunderstandings', 'Explain what is right without giving the wrong claim more attention.'],
            ['A new study', 'Say what the research shows and what it does not, and link to it.'],
          ],
          outro: `Check each topic with the seven questions in our [social media rules for doctors](${RULES}).`,
        },
        {
          id: 'akis',
          title: 'How does a post get ready to publish?', outro: 'For filming and editing support, see [content production](/hizmetler/icerik-produksiyon).',
          steps: [
            ['Write the question', 'One sentence, in the patient’s own words.'],
            ['Find the source', 'A guideline, a peer-reviewed study or an official health body.'],
            ['Record the answer', 'A phone camera and a quiet room are enough to start.'],
            ['Approve the final version yourself', 'Even if a team writes the text, you are responsible for the medical information.'],
            ['Set a review date', 'Add to the calendar when you will check the information again.'],
          ],
        },
        {
          id: 'onay',
          title: 'How do you keep medical approval quick?',
          intro: 'Approvals often get lost in chat messages. One shared table makes it easier.',
          bullets: [
            'Keep the post, source, approver and date on the same row.',
            'Send everything to the doctor once a week, on a fixed day.',
            'If a sentence needs changing, the doctor rewrites it, not the team.',
            'Nothing goes out without approval. It is fine to leave a week empty.',
          ],
        },
        {
          id: 'olcum',
          title: 'How do you know the calendar is working?',
          table: {
            head: ['What do you see?', 'What to do'],
            rows: [
              ['A post is saved often', 'Film the next question on the same topic'],
              ['People leave in the first seconds', 'Move the answer to the start'],
              ['The same question keeps coming', 'Update the old post instead of opening a new one'],
              ['The medical information has changed', 'Correct or remove the old post'],
            ],
          },
        },
      ],
      faq: [
        ['How many posts a week should I make?', 'As many as you can check. Start with one a week and add more once the routine works.'],
        ['Should I include awareness days?', 'Health days related to your specialty are a good occasion. Do not add campaigns, discounts or giveaways.'],
        ['Can I have AI write the posts?', 'You can use it for a draft. Check every medical sentence against its source and never enter patient information.'],
        ['Can I pay to boost a post that does well?', 'No. Doctors cannot run paid promotion aimed at patients in Turkey.'],
      ],
      related: {
        title: 'Next step',
        text: `For video and channel planning, see [YouTube and Instagram for doctors](${VIDEO}). If you are planning for a clinic, the [clinic social media checklist](${CLINIC}) is a better fit.`,
      },
      cta: { title: 'Let us choose the first month’s topics', text: 'Send us your specialty and the three questions patients ask most.', button: 'Request a Consultation' },
      sources: [RULE_EN],
    },
  },
  {
    path: AGENCY,
    tr: {
      ...TR, path: AGENCY,
      serviceName: 'Sosyal medya ajansı seçimi',
      title: 'Sağlık Turizmi Sosyal Medya Ajansı Nasıl Seçilir?',
      description: 'Sağlık turizmi sosyal medya ajansı seçerken sorulacak 12 soru: hesap sahipliği, hekim onayı, dil, reklam ayrımı, fiyat ve rapor nasıl karşılaştırılır?',
      h1: 'Sağlık turizmi sosyal medya ajansı seçerken nelere bakılmalı?',
      lede: 'Güzel gönderi örneği her ajansta var. Farkı, onay düzeni ve gelen mesajın takibi gösterir.',
      answer: {
        title: 'Sosyal medya ajansı nasıl seçilir?',
        text: 'Dört konuyu sorun: hesaplar kimin olacak, tıbbi bilgiyi kim onaylayacak, içerik hangi dillerde hazırlanacak ve rapor başvuruyu gösterecek mi? Yazılı ve açık cevap vermeyen teklifi, fiyatı düşük olsa da eleyin.',
      },
      sections: [
        {
          id: 'on-iki-soru',
          title: 'Ajansa sorulacak 12 soru',
          table: {
            head: ['Soru', 'İyi cevap', 'Dikkat edin'],
            rows: [
              ['1. Hesaplar kimin adına?', 'Kurumun', 'Ajansın hesabında tutulur'],
              ['2. Tıbbi metni kim onaylar?', 'Sizin hekiminiz, kayıtlı biçimde', 'Onaya gerek yok'],
              ['3. Mevzuatı kim takip eder?', 'Kontrol listesi ve hukukçu desteği var', 'Herkes paylaşıyor'],
              ['4. Hangi dillerde yazıyorsunuz?', 'O dili bilen kişi okur', 'Otomatik çeviri yeter'],
              ['5. Ayda kaç içerik?', 'Türü ve sayısı yazılı', 'Sınırsız paylaşım'],
              ['6. Çekim dahil mi?', 'Gün, ekip ve teslim yazılı', 'Sonra bakarız'],
              ['7. Mesajlara kim cevap verir?', 'Kişi ve saat belli', 'Konuşulmamış'],
              ['8. Hasta izni nasıl alınır?', 'Form, saklama ve geri alma süreci var', 'Sözlü izin yeter'],
              ['9. Reklam bütçesi ayrı mı?', 'Ücret ve bütçe ayrı satırda', 'Hepsi tek fiyat'],
              ['10. Raporda ne var?', 'Başvuru ve mesaj sayısı', 'Yalnız beğeni ve takipçi'],
              ['11. Ham dosyalar kimde kalır?', 'Sözleşmede yazıyor', 'Belirsiz'],
              ['12. Ayrılırsak ne olur?', 'Erişimler devredilir, süresi yazılı', 'Hesap kapanır'],
            ],
          },
        },
        {
          id: 'ayrim',
          title: 'Sosyal medya yönetimi reklamı da kapsar mı?',
          intro: 'Kapsamak zorunda değil. Teklifte iki iş ayrı yazılmalı, yoksa paranın nereye gittiğini göremezsiniz.',
          items: [
            ['Hesap yönetimi', 'Konu, metin, tasarım, yayın, mesaj yönlendirme ve aylık rapor.'],
            ['Reklam yönetimi', 'Hedef ülke, bütçe, reklam metni ve başvuru ölçümü. Platforma ödenen para [ajans ücretinden](/blog/saglik-turizmi-reklam-ajansi-fiyatlari) ayrıdır.'],
          ],
          outro: `Reklam tarafını [reklam yönetimi](${AD_MANAGEMENT}) sayfasında anlattık.`,
        },
        {
          id: 'fiyat',
          title: 'Sosyal medya yönetimi fiyatları neye göre değişir?',
          intro: 'Tek bir piyasa fiyatı veremeyiz. Teklifleri karşılaştırırken şu kalemlerin aynı olup olmadığına bakın:',
          bullets: [
            'Kanal ve dil sayısı',
            'Aylık içerik adedi ve türü',
            'Çekim günü, kurgu ve altyazı',
            'Mesajlara cevap verilen saatler',
            'Hekim ve hukuk kontrolünün kime ait olduğu',
            'Sözleşme süresi ve ayrılma koşulu',
          ],
        },
        {
          id: 'uyari',
          title: 'Hangi sözler sizi durdurmalı?',
          bullets: [
            '“Şu kadar hasta garantisi veriyoruz.” Hasta kararı ajansın elinde değildir.',
            '“Takipçinizi bir ayda katlarız.” Satın alınan takipçi hasta olmaz.',
            '“Fenomene paylaştırırız.” Sağlık tanıtımında önce hukukçunuza sorun.',
            '“Hasta teşekkürlerini her hesaba koyarız.” Türkiye’ye dönük hesapta reklam sayılır.',
          ],
          outro: `Yurt dışı tanıtımının şartları [mevzuat yazısında](${LAW}).`,
        },
        {
          id: 'deneme',
          title: 'Karar vermeden önce küçük bir deneme yapın',
          steps: [
            ['Aynı soruyu verin', 'Her ajansa aynı hasta sorusunu gönderin ve örnek içerik isteyin.'],
            ['Hekiminize okutun', 'Yanlış veya abartılı cümle var mı?'],
            ['Anadili olan birine gösterin', 'Metin doğal mı, çeviri mi kokuyor?'],
            ['Sözleşmeyi okuyun', '1, 6, 9, 11 ve 12. soruların cevabı sözleşmede yazmalı.'],
          ],
          outro: 'Örnek içeriğin ücretli olup olmadığını baştan konuşun.',
        },
      ],
      faq: [
        ['Sağlık deneyimi olmayan ajansla çalışılır mı?', 'Çalışılabilir, ama hekim onayı ve mevzuat kontrolünün yükü size kalır. Bunu teklifi değerlendirirken hesaba katın.'],
        ['Ajansın İstanbul’da olması gerekir mi?', 'Yönetim için şart değil. Klinikte sık çekim yapılacaksa yol ve planlama kolaylığı sağlar.'],
        ['Sözleşme ne kadar süreli olmalı?', 'Kısa bir başlangıç dönemi ve yazılı çıkış koşulu isteyin. Uzun süreyi ilk raporları gördükten sonra konuşun.'],
        ['Overseas bu sorulara nasıl cevap veriyor?', 'Hesap sahibi kurumdur, tıbbi bilgiyi hekim onaylar ve hasta sayısı garantisi vermeyiz. Diğer soruları görüşmede konuşuruz.'],
      ],
      related: {
        title: 'Bizi de aynı sorularla değerlendirin',
        text: `Kapsamımız [sosyal medya yönetimi](${SERVICE}) sayfasında. İşi kendi ekibinizle yürütecekseniz [klinik kontrol listesiyle](${CLINIC}) başlayın.`,
      },
      cta: { title: '12 soruyu bize de sorun', text: 'Klinik türünüzü ve hedef ülkenizi yazın. Soruları birlikte geçelim.', button: 'Ön Görüşme Al' },
      sources: [RULE_TR],
    },
    en: {
      ...EN, path: AGENCY,
      serviceName: 'Choosing a social media agency',
      title: 'How to Choose a Health Tourism Social Media Agency',
      description: 'Twelve questions to ask a health tourism social media agency about account ownership, doctor approval, languages, ads, price and reporting.',
      h1: 'How to choose a social media agency for health tourism',
      lede: 'Every agency can show you attractive posts. The difference is in how it handles approval and incoming messages.',
      answer: {
        title: 'How do you choose a social media agency?',
        text: 'Ask about four things: who will own the accounts, who approves medical information, which languages the content will be in and whether the report shows enquiries. If an offer does not answer clearly in writing, rule it out even if the price is low.',
      },
      sections: [
        {
          id: 'on-iki-soru',
          title: '12 questions to ask an agency',
          table: {
            head: ['Question', 'Good answer', 'Be careful if'],
            rows: [
              ['1. Whose name are the accounts in?', 'Yours', 'They sit in the agency’s account'],
              ['2. Who approves medical text?', 'Your doctor, with a record', 'No approval is needed'],
              ['3. Who follows the regulations?', 'There is a checklist and legal support', '“Everyone posts this”'],
              ['4. Which languages do you write in?', 'Someone who speaks the language reads it', 'Automatic translation is enough'],
              ['5. How many posts a month?', 'Type and number are in writing', 'Unlimited posts'],
              ['6. Is filming included?', 'Days, crew and delivery are in writing', '“We will see later”'],
              ['7. Who answers messages?', 'A named person with set hours', 'It was never discussed'],
              ['8. How is patient consent handled?', 'There is a form, storage and a way to withdraw', 'Verbal consent is enough'],
              ['9. Is the ad budget separate?', 'Fee and budget are on separate lines', 'One price for everything'],
              ['10. What is in the report?', 'Enquiries and messages', 'Only likes and followers'],
              ['11. Who keeps the raw files?', 'It is in the contract', 'Unclear'],
              ['12. What happens if we leave?', 'Access is handed over by a set date', 'The account is closed'],
            ],
          },
        },
        {
          id: 'ayrim',
          title: 'Does social media management include ads?',
          intro: 'Not necessarily. The offer should list the two jobs separately, or you will not see where the money goes.',
          items: [
            ['Account management', 'Topics, text, design, publishing, passing on messages and a monthly report.'],
            ['Ad management', 'Target country, budget, ad text and measuring enquiries. What you pay the platform is separate from the [agency fee](/blog/saglik-turizmi-reklam-ajansi-fiyatlari).'],
          ],
          outro: `We explain the advertising side on our [ad management](${AD_MANAGEMENT}) page.`,
        },
        {
          id: 'fiyat',
          title: 'What affects the price of social media management?',
          intro: 'We cannot give a single market price. When you compare offers, check whether these items are the same:',
          bullets: [
            'Number of channels and languages',
            'Number and type of posts each month',
            'Filming days, editing and subtitles',
            'Hours during which messages are answered',
            'Who is responsible for medical and legal checks',
            'Contract length and terms for leaving',
          ],
        },
        {
          id: 'uyari',
          title: 'Which promises should stop you?',
          bullets: [
            '“We guarantee this many patients.” The patient’s decision is not in the agency’s hands.',
            '“We will multiply your followers in a month.” Bought followers do not become patients.',
            '“We will have an influencer post it.” For health promotion, ask your lawyer first.',
            '“We put patient thank-yous on every account.” On an account aimed at Turkey, that counts as advertising.',
          ],
          outro: `The conditions for promotion abroad are in our [guide to the law](${LAW}).`,
        },
        {
          id: 'deneme',
          title: 'Run a small test before you decide',
          steps: [
            ['Give everyone the same question', 'Send each agency the same patient question and ask for a sample post.'],
            ['Have your doctor read it', 'Is anything wrong or exaggerated?'],
            ['Show it to a native speaker', 'Does it read naturally, or like a translation?'],
            ['Read the contract', 'The answers to questions 1, 6, 9, 11 and 12 should be in it.'],
          ],
          outro: 'Agree at the start whether the sample is paid work.',
        },
      ],
      faq: [
        ['Can we work with an agency that has no healthcare experience?', 'You can, but medical approval and regulatory checks will then fall to you. Take that into account when you compare offers.'],
        ['Does the agency need to be in Istanbul?', 'Not for managing accounts. If you plan to film often at the clinic, being nearby makes travel and planning easier.'],
        ['How long should the contract be?', 'Ask for a short starting period and written terms for leaving. Discuss a longer term once you have seen the first reports.'],
        ['How does Overseas answer these questions?', 'You own the accounts, your doctor approves medical information and we do not guarantee patient numbers. We can go through the rest when we talk.'],
      ],
      related: {
        title: 'Judge us by the same questions',
        text: `Our scope is on the [social media management](${SERVICE}) page. If your own team will do the work, start with the [clinic checklist](${CLINIC}).`,
      },
      cta: { title: 'Ask us the 12 questions too', text: 'Send us your type of clinic and target country. We will go through the questions together.', button: 'Request a Consultation' },
      sources: [RULE_EN],
    },
  },
];

export const DOCTOR_VIDEO_TR = {
  ...PAGE_TR, path: VIDEO,
  serviceName: 'Doktorlar için YouTube ve Instagram içerikleri',
  serviceCategory: 'Hekim video ve sosyal medya içeriği',
  title: 'Doktorlar İçin YouTube ve Instagram İçerikleri | Overseas',
  description: 'Doktor YouTube ve Instagram içerik yönetimi: hangi konu hangi kanala uygun, video nasıl çekilir, YouTube aramasında nasıl bulunur ve neler yasak?',
  h1: 'Doktorlar için YouTube ve Instagram içerikleri',
  lede: 'YouTube’da soru aranır, Instagram’da hesabınıza bakılır. Aynı çekimi iki kanala ayrı hazırlarız.',
  answer: {
    title: 'Doktor YouTube ve Instagram içerik yönetimi nedir?',
    text: 'Hastaların sorduğu soruları seçmek, hekimin cevabını çekmek ve her kanala uygun biçimde yayımlamaktır. Tıbbi bilgiyi hekim verir ve onaylar. İş bilgilendirmeyle sınırlıdır; ücretli öne çıkarma, sonuç vaadi ve hasta övgüsü içermez.',
  },
  sections: [
    {
      id: 'kanal',
      title: 'Hangi içerik hangi kanala uygun?',
      table: {
        head: ['', 'YouTube', 'Instagram'],
        rows: [
          ['İzleyici neden gelir?', 'Bir sorunun cevabını arar', 'Sizi veya kliniği tanımak ister'],
          ['İyi çalışan biçim', 'Tek soruya ayrıntılı cevap', 'Kısa video ve kaydırmalı görsel'],
          ['Örnek konu', 'İmplant tedavisi hangi aşamalardan geçer?', 'İmplanttan önce hekiminize söylemeniz gereken üç şey'],
          ['En önemli yer', 'Başlık ve ilk cümle', 'Kapak ve profil bilgisi'],
        ],
      },
    },
    {
      id: 'arama',
      title: 'Doktor videosu YouTube aramasında nasıl bulunur?',
      intro: 'YouTube aramada üç şeye baktığını yazıyor: aramayla ilgi, izleyicinin ilgisi ve kanalın o konudaki güvenilirliği. Sıra parayla satılmıyor.',
      steps: [
        ['Başlığa hastanın sorusunu yazın', '“Katarakt ameliyatı ne zaman gerekir?” iyi bir başlıktır. “Mutlaka izleyin!” değildir.'],
        ['Cevabı başta verin', 'İzleyici aradığını hemen bulursa videoda kalması kolaylaşır.'],
        ['Açıklamayı doldurun', 'Kısa özet, kaynaklar, uzmanlık alanınız ve videonun tarihi olsun.'],
        ['Bölümlere ayırın', 'Açıklamaya en az üç zaman damgası ekleyin. İlki 00:00 olmalı, her bölüm en az on saniye sürmeli.'],
        ['Altyazıyı düzeltin', 'Otomatik altyazı tıbbi terimlerde hata yapabilir.'],
        ['Videoyu sitenize de koyun', 'Google’ın videoyu gösterebilmesi için bulunduğu sayfanın dizinde olması ve videonun gizlenmemesi gerekir.'],
      ],
    },
    {
      id: 'saglik',
      title: 'YouTube sağlık kaynağı etiketi Türkiye’de alınabiliyor mu?',
      intro: 'YouTube bazı kanalları sağlık kaynağı olarak ayrıca gösteriyor. 26 Aralık 2026’da kontrol ettiğimiz başvuru ülkeleri arasında Türkiye yok.',
      bullets: [
        'Listede olmayan ülkeler için YouTube, uygulamadaki geri bildirim aracından “#healthinfo” notuyla talep alıyor.',
        'Talebi YouTube değerlendirir. Uygun bulunan kanalın görünmesi aylar sürebilir.',
        'Bu etiketi kesin alacağını söyleyen teklife güvenmeyin.',
      ],
    },
    {
      id: 'cekim',
      title: 'Çekim nasıl hazırlanır?',
      steps: [
        ['Beş soru seçin', 'Hepsi kendi uzmanlık alanınızdan ve hastaların gerçekten sorduğu sorulardan olsun.'],
        ['Kaynakları ekleyin', 'Her sorunun yanına kılavuz veya çalışma bağlantısını yazın.'],
        ['Odayı kontrol edin', 'Ekranda hasta dosyası, isim veya bekleyen kişi görünmesin. Ürün markalarını kaldırın.'],
        ['Konuşarak anlatın', 'Ezber okumayın. Bir yakınınıza anlatır gibi kısa cümleler kurun.'],
        ['Kurguyu onaylayın', 'Kısaltma sırasında anlamın değişmediğini siz kontrol edin.'],
      ],
      outro: `Klinikte daha geniş bir çekim için [içerik ve prodüksiyon](${PRODUCTION}) sayfasına bakın.`,
    },
    {
      id: 'instagram',
      title: 'Doktor Instagram içerik planı nasıl kurulur?',
      items: [
        ['Profil', 'Diplomadaki uzmanlık adı, çalıştığınız yer ve iletişim bilgisi yazsın.'],
        ['Sabit gönderiler', 'Kimsiniz, hangi hastaları görüyorsunuz, muayeneye nasıl hazırlanılır?'],
        ['Düzenli içerik', `Haftada bir soru yeterli bir başlangıçtır. [Dört haftalık örnek takvim](${CALENDAR})`],
        ['Mesajlar', 'Genel bilgi verin, mesajdan teşhis koymayın.'],
      ],
    },
    {
      id: 'sinir',
      title: 'Doktor video içeriklerinde neler yasak?',
      bullets: [
        'Ameliyat veya işlem sırasındaki hasta görüntüsü',
        'Hasta teşekkürü ve memnuniyetiyle tanıtım',
        'Fiyat, kampanya, çekiliş ve ürün markası',
        `Gönderiyi ücretle öne çıkarma. [Hekimler için Instagram reklamı](${INSTA})`,
      ],
      outro: `Tam liste [doktor sosyal medya kuralları](${RULES}) yazısında.`,
    },
  ],
  faq: [
    ['Doktor YouTube kanalı için pahalı ekipman gerekir mi?', 'Hayır. Net ses, iyi ışık ve sabit bir telefon başlangıç için yeterlidir. Önce sesi düzeltin.'],
    ['Video ne kadar uzun olmalı?', 'Soruyu cevaplayacak kadar. YouTube’da konu uzunsa bölümlere ayırın, Instagram için tek bir noktayı seçin.'],
    ['YouTube’da kaç videoyla sonuç alınır?', 'Kesin bir sayı yok. İlk videolardan sonra hangi aramalardan izleyici geldiğine bakıp yeni konuları ona göre seçin.'],
    ['Yorumları kapatmalı mıyım?', 'Hasta görseli olan paylaşımda yorum ve beğeni kapatılır. Diğer videolarda açık tutabilirsiniz; kişisel sağlık sorusuna yorumda cevap vermeyin.'],
  ],
  related: {
    title: 'İlgili sayfalar',
    text: 'Videoyu web siteniz ve Google görünürlüğünüzle birlikte ele almak için [doktorlar için SEO ve GEO](/doktorlar-icin-seo-ve-geo), genel çizginiz için [doktor marka yönetimi](/doktor-marka-yonetimi) sayfasına bakın.',
  },
  cta: { title: 'İlk beş videonun konusunu seçelim', text: 'Uzmanlığınızı ve varsa kanal adresinizi yazın. Başlangıç sorularını birlikte çıkaralım.', button: 'Ön Görüşme Al' },
  sources: [RULE_TR, ['YouTube Yardım: YouTube araması nasıl çalışır?', YT_SEARCH], ['YouTube Yardım: video bölümleri', YT_CHAPTERS], ['YouTube Yardım: sağlık özelliklerine başvuru', YT_HEALTH], ['Google: video için SEO önerileri', G_VIDEO]],
};

export const DOCTOR_VIDEO_EN = {
  ...PAGE_EN, path: VIDEO,
  serviceName: 'YouTube and Instagram content for doctors',
  serviceCategory: 'Video and social content for doctors',
  title: 'YouTube and Instagram Content for Doctors | Overseas',
  description: 'YouTube and Instagram content for doctors in Turkey: which topic suits which channel, how to film, how videos are found and what the rules forbid.',
  h1: 'YouTube and Instagram content for doctors',
  lede: 'People search YouTube for an answer and open Instagram to see who you are. We prepare the same shoot separately for each.',
  answer: {
    title: 'What is YouTube and Instagram content management for doctors?',
    text: 'It means choosing the questions patients ask, filming the doctor’s answers and publishing them in a form that suits each channel. The doctor provides and approves the medical information. The work is limited to information: no paid boosting, promised results or patient praise.',
  },
  sections: [
    {
      id: 'kanal',
      title: 'Which content suits which channel?',
      table: {
        head: ['', 'YouTube', 'Instagram'],
        rows: [
          ['Why do people come?', 'To find an answer to a question', 'To get to know you or the clinic'],
          ['Format that works', 'A detailed answer to one question', 'Short videos and carousels'],
          ['Example topic', 'What are the stages of implant treatment?', 'Three things to tell your dentist before an implant'],
          ['What matters most', 'The title and first sentence', 'The cover and profile details'],
        ],
      },
    },
    {
      id: 'arama',
      title: 'How is a doctor’s video found in YouTube search?',
      intro: 'YouTube says its search looks at three things: relevance to the query, viewer engagement and how trustworthy the channel is on the subject. It does not sell positions.',
      steps: [
        ['Put the patient’s question in the title', '“When is cataract surgery needed?” is a good title. “You must watch this!” is not.'],
        ['Give the answer early', 'If viewers find what they came for, they are more likely to stay.'],
        ['Fill in the description', 'Include a short summary, sources, your specialty and the date of the video.'],
        ['Divide it into chapters', 'Add at least three timestamps to the description. The first must be 00:00 and each chapter at least ten seconds long.'],
        ['Correct the subtitles', 'Automatic subtitles can get medical terms wrong.'],
        ['Put the video on your site too', 'For Google to show it, the page must be indexed and the video must not be hidden.'],
      ],
    },
    {
      id: 'saglik',
      title: 'Can channels in Turkey get YouTube’s health source label?',
      intro: 'YouTube shows some channels as health sources. Turkey was not among the countries that can apply when we checked on 26 December 2026.',
      bullets: [
        'For other countries, YouTube takes requests through the in-app feedback tool, marked “#healthinfo”.',
        'YouTube decides on each request. It can take months for an eligible channel to appear.',
        'Do not trust an offer that promises you this label.',
      ],
    },
    {
      id: 'cekim',
      title: 'How do you prepare a shoot?',
      steps: [
        ['Choose five questions', 'All should be within your specialty and really asked by patients.'],
        ['Add sources', 'Write a link to a guideline or study next to each question.'],
        ['Check the room', 'Keep patient files, names and waiting patients out of the frame. Remove product brands.'],
        ['Talk, do not read', 'Use short sentences, as if you were explaining it to a relative.'],
        ['Approve the edit', 'Check for yourself that shortening has not changed the meaning.'],
      ],
      outro: `For a larger shoot at the clinic, see [content production](${PRODUCTION}).`,
    },
    {
      id: 'instagram',
      title: 'How do you plan Instagram content for a doctor?',
      items: [
        ['Profile', 'State the specialty on your diploma, where you work and how to reach you.'],
        ['Pinned posts', 'Who you are, which patients you see and how to prepare for an appointment.'],
        ['Regular content', `One question a week is a good start. [Sample four-week calendar](${CALENDAR})`],
        ['Messages', 'Give general information, but do not diagnose by message.'],
      ],
    },
    {
      id: 'sinir',
      title: 'What is not allowed in doctors’ videos?',
      bullets: [
        'Images of a patient during surgery or a procedure',
        'Promotion through patient thanks or praise',
        'Prices, campaigns, giveaways and product brands',
        `Paying to boost a post. [Instagram ads for doctors](${INSTA})`,
      ],
      outro: `The full list is in our [social media rules for doctors](${RULES}).`,
    },
  ],
  faq: [
    ['Does a doctor’s YouTube channel need expensive equipment?', 'No. Clear sound, good light and a phone on a stand are enough to start. Fix the sound first.'],
    ['How long should a video be?', 'Long enough to answer the question. On YouTube, divide a long topic into chapters. For Instagram, choose a single point.'],
    ['How many videos does it take to see results?', 'There is no fixed number. After the first videos, see which searches brought viewers and choose new topics from there.'],
    ['Should I turn comments off?', 'Comments and likes are closed on posts that show a patient. You can leave them open on other videos, but do not answer personal health questions there.'],
  ],
  related: {
    title: 'Related pages',
    text: 'To plan video together with your website and Google visibility, see [SEO and GEO for doctors](/doktorlar-icin-seo-ve-geo). For your overall direction, see [doctor brand management](/doktor-marka-yonetimi).',
  },
  cta: { title: 'Let us choose your first five videos', text: 'Send us your specialty and your channel address if you have one. We will list the starting questions together.', button: 'Request a Consultation' },
  sources: [RULE_EN, ['YouTube Help: how YouTube search works', YT_SEARCH], ['YouTube Help: video chapters', YT_CHAPTERS], ['YouTube Help: applying for health features', YT_HEALTH], ['Google: video SEO best practices', G_VIDEO]],
};
