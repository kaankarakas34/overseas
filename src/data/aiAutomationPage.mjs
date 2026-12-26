// /hizmetler/yapay-zeka-otomasyon sayfasının Türkçe ve İngilizce gövde metni (ServiceSections.tsx ve scripts/prerender.js).
// Dayanaklar: AB Yapay Zekâ Yasası madde 50 ve WhatsApp Business Mesajlaşma Politikası; 24.12.2026'da okundu.
// Sınır: hasta iletişimindeki otomasyon. Başvuru aşamaları CRM sayfasında, yapay zekâ aramalarında görünürlük GEO sayfasındadır.

export const AI_AUTOMATION_TR = {
  cta: 'Hangi işin otomatikleşeceğini birlikte seçelim',
  sections: [
    {
      id: 'hangi-isler',
      kicker: 'Kapsam',
      title: 'Sağlık turizmi yapay zekâ otomasyonu hangi işleri destekler?',
      image: 'ai_automation_ecosystem',
      alt: 'Sesli asistan, sohbet botu ve e-posta otomasyonunun CRM’e bağlandığı örnek iş akışı',
      text: [
        'Sağlık turizmi yapay zekâ otomasyonu, hasta iletişimindeki tekrar eden işleri üstlenir: gelen soruyu karşılamak, eksik bilgiyi istemek, doğru kişiye yönlendirmek ve takip zamanını hatırlatmak. Tıbbi değerlendirme ve fiyat kararı insanda kalır.',
        'En çok, başvurunun gece veya farklı bir dilde geldiği ekiplerde işe yarar. Günde birkaç başvuru alan bir klinikte ise düzenli bir takip listesi yeterli olabilir.',
      ],
    },
    {
      id: 'chatbot-mu-cagri-mi',
      kicker: 'Doğru araç',
      title: 'Chatbot mu, AI Call Agent mı?',
      image: 'ai_call_agent_mockup',
      alt: 'Çok dilli yapay zekâ sesli asistanını ses dalgalarıyla anlatan illüstrasyon',
      text: ['Sağlık turizmi chatbot çözümü yazılı mesajları, AI Call Agent ise telefon görüşmelerini karşılar. Hastalarınız size daha çok nereden ulaşıyorsa oradan başlanır. Kurmadan önce sorulacakları [sağlık turizminde chatbot](/blog/saglik-turizminde-chatbot) yazısında topladık.'],
      table: {
        head: ['Araç', 'Uygun olduğu iş', 'Zorlandığı yer'],
        rows: [
          ['Web sitesi chatbotu', 'Sık sorulan sorular ve iletişim bilgisi almak', 'Uzun ve kişisel sorular'],
          ['WhatsApp otomasyonu', 'İlk karşılama ve belge hatırlatma', 'İzin ve 24 saat kuralı dışındaki mesajlar'],
          ['AI Call Agent', 'Mesai dışı çağrıyı karşılamak, geri arama talebi almak', 'Gürültü, aksan ve duygusal görüşmeler'],
          ['E-posta taslağı', 'Yanıt taslağı ve konuya göre ayırma', 'Onaysız gönderim'],
        ],
      },
    },
    {
      id: 'insana-devir',
      kicker: 'Sınır',
      title: 'Yapay zekâ ne zaman insana devretmeli?',
      text: ['Bu kural listesini yayından önce kurumunuzla birlikte yazarız. Emin olunmayan her durumda görüşme insana geçer.'],
      table: {
        head: ['Durum', 'Yapay zekâ', 'İnsan'],
        rows: [
          ['Hasta belirti veya acil durum anlatıyor', 'Tıbbi yorum yapmaz, görüşmeyi hemen devreder', 'Kurumun acil durum kuralını uygular'],
          ['Tedaviye uygun olup olmadığını soruyor', 'Değerlendirmeyi hekimin yapacağını söyler', 'Hekim karar verir'],
          ['Fiyat veya indirim istiyor', 'Onaylı genel bilgiyi verir', 'Kişiye özel teklifi hazırlar'],
          ['Şikâyet ediyor', 'Kaydı açar', 'Hastayı arar'],
          ['İnsanla görüşmek istiyor', 'Oyalamadan aktarır', 'Görüşmeyi sürdürür'],
        ],
      },
    },
    {
      id: 'acik-bilgi',
      kicker: 'Kurallar',
      title: 'Hasta yapay zekâyla konuştuğunu bilmeli mi?',
      image: 'hero_health_tech',
      alt: 'Hekim ve sağlık turizmi ekibi, dijital dünya haritası üzerinde hedef ülkeleri inceliyor',
      text: [
        'Evet. Avrupa Birliği Yapay Zekâ Yasası’nın 50. maddesi, insanlarla doğrudan konuşan sistemlerin kişiyi bu konuda bilgilendirecek şekilde tasarlanmasını ister. AB dışında da aynı açıklığı öneririz: ilk mesajda veya çağrının başında kısa bir cümle yeter.',
        'WhatsApp da otomatik yanıt kullanan işletmelerden, kişinin insana kolayca ulaşabileceği bir yol sunmasını ister; kuralların tamamı [WhatsApp otomasyonu rehberinde](/blog/saglik-turizmi-whatsapp-otomasyonu). Çağrı kaydı ve sağlık bilgisi için ayrıca izin ve hukuki dayanak gerekir; bunu hedef ülkeye göre hukuk danışmanınızla netleştiririz.',
      ],
      sources: [
        ['Avrupa Komisyonu: Yapay Zekâ Yasası, madde 50 (İngilizce)', 'https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50'],
        ['WhatsApp Business Mesajlaşma Politikası (İngilizce)', 'https://whatsappbusiness.com/policy/'],
      ],
    },
    {
      id: 'kurulum',
      kicker: 'Kurulum',
      title: 'Sağlık turizmi otomasyon kurulumu nasıl ilerler?',
      image: 'crm_software_dashboard',
      alt: 'Uluslararası hasta sürecini, konuşma özetlerini ve otomatik takibi gösteren örnek CRM ekranı',
      text: ['Tek bir işle başlarız. CRM entegrasyonu baştan kurulur, çünkü kaydedilmeyen konuşma ekibin işini azaltmaz. Kayıt düzeni yoksa önce [sağlık turizmi CRM yazılımı](/hizmetler/saglik-turizmi-crm-yazilimi) tarafını kurarız.'],
      steps: [
        ['Bilgiyi toplarız', 'Onaylı cevapları, konuşulacak dilleri ve yasak konuları yazarız. Yapay zekâ yalnız bu onaylı bilgiyle konuşacak şekilde kurulur.'],
        ['Kapalı deneme yaparız', 'Ekibiniz zor sorular sorar. Yanlış veya eksik cevapları düzeltmeden sistemi hastaya açmayız.'],
        ['Sınırlı açar, izleriz', 'Önce tek kanal ve tek dilde kullanırız. Konuşmaları düzenli okur, sonra kapsamı genişletiriz.'],
      ],
    },
    {
      id: 'olcum',
      kicker: 'Ölçüm',
      title: 'Otomasyonun işe yaradığı nasıl anlaşılır?',
      image: 'crm_ai_dashboard',
      alt: 'Ülkelere göre başvuruları, aday hunisini ve kanal dağılımını gösteren örnek sağlık turizmi CRM paneli',
      text: ['Kaç mesaja cevap verildiği tek başına başarı göstermez. Hızlı ama yanlış cevap hastayı uzaklaştırır.'],
      table: {
        head: ['Ne ölçülür?', 'Nasıl bakılır?', 'Kötüleşirse'],
        rows: [
          ['Doğru cevap', 'Rastgele seçilen konuşmalar insan tarafından okunur', 'Onaylı bilgi düzeltilir'],
          ['İnsana devir', 'Zamanında devredilen ve geç kalan görüşmeler', 'Devir kuralı genişletilir'],
          ['İnsan yanıt süresi', 'Devirden sonra ilk insan yanıtına kadar geçen süre', 'Nöbet düzeni değiştirilir'],
          ['Yarıda kalan görüşme', 'Hastanın bıraktığı adım', 'Soru sayısı azaltılır'],
        ],
      },
    },
  ],
};

export const AI_AUTOMATION_EN = {
  cta: 'Choose the first task to automate with us',
  sections: [
    {
      id: 'hangi-isler',
      kicker: 'Scope',
      title: 'Which tasks can AI automation support in medical tourism?',
      image: 'ai_automation_ecosystem',
      text: [
        'AI automation takes over repetitive parts of patient communication: receiving a question, asking for missing details, routing to the right person and reminding the team to follow up. Medical assessment and pricing decisions stay with people.',
        'It helps most when inquiries arrive at night or in other languages. A clinic with a few inquiries a day may only need a well-kept follow-up list.',
      ],
    },
    {
      id: 'chatbot-mu-cagri-mi',
      kicker: 'The right tool',
      title: 'A chatbot or an AI call agent?',
      image: 'ai_call_agent_mockup',
      text: ['A chatbot handles written messages, while an AI call agent handles phone calls. We start with the channel your patients use most.'],
      table: {
        head: ['Tool', 'Suitable for', 'Where it struggles'],
        rows: [
          ['Website chatbot', 'Common questions and collecting contact details', 'Long and personal questions'],
          ['WhatsApp automation', 'First reply and document reminders', 'Messages outside the permission and 24-hour rules'],
          ['AI call agent', 'Answering after hours and taking call-back requests', 'Noise, accents and emotional calls'],
          ['Email drafts', 'Drafting replies and sorting by topic', 'Sending without approval'],
        ],
      },
    },
    {
      id: 'insana-devir',
      kicker: 'Limits',
      title: 'When should AI hand over to a person?',
      text: ['We write these rules with your team before launch. Whenever the system is unsure, the conversation goes to a person.'],
      table: {
        head: ['Situation', 'AI', 'Person'],
        rows: [
          ['The patient describes symptoms or an emergency', 'Gives no medical opinion and hands over at once', 'Follows the clinic’s emergency procedure'],
          ['The patient asks if a treatment suits them', 'Explains that a physician will assess this', 'The physician decides'],
          ['The patient asks for a price or discount', 'Shares approved general information', 'Prepares the personal quote'],
          ['The patient complains', 'Opens a record', 'Calls the patient'],
          ['The patient wants to speak to a person', 'Transfers without delay', 'Continues the conversation'],
        ],
      },
    },
    {
      id: 'acik-bilgi',
      kicker: 'Rules',
      title: 'Should patients know they are talking to AI?',
      image: 'hero_health_tech',
      text: [
        'Yes. Article 50 of the EU AI Act requires systems that interact directly with people to be designed so that they know they are dealing with AI. We recommend the same openness outside the EU: one short sentence in the first message or at the start of the call is enough.',
        'WhatsApp also asks businesses using automated replies to offer a clear way to reach a person; our [WhatsApp automation guide](/blog/saglik-turizmi-whatsapp-otomasyonu) covers the rules. Call recording and health information need permission and a legal basis as well, which we clarify with your legal adviser for each target country.',
      ],
      sources: [
        ['European Commission: AI Act, Article 50', 'https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50'],
        ['WhatsApp Business Messaging Policy', 'https://whatsappbusiness.com/policy/'],
      ],
    },
    {
      id: 'kurulum',
      kicker: 'Setup',
      title: 'How is the automation set up?',
      image: 'crm_software_dashboard',
      text: ['We begin with one task. The CRM connection comes first, because a conversation nobody records does not save the team any work. If there is no record system yet, we start with the [medical tourism CRM](/hizmetler/saglik-turizmi-crm-yazilimi).'],
      steps: [
        ['Collect the information', 'We write down approved answers, languages and forbidden topics. The AI is set up to speak only from this approved information.'],
        ['Test in private', 'Your team asks difficult questions. We do not open the system to patients until wrong or missing answers are fixed.'],
        ['Open gradually and watch', 'We start with one channel and one language, read conversations regularly and then widen the scope.'],
      ],
    },
    {
      id: 'olcum',
      kicker: 'Measurement',
      title: 'How do you know the automation works?',
      image: 'crm_ai_dashboard',
      text: ['The number of answered messages does not show success on its own. A fast but wrong answer drives patients away.'],
      table: {
        head: ['What is measured?', 'How is it checked?', 'If it gets worse'],
        rows: [
          ['Correct answers', 'A person reads randomly chosen conversations', 'Correct the approved information'],
          ['Handover', 'Conversations handed over on time or too late', 'Widen the handover rule'],
          ['Human reply time', 'Time from handover to the first human reply', 'Change the on-call schedule'],
          ['Abandoned conversations', 'The step where the patient left', 'Ask fewer questions'],
        ],
      },
    },
  ],
};
