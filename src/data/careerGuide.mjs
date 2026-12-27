// DENETIM-05: sağlık turizmi işletmeciliği sayfası. /nedir ve /ne-is-yapar adresleri bu sayfaya yönlenir (27.12.2026 kullanıcı onayı).
// Birleşen sayfaların kelimeleri burada korunur: "nedir", "ne iş yapar", "bölümü", "kariyer olanakları", "iş ilanları", "maaşları".
// Dayanak: Bandırma Onyedi Eylül Üniversitesi 2025-2026 ders planı, Afyon Kocatepe Üniversitesi 2024 öz değerlendirme raporu, Haliç Üniversitesi program sayfası
// ve 32882 sayılı yönetmelik (27.12.2026'da okundu). YÖK Atlas otomatik okumaya kapalıydı; puan, kontenjan ve maaş rakamı yazılmaz.

const BANDIRMA = 'https://erdek.bandirma.edu.tr/Content/Web/Yuklemeler/DosyaYoneticisi/985/files/sa%C4%9Fl%C4%B1k%20ders%20planlar%C4%B1%20_%202025_2026%20t%C3%BCm%C3%BC.pdf';
const AFYON = 'https://sandiklimyo.aku.edu.tr/wp-content/uploads/sites/10/2024/08/2024-OZ-DEGERLENDIRME-RAPORU-SANDIKLI-MYO-SAGLIK-TURIZMI-ISLETMECILIGI-PROGRAMI.pdf';
const HALIC = 'https://halic.edu.tr/en/academic/vocational-schools/vocational-school/programs/health-tourism-management';
const REGULATION = 'https://www.resmigazete.gov.tr/eskiler/2025/04/20250426-2.htm';

const UNIT = '/blog/uluslararasi-hasta-departmani-nasil-kurulur';
const HOW_TO = '/saglik-turizmi/nasil-yapilir';
const AGENCIES = '/saglik-turizmi/acentalari';
const WHAT = '/saglik-turizmi/nedir';

export const CAREER_GUIDE = {
  path: '/saglik-turizmi-isletmeciligi',
  tr: {
    guide: true, hasEnglish: true, lang: 'tr', serviceCategory: 'Rehber', updated: '2026-12-27',
    faqTitle: 'Sık sorulan sorular', sourcesTitle: 'Kaynaklar',
    serviceName: 'Sağlık turizmi işletmeciliği rehberi',
    title: 'Sağlık Turizmi İşletmeciliği Nedir, Ne İş Yapar?',
    description: 'Sağlık turizmi işletmeciliği nedir, mezunu ne iş yapar? Bölümün dersleri, staj, DGS, kariyer olanakları ve iş ilanlarında aranan beceriler.',
    h1: 'Sağlık turizmi işletmeciliği nedir, ne iş yapar?',
    lede: 'Bölümü düşünen öğrenci, mezun ve ekibine çalışan arayan klinik için: ne öğretilir, hangi işe yarar, işe alırken neye bakılır?',
    answer: {
      title: 'Kısa cevap',
      text: 'Sağlık turizmi işletmeciliği, sağlık ve turizm hizmetlerini birlikte yönetmeyi öğreten iki yıllık ön lisans bölümüdür. Mezunu tedavi yapmaz; yabancı hastanın başvurusunu, randevusunu, konaklamasını ve takibini yürütür. Hastane, klinik, aracı kuruluş ve otellerde çalışabilir. İşe girişte yabancı dil çoğu zaman diplomadan daha belirleyicidir.',
    },
    sections: [
      {
        id: 'ne-is-yapar',
        title: 'Sağlık turizmi işletmeciliği mezunu ne iş yapar?',
        table: {
          head: ['Görev', 'Günlük iş', 'Nerede?'],
          rows: [
            ['Hasta koordinatörü', 'Başvuruyu karşılar, belgeyi hekime iletir, planı hastaya aktarır', 'Hastane, klinik'],
            ['Aracı kuruluş danışmanı', 'Hastayı yetkili tesisle buluşturur, gelişi düzenler', 'Aracı kuruluş'],
            ['Operasyon sorumlusu', 'Transfer, otel ve tercüman programını yürütür', 'Aracı kuruluş, otel'],
            ['Kayıt ve raporlama', 'Portal girişini, belgeleri ve şikâyet kaydını takip eder', 'Hastane, tıp merkezi'],
            ['Tanıtım desteği', 'Başvuru kaynağını ve yanıt süresini izler', 'Klinik, ajans'],
          ],
        },
        outro: 'Teşhis koymak, tedavi önermek ve fiyatı hekim onayı olmadan kesinleştirmek bu işin içinde değildir.',
      },
      {
        id: 'bolum',
        title: 'Sağlık turizmi işletmeciliği bölümünde ne okutulur?',
        intro: 'Bandırma Onyedi Eylül Üniversitesi’nin 2025–2026 ders planı iyi bir örnektir:',
        table: {
          head: ['Dönem', 'Öne çıkan dersler'],
          rows: [
            ['1. yarıyıl', 'Genel turizm, genel işletme, temel sağlık bilgisi ve ilk yardım, konaklama hizmetleri'],
            ['2. yarıyıl', 'Sağlık turizmi işletmeciliği, pazarlama, tıbbi terminoloji, muhasebe, iletişim'],
            ['3. yarıyıl', 'Sağlık bilgi sistemleri, mesleki yabancı dil, insan kaynakları, sağlık turizmi ekonomisi'],
            ['4. yarıyıl', 'İşyeri eğitimi ve işyeri uygulaması'],
          ],
        },
        outro: 'Her üniversitenin planı farklıdır. Örneğin Afyon Kocatepe Üniversitesi 2024 raporunda mezuniyet için 30 iş günü staj şartı bulunduğunu yazıyor.',
      },
      {
        id: 'secim',
        title: 'Bölümü seçmeden önce neye bakmalı?',
        bullets: [
          'Yabancı dil dersi iki yıl boyunca sürüyor mu?',
          'Staj hastanede mi, otelde mi, yetkili bir aracı kuruluşta mı yapılıyor?',
          'Okulun bulunduğu şehirde yabancı hasta kabul eden kurum var mı?',
          'Tıbbi terminoloji ve hasta hakları dersi zorunlu mu?',
          'DGS ile hangi lisans bölümlerine geçilebiliyor?',
        ],
        outro: 'Taban puan ve kontenjan her yıl değişir. Güncel rakam için ÖSYM kılavuzuna ve YÖK Atlas’a bakın.',
      },
      {
        id: 'kariyer',
        title: 'Kariyer olanakları ve iş ilanlarında aranan beceriler',
        items: [
          ['En az bir yabancı dil', 'Yönetmelik, sağlık turizmi biriminde en az bir çalışanın yabancı dil bilmesini ve bunu belgelemesini şart koşar. Dil belgenizi hazır tutun.'],
          ['Yazılı iletişim', 'Hastaların çoğu önce mesaj atar. Kısa, açık ve yanlış anlaşılmayan cümle kurmak gerekir.'],
          ['Düzenli kayıt', 'Başvuru listesi ve takip tarihi tutabilen kişi ilk günden işe yarar.'],
          ['Sınırını bilmek', 'Tıbbi soruyu cevaplamayıp hekime ileten çalışan, kurumu korur.'],
          ['Gizlilik', 'Hasta raporu kişisel telefonda saklanmaz, grupta paylaşılmaz.'],
        ],
        outro: 'Sağlık turizmi iş ilanlarında aynı görev “hasta danışmanı”, “uluslararası hasta koordinatörü” veya “medikal danışman” adıyla geçebilir. Unvana değil, görev tanımına bakın.',
      },
      {
        id: 'klinik',
        title: 'Klinik işe alırken ne sormalı?',
        steps: [
          ['Dili ölçün', 'Hastadan gelmiş gibi yazılmış kısa bir mesaja cevap yazmasını isteyin.'],
          ['Sınırı sorun', '“Bu ilaçla ameliyat olabilir miyim?” sorusuna ne derdi? Doğru cevap hekime iletmektir.'],
          ['Düzeni görün', 'Beş başvuruyu öncelik sırasına koymasını isteyin.'],
          ['Hedefi doğru yazın', 'Primi yalnız satışa bağlamak yanlış vaadi artırır. Yanıt süresini ve doğru kaydı da ölçün.'],
        ],
        outro: `Ekibin kimlerden oluşacağını [uluslararası hasta departmanı](${UNIT}) rehberinde anlattık.`,
      },
    ],
    faq: [
      ['Sağlık turizmi işletmeciliği kaç yıllık?', 'İki yıllık ön lisans programıdır. Haliç Üniversitesi’nin program sayfası, kabul için TYT puanı arandığını yazıyor.'],
      ['Sağlık turizmi işletmeciliği maaşları ne kadar?', 'Bu mesleğe özel güncel ve resmî bir maaş verisi bulamadık, bu yüzden rakam yazmıyoruz. Dil, şehir, kurum türü ve prim düzeni ücreti değiştirir. Görüşmede sabit ücreti ve primi ayrı sorun.'],
      ['DGS ile hangi bölümlere geçilir?', 'Haliç Üniversitesi işletme, turizm işletmeciliği, konaklama işletmeciliği ve yönetim bilişim gibi bölümleri sayıyor. Liste yıldan yıla değişebilir; ÖSYM’nin DGS kılavuzunu esas alın.'],
      ['Hasta koordinatörü ile satış temsilcisi aynı iş mi?', 'Hayır. Koordinatör hastanın planını ve takibini yürütür. Satış hedefi varsa bile tıbbi uygunluğa karar veremez.'],
      ['Bu bölümden mezun olmadan bu işte çalışılabilir mi?', 'Yönetmelik birim çalışanı için belirli bir bölüm adı yazmaz. Kurumlar dil, deneyim ve sağlık bilgisine bakar.'],
      ['Overseas iş veya staj ilanı yayımlıyor mu?', 'Bu sayfa bilgi amaçlıdır; iş ilanı değildir.'],
    ],
    sources: [
      ['Bandırma Onyedi Eylül Üniversitesi: 2025–2026 ders planı', BANDIRMA],
      ['Afyon Kocatepe Üniversitesi: 2024 program öz değerlendirme raporu', AFYON],
      ['Haliç Üniversitesi: Sağlık Turizmi İşletmeciliği programı (İngilizce)', HALIC],
      ['Resmî Gazete 32882: Uluslararası Sağlık Turizmi ve Turistin Sağlığı Hakkında Yönetmelik', REGULATION],
    ],
    related: { title: 'Bundan sonra', text: `Alanı tanımak için [sağlık turizmi nedir](${WHAT}), aracı kuruluşların nasıl çalıştığını görmek için [sağlık turizmi acentaları](${AGENCIES}) sayfasına bakın.` },
    cta: { title: 'Kliniğinizin hasta ekibini birlikte planlayalım', text: 'Kaç başvuru aldığınızı, hangi dillerde cevap verdiğinizi ve ekibinizi yazın. İş başvurusu almıyoruz.', button: 'Ön Görüşme Al' },
  },
  en: {
    guide: true, hasEnglish: true, lang: 'en', serviceCategory: 'Guide', updated: '2026-12-27',
    faqTitle: 'Frequently asked questions', sourcesTitle: 'Sources',
    serviceName: 'Health tourism management in Turkey',
    title: 'Health Tourism Management: Degree and Jobs in Turkey',
    description: 'What health tourism management is and what graduates do in Turkey: courses, internships, career options and the skills clinics look for when hiring.',
    h1: 'What is health tourism management and what do graduates do?',
    lede: 'For students considering the degree, for graduates and for clinics looking for staff: what is taught, where it leads and what to check when hiring.',
    answer: {
      title: 'Short answer',
      text: 'In Turkey, health tourism management is a two-year associate degree that teaches how to run health and travel services together. Graduates do not treat patients. They handle inquiries, appointments, accommodation and follow-up for patients from abroad. They can work in hospitals, clinics, facilitators and hotels. Languages often matter more than the diploma.',
    },
    sections: [
      {
        id: 'ne-is-yapar',
        title: 'What do health tourism management graduates do?',
        table: {
          head: ['Role', 'Daily work', 'Where?'],
          rows: [
            ['Patient coordinator', 'Answers inquiries, passes documents to the physician and explains the plan', 'Hospital, clinic'],
            ['Facilitator adviser', 'Connects patients with an authorised facility and arranges the visit', 'Facilitator'],
            ['Operations officer', 'Runs transfers, hotels and interpreters', 'Facilitator, hotel'],
            ['Records and reporting', 'Keeps Portal entries, documents and complaints up to date', 'Hospital, medical centre'],
            ['Promotion support', 'Tracks where inquiries come from and response times', 'Clinic, agency'],
          ],
        },
        outro: 'Diagnosing, recommending treatment and confirming a price without the physician’s approval are not part of the job.',
      },
      {
        id: 'bolum',
        title: 'What does the degree cover?',
        intro: 'The 2025–2026 course plan of Bandırma Onyedi Eylül University is a good example:',
        table: {
          head: ['Semester', 'Main courses'],
          rows: [
            ['1', 'Tourism, business, basic health and first aid, accommodation services'],
            ['2', 'Health tourism management, marketing, medical terminology, accounting, communication'],
            ['3', 'Health information systems, professional foreign language, human resources, health tourism economics'],
            ['4', 'Workplace training and practice'],
          ],
        },
        outro: 'Plans differ between universities. In its 2024 report, for example, Afyon Kocatepe University requires an internship of 30 working days.',
      },
      {
        id: 'secim',
        title: 'What should you check before choosing it?',
        bullets: [
          'Do foreign language courses run for both years?',
          'Is the internship in a hospital, a hotel or an authorised facilitator?',
          'Do institutions in the city accept patients from abroad?',
          'Are medical terminology and patient rights compulsory?',
          'Which bachelor’s degrees can you transfer to?',
        ],
        outro: 'Admission scores and places change every year. Check the current guides of ÖSYM and YÖK Atlas.',
      },
      {
        id: 'kariyer',
        title: 'Career options and the skills employers want',
        items: [
          ['At least one foreign language', 'The regulation requires at least one employee of a health tourism unit to have a documented foreign language. Keep your certificate ready.'],
          ['Written communication', 'Most patients write first. You need short, clear sentences that cannot be misread.'],
          ['Orderly records', 'Someone who can keep an inquiry list and follow-up dates is useful from day one.'],
          ['Knowing the limits', 'Staff who pass medical questions to the physician protect the institution.'],
          ['Privacy', 'Patient reports are not kept on personal phones or shared in groups.'],
        ],
        outro: 'In job adverts the same role may be called patient adviser, international patient coordinator or medical consultant. Read the job description, not just the title.',
      },
      {
        id: 'klinik',
        title: 'What should a clinic ask when hiring?',
        steps: [
          ['Test the language', 'Ask the candidate to answer a short message written as if by a patient.'],
          ['Ask about limits', 'What would they say to “Can I have surgery while taking this medicine?” The right answer is to pass it to the physician.'],
          ['See how they organise', 'Ask them to put five inquiries in order of priority.'],
          ['Set the right targets', 'Bonuses tied only to sales encourage false promises. Measure response time and accurate records too.'],
        ],
        outro: `Our guide to the [international patient department](${UNIT}) explains who belongs in the team.`,
      },
    ],
    faq: [
      ['How long is the degree?', 'It is a two-year associate degree. Haliç University’s programme page says applicants need a score from the TYT entrance exam.'],
      ['What is the salary?', 'We found no current official pay data for this role, so we give no figure. Languages, city, type of institution and bonuses all affect pay. Ask about the fixed salary and the bonus separately.'],
      ['Which bachelor’s degrees can graduates transfer to?', 'Haliç University lists business administration, tourism management, accommodation management and business informatics, among others. The list can change, so rely on the official DGS guide.'],
      ['Is a patient coordinator the same as a sales representative?', 'No. A coordinator manages the patient’s plan and follow-up. Even with sales targets, they cannot decide on medical suitability.'],
      ['Can you work in the field without this degree?', 'The regulation does not name a specific degree for unit staff. Institutions look at languages, experience and health knowledge.'],
      ['Does Overseas post jobs or internships?', 'This page is for information; it is not a job advert.'],
    ],
    sources: [
      ['Bandırma Onyedi Eylül University: 2025–2026 course plan (Turkish)', BANDIRMA],
      ['Afyon Kocatepe University: 2024 programme self-assessment report (Turkish)', AFYON],
      ['Haliç University: Health Tourism Management programme', HALIC],
      ['Official Gazette 32882: Regulation on International Health Tourism and Tourist Health (Turkish)', REGULATION],
    ],
    related: { title: 'What comes next', text: `Read [what health tourism is](${WHAT}), [how a clinic starts](${HOW_TO}) and how [health tourism agencies](${AGENCIES}) work.` },
    cta: { title: 'Let us plan your clinic’s patient team', text: 'Tell us how many inquiries you get, which languages you answer in and who is on the team. We do not take job applications.', button: 'Request a Consultation' },
  },
};
