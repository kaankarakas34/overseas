// Chatbot ve AI Call Agent rehberinin (CNT-26) iki dildeki tek kaynağı; healthTourismGuides.mjs listesi üzerinden yayınlanır.
// Konu ayrımı: hizmet /hizmetler/yapay-zeka-otomasyon, hazır mesaj ve şablonlar /blog/saglik-turizmi-whatsapp-otomasyonu.
// Burada kurum, robota neyi bırakacağına ve satın almadan önce ne soracağına karar verir.
// Dayanak: AB Yapay Zekâ Yasası madde 50 (2 Ağustos 2026'dan beri uygulanıyor), WhatsApp politikası, KVKK. Özel ölçü ve eşik yazılmaz.

const AI_ACT = 'https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50';
const POLICY = 'https://whatsappbusiness.com/policy/';
const KVKK = 'https://www.kvkk.gov.tr/Icerik/6649/Personal-Data-Protection-Law';
const KVKK_AI = 'https://www.kvkk.gov.tr/Icerik/8547/uretken-yapay-zeka-ve-kisisel-verilerin-korunmasi-rehberi-15-soruda';

const WHATSAPP = '/blog/saglik-turizmi-whatsapp-otomasyonu';
const SETUP = '/blog/saglik-turizmi-crm-nasil-kurulur';
const LEADS = '/blog/saglik-turizminde-lead-kalitesi';
const UNIT = '/blog/uluslararasi-hasta-departmani-nasil-kurulur';
const AI = '/hizmetler/yapay-zeka-otomasyon';

const CHATBOT_GUIDE = {
  path: '/blog/saglik-turizminde-chatbot',
  tr: {
    guide: true, hasEnglish: true, lang: 'tr', serviceCategory: 'Rehber', updated: '2026-12-27', faqTitle: 'Sık sorulan sorular', sourcesTitle: 'Kaynaklar',
    serviceName: 'Chatbot ve AI Call Agent rehberi',
    title: 'Sağlık Turizminde Chatbot ve AI Call Agent Rehberi',
    description: 'Sağlık turizminde chatbot ve AI Call Agent neyi yapar, neyi yapamaz? Randevu, çok dilli karşılama, KVKK, insana devir ve satın almadan önce sorular.',
    h1: 'Sağlık turizminde chatbot ve AI Call Agent: randevu, dil ve KVKK',
    lede: 'Sağlık turizminde yapay zekâ en çok ilk karşılamada kullanılır. Gece yazan hastaya kimse cevap vermiyorsa robot işe yarar. Ama hangi soruda susacağını baştan siz yazmalısınız.',
    answer: {
      title: 'Kısa cevap',
      text: 'Sağlık turizminde chatbot, yurt dışından yazan kişiyi kendi dilinde karşılar, sık soruları yanıtlar ve randevu talebini CRM’e işler. AI Call Agent aynı işi telefonda yapar. İkisi de teşhis koymaz, tedavi önermez ve kişiye özel fiyat vermez. Bu konularda görüşmeyi hasta koordinatörüne veya hekime devreder.',
    },
    sections: [
      {
        id: 'gerekli-mi',
        title: 'Kliniğinizin chatbot’a ihtiyacı var mı?',
        intro: 'Son iki haftanın mesajlarına ve cevapsız çağrılarına bakın. Karar çoğu zaman orada görünür.',
        table: {
          head: ['Gördüğünüz durum', 'Öneri'],
          rows: [
            ['Mesajların çoğu mesai dışında geliyor', 'Karşılama ve bilgi toplama için chatbot uygundur'],
            ['Aynı beş soru sürekli tekrar ediyor', 'Onaylı cevaplarla chatbot ekibin yükünü azaltır'],
            ['Telefonlar cevapsız kalıyor', 'AI Call Agent geri arama talebi alabilir'],
            ['Günde birkaç başvuru geliyor', 'Robot yerine düzenli bir takip listesi yeter'],
            ['Başvurular kaybolup gidiyor', `Önce [CRM düzenini](${SETUP}) kurun; robot kayıp kaydı bulmaz`],
          ],
        },
      },
      {
        id: 'sinir',
        title: 'Chatbot ne yapar, ne yapmaz?',
        table: {
          head: ['Konu', 'Robot yapabilir', 'İnsana kalır'],
          rows: [
            ['Dil', 'Hastanın dilini anlar, o dilde karşılar', 'Tedavi planını o dilde anlatmak'],
            ['Tedavi', 'Hekimin onayladığı genel bilgiyi verir', 'Teşhis, uygunluk ve ilaç sorusu'],
            ['Randevu', 'Uygun saatleri gösterir, talebi alır', 'Hekim değerlendirmesinden sonra onaylamak'],
            ['Fiyat', 'Fiyatın neye göre değiştiğini açıklar', 'Kişiye özel teklif ve pazarlık'],
            ['Yolculuk', 'Adres, havalimanı ve kalış süresi bilgisini verir', 'Uçuş iznini hekim verir'],
            ['Şikâyet veya ağrı', 'Hemen aktarır', 'Hastayı aramak ve kaydı tutmak'],
          ],
        },
        outro: 'Robot cevabı bilmiyorsa tahmin etmemeli, “Bunu koordinatörümüz yanıtlayacak” demelidir. Satın alacağınız sistemde önce bunu deneyin.',
      },
      {
        id: 'akis',
        title: 'Gece gelen bir mesaj nasıl ilerler?',
        intro: 'Aşağıdaki akış, bir sağlık turizmi WhatsApp chatbot’u için örnektir. WhatsApp, web sitesi formu ve çağrı merkezi aynı CRM kaydına düşmelidir; CRM otomasyonu bu bağlantıyla başlar.',
        steps: [
          ['Karşılama', 'Hasta gece yazar. Robot kendisinin yapay zekâ olduğunu söyler ve hangi dilde devam edileceğini sorar.'],
          ['Tek konu', 'Hangi hizmetle ilgilendiğini öğrenir. Rapor veya fotoğraf istemez.'],
          ['Kısa bilgi', 'Onaylı metinden sürecin nasıl ilerlediğini anlatır.'],
          ['Görüşme talebi', 'Uygun gün ve saati, hastanın kendi ülkesinin saatiyle alır.'],
          ['CRM kaydı', 'Dil, ülke, konu ve konuşma özeti tek hasta kaydına yazılır.'],
          ['Koordinatör', 'Sabah özeti okur ve hastayı kendi adıyla arar.'],
        ],
        outro: `Hangi mesajın otomatik gideceği, 24 saat kuralı ve ücretler [WhatsApp otomasyonu rehberinde](${WHATSAPP}).`,
      },
      {
        id: 'devir',
        title: 'Görüşme ne zaman insana devredilmeli?',
        bullets: [
          'Hasta insanla konuşmak istediğini söylediğinde',
          'Ağrı, kanama, ateş veya acil bir durumdan söz ettiğinde',
          'Ameliyatla ilgili korkusunu veya kararsızlığını anlattığında',
          'Fiyat pazarlığına başladığında',
          'Aynı soruyu ikinci kez sorduğunda; ilk cevap işe yaramamıştır',
          'Robot sorunun konusunu anlamadığında',
        ],
        outro: 'Devirde konuşmanın özeti de geçmelidir. Hasta her şeyi baştan anlatmak zorunda kalırsa kazandığınız zamanı kaybedersiniz. Gece acil durum için aranacak numarayı ayrıca yazın.',
      },
      {
        id: 'veri',
        title: 'KVKK ve GDPR açısından nelere dikkat edilir?',
        items: [
          ['Sağlık bilgisi', 'KVKK’nın 6. maddesinde özel nitelikli veridir. Robot, görüşme ayarlamak için gerekmeyen sağlık bilgisini istememelidir.'],
          ['Yurt dışına aktarım', 'Yapay zekâ sağlayıcısının sunucusu yurt dışındaysa KVKK’nın 9. maddesi devreye girer. Sözleşmeden önce verinin nerede tutulduğunu sorun.'],
          ['Model eğitimi', 'Konuşmaların sağlayıcının modelini eğitmek için kullanılıp kullanılmadığını yazılı alın.'],
          ['Yapay zekâ bilgisi', 'AB Yapay Zekâ Yasası’nın 50. maddesi 2 Ağustos 2026’dan beri uygulanıyor. İnsanlarla konuşan sistemin yapay zekâ olduğunu belirtmesi gerekir.'],
          ['Avrupa’daki hasta', 'GDPR de uygulanabilir. Aydınlatma metnini hastanın dilinde hazırlayın.'],
          ['Saklama süresi', 'Konuşmanın ne zaman silineceğini belirleyin. Süresiz saklamak bir plan değildir.'],
        ],
        outro: 'Kişisel Verileri Koruma Kurumu’nun üretken yapay zekâ rehberi de Kurum’un sitesinde yayında. Kendi sisteminiz için son kararı hukuk danışmanınızla verin.',
      },
      {
        id: 'satin-almadan-once',
        title: 'Satın almadan önce hangi sorular sorulmalı?',
        steps: [
          ['Bilmediği soruda ne yapıyor?', 'Demoda listenizde olmayan bir soru sorun. Uydurursa almayın.'],
          ['İnsana nasıl aktarıyor?', 'Kendi telefonunuzdan yazın, koordinatörün ekranında ne göründüğüne bakın.'],
          ['Hangi dillerde denendi?', 'O dili ana dili gibi bilen biri on soru sorsun. Çeviri doğru olsa da ton yanlış olabilir.'],
          ['CRM’inize yazıyor mu?', 'Aynı kişi formdan ve WhatsApp’tan gelirse tek kayıt oluşmalıdır.'],
          ['Konuşmalar kimde kalıyor?', 'Sözleşme bitince kaydı dışa aktarabilmelisiniz.'],
          ['Cevapları kim değiştirebiliyor?', 'Hekiminiz bir cümleyi düzelttiğinde bu değişiklik aynı gün yayına girebilmeli.'],
        ],
      },
      {
        id: 'olcum',
        title: 'İşe yaradığı hangi sayılardan anlaşılır?',
        intro: 'Robotun cevapladığı mesaj sayısı tek başına bir şey söylemez. Şunları kurmadan önce ve sonra ölçün:',
        bullets: [
          'İlk insan cevabına kadar geçen süre',
          'Randevu talebine dönen konuşma sayısı',
          'İnsana devredilen konuşmaların payı ve nedeni',
          'Her hafta okunan örnek konuşmalardaki yanlış cevaplar',
          'Hastanın yazmayı bıraktığı adım',
        ],
        outro: `Gelen kaydın niteliğini [lead kalitesi](${LEADS}) rehberindeki tanımla ölçün. Kurulumu birlikte yapmak isterseniz [yapay zekâ otomasyonu](${AI}) hizmetimize bakın.`,
      },
    ],
    faq: [
      ['AI chatbot hasta için teşhis koyabilir mi?', 'Hayır. Teşhis ve tedavi kararı hekimindir. Chatbot genel ve onaylı bilgi verir, kişisel tıbbi soruyu aktarır.'],
      ['AI Call Agent ile chatbot arasındaki fark nedir?', 'Chatbot yazışır, AI Call Agent telefonda konuşur. Sesli görüşmede aksan ve gürültü hatayı artırır; bu yüzden kısa işlerle, örneğin geri arama talebiyle başlamak daha güvenlidir.'],
      ['Sağlık verileri yapay zekâ modellerine aktarılır mı?', 'Kullandığınız sisteme ve sözleşmeye bağlıdır. Verinin nerede tutulduğunu, kimin gördüğünü ve model eğitiminde kullanılıp kullanılmadığını yazılı isteyin.'],
      ['Chatbot hasta koordinatörünün yerini alır mı?', `Hayır. Tekrar eden soruları azaltır. Güven kuran görüşmeyi, teklifi ve sorun çözmeyi [hasta birimi](${UNIT}) yürütür.`],
      ['Hangi dille başlanmalı?', 'En çok başvuru aldığınız ve ekibinizde konuşanı olan dille. Kimsenin konuşmadığı bir dili robota açarsanız devredecek kişi bulamazsınız.'],
    ],
    sources: [
      ['Avrupa Komisyonu: Yapay Zekâ Yasası, madde 50 (İngilizce)', AI_ACT],
      ['Kişisel Verileri Koruma Kurumu: Üretken Yapay Zekâ ve Kişisel Verilerin Korunması Rehberi', KVKK_AI],
      ['Kişisel Verilerin Korunması Kanunu, madde 6 ve 9 (İngilizce metin)', KVKK],
      ['WhatsApp Business Mesajlaşma Politikası (İngilizce)', POLICY],
    ],
    related: { title: 'Sıradaki adım', text: `Robotun yazacağı kayıt alanlarını [CRM kurulum rehberinden](${SETUP}), hazır mesaj örneklerini [WhatsApp otomasyonu](${WHATSAPP}) yazısından alabilirsiniz.` },
    cta: { title: 'Robota hangi işi bırakacağınıza birlikte karar verelim', text: 'Son iki haftada en çok sorulan soruları getirin; hangisinin otomatik olabileceğini ayıralım.', button: 'Strateji görüşmesi planla' },
  },
  en: {
    guide: true, hasEnglish: true, lang: 'en', serviceCategory: 'Guide', updated: '2026-12-27', faqTitle: 'Frequently asked questions', sourcesTitle: 'Sources',
    serviceName: 'Chatbot and AI call agent guide',
    title: 'Chatbots and AI Call Agents in Health Tourism',
    description: 'What a chatbot or AI call agent can and cannot do for a clinic: appointments, languages, data protection, handover to people and questions before buying.',
    h1: 'Chatbots and AI call agents in health tourism: appointments, languages and data',
    lede: 'If nobody answers patients who write at night, a bot helps. But you must decide in advance which questions it leaves alone.',
    answer: {
      title: 'Short answer',
      text: 'A health tourism chatbot greets people writing from abroad in their own language, answers common questions and records appointment requests in the CRM. An AI call agent does the same by phone. Neither makes a diagnosis, recommends treatment or gives a personal price. For those, it hands the conversation to a patient coordinator or doctor.',
    },
    sections: [
      {
        id: 'gerekli-mi',
        title: 'Does your clinic need a chatbot?',
        intro: 'Look at the messages and missed calls of the past two weeks. The decision is usually visible there.',
        table: {
          head: ['What you see', 'Suggestion'],
          rows: [
            ['Most messages arrive after hours', 'A chatbot suits greeting and collecting details'],
            ['The same five questions keep coming', 'A chatbot with approved answers eases the team’s load'],
            ['Phone calls go unanswered', 'An AI call agent can take call-back requests'],
            ['You get a few enquiries a day', 'A well-kept follow-up list is enough'],
            ['Enquiries get lost', `Set up the [CRM](${SETUP}) first; a bot does not find lost records`],
          ],
        },
      },
      {
        id: 'sinir',
        title: 'What does a chatbot do, and what does it not do?',
        table: {
          head: ['Topic', 'The bot can', 'Stays with people'],
          rows: [
            ['Language', 'Recognise the patient’s language and reply in it', 'Explaining the treatment plan in it'],
            ['Treatment', 'Give general information approved by the doctor', 'Diagnosis, suitability and medication'],
            ['Appointment', 'Show available times and take the request', 'Confirming it after the doctor’s review'],
            ['Price', 'Explain what the price depends on', 'Personal quotes and negotiation'],
            ['Travel', 'Give the address, airport and length of stay', 'The doctor clears the patient to fly'],
            ['Complaint or pain', 'Transfer at once', 'Calling the patient and keeping the record'],
          ],
        },
        outro: 'If the bot does not know the answer, it must not guess. It should say, “Our coordinator will answer this.” Test this first in any system you consider.',
      },
      {
        id: 'akis',
        title: 'What happens to a message that arrives at night?',
        intro: 'The flow below is an example. WhatsApp, the website form and the call centre should feed the same record.',
        steps: [
          ['Greeting', 'The patient writes at night. The bot says it is an AI and asks which language to use.'],
          ['One topic', 'It asks which service the person is interested in. It does not ask for reports or photos.'],
          ['Brief information', 'It explains how the process works, using approved text.'],
          ['Call request', 'It takes a suitable day and time in the patient’s own time zone.'],
          ['CRM record', 'Language, country, topic and a summary go into one patient record.'],
          ['Coordinator', 'In the morning the coordinator reads the summary and calls, giving their own name.'],
        ],
        outro: `Which messages can be automatic, the 24-hour rule and fees are in the [WhatsApp automation guide](${WHATSAPP}).`,
      },
      {
        id: 'devir',
        title: 'When should the conversation go to a person?',
        bullets: [
          'When the patient asks to speak to a person',
          'When they mention pain, bleeding, fever or an emergency',
          'When they describe fear or doubt about surgery',
          'When they start negotiating the price',
          'When they ask the same question twice; the first answer did not help',
          'When the bot does not understand the topic',
        ],
        outro: 'The summary must be handed over too. If the patient has to start again, you lose the time you saved. Give a separate number to call for emergencies at night.',
      },
      {
        id: 'veri',
        title: 'What matters for Turkish data law and the GDPR?',
        items: [
          ['Health information', 'Article 6 of the Turkish data protection law treats it as special category data. The bot should not ask for health details it does not need to arrange a call.'],
          ['Transfer abroad', 'If the AI provider’s servers are abroad, Article 9 of the law applies. Ask where the data is kept before you sign.'],
          ['Model training', 'Get it in writing whether conversations are used to train the provider’s model.'],
          ['Telling people it is AI', 'Article 50 of the EU AI Act has applied since 2 August 2026. A system that talks to people must make clear that it is AI.'],
          ['Patients in Europe', 'The GDPR may also apply. Prepare the privacy notice in the patient’s language.'],
          ['Retention', 'Decide when conversations are deleted. Keeping them forever is not a plan.'],
        ],
        outro: 'The Turkish data protection authority has also published a guide on generative AI. Make the final decision for your own system with your legal adviser.',
      },
      {
        id: 'satin-almadan-once',
        title: 'What should you ask before buying?',
        steps: [
          ['What does it do when it does not know?', 'In the demo, ask something that is not on your list. If it makes up an answer, do not buy it.'],
          ['How does it hand over?', 'Write from your own phone and see what appears on the coordinator’s screen.'],
          ['Which languages were tested?', 'Have a native speaker ask ten questions. A correct translation can still have the wrong tone.'],
          ['Does it write to your CRM?', 'If one person comes through the form and WhatsApp, there should be one record.'],
          ['Who keeps the conversations?', 'You should be able to export them when the contract ends.'],
          ['Who can change the answers?', 'When your doctor corrects a sentence, the change should go live the same day.'],
        ],
      },
      {
        id: 'olcum',
        title: 'Which numbers show that it works?',
        intro: 'The number of messages the bot answered says little on its own. Measure these before and after:',
        bullets: [
          'Time until the first human reply',
          'Conversations that led to an appointment request',
          'The share of conversations handed to people, and why',
          'Wrong answers in the sample conversations you read each week',
          'The step at which patients stop writing',
        ],
        outro: `Judge the records with the definition in our [lead quality](${LEADS}) guide. If you want to set it up together, see our [AI automation](${AI}) service.`,
      },
    ],
    faq: [
      ['Can an AI chatbot diagnose a patient?', 'No. Diagnosis and treatment decisions belong to the doctor. The chatbot gives general, approved information and passes on personal medical questions.'],
      ['What is the difference between an AI call agent and a chatbot?', 'A chatbot writes, an AI call agent speaks on the phone. Accents and noise cause more errors in calls, so it is safer to start with short tasks such as call-back requests.'],
      ['Is health data sent to AI models?', 'It depends on the system and the contract. Ask in writing where data is kept, who sees it and whether it is used for training.'],
      ['Does a chatbot replace the patient coordinator?', `No. It reduces repeated questions. The [patient department](${UNIT}) still builds trust, prepares quotes and solves problems.`],
      ['Which language should we start with?', 'The one that brings most enquiries and that someone in your team speaks. If nobody speaks it, there is no one to hand over to.'],
    ],
    sources: [
      ['European Commission: AI Act, Article 50', AI_ACT],
      ['Turkish Personal Data Protection Authority: guide on generative AI and personal data (Turkish)', KVKK_AI],
      ['Turkish Personal Data Protection Law, Articles 6 and 9', KVKK],
      ['WhatsApp Business Messaging Policy', POLICY],
    ],
    related: { title: 'Next step', text: `Take the record fields from the [CRM setup guide](${SETUP}) and sample messages from the [WhatsApp automation](${WHATSAPP}) guide.` },
    cta: { title: 'Let’s decide which work a bot should take', text: 'Bring the questions you were asked most in the past two weeks and we will sort out which can be automatic.', button: 'Plan a strategy call' },
  },
};

export const CHATBOT_GUIDES = [CHATBOT_GUIDE];
