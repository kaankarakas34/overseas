export const PROFILE_TITLE = 'Healthcare & Health Tourism Growth Systems Architect';
export const PROFILE_LINKEDIN = 'https://www.linkedin.com/in/kaan-karakas';
export const PROFILE_PUBLICATIONS = 'https://www.saglikturizmiradari.com/yazar/kaan-karakas';

export const PROFILE_PAGES = {
  tr: {
    path: '/ekip/kaan-karakas',
    title: 'Kaan Karakaş | Sağlık Turizmi Growth Systems Architect',
    h1: 'Kaan Karakaş Kimdir? Sağlık Turizmi ve Sağlık Pazarlaması Growth Systems Architect',
    description: 'Kaan Karakaş, Overseas Marketing kurucusu; sağlık turizmi dijital pazarlaması, growth hacking, lead generation, doktor markası, yapay zekâ ve büyüme sistemleri uzmanıdır.',
    subtitle: `${PROFILE_TITLE} | Overseas Marketing Kurucusu`
  },
  en: {
    path: '/en/kaan-karakas',
    title: 'Kaan Karakaş | Healthcare & Medical Tourism Growth Systems Architect',
    h1: 'Who is Kaan Karakaş? Healthcare & Medical Tourism Growth Systems Architect',
    description: 'Founder of Overseas Marketing, specializing in medical tourism marketing, healthcare growth systems, international patient acquisition, doctor branding, AI and automation.',
    subtitle: `${PROFILE_TITLE} | Founder of Overseas Marketing`
  }
};

const domain = 'https://www.overseas.marketing';

// Görünen sayfa yolu, BreadcrumbList verisi ve statik HTML aynı basamakları kullanır.
export const PROFILE_TRAIL = {
  tr: [{ name: 'Ana Sayfa', to: '/' }, { name: 'Hakkımızda', to: '/hakkimizda' }],
  en: [{ name: 'Home', to: '/' }, { name: 'About Us', to: '/hakkimizda' }]
};
export const PROFILE_OTHER_LANGUAGE = {
  tr: { language: 'en', to: PROFILE_PAGES.en.path, label: 'Read this profile in English' },
  en: { language: 'tr', to: PROFILE_PAGES.tr.path, label: 'Bu profili Türkçe okuyun' }
};
export const PROFILE_URLS = {
  tr: domain + PROFILE_PAGES.tr.path,
  en: domain + PROFILE_PAGES.en.path
};
export const PROFILE_PERSON_ID = `${PROFILE_URLS.tr}/#person`;

const expertise = {
  tr: [
    'Sağlık pazarlaması', 'Sağlık turizmi', 'Growth hacking', 'Lead generation',
    'Uluslararası hasta kazanımı', 'Doktor markalaşması', 'Yapay zekâ', 'Yazılım entegrasyonu',
    'CRM', 'Revenue Operations', 'Satış otomasyonu', 'SEO', 'Generative Engine Optimization'
  ],
  en: [
    'Healthcare marketing', 'Medical tourism', 'Growth hacking', 'Lead generation',
    'International patient acquisition', 'Doctor personal branding', 'Artificial intelligence',
    'Software integration', 'CRM', 'Revenue operations', 'Sales automation', 'SEO', 'Generative Engine Optimization'
  ]
};

export function buildProfileSchema(language, organizationIdentity) {
  const url = PROFILE_URLS[language];
  const { title, description } = PROFILE_PAGES[language];
  const { '@context': context, ...organization } = organizationIdentity;
  const profileId = `${url}#profile`;
  const breadcrumbId = `${url}#breadcrumbs`;

  return {
    '@context': context,
    '@graph': [
      {
        '@type': 'ProfilePage',
        '@id': profileId,
        url,
        name: title,
        description,
        inLanguage: language,
        mainEntity: { '@id': PROFILE_PERSON_ID },
        breadcrumb: { '@id': breadcrumbId }
      },
      {
        '@type': 'Person',
        '@id': PROFILE_PERSON_ID,
        name: 'Kaan Karakaş',
        url: PROFILE_URLS.tr,
        jobTitle: PROFILE_TITLE,
        description,
        worksFor: { '@id': organization['@id'] },
        knowsAbout: expertise[language],
        sameAs: [PROFILE_LINKEDIN, PROFILE_PUBLICATIONS],
        mainEntityOfPage: { '@id': profileId }
      },
      { ...organization, founder: { '@id': PROFILE_PERSON_ID } },
      {
        '@type': 'BreadcrumbList',
        '@id': breadcrumbId,
        itemListElement: [
          ...PROFILE_TRAIL[language].map((item, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: item.name,
            item: item.to === '/' ? domain : domain + item.to
          })),
          { '@type': 'ListItem', position: PROFILE_TRAIL[language].length + 1, name: 'Kaan Karakaş', item: url }
        ]
      }
    ]
  };
}
