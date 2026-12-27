import ARTICLE_CARDS from 'virtual:article-cards';

// Kart etiketlerinin İngilizcesi; listede olmayan yeni kategori İngilizcede "Guide" görünür.
const CATEGORY_EN: Record<string, string> = {
  'Mevzuat & Tanıtım İlkeleri': 'Advertising Rules',
  'Yapay Zekâ & Politika': 'AI & Policy',
  'Doktor Reklam Mevzuatı': 'Doctor Advertising Rules',
  'Arama Motoru Reklamcılığı': 'Search Advertising',
  'Sosyal Medya & Meta Reklamları': 'Social Media & Meta Ads',
  'Medikal SEO & Organik Görünürlük': 'Medical SEO',
  'Sosyal Medya Yönetimi': 'Social Media Management',
  'Görsel Mevzuatı & KVKK': 'Image Rules & Privacy',
  'Hasta Yorumları & İtibar': 'Patient Reviews & Reputation',
  'Sağlık Turizmi & Mevzuat': 'Health Tourism & Regulation',
  'Doktor Marka Yönetimi': 'Doctor Branding',
  'GEO & Yapay Zekâ Aramaları': 'GEO & AI Search',
  'Temel kavramlar ve sektör': 'Fundamentals & Industry',
  'İşletmecilik, acenta ve danışmanlık': 'Agency & Consulting',
  'Acente & Kuruluş': 'Agency Setup',
  'Yetki Belgesi & Mevzuat': 'Authorisation & Regulation',
  'Yetki belgesi, yönetmelik ve hukuk': 'Licensing & Regulations',
  'Teşvikler, destekler ve vergi': 'Subsidies & Tax',
  'Ajans, reklam, SEO ve web': 'Agency, Ads & SEO',
  'Dental ve diş sağlık turizmi': 'Dental Tourism',
  'Türkiye şehirleri': 'Destinations',
  'Ülke pazarları': 'Target Markets',
  'Fuar, dernek ve akademik içerik': 'Fairs & Associations',
  'Uluslararası Hasta Kazanımı': 'International Patients',
  'Pazarlama Ekonomisi & CAC': 'Marketing Costs',
  'Performans Pazarlama': 'Performance Marketing',
  'Dönüşüm Optimizasyonu (CRO)': 'Conversion Optimisation',
  'CRM & İletişim Operasyonu': 'CRM & Communication',
  'Pazar Rehberleri (UK)': 'Market Guides (UK)',
  'Pazar Rehberleri': 'Market Guides',
  'GEO & Yapay Zekâ Görünürlüğü': 'GEO & AI Visibility',
  'Entity SEO & Otorite': 'Entity SEO',
  'Teknik SEO & Veri Yapısı': 'Technical SEO',
  'Dijital PR & İtibar': 'Digital PR',
  'Mevzuat & Yetki Belgeleri': 'Regulation & Licences',
  'Girişimcilik & Kurulum': 'Starting a Business',
  'Mevzuat & Kavram Analizi': 'Regulation & Terms',
  'Mevzuat & Formlar': 'Regulation & Forms',
  'Maliyet & Bütçe': 'Costs & Budget',
  'Web & Dönüşüm': 'Web & Conversion',
  'Hastane & Klinik Yönetimi': 'Hospital & Clinic Management',
  'SEO & GEO': 'SEO & GEO',
  'Marka Yönetimi': 'Branding',
  'İş Geliştirme': 'Business Development',
};

// İngilizce listede yalnız İngilizcesi olan rehberler, İngilizce başlık ve özetleriyle durur.
export const cardsFor = (isEn: boolean) => isEn
  ? ARTICLE_CARDS.flatMap(({ en, ...card }) => en
    ? [{ ...card, ...en, label: CATEGORY_EN[card.category] ?? 'Guide', readTime: card.readTime.replace(/dk.*/, 'min read') }]
    : [])
  : ARTICLE_CARDS.map((card) => ({ ...card, label: card.category }));
