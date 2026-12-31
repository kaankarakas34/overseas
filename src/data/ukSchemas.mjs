// İngiltere sayfalarının sayfa yolu ve yapısal verisi. Sayfa metni ukPages.mjs dosyasındadır; diğer rehberlere yüklenmesin diye ayrıdır.
const DOMAIN = 'https://www.overseas.marketing';
export const UK_HUB = '/en/healthcare-marketing-agency';
export const UK_DENTAL = '/en/dental-marketing-agency';
export const UK_COSMETIC = '/en/cosmetic-surgery-marketing-agency';
export const UK_HAIR = '/en/hair-transplant-marketing-agency';
export const UK_EYE = '/en/eye-clinic-marketing-agency';
export const UK_FERTILITY = '/en/fertility-clinic-marketing-agency';
/** Form penceresi bu adreslerde İngiltere'deki kliniğe göre sorular sorar. */
export const isUkPath = path => [UK_HUB, UK_DENTAL, UK_COSMETIC, UK_HAIR, UK_EYE, UK_FERTILITY].includes(path.replace(/\/+$/, ''));

/** Görünen sayfa yolu; BreadcrumbList aynı basamakları kullanır. */
export const ukTrail = page => [{ name: 'Home', to: '/' }, ...(page.path === UK_HUB ? [] : [{ name: 'Healthcare marketing for UK clinics', to: UK_HUB }])];

const plain = text => text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
export const ukSchemas = page => [
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: page.serviceName,
    description: page.description,
    serviceType: page.serviceCategory,
    areaServed: { '@type': 'Country', name: 'United Kingdom' },
    provider: { '@type': 'ProfessionalService', '@id': `${DOMAIN}/#organization`, name: 'Overseas Marketing', url: DOMAIN },
    url: DOMAIN + page.path,
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: page.faq.map(([name, text]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text: plain(text) } })),
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [...ukTrail(page), { name: page.h1, to: page.path }].map(({ name, to }, index) => ({ '@type': 'ListItem', position: index + 1, name, item: DOMAIN + to })),
  },
];
