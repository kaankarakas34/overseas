import React, { useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { flushSync } from 'react-dom';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { DICTIONARY_CATEGORIES, DICTIONARY_SOURCES, DICTIONARY_TERMS, dictionaryGuides } from '../data/dictionaryTerms.mjs';
import { SEOHead } from './SEOHead';
import { ArcticBackdrop } from './ui/arctic-backdrop';
import { Breadcrumbs } from './ui/breadcrumbs';
import { SheenPillButton } from './ui/sheen-pill-button';

const URL = 'https://www.overseas.marketing/sozluk';
const TEXT = {
  tr: {
    title: 'Sağlık Turizmi Sözlüğü: Pazarlama, SEO ve CRM Terimleri',
    description: 'CPL, CPPA, lead, landing page, medikal SEO, GEO, hreflang ve yetki belgesi ne demek? Sağlık turizmi terimlerinin kısa ve açık tanımları.',
    h1: 'Sağlık turizmi ve dijital pazarlama sözlüğü',
    lede: `Klinik, hastane ve aracı kuruluşların reklam, SEO ve başvuru takibinde karşılaştığı ${DICTIONARY_TERMS.length} terimin kısa tanımı, neden önemli olduğu ve nasıl ölçüldüğü.`,
    home: 'Ana Sayfa', blog: 'Bilgi Merkezi', name: 'Sağlık Turizmi Sözlüğü',
    search: 'Terim ara', placeholder: 'CPL, GEO, yetki belgesi…', filter: 'Konu', all: 'Tümü', count: 'terim',
    why: 'Neden önemli?', how: 'Nasıl ölçülür veya uygulanır?', related: 'İlgili terimler:',
    empty: 'Bu aramaya uyan terim yok.', clear: 'Bütün terimleri göster', guides: 'İlgili rehberler', sources: 'Kaynaklar', checked: 'Son güncelleme: 27 Aralık 2026',
    ctaTitle: 'Bu terimler kliniğinizde neyi değiştirir?', ctaText: 'Hangi sayıyı izlediğinizi anlatın, reklam ve başvuru düzeninizde ilk neye bakılacağını birlikte belirleyelim.', cta: 'Görüşme planla',
  },
  en: {
    title: 'Health Tourism Glossary: Marketing, SEO and CRM Terms',
    description: 'What do CPL, CPPA, lead, landing page, medical SEO, GEO and hreflang mean? Short, clear definitions of health tourism marketing terms.',
    h1: 'Health tourism and digital marketing glossary',
    lede: `Short definitions of ${DICTIONARY_TERMS.length} terms clinics, hospitals and facilitators meet in advertising, SEO and enquiry follow-up, with why they matter and how they are measured.`,
    home: 'Home', blog: 'Knowledge Center', name: 'Health Tourism Glossary',
    search: 'Search terms', placeholder: 'CPL, GEO, certificate…', filter: 'Topic', all: 'All', count: 'terms',
    why: 'Why does it matter?', how: 'How is it measured or used?', related: 'Related terms:',
    empty: 'No term matches this search.', clear: 'Show all terms', guides: 'Related guides', sources: 'Sources', checked: 'Last updated: 27 December 2026',
    ctaTitle: 'What do these terms change in your clinic?', ctaText: 'Tell us which numbers you follow, and we will work out together what to look at first in your ads and enquiries.', cta: 'Plan a call',
  },
};

/** Büyük İ ile küçük i aynı sayılsın diye Türkçe kurala göre küçültür. */
const fold = (value: string) => value.toLocaleLowerCase('tr').replace(/ı/g, 'i');

export const DictionaryPage: React.FC<{ onOpenConsultation?: () => void }> = ({ onOpenConsultation }) => {
  const { isEn } = useLanguage();
  const lang = isEn ? 'en' : 'tr';
  const at = isEn ? 1 : 0;
  const t = TEXT[lang];
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const clear = () => { setQuery(''); setCategory(''); };

  const terms = DICTIONARY_TERMS.filter(({ category: group, tr, en }) =>
    (!category || group === category) && fold(`${tr.name} ${en.name} ${isEn ? en.answer : tr.answer}`).includes(fold(query.trim())));

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [[t.home, 'https://www.overseas.marketing'], [t.blog, 'https://www.overseas.marketing/blog'], [t.name, URL]]
      .map(([name, item], index) => ({ '@type': 'ListItem', position: index + 1, name, item })),
  };
  const termSchema = {
    '@context': 'https://schema.org',
    '@type': 'DefinedTermSet',
    '@id': `${URL}#terms`,
    name: t.h1,
    description: t.description,
    url: URL,
    inLanguage: lang,
    hasDefinedTerm: DICTIONARY_TERMS.map(term => ({
      '@type': 'DefinedTerm',
      '@id': `${URL}#${term.slug}`,
      name: term[lang].name,
      alternateName: term[isEn ? 'tr' : 'en'].name,
      description: term[lang].answer,
      inDefinedTermSet: `${URL}#terms`,
    })),
  };

  return (
    <div className="om-page pb-20 pt-32 text-left sm:pt-40" lang={lang}>
      <ArcticBackdrop />
      <SEOHead title={t.title} description={t.description} canonicalUrl={URL} contentLanguage={lang} />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(termSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      </Helmet>

      <div className="mx-auto max-w-[1000px] px-5 sm:px-8">
        <Breadcrumbs items={[{ name: t.home, to: '/' }, { name: t.blog, to: '/blog' }]} className="mb-6" />
        <h1 className="text-[36px] font-semibold leading-[1.08] text-[var(--om-navy)] text-balance sm:text-[56px]">{t.h1}</h1>
        <p className="mt-6 max-w-[720px] text-[18px] leading-[1.65] text-[var(--om-muted)] sm:text-[20px]">{t.lede}</p>

        <div className="mt-10 grid gap-4 sm:grid-cols-[minmax(0,1fr)_260px]">
          <label className="block text-[15px] font-medium text-[var(--om-navy)]">
            {t.search}
            <span className="relative mt-2 block">
              <Search size={18} aria-hidden="true" className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-[var(--om-muted)]" />
              <input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder={t.placeholder} className="om-focus h-[52px] w-full rounded-full border border-[var(--om-border)] bg-white pl-12 pr-5 text-[16px] text-[var(--om-navy)]" />
            </span>
          </label>
          <label className="block text-[15px] font-medium text-[var(--om-navy)]">
            {t.filter}
            <select value={category} onChange={event => setCategory(event.target.value)} className="om-focus mt-2 h-[52px] w-full rounded-full border border-[var(--om-border)] bg-white px-5 text-[16px] text-[var(--om-navy)]">
              <option value="">{t.all}</option>
              {Object.entries(DICTIONARY_CATEGORIES).map(([key, names]) => <option key={key} value={key}>{names[at]}</option>)}
            </select>
          </label>
        </div>
        <p role="status" className="mt-5 text-[15px] text-[var(--om-muted)]">{terms.length} {t.count}</p>

        {terms.length === 0 && (
          <div className="mt-10">
            <p className="mb-5 text-[17px] text-[var(--om-muted)]">{t.empty}</p>
            <SheenPillButton onClick={clear}>{t.clear}</SheenPillButton>
          </div>
        )}

        <dl className="mt-6 divide-y divide-[var(--om-border)]">
          {terms.map(({ slug, category: group, tr, en, related, link }) => {
            const own = isEn ? en : tr;
            return (
              <div key={slug} id={slug} className="scroll-mt-32 py-10">
                <dt className="text-[24px] font-semibold leading-tight text-[var(--om-navy)] sm:text-[28px]">
                  {own.name}
                  <span className="mt-1.5 block text-[15px] font-normal text-[var(--om-muted)]">
                    {!isEn && en.name !== tr.name && <><span lang="en">{en.name}</span> · </>}{DICTIONARY_CATEGORIES[group as keyof typeof DICTIONARY_CATEGORIES][at]}
                  </span>
                </dt>
                <dd className="mt-4">
                  <p className="max-w-[820px] text-[18px] leading-[1.65] text-[var(--om-navy)]">{own.answer}</p>
                  <div className="mt-6 grid gap-6 md:grid-cols-2 md:gap-10">
                    {[[t.why, own.why], [t.how, own.how]].map(([title, text]) => (
                      <div key={title}>
                        <p className="text-[16px] font-semibold text-[var(--om-navy)]">{title}</p>
                        <p className="mt-1.5 text-[16px] leading-[1.65] text-[var(--om-muted)]">{text}</p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 text-[15px]">
                    <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[var(--om-muted)]">
                      {t.related}
                      {related.map(item => (
                        // Bağlantı verilen terim filtrede gizliyse önce liste açılır.
                        <a key={item} href={`#${item}`} onClick={() => { if (!document.getElementById(item)) flushSync(clear); }} className="om-focus py-1 text-[var(--om-blue)] underline underline-offset-4">
                          {DICTIONARY_TERMS.find(other => other.slug === item)![lang].name}
                        </a>
                      ))}
                    </p>
                    <Link to={link[0]} className="om-focus inline-flex items-center gap-2 py-1 font-medium text-[var(--om-blue)]">{link[at + 1]} <ArrowRight size={16} aria-hidden="true" /></Link>
                  </div>
                </dd>
              </div>
            );
          })}
        </dl>

        <div className="mt-10 grid gap-10 md:grid-cols-2">
          <section>
            <h2 className="text-[24px] font-semibold text-[var(--om-navy)]">{t.guides}</h2>
            <ul className="mt-4 space-y-2 text-[17px]">
              {dictionaryGuides.map(guide => <li key={guide.url}><Link to={guide.url} className="om-focus text-[var(--om-blue)] underline underline-offset-4">{guide.title[at]}</Link></li>)}
            </ul>
          </section>
          <section>
            <h2 className="text-[24px] font-semibold text-[var(--om-navy)]">{t.sources}</h2>
            <ul className="mt-4 space-y-2 text-[16px]">
              {DICTIONARY_SOURCES.map(source => <li key={source[2]}><a href={source[2]} target="_blank" rel="noopener noreferrer" className="om-focus text-[var(--om-blue)] underline underline-offset-4">{source[at]}</a></li>)}
            </ul>
            <p className="mt-4 text-[15px] text-[var(--om-muted)]">{t.checked}</p>
          </section>
        </div>

        <section className="mt-16 rounded-3xl bg-[var(--om-arctic)] p-7 sm:p-10">
          <h2 className="text-[28px] font-semibold leading-[1.15] text-[var(--om-navy)] text-balance sm:text-[34px]">{t.ctaTitle}</h2>
          <p className="mt-4 max-w-[640px] text-[17px] leading-[1.7] text-[var(--om-muted)]">{t.ctaText}</p>
          <button type="button" onClick={onOpenConsultation} className="om-btn om-btn-primary mt-7">{t.cta} <ArrowRight size={18} aria-hidden="true" /></button>
        </section>
      </div>
    </div>
  );
};
