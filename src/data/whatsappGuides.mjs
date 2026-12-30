// WhatsApp otomasyonu rehberinin (O05, CNT-26) iki dildeki tek kaynağı; healthTourismGuides.mjs listesi üzerinden yayınlanır.
// Konu ayrımı: form mu WhatsApp mı /blog/saglik-turizmi-reklam-lead-formu-ve-whatsapp, sohbet robotu /blog/saglik-turizminde-chatbot,
// kayıt ve aşamalar /blog/saglik-turizmi-crm-nasil-kurulur. Burada hangi mesaj otomatik gider, kuralı ve ücreti nedir, nasıl kurulur anlatılır.
// Dayanak: WhatsApp Business Mesajlaşma Politikası (1 Ocak 2026 sürümü), Meta ücret sayfası (15 Aralık 2026 sürümü) ve
// WhatsApp Business uygulaması özellikleri; 27.12.2026'da okundu. Meta ücretleri yılda en çok dört kez değiştirebilir; ücret bölümü o tarihlerde kontrol edilir.

const POLICY = 'https://whatsappbusiness.com/policy/';
const PRICING = 'https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing';
const APP = 'https://whatsappbusiness.com/products/business-app-features/';
const KVKK = 'https://www.kvkk.gov.tr/Icerik/6649/Personal-Data-Protection-Law';

const FORMS = '/blog/saglik-turizmi-reklam-lead-formu-ve-whatsapp';
const CHATBOT = '/blog/saglik-turizminde-chatbot';
const SETUP = '/blog/saglik-turizmi-crm-nasil-kurulur';
const UNIT = '/blog/uluslararasi-hasta-departmani-nasil-kurulur';
const CRM = '/hizmetler/saglik-turizmi-crm-yazilimi';
const AI = '/hizmetler/yapay-zeka-otomasyon';

const WHATSAPP_GUIDE = {
  path: '/blog/saglik-turizmi-whatsapp-otomasyonu',
  tr: {
    guide: true, hasEnglish: true, lang: 'tr', serviceCategory: 'Rehber', updated: '2026-12-30', faqTitle: 'Sık sorulan sorular', sourcesTitle: 'Kaynaklar',
    serviceName: 'WhatsApp otomasyonu rehberi',
    title: 'Sağlık Turizmi WhatsApp Otomasyonu Nasıl Kurulur?',
    description: 'Klinikte WhatsApp otomasyonu: hangi mesaj otomatik gider, 24 saat kuralı, şablon ve ücret, çok dilli mesaj örnekleri ve CRM entegrasyonu.',
    h1: 'Sağlık turizmi WhatsApp otomasyonu nasıl kurulur?',
    lede: 'Amaç hastayı robotla konuşturmak değil, yazan kişiyi cevapsız bırakmamaktır.',
    answer: {
      title: 'Kısa cevap',
      text: 'Sağlık turizmi WhatsApp otomasyonunda karşılama, mesai dışı bilgisi, belge ve randevu hatırlatması otomatik gider. Tıbbi soru, fiyat teklifi ve şikâyet insana kalır. Küçük ekipte WhatsApp Business uygulaması yeterlidir. Birden çok koordinatör, dil veya CRM bağlantısı varsa WhatsApp Business Platform gerekir.',
    },
    sections: [
      {
        id: 'hangi-mesaj',
        title: 'Hangi mesaj otomatik gider, hangisi insana kalır?',
        intro: 'Ölçü basittir: Cevap her hasta için aynıysa otomatik olabilir. Kişiye göre değişiyorsa insan yazar.',
        table: {
          head: ['Mesaj', 'Kim gönderir?', 'Neden?'],
          rows: [
            ['İlk karşılama', 'Otomatik', 'Kişi mesajının ulaştığını hemen görür'],
            ['Mesai dışı bilgisi', 'Otomatik', 'Ne zaman cevap alacağını bilir'],
            ['Dil ve ilgilendiği konu', 'Otomatik düğme', 'Yazışma doğru koordinatöre düşer'],
            ['Randevu ve uçuş saati hatırlatması', 'Otomatik, onaylı şablonla', 'Tarih CRM kaydından gelir'],
            ['Tedaviye uygunluk', 'Hekim', 'Tıbbi değerlendirmedir'],
            ['Fiyat teklifi', 'Koordinatör', 'Kişiye ve hekim planına göre değişir'],
            ['Şikâyet veya ameliyat sonrası soru', 'İnsan, gecikmeden', 'Hazır cevap güveni bozar, riski gizler'],
          ],
        },
        outro: `Soruları kendi başına cevaplayan bir sohbet robotu ayrı bir karardır; önce [sağlık turizminde chatbot](${CHATBOT}) yazısını okuyun.`,
      },
      {
        id: 'uygulama-platform',
        title: 'WhatsApp Business uygulaması mı, Platform mu?',
        table: {
          head: ['Soru', 'WhatsApp Business uygulaması', 'WhatsApp Business Platform'],
          rows: [
            ['Kime uygun?', 'Bir iki kişinin yazıştığı klinik', 'Birden çok koordinatör, dil veya şube'],
            ['Otomatik neler var?', 'Karşılama, uzakta mesajı, hızlı yanıt, etiket', 'Şablonlar, düğmeler, CRM’den tetiklenen mesajlar'],
            ['CRM’e bağlanır mı?', 'Kayıt çoğunlukla elle taşınır', 'Yazışma hasta kaydına kendiliğinden eklenir'],
            ['Mesaj ücreti', 'Platform tarifesi uygulanmaz', 'Teslim edilen mesaj başına, türüne ve ülkeye göre'],
            ['Kurulum', 'Telefondan yapılır', 'Yazılım veya çözüm ortağı gerekir'],
          ],
        },
        outro: 'Uygulamayla başlayıp ihtiyaç doğunca Platform’a geçmek daha güvenlidir. Hangi mesajların gerçekten tekrarlandığını önce ekip görmüş olur.',
      },
      {
        id: 'kurallar',
        title: 'WhatsApp otomasyonunda hangi kurallara uyulur?',
        items: [
          ['İzin', 'Kişi numarasını vermiş ve mesaj almayı kabul etmiş olmalıdır. İznin nasıl ve ne zaman alındığını kaydedin.'],
          ['24 saat', 'Kişinin son mesajından sonraki 24 saat içinde serbestçe yazabilirsiniz. Süre her yeni mesajıyla yeniden başlar.'],
          ['Şablon', 'Süre dolduysa veya yazışmayı siz başlatıyorsanız yalnız WhatsApp’ın onayladığı şablon gönderilir.'],
          ['İnsana ulaşma', 'Otomatik yanıt kullanıyorsanız kişiye açık bir yol verin: temsilciye aktarma, telefon, e-posta veya form.'],
          ['Durdurma isteği', 'Kişi mesaj istemediğini nerede söylerse söylesin uyulur; telefonda söylemesi de yeterlidir.'],
          ['Sağlık bilgisi', 'WhatsApp, ülke kuralları izin vermiyorsa sağlık bilgisi göndermeyi ve istemeyi yasaklar. Kart ve kimlik numarası da istenmez.'],
        ],
        outro: 'Türkiye’de sağlık verisi özel nitelikli kişisel veridir. Rapor ve fotoğraf için hangi yolun kullanılacağını, hedef ülkenin kuralını da gözeterek hukuk danışmanınızla belirleyin. Ayrıntı: [hasta verisinde KVKK ve GDPR](/blog/saglik-turizminde-kvkk-gdpr).',
      },
      {
        id: 'mesaj-ornekleri',
        title: 'Çok dilli WhatsApp mesajları nasıl yazılır?',
        intro: 'Kısa yazın, tek soru sorun ve ne zaman döneceğinizi söyleyin. Köşeli parantezleri kendi bilginizle doldurun; metni o dili bilen biri kontrol etsin.',
        table: {
          head: ['Mesaj', 'Türkçesi', 'İngilizce', 'Almanca'],
          rows: [
            ['Karşılama', 'Merhaba, [klinik adı]. Mesajınız ulaştı. Bugün [saat] öncesinde size bir koordinatör yazacak.', 'Hello, this is [clinic]. We have your message. A coordinator will reply before [time] today.', 'Guten Tag, hier ist [Klinik]. Ihre Nachricht ist angekommen. Wir antworten Ihnen heute vor [Uhrzeit].'],
            ['Mesai dışı', 'Şu anda kapalıyız. Türkiye saatiyle [saat] itibarıyla cevap vereceğiz.', 'We are closed right now. We will reply from [time], Turkish time.', 'Wir haben gerade geschlossen. Wir antworten ab [Uhrzeit] türkischer Zeit.'],
            ['Dil seçimi', 'Hangi dilde yazışmak istersiniz?', 'Which language would you like to use?', 'In welcher Sprache möchten Sie schreiben?'],
            ['Randevu', 'Görüşmeniz [tarih] günü [saat]’te. Değiştirmek için bu mesaja yanıt verin.', 'Your call is on [date] at [time]. Reply to this message to change it.', 'Ihr Gespräch ist am [Datum] um [Uhrzeit]. Zum Ändern antworten Sie auf diese Nachricht.'],
          ],
        },
        outro: 'Saatin yanına hangi ülkenin saati olduğunu yazın. Tedavi adını hatırlatma mesajına koymayın; telefon ekranında başkası da görebilir.',
      },
      {
        id: 'entegrasyon',
        title: 'Klinik WhatsApp entegrasyonu hangi adımlarla yapılır?',
        steps: [
          ['Son 50 yazışmayı okuyun', 'En çok tekrarlanan beş soruyu ve cevabın geciktiği saatleri not edin.'],
          ['Kurum hattını seçin', 'Çalışanın kişisel numarası kullanılmaz. Hat ve hesap kurumun adına olsun.'],
          ['Akışı bir sayfaya çizin', 'Karşılama, dil seçimi, koordinatöre aktarma. İlk kurulumda bu üçü yeter.'],
          ['CRM’e bağlayın', 'Her yazışma bir kayda düşsün; kaynağı, dili ve sorumlusu görünsün.'],
          ['Şablonları onaya gönderin', 'Randevu ve belge hatırlatmasıyla başlayın. Her dil için ayrı metin hazırlayın.'],
          ['Kendi telefonunuzdan deneyin', 'Gece, hafta sonu ve yabancı dilde yazın. İnsana ulaşabiliyor musunuz?'],
          ['Tek dilde açın', 'İki hafta izleyin, takılan yeri düzeltin, sonra ikinci dili ekleyin.'],
        ],
        outro: `Sağlık turizmi WhatsApp CRM bağlantısında kayıt alanlarını ve aşamaları [CRM kurulum rehberinde](${SETUP}) anlattık.`,
      },
      {
        id: 'ucret',
        title: 'WhatsApp mesajları ücretli mi?',
        intro: 'Platform’da Meta, teslim edilen mesaj başına ücret alır. Tutar mesajın türüne ve alıcının ülkesine göre değişir. 30 Aralık 2026’da okuduğumuz kurallar şöyle:',
        table: {
          head: ['Mesaj', 'Ücret'],
          rows: [
            ['Hastanın size yazdığı mesaj', 'Yok'],
            ['24 saat içinde verdiğiniz normal cevap', 'Her hat için ayda ilk 1.000 mesaj ücretsiz, sonrası ücretli'],
            ['Randevu gibi hizmet şablonu', 'Ücretli'],
            ['Tanıtım şablonu', 'Ücretli, tarifesi ayrı'],
            ['WhatsApp’a yönlendiren reklamdan açılan yazışma', '24 saat içinde cevap verirseniz en fazla 7 gün ücretsiz'],
          ],
        },
        outro: 'Normal cevapların ücretlendirilmesi 1 Ekim 2026’da yeniden başladı; eski yazılarda “cevaplar ücretsizdir” diye geçebilir. Yeni tarife 1 Ocak 2027’de başlıyor. Meta’nın özetine göre dolar tarifesinde Hindistan ve Endonezya’ya giden mesajlar ucuzluyor, Kolombiya’da bazı mesajlar pahalanıyor; Türkiye için bir değişiklik yazmıyor. Meta tarifeyi üç ayda bir değiştirebilir, bu yüzden bütçeden önce güncel listeye bakın. Yazılım ve kurulum bedeli ayrıdır.',
      },
      {
        id: 'olcum',
        title: 'Otomasyonun işe yaradığı nasıl anlaşılır?',
        bullets: [
          'İlk insan cevabına kadar geçen süre; otomatik karşılama bu süreye sayılmaz',
          'Cevapsız kalan yazışma sayısı',
          'Koordinatöre aktarılamayan veya yanlış dile düşen yazışmalar',
          'Mesaj istemediğini söyleyenlerin sayısı',
          'Yazışmadan görüşmeye geçenlerin sayısı',
        ],
        outro: 'Kurulumdan önceki iki haftayı da aynı şekilde sayın. Karşılaştıracak eski kayıt yoksa iyileşme yalnız tahmin olur.',
      },
    ],
    faq: [
      ['Eski hastalara toplu WhatsApp mesajı gönderebilir miyiz?', 'Yalnız bu tür mesaja izin vermiş kişilere, onaylı şablonla. İzni belli olmayan listeyi kullanmayın; ticari ileti ve kişisel veri kuralları ayrıca geçerlidir.'],
      ['Hasta WhatsApp’tan röntgen veya fotoğraf gönderirse ne yapmalıyız?', 'Teşekkür edip kurumun belirlediği güvenli yola yönlendirin. Dosyayı çalışan telefonunda saklamayın ve başka gruplarda paylaşmayın.'],
      ['Otomatik mesaj hastayı soğutur mu?', 'Kısa ve dürüst olursa hayır. Sorun genellikle mesajın otomatik olması değil, arkasından kimsenin yazmamasıdır.'],
      ['Aynı numarada iki dil kullanılabilir mi?', 'Evet. İlk mesajda dil sorulur ve yazışma o dili bilen koordinatöre aktarılır. O dilde cevap verecek kimse yoksa dili seçeneklere koymayın.'],
      ['Yapay zekâ cevap veriyorsa bunu söylemeli miyiz?', 'Evet. İlk mesajda kısa bir cümleyle belirtin ve insana geçiş yolunu gösterin.'],
    ],
    sources: [
      ['WhatsApp Business Mesajlaşma Politikası (İngilizce)', POLICY],
      ['Meta: WhatsApp Business Platform ücretleri (İngilizce)', PRICING],
      ['WhatsApp Business uygulaması özellikleri (İngilizce)', APP],
      ['KVKK: 6698 sayılı Kanun, madde 6 (İngilizce metin)', KVKK],
    ],
    related: { title: 'Bundan sonra', text: `Reklamda hangi başvuru yolunun size uyduğunu [form mu, WhatsApp mı](${FORMS}) yazısında karşılaştırdık. Yazışmaları cevaplayacak ekibi [uluslararası hasta departmanı](${UNIT}) rehberiyle kurabilirsiniz. Kurulumu bizden isterseniz [CRM yazılımı](${CRM}) ve [yapay zekâ otomasyonu](${AI}) sayfalarına bakın.` },
    cta: { title: 'Yazışma akışınızı birlikte çizelim', text: 'Kaç kişinin hangi dillerde yazıştığını ve en çok nerede geciktiğinizi yazın. Hasta yazışması veya bilgisi göndermeyin.', button: 'Ön Görüşme Al' },
  },
  en: {
    guide: true, hasEnglish: true, lang: 'en', serviceCategory: 'Guide', updated: '2026-12-30', faqTitle: 'Frequently asked questions', sourcesTitle: 'Sources',
    serviceName: 'WhatsApp automation guide',
    title: 'WhatsApp Automation for Medical Tourism: Setup Guide',
    description: 'WhatsApp automation for clinics: which messages to automate, the 24-hour rule, templates and costs, multilingual examples and CRM integration.',
    h1: 'How to set up WhatsApp automation for medical tourism',
    lede: 'The aim is not to make patients talk to a robot. It is to leave nobody without a reply.',
    answer: {
      title: 'Short answer',
      text: 'In medical tourism, WhatsApp can automatically send greetings, out-of-hours notices and reminders about documents and appointments. Medical questions, price quotes and complaints stay with people. A small team can use the WhatsApp Business app. With several coordinators, languages or a CRM connection, you need the WhatsApp Business Platform.',
    },
    sections: [
      {
        id: 'hangi-mesaj',
        title: 'Which messages can be automated?',
        intro: 'If the answer is the same for every patient, it can be automated. If it depends on the person, a human writes it.',
        table: {
          head: ['Message', 'Who sends it?', 'Why?'],
          rows: [
            ['First greeting', 'Automatic', 'The person sees at once that the message arrived'],
            ['Out-of-hours notice', 'Automatic', 'They know when to expect a reply'],
            ['Language and topic', 'Automatic buttons', 'The chat reaches the right coordinator'],
            ['Appointment and flight reminders', 'Automatic, with an approved template', 'The date comes from the CRM record'],
            ['Suitability for treatment', 'Physician', 'It is a medical assessment'],
            ['Price quote', 'Coordinator', 'It depends on the person and the physician’s plan'],
            ['Complaint or question after surgery', 'A person, without delay', 'A canned reply damages trust and can hide a risk'],
          ],
        },
        outro: `A chatbot that answers questions by itself is a separate decision. Our [AI automation](${AI}) page explains when it should hand over to a person.`,
      },
      {
        id: 'uygulama-platform',
        title: 'WhatsApp Business app or Platform?',
        table: {
          head: ['Question', 'WhatsApp Business app', 'WhatsApp Business Platform'],
          rows: [
            ['Who is it for?', 'A clinic where one or two people reply', 'Several coordinators, languages or branches'],
            ['What is automatic?', 'Greeting, away message, quick replies, labels', 'Templates, buttons and messages triggered by the CRM'],
            ['Does it connect to a CRM?', 'Records are mostly copied by hand', 'Chats are added to the patient’s record automatically'],
            ['Message charges', 'Platform rates do not apply', 'Per delivered message, by type and country'],
            ['Setup', 'Done on a phone', 'Needs software or a solution partner'],
          ],
        },
        outro: 'It is safer to start with the app and move to the Platform when you need it. By then your team knows which messages really repeat.',
      },
      {
        id: 'kurallar',
        title: 'Which rules apply?',
        items: [
          ['Permission', 'The person must have given you their number and agreed to receive messages. Record how and when.'],
          ['24 hours', 'You can write freely for 24 hours after the person’s last message. The clock restarts with each new message from them.'],
          ['Templates', 'After that, or when you start the chat, you may only send a template approved by WhatsApp.'],
          ['Reaching a person', 'If you use automatic replies, offer a clear way out: transfer to staff, phone, email or a form.'],
          ['Requests to stop', 'Respect them wherever they are made, including over the phone.'],
          ['Health information', 'WhatsApp forbids sending or requesting it where local rules do not allow it. Do not ask for card or ID numbers either.'],
        ],
        outro: 'Turkish law treats health data as special category data. Agree with your legal adviser how reports and photos should be sent, taking the patient’s country into account. More in our guide to [patient data under KVKK and the GDPR](/blog/saglik-turizminde-kvkk-gdpr).',
      },
      {
        id: 'mesaj-ornekleri',
        title: 'How do you write messages in several languages?',
        intro: 'Keep it short, ask one question and say when you will reply. Fill in the brackets and have a speaker of the language check the text.',
        table: {
          head: ['Message', 'English', 'German'],
          rows: [
            ['Greeting', 'Hello, this is [clinic]. We have your message. A coordinator will reply before [time] today.', 'Guten Tag, hier ist [Klinik]. Ihre Nachricht ist angekommen. Wir antworten Ihnen heute vor [Uhrzeit].'],
            ['Out of hours', 'We are closed right now. We will reply from [time], Turkish time.', 'Wir haben gerade geschlossen. Wir antworten ab [Uhrzeit] türkischer Zeit.'],
            ['Language', 'Which language would you like to use?', 'In welcher Sprache möchten Sie schreiben?'],
            ['Appointment', 'Your call is on [date] at [time]. Reply to this message to change it.', 'Ihr Gespräch ist am [Datum] um [Uhrzeit]. Zum Ändern antworten Sie auf diese Nachricht.'],
          ],
        },
        outro: 'Say which country’s time you mean. Leave the name of the treatment out of reminders, because others may see the phone screen.',
      },
      {
        id: 'entegrasyon',
        title: 'What are the steps of a WhatsApp integration?',
        steps: [
          ['Read your last 50 chats', 'Note the five questions that repeat most and the hours when replies are late.'],
          ['Choose a clinic number', 'Do not use an employee’s personal number. The line and account should belong to the clinic.'],
          ['Draw the flow on one page', 'Greeting, language choice, transfer to a coordinator. These three are enough at first.'],
          ['Connect the CRM', 'Every chat should create a record with its source, language and owner.'],
          ['Submit templates for approval', 'Start with appointment and document reminders. Prepare separate text for each language.'],
          ['Test from your own phone', 'Write at night, at the weekend and in another language. Can you reach a person?'],
          ['Launch in one language', 'Watch it for two weeks, fix what gets stuck, then add the second language.'],
        ],
        outro: `Our [CRM setup guide](${SETUP}) covers the record fields and stages.`,
      },
      {
        id: 'ucret',
        title: 'Do WhatsApp messages cost money?',
        intro: 'On the Platform, Meta charges per delivered message. The rate depends on the type of message and the recipient’s country. These are the rules we read on 30 December 2026:',
        table: {
          head: ['Message', 'Charge'],
          rows: [
            ['A message from the patient to you', 'None'],
            ['Your normal reply within 24 hours', 'First 1,000 messages a month free for each number, then charged'],
            ['A service template, such as an appointment', 'Charged'],
            ['A marketing template', 'Charged at a separate rate'],
            ['A chat opened from an ad that clicks to WhatsApp', 'Free for up to 7 days if you reply within 24 hours'],
          ],
        },
        outro: 'Charges for normal replies resumed on 1 October 2026, so older articles may still say replies are free. New rates start on 1 January 2027. In Meta’s summary of the US dollar rates, messages to India and Indonesia get cheaper and some messages to Colombia cost more; it lists no change for Turkey. Meta may change its rates every quarter; check the current list before you set a budget. Software and setup are separate costs.',
      },
      {
        id: 'olcum',
        title: 'How do you know it works?',
        bullets: [
          'Time to the first human reply; the automatic greeting does not count',
          'Number of chats left without a reply',
          'Chats that were not transferred or went to the wrong language',
          'Number of people who asked you to stop',
          'Number of chats that led to a call',
        ],
        outro: 'Count the two weeks before the launch in the same way. Without earlier figures to compare, any improvement is a guess.',
      },
    ],
    faq: [
      ['Can we send bulk messages to former patients?', 'Only to people who agreed to that kind of message, and with an approved template. Do not use lists without clear permission; rules on commercial messages and personal data also apply.'],
      ['What if a patient sends an X-ray or photo?', 'Thank them and point them to the secure route your clinic has chosen. Do not keep the file on an employee’s phone or share it in other groups.'],
      ['Do automatic messages put patients off?', 'Not if they are short and honest. The problem is usually that nobody writes afterwards.'],
      ['Can one number serve two languages?', 'Yes. Ask for the language first and transfer the chat to someone who speaks it. Do not offer a language nobody can answer in.'],
      ['Should we say when AI is replying?', 'Yes. Say so in one short sentence in the first message and show how to reach a person.'],
    ],
    sources: [
      ['WhatsApp Business Messaging Policy', POLICY],
      ['Meta: WhatsApp Business Platform pricing', PRICING],
      ['WhatsApp Business app features', APP],
      ['Turkish data protection law no. 6698, article 6', KVKK],
    ],
    related: { title: 'What comes next', text: `Compare contact routes for your ads in [lead form or WhatsApp](${FORMS}). For help with the setup, see our [medical tourism CRM](${CRM}) and [AI automation](${AI}) pages.` },
    cta: { title: 'Let us map your chat flow together', text: 'Tell us how many people reply, in which languages, and where delays happen most. Please do not send patient chats or data.', button: 'Request a Consultation' },
  },
};

export const WHATSAPP_GUIDES = [WHATSAPP_GUIDE];
