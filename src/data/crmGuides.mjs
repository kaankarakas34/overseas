// CRM kurulumu ve lead kalitesi rehberlerinin (CNT-09) tek kaynağı; healthTourismGuides.mjs listesi üzerinden yayınlanır.
// Konu ayrımı: CRM hizmeti /hizmetler/saglik-turizmi-crm-yazilimi, rapor ve ROAS hesabı /blog/saglik-turizmi-nitelikli-lead-olcumu,
// başvuru başına maliyet /blog/saglik-turizminde-hasta-kazanma-maliyeti, birim ve personel şartları /blog/uluslararasi-hasta-departmani-nasil-kurulur.
// Dayanak: WhatsApp Business politikası ve KVKK metni 25.12.2026'da okundu. Puanlar ve hesaplar örnektir, öyle yazılır.

const WA_POLICY = 'https://whatsappbusiness.com/policy/';
const WA_WINDOW = 'https://developers.facebook.com/documentation/business-messaging/whatsapp/messages/send-messages';
const KVKK = 'https://www.kvkk.gov.tr/Icerik/6649/Personal-Data-Protection-Law';
const EK2 = 'https://www.resmigazete.gov.tr/eskiler/2025/04/20250426-2-1.pdf';
const PII = 'https://support.google.com/analytics/answer/6366371';

const SETUP = '/blog/saglik-turizmi-crm-nasil-kurulur';
const LEADS = '/blog/saglik-turizminde-lead-kalitesi';
const MEASURE = '/blog/saglik-turizmi-nitelikli-lead-olcumu';
const COST = '/blog/saglik-turizminde-hasta-kazanma-maliyeti';
const UNIT = '/blog/uluslararasi-hasta-departmani-nasil-kurulur';
const FORMS = '/blog/saglik-turizmi-reklam-lead-formu-ve-whatsapp';
const LANDING = '/blog/saglik-turizmi-landing-page-nasil-olmali';
const WHATSAPP = '/blog/saglik-turizmi-whatsapp-otomasyonu';
const CRM = '/hizmetler/saglik-turizmi-crm-yazilimi';
const AI = '/hizmetler/yapay-zeka-otomasyon';

const TR = { guide: true, hasEnglish: true, lang: 'tr', serviceCategory: 'Rehber', updated: '2026-12-25', faqTitle: 'Sık sorulan sorular', sourcesTitle: 'Kaynaklar' };
const EN = { guide: true, hasEnglish: true, lang: 'en', serviceCategory: 'Guide', updated: '2026-12-25', faqTitle: 'Frequently asked questions', sourcesTitle: 'Sources' };

const SETUP_GUIDE = {
  path: SETUP,
  tr: {
    ...TR,
    serviceName: 'CRM kurulum rehberi',
    title: 'Sağlık Turizmi CRM Nasıl Kurulur? Adım Adım',
    description: 'Sağlık turizmi CRM sistemi kurulumu: kayıt alanları, görev dağılımı, WhatsApp ve form bağlantısı, takip mesajları, ekip ölçümü ve veri güvenliği.',
    h1: 'Sağlık turizmi CRM sistemi nasıl kurulur?',
    lede: 'Yazılımı seçmek işin sonudur. Önce bir başvurunun kimden kime geçtiğini ve nerede beklediğini yazmanız gerekir.',
    answer: {
      title: 'Kısa cevap',
      text: 'Önce başvuru yolunu kâğıda dökün: kanallar, sorumlular, aşamalar ve süreler. Sonra az sayıda alanla kayıt formunu hazırlayın, WhatsApp ve web formunu bağlayın, kimin neyi göreceğini belirleyin. Sistemi önce iki üç kişiyle ve tek dilde deneyin, sonra bütün ekibe açın.',
    },
    sections: [
      {
        id: 'kayit-alanlari',
        title: 'CRM kaydında hangi bilgiler olmalı?',
        intro: 'Alan sayısı arttıkça ekip kaydı boş bırakır. Şu yedi alan başlangıç için yeterlidir.',
        table: {
          head: ['Alan', 'Ne işe yarar?', 'Kim doldurur?'],
          rows: [
            ['Ad ve iletişim bilgisi', 'Kişiye ulaşmak ve çift kaydı bulmak', 'Form veya koordinatör'],
            ['Ülke ve konuşma dili', 'Doğru koordinatöre vermek, saati ayarlamak', 'Form veya koordinatör'],
            ['Kaynak ve kampanya', 'Hangi reklamın işe yaradığını görmek', 'Sistem'],
            ['İlgilendiği hizmet', 'Doğru birime yönlendirmek', 'Form veya koordinatör'],
            ['Aşama', 'Başvurunun nerede beklediğini görmek', 'Koordinatör'],
            ['Sorumlu kişi', 'Kaydın sahipsiz kalmaması', 'Sistem veya yönetici'],
            ['Sonraki iş ve tarihi', 'Takibi hafızaya bırakmamak', 'Koordinatör'],
          ],
        },
        outro: `Rapor, görüntü ve tanı bu listede yok. Tıbbi belge hastanenin kendi sisteminde durur; CRM’e yalnız “belge geldi” veya “hekim değerlendirmesi bekleniyor” gibi bir durum yazılır. Bu alanlarla çalışan bir sistemi birlikte kurmak isterseniz [sağlık turizmi CRM yazılımı](${CRM}) sayfasına bakın.`,
      },
      {
        id: 'cift-kayit',
        title: 'Aynı kişi iki kez kaydedilirse ne yapılır?',
        intro: 'Bir kişi önce form doldurup sonra WhatsApp’tan yazabilir. Bunlar iki hasta değil, bir kişinin iki temasıdır.',
        steps: [
          ['Telefonu tek biçimde yazın', 'Ülke koduyla ve boşluksuz kaydedin. Aynı numara iki farklı yazılırsa sistem eşleşmeyi bulamaz.'],
          ['Benzer kaydı gösterin, kendiliğinden birleştirmeyin', 'Eşler ve aile üyeleri aynı numarayı kullanabilir. Birleştirmeyi koordinatör onaylasın.'],
          ['Temas geçmişini koruyun', 'Kayıt birleşince ilk form da sonraki mesaj da tarihiyle görünsün. Kaynak bilgisi silinmesin.'],
          ['Yanlış birleştirmeyi geri alın', 'Kimin, ne zaman birleştirdiği yazılı kalsın.'],
        ],
      },
      {
        id: 'gorev-dagilimi',
        title: 'CRM’de kim hangi işi yapar?',
        table: {
          head: ['İş', 'Koordinatör', 'Hekim', 'Yönetici', 'Pazarlama'],
          rows: [
            ['İlk yanıt', 'Yapar', '—', 'Süreyi izler', '—'],
            ['Tedaviye uygunluk', 'Belgeyi iletir', 'Karar verir', '—', '—'],
            ['Teklif', 'Gönderir ve açıklar', 'Tıbbi içeriği onaylar', 'Fiyatı onaylar', '—'],
            ['Aşama değiştirme', 'Yapar', 'Kendi adımını yazar', 'Denetler', '—'],
            ['Kapanış nedeni', 'Yazar', '—', 'İnceler', 'Toplu sonucu görür'],
            ['Kişi kaydını açma', 'Kendi kayıtları', 'Kendisine gelenler', 'Gerektiğinde', 'Göremez'],
          ],
        },
        outro: `Küçük klinikte bir kişi iki rolü üstlenebilir; önemli olan her işin tek sahibi olmasıdır. Ekipte bulunması gereken kişileri ve dil şartını [uluslararası hasta departmanı rehberinde](${UNIT}) anlattık.`,
      },
      {
        id: 'baglantilar',
        title: 'WhatsApp, form ve telefon CRM’e nasıl bağlanır?',
        table: {
          head: ['Kanal', 'CRM’e ne düşer?', 'Bağlarken dikkat'],
          rows: [
            ['Web formu', 'Ad, iletişim, dil, kampanya etiketi', 'Deneme başvurusu gönderip kaydın düştüğünü görün'],
            ['WhatsApp', 'Yazışma ve ilk mesaj zamanı', 'Kişisel telefon yerine kurumun işletme hattını bağlayın'],
            ['Reklam içi form', 'Formdaki cevaplar', 'Bağlantı koptuğunda uyarı gelsin'],
            ['Telefon', 'Arama zamanı ve kısa not', 'Kayıt alınıyorsa hukuki şartı önce netleştirin'],
            ['Aracı kuruluş', 'Kuruluşun adı ve başvuru', 'Kaynak alanına elle yazılması unutulmasın'],
          ],
        },
        outro: `WhatsApp CRM bağlantısında iki kural baştan bilinmelidir. Yalnız mesaj almaya izin vermiş kişiye yazabilirsiniz. Kişinin son mesajının üzerinden 24 saat geçtiyse yalnız onaylanmış şablon gönderilebilir. Hangi mesajın otomatik gideceğini [WhatsApp otomasyonu](${WHATSAPP}) rehberinde anlattık. Reklamda form ile WhatsApp arasında seçim yapmak için [lead formu ve WhatsApp karşılaştırmasına](${FORMS}) bakın.`,
      },
      {
        id: 'takip',
        title: 'Takip mesajları nasıl otomatikleşir?',
        intro: 'Otomasyonun görevi hatırlatmaktır. Aşağıdaki aralıklar örnektir; kendi başvurularınıza göre değiştirin.',
        table: {
          head: ['Durum', 'Sistem ne yapar?', 'İnsan ne yapar?'],
          rows: [
            ['Yeni başvuru geldi', 'Alındığını bildirir, sorumlu atar', 'Soruyu yanıtlar'],
            ['Yanıt vermedi, 1 gün', 'Koordinatöre görev açar', 'Sorduğu konuyla ilgili tek mesaj yazar'],
            ['Belge bekleniyor, 3 gün', 'Eksik belgeyi hatırlatır', 'Nasıl gönderileceğini açıklar'],
            ['Teklif gitti, 4 gün', 'Arama görevi açar', 'Arar, kararı zorlamadan soruları dinler'],
            ['“Bahara düşünüyorum” dedi', 'O tarihe görev koyar', 'O gün izin durumunu kontrol edip yazar'],
            ['“Yazmayın” dedi', 'Bütün mesajları durdurur', 'Kaydı kapatır'],
          ],
        },
        outro: `Cevap vermeyen kişiye kaç kez yazılacağını baştan belirleyin ve sonra kaydı kapatın. WhatsApp, iletişimi durdurma isteğine uyulmasını şart koşar; istek telefonda gelse bile geçerlidir. Sohbet robotu kullanacaksanız kişinin bir insana ulaşma yolu açık olmalıdır. Bu bölümün kapsamı [yapay zekâ otomasyonu](${AI}) sayfasındadır.`,
      },
      {
        id: 'ekip-olcumu',
        title: 'Satış ekibinin performansı nasıl ölçülür?',
        intro: 'Yalnız satış sayısına bakmak, zor dilde veya gece vardiyasında çalışan kişiyi haksız gösterir. Dört ölçüyü birlikte okuyun.',
        table: {
          head: ['Ölçü', 'Nasıl hesaplanır?', 'Neyi gösterir?'],
          rows: [
            ['İlk insan yanıtı', 'Başvuru ile ilk kişisel yanıt arasındaki süre', 'Kapasite yeterli mi?'],
            ['Geciken iş', 'Tarihi geçmiş açık görev sayısı', 'Takip aksıyor mu?'],
            ['Aşama geçişi', 'Teklif alan / ulaşılan kişi', 'Görüşme işe yarıyor mu?'],
            ['Kayıt düzeni', 'Kapanış nedeni yazılmış kayıt oranı', 'Rapora güvenilir mi?'],
          ],
        },
        outro: 'Kişileri aynı dil, ülke ve dönem içinde karşılaştırın. Prim yalnız satışa bağlanırsa koordinatör hastaya baskı yapabilir veya uygun olmayan başvuruyu ilerletebilir. Tedaviye uygunluğa hekim karar verir; bu sonuç satış puanına yazılmaz.',
      },
      {
        id: 'veri-guvenligi',
        title: 'CRM’de hasta verisi nasıl korunur?',
        bullets: [
          'Sağlık bilgisi özel nitelikli veridir. Hangi şarta dayanarak işlediğinizi hukuk danışmanınızla yazın.',
          'CRM’in sunucusu yurt dışındaysa veri aktarımı kuralları da devreye girer. Sözleşmeden önce sunucunun ülkesini sorun.',
          'Herkes yalnız kendi işi için gereken kaydı görsün; toplu dışa aktarma birkaç kişiyle sınırlı kalsın.',
          'Ayrılan çalışanın hesabı aynı gün kapansın ve kurum hattı kişisel telefonda kalmasın.',
          'Kaydın ne kadar saklanacağı ve ne zaman silineceği yazılı olsun.',
          'Hasta belgesini WhatsApp’tan istemeden önce bunun hedef ülkede de uygun olup olmadığını kontrol edin.',
        ],
      },
      {
        id: 'kurulum-adimlari',
        title: 'Kurulum hangi sırayla yapılır?',
        steps: [
          ['Son 30 başvuruyu inceleyin', 'Nereden geldi, kim yanıtladı, nerede durdu? Sorunun yerini tahminle değil bu listeyle bulun.'],
          ['Aşamaları ve süreleri yazın', 'Her aşama gözle görülen bir olayla bitsin. “Sıcak müşteri” yerine “teklif gönderildi” yazın.'],
          ['Aracı seçin', 'Kullanılan dilleri, WhatsApp bağlantısını, yetki ayarını, veri aktarımını ve sunucu yerini gerçek bir kayıtla deneyin.'],
          ['Eski kayıtları temizleyin', 'İzni belirsiz veya çok eski kayıtları olduğu gibi taşımayın.'],
          ['İki üç kişiyle deneyin', 'Tek ülke ve tek dille başlayın. Boş kalan alanı kaldırın, takılan adımı düzeltin.'],
          ['Bütün ekibe açın', 'Eski tabloyu kapatın. İki yerde kayıt tutulursa ikisi de eksik kalır.'],
        ],
        outro: `Kurulumdan sonraki aylık raporu [nitelikli lead ölçümü](${MEASURE}) rehberindeki sütunlarla hazırlayabilirsiniz.`,
      },
    ],
    faq: [
      ['Excel tablosu CRM yerine geçer mi?', 'Tek koordinatör, tek dil ve az başvuru varsa geçici olarak geçebilir. Birden fazla kişi aynı kayda yazıyorsa, WhatsApp geçmişi gerekiyorsa veya kimin neyi gördüğü izlenecekse CRM gerekir.'],
      ['Hangi sağlık turizmi CRM yazılımı seçilmeli?', `Tek bir doğru ürün yoktur. Kendi başvurunuzla deneyin: iki dilde kayıt, WhatsApp bağlantısı, yetki ve veriyi geri alma. Denemelerin listesi [sağlık turizmi CRM](${CRM}#crm-secimi) sayfasında.`],
      ['CRM ile hasta takip sistemi aynı şey mi?', 'Sağlık turizminde “hasta takip sistemi” iki anlamda kullanılır. CRM, başvuru ve iletişimi izler. Muayene, tetkik ve tedavi kaydı ise sağlık kuruluşunun tıbbi kayıt sistemindedir. İkisini tek ekranda karıştırmayın. Hangi bilginin nereye girileceği [hasta kayıt ve takip sistemi](/blog/saglik-turizmi-hasta-kayit-ve-takip-sistemi) yazısında.'],
      ['CRM kurmak satışları artırır mı?', 'Kendiliğinden artırmaz. Unutulan başvuruyu ve geciken yanıtı görünür yapar. Sonuç, ekibin bu görevleri yapmasına ve gelen başvurunun niteliğine bağlıdır.'],
      ['Eski hastalara toplu mesaj gönderebilir miyiz?', 'Kişinin bu tür mesaja izni yoksa hayır. WhatsApp izin ister; ticari ileti ve kişisel veri kuralları ayrıca geçerlidir. Önce izin kaydını kontrol edin.'],
    ],
    sources: [
      ['WhatsApp Business Mesajlaşma Politikası (İngilizce)', WA_POLICY],
      ['Meta: 24 saatlik müşteri hizmeti penceresi (İngilizce)', WA_WINDOW],
      ['KVKK: 6698 sayılı Kanun, madde 6, 9 ve 12 (İngilizce metin)', KVKK],
    ],
    related: { title: 'Kurulumdan sonra', text: `Hangi başvuruya önce bakılacağını [lead kalitesi rehberinde](${LEADS}) bulabilirsiniz. Kurulumu bizimle yapmak isterseniz [sağlık turizmi CRM yazılımı](${CRM}) sayfasına bakın.` },
    cta: { title: 'Başvuru yolunuzu birlikte çıkaralım', text: 'Kullandığınız kanalları, dilleri ve ekip sayısını yazın; hangi adımın aksadığını birlikte bulalım.', button: 'Ön Görüşme Al' },
  },
  en: {
    ...EN,
    serviceName: 'CRM setup guide',
    title: 'How to Set Up a Medical Tourism CRM, Step by Step',
    description: 'Set up a medical tourism CRM: record fields, who does what, WhatsApp and form connections, follow-up messages, team measures and patient data security.',
    h1: 'How do you set up a medical tourism CRM?',
    lede: 'Choosing software comes last. First, write down who handles each inquiry and where it waits.',
    answer: {
      title: 'Short answer',
      text: 'Map the path of an inquiry first: channels, owners, stages and time limits. Then create a record with only a few fields, connect WhatsApp and your web form, and decide who can see what. Test it with two or three people in one language before opening it to the whole team.',
    },
    sections: [
      {
        id: 'kayit-alanlari',
        title: 'Which fields does a CRM record need?',
        intro: 'The more fields you add, the more your team leaves empty. These seven are enough to begin with.',
        table: {
          head: ['Field', 'What it is for', 'Who fills it in'],
          rows: [
            ['Name and contact details', 'Reaching the person and finding duplicates', 'Form or coordinator'],
            ['Country and language', 'Choosing the right coordinator and time to call', 'Form or coordinator'],
            ['Source and campaign', 'Seeing which ad worked', 'System'],
            ['Service of interest', 'Sending the inquiry to the right unit', 'Form or coordinator'],
            ['Stage', 'Seeing where the inquiry is waiting', 'Coordinator'],
            ['Owner', 'Making sure no record is left unattended', 'System or manager'],
            ['Next task and date', 'Not relying on memory for follow-up', 'Coordinator'],
          ],
        },
        outro: `Reports, scans and diagnoses are not on this list. Medical documents stay in the hospital’s own system. The CRM only holds a status such as “document received” or “waiting for medical assessment”. If you would like to set up such a system with us, see the [health tourism CRM software](${CRM}) page.`,
      },
      {
        id: 'cift-kayit',
        title: 'What if the same person is recorded twice?',
        intro: 'Someone may fill in a form and later write on WhatsApp. That is one person with two contacts, not two patients.',
        steps: [
          ['Store phone numbers in one format', 'Use the country code and no spaces. The system cannot match a number that is written in two ways.'],
          ['Show similar records, but do not merge them automatically', 'Couples and families may share a number. Let the coordinator approve the merge.'],
          ['Keep the contact history', 'After a merge, both the first form and the later message should still appear with their dates. Keep the source too.'],
          ['Allow a wrong merge to be undone', 'Keep a record of who merged what, and when.'],
        ],
      },
      {
        id: 'gorev-dagilimi',
        title: 'Who does what in the CRM?',
        table: {
          head: ['Task', 'Coordinator', 'Doctor', 'Manager', 'Marketing'],
          rows: [
            ['First reply', 'Sends it', '—', 'Watches the time', '—'],
            ['Suitability for treatment', 'Passes on documents', 'Decides', '—', '—'],
            ['Offer', 'Sends and explains it', 'Approves the medical content', 'Approves the price', '—'],
            ['Changing the stage', 'Does it', 'Records their own step', 'Checks', '—'],
            ['Reason for closing', 'Writes it', '—', 'Reviews', 'Sees totals only'],
            ['Opening a person’s record', 'Their own records', 'Those sent to them', 'When needed', 'No access'],
          ],
        },
        outro: `In a small clinic one person may hold two roles. What matters is that every task has one owner. Our [international patient department guide](${UNIT}) covers the team and language requirements.`,
      },
      {
        id: 'baglantilar',
        title: 'How do WhatsApp, forms and phone calls connect?',
        table: {
          head: ['Channel', 'What reaches the CRM', 'What to check'],
          rows: [
            ['Web form', 'Name, contact, language, campaign tag', 'Send a test inquiry and find it in the CRM'],
            ['WhatsApp', 'The chat and the time of the first message', 'Connect the clinic’s business line, not a personal phone'],
            ['In-ad form', 'The answers in the form', 'Get an alert if the connection breaks'],
            ['Phone', 'Time of the call and a short note', 'If calls are recorded, settle the legal requirements first'],
            ['Facilitator', 'The company’s name and the inquiry', 'Remember to enter the source by hand'],
          ],
        },
        outro: `Know two rules before you connect WhatsApp to a CRM. You may only write to people who agreed to receive messages. Once 24 hours have passed since their last message, you can only send an approved template. Our [WhatsApp automation](${WHATSAPP}) guide shows which messages to automate. To choose between a form and WhatsApp in your ads, see our [comparison of lead forms and WhatsApp](${FORMS}).`,
      },
      {
        id: 'takip',
        title: 'How do you automate follow-up?',
        intro: 'Automation is there to remind people. The intervals below are examples; adjust them to your own inquiries.',
        table: {
          head: ['Situation', 'What the system does', 'What a person does'],
          rows: [
            ['A new inquiry arrives', 'Confirms receipt and assigns an owner', 'Answers the question'],
            ['No reply for 1 day', 'Opens a task for the coordinator', 'Sends one message about what the person asked'],
            ['Waiting for a document, 3 days', 'Sends a reminder about it', 'Explains how to send it'],
            ['Offer sent 4 days ago', 'Opens a call task', 'Calls and listens to questions without pushing'],
            ['“I am thinking of spring”', 'Sets a task for that date', 'Checks permission that day and writes'],
            ['“Please stop writing”', 'Stops all messages', 'Closes the record'],
          ],
        },
        outro: `Decide in advance how many times you will write to someone who does not reply, then close the record. WhatsApp requires you to respect requests to stop, even when they are made outside WhatsApp. If you use a chatbot, people must still be able to reach a human. Our [AI automation](${AI}) page covers this in more detail.`,
      },
      {
        id: 'ekip-olcumu',
        title: 'How do you measure the sales team?',
        intro: 'Counting sales alone is unfair to someone working a night shift or a difficult language. Read four measures together.',
        table: {
          head: ['Measure', 'How to calculate it', 'What it shows'],
          rows: [
            ['First human reply', 'Time from the inquiry to the first personal reply', 'Is there enough capacity?'],
            ['Overdue tasks', 'Open tasks past their date', 'Is follow-up slipping?'],
            ['Move to offer', 'People who got an offer / people reached', 'Are the conversations useful?'],
            ['Complete records', 'Share of closed records with a reason', 'Can you trust the report?'],
          ],
        },
        outro: 'Compare people within the same language, country and period. If bonuses depend on sales alone, coordinators may pressure patients or push unsuitable inquiries forward. The doctor decides on suitability for treatment, and that result does not belong in a sales score.',
      },
      {
        id: 'veri-guvenligi',
        title: 'How do you protect patient data in a CRM?',
        bullets: [
          'Health information is a special category of data. Write down your legal basis for processing it with your lawyer.',
          'If the CRM’s servers are abroad, rules on data transfer also apply. Ask which country they are in before you sign.',
          'Let people see only the records they need, and limit bulk exports to a few users.',
          'Close a leaver’s account the same day, and never leave the clinic’s line on a personal phone.',
          'Write down how long records are kept and when they are deleted.',
          'Before asking for documents on WhatsApp, check that this is allowed in the patient’s country too.',
        ],
      },
      {
        id: 'kurulum-adimlari',
        title: 'In what order should you set it up?',
        steps: [
          ['Review your last 30 inquiries', 'Where did they come from, who replied and where did they stop? Let this list show you the problem.'],
          ['Write down stages and time limits', 'End every stage with something you can observe. Use “offer sent”, not “hot lead”.'],
          ['Choose the tool', 'Test your languages, the WhatsApp connection, access rights, data export and server location with a real record.'],
          ['Clean up old records', 'Do not move very old records, or those with unclear permission, as they are.'],
          ['Test it with two or three people', 'Start with one country and one language. Remove fields nobody fills in and fix the steps that cause trouble.'],
          ['Open it to the whole team', 'Close the old spreadsheet. If records live in two places, both end up incomplete.'],
        ],
        outro: `For the monthly report, use the columns in our guide to [measuring qualified leads](${MEASURE}).`,
      },
    ],
    faq: [
      ['Can a spreadsheet replace a CRM?', 'For a while, if you have one coordinator, one language and few inquiries. You need a CRM once several people edit the same record, you need the WhatsApp history, or you must track who saw what.'],
      ['Is a CRM the same as a patient tracking system?', 'The term is used in two ways. A CRM follows inquiries and communication. Examinations, tests and treatment belong in the healthcare provider’s medical record system. Keep the two apart.'],
      ['Will a CRM increase sales?', 'Not by itself. It makes forgotten inquiries and late replies visible. The result depends on your team acting on them and on the quality of the inquiries.'],
      ['Can we send bulk messages to former patients?', 'Not without their permission for that kind of message. WhatsApp requires it, and rules on commercial messages and personal data also apply. Check the permission record first.'],
    ],
    sources: [
      ['WhatsApp Business Messaging Policy', WA_POLICY],
      ['Meta: the 24-hour customer service window', WA_WINDOW],
      ['Turkish data protection law no. 6698, articles 6, 9 and 12', KVKK],
    ],
    related: { title: 'After the setup', text: `Our [lead quality guide](${LEADS}) helps you decide which inquiry to handle first. If you would like us to set it up, see our [medical tourism CRM](${CRM}) page.` },
    cta: { title: 'Let us map your inquiry path', text: 'Tell us your channels, languages and team size. We will find the step that is holding inquiries back.', button: 'Request a Consultation' },
  },
};

const LEADS_GUIDE = {
  path: LEADS,
  tr: {
    ...TR,
    updated: '2026-12-30',
    serviceName: 'Lead kalitesi rehberi',
    title: 'Sağlık Turizminde Lead Kalitesi Nasıl Artırılır?',
    description: 'Sağlık turizminde lead kalitesi: nitelikli başvuru tanımı, örnek lead scoring tablosu, yanıt süresi ölçümü ve başvuruların hastaya dönüşmeme nedenleri.',
    h1: 'Sağlık turizminde lead kalitesi nasıl artırılır?',
    lede: 'Çok başvuru gelip az hasta geliyorsa sorun reklamda, sayfada veya yanıtta olabilir. Bu rehber hangisi olduğunu bulmanıza yardım eder.',
    answer: {
      title: 'Kısa cevap',
      text: 'Nitelikli başvurunun ne olduğunu yazın: ulaşılabilen, sunduğunuz hizmeti isteyen, dilini konuştuğunuz ve görüşmek isteyen kişi. Her kapanan kayda neden ekleyin. En sık nedeni bulup yalnız onu düzeltin. Tıbbi uygunluk bu tanımın dışındadır; ona hekim karar verir.',
    },
    sections: [
      {
        id: 'nitelikli-lead',
        title: 'Nitelikli lead nasıl tanımlanır?',
        intro: 'Sağlık turizmi lead kalitesi iki ayrı soruyu karıştırınca bozulur: “Bu kişiyle ilerleyebilir miyiz?” ve “Bu kişi tedaviye uygun mu?”',
        table: {
          head: ['Soru', 'Kim cevaplar?', 'Neye bakar?'],
          rows: [
            ['İlerleyebilir miyiz?', 'Koordinatör', 'İletişim, hizmet, dil, görüşme isteği'],
            ['Tedaviye uygun mu?', 'Hekim', 'Muayene, tetkik ve tıbbi değerlendirme'],
          ],
        },
        outro: 'İki cevabı CRM’de ayrı alanlarda tutun. Koordinatörün “nitelikli” dediği kişi tedaviye uygun çıkmayabilir. Bu, reklamın kötü çalıştığını göstermez.',
      },
      {
        id: 'lead-scoring',
        title: 'Klinikler için lead scoring nasıl yapılır?',
        intro: 'Lead scoring, hangi başvuruya önce dönüleceğini gösteren puandır. Aşağıdaki puanlar örnektir, sektör standardı değildir.',
        table: {
          head: ['Gözlenen durum', 'Örnek puan'],
          rows: [
            ['Karşılıklı yazışma veya konuşma oldu', '20'],
            ['İstediği hizmeti sunuyorsunuz', '20'],
            ['Görüşmek istediğini söyledi', '20'],
            ['Dilini konuşan bir çalışanınız var', '15'],
            ['Uygun olduğu saati yazdı', '15'],
            ['Son mesajınıza cevap verdi', '10'],
            ['Toplam', '100'],
          ],
        },
        outro: 'Gelir tahmini, köken ve sağlık geçmişi puana girmez. Acil bir sağlık durumu yazan kişi puan sırasına bırakılmaz; hemen yetkili sağlık ekibine yönlendirilir. Üç ayda bir yüksek puanlı kişilerin gerçekten ilerleyip ilerlemediğine bakın ve puanları düzeltin.',
      },
      {
        id: 'yapay-zeka-puani',
        title: 'Yapay zekâ ile lead scoring yapılabilir mi?',
        intro: 'Evet, ama yapay zekâ puanı önermeli, kararı insan vermelidir. Önce yukarıdaki elle puanlamayı bir süre kullanın; karşılaştıracak kaydınız yoksa önerinin doğru olup olmadığını bilemezsiniz.',
        table: {
          head: ['İş', 'Yapay zekâ', 'İnsan'],
          rows: [
            ['Mesajın dilini ve istenen hizmeti ayırmak', 'Yapabilir', 'Örnekleri kontrol eder'],
            ['Uzun yazışmayı özetlemek', 'Yapabilir', 'Aramadan önce okur'],
            ['Kimin önce aranacağını önermek', 'Önerir, nedenini yazar', 'Sırayı onaylar'],
            ['Başvuruyu kapatmak', 'Tek başına yapmaz', 'Karar verir'],
            ['Tedaviye uygunluk', 'Yapmaz', 'Hekim karar verir'],
          ],
        },
        outro: `KVKK’nın 11. maddesine göre kişi, verisinin yalnız otomatik sistemlerle analiz edilmesi yüzünden aleyhine çıkan sonuca itiraz edebilir. Düşük puan alan kişiyi bu yüzden kendiliğinden elemeyin. Her ay düşük puanlı birkaç kaydı elle okuyun. Robotun ilk karşılamada ne yapacağını [chatbot ve AI Call Agent](/blog/saglik-turizminde-chatbot) rehberinde anlattık.`,
      },
      {
        id: 'neden-donusmuyor',
        title: 'Lead neden hastaya dönüşmez?',
        intro: '“İlgisiz” yazıp kapatmak hiçbir şey öğretmez. Nedeni yazarsanız neyi düzelteceğiniz de belli olur.',
        table: {
          head: ['Kapanış nedeni', 'Önce nereye bakılır?'],
          rows: [
            ['Sunmadığınız hizmeti istedi', 'Arama kelimeleri ve reklam metni'],
            ['Dilini konuşan kimse yoktu', 'Hedef ülke ayarı ve ekip'],
            ['Ulaşılamadı', 'Yanıt saati, numara biçimi, deneme sayısı'],
            ['Fiyatı farklı bekliyordu', 'Reklamdaki ve sayfadaki fiyat bilgisi'],
            ['Süreci farklı sanıyordu', 'Açılış sayfasındaki açıklama'],
            ['Randevu günü uymadı', 'Takvim ve hekim kapasitesi'],
            ['Tarihi erteledi', 'Takip görevi kondu mu?'],
            ['Hekim uygun bulmadı', 'Tıbbi karardır; reklam ayarında kullanılmaz'],
          ],
        },
        outro: 'Kapasite yüzünden kayıp varsa reklam bütçesini artırmak sorunu büyütür. Önce ekibi veya takvimi düzeltin.',
      },
      {
        id: 'yanit-suresi',
        title: 'Yeni başvuruda yanıt süresi nasıl ölçülür?',
        steps: [
          ['Üç zamanı kaydedin', 'Başvurunun geldiği an, otomatik mesajın gittiği an ve bir çalışanın soruya verdiği ilk yanıt.'],
          ['İnsan yanıtını esas alın', '“Mesajınızı aldık” yazısı yanıt sayılmaz.'],
          ['Ortancaya bakın', 'Süreleri sıralayıp ortadakini alın. Bir gece unutulan tek mesaj ortalamayı bozar, ortancayı bozmaz.'],
          ['Gündüzü ve geceyi ayırın', 'Hastanın ülkesindeki saate göre bakın. Gece gelen başvuru birikiyorsa vardiyayı veya ilk mesajdaki süre bilgisini değiştirin. İlk karşılamayı [yapay zekâ otomasyonu](/hizmetler/yapay-zeka-otomasyon) da yapabilir; tıbbi soru çalışana devredilir.'],
          ['Geciken payı izleyin', 'Kendi hedefinizi aşan başvuruların oranı, ortancanın gizlediği sorunu gösterir.'],
        ],
        outro: `USHAŞ, yetki belgeli kuruluşların yanıt süresini de izler. Eski EK-2’de “yeterli” sayılmak için taleplerin %90’ından fazlasının iki iş günü (48 saat) içinde yanıtlanması gerekiyordu; ek 29 Aralık 2026’da kalktı, yeni ölçütler portalda ilan edilecek. Ayrıntısı [uluslararası hasta departmanı rehberinde](${UNIT}). 48 saati hedef olarak almayın; kişi aynı gün başka kliniklere de yazıyor olabilir.`,
      },
      {
        id: 'reklam-ve-sayfa',
        title: 'Reklam ve sayfa lead kalitesini nasıl etkiler?',
        bullets: [
          'Reklamda anlattığınız hizmet ile açılan sayfadaki hizmet aynı olsun.',
          'Başvurudan sonra ne olacağını yazın: kim arar, hangi dilde, ne zaman?',
          'Formda ülke, dil, ilgilenilen hizmet ve uygun saat sorulabilir. Tıbbi geçmiş ve rapor ilk formda istenmez.',
          'Her yeni soru bazı ilgili kişileri de vazgeçirir. Soruyu, cevabı gerçekten kullanacaksanız ekleyin.',
          'İş arayan, ürün satan ve yanlışlıkla yazan kişileri ayrı işaretleyin; sağlık talebi gibi saymayın.',
        ],
        outro: `Sayfayı düzenlemek için [landing page rehberini](${LANDING}), form ile mesaj arasında seçim yapmak için [lead formu ve WhatsApp karşılaştırmasını](${FORMS}) kullanın.`,
      },
      {
        id: 'ornek-hesap',
        title: 'Daha az başvuru daha iyi olabilir mi?',
        intro: 'Evet. Aşağıdaki sayılar varsayımdır, müşteri sonucu değildir. Reklam harcaması iki ayda da 60.000 TL kabul edildi.',
        table: {
          head: ['Ölçü', 'Değişiklikten önce', 'Değişiklikten sonra'],
          rows: [
            ['Tekil başvuru', '100', '80'],
            ['Nitelikli başvuru', '20', '24'],
            ['Nitelikli başvuru oranı', '%20', '%30'],
            ['Başvuru başına maliyet', '600 TL', '750 TL'],
            ['Nitelikli başvuru başına maliyet', '3.000 TL', '2.500 TL'],
          ],
        },
        outro: `Yalnız başvuru başına maliyete bakan kişi ikinci ayı kötü sanır. Oysa nitelikli başvuru artmış ve ucuzlamıştır. Tek bir ay kesin kanıt değildir; mevsim ve ülke dağılımı da sonucu değiştirir. Gelen hasta başına maliyet için [hasta kazanma maliyeti rehberine](${COST}) bakın.`,
      },
      {
        id: 'haftalik-gorusme',
        title: 'Reklam ve hasta ekibi nasıl birlikte çalışır?',
        steps: [
          ['Haftada bir kısa görüşün', 'Reklamı yöneten kişi, koordinatör ve klinik yöneticisi aynı listeye baksın.'],
          ['En sık üç kapanış nedenini okuyun', 'Hasta adı ve sağlık ayrıntısı bu toplantıya girmesin; toplam sayılar yeter.'],
          ['Tek bir şeyi değiştirin', 'Reklamı, formu ve ekibi aynı hafta değiştirirseniz hangisinin işe yaradığını bilemezsiniz.'],
          ['Sorumlu ve tarih yazın', 'Sonraki görüşmede aynı ölçüyle sonuca bakın.'],
        ],
      },
    ],
    faq: [
      ['Fiyat soran kişi kalitesiz lead midir?', 'Hayır. Fiyat, karar vermenin doğal bir parçasıdır. İhtiyacı ve hizmet uyumu öğrenilmeden düşük puan verilmemelidir.'],
      ['Formu uzatmak lead kalitesini artırır mı?', 'Bazen. Uzun form ilgisiz kişileri azaltırken ilgili kişileri de vazgeçirebilir. Bir soru ekleyip nitelikli başvuru sayısının değişimine bakın; yalnız orana bakmak yanıltır.'],
      ['Nitelikli lead oranı kaç olmalı?', 'Güvenilir genel bir oran yok; ülke, hizmet ve tanımınız sonucu değiştirir. Tanımı sabit tutup kendi geçmiş aylarınızla karşılaştırın.'],
      ['Yapay zekâ lead puanlaması yapabilir mi?', 'Dil, hizmet ve görüşme isteği gibi bilgileri ayıklayabilir. Puanın nedeni görünmeli ve koordinatör düzeltebilmelidir. Tedaviye uygunluğu yapay zekâ belirlemez.'],
      ['Kalite verisini reklam platformuna gönderebilir miyiz?', 'Tedavi, tanı veya hastayla ilgili sağlık bilgisi göndermeyin. Toplam sayıları kendi raporunuzda reklam harcamasıyla karşılaştırmak daha güvenli bir başlangıçtır.'],
    ],
    sources: [
      ['Resmî Gazete 33475, 29 Aralık 2026: EK-2’yi kaldıran değişiklik', 'https://www.resmigazete.gov.tr/eskiler/2026/12/20261229-3.htm'],
      ['Resmî Gazete 32882, yönetmelik ekleri (kaldırılan EK-2 ölçütleri)', EK2],
      ['Google Analytics: kişisel bilgi göndermeme (İngilizce)', PII],
      ['KVKK: 6698 sayılı Kanun, madde 6 ve 11 (İngilizce metin)', KVKK],
    ],
    related: { title: 'Bundan sonra', text: `Başvuru kaynağını değiştirmeyi düşünüyorsanız [sağlık turizmi hasta bulma](/blog/saglik-turizminde-hasta-nasil-bulunur) yollarını karşılaştırın. Aşamaları ve görevleri kurmak için [CRM kurulum rehberine](${SETUP}), kampanya ile sonucu birleştirmek için [nitelikli lead ölçümüne](${MEASURE}) geçin. Hazır destek için [sağlık turizmi CRM yazılımı](${CRM}) sayfası var.` },
    cta: { title: 'Kaybın yerini birlikte bulalım', text: 'Son ayın başvuru sayısını ve en sık kapanış nedenlerini getirin; önce neyi düzelteceğinizi konuşalım.', button: 'Ön Görüşme Al' },
  },
  en: {
    ...EN,
    updated: '2026-12-30',
    serviceName: 'Lead quality guide',
    title: 'How to Improve Medical Tourism Lead Quality',
    description: 'Improve medical tourism lead quality: define a qualified inquiry, use a sample lead scoring table, measure response time and see why leads do not convert.',
    h1: 'How do you improve lead quality in medical tourism?',
    lede: 'Many inquiries but few patients? The cause may be the ad, the page or the reply. This guide helps you find out which.',
    answer: {
      title: 'Short answer',
      text: 'Write down what a qualified inquiry is: someone you can reach, who wants a service you offer, speaks a language you cover and wants to talk. Record a reason whenever you close one. Find the most common reason and fix only that. Medical suitability is separate; the doctor decides.',
    },
    sections: [
      {
        id: 'nitelikli-lead',
        title: 'How do you define a qualified lead?',
        intro: 'Lead quality gets confusing when two questions are mixed: “Can we move forward with this person?” and “Is this person suitable for treatment?”',
        table: {
          head: ['Question', 'Who answers', 'What they look at'],
          rows: [
            ['Can we move forward?', 'Coordinator', 'Contact, service, language, wish to talk'],
            ['Suitable for treatment?', 'Doctor', 'Examination, tests and medical assessment'],
          ],
        },
        outro: 'Keep the two answers in separate CRM fields. Someone the coordinator calls qualified may turn out to be medically unsuitable. That does not mean the ad performed badly.',
      },
      {
        id: 'lead-scoring',
        title: 'How does lead scoring work for clinics?',
        intro: 'Lead scoring is a number that shows which inquiry to answer first. The points below are an example, not an industry standard.',
        table: {
          head: ['What you observe', 'Example points'],
          rows: [
            ['You have exchanged messages or spoken', '20'],
            ['You offer the service they want', '20'],
            ['They said they want to talk', '20'],
            ['Someone on your team speaks their language', '15'],
            ['They gave a suitable time', '15'],
            ['They answered your last message', '10'],
            ['Total', '100'],
          ],
        },
        outro: 'Guesses about income, ethnic origin and health history do not belong in the score. Anyone who describes a medical emergency goes straight to the authorised medical team, whatever their score. Every three months, check whether high scorers really moved forward and adjust the points.',
      },
      {
        id: 'yapay-zeka-puani',
        title: 'Can AI do lead scoring?',
        intro: 'Yes, but it should suggest the score while a person decides. Use the manual scoring above for a while first. Without records to compare with, you cannot tell whether the suggestion is right.',
        table: {
          head: ['Task', 'AI', 'Person'],
          rows: [
            ['Detect the language and the service requested', 'Can do it', 'Checks samples'],
            ['Summarise a long conversation', 'Can do it', 'Reads it before calling'],
            ['Suggest who to call first', 'Suggests and gives the reason', 'Approves the order'],
            ['Close an inquiry', 'Not on its own', 'Decides'],
            ['Suitability for treatment', 'Does not do it', 'The physician decides'],
          ],
        },
        outro: `Article 11 of Turkey’s data protection law (KVKK) lets people object to an unfavourable result that comes only from automated analysis of their data. So do not drop low scorers automatically. Read a few low-scoring records by hand every month. What a bot should do at first contact is covered in our [chatbot and AI Call Agent](/blog/saglik-turizminde-chatbot) guide.`,
      },
      {
        id: 'neden-donusmuyor',
        title: 'Why do leads not become patients?',
        intro: 'Closing a record as “not relevant” teaches you nothing. A specific reason tells you what to fix.',
        table: {
          head: ['Reason for closing', 'Where to look first'],
          rows: [
            ['Wanted a service you do not offer', 'Search terms and ad text'],
            ['Nobody spoke their language', 'Country targeting and team'],
            ['Could not be reached', 'Reply time, number format, number of attempts'],
            ['Expected a different price', 'Price information in the ad and on the page'],
            ['Expected a different process', 'The explanation on the landing page'],
            ['No suitable appointment', 'Calendar and doctor capacity'],
            ['Postponed', 'Was a follow-up task set?'],
            ['The doctor found them unsuitable', 'A medical decision; not used for ad settings'],
          ],
        },
        outro: 'If you lose people because of capacity, a bigger ad budget makes it worse. Fix the team or the calendar first.',
      },
      {
        id: 'yanit-suresi',
        title: 'How do you measure response time?',
        steps: [
          ['Record three times', 'When the inquiry arrived, when the automatic message went out and when a team member first answered the question.'],
          ['Count the human reply', '“We have received your message” is not an answer.'],
          ['Use the median', 'Sort the times and take the middle one. A single message forgotten overnight distorts the average but not the median.'],
          ['Separate day and night', 'Look at the time in the patient’s country. If night inquiries pile up, change the shift or state the expected reply time in the first message.'],
          ['Watch the late share', 'The share of inquiries that miss your own target reveals problems the median hides.'],
        ],
        outro: `USHAŞ also monitors the response time of authorised providers. The old Annex 2 asked for more than 90% of requests to be answered within two working days (48 hours). It was repealed on 29 December 2026, and new criteria will be announced on the portal. Details are in our [international patient department guide](${UNIT}). Do not treat 48 hours as a goal; the person may be writing to other clinics the same day.`,
      },
      {
        id: 'reklam-ve-sayfa',
        title: 'How do ads and pages affect lead quality?',
        bullets: [
          'Offer the same service in the ad and on the page it opens.',
          'Explain what happens after the inquiry: who will call, in which language and when.',
          'You can ask for country, language, service and a suitable time. Do not ask for medical history or reports in the first form.',
          'Every extra question also puts off some genuine people. Add one only if you will use the answer.',
          'Mark job seekers, sellers and wrong numbers separately; do not count them as health inquiries.',
        ],
        outro: `Use our [landing page guide](${LANDING}) to improve the page, and the [lead form and WhatsApp comparison](${FORMS}) to choose between them.`,
      },
      {
        id: 'ornek-hesap',
        title: 'Can fewer inquiries be better?',
        intro: 'Yes. The figures below are assumptions, not client results. Ad spend is taken as TRY 60,000 in both months.',
        table: {
          head: ['Measure', 'Before the change', 'After the change'],
          rows: [
            ['Unique inquiries', '100', '80'],
            ['Qualified inquiries', '20', '24'],
            ['Qualified share', '20%', '30%'],
            ['Cost per inquiry', 'TRY 600', 'TRY 750'],
            ['Cost per qualified inquiry', 'TRY 3,000', 'TRY 2,500'],
          ],
        },
        outro: `Judged by cost per inquiry, the second month looks worse. In fact, there are more qualified inquiries and each costs less. One month is not proof; the season and the mix of countries matter too. For the cost per patient, see the [patient acquisition cost guide](${COST}).`,
      },
      {
        id: 'haftalik-gorusme',
        title: 'How do the ad and patient teams work together?',
        steps: [
          ['Meet briefly once a week', 'The ad manager, the coordinator and the clinic manager should look at the same list.'],
          ['Read the three most common reasons', 'Keep patient names and health details out of this meeting; totals are enough.'],
          ['Change one thing', 'If you change the ad, the form and the team in one week, you will not know what worked.'],
          ['Name an owner and a date', 'Check the result with the same measure at the next meeting.'],
        ],
      },
    ],
    faq: [
      ['Is someone who asks about price a poor lead?', 'No. Price is a natural part of the decision. Do not give a low score before you understand what the person needs and whether you offer it.'],
      ['Does a longer form improve lead quality?', 'Sometimes. It may reduce irrelevant inquiries but also put off genuine ones. Add one question and watch the number of qualified inquiries, not just the percentage.'],
      ['What is a good qualified lead rate?', 'There is no reliable general figure; country, service and your own definition all change it. Keep the definition fixed and compare with your past months.'],
      ['Can AI score leads?', 'It can pick out details such as language, service and the wish to talk. The reason for a score must be visible and the coordinator must be able to correct it. AI does not decide who is suitable for treatment.'],
      ['Can we send quality data to ad platforms?', 'Do not send treatments, diagnoses or other patient health information. Comparing totals with ad spend in your own report is a safer place to start.'],
    ],
    sources: [
      ['Official Gazette 33475, 29 December 2026: amendment that repealed Annex 2 (Turkish)', 'https://www.resmigazete.gov.tr/eskiler/2026/12/20261229-3.htm'],
      ['Official Gazette 32882, annexes to the regulation (repealed Annex 2, Turkish)', EK2],
      ['Google Analytics: avoid sending personal information', PII],
      ['Turkish data protection law no. 6698, articles 6 and 11', KVKK],
    ],
    related: { title: 'What comes next', text: `Use the [CRM setup guide](${SETUP}) to build stages and tasks, then [measure qualified leads](${MEASURE}) by campaign. For hands-on help, see our [medical tourism CRM](${CRM}) page.` },
    cta: { title: 'Let us find where you lose people', text: 'Bring last month’s inquiry count and the most common reasons for closing. We will discuss what to fix first.', button: 'Request a Consultation' },
  },
};

export const CRM_GUIDES = [SETUP_GUIDE, LEADS_GUIDE];
