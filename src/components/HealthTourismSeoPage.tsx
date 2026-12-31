import React from 'react';
import { ArrowRight, Plus } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { AUTHOR_NAME, AUTHOR_PATHS } from '../data/articleAuthor.mjs';
import { AGENCY_GUIDE_PAGE, guideArticleSchema, guideBreadcrumbSchema } from '../data/agencySelectionGuide.mjs';
import { DIGITAL_MARKETING_PAGE } from '../data/digitalMarketingPage.mjs';
import { GEO_AGENCY_PAGE } from '../data/geoAgencyPage.mjs';
import { HOSPITAL_AD_PAGE } from '../data/hospitalAdAgencyPage.mjs';
import { CLINIC_AD_PAGE } from '../data/clinicAdAgencyPage.mjs';
import { HEALTH_AD_PAGE } from '../data/healthAdAgencyPage.mjs';
import { HEALTH_GEO_PAGE } from '../data/healthTourismGeoPage.mjs';
import { HEALTH_SEO_PAGE, plainText, splitLinks } from '../data/healthTourismSeoPage.mjs';
import { PATIENT_DEPARTMENT_GUIDE, PATIENT_DEPARTMENT_GUIDE_EN } from '../data/patientDepartmentGuide.mjs';
import { ukSchemas, ukTrail } from '../data/ukSchemas.mjs';
import type { ServiceItem } from '../data/masterPlanData';
import { EvidenceBox } from './EvidenceBox';
import { TeamNote } from './TeamNote';
import { JsonLdSchema } from './JsonLdSchema';
import { SEOHead } from './SEOHead';
import { FIRST_PUBLISHED } from '../data/firstPublished.mjs';
import { SERVICE_RELATIONS } from '../data/serviceRelations';
import { ArcticBackdrop } from './ui/arctic-backdrop';
import { Breadcrumbs } from './ui/breadcrumbs';
import { PageContents } from './ui/page-contents';
import { SiteImage } from './ui/site-image';

const H2 = 'text-[28px] font-semibold leading-[1.15] text-[var(--om-navy)] sm:text-[38px] text-balance';
const BODY = 'text-[17px] leading-[1.7] text-[var(--om-muted)]';

function Rich({ text }: { text: string }) {
  return (
    <>
      {splitLinks(text).map((part: { text: string; href?: string }, index: number) => part.href
        ? part.href.startsWith('/')
          ? <Link key={index} to={part.href} className="om-focus font-medium text-[var(--om-blue)] underline underline-offset-4 hover:text-[var(--om-blue-deep)]">{part.text}</Link>
          : <a key={index} href={part.href} {...(part.href.startsWith('#') ? {} : { target: '_blank', rel: 'noopener noreferrer' })} className="om-focus font-medium text-[var(--om-blue)] underline underline-offset-4 hover:text-[var(--om-blue-deep)]">{part.text}</a>
        : <React.Fragment key={index}>{part.text}</React.Fragment>)}
    </>
  );
}

/** Article şemasındaki yazar ve tarihlerin okura görünen karşılığı (TECH-15). */
function Byline({ path, updated, lang, legalReview }: { path: string; updated: string; lang: 'tr' | 'en'; legalReview?: string }) {
  const published = (FIRST_PUBLISHED as Record<string, string>)[path];
  const day = (iso: string) => (
    <time dateTime={iso}>{new Intl.DateTimeFormat(lang === 'en' ? 'en-GB' : 'tr-TR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(iso))}</time>
  );
  return (
    <p className="mt-6 flex flex-wrap gap-x-5 gap-y-1 text-[15px] leading-[1.6] text-[var(--om-muted)]">
      <span>{lang === 'en' ? 'Prepared by' : 'Hazırlayan'}: <Link to={AUTHOR_PATHS[lang]} className="om-focus font-medium text-[var(--om-blue)] underline underline-offset-4 hover:text-[var(--om-blue-deep)]">{AUTHOR_NAME}</Link></span>
      {legalReview && <span>{lang === 'en' ? 'Legal review' : 'Hukuki inceleme'}: {legalReview}</span>}
      {published && <span>{lang === 'en' ? 'Published' : 'Yayın'}: {day(published)}</span>}
      {updated !== published && <span>{lang === 'en' ? 'Last updated' : 'Son güncelleme'}: {day(updated)}</span>}
    </p>
  );
}

function DataTable({ head, rows, label }: { head: string[]; rows: string[][]; label: string }) {
  return (
    <div className="mt-8 overflow-x-auto rounded-3xl border border-[var(--om-border)] bg-white" role="region" aria-label={label} tabIndex={0}>
      <table className="w-full min-w-[640px] border-collapse text-left text-[16px] leading-[1.55]">
        <thead className="bg-[var(--om-arctic)] text-[var(--om-navy)]">
          <tr>{head.map(cell => <th key={cell} scope="col" className="px-6 py-4 font-semibold">{cell}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map(row => (
            <tr key={row[0]} className="border-t border-[var(--om-border)] align-top">
              {row.map((cell, index) => (
                <td key={index} className={`px-6 py-4 ${index === 0 ? 'font-medium text-[var(--om-navy)]' : 'text-[var(--om-muted)]'}`}><Rich text={cell} /></td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Okur sorusunun cevabını aldıktan sonra, sayfanın sonuna inmeden ulaşabileceği yardım kutusu (SIRA-02). */
function GuideOffer({ offer, path, onOpenConsultation }: { offer: { title: string; text: string; whatsapp: string }; path: string; onOpenConsultation: () => void }) {
  const open = () => {
    (window as any).gtag?.('event', 'growth_analysis_open', { source: 'guide_offer', page_path: path, language: 'tr' });
    onOpenConsultation();
  };
  return (
    <aside aria-label="Yardım" className="rounded-3xl bg-[var(--om-arctic)] p-7 sm:p-10">
      <p className="text-[22px] font-semibold leading-tight text-[var(--om-navy)] sm:text-[26px]">{offer.title}</p>
      <p className="mt-3 max-w-[640px] text-[17px] leading-[1.7] text-[var(--om-navy)]"><Rich text={offer.text} /></p>
      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
        <button type="button" onClick={open} className="om-btn om-btn-primary">Görüşme planla <ArrowRight size={18} aria-hidden="true" /></button>
        <a href={offer.whatsapp} target="_blank" rel="noopener noreferrer" data-cta="guide_offer" className="om-focus text-[17px] font-medium text-[var(--om-blue)] underline underline-offset-4 hover:text-[var(--om-blue-deep)]">WhatsApp’tan yazın</a>
      </div>
    </aside>
  );
}

const PAGES = { seo: HEALTH_SEO_PAGE, geo: HEALTH_GEO_PAGE, ad: HEALTH_AD_PAGE, clinic: CLINIC_AD_PAGE, hospital: HOSPITAL_AD_PAGE, geoAgency: GEO_AGENCY_PAGE, guide: AGENCY_GUIDE_PAGE, digital: DIGITAL_MARKETING_PAGE, patientUnit: PATIENT_DEPARTMENT_GUIDE, patientUnitEn: PATIENT_DEPARTMENT_GUIDE_EN };

/** Kendi metni olan hizmet sayfaları ve ajans seçimi rehberi aynı düzeni kullanır; rehber Service yerine Article olarak işaretlenir. */
export function HealthTourismSeoPage({ topic = 'seo', guide, onOpenConsultation, children }: { topic?: keyof typeof PAGES; guide?: unknown; onOpenConsultation: () => void; /** Sondaki çağrı kutusunun yerine geçer. */ children?: React.ReactNode }) {
  const page = guide ? guide as typeof PATIENT_DEPARTMENT_GUIDE : PAGES[topic];
  const lang = 'lang' in page && page.lang === 'en' ? 'en' : 'tr';
  const contents = lang === 'en' ? 'Contents' : 'İçindekiler';
  const sources = 'sources' in page ? page.sources : [];
  const relatedPages: string[][] = 'relatedPages' in page ? page.relatedPages as string[][] : [];
  const offer = 'offer' in page ? page.offer as { title: string; text: string; whatsapp: string } | null : null;
  const url = `https://www.overseas.marketing${page.path}`;
  const service = {
    id: page.path.slice(1),
    title: page.serviceName,
    metaDesc: page.description,
    shortDesc: page.description,
    category: page.serviceCategory,
  } as unknown as ServiceItem;
  const hub = SERVICE_RELATIONS[service.id]?.parentHub;
  const isUk = 'market' in page;
  const trail = isUk ? ukTrail(page) : [
    { name: lang === 'en' ? 'Home' : 'Ana Sayfa', to: '/' },
    ...('guide' in page
      ? [{ name: lang === 'en' ? 'Knowledge Center' : 'Bilgi Merkezi', to: '/blog' }]
      : [{ name: lang === 'en' ? 'Services' : 'Hizmetler', to: '/hizmetler' }, ...(hub ? [{ name: lang === 'en' ? hub.titleEn : hub.title, to: hub.url }] : [])]),
  ];

  return (
    <div className="om-page  pb-20 pt-32 sm:pt-40" lang={lang}>
      <ArcticBackdrop />
      <SEOHead title={page.title} description={page.description} canonicalUrl={url} contentLanguage={lang} hasEnAlternate={'hasEnglish' in page} englishOnly={isUk} />
      {isUk ? (
        <Helmet>
          {ukSchemas(page).map(schema => <script key={schema['@type']} type="application/ld+json">{JSON.stringify(schema)}</script>)}
        </Helmet>
      ) : 'guide' in page ? (
        <Helmet>
          <script type="application/ld+json">{JSON.stringify(guideArticleSchema(page))}</script>
          <script type="application/ld+json">{JSON.stringify(guideBreadcrumbSchema(page))}</script>
        </Helmet>
      ) : (
        <JsonLdSchema type="service" service={service} customUrl={url} faqs={page.faq.map(([q, a]) => ({ q, a: plainText(a) }))} />
      )}

      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <Breadcrumbs items={trail} className="mb-6" />
        <header className="max-w-[900px]">
          <h1 className="text-[36px] font-semibold leading-[1.08] text-[var(--om-navy)] sm:text-[56px] text-balance">{page.h1}</h1>
          <p className="mt-6 max-w-[720px] text-[18px] leading-[1.65] text-[var(--om-muted)] sm:text-[20px]">{page.lede}</p>
          {'guide' in page && <Byline path={page.path} updated={page.updated} lang={lang} legalReview={(page as { legalReview?: string }).legalReview} />}
          <button type="button" onClick={onOpenConsultation} className="om-btn om-btn-primary mt-8">
            {page.cta.button} <ArrowRight size={18} aria-hidden="true" />
          </button>
        </header>

        <section className="mt-16 rounded-3xl bg-[var(--om-arctic)] p-7 sm:p-10" aria-labelledby="kisa-cevap">
          <h2 id="kisa-cevap" className="text-[24px] font-semibold leading-tight text-[var(--om-navy)] sm:text-[30px]">{page.answer.title}</h2>
          <p className="mt-4 max-w-[860px] text-[17px] leading-[1.7] text-[var(--om-navy)]"><Rich text={page.answer.text} /></p>
        </section>

        <div className="mt-16 grid gap-12 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-16">
          <PageContents sidebar label={contents} items={[...page.sections, { id: 'sorular', title: page.faqTitle }]} />

          <div className="min-w-0 space-y-20">
            {page.sections.map((section: any, index: number) => (
              <React.Fragment key={section.id}>
              <section id={section.id} className="scroll-mt-32">
                <h2 className={H2}>{section.title}</h2>
                {section.intro && <p className={`mt-5 ${BODY}`}><Rich text={section.intro} /></p>}
                {section.image && (
                  <figure className="mt-8">
                    <SiteImage name={section.image.name} className="block h-auto w-full rounded-3xl border border-[var(--om-border)]" />
                    <figcaption className="mt-3 text-[15px] text-[var(--om-muted)]">{section.image.caption}</figcaption>
                  </figure>
                )}
                {section.table && <DataTable {...section.table} label={section.title} />}
                {section.items && (
                  <div className="mt-6 divide-y divide-[var(--om-border)]">
                    {section.items.map(([title, text]: string[]) => (
                      <div key={title} className="grid gap-2 py-6 sm:grid-cols-[220px_minmax(0,1fr)] sm:gap-8">
                        <h3 className="text-[19px] font-semibold leading-snug text-[var(--om-navy)]">{title}</h3>
                        <p className={BODY}><Rich text={text} /></p>
                      </div>
                    ))}
                  </div>
                )}
                {section.steps && (
                  <ol className="mt-8 space-y-8">
                    {section.steps.map(([title, text]: string[], index: number) => (
                      <li key={title} className="flex gap-5">
                        <span aria-hidden="true" className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[var(--om-arctic)] text-[16px] font-semibold text-[var(--om-blue)]">{index + 1}</span>
                        <div>
                          <h3 className="pt-1.5 text-[19px] font-semibold leading-snug text-[var(--om-navy)]">{title}</h3>
                          <p className={`mt-2 ${BODY}`}><Rich text={text} /></p>
                        </div>
                      </li>
                    ))}
                  </ol>
                )}
                {section.bullets && (
                  <ul className={`mt-6 list-disc space-y-3 pl-5 marker:text-[var(--om-blue)] ${BODY}`}>
                    {section.bullets.map((item: string) => <li key={item}><Rich text={item} /></li>)}
                  </ul>
                )}
                {section.outro && <p className={`mt-6 ${BODY}`}><Rich text={section.outro} /></p>}
              </section>
              {offer && index === Math.min(1, page.sections.length - 1) && <GuideOffer offer={offer} path={page.path} onOpenConsultation={onOpenConsultation} />}
              </React.Fragment>
            ))}

            <EvidenceBox path={page.path} lang={lang} />
            <TeamNote path={page.path} lang={lang} />

            <section id="sorular" className="scroll-mt-32">
              <h2 className={H2}>{page.faqTitle}</h2>
              <div className="mt-6 divide-y divide-[var(--om-border)] border-y border-[var(--om-border)]">
                {page.faq.map(([question, answer]) => (
                  <details key={question} className="group py-5">
                    <summary className="om-focus flex cursor-pointer list-none items-center justify-between gap-6 text-[18px] font-semibold leading-snug text-[var(--om-navy)] [&::-webkit-details-marker]:hidden">
                      {question}
                      <Plus size={20} aria-hidden="true" className="shrink-0 text-[var(--om-blue)] transition-transform group-open:rotate-45" />
                    </summary>
                    <p className={`mt-3 ${BODY}`}><Rich text={answer} /></p>
                  </details>
                ))}
              </div>
            </section>

            {sources.length > 0 && (
              <section>
                <h2 className="text-[24px] font-semibold text-[var(--om-navy)]">{'sourcesTitle' in page && page.sourcesTitle}</h2>
                <ul className={`mt-3 list-disc space-y-2 pl-5 marker:text-[var(--om-blue)] ${BODY}`}>
                  {sources.map(([label, href]) => (
                    <li key={href}><a href={href} target="_blank" rel="noopener" className="om-focus font-medium text-[var(--om-blue)] underline underline-offset-4 hover:text-[var(--om-blue-deep)]">{label}</a></li>
                  ))}
                </ul>
              </section>
            )}

            <section>
              <h2 className="text-[24px] font-semibold text-[var(--om-navy)]">{page.related.title}</h2>
              <p className={`mt-3 ${BODY}`}><Rich text={page.related.text} /></p>
            </section>

            {relatedPages.length > 0 && (
              <nav aria-labelledby="ilgili-sayfalar">
                <h2 id="ilgili-sayfalar" className="text-[24px] font-semibold text-[var(--om-navy)]">{lang === 'en' ? 'Related pages' : 'İlgili sayfalar'}</h2>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {relatedPages.map(([title, to]) => (
                    <li key={to}>
                      <Link to={to} className="om-focus group flex h-full items-center justify-between gap-4 rounded-3xl border border-[var(--om-border)] bg-white/70 px-6 py-5 text-[17px] font-medium leading-snug text-[var(--om-navy)] transition-colors hover:border-[var(--om-blue)] hover:text-[var(--om-blue)]">
                        {title}
                        <ArrowRight size={18} aria-hidden="true" className="shrink-0 text-[var(--om-blue)] transition-transform group-hover:translate-x-1" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
          </div>
        </div>

        {children ?? (
        <section className="mt-20 rounded-3xl bg-[var(--om-navy)] p-8 sm:p-14">
          <h2 className="max-w-[640px] text-[28px] font-semibold leading-[1.15] text-white sm:text-[38px] text-balance">{page.cta.title}</h2>
          <p className="mt-4 max-w-[560px] text-[17px] leading-[1.65] text-white/80">{page.cta.text}</p>
          <button type="button" onClick={onOpenConsultation} className="om-btn om-btn-primary mt-8">
            {page.cta.button} <ArrowRight size={18} aria-hidden="true" />
          </button>
        </section>
        )}
      </div>
    </div>
  );
}
