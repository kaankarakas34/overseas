import { Helmet } from 'react-helmet-async';
import type { Language } from '../context/LanguageContext';
import { PROFILE_PAGES, PROFILE_URLS, buildProfileSchema } from '../data/kaanProfile.mjs';
import organizationIdentity from '../data/organizationIdentity.json';
import profileTr from '../data/kaanProfile.tr.html?raw';
import profileEn from '../data/kaanProfile.en.html?raw';
import { SEOHead } from './SEOHead';

const profileContent = { tr: profileTr, en: profileEn };

export function AuthorProfilePage({ language }: { language: Language }) {
  const { title, description, h1, subtitle } = PROFILE_PAGES[language];
  const schema = buildProfileSchema(language, organizationIdentity);

  return (
    <>
      <SEOHead
        title={title}
        description={description}
        canonicalUrl={PROFILE_URLS[language]}
        localizedUrls={PROFILE_URLS}
        contentLanguage={language}
        ogType="profile"
      />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
      </Helmet>
      <article className="author-profile" lang={language}>
        <header className="author-profile__intro">
          <h1>{h1}</h1>
          <p>{subtitle}</p>
        </header>
        <div className="author-profile__content" dangerouslySetInnerHTML={{ __html: profileContent[language] }} />
      </article>
    </>
  );
}
