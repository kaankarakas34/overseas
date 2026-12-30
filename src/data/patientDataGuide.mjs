// CNT-33: yabancı hasta verisinde KVKK ve GDPR rehberi.
// Konu ayrımı: CRM yetki ayarları /blog/saglik-turizmi-crm-nasil-kurulur, reklam izni /blog/saglik-turizmi-reklam-mevzuati-2026 sayfasınındır.
// Dayanak (30.12.2026'da okundu): 6698 sayılı Kanun madde 6, 7, 9, 10, 11, 12, 13, 16; Kurul kararları 2018/10, 2019/10, 2025/1572;
// Kurum'un özel nitelikli veri rehberi; Kişisel Sağlık Verileri Hakkında Yönetmelik; GDPR madde 3, 9, 27, 33.
// Hukuki inceleme: kullanıcı 30.12.2026'da Irmak Gürer Aksöz'ün metni okuyup onayladığını bildirdi. Metin değişirse yeniden okunmalı.
const PATH = '/blog/saglik-turizminde-kvkk-gdpr';
const CRM = '/blog/saglik-turizmi-crm-nasil-kurulur';
const WHATSAPP = '/blog/saglik-turizmi-whatsapp-otomasyonu';
const REVIEW = '/blog/doktor-hasta-yorumu-paylasabilir-mi';
const PARTNERS = '/saglik-turizmi/araci-kurumlar';
const UK = '/ingiltere-saglik-turizmi-reklamlari';
const RULES = '/blog/saglik-turizmi-reklam-mevzuati-2026';
const LAW = 'https://www.mevzuat.gov.tr/MevzuatMetin/1.5.6698.pdf';
const LAW_EN = 'https://www.kvkk.gov.tr/Icerik/6649/Personal-Data-Protection-Law';
const SPECIAL = 'https://www.kvkk.gov.tr/Icerik/8184/Ozel-Nitelikli-Kisisel-Verilerin-Islenmesine-Iliskin-Rehber';
const MEASURES = 'https://www.kvkk.gov.tr/Icerik/4110/2018-10';
const ABROAD = 'https://www.kvkk.gov.tr/Icerik/2053/Yurtdisina-Aktarim';
const CONTRACT = 'https://www.kvkk.gov.tr/Icerik/8170/Yurt-Disina-Kisisel-Veri-Aktariminda-Kullanilacak-Standart-Sozlesmelerde-Dikkat-Edilmesi-Gereken-Hususlara-Iliskin-Kamuoyu-Duyurusu';
const BREACH = 'https://www.kvkk.gov.tr/Icerik/5362/Veri-Ihlali-Bildirimi';
const REGISTRY = 'https://kvkk.gov.tr/Icerik/8388/KAMUOYU-DUYURUSU';
const HEALTH = 'https://www.resmigazete.gov.tr/eskiler/2019/06/20190621-3.htm';
const gdpr = n => `https://gdpr-info.eu/art-${n}-gdpr/`;

export const PATIENT_DATA_GUIDES = [
  {
    path: PATH,
    tr: {
      path: PATH, guide: true, hasEnglish: true, lang: 'tr', serviceCategory: 'Rehber', updated: '2026-12-30', legalReview: 'Irmak Gürer Aksöz, IGA Law Firm', faqTitle: 'Sık sorulan sorular', sourcesTitle: 'Kaynaklar',
      serviceName: 'Sağlık turizminde KVKK ve GDPR',
      title: 'Sağlık Turizminde KVKK ve GDPR: Hasta Verisi | Overseas',
      description: 'Sağlık turizminde KVKK ve GDPR: hasta onam formu, aydınlatma metni, yurt dışına veri aktarımı, WhatsApp, VERBİS ve veri ihlalinde yapılacaklar.',
      h1: 'Sağlık turizminde KVKK ve GDPR: yabancı hastanın verisi nasıl korunur?',
      lede: 'Yurt dışındaki hasta size daha gelmeden rapor, röntgen ve fotoğraf gönderir. Veri koruma yükümlülüğünüz o ilk mesajla başlar.',
      answer: { title: 'Kısa cevap', text: 'KVKK, Türkiye’deki klinik için hastanın uyruğuna bakmadan uygulanır. Sağlık bilgisi özel nitelikli veridir; işlemek için kanundaki şartlardan biri gerekir. Hizmetinizi Avrupa Birliği’ndeki kişilere sunuyorsanız GDPR da devreye girebilir. İlk iş, hangi veriyi neden istediğinizi ve nereye gönderdiğinizi yazmaktır.' },
      sections: [
        { id: 'hangi-kural', title: 'KVKK mı, GDPR mı uygulanır?', intro: 'İkisi aynı anda uygulanabilir. Belirleyici olan hastanın pasaportu değil, kliniğin yeri ve kime hizmet sunduğudur.',
          table: { head: ['Durum', 'Bakılacak kural'], rows: [
            ['Türkiye’deki klinik, herhangi bir ülkeden hasta', 'KVKK'],
            ['Almanya’ya Almanca sayfa ve reklamla hizmet sunmak', 'KVKK; büyük olasılıkla GDPR da'],
            ['Avrupa’dan bir hastanın sizi kendisinin bulması', 'KVKK; GDPR için hizmeti AB’ye yöneltip yöneltmediğinize bakılır'],
            ['Birleşik Krallık’taki kişilere hizmet sunmak', `KVKK ve UK GDPR; ayrıntı [İngiltere sayfasında](${UK})`],
          ] },
          outro: 'GDPR’ın 3. maddesi, AB’de yerleşik olmayan işletmeyi de kapsar: AB’deki kişilere mal veya hizmet sunuyorsa ya da davranışlarını izliyorsa. Bu durumda 27. madde, istisnalar dışında, AB’de yazılı bir temsilci atanmasını ister.' },
        { id: 'hasta-verisi', title: 'Hangi bilgiyi ne zaman istemelisiniz?', intro: 'İhtiyaç duymadığınız bilgiyi istemeyin. Toplamadığınız veri sızmaz.',
          table: { head: ['Aşama', 'Yeterli olan', 'Henüz istemeyin'], rows: [
            ['Reklam formu', 'Ad, telefon, dil, ilgilendiği hizmet', 'Rapor, fotoğraf, hastalık geçmişi'],
            ['İlk görüşme', 'Randevu saati ve iletişim tercihi', 'Kimlik veya pasaport görüntüsü'],
            ['Hekim değerlendirmesi', 'Hekimin istediği rapor ve görüntüler', 'Değerlendirmeyle ilgisi olmayan tahliller'],
            ['Seyahat ve kabul', 'Kimlik, uçuş ve kayıt için gereken bilgi', 'Transfer firmasına tanı veya tedavi bilgisi'],
          ] },
          outro: 'İlgilenilen tedavinin adı bile kişinin sağlığı hakkında bilgi verebilir. Reklam formundan gelen listeyi de hasta kaydı gibi koruyun.' },
        { id: 'riza', title: 'Hasta onam formu, aydınlatma metni ve açık rıza aynı şey mi?', intro: 'Hayır. Dört belge birbirinin yerine geçmez.',
          table: { head: ['Belge', 'Ne işe yarar?'], rows: [
            ['Aydınlatma metni', 'Kim olduğunuzu, veriyi neden ve nasıl topladığınızı, kime aktardığınızı ve hastanın haklarını anlatır. Onay istemez, bilgi verir.'],
            ['Açık rıza', 'Belirli bir konu için, bilgilendirilmiş ve özgür iradeyle verilen izindir.'],
            ['Tedavi onamı', 'Tıbbi işleme verilen izindir. Veri izni yerine geçmez.'],
            ['Tanıtım izni', `Fotoğraf veya yorumun yayımlanması içindir. İzin tek başına yetmez; [hasta yorumu ve görsel kurallarına](${REVIEW}) da bakın.`],
          ] },
          outro: 'Kanunun 6. maddesi, sır saklama yükümlülüğü altındaki kişilerin tanı ve tedavi için gereken veriyi açık rıza olmadan işlemesine izin verir. Kurum’un rehberine göre başka bir şart varken ayrıca açık rıza almak hukuka aykırı olabilir. Yani her hastaya her şey için rıza imzalatmak doğru çözüm değildir. Aracı kuruluşun hangi şarta dayanacağını hukukçunuzla ayrıca belirleyin.' },
        { id: 'aydinlatma', title: 'Hasta aydınlatma metninde ne yazmalı?',
          bullets: ['Kliniğin veya şirketin unvanı ve varsa temsilcisi', 'Verinin hangi amaçla işleneceği', 'Kime ve neden aktarılacağı: hastane, aracı kuruluş, tercüman, yazılım sağlayıcısı', 'Verinin nasıl toplandığı ve hukuki sebebi', 'Hastanın kanunun 11. maddesindeki hakları ve başvuru yolu'],
          outro: 'Metni hastanın anladığı dilde hazırlayın ve formun yanında, veri alınırken gösterin. GDPR kapsamındaysanız bu metin tek başına yetmeyebilir; onun ek bilgi başlıkları vardır.' },
        { id: 'yurt-disi', title: 'Hasta verisi yurt dışına nasıl aktarılır?', intro: 'Sunucusu yurt dışında olan CRM, e-posta, bulut klasörü veya mesaj aracı da aktarım anlamına gelebilir. Kanunun 9. maddesi üç basamak sayar.',
          steps: [['Yeterlilik kararı', 'Kurul o ülke için yeterlilik kararı verdiyse, veri işleme şartlarından biriyle aktarım yapılabilir. Güncel durumu Kurum’un sitesinden kontrol edin.'], ['Uygun güvence', 'Karar yoksa çoğu özel şirket için pratik yol standart sözleşmedir. Kurul’un ilan ettiği metin değiştirilmeden kullanılır ve imzadan sonra beş iş günü içinde Kurum’a bildirilir.'], ['Arızi durum', 'İkisi de yoksa kanun, süreklilik taşımayan aktarımlar için sınırlı haller sayar. Riskler anlatılarak alınan açık rıza bunlardan biridir. Her gün kullanılan bir CRM bu kapıya dayandırılmaz.']],
          outro: 'Yazılım almadan önce üç soru sorun: Sunucu hangi ülkede? Alt yükleniciler kim? Standart sözleşmeyi imzalıyor musunuz?' },
        { id: 'whatsapp', title: 'WhatsApp’tan gelen rapor ve fotoğraf ne olacak?',
          items: [['Kendiniz istemeyin', 'Belge için güvenli bir yükleme bağlantısı veya kliniğin belirlediği başka bir kanal verin.'], ['Yine de gelirse', 'Dosyayı hasta kaydına taşıyın, telefondan ve sohbetten silin.'], ['Kişisel telefon', 'Çalışanın kendi numarasıyla hasta yazışması yapmayın. Çalışan ayrılınca veri de onunla gider.'], ['E-posta', 'Kurul, özel nitelikli verinin e-postayla gönderilmesinde şifreli kurumsal e-posta veya KEP ister.'], ['Grup sohbeti', 'Otel, şoför ve tercümanın olduğu gruba tıbbi bilgi yazmayın.']],
          outro: `Mesajlaşma düzenini [WhatsApp rehberinde](${WHATSAPP}) anlattık.` },
        { id: 'araci', title: 'Klinik, aracı kuruluş ve ajans arasında kim sorumlu?', intro: 'Verinin neden ve nasıl işleneceğine karar veren taraf veri sorumlusudur. Onun adına çalışan taraf veri işleyendir.',
          table: { head: ['Taraf', 'Genellikle', 'Yazılı olması gereken'], rows: [
            ['Klinik veya hastane', 'Veri sorumlusu', 'Aydınlatma, erişim listesi, saklama süresi'],
            ['Aracı kuruluş', 'Çoğu zaman kendi adına veri sorumlusu', 'Hastadan ne aldığı, kliniğe ne aktardığı'],
            ['Reklam ajansı', 'Klinik adına çalışıyorsa veri işleyen', 'Hangi panele erişir, iş bitince neyi siler'],
            ['Yazılım sağlayıcısı', 'Veri işleyen', 'Sunucu yeri, alt yüklenici, silme'],
          ] },
          outro: `Rolü sözleşmedeki ad değil, yapılan iş belirler. Kanunun 12. maddesine göre veri sorumlusu, güvenlik önlemlerinden veri işleyenle birlikte sorumludur. İş bölümünün geri kalanı [aracı kurumlar](${PARTNERS}) rehberinde.` },
        { id: 'guvenlik', title: 'Sağlık verisi için hangi önlemler zorunlu?', intro: 'Kurul, özel nitelikli veri işleyenler için asgari önlemleri 2018/10 sayılı kararında saydı. Kliniği en çok ilgilendirenler:',
          bullets: ['Bu verilere özel yazılı bir güvenlik politikası', 'Çalışana düzenli eğitim ve gizlilik sözleşmesi', 'Kimin neyi göreceğini gösteren yetki listesi ve düzenli kontrolü', 'Ayrılan çalışanın yetkisinin hemen kapatılması', 'Verinin şifreli saklanması ve erişim kayıtlarının tutulması', 'Uzaktan erişimde en az iki aşamalı doğrulama'],
          outro: `Bu listenin CRM’deki karşılığı [CRM kurulum rehberinde](${CRM}).` },
        { id: 'verbis', title: 'Klinik VERBİS’e kaydolmak zorunda mı?', intro: 'Veri Sorumluları Sicili’ne (VERBİS) kayıt ana kuraldır. Küçük işletmeler için Kurul’un belirlediği istisnalar var.',
          table: { head: ['Ana faaliyeti', 'Kayıt istisnası için iki şart birlikte'], rows: [
            ['Özel nitelikli veri işlemek (sağlık hizmeti gibi)', 'Yıllık çalışan 10’dan az ve yıllık mali bilanço 10 milyon TL’den az'],
            ['Özel nitelikli veri işlemek değil', 'Yıllık çalışan 50’den az ve yıllık mali bilanço 100 milyon TL’den az'],
          ] },
          outro: 'İstisna yalnız kayıt içindir. Aydınlatma, güvenlik ve ihlal bildirimi yükümlülükleri küçük muayenehane için de geçerlidir. Bu tutarlar değişebilir; kayıttan önce Kurum’un duyurularına bakın.' },
        { id: 'ihlal', title: 'Hasta verisi sızarsa ne yapılır?',
          steps: [['Durdurun', 'Erişimi kapatın, parolaları değiştirin, ne olduğunu yazın.'], ['72 saat içinde bildirin', 'Öğrendiğiniz andan itibaren en geç 72 saat içinde Kurul’a ihlal formunu gönderin. Bilgi eksikse aşamalı tamamlanabilir.'], ['Hastaya haber verin', 'Etkilenen kişileri belirledikten sonra makul olan en kısa sürede bilgilendirin.'], ['GDPR’ı ayrıca kontrol edin', 'GDPR da yetkili kuruma 72 saatlik bildirim süresi öngörür. İki bildirim birbirinin yerine geçmez.'], ['Kaydedin', 'Olayın etkisini ve aldığınız önlemi yazılı saklayın.']] },
        { id: 'baslangic', title: 'Bu hafta nereden başlamalı?',
          steps: [['Veri listesini çıkarın', 'Form, WhatsApp, e-posta, CRM ve ortak klasörlerde hangi hasta bilgisi var?'], ['Gereksizi silin', 'İşleme sebebi kalmayan veriyi silin; önce sağlık mevzuatındaki saklama sürelerini kontrol edin.'], ['Erişimi daraltın', 'Tıbbi belgeyi yalnız tedavide görevli kişiler görsün.'], ['Yurt dışı araçları işaretleyin', 'Her biri için sunucu ülkesini ve sözleşme durumunu yazın.'], ['Metinleri yenileyin', 'Aydınlatma metnini hedef dillerinize çevirin ve formun yanına koyun.']] },
      ],
      faq: [['Yabancı hasta için KVKK uygulanır mı?', 'Evet. KVKK kişinin uyruğuna göre ayrım yapmaz. Türkiye’deki kliniğin işlediği yabancı hasta verisi de kapsamdadır.'], ['KVKK hasta onam formu her hastadan alınmalı mı?', 'Aydınlatma her hastaya yapılır. Açık rıza ise yalnız başka bir hukuki şart bulunmadığında gerekir. Tıbbi işlem onamı ayrı bir belgedir.'], ['Hasta verisinin silinmesini isterse ne yapmalıyız?', 'Başvuruyu en geç 30 gün içinde sonuçlandırın. Sağlık kaydını saklama yükümlülüğünüz sürüyorsa bunu gerekçesiyle açıklayın; tanıtım listesi gibi gerekli olmayan kaydı silin.'], ['Hasta verisi yurt dışındaki CRM’de tutulabilir mi?', 'Kanunun 9. maddesindeki yollardan biri sağlanırsa evet. Yeterlilik kararı yoksa en sık kullanılan yol, Kurum’a bildirilen standart sözleşmedir.'], ['Otele ve transfer firmasına hangi bilgi verilebilir?', 'Rezervasyon için gereken ad, tarih ve iletişim bilgisi yeterlidir. Tanı veya tedavi bilgisi paylaşmayın.'], ['Muayenehane de KVKK’ya uymak zorunda mı?', 'Evet. Küçük olmak VERBİS kaydından muaf tutabilir, kanunun kendisinden tutmaz.']],
      sources: [['6698 sayılı Kişisel Verilerin Korunması Kanunu (PDF)', LAW], ['Kurum: Özel Nitelikli Kişisel Verilerin İşlenmesine İlişkin Rehber', SPECIAL], ['Kurul kararı 2018/10: özel nitelikli veride yeterli önlemler', MEASURES], ['Kurum: yurt dışına aktarım', ABROAD], ['Kurum: standart sözleşmede dikkat edilecekler', CONTRACT], ['Kurum: veri ihlali bildirimi ve 72 saat kararı', BREACH], ['Kurum duyurusu: 2025/1572 sayılı VERBİS istisnası kararı', REGISTRY], ['Resmî Gazete 30808: Kişisel Sağlık Verileri Hakkında Yönetmelik', HEALTH], ['GDPR madde 3: kapsam (İngilizce)', gdpr(3)], ['GDPR madde 27: AB temsilcisi (İngilizce)', gdpr(27)], ['GDPR madde 33: ihlal bildirimi (İngilizce)', gdpr(33)]],
      related: { title: 'Hukuki destek', text: `Overseas hukuki konularda IGA Law Firm’den, Irmak Gürer Aksöz’den destek alır. Bu rehber genel bilgidir; kliniğinize özel hukuki görüş yerine geçmez. Reklam tarafındaki kurallar için [sağlık turizmi reklam mevzuatı](${RULES}) yazısına bakın.` },
      cta: { title: 'Başvuru yolunuzu birlikte inceleyelim', text: 'Reklam formundan CRM’e kadar hangi bilgiyi nerede topladığınızı çıkaralım. Gereksiz alanları birlikte azaltalım.', button: 'Görüşme Talep Edin' },
    },
    en: {
      path: PATH, guide: true, lang: 'en', serviceCategory: 'Guide', updated: '2026-12-30', legalReview: 'Irmak Gürer Aksöz, IGA Law Firm (Turkish text)', faqTitle: 'Frequently asked questions', sourcesTitle: 'Sources',
      serviceName: 'Patient data in health tourism',
      title: 'KVKK and GDPR in Health Tourism: Patient Data | Overseas',
      description: 'Patient data in health tourism under Turkish law (KVKK) and the GDPR: consent, privacy notices, transfers abroad, WhatsApp, registration and breaches.',
      h1: 'KVKK and GDPR in health tourism: how do you protect a foreign patient’s data?',
      lede: 'Patients abroad send reports, X-rays and photos before they ever visit. Your data protection duties begin with that first message.',
      answer: { title: 'Short answer', text: 'KVKK, Turkey’s data protection law, applies to a clinic in Turkey whatever the patient’s nationality. Health information is special category data, so you need one of the legal conditions to process it. If you offer your services to people in the European Union, the GDPR may apply too. Start by writing down what you ask for, why, and where it goes.' },
      sections: [
        { id: 'hangi-kural', title: 'Does KVKK or the GDPR apply?', intro: 'Both can apply at once. What matters is where the clinic is and whom it offers services to, not the patient’s passport.',
          table: { head: ['Situation', 'Rules to check'], rows: [
            ['A clinic in Turkey, patients from any country', 'KVKK'],
            ['Offering services to Germany with German pages and ads', 'KVKK, and very likely the GDPR'],
            ['A patient in Europe finds you on their own', 'KVKK; for the GDPR, check whether you direct your services at the EU'],
            ['Offering services to people in the United Kingdom', `KVKK and the UK GDPR; see our [UK page](${UK})`],
          ] },
          outro: 'Article 3 of the GDPR also covers businesses outside the EU that offer goods or services to people in the EU, or monitor their behaviour. Article 27 then requires a written representative in the EU, with some exceptions.' },
        { id: 'hasta-verisi', title: 'What should you ask for, and when?', intro: 'Do not ask for information you do not need. Data you never collected cannot leak.',
          table: { head: ['Stage', 'Enough', 'Not yet'], rows: [
            ['Ad form', 'Name, phone, language, service of interest', 'Reports, photos, medical history'],
            ['First call', 'Appointment time and contact preference', 'A copy of an ID or passport'],
            ['Medical review', 'The reports and images the doctor asks for', 'Tests unrelated to the review'],
            ['Travel and admission', 'Details needed for ID, flight and registration', 'Diagnosis or treatment details for the transfer company'],
          ] },
          outro: 'Even the name of a treatment can say something about a person’s health. Protect the list from your ad form as you would a patient record.' },
        { id: 'riza', title: 'Are a consent form, a privacy notice and explicit consent the same?', intro: 'No. These four documents do not replace one another.',
          table: { head: ['Document', 'What it does'], rows: [
            ['Privacy notice', 'Says who you are, why and how you collect data, who receives it and what rights the patient has. It informs; it does not ask for approval.'],
            ['Explicit consent', 'Permission for a specific matter, informed and freely given.'],
            ['Treatment consent', 'Permission for the medical procedure. It does not cover data.'],
            ['Promotional consent', `For publishing a photo or review. Consent alone is not enough; see the rules on [patient reviews and images](${REVIEW}).`],
          ] },
          outro: 'Article 6 of the law lets people under a duty of confidentiality process the data needed for diagnosis and treatment without explicit consent. According to the authority’s guide, asking for explicit consent when another condition already applies may be unlawful. Having every patient sign consent for everything is therefore not the answer. Settle with your lawyer which condition a facilitator can rely on.' },
        { id: 'aydinlatma', title: 'What goes into a patient privacy notice?',
          bullets: ['The name of the clinic or company and any representative', 'The purposes of processing', 'Who receives the data and why: hospital, facilitator, interpreter, software provider', 'How the data is collected and the legal ground', 'The patient’s rights under Article 11 and how to use them'],
          outro: 'Write it in a language the patient understands and show it next to the form, when you collect the data. If the GDPR applies, this list may not be enough, because the GDPR asks for further details.' },
        { id: 'yurt-disi', title: 'How can patient data be transferred abroad?', intro: 'A CRM, mailbox, cloud folder or messaging tool with servers abroad can also count as a transfer. Article 9 of the law sets out three steps.',
          steps: [['Adequacy decision', 'If the board has issued one for that country, you can transfer data under one of the processing conditions. Check the current position on the authority’s website.'], ['Appropriate safeguard', 'Without a decision, the practical route for most private companies is the standard contract. Use the board’s text unchanged and notify the authority within five working days of signing.'], ['Occasional cases', 'If neither is available, the law lists limited cases for transfers that are not continuous. Explicit consent given after the risks are explained is one of them. A CRM you use every day does not fit here.']],
          outro: 'Ask three questions before you buy software. In which country is the server? Who are the subcontractors? Will you sign the standard contract?' },
        { id: 'whatsapp', title: 'What about reports and photos sent on WhatsApp?',
          items: [['Do not ask for them there', 'Offer a secure upload link or another channel chosen by the clinic.'], ['If they arrive anyway', 'Move the file to the patient record, then delete it from the phone and the chat.'], ['Personal phones', 'Staff should not message patients from their own number. When they leave, the data leaves with them.'], ['Email', 'For special category data the board requires encrypted corporate email or registered electronic mail (KEP).'], ['Group chats', 'Keep medical details out of groups that include the hotel, driver or interpreter.']],
          outro: `Our [WhatsApp guide](${WHATSAPP}) covers how to organise messaging.` },
        { id: 'araci', title: 'Who is responsible: clinic, facilitator or agency?', intro: 'The party that decides why and how data is processed is the controller. A party working on its behalf is the processor.',
          table: { head: ['Party', 'Usually', 'Put in writing'], rows: [
            ['Clinic or hospital', 'Controller', 'Privacy notice, access list, retention period'],
            ['Facilitator', 'Often a controller in its own right', 'What it collects and what it passes to the clinic'],
            ['Advertising agency', 'Processor when it works for the clinic', 'Which accounts it can open and what it deletes at the end'],
            ['Software provider', 'Processor', 'Server location, subcontractors, deletion'],
          ] },
          outro: `The role follows from the actual work, not the label in the contract. Under Article 12 the controller shares responsibility for security measures with the processor. See [health tourism facilitators](${PARTNERS}) for the rest of the split.` },
        { id: 'guvenlik', title: 'Which measures are mandatory for health data?', intro: 'The board listed minimum measures for special category data in decision 2018/10. These matter most to clinics:',
          bullets: ['A written security policy for this data', 'Regular staff training and confidentiality agreements', 'A list of who can see what, checked regularly', 'Closing access at once when someone leaves', 'Encrypted storage and access logs', 'At least two-step verification for remote access'],
          outro: `Our [CRM set-up guide](${CRM}) shows how this looks in a CRM.` },
        { id: 'verbis', title: 'Does a clinic have to register with VERBIS?', intro: 'Registration in the data controllers’ registry (VERBIS) is the general rule. The board has set exemptions for small businesses.',
          table: { head: ['Main activity', 'Exempt when both conditions are met'], rows: [
            ['Processing special category data, such as healthcare', 'Fewer than 10 employees a year and an annual balance sheet below TRY 10 million'],
            ['Not processing special category data', 'Fewer than 50 employees a year and an annual balance sheet below TRY 100 million'],
          ] },
          outro: 'The exemption covers registration only. Privacy notices, security and breach notification still apply to a small practice. The amounts can change, so check the authority’s announcements first.' },
        { id: 'ihlal', title: 'What if patient data leaks?',
          steps: [['Stop it', 'Close access, change passwords and write down what happened.'], ['Notify within 72 hours', 'Send the breach form to the board no later than 72 hours after you learn of it. Missing details can follow in stages.'], ['Tell the patients', 'Once you know who is affected, inform them as soon as reasonably possible.'], ['Check the GDPR separately', 'The GDPR also sets a 72-hour limit for notifying the competent authority. One notification does not replace the other.'], ['Keep a record', 'Document the effects and the measures you took.']] },
        { id: 'baslangic', title: 'Where should you start this week?',
          steps: [['List your data', 'Which patient details sit in forms, WhatsApp, email, the CRM and shared folders?'], ['Delete what you do not need', 'Remove data you no longer have a reason to process, after checking the retention periods in health law.'], ['Narrow access', 'Only people involved in treatment should see medical documents.'], ['Mark the tools hosted abroad', 'Note the server country and contract status for each.'], ['Update your notices', 'Translate the privacy notice into your target languages and place it next to the form.']] },
      ],
      faq: [['Does KVKK apply to foreign patients?', 'Yes. The law does not distinguish by nationality. It covers foreign patients’ data processed by a clinic in Turkey.'], ['Does every patient have to sign a data consent form?', 'Every patient must be informed. Explicit consent is needed only when no other legal condition applies. Consent to a medical procedure is a separate document.'], ['What if a patient asks us to delete their data?', 'Answer within 30 days at the latest. If you must still keep the health record, explain why. Delete records you do not need, such as a marketing list.'], ['Can patient data be kept in a CRM hosted abroad?', 'Yes, if one of the routes in Article 9 is in place. Without an adequacy decision, the usual route is the standard contract notified to the authority.'], ['What can we share with the hotel and transfer company?', 'The name, dates and contact details needed for the booking. Do not share diagnosis or treatment details.'], ['Does a small practice have to comply?', 'Yes. Being small may exempt it from VERBIS registration, but not from the law itself.']],
      sources: [['Turkish Personal Data Protection Law no. 6698 (in English)', LAW_EN], ['Data protection authority: guide on special category data (Turkish)', SPECIAL], ['Board decision 2018/10: measures for special category data (Turkish)', MEASURES], ['Data protection authority: transfers abroad (Turkish)', ABROAD], ['Data protection authority: notes on standard contracts (Turkish)', CONTRACT], ['Data protection authority: breach notification and the 72-hour decision (Turkish)', BREACH], ['Announcement on decision 2025/1572: VERBIS exemption (Turkish)', REGISTRY], ['Official Gazette 30808: regulation on personal health data (Turkish)', HEALTH], ['GDPR Article 3: territorial scope', gdpr(3)], ['GDPR Article 27: EU representatives', gdpr(27)], ['GDPR Article 33: breach notification', gdpr(33)]],
      related: { title: 'Legal support', text: `Overseas receives legal support from Irmak Gürer Aksöz at IGA Law Firm. This guide is general information and does not replace legal advice for your clinic. For the advertising side, see [health tourism advertising rules](${RULES}).` },
      cta: { title: 'Let us review your inquiry path together', text: 'We can map what you collect and where, from the ad form to the CRM, and cut the fields you do not need.', button: 'Request a Consultation' },
    },
  },
];
