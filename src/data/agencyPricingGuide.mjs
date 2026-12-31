// Ajans fiyatları rehberinin (CNT-01) iki dildeki tek kaynağı; healthTourismGuides.mjs listesi üzerinden yayınlanır.
// Konu ayrımı: ajans türleri, ücret modelleri ve 15 soru /saglik-turizmi-ajansi; platforma ödenecek tutarın hesabı
// /blog/saglik-turizmi-reklam-butcesi-nasil-belirlenir. Burada yalnız ajansa ödenen aylık ücretin içeriği ve tekliflerin karşılaştırılması anlatılır.
// Overseas aylık çalışır (kullanıcı, 27.12.2026). Başlangıç fiyatı ve asgari süre verilmedi; kullanıcı bildirmeden yazılmaz.

const AGENCY = '/saglik-turizmi-ajansi';
const BUDGET = '/blog/saglik-turizmi-reklam-butcesi-nasil-belirlenir';
const COST = '/blog/saglik-turizminde-hasta-kazanma-maliyeti';
const ADS = '/hizmetler/performans-pazarlama';
const SEO = '/saglik-turizmi-seo';
const DIGITAL = '/saglik-turizmi-dijital-pazarlama';
const SUPPORT = '/saglik-turizmi-tesvikleri';

const PRICING_GUIDE = {
  path: '/blog/saglik-turizmi-reklam-ajansi-fiyatlari',
  tr: {
    guide: true, hasEnglish: true, lang: 'tr', serviceCategory: 'Rehber', updated: '2026-12-27', faqTitle: 'Sık sorulan sorular',
    serviceName: 'Sağlık turizmi reklam ajansı fiyatları rehberi',
    title: 'Sağlık Turizmi Reklam Ajansı Fiyatları Nasıl Belirlenir?',
    description: 'Sağlık turizmi reklam ajansı aylık ücretine ne dahil, fiyatı ne artırır, iki teklif nasıl karşılaştırılır? Örnek hesap ve sorulacak sorular.',
    h1: 'Sağlık turizmi reklam ajansı fiyatları neye göre belirlenir?',
    lede: 'Bir teklifin pahalı mı ucuz mu olduğunu tutarından değil, içinde ne olduğundan anlarsınız.',
    answer: {
      title: 'Kısa cevap',
      text: 'Sağlık turizmi reklam ajansı fiyatını hedef ülke ve dil sayısı, yönetilecek kanallar, aylık içerik miktarı ve başvuru takibinin kapsamı belirler. Ajansa ödenen ücret ile Google veya Meta’ya ödenen reklam bütçesi ayrı kalemlerdir. Overseas aylık çalışır; tutarı, kapsamı gördükten sonra yazılı teklifle verir.',
    },
    sections: [
      {
        id: 'uc-kalem',
        title: 'Toplam maliyet hangi kalemlerden oluşur?',
        intro: 'Teklif istemeden önce bu üç kalemi birbirinden ayırın. Karışıklığın çoğu buradan çıkar.',
        table: {
          head: ['Kalem', 'Kime ödenir?', 'Neye göre değişir?'],
          rows: [
            ['Ajansın aylık ücreti', 'Ajansa', 'Kanal, ülke, dil ve iş miktarı'],
            ['Reklam bütçesi', 'Google, Meta gibi platforma', 'Tedavi, ülke ve hedeflediğiniz başvuru sayısı'],
            ['Ek giderler', 'Çekim ekibi, çevirmen, yazılım', 'Her ay gerekip gerekmediği'],
          ],
        },
        outro: `Reklam bütçesini kendi kapasitenizden hesaplamak için [reklam bütçesi rehberini](${BUDGET}) kullanın.`,
      },
      {
        id: 'aylik-ucret',
        title: 'Aylık ücrete ne dahil olmalı?',
        intro: 'Aylık çalışmada ajans her ay düzenli iş yapar. Teklifte bu işlerin adı ve miktarı yazmalıdır.',
        items: [
          ['Reklam yönetimi', 'Kampanya kurulumu, arama terimi kontrolü, metin denemeleri ve bütçe takibi. Kaç kampanya ve kaç ülke olduğu yazılır.'],
          ['Sayfa ve içerik', 'Ayda kaç sayfa veya içerik hazırlanacağı, metni kimin yazacağı ve kaç düzeltme yapılacağı.'],
          ['SEO', 'Teknik kontrol, sayfa güncelleme ve görünürlük takibi. “SEO yapılır” cümlesi tek başına yetmez.'],
          ['Başvuru takibi', 'Formun, WhatsApp’ın ve telefonun ölçülmesi; başvurunun kaynağıyla kaydedilmesi.'],
          ['Rapor ve görüşme', 'Ayda kaç rapor ve görüşme olduğu, raporda yalnız tıklama değil uygun başvuru da olup olmadığı.'],
        ],
        outro: 'Her kalem size gerekmeyebilir. İhtiyacınız olmayan işi çıkartmak, aynı kapsamda indirim istemekten daha sağlıklıdır.',
      },
      {
        id: 'ne-artirir',
        title: 'Sağlık turizmi reklam yönetimi fiyatlarını ne artırır?',
        table: {
          head: ['Durum', 'Neden daha çok iş demek?', 'Nasıl sadeleşir?'],
          rows: [
            ['Birden çok ülke', 'Her ülkenin kuralı, kelimesi ve saati farklıdır', 'Tek ülkeyle başlayın'],
            ['Birden çok dil', 'Reklam, sayfa ve form her dilde ayrı hazırlanır', 'Ekibinizin cevap verebildiği dili seçin'],
            ['Çok sayıda tedavi', 'Her tedaviye ayrı sayfa ve kampanya gerekir', 'En hazır olduğunuz tedaviyi öne alın'],
            ['Hazır olmayan site', 'Reklamdan önce sayfa yazılır ve kurulur', 'Önce tek bir [landing page](/saglik-turizmi-landing-page) hazırlayın'],
            ['Dağınık hesaplar', 'Eski kampanya ve ölçüm önce düzeltilir', 'Hesap erişimlerini baştan toplayın'],
            ['Yavaş onay', 'Aynı iş birkaç kez ele alınır', 'Tek bir onay sorumlusu belirleyin'],
          ],
        },
      },
      {
        id: 'teklif-karsilastirma',
        title: 'İki ajans teklifi nasıl karşılaştırılır?',
        intro: 'Aşağıdaki sayılar varsayımdır. Piyasa fiyatı veya Overseas’ın fiyatı değildir; yalnız hesabın nasıl yapıldığını gösterir.',
        table: {
          head: ['Kalem', 'A teklifi', 'B teklifi'],
          rows: [
            ['Ajansın aylık ücreti', '40 birim', '60 birim'],
            ['Açılış sayfası', 'Hariç, ayda 15 birim', 'Dahil'],
            ['Çeviri', 'Hariç, ayda 10 birim', 'Dahil'],
            ['Başvuru takibi', 'Yok', 'Dahil'],
            ['Aylık gerçek tutar', '65 birim', '60 birim'],
          ],
        },
        outro: `İlk bakışta ucuz görünen A teklifi, hariç işler eklenince daha pahalıya gelir; üstelik başvuru takibi yine yoktur. Tekliflerin ikisine de aynı kapsam listesini gönderin. Sorulacak soruların tamamı [ajans seçme rehberinde](${AGENCY}).`,
      },
      {
        id: 'overseas',
        title: 'Overseas nasıl çalışır?',
        steps: [
          ['Kısa görüşme', 'Tedavinizi, düşündüğünüz ülkeyi, ekibinizin dillerini ve bugünkü başvuru sayınızı konuşuruz.'],
          ['Kapsam listesi', 'Her ay hangi işlerin yapılacağını ve sizden ne beklediğimizi yazarız.'],
          ['Yazılı teklif', 'Aylık ücret, reklam bütçesi ve varsa ek giderler ayrı satırlarda durur.'],
          ['Aylık çalışma', 'Ay sonunda yapılan işi ve sonucu birlikte değerlendirir, sonraki ayın işini seçeriz.'],
        ],
        outro: `Reklam ödemesi doğrudan sizin hesabınızdan platforma gider. Hesaplar kurumunuzun adına kalır. Yalnız reklam için [reklam yönetimi](${ADS}), organik arama için [sağlık turizmi SEO](${SEO}), hepsi için [dijital pazarlama](${DIGITAL}) sayfasında kapsamı görebilirsiniz.`,
      },
      {
        id: 'uyari',
        title: 'Hangi teklifte durup düşünmelisiniz?',
        bullets: [
          'Hasta sayısı veya birinci sıra garantisi veriyorsa',
          'Reklam bütçesi ile ajans ücreti tek satırdaysa',
          'Aylık işler sayılmıyor, yalnız “tam hizmet” yazıyorsa',
          'Reklam hesabı ajansın adına açılacaksa',
          'Gelen hasta başına komisyon isteniyorsa; bunu imzalamadan önce hukuk danışmanınıza gösterin',
          'Vergi, çeviri ve yazılım bedelinin dahil olup olmadığı belli değilse',
        ],
      },
    ],
    faq: [
      ['Sitede neden fiyat yazmıyorsunuz?', 'Çünkü tek ülkede tek tedavi ile üç dilde beş tedavi aynı iş değildir. Kapsamı görmeden yazılan rakam sizi yanıltır. Görüşmeden sonra yazılı teklif veririz.'],
      ['Aylık ücret reklam bütçesini kapsar mı?', 'Hayır. Reklam bütçesi platforma ödenir ve teklifte ayrı satırda yazılır.'],
      ['En ucuz ajansı seçmek yanlış mı?', 'Kapsam aynıysa değildir. Önce hariç bırakılan işleri ekleyin, sonra karşılaştırın.'],
      ['Ajans ücreti için devlet desteği alınabilir mi?', `Reklam ve tanıtım giderleri için hizmet ihracatı destekleri vardır. Ajans ücretinin hangi kalemde değerlendirileceğini başvurudan önce doğrulayın. Şartları [sağlık turizmi teşvikleri](${SUPPORT}) sayfasında anlattık.`],
      ['Hasta başına toplam maliyetimi nasıl bulurum?', `Ajans ücretini, reklam bütçesini ve ek giderleri toplayıp gelen hasta sayısına bölün. Ayrıntılı hesap [hasta kazanma maliyeti](${COST}) rehberinde.`],
    ],
    related: { title: 'Bundan sonra', text: `Ajans türlerini ve ücret modellerini yan yana görmek için [sağlık turizmi ajansı nasıl seçilir](${AGENCY}) sayfasına geçin. Bizim ne yaptığımızı [sağlık turizmi reklam ajansı](/) sayfamızda görebilirsiniz.` },
    cta: { title: 'Kapsamınızı yazın, teklif hazırlayalım', text: 'Tedavinizi, hedef ülkenizi ve ekibinizin konuştuğu dilleri yazın. Size aylık iş listesini ve ücreti ayrı satırlarda gönderelim.', button: 'Teklif İste' },
  },
  en: {
    guide: true, hasEnglish: true, lang: 'en', serviceCategory: 'Guide', updated: '2026-12-27', faqTitle: 'Frequently asked questions',
    serviceName: 'Medical tourism agency pricing guide',
    title: 'Medical Tourism Marketing Agency Pricing Explained',
    description: 'What a monthly agency fee should include, what raises the price and how to compare two quotes for medical tourism marketing, with a worked example.',
    h1: 'How is medical tourism marketing agency pricing decided?',
    lede: 'You can tell whether a quote is expensive by what it includes, not by the total.',
    answer: {
      title: 'Short answer',
      text: 'The price depends on the number of target countries and languages, the channels to manage, how much content is needed each month and how far inquiry tracking goes. The agency fee and the budget paid to Google or Meta are separate. Overseas works on a monthly basis and gives the amount in a written quote once the scope is clear.',
    },
    sections: [
      {
        id: 'uc-kalem',
        title: 'What makes up the total cost?',
        intro: 'Separate these three items before you ask for a quote. Most confusion starts here.',
        table: {
          head: ['Item', 'Who is paid?', 'What does it depend on?'],
          rows: [
            ['The agency’s monthly fee', 'The agency', 'Channels, countries, languages and workload'],
            ['Advertising budget', 'Platforms such as Google and Meta', 'Treatment, country and the inquiries you aim for'],
            ['Extra costs', 'Film crew, translator, software', 'Whether they are needed every month'],
          ],
        },
        outro: `Our [advertising budget guide](${BUDGET}) shows how to work out the platform budget from your own capacity.`,
      },
      {
        id: 'aylik-ucret',
        title: 'What should a monthly fee include?',
        intro: 'With a monthly arrangement the agency does regular work each month. The quote should name that work and say how much of it you get.',
        items: [
          ['Ad management', 'Campaign setup, search term checks, copy tests and budget tracking, with the number of campaigns and countries.'],
          ['Pages and content', 'How many pages or posts are prepared each month, who writes them and how many revisions are included.'],
          ['SEO', 'Technical checks, page updates and visibility tracking. “SEO included” is not enough on its own.'],
          ['Inquiry tracking', 'Measuring forms, WhatsApp and calls, and recording where each inquiry came from.'],
          ['Reports and calls', 'How many you get each month, and whether reports show suitable inquiries as well as clicks.'],
        ],
        outro: 'You may not need every item. Removing work you do not need is healthier than asking for a discount on the same scope.',
      },
      {
        id: 'ne-artirir',
        title: 'What raises the price?',
        table: {
          head: ['Situation', 'Why is it more work?', 'How to simplify it'],
          rows: [
            ['Several countries', 'Rules, search terms and hours differ', 'Start with one country'],
            ['Several languages', 'Ads, pages and forms are prepared in each one', 'Choose the language your team can answer in'],
            ['Many treatments', 'Each needs its own page and campaign', 'Start with the treatment you are most ready for'],
            ['A website that is not ready', 'Pages must be written and built before ads', 'Prepare a single landing page first'],
            ['Scattered accounts', 'Old campaigns and tracking are fixed first', 'Collect account access at the start'],
            ['Slow approvals', 'The same work is handled several times', 'Name one person to approve'],
          ],
        },
      },
      {
        id: 'teklif-karsilastirma',
        title: 'How do you compare two quotes?',
        intro: 'The figures below are made up. They are not market prices or Overseas’s prices; they only show the method.',
        table: {
          head: ['Item', 'Quote A', 'Quote B'],
          rows: [
            ['Monthly agency fee', '40 units', '60 units'],
            ['Landing page', 'Not included, 15 units a month', 'Included'],
            ['Translation', 'Not included, 10 units a month', 'Included'],
            ['Inquiry tracking', 'None', 'Included'],
            ['Real monthly cost', '65 units', '60 units'],
          ],
        },
        outro: 'Quote A looks cheaper but costs more once the excluded work is added, and it still has no inquiry tracking. Send both agencies the same list of work.',
      },
      {
        id: 'overseas',
        title: 'How does Overseas work?',
        steps: [
          ['A short call', 'We discuss your treatment, the country you have in mind, your team’s languages and your current number of inquiries.'],
          ['A scope list', 'We write down the work for each month and what we need from you.'],
          ['A written quote', 'The monthly fee, advertising budget and any extra costs are on separate lines.'],
          ['Monthly work', 'At the end of each month we review the work and results together and choose the next tasks.'],
        ],
        outro: `Advertising is paid from your own account directly to the platform, and accounts stay in your name. See what is included in [advertising management](${ADS}) or in our full [digital marketing](${DIGITAL}) service.`,
      },
      {
        id: 'uyari',
        title: 'Which quotes should make you pause?',
        bullets: [
          'It guarantees a number of patients or first place',
          'The advertising budget and agency fee are on one line',
          'Monthly work is not listed, only “full service”',
          'The ad account will be opened in the agency’s name',
          'It asks for a commission per patient; show this to your legal adviser before you sign',
          'It does not say whether tax, translation and software are included',
        ],
      },
    ],
    faq: [
      ['Why do you not publish prices?', 'One treatment in one country is not the same work as five treatments in three languages. A figure given without the scope would mislead you. We send a written quote after the call.'],
      ['Does the monthly fee include the advertising budget?', 'No. The advertising budget is paid to the platform and shown on a separate line.'],
      ['Is it wrong to choose the cheapest agency?', 'Not if the scope is the same. Add the excluded work first, then compare.'],
      ['How do I work out my total cost per patient?', `Add the agency fee, advertising budget and extra costs, then divide by the number of patients who came. See our guide to [patient acquisition cost](${COST}).`],
    ],
    related: { title: 'What comes next', text: `If you have a budget in mind, check it with our [advertising budget guide](${BUDGET}) before you ask for quotes. What we do ourselves is on our [medical tourism advertising agency](/) page.` },
    cta: { title: 'Send us your scope for a quote', text: 'Tell us your treatment, target country and the languages your team speaks. We will send the monthly work list and the fee on separate lines.', button: 'Request a Quote' },
  },
};

export const AGENCY_PRICING_GUIDES = [PRICING_GUIDE];
