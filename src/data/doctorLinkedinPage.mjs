// /doktorlar-icin-linkedin-pazarlamasi hizmet sayfasının (D06) iki dildeki tek kaynağı: React sayfası ve scripts/prerender.js.
// Konu: hekimin meslektaşlara ve kurumlara yönelik LinkedIn profili. Hastaya yönelik video ve Instagram ayrı sayfadadır.
// Dayanak: aşağıdaki LinkedIn belgeleri ile 33075 sayılı Resmî Gazete (madde 5); 25.12.2026'da okundu.

const PUBLIC_PROFILE = 'https://www.linkedin.com/help/linkedin/answer/a518980';
const VERIFY = 'https://www.linkedin.com/help/linkedin/answer/a1359065';
const POLICY = 'https://www.linkedin.com/legal/professional-community-policies';
const RULE = 'https://www.resmigazete.gov.tr/eskiler/2025/11/20251112-2.htm';

const PAGE = { path: '/doktorlar-icin-linkedin-pazarlamasi', updated: '2026-12-25', hasEnglish: true };

export const DOCTOR_LINKEDIN_TR = {
  ...PAGE,
  lang: 'tr',
  serviceName: 'Doktorlar İçin LinkedIn Yönetimi',
  serviceCategory: 'Hekim mesleki iletişimi',
  title: 'Doktorlar İçin LinkedIn Yönetimi | Overseas Marketing',
  description: 'Doktor LinkedIn yönetimi: hekim profili nasıl yazılır, ne paylaşılır, reklam yasağı nerede başlar ve ay sonunda hangi sonuçlara bakılır?',
  h1: 'Doktorlar için LinkedIn yönetimi',
  lede: 'LinkedIn hasta bulma yeri değildir. Sizi meslektaşlarınız, hastane yöneticileri ve gazeteciler orada tanır.',
  answer: {
    title: 'Doktor LinkedIn yönetimi neyi kapsar?',
    text: 'Doktor LinkedIn yönetimi, hekimin profilini doğru unvan ve güncel görevlerle düzenlemeyi, uzmanlık alanında düzenli mesleki paylaşım yapmayı ve gelen bağlantıları takip etmeyi kapsar. Metni birlikte hazırlarız, yayın kararı hekimindir. Amaç hasta toplamak değil, meslek içinde doğru tanınmaktır.',
  },
  sections: [
    {
      id: 'kimler',
      title: 'LinkedIn hangi hekimin işine yarar?',
      table: {
        head: ['Amacınız', 'LinkedIn uygun mu?', 'Ne işe yarar?'],
        rows: [
          ['Kongrede konuşmacı olmak', 'Evet', 'Düzenleyen kişi konunuzu ve geçmiş sunumlarınızı görür'],
          ['Hastane veya üniversiteyle çalışmak', 'Evet', 'Yönetici görevlerinizi ve yayınlarınızı tek yerde bulur'],
          ['Yabancı meslektaşlarla iletişim', 'Evet', 'Aynı alandaki hekimlere doğrudan ulaşırsınız'],
          ['Basına görüş vermek', 'Kısmen', 'Gazeteci uzmanlığınızı kontrol eder'],
          ['Hasta sorularını cevaplamak', 'Hayır', 'Bunun yeri [doktor web siteniz](/doktor-web-sitesi-tasarimi) ve videolardır'],
        ],
      },
      outro: 'Hastaya yönelik içerik için [YouTube ve Instagram](/doktorlar-icin-youtube-instagram-icerik-pazarlamasi), basın için [doktor PR ve medya](/doktor-pr-medya-tanitimi) sayfasına bakın.',
    },
    {
      id: 'profil',
      title: 'Hekim LinkedIn profili nasıl yazılır?',
      items: [
        ['Başlık', 'Tescilli uzmanlık, varsa akademik unvan ve kurum. Örnek: “Göz Hastalıkları Uzmanı, Ad Hastanesi”. “En iyi” veya “öncü” yazılmaz.'],
        ['Hakkında', 'Dört beş cümle yeter: hangi alanda çalıştığınız, neyi araştırdığınız, hangi konuda yazdığınız.'],
        ['Deneyim', 'Kurum ve tarihler [web sitenizdeki](/blog/doktor-web-sitesi-nasil-olmali) bilgiyle aynı olur. Bitmiş görev güncel görünmez.'],
        ['Yayın ve sunum', 'Makalenin adı, dergisi ve bağlantısı. Hakemli yayın ile gazete yazısı karıştırılmaz.'],
        ['Sertifika', 'Tescilli uzmanlığınızın alanındaki eğitimler ve Bakanlıkça tescilli sertifikalar yazılabilir. Sertifikadan uzmanlık unvanı üretilmez.'],
        ['Dil', 'Yabancı meslektaş hedefleniyorsa profilin İngilizcesi de eklenir.'],
      ],
      outro: 'Kimlik doğrulaması ülkeye göre değişen yollarla yapılabilir. Doğrulama rozeti kimliği veya iş yerini gösterir, tıbbi yetkinliği göstermez.',
    },
    {
      id: 'icerik',
      title: 'Doktor LinkedIn içerik stratejisi nasıl kurulur?',
      intro: 'Dört içerik türü çoğu hekim için yeterlidir. Her paylaşım tek bir konuyu anlatır.',
      table: {
        head: ['Tür', 'Örnek konu', 'Dikkat'],
        rows: [
          ['Yayın özeti', 'Alanınızdaki yeni bir çalışma ne buldu, sınırı ne?', 'Kaynağın bağlantısı eklenir'],
          ['Kongre notu', 'Dinlediğiniz bir oturumdan üç çıkarım', 'Başkasının slaydı izinsiz paylaşılmaz'],
          ['Mesleki görüş', 'Bir kılavuz değişikliği günlük işi nasıl etkiler?', 'Görüş ile kanıt ayrı yazılır'],
          ['Ekip ve eğitim', 'Asistan eğitimi, ortak çalışma, yeni görev', 'Fotoğraftaki kişilerden izin alınır'],
        ],
      },
      outro: 'Ayda iki iyi paylaşım, her gün yapılan boş paylaşımdan daha kolay sürdürülür. Sayıyı çalışma düzeninize göre birlikte belirleriz.',
    },
    {
      id: 'sinir',
      title: 'LinkedIn paylaşımı reklam yasağına girer mi?',
      intro: 'Girebilir. Yönetmelik sosyal medya platformlarını da kapsar; meslektaşa yazmış olmanız tek başına istisna sağlamaz.',
      bullets: [
        'Gönderi ücretle öne çıkarılmaz.',
        'Hasta teşekkürü ve memnuniyeti reklam gibi paylaşılmaz.',
        '“Randevu için yazın” gibi hastayı size yönlendiren çağrı eklenmez.',
        'Olgu paylaşımında adı silmek yetmez; yaş, tarih, şehir ve görüntü de hastayı tanıtabilir. Olguların yeri bilimsel yayın ve toplantıdır.',
        'İlaç veya cihaz firmasıyla ilişkiniz varsa önce hukuk danışmanınıza sorulur. LinkedIn de karşılığında çıkar sağlanan paylaşımın açıkça belirtilmesini ister.',
        'Sağlık otoritelerinin rehberine aykırı yanlış bilgi LinkedIn kurallarına da aykırıdır.',
      ],
      outro: 'Ayrıntı: [doktor reklam yasağı](/blog/doktor-reklam-yasagi-2026).',
    },
    {
      id: 'calisma',
      title: 'Birlikte nasıl çalışırız?',
      steps: [
        ['Profili karşılaştırırız', 'LinkedIn, kurum sayfası ve web sitenizdeki unvan, görev ve tarihleri yan yana koyarız.'],
        ['Hedefi seçeriz', 'Konuşma daveti, iş birliği veya uluslararası ağ. Hepsi birden seçilirse hiçbiri ölçülemez.'],
        ['Konuları sizden alırız', 'Kısa bir görüşmede anlattığınızı taslağa çeviririz.'],
        ['Onaylarsınız, yayımlanır', 'Tıbbi cümlede son söz hekimindir. Hesabın sahibi de her zaman sizsiniz.'],
        ['Mesajları siz yanıtlarsınız', 'Hekim adına meslektaşla yazışmayız. Hangi mesajın beklediğini hatırlatırız.'],
      ],
    },
    {
      id: 'olcum',
      title: 'Hekim akademik görünürlüğü nasıl ölçülür?',
      table: {
        head: ['Bakılan', 'Neden önemli?', 'Yanıltan taraf'],
        rows: [
          ['Kimler bağlantı kurdu?', 'Alanınızdan mı, ilgisiz mi görülür', 'Toplam takipçi sayısı'],
          ['Davet ve iş birliği mesajı', 'Asıl hedefe en yakın sonuç', 'Kutlama mesajları'],
          ['Yorumların içeriği', 'Mesleki tartışma başladı mı?', 'Beğeni sayısı'],
          ['Google’da adınız', 'Profil doğru bilgiyle çıkıyor mu?', 'Tek bir aramadaki sıra'],
        ],
      },
      outro: 'LinkedIn profilini düzelttiğinizde Google’daki görünümün yenilenmesi haftalar, bazen aylar sürebilir. Adınızla çıkan bütün sonuçlar için [doktor dijital görünürlük analizi](/blog/doktor-dijital-gorunurluk-analizi) adımlarını kullanın.',
    },
  ],
  faqTitle: 'Sık sorulan sorular',
  faq: [
    ['LinkedIn’den hasta gelir mi?', 'Gelebilir, ama hedef bu olmamalı. LinkedIn’i mesleki tanınırlık için kullanmak hem kitlesine hem de reklam yasağına daha uygundur.'],
    ['Paylaşımları benim yerime siz yazabilir misiniz?', 'Taslağı yazarız; konu ve tıbbi bilgi sizden gelir. Onayınız olmadan paylaşım yapılmaz.'],
    ['LinkedIn profilim Google’da çıkar mı?', 'Herkese açık profil ayarınız izin veriyorsa çıkabilir. Hangi bölümlerin görüneceğini siz seçersiniz. Sırasını kimse garanti edemez.'],
    ['Şifremi vermem gerekir mi?', 'Hayır. Taslağı size göndeririz, siz yayımlarsınız. LinkedIn hesabı kişiseldir ve sizde kalmalıdır.'],
    ['Klinik için ayrı sayfa açılmalı mı?', 'Klinikte birden çok hekim varsa kurum sayfası yararlı olur. Tek hekimli muayenehanede kişisel profil çoğu zaman yeter.'],
  ],
  sourcesTitle: 'Kaynaklar',
  sources: [
    ['LinkedIn: herkese açık profil görünürlüğü (İngilizce)', PUBLIC_PROFILE],
    ['LinkedIn: profil doğrulaması (İngilizce)', VERIFY],
    ['LinkedIn: topluluk kuralları (İngilizce)', POLICY],
    ['Resmî Gazete 33075: Sağlık Hizmetlerinde Tanıtım ve Bilgilendirme Yönetmeliği', RULE],
  ],
  related: {
    title: 'İlgili sayfalar',
    text: 'LinkedIn, site ve basının tek planda yürütülmesi [doktor marka yönetimi](/doktor-marka-yonetimi) sayfasında. Google ve ChatGPT tarafı için [doktorlar için SEO ve GEO](/doktorlar-icin-seo-ve-geo) sayfasına bakın.',
  },
  cta: { title: 'Profilinize birlikte bakalım', text: 'LinkedIn adresinizi ve hedefinizi yazın. Önce neyin düzeltileceğini ve hangi konulardan başlanacağını konuşalım.', button: 'Ön Görüşme Al' },
};

export const DOCTOR_LINKEDIN_EN = {
  ...PAGE,
  lang: 'en',
  serviceName: 'LinkedIn Management for Doctors',
  serviceCategory: 'Professional communication for doctors',
  title: 'LinkedIn Management for Doctors | Overseas Marketing',
  description: 'LinkedIn for doctors in Turkey: how to write the profile, what to post, where the advertising ban begins and which results are worth checking.',
  h1: 'LinkedIn management for doctors',
  lede: 'LinkedIn is not a place to find patients. It is where colleagues, hospital managers and journalists get to know you.',
  answer: {
    title: 'What does LinkedIn management for doctors include?',
    text: 'It covers a profile with the right title and current roles, regular professional posts within the doctor’s specialty, and following up new connections. We prepare the text together and the doctor decides what is published. The aim is to be known correctly within the profession, not to collect patients.',
  },
  sections: [
    {
      id: 'kimler',
      title: 'Which doctors benefit from LinkedIn?',
      table: {
        head: ['Your aim', 'Does LinkedIn fit?', 'How it helps'],
        rows: [
          ['Speaking at congresses', 'Yes', 'Organisers see your topic and past talks'],
          ['Working with a hospital or university', 'Yes', 'Managers find your roles and publications in one place'],
          ['Contact with colleagues abroad', 'Yes', 'You reach doctors in the same field directly'],
          ['Giving comments to the press', 'Partly', 'Journalists check your specialty'],
          ['Answering patients’ questions', 'No', 'Your website and videos are the place for that'],
        ],
      },
      outro: 'For content aimed at patients, see [YouTube and Instagram](/doktorlar-icin-youtube-instagram-icerik-pazarlamasi). For the press, see [PR and media for doctors](/doktor-pr-medya-tanitimi).',
    },
    {
      id: 'profil',
      title: 'How should a doctor write a LinkedIn profile?',
      items: [
        ['Headline', 'Registered specialty, academic title if you have one, and workplace. Example: “Ophthalmologist, Name Hospital”. Leave out “best” and “leading”.'],
        ['About', 'Four or five sentences are enough: your field, what you research and what you write about.'],
        ['Experience', 'Workplaces and dates match [your website](/blog/doktor-web-sitesi-nasil-olmali). A role that has ended is not shown as current.'],
        ['Publications and talks', 'Title, journal and link. Peer-reviewed work is kept apart from newspaper articles.'],
        ['Certificates', 'Training within your registered specialty and certificates registered with the Ministry may be listed. A certificate does not create a specialist title.'],
        ['Language', 'If you want to reach colleagues abroad, add an English version of the profile.'],
      ],
      outro: 'The ways to verify a profile vary by country. A verification badge confirms identity or workplace, not medical skill.',
    },
    {
      id: 'icerik',
      title: 'What should a doctor post on LinkedIn?',
      intro: 'Four types of content are enough for most doctors. Each post covers one topic.',
      table: {
        head: ['Type', 'Example topic', 'Take care'],
        rows: [
          ['Study summary', 'What did a new study in your field find, and what are its limits?', 'Link to the source'],
          ['Congress note', 'Three points from a session you attended', 'Do not share someone else’s slides without permission'],
          ['Professional view', 'How does a guideline change affect daily work?', 'Keep opinion and evidence apart'],
          ['Team and training', 'Resident training, joint work, a new role', 'Ask the people in the photo'],
        ],
      },
      outro: 'Two good posts a month are easier to keep up than an empty one every day. We set the number around your schedule.',
    },
    {
      id: 'sinir',
      title: 'Can a LinkedIn post break Turkey’s advertising ban?',
      intro: 'Yes. The regulation also covers social media, and writing for colleagues is not an exemption in itself.',
      bullets: [
        'Posts are not promoted for a fee.',
        'Patient thanks and satisfaction are not shared as advertising.',
        'No calls that direct patients to you, such as “message me for an appointment”.',
        'Removing the name from a case is not enough; age, date, city and images can identify a patient too. Cases belong in scientific publications and meetings.',
        'If you have ties to a drug or device company, ask your legal adviser first. LinkedIn also requires posts made in return for a benefit to be clearly disclosed.',
        'False information that contradicts health authorities’ guidance breaks LinkedIn’s own rules as well.',
      ],
      outro: 'Details: [doctor advertising ban](/blog/doktor-reklam-yasagi-2026).',
    },
    {
      id: 'calisma',
      title: 'How do we work together?',
      steps: [
        ['We compare your profiles', 'We put the titles, roles and dates on LinkedIn, your hospital page and your website side by side.'],
        ['We choose one aim', 'Speaking invitations, partnerships or an international network. Choose them all and none can be measured.'],
        ['The topics come from you', 'We turn what you tell us in a short conversation into a draft.'],
        ['You approve, then it goes live', 'The doctor has the last word on any medical statement, and always owns the account.'],
        ['You answer the messages', 'We do not write to colleagues in your name. We remind you which messages are waiting.'],
      ],
    },
    {
      id: 'olcum',
      title: 'How do you measure a doctor’s professional visibility?',
      table: {
        head: ['What we check', 'Why it matters', 'What misleads'],
        rows: [
          ['Who connected with you?', 'Shows whether they are in your field', 'Total followers'],
          ['Invitations and partnership messages', 'The result closest to your aim', 'Congratulations'],
          ['What the comments say', 'Has a professional discussion begun?', 'Number of likes'],
          ['Your name on Google', 'Does the profile appear with correct details?', 'Its position in a single search'],
        ],
      },
      outro: 'After you correct your profile, Google can take weeks or even months to show the change. To review everything that appears for your name, use our [visibility check for doctors](/blog/doktor-dijital-gorunurluk-analizi).',
    },
  ],
  faqTitle: 'Frequently asked questions',
  faq: [
    ['Will LinkedIn bring me patients?', 'It may, but that should not be the aim. Using it for professional recognition suits both its audience and the advertising ban better.'],
    ['Can you write the posts for me?', 'We write the draft; the topic and medical information come from you. Nothing is posted without your approval.'],
    ['Will my profile appear on Google?', 'It can, if your public profile settings allow it. You choose which sections are visible. Nobody can guarantee its position.'],
    ['Do I need to give you my password?', 'No. We send you the draft and you publish it. A LinkedIn account is personal and should stay with you.'],
    ['Does my clinic need its own page?', 'A company page helps if several doctors work there. For a practice with one doctor, a personal profile is usually enough.'],
  ],
  sourcesTitle: 'Sources',
  sources: [
    ['LinkedIn: public profile visibility', PUBLIC_PROFILE],
    ['LinkedIn: verifications on your profile', VERIFY],
    ['LinkedIn: professional community policies', POLICY],
    ['Official Gazette 33075: regulation on health promotion and information (Turkish)', RULE],
  ],
  related: {
    title: 'Related pages',
    text: 'Running LinkedIn, your website and the press under one plan is covered by [doctor brand management](/doktor-marka-yonetimi). For Google and ChatGPT, see [SEO and GEO for doctors](/doktorlar-icin-seo-ve-geo).',
  },
  cta: { title: 'Let us look at your profile together', text: 'Send us your LinkedIn address and your aim. We will discuss what to correct first and which topics to begin with.', button: 'Request a Consultation' },
};
