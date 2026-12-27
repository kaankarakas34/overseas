import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import type { Language } from '../context/LanguageContext';
import { PROFILE_OTHER_LANGUAGE, PROFILE_PAGES, PROFILE_TRAIL, PROFILE_URLS, buildProfileSchema } from '../data/kaanProfile.mjs';
import organizationIdentity from '../data/organizationIdentity.json';
import profileTr from '../data/kaanProfile.tr.html?raw';
import profileEn from '../data/kaanProfile.en.html?raw';
import { SEOHead } from './SEOHead';
import { Breadcrumbs } from './ui/breadcrumbs';

const profileContent = { tr: profileTr, en: profileEn };

export function AuthorProfilePage({ language }: { language: Language }) {
  const { title, description, h1, subtitle } = PROFILE_PAGES[language];
  const other = PROFILE_OTHER_LANGUAGE[language];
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
          <Breadcrumbs items={PROFILE_TRAIL[language]} className="mb-6" />
          <h1>{h1}</h1>
          <p>{subtitle}</p>
        </header>
        <div className="author-profile__content" dangerouslySetInnerHTML={{ __html: profileContent[language] }} />
        <div className="author-profile__content">
          <p><Link to={other.to} lang={other.language} hrefLang={other.language}>{other.label}</Link></p>
        </div>
      </article>
    </>
  );
}
