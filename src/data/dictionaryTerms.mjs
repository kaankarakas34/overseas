// MONEY-05: /sozluk sayfasının terimleri, iki dilde. DictionaryPage.tsx ve scripts/prerender.js buradan okur.
// slug sayfa içi adrestir (#cpl); başka sayfalar bağlantı verebileceği için değiştirilmez.
// Sayılı örnekler hesabı göstermek içindir; müşteri sonucu değildir ve metinde "örnek" diye belirtilir.
// Dayanaklar 27.12.2026'da okundu: DICTIONARY_SOURCES.

export const DICTIONARY_CATEGORIES = {
  strateji: ['Strateji ve Pazarlama', 'Strategy and Marketing'],
  metrik: ['Ölçüm ve Maliyet', 'Measurement and Cost'],
  teknoloji: ['CRM ve Teknoloji', 'CRM and Technology'],
  arama: ['SEO ve Yapay Zekâ', 'SEO and AI'],
  kural: ['Kurum ve Kural', 'Organisations and Rules'],
};

const term = (slug, category, tr, en, related, link) => ({ slug, category, tr, en, related, link });

export const DICTIONARY_TERMS = [
  term('saglik-turizmi-pazarlamasi', 'strateji', {
    name: 'Sağlık Turizmi Pazarlaması',
    answer: 'Klinik, hastane ve yetkili aracı kuruluşun yurt dışındaki hasta adaylarına ulaşmak için yaptığı tanıtım çalışmasıdır. Reklam, SEO, web sitesi, sosyal medya ve başvuru takibini kapsar.',
    why: 'Hasta başka bir ülkede tedavi olmaya karar verirken güven arar. Kendi dilinde açık bilgi bulamazsa başvurmaz.',
    how: 'Hedef ülke, dil ve branş seçilir. Kanallar buna göre kurulur ve sonuç, tedaviye gelen hasta sayısıyla izlenir.',
  }, {
    name: 'Medical Tourism Marketing',
    answer: 'The promotion a clinic, hospital or authorised facilitator does to reach patients abroad. It covers advertising, SEO, the website, social media and enquiry follow-up.',
    why: 'People deciding on treatment in another country look for trust. If they cannot find clear information in their own language, they do not get in touch.',
    how: 'You choose the target country, language and specialty, set up channels around them and judge the result by the number of patients who come for treatment.',
  }, ['uluslararasi-hasta-kazanimi', 'hasta-yolculugu', 'medikal-seo'], ['/', 'Sağlık turizmi reklam ajansı', 'Health tourism advertising agency']),

  term('uluslararasi-hasta-kazanimi', 'strateji', {
    name: 'Uluslararası Hasta Kazanımı',
    answer: 'Yurt dışındaki kişinin kliniği ilk görmesinden tedaviye gelmesine kadar geçen adımların planlanmasıdır: tanıtım, ilk yanıt, ön değerlendirme, teklif, seyahat ve takip.',
    why: 'Form veya mesaj toplamak hasta kazanmak değildir. Geç yanıt verilen ya da kendi dilinde konuşulmayan kişi çoğu zaman kaybolur.',
    how: 'Her aşamadaki kişi sayısı CRM’den okunur. En çok kaybın olduğu aşama önce düzeltilir.',
  }, {
    name: 'International Patient Acquisition',
    answer: 'Planning every step from the moment someone abroad first sees the clinic to the day they arrive for treatment: promotion, first reply, assessment, quote, travel and follow-up.',
    why: 'Collecting forms or messages is not the same as winning patients. People who get a late reply, or no reply in their language, are often lost.',
    how: 'The CRM shows how many people are at each stage. You fix the stage with the biggest loss first.',
  }, ['hasta-yolculugu', 'nitelikli-hasta-adayi', 'cppa'], ['/uluslararasi-hasta-kazanimi', 'Uluslararası hasta kazanımı hizmeti', 'International patient acquisition service']),

  term('hasta-yolculugu', 'strateji', {
    name: 'Hasta Yolculuğu',
    answer: 'Hastanın ihtiyacını fark etmesinden tedavi sonrası takibe kadar geçtiği aşamalardır: araştırma, karşılaştırma, ilk temas, hekim görüşmesi, seyahat, tedavi ve kontrol.',
    why: 'Her aşamada farklı bir soru sorulur. Araştıran kişiye fiyat, karar veren kişiye genel tanıtım göstermek işe yaramaz.',
    how: 'Aşamalar yazılır, her birinin sorusuna bir sayfa veya konuşma karşılık gelir. Aşamalar arasındaki geçiş CRM’de izlenir.',
  }, {
    name: 'Patient Journey',
    answer: 'The stages a patient goes through, from noticing a need to aftercare: research, comparison, first contact, talking to the physician, travel, treatment and check-ups.',
    why: 'Each stage brings a different question. Prices do not help someone still researching, and general promotion does not help someone ready to decide.',
    how: 'You write the stages down and match a page or a conversation to each question, then follow the move from one stage to the next in the CRM.',
  }, ['uluslararasi-hasta-kazanimi', 'aday-iliskilendirme', 'saglik-crm'], ['/saglik-turizmi-dijital-pazarlama', 'Sağlık turizmi dijital pazarlama hizmeti', 'Health tourism digital marketing service']),

  term('landing-page', 'strateji', {
    name: 'Landing Page (Açılış Sayfası)',
    answer: 'Reklama tıklayan kişinin geldiği, tek konuyu ve tek dili anlatan sayfadır. Reklamda verilen sözü sürdürür ve başvuruya götürür.',
    why: 'Diş tedavisi arayan kişi genel ana sayfaya gelirse aradığını yeniden bulmak zorunda kalır ve çoğu zaman çıkar.',
    how: 'Sayfayı gören kişi ile başvuran kişi sayısı karşılaştırılır. Telefonda açılış hızı ayrıca ölçülür.',
  }, {
    name: 'Landing Page',
    answer: 'The page people reach after clicking an ad. It covers one topic in one language, continues what the ad said and leads to an enquiry.',
    why: 'Someone looking for dental treatment who lands on a general homepage has to search again, and often leaves.',
    how: 'You compare the number of visitors with the number of enquiries, and measure loading speed on phones separately.',
  }, ['donusum-orani', 'saglikta-lead', 'cpl'], ['/saglik-turizmi-landing-page', 'Sağlık turizmi landing page hizmeti', 'Health tourism landing page service']),

  term('yeniden-pazarlama', 'strateji', {
    name: 'Yeniden Pazarlama (Remarketing)',
    answer: 'Sitenizi ziyaret etmiş veya hesabınızla ilgilenmiş kişilere yeniden reklam göstermektir. Retargeting de denir.',
    why: 'Yurt dışında tedavi kararı bir günde verilmez. Hatırlatma, araştırması süren kişiye yeniden ulaşmayı sağlar.',
    how: 'Reklam platformlarının sağlık konusundaki kitle kuralları önce kontrol edilir. Ziyaretçiden gereken izin alınır ve gösterim sıklığı sınırlanır.',
  }, {
    name: 'Remarketing',
    answer: 'Showing ads again to people who visited your site or interacted with your account. It is also called retargeting.',
    why: 'Nobody decides on treatment abroad in one day. A reminder reaches people who are still researching.',
    how: 'You check each platform’s audience rules for health first, collect the consent you need and limit how often the ad is shown.',
  }, ['benzer-kitle', 'hasta-yolculugu', 'cpl'], ['/saglik-turizmi-meta-reklamlari', 'Sağlık turizmi Meta reklamları', 'Meta ads for health tourism']),

  term('benzer-kitle', 'strateji', {
    name: 'Benzer Kitle (Lookalike Audience)',
    answer: 'Reklam platformunun, verdiğiniz bir kişi listesine benzeyen yeni kişileri bulmasıyla oluşan hedef kitledir.',
    why: 'Yeni bir ülkede kime reklam gösterileceğini bulmayı kolaylaştırır. Kaynak liste kötüyse bulunan kişiler de uygun olmaz.',
    how: 'Yüklenecek veri için hukuki dayanak ve platform kuralları kontrol edilir. Hasta sağlık bilgisi listeye konmaz.',
  }, {
    name: 'Lookalike Audience',
    answer: 'An audience made of new people whom the ad platform finds because they resemble a list you provide.',
    why: 'It helps you work out whom to reach in a new country. If the source list is poor, the people it finds will not fit either.',
    how: 'You check the legal basis for the data and the platform rules before uploading. Patient health data stays out of the list.',
  }, ['yeniden-pazarlama', 'nitelikli-hasta-adayi', 'cpl'], ['/hizmetler/performans-pazarlama', 'Performans pazarlama hizmeti', 'Performance marketing service']),

  term('saglikta-lead', 'metrik', {
    name: 'Sağlıkta Lead (Hasta Adayı)',
    answer: 'Tedavi hakkında bilgi almak için form, WhatsApp veya telefonla iletişim bilgisini bırakan kişidir. Potansiyel hasta da denir.',
    why: 'Lead sayısı tek başına başarıyı göstermez. Tedaviye uygun olmayan çok sayıda başvuru ekibin vaktini alır.',
    how: 'Form, mesaj ve arama ayrı sayılır. Aynı kişinin ikinci başvurusu birleştirilir.',
  }, {
    name: 'Healthcare Lead',
    answer: 'A person who leaves contact details by form, WhatsApp or phone to ask about treatment. Also called a potential patient.',
    why: 'The number of leads does not show success on its own. Many unsuitable enquiries take up your team’s time.',
    how: 'Forms, messages and calls are counted separately, and repeat enquiries from the same person are merged.',
  }, ['nitelikli-hasta-adayi', 'cpl', 'lead-scoring'], ['/hizmetler/performans-pazarlama', 'Performans pazarlama hizmeti', 'Performance marketing service']),

  term('nitelikli-hasta-adayi', 'metrik', {
    name: 'Nitelikli Hasta Adayı (Qualified Lead)',
    answer: 'Kliniğin verdiği tedaviyi soran, ulaşılabilen, seyahat edebilecek ve yakın bir tarih düşünen kişidir. Tedaviye tıbben uygun olup olmadığına hekim karar verir.',
    why: 'Reklamı ham başvuru sayısına göre yönetmek, ucuz ama ilgisiz başvuruyu artırır.',
    how: 'Ölçüt önce yazılır. Nitelikli lead oranı = nitelikli başvuru ÷ toplam başvuru × 100.',
  }, {
    name: 'Qualified Lead',
    answer: 'A person who asks about a treatment the clinic offers, can be reached, is able to travel and has a near date in mind. Medical suitability is decided by a physician.',
    why: 'Running ads by raw enquiry count brings more cheap but irrelevant enquiries.',
    how: 'You write the criteria first. Qualified lead rate = qualified enquiries ÷ all enquiries × 100.',
  }, ['saglikta-lead', 'lead-scoring', 'cppa'], ['/blog/saglik-turizmi-nitelikli-lead-olcumu', 'Nitelikli lead ölçümü rehberi', 'Guide to measuring qualified leads']),

  term('cpl', 'metrik', {
    name: 'CPL (Başvuru Başına Maliyet)',
    answer: 'Bir başvuru için ortalama ne kadar reklam harcandığını gösterir. Cost per lead ifadesinin kısaltmasıdır.',
    why: 'Kampanyaları erken aşamada karşılaştırmaya yarar. Düşük CPL, gelen kişilerin tedaviye uygun olduğunu göstermez.',
    how: 'CPL = reklam harcaması ÷ başvuru sayısı. Örnek hesap: 1.000 sterlin ve 50 form için CPL 20 sterlindir.',
  }, {
    name: 'CPL (Cost per Lead)',
    answer: 'The average ad spend for one enquiry.',
    why: 'It helps you compare campaigns early on. A low CPL does not show that the people who enquire are suitable.',
    how: 'CPL = ad spend ÷ number of enquiries. Worked example: £1,000 and 50 forms give a CPL of £20.',
  }, ['cppa', 'saglikta-lead', 'roas'], ['/blog/saglik-turizmi-reklam-butcesi-nasil-belirlenir', 'Reklam bütçesi hesaplama rehberi', 'Advertising budget guide']),

  term('cppa', 'metrik', {
    name: 'CPPA (Hasta Kazanma Maliyeti)',
    answer: 'Tedaviye gelen bir hasta için harcanan toplam pazarlama gideridir. Edinilen hasta başına maliyet de denir.',
    why: 'Reklamın işe yarayıp yaramadığını CPL’den daha iyi anlatır, çünkü tedaviye gelen kişiyi sayar.',
    how: 'CPPA = pazarlama gideri ÷ tedaviye gelen hasta. Örnek hesap: 5.000 avro ve 5 hasta için 1.000 avrodur. Ajans ve yazılım gideri de eklenir.',
  }, {
    name: 'CPPA (Cost per Patient Acquired)',
    answer: 'The total marketing cost for one patient who comes for treatment.',
    why: 'It tells you more than CPL about whether advertising works, because it counts people who actually arrive.',
    how: 'CPPA = marketing cost ÷ patients treated. Worked example: €5,000 and 5 patients give €1,000. Agency and software costs are included.',
  }, ['cpl', 'roas', 'uluslararasi-hasta-kazanimi'], ['/blog/saglik-turizminde-hasta-kazanma-maliyeti', 'Hasta kazanma maliyetini hesaplama', 'Calculating patient acquisition cost']),

  term('roas', 'metrik', {
    name: 'ROAS (Reklam Harcamasının Getirisi)',
    answer: 'Reklamdan gelen cironun reklam harcamasına oranıdır. Return on ad spend ifadesinin kısaltmasıdır.',
    why: 'Ciroyu gösterir, kârı göstermez. Tedavi, personel ve seyahat giderleri bu hesapta yoktur.',
    how: 'ROAS = reklama bağlanan ciro ÷ reklam harcaması. Örnek hesap: 20.000 avro ciro ve 4.000 avro harcama için 5’tir.',
  }, {
    name: 'ROAS (Return on Ad Spend)',
    answer: 'Revenue from ads divided by ad spend.',
    why: 'It shows revenue, not profit. Treatment, staff and travel costs are not part of it.',
    how: 'ROAS = revenue linked to ads ÷ ad spend. Worked example: €20,000 revenue and €4,000 spend give 5.',
  }, ['cppa', 'aday-iliskilendirme', 'cpl'], ['/hizmetler/performans-pazarlama', 'Performans pazarlama hizmeti', 'Performance marketing service']),

  term('donusum-orani', 'metrik', {
    name: 'Dönüşüm Oranı',
    answer: 'Sayfayı ziyaret edenlerin yüzde kaçının istenen adımı attığını gösterir. Bu adım form, WhatsApp mesajı veya telefon araması olabilir.',
    why: 'Aynı reklam harcamasıyla daha çok başvuru alınıp alınamayacağını gösterir.',
    how: 'Dönüşüm oranı = dönüşüm ÷ ziyaret × 100. Hangi adımın sayıldığı raporda yazılmalıdır. Az ziyaretle iki sayfa karşılaştırılmaz.',
  }, {
    name: 'Conversion Rate',
    answer: 'The percentage of visitors who take the step you want, such as sending a form, writing on WhatsApp or calling.',
    why: 'It shows whether the same ad spend could bring more enquiries.',
    how: 'Conversion rate = conversions ÷ visits × 100. The report should say which step is counted. Do not compare two pages on very few visits.',
  }, ['landing-page', 'cpl', 'saglikta-lead'], ['/hizmetler/web-sitesi-landing-page', 'Klinik web sitesi hizmeti', 'Clinic website service']),

  term('aday-iliskilendirme', 'metrik', {
    name: 'İlişkilendirme (Attribution)',
    answer: 'Hastanın kararına hangi reklamın veya kanalın ne kadar katkı verdiğini belirleme yöntemidir.',
    why: 'Hasta önce bir video görür, sonra Google’da arar, günler sonra yazar. Yalnız son tıklamaya bakmak ilk teması yok sayar.',
    how: 'Google Ads bugün veri odaklı ve son tıklama modellerini kullanır; eski modelleri kaldırdı. Hastaya “bizi nereden buldunuz?” diye sormak bu veriyi tamamlar.',
  }, {
    name: 'Attribution',
    answer: 'The method for deciding how much each ad or channel contributed to a patient’s decision.',
    why: 'A patient may see a video, search on Google later and write days after that. Looking only at the last click ignores the first contact.',
    how: 'Google Ads now supports data-driven and last-click models and has removed the older ones. Asking patients how they found you completes the picture.',
  }, ['hasta-yolculugu', 'call-tracking', 'roas'], ['/hizmetler/performans-pazarlama', 'Performans pazarlama hizmeti', 'Performance marketing service']),

  term('saglik-crm', 'teknoloji', {
    name: 'Sağlık CRM’i',
    answer: 'Hasta adaylarının başvurularını, konuşmalarını, tekliflerini ve randevularını tek kayıtta tutan yazılımdır.',
    why: 'Başvurular telefonlara ve farklı kişilere dağılınca kimin yanıt beklediği görülmez.',
    how: 'Her kayıtta sorumlu kişi, dil, kaynak ve sıradaki adım bulunur. Sağlık verisine kimlerin erişeceği KVKK’ya göre belirlenir.',
  }, {
    name: 'Healthcare CRM',
    answer: 'Software that keeps a prospective patient’s enquiries, conversations, quotes and appointments in one record.',
    why: 'When enquiries are spread across phones and people, nobody can see who is waiting for a reply.',
    how: 'Each record has an owner, a language, a source and a next step. Access to health data is set according to data protection law.',
  }, ['lead-scoring', 'call-tracking', 'nitelikli-hasta-adayi'], ['/hizmetler/saglik-turizmi-crm-yazilimi', 'Sağlık turizmi CRM yazılımı', 'Health tourism CRM software']),

  term('lead-scoring', 'teknoloji', {
    name: 'Lead Scoring (Aday Puanlama)',
    answer: 'Başvurulara verdikleri bilgilere göre puan vererek önce kimin aranacağını belirleme yöntemidir.',
    why: 'Ekip küçükse sıra önemlidir. Yakın tarih veren ve belgesini gönderen kişi önce aranır.',
    how: 'Örnek kural: tarih belirtti 30, belge gönderdi 20, seyahat edebiliyor 25 puan. Puan satış sırasını belirler; tıbbi öncelik veya uygunluk kararı vermez.',
  }, {
    name: 'Lead Scoring',
    answer: 'Giving enquiries points for the information they provide, to decide who gets called first.',
    why: 'Order matters when the team is small. People who give a near date and send documents are called first.',
    how: 'Example rule: gave a date 30, sent documents 20, able to travel 25 points. The score sets the call order; it does not decide medical priority or suitability.',
  }, ['nitelikli-hasta-adayi', 'saglik-crm', 'saglikta-lead'], ['/blog/saglik-turizminde-lead-kalitesi', 'Lead kalitesi rehberi', 'Lead quality guide']),

  term('call-tracking', 'teknoloji', {
    name: 'Call Tracking (Arama Takibi)',
    answer: 'Telefonla arayan kişinin hangi reklamdan veya sayfadan geldiğini gösteren yöntemdir. Ziyaretçilere kaynağa göre farklı numara gösterilir.',
    why: 'Yalnız formlar sayılırsa telefon getiren reklam başarısız görünür.',
    how: 'Arama kaydı CRM’e işlenir. Ses kaydı alınacaksa arayan bilgilendirilir ve KVKK yükümlülükleri yerine getirilir.',
  }, {
    name: 'Call Tracking',
    answer: 'A way to see which ad or page a caller came from. Visitors are shown different numbers depending on the source.',
    why: 'If you count only forms, an ad that brings phone calls looks like a failure.',
    how: 'The call is logged in the CRM. If calls are recorded, callers must be informed and data protection duties met.',
  }, ['aday-iliskilendirme', 'saglik-crm', 'cpl'], ['/hizmetler/crm-otomasyon', 'CRM ve otomasyon hizmeti', 'CRM and automation service']),

  term('medikal-seo', 'arama', {
    name: 'Medikal SEO',
    answer: 'Klinik ve hastane sitesinin Google gibi arama motorlarında, hastanın aradığı dilde ve konuda bulunması için yapılan çalışmadır. Sağlık SEO’su da denir.',
    why: 'Google, sağlık gibi kişinin yaşamını etkileyebilecek konularda güvenilirliğe daha çok önem verir. Buna YMYL denir. Yazarı ve kaynağı belli olmayan sayfa zayıf kalır.',
    how: 'Teknik sorunlar giderilir, her soru için doğru sayfa yazılır, hekim ve kaynak bilgisi açıkça gösterilir. Kimse Google’da birinci sırayı garanti edemez.',
  }, {
    name: 'Medical SEO',
    answer: 'Work that helps a clinic or hospital website be found on search engines such as Google, in the patient’s language and on the topic they search for.',
    why: 'Google gives more weight to trust on topics that can affect people’s lives, such as health. This is called YMYL. Pages with no named author or sources are weaker.',
    how: 'You fix technical problems, write the right page for each question and show physician and source information clearly. Nobody can guarantee first place on Google.',
  }, ['geo', 'hreflang', 'e-e-a-t'], ['/saglik-turizmi-seo', 'Sağlık turizmi SEO hizmeti', 'Health tourism SEO service']),

  term('geo', 'arama', {
    name: 'GEO (Generative Engine Optimization)',
    answer: 'ChatGPT, Gemini, Perplexity ve Google’ın yapay zekâ yanıtlarında kurumun doğru bilgiyle yer alması için yapılan çalışmadır.',
    why: 'Hastalar klinik seçerken yapay zekâya da soru soruyor. Yanlış veya eski bilgi doğrudan hastaya ulaşabilir.',
    how: 'Aynı sorular belirli aralıklarla sorulur; kurumun anılması, bilginin doğruluğu ve kaynak bağlantısı ayrı kaydedilir. Yanıtlar kişiye ve güne göre değiştiği için görünürlük garanti edilemez.',
  }, {
    name: 'GEO (Generative Engine Optimization)',
    answer: 'Work that helps an organisation appear with correct information in answers from ChatGPT, Gemini, Perplexity and Google’s AI features.',
    why: 'Patients also ask AI when they choose a clinic. Wrong or outdated information can reach them directly.',
    how: 'You ask the same questions at set intervals and record mentions, accuracy and source links separately. Answers change by person and day, so visibility cannot be guaranteed.',
  }, ['medikal-seo', 'e-e-a-t', 'schema'], ['/saglik-turizmi-geo', 'Sağlık turizmi GEO hizmeti', 'Health tourism GEO service']),

  term('e-e-a-t', 'arama', {
    name: 'E-E-A-T',
    answer: 'Deneyim, uzmanlık, otorite ve güvenilirlik sözcüklerinin İngilizce kısaltmasıdır. Google’ın içerik kalitesini anlatırken kullandığı ölçüttür.',
    why: 'Sağlık bilgisini kimin yazdığı ve neye dayandığı belli olmalıdır.',
    how: 'Yazar, inceleyen hekim, kaynak ve güncelleme tarihi sayfada gösterilir. E-E-A-T bir puan değildir; Search Console’da ölçülen bir değeri yoktur.',
  }, {
    name: 'E-E-A-T',
    answer: 'Short for experience, expertise, authoritativeness and trustworthiness. Google uses the idea to describe content quality.',
    why: 'Readers should be able to see who wrote health information and what it is based on.',
    how: 'You show the author, the reviewing physician, sources and the update date. E-E-A-T is not a score, and Search Console has no figure for it.',
  }, ['medikal-seo', 'geo', 'schema'], ['/doktor-marka-yonetimi', 'Doktor marka yönetimi', 'Personal branding for doctors']),

  term('hreflang', 'arama', {
    name: 'Hreflang',
    answer: 'Bir sayfanın diğer dil ve ülke sürümlerini arama motoruna bildiren işarettir. Örneğin de Almanca, en-GB İngiltere İngilizcesi içindir.',
    why: 'Almanya’daki kişinin Türkçe sayfaya gelmesini önlemeye yardım eder.',
    how: 'Sürümler birbirini karşılıklı göstermelidir; Google karşılıklı olmayan işareti yok sayar. HTML’de, HTTP başlığında veya site haritasında verilebilir.',
  }, {
    name: 'Hreflang',
    answer: 'A tag that tells search engines about other language and country versions of a page. For example, de is German and en-GB is English for the UK.',
    why: 'It helps keep someone in Germany from landing on the Turkish page.',
    how: 'The versions must point to each other; Google ignores tags that are not mutual. They can be placed in the HTML, the HTTP header or the sitemap.',
  }, ['canonical', 'medikal-seo', 'schema'], ['/blog/saglik-sitelerinde-hreflang-canonical', 'Hreflang ve canonical rehberi', 'Hreflang and canonical guide']),

  term('canonical', 'arama', {
    name: 'Canonical',
    answer: 'Aynı veya çok benzer içerik birden fazla adreste bulunduğunda hangisinin asıl sayfa olduğunu bildiren etikettir.',
    why: 'Benzer sayfalar aramada birbirinin yerine geçebilir. Asıl adres belirtilmezse Google kendisi seçer.',
    how: 'Her dil sürümü kendi adresini canonical gösterir. İngilizce sayfanın canonical’ı Türkçe sayfaya verilmez.',
  }, {
    name: 'Canonical',
    answer: 'A tag that says which address is the main one when the same or very similar content exists at several addresses.',
    why: 'Similar pages can replace each other in search. If you do not name the main address, Google picks one.',
    how: 'Each language version points to its own address. The English page should not use the Turkish page as its canonical.',
  }, ['hreflang', 'medikal-seo', 'schema'], ['/hizmetler/uluslararasi-seo-hizmeti', 'Uluslararası SEO hizmeti', 'International SEO service']),

  term('schema', 'arama', {
    name: 'Schema (Yapılandırılmış Veri)',
    answer: 'Sayfadaki kurum, kişi, hizmet ve makale bilgisini makinelerin okuyabileceği biçimde yazan koddur. Schema.org sözlüğünü kullanır.',
    why: 'Arama motorunun sayfadaki bilgiyi doğru anlamasına yardım eder. Sıralamayı veya yapay zekâ yanıtında yer almayı garanti etmez.',
    how: 'Koddaki bilgi ekranda da görünmelidir. Hata olup olmadığı Google’ın zengin sonuç testiyle kontrol edilir.',
  }, {
    name: 'Schema (Structured Data)',
    answer: 'Code that describes the organisation, person, service or article on a page in a form machines can read. It uses the Schema.org vocabulary.',
    why: 'It helps search engines understand the page. It does not guarantee rankings or a place in AI answers.',
    how: 'What the code says must also be visible on the page. You check for errors with Google’s Rich Results Test.',
  }, ['e-e-a-t', 'geo', 'canonical'], ['/blog/schema-markup-ai-gorunurlugunu-etkiler-mi', 'Schema ve yapay zekâ görünürlüğü rehberi', 'Schema and AI visibility guide']),

  term('yetki-belgesi', 'kural', {
    name: 'Sağlık Turizmi Yetki Belgesi',
    answer: 'Sağlık kuruluşunun veya aracı kuruluşun uluslararası sağlık turizmi yapabilmesi için Sağlık Bakanlığının verdiği belgedir.',
    why: 'Yurt dışına yönelik sağlık turizmi tanıtımı yetkili kuruluşlara tanınmıştır. Reklamdan önce belge kontrol edilir.',
    how: 'Şartlar kuruluşun türüne göre değişir. Başvuru öncesinde güncel yönetmelik ve Bakanlık duyuruları okunur.',
  }, {
    name: 'Health Tourism Authorisation Certificate',
    answer: 'The certificate Turkey’s Ministry of Health gives to a healthcare provider or facilitator so it can offer international health tourism services.',
    why: 'Promotion aimed at patients abroad is open to authorised organisations. The certificate is checked before any advertising.',
    how: 'Requirements depend on the type of organisation. Read the current regulation and Ministry announcements before you apply.',
  }, ['araci-kurulus', 'saglik-turizmi-pazarlamasi', 'uluslararasi-hasta-kazanimi'], ['/saglik-turizmi-yetki-belgesi', 'Yetki belgesi rehberi', 'Authorisation certificate guide']),

  term('araci-kurulus', 'kural', {
    name: 'Aracı Kuruluş',
    answer: 'Yurt dışından gelen hastaya danışmanlık, tesis organizasyonu, konaklama ve transfer hizmeti veren yetkili kuruluştur. Tedaviyi kendisi yapmaz.',
    why: 'Klinikle hasta arasında çalışır. Tanıtımında sağlık tesisi izlenimi veremez.',
    how: 'Yetki belgesi ve anlaşmalı sağlık tesisleriyle protokolü bulunur. Seyahat acentesi belgesi tek başına yeterli değildir.',
  }, {
    name: 'Health Tourism Facilitator',
    answer: 'An authorised company that helps patients from abroad with advice, arranging the facility, accommodation and transfers. It does not provide treatment.',
    why: 'It works between the clinic and the patient, and its promotion may not suggest that it is a healthcare facility.',
    how: 'It holds the authorisation certificate and has protocols with healthcare facilities. A travel agency licence alone is not enough.',
  }, ['yetki-belgesi', 'uluslararasi-hasta-kazanimi', 'hasta-yolculugu'], ['/saglik-turizmi-araci-kurulus-pazarlama', 'Aracı kuruluş pazarlama hizmeti', 'Marketing service for facilitators']),
];

export const dictionaryGuides = [
  { url: '/blog/saglik-turizmi-pazarlamasi-nasil-yapilir', title: ['Sağlık turizmi pazarlama rehberi', 'Health tourism marketing guide'] },
  { url: '/blog/geo-ile-seo-arasindaki-fark', title: ['GEO ile SEO arasındaki fark', 'GEO and SEO compared'] },
  { url: '/saglik-turizmi/nedir', title: ['Sağlık turizmi nedir?', 'What is health tourism?'] },
  { url: '/uluslararasi-saglik-turizmi-yonetmeligi', title: ['Sağlık turizmi yönetmeliği', 'Turkey’s health tourism regulation'] },
  { url: '/saglik-turizmi/sorular', title: ['Sağlık turizmi hakkında sık sorulan sorular', 'Health tourism questions and answers'] },
  { url: '/saglik-turizmi-isletmeciligi', title: ['Sağlık turizmi işletmeciliği nedir?', 'What is health tourism management?'] },
];

export const DICTIONARY_SOURCES = [
  ['Google Ads: ilişkilendirme modelleri', 'Google Ads: attribution models', 'https://support.google.com/google-ads/answer/6259715?hl=en'],
  ['Google Search Central: SEO uzmanı seçimi', 'Google Search Central: do you need an SEO?', 'https://developers.google.com/search/docs/fundamentals/do-i-need-seo'],
  ['Google Search Central: yararlı içerik, E-E-A-T ve YMYL', 'Google Search Central: helpful content, E-E-A-T and YMYL', 'https://developers.google.com/search/docs/fundamentals/creating-helpful-content'],
  ['Google Search Central: dil ve ülke sürümleri', 'Google Search Central: localized versions', 'https://developers.google.com/search/docs/specialty/international/localized-versions'],
  ['Resmî Gazete 32882: sağlık turizmi yönetmeliği', 'Official Gazette 32882: health tourism regulation (in Turkish)', 'https://www.resmigazete.gov.tr/eskiler/2025/04/20250426-2.htm'],
  ['Resmî Gazete 33075: sağlık hizmetlerinde tanıtım', 'Official Gazette 33075: promotion in health services (in Turkish)', 'https://www.resmigazete.gov.tr/eskiler/2025/11/20251112-2.htm'],
];

const slugs = DICTIONARY_TERMS.map(item => item.slug);
const broken = DICTIONARY_TERMS.flatMap(item => item.related.filter(slug => !slugs.includes(slug) || slug === item.slug));
if (broken.length || new Set(slugs).size !== slugs.length) throw new Error(`dictionaryTerms.mjs: tekrar eden terim veya karşılığı olmayan ilgili terim: ${broken}`);
