import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown } from 'lucide-react';
import hub from '../data/marketsHub.json';
import specialties from '../data/specialtiesHub.json';
import families from '../data/serviceFamilies.json';
import { SEOHead } from './SEOHead';
import { ArcticBackdrop } from './ui/arctic-backdrop';
import { JsonLdSchema } from './JsonLdSchema';
import { useLanguage } from '../context/LanguageContext';

interface MarketsPageProps {
  onOpenConsultation: () => void;
}

const focus = 'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-om-blue';
const section = 'mx-auto w-full max-w-[1320px] px-5 sm:px-8 mb-20 text-left';
const heading = 'text-[clamp(28px,3.4vw,42px)] font-bold leading-[1.12] text-om-navy text-balance mb-5';

export const MarketsPage = ({ onOpenConsultation }: MarketsPageProps) => {
  const { isEn } = useLanguage();
  const lang = isEn ? 'en' : 'tr';
  const copy = hub.copy[lang];
  const href = (url: string) => isEn ? `${url}?lang=en` : url;
  const openAnalysis = () => {
    try {
      const tag = (window as Window & { gtag?: (command: string, name: string, params: Record<string, string>) => void }).gtag;
      tag?.('event', 'growth_analysis_open', { source: 'markets_hub', page_path: '/ulkeler', language: lang });
    } catch { /* The consultation form must also work when analytics is unavailable. */ }
    onOpenConsultation();
  };
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <div data-markets-hub className="om-page min-h-screen overflow-x-clip pt-28 pb-24 text-om-navy sm:pt-32">
      <ArcticBackdrop />
      <SEOHead title={copy.title} description={copy.description} canonicalUrl="https://www.overseas.marketing/ulkeler" />
      <JsonLdSchema customTitle={copy.directory} customUrl="https://www.overseas.marketing/ulkeler" faqs={copy.faqs}
        customBreadcrumbs={[{ name: copy.home, item: 'https://www.overseas.marketing' }, { name: copy.directory, item: 'https://www.overseas.marketing/ulkeler' }]} />

      <section className={`${section} pt-4`}>
        <nav aria-label={isEn ? 'Breadcrumb' : 'İçerik yolu'} className="mb-8 text-[16px] text-om-muted">
          <ol className="flex flex-wrap items-center gap-2">
            <li><Link to={href('/')} className={`hover:underline underline-offset-4 ${focus}`}>{copy.home}</Link></li>
            <li aria-hidden="true">/</li><li aria-current="page">{copy.directory}</li>
          </ol>
        </nav>
        <h1 className="mb-6 text-[clamp(36px,4.8vw,62px)] font-bold leading-[1.07] text-om-navy text-balance max-w-5xl">{copy.h1}</h1>
        <p className="text-[18px] text-om-muted max-w-[70ch] leading-relaxed mb-8">{copy.intro}</p>
        <button type="button" onClick={openAnalysis} className={`om-btn om-btn-primary ${focus}`}>
          {copy.cta}<ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
        </button>
      </section>

      <section className={section} aria-labelledby="market-guides-title">
        <h2 id="market-guides-title" className={heading}>{copy.directoryTitle}</h2>
        <p className="text-base text-om-muted max-w-[70ch] leading-relaxed mb-8">{copy.directoryIntro}</p>
        <div className="grid md:grid-cols-2 gap-6">{hub.markets.map(market => <article key={market.slug} data-market={market.slug} className="om-glass p-6 sm:p-8 flex flex-col">
          <h3 className="text-2xl font-semibold mb-3">{market[lang]}</h3>
          <p className="text-base text-om-muted leading-relaxed mb-6">{market.summary[lang]}</p>
          <p className="text-[16px] font-semibold mb-3">{copy.branchLinks}</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-3 text-[16px] mb-8">{market.branches.map(slug => {
            const branch = specialties.branches.find(item => item.slug === slug)!;
            return <li key={slug}><Link to={href('/' + slug)} className={`text-om-blue underline underline-offset-4 ${focus}`}>{branch[lang]}</Link></li>;
          })}</ul>
          <Link to={href('/' + market.slug)} className={`mt-auto inline-flex items-center gap-2 text-[16px] font-semibold text-om-blue hover:underline underline-offset-4 ${focus}`}>
            <span>{copy.detail}<span className="sr-only">: {market[lang]}</span></span><ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </Link>
        </article>)}</div>
      </section>

      <section className={section} aria-labelledby="market-plan-title">
        <h2 id="market-plan-title" className={heading}>{copy.matrixTitle}</h2>
        <p className="text-base text-om-muted max-w-[70ch] leading-relaxed mb-6">{copy.matrixIntro}</p>
        <div role="region" aria-labelledby="market-plan-title" tabIndex={0} className={`overflow-x-auto om-glass ${focus}`}>
          <table className="w-full min-w-[640px] text-left text-[16px]">
            <caption className="sr-only">{copy.matrixTitle}</caption>
            <thead><tr className="bg-om-arctic">{copy.matrixColumns.map(label => <th key={label} scope="col" className="px-5 py-4 font-semibold">{label}</th>)}</tr></thead>
            <tbody>{hub.markets.map(market => <tr key={market.slug} className="border-t border-om-border align-top">
              <th scope="row" className="px-5 py-4 font-semibold"><Link to={href('/' + market.slug)} className={`text-om-blue hover:underline underline-offset-4 ${focus}`}>{market[lang]}</Link></th>
              <td className="px-5 py-4">{market.question[lang]}</td><td className="px-5 py-4 text-om-muted">{market.input[lang]}</td>
            </tr>)}</tbody>
          </table>
        </div>
      </section>

      <section className={section}>
        <h2 className={heading}>{copy.expansionTitle}</h2>
        <p className="text-base text-om-muted max-w-[70ch] leading-relaxed mb-8">{copy.expansionIntro}</p>
        <dl className="grid md:grid-cols-3 gap-6">{copy.expansionGroups.map(([name, list]) => <div key={name} className="om-glass p-6">
          <dt className="text-lg font-semibold mb-2">{name}</dt><dd className="text-base text-om-muted leading-relaxed">{list}</dd>
        </div>)}</dl>
        <p className="mt-6 text-base text-om-muted max-w-[70ch] leading-relaxed">{copy.expansionNote}</p>
        <p className="mt-2 text-[16px]"><a href={copy.expansionSource[1]} target="_blank" rel="noopener noreferrer" className={`text-om-blue underline underline-offset-4 ${focus}`}>{copy.expansionSource[0]}</a></p>
        <h3 className="mt-10 mb-4 text-xl font-semibold">{copy.guidesTitle}</h3>
        <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-3 text-[16px] max-w-4xl">{copy.guides.map(([url, name]) => <li key={url}>
          <Link to={href(url)} className={`text-om-blue underline underline-offset-4 ${focus}`}>{name}</Link>
        </li>)}</ul>
      </section>

      <section className={section}>
        <div className="rounded-2xl bg-om-navy p-6 text-white sm:p-12">
          <h2 className="mb-4 text-[clamp(28px,3.4vw,42px)] font-bold leading-[1.12] text-white text-balance">{copy.reviewTitle}</h2>
          <p className="text-base text-white/85 max-w-[70ch] leading-relaxed mb-8">{copy.reviewIntro}</p>
          <div className="grid sm:grid-cols-2 gap-8">{copy.reviews.map(item => <div key={item.title}>
            <h3 className="font-semibold mb-2">{item.title}</h3><p className="text-base text-white/85 leading-relaxed">{item.text}</p>
          </div>)}</div>
        </div>
      </section>

      <section className={section}>
        <h2 className={heading}>{copy.specialtiesTitle}</h2>
        <p className="text-base text-om-muted max-w-[70ch] leading-relaxed mb-6">{copy.specialtiesIntro}</p>
        <Link to={href('/sektorler')} className={`inline-flex items-center gap-2 text-om-blue font-semibold hover:underline underline-offset-4 ${focus}`}>{copy.specialtiesLink}<ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" /></Link>
      </section>

      <section className={section}>
        <h2 className={heading}>{copy.servicesTitle}</h2>
        <p className="text-base text-om-muted max-w-[70ch] leading-relaxed mb-8">{copy.servicesIntro}</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">{families.map(family => <article key={family.id} data-market-service={family.id} className="om-glass p-6 flex flex-col">
          <h3 className="text-lg font-semibold mb-3">{family.name[lang]}</h3><p className="text-base text-om-muted leading-relaxed mb-5">{family.description[lang]}</p>
          <Link to={href(family.url)} className={`mt-auto inline-flex items-center gap-2 text-[16px] font-semibold text-om-blue hover:underline underline-offset-4 ${focus}`}>
            {copy.serviceLink}<span className="sr-only">: {family.name[lang]}</span><ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </article>)}</div>
      </section>

      <section className={section}>
        <h2 className={heading}>{copy.faqTitle}</h2>
        <div className="max-w-4xl space-y-4">{copy.faqs.map((faq, index) => <div key={index} className="om-glass">
          <h3><button type="button" id={`market-faq-${index}`} aria-expanded={openFaqIndex === index} aria-controls={`market-answer-${index}`}
            onClick={() => setOpenFaqIndex(current => current === index ? null : index)}
            className={`w-full p-5 sm:p-6 text-left font-semibold flex items-center justify-between gap-4 rounded-2xl ${focus}`}>
            {faq.q}<ChevronDown aria-hidden="true" className={`w-5 h-5 shrink-0 ${openFaqIndex === index ? 'rotate-180' : ''}`} />
          </button></h3>
          <div id={`market-answer-${index}`} role="region" aria-labelledby={`market-faq-${index}`} hidden={openFaqIndex !== index} className="px-5 sm:px-6 pb-6 text-base text-om-muted leading-relaxed">{faq.a}</div>
        </div>)}</div>
      </section>

      <section className="mx-auto w-full max-w-[1320px] px-5 sm:px-8">
        <div className="rounded-2xl bg-om-navy p-6 text-white sm:p-12">
          <h2 className="mb-4 text-[clamp(28px,3.4vw,42px)] font-bold leading-[1.12] text-white text-balance">{copy.ctaTitle}</h2>
          <p className="text-base text-white/85 leading-relaxed max-w-[70ch] mb-6">{copy.ctaText}</p>
          <button type="button" onClick={openAnalysis} className={`om-btn om-btn-primary ${focus}`}>
            {copy.cta}<ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </section>
    </div>
  );
};
