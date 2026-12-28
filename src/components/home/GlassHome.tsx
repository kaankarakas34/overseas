import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { GlowButton } from '@/components/ui/glow-button';
import { ArcticBackdrop } from '@/components/ui/arctic-backdrop';
import { JsonLdSchema } from '../JsonLdSchema';
import { SheenPillLink } from '@/components/ui/sheen-pill-button';
import { ArrowRight, ArrowUpRight, Check, Plus } from 'lucide-react';
import {
  hero, partners, references, services, cases, doctor, visibility, crm, scope, quality, method, working, dataCenter, faq, finalCta, brandImages,
} from './homeContent';

// Overseas brand kit v1.0: Arctic Blue Medical Growth Editorial, light glass.
const HeroGlobe = lazy(() => import('./HeroGlobe'));

const globePlace = <div aria-hidden="true" className="mx-auto aspect-square w-[min(580px,100%)]" />;

// Küre sayfanın açılışını bekletmesin: ekrana yaklaşınca ve tarayıcı boşa çıkınca yüklenir. Yeri baştan ayrıldığı için sayfa kaymaz.
const DeferredGlobe: React.FC = () => {
  const place = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);
  useEffect(() => {
    if (!place.current) return;
    let cancel = () => {};
    const whenIdle = () => {
      if ('requestIdleCallback' in window) {
        const id = window.requestIdleCallback(() => setShow(true), { timeout: 2000 });
        cancel = () => window.cancelIdleCallback(id);
      } else {
        const id = setTimeout(() => setShow(true), 300);
        cancel = () => clearTimeout(id);
      }
    };
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      observer.disconnect();
      if (document.readyState === 'complete') whenIdle();
      else {
        window.addEventListener('load', whenIdle, { once: true });
        cancel = () => window.removeEventListener('load', whenIdle);
      }
    }, { rootMargin: '200px' });
    observer.observe(place.current);
    return () => { observer.disconnect(); cancel(); };
  }, []);
  return <div ref={place}>{show ? <Suspense fallback={globePlace}><HeroGlobe /></Suspense> : globePlace}</div>;
};

interface GlassHomeProps {
  onOpenConsultation: () => void;
}

const wrap = 'mx-auto w-full max-w-[1320px] px-5 sm:px-8';
const h2Class = 'text-[clamp(30px,4.2vw,52px)] font-bold leading-[1.1] text-om-navy';
const bodyClass = 'text-[17px] leading-[1.6] text-om-muted sm:text-lg';

function track(event: string, fields: Record<string, string>) {
  try { (window as Window & { gtag?: (...args: unknown[]) => void }).gtag?.('event', event, fields); }
  catch { /* Analytics must not interrupt the page. */ }
}

const Kicker: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <p className="text-[15px] font-semibold text-om-blue">{children}</p>
);

const TextLink: React.FC<{ to: string; children: React.ReactNode }> = ({ to, children }) => (
  <Link to={to} className="om-focus group inline-flex min-h-11 items-center gap-1.5 text-[15px] font-semibold text-om-navy">
    <span className="om-link">{children}</span>
    <ArrowRight aria-hidden="true" className="h-4 w-4 text-om-blue transition-transform group-hover:translate-x-0.5" />
  </Link>
);

// Cümle içinde virgülle ayrılan sayfa bağlantıları: "diş, saç ekimi ve göz."
const InlineLinks: React.FC<{ items: { label: string; href: string }[] }> = ({ items }) => (
  <>
    {items.map((item, i) => (
      <React.Fragment key={item.href}>
        {i > 0 && (i === items.length - 1 ? ' ve ' : ', ')}
        <Link to={item.href} className="om-focus font-semibold text-om-navy underline decoration-om-blue/40 underline-offset-4 hover:text-om-blue">{item.label}</Link>
      </React.Fragment>
    ))}
  </>
);

// Art-directed picture: separate mobile 4:5 file below 768px.
const BrandPicture: React.FC<{ image: { desktop: string; mobile: string }; className?: string; loading?: 'lazy' | 'eager' }> = ({ image, className = '', loading = 'lazy' }) => (
  <picture>
    <source media="(max-width: 767px)" srcSet={image.mobile} width={1122} height={1402} />
    <img src={image.desktop} alt="" width={1672} height={941} loading={loading} decoding="async" className={className} />
  </picture>
);

export const GlassHome: React.FC<GlassHomeProps> = ({ onOpenConsultation }) => {
  const openAnalysis = (source: string) => {
    track('growth_analysis_open', { source, page_path: '/', language: 'tr' });
    onOpenConsultation();
  };

  return (
    <div className="om-page overflow-x-clip">
      <JsonLdSchema type="home" faqs={faq.items.map(({ q, a }) => ({ q, a }))} />
      {/* Fixed arctic ground the glass refracts */}
      <ArcticBackdrop />
      {/* 01 — Hero: globe left, message right */}
      <section aria-labelledby="hero-title" className="om-hero-ground relative flex min-h-[100svh] items-center pt-28 pb-16 lg:pt-32">
        <div className={`${wrap} grid items-center gap-10 lg:grid-cols-12 lg:gap-12`}>
          <div className="om-enter order-2 lg:order-1 lg:col-span-6" style={{ animationDelay: '120ms' }}>
            <div className="relative mx-auto max-w-[580px]">
              <div aria-hidden="true" className="absolute inset-[8%] rounded-full bg-om-glacier/50 blur-3xl" />
              <DeferredGlobe />
            </div>
          </div>

          <div className="om-enter order-1 space-y-7 lg:order-2 lg:col-span-6">
            <p className="om-glass inline-flex items-center gap-2 !rounded-full px-4 py-2 text-[15px] font-medium text-om-navy">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-om-blue" />
              {hero.eyebrow}
            </p>
            <h1 id="hero-title" className="text-[clamp(40px,6vw,84px)] font-bold leading-[1.04] text-om-navy">
              {hero.h1}
            </h1>
            <p className="text-[clamp(20px,2vw,26px)] font-semibold leading-snug text-om-navy">{hero.subtitle}</p>
            <p className={`max-w-xl ${bodyClass}`}>{hero.text}</p>
            <div className="flex flex-col gap-3 pt-1 sm:flex-row">
              <GlowButton label={hero.primaryCta} onClick={() => openAnalysis('home_hero')} />
              <SheenPillLink to={hero.secondaryCta.href}>{hero.secondaryCta.label}</SheenPillLink>
            </div>
          </div>
        </div>
      </section>

      {/* 01b — Trust strip: ad platform partners on a navy glass band */}
      <section aria-label={partners.label} className="relative z-10 -mt-6 pb-4 sm:-mt-10">
        <div className={wrap}>
          <div className="om-trust relative overflow-hidden rounded-3xl px-6 py-7 sm:px-10 sm:py-8">
            <ul className="relative grid grid-cols-2 items-center justify-items-center gap-x-6 gap-y-7 sm:grid-cols-3 lg:flex lg:flex-wrap lg:justify-center lg:gap-x-16">
              {partners.logos.map((logo, i) => (
                <li key={logo.src} className={`flex items-center justify-center ${i === partners.logos.length - 1 ? 'col-span-2 sm:col-span-1' : ''}`}>
                  <img src={logo.src} alt={logo.alt} width={logo.width} height={logo.height} loading="lazy" decoding="async" className="h-9 w-auto max-w-[150px] object-contain transition-transform duration-300 hover:scale-105 sm:h-10 sm:max-w-[170px]" />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 02 — References */}
      <section id="referanslar" aria-label="Referanslar" className="om-section">
        <div className={wrap}>
          <div className="om-glass flex flex-col gap-6 !rounded-3xl px-6 py-7 sm:px-9 lg:flex-row lg:items-center lg:justify-between">
            <p className="max-w-[230px] text-[15px] font-medium leading-snug text-om-muted">{references.label}</p>
            <ul className="grid grid-cols-4 gap-4 sm:grid-cols-8 lg:flex-1 lg:gap-6">
              {references.logos.map((src) => (
                <li key={src} className="aspect-square overflow-hidden rounded-full bg-white ring-1 ring-om-border">
                  <img src={src} alt="" loading="lazy" decoding="async" width={120} height={120} className="h-full w-full object-contain" />
                </li>
              ))}
            </ul>
            <TextLink to={references.more.href}>{references.more.label}</TextLink>
          </div>
        </div>
      </section>

      {/* 03 — Health tourism services (primary weight) */}
      <section aria-labelledby="services-title" className="om-section">
        <div className={`${wrap} space-y-12`}>
          <div className="max-w-3xl space-y-4">
            <Kicker>{services.kicker}</Kicker>
            <h2 id="services-title" className={h2Class}>{services.h2}</h2>
            <p className={bodyClass}>{services.intro}</p>
          </div>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="overflow-hidden rounded-3xl bg-om-arctic lg:col-span-6">
              <BrandPicture image={brandImages.ads} className="aspect-[4/5] h-full w-full object-cover object-right md:aspect-[16/11]" />
            </div>
            <ul className="om-glass divide-y divide-om-border/80 !rounded-3xl px-6 sm:px-8 lg:col-span-6">
              {services.families.map((family) => (
                <li key={family.href}>
                  <Link to={family.href} className="om-focus group flex items-start justify-between gap-6 py-7">
                    <div className="space-y-2">
                      <h3 className="text-[clamp(22px,2.2vw,28px)] font-semibold leading-tight text-om-navy">{family.title}</h3>
                      <p className="max-w-md text-[16px] leading-relaxed text-om-muted">{family.text}</p>
                      <p className="pt-1 text-sm font-medium text-om-blue">{family.tags.join(' · ')}</p>
                    </div>
                    <span className="mt-1 grid h-11 w-11 shrink-0 place-items-center rounded-full border border-om-border text-om-navy transition-colors group-hover:border-om-blue group-hover:bg-om-blue group-hover:text-white">
                      <ArrowUpRight aria-hidden="true" className="h-5 w-5" />
                      <span className="sr-only">{family.title} hizmetlerini inceleyin</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <p className="max-w-3xl text-sm leading-relaxed text-om-muted">{services.note}</p>
        </div>
      </section>

      {/* 03b — Specialties and markets */}
      <section aria-labelledby="scope-title" className="om-section">
        <div className={`${wrap} grid gap-10 lg:grid-cols-12`}>
          <h2 id="scope-title" className={`${h2Class} lg:col-span-5`}>{scope.h2}</h2>
          <div className="om-glass divide-y divide-om-border/80 !rounded-3xl px-6 sm:px-9 lg:col-span-7">
            <p className={`${bodyClass} py-7`}>{scope.branchLead} <InlineLinks items={scope.branches} />. {scope.branchNote}</p>
            <p className={`${bodyClass} py-7`}>{scope.countryLead} <InlineLinks items={scope.countries} /> {scope.countryNote}</p>
          </div>
        </div>
      </section>

      {/* 04 — Case studies */}
      <section aria-labelledby="cases-title" className="om-section">
        <div className={wrap}>
        <div className="om-glass om-stage space-y-12">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl space-y-4">
              <Kicker>{cases.kicker}</Kicker>
              <h2 id="cases-title" className={h2Class}>{cases.h2}</h2>
            </div>
            <TextLink to={cases.more.href}>{cases.more.label}</TextLink>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            {cases.items.map((item) => (
              <article key={item.id} className="om-glass om-lift group relative flex flex-col overflow-hidden">
                <div className="aspect-[16/10] overflow-hidden">
                  <img src={item.image} srcSet={item.image.endsWith('-1200.webp') ? `${item.image.replace('-1200.webp', '-640.webp')} 640w, ${item.image} 1200w` : undefined} sizes="(max-width: 767px) 100vw, 640px" alt="" loading="lazy" decoding="async" width={800} height={500} className="om-zoom h-full w-full object-cover" />
                </div>
                <div className="flex flex-1 flex-col gap-4 p-7">
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-om-blue">{item.sector} · {item.market}</p>
                    <h3 className="text-2xl font-semibold text-om-navy">{item.name}</h3>
                  </div>
                  <p className="flex-1 text-[16px] leading-relaxed text-om-muted">{item.summary}</p>
                  <Link to={`/basari-hikayeleri#${item.id}`} className="om-focus inline-flex min-h-11 items-center gap-1.5 text-[15px] font-semibold text-om-navy after:absolute after:inset-0">
                    Vakayı inceleyin<span className="sr-only">: {item.name}</span>
                    <ArrowRight aria-hidden="true" className="h-4 w-4 text-om-blue" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
        </div>
      </section>

      {/* 05 — Doctor brand management (second main service) */}
      <section aria-labelledby="doctor-title" className="om-section">
        <div className={wrap}>
          <div className="relative flex flex-col overflow-hidden rounded-3xl bg-om-arctic md:block md:min-h-[640px]">
            <div className="md:absolute md:inset-0">
              <BrandPicture image={brandImages.doctor} className="aspect-[4/5] w-full object-cover md:aspect-auto md:h-full md:object-[70%_center]" />
            </div>
            <div className="relative order-first space-y-7 p-7 sm:p-10 md:w-[52%] md:p-14 lg:w-[46%]">
              <Kicker>{doctor.kicker}</Kicker>
              <h2 id="doctor-title" className={h2Class}>{doctor.h2}</h2>
              <p className={bodyClass}>{doctor.text}</p>
              <ul className="space-y-3">
                {doctor.items.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[16px] font-medium text-om-navy">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-om-blue text-white">
                      <Check aria-hidden="true" className="h-3 w-3" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="space-y-4">
                <Link to={doctor.cta.href} className="om-btn om-btn-primary">
                  {doctor.cta.label}
                  <ArrowRight aria-hidden="true" className="h-5 w-5" />
                </Link>
                <p className="max-w-md text-sm leading-relaxed text-om-muted">{doctor.note}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 06 — SEO, GEO and AI visibility */}
      <section aria-labelledby="visibility-title" className="om-section">
        <div className={`${wrap} grid items-center gap-12 lg:grid-cols-12`}>
          <div className="space-y-6 lg:col-span-5">
            <Kicker>{visibility.kicker}</Kicker>
            <h2 id="visibility-title" className={h2Class}>{visibility.h2}</h2>
            <p className={bodyClass}>{visibility.intro}</p>
            <img src={brandImages.doctorCampaign} alt="" loading="lazy" decoding="async" width={1254} height={1254} className="mx-auto hidden w-[78%] lg:block" />
          </div>
          <div className="space-y-5 lg:col-span-7">
            <ul className="grid gap-4">
              {visibility.needs.map((need) => {
                const body = (
                  <>
                    <span className="text-[19px] font-semibold leading-snug text-om-navy sm:text-xl">“{need.q}”</span>
                    <span className="inline-flex shrink-0 items-center gap-1.5 text-[15px] font-semibold text-om-blue">
                      {need.label}
                      <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </>
                );
                const cls = 'om-glass om-lift om-focus group flex w-full flex-col gap-3 p-6 text-left sm:flex-row sm:items-center sm:justify-between sm:gap-6';
                return (
                  <li key={need.q}>
                    {need.href
                      ? <Link to={need.href} className={cls}>{body}</Link>
                      : <button type="button" onClick={() => openAnalysis('home_ai_ads')} className={`${cls} cursor-pointer`}>{body}</button>}
                  </li>
                );
              })}
            </ul>
            <p className="text-sm leading-relaxed text-om-muted">{visibility.note}</p>
          </div>
        </div>
      </section>

      {/* 07 — CRM and sales systems */}
      <section aria-labelledby="crm-title" className="om-section">
        <div className={wrap}>
        <div className="om-glass om-stage grid items-center gap-12 lg:grid-cols-12">
          <div className="order-2 lg:order-1 lg:col-span-5">
            <img src={brandImages.communication} alt="" loading="lazy" decoding="async" width={1254} height={1254} className="mx-auto w-full max-w-[480px]" />
          </div>
          <div className="order-1 space-y-8 lg:order-2 lg:col-span-7">
            <div className="space-y-4">
              <Kicker>{crm.kicker}</Kicker>
              <h2 id="crm-title" className={h2Class}>{crm.h2}</h2>
              <p className={bodyClass}>{crm.text}</p>
            </div>
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-3">
              {crm.steps.map((step, i) => (
                <li key={step} className="flex items-center gap-2">
                  <span className={`rounded-full border px-4 py-2.5 text-[15px] font-semibold ${i === crm.steps.length - 1 ? 'border-om-blue bg-om-blue text-white' : 'border-white/90 bg-white/70 text-om-navy shadow-[inset_0_1px_1px_#fff]'}`}>
                    {step}
                  </span>
                  {i < crm.steps.length - 1 && <ArrowRight aria-hidden="true" className="h-4 w-4 text-om-glacier" />}
                </li>
              ))}
            </ol>
            <TextLink to={crm.cta.href}>{crm.cta.label}</TextLink>
          </div>
        </div>
        </div>
      </section>

      {/* 07b — Why inquiry count is not enough */}
      <section aria-labelledby="quality-title" className="om-section">
        <div className={`${wrap} grid gap-10 lg:grid-cols-12`}>
          <div className="space-y-4 lg:col-span-5">
            <h2 id="quality-title" className={h2Class}>{quality.h2}</h2>
            <p className={bodyClass}>{quality.text}</p>
          </div>
          <div className="space-y-5 lg:col-span-7">
            <p className={bodyClass}>{quality.lead}</p>
            <ul className="grid gap-4 sm:grid-cols-2">
              {quality.metrics.map((metric) => (
                <li key={metric} className="om-glass flex items-center gap-3 p-6 text-xl font-semibold leading-snug text-om-navy">
                  <Check aria-hidden="true" className="h-5 w-5 shrink-0 text-om-blue" />
                  {metric}
                </li>
              ))}
            </ul>
            <p className={bodyClass}>{quality.outro}</p>
          </div>
        </div>
      </section>

      {/* 08 — Methodology */}
      <section aria-labelledby="method-title" className="om-section">
        <div className={`${wrap} space-y-12`}>
          <div className="relative flex flex-col overflow-hidden rounded-3xl bg-om-arctic md:block md:min-h-[520px]">
            <div className="md:absolute md:inset-0">
              <BrandPicture image={brandImages.journey} className="aspect-[4/5] w-full object-cover md:aspect-auto md:h-full md:object-[75%_center]" />
            </div>
            <div className="relative order-first space-y-5 p-7 sm:p-10 md:w-[48%] md:p-14 lg:w-[42%]">
              <Kicker>{method.kicker}</Kicker>
              <h2 id="method-title" className={h2Class}>{method.h2}</h2>
              <p className={bodyClass}>{method.text}</p>
              <div className="flex flex-wrap gap-x-6">
                {method.links.map((link) => <TextLink key={link.href} to={link.href}>{link.label}</TextLink>)}
              </div>
            </div>
          </div>
          <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
            {method.steps.map((step, i) => (
              <li key={step.title} className="space-y-3 border-t-2 border-om-border pt-5 first:border-om-blue">
                <span className="text-sm font-semibold text-om-blue">Adım {i + 1}</span>
                <h3 className="text-xl font-semibold leading-snug text-om-navy">{step.title}</h3>
                <p className="text-[16px] leading-relaxed text-om-muted">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 08b — Working together */}
      <section aria-labelledby="working-title" className="om-section">
        <div className={`${wrap} grid gap-10 lg:grid-cols-12`}>
          <div className="space-y-4 lg:col-span-5">
            <h2 id="working-title" className={h2Class}>{working.h2}</h2>
            <p className={bodyClass}>{working.text}</p>
            <p className={bodyClass}>{working.outro}</p>
          </div>
          <ol className="om-glass divide-y divide-om-border/80 !rounded-3xl px-6 sm:px-9 lg:col-span-7">
            {working.steps.map((step) => (
              <li key={step.title} className="space-y-2 py-7">
                <h3 className="text-xl font-semibold leading-snug text-om-navy">{step.title}</h3>
                <p className="text-[16px] leading-relaxed text-om-muted">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 09 — Data Center */}
      <section aria-labelledby="data-title" className="om-section">
        <div className={`${wrap} grid gap-10 lg:grid-cols-12`}>
          <div className="space-y-4 lg:col-span-4">
            <Kicker>{dataCenter.kicker}</Kicker>
            <h2 id="data-title" className={h2Class}>{dataCenter.h2}</h2>
            <p className={bodyClass}>{dataCenter.text}</p>
          </div>
          <ul className="grid gap-5 sm:grid-cols-3 lg:col-span-8">
            {dataCenter.items.map((item) => (
              <li key={item.href}>
                <Link to={item.href} className="om-glass om-lift om-focus group flex h-full flex-col gap-8 p-6">
                  <span className="w-fit rounded-full bg-om-arctic px-3 py-1 text-sm font-semibold text-om-blue">{item.type}</span>
                  <div className="flex-1 space-y-2">
                    <h3 className="text-xl font-semibold leading-snug text-om-navy">{item.title}</h3>
                    <p className="text-[16px] leading-relaxed text-om-muted">{item.text}</p>
                  </div>
                  <ArrowUpRight aria-hidden="true" className="h-5 w-5 text-om-blue" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 10 — FAQ */}
      <section aria-labelledby="faq-title" className="om-section">
        <div className={`${wrap} grid gap-10 lg:grid-cols-12`}>
          <div className="lg:col-span-4">
            <h2 id="faq-title" className={h2Class}>{faq.h2}</h2>
          </div>
          <div className="om-glass divide-y divide-om-border/80 !rounded-3xl px-6 sm:px-9 lg:col-span-8">
            {faq.items.map((item) => (
              <details key={item.q} className="group">
                <summary className="om-focus flex min-h-11 cursor-pointer list-none items-center justify-between gap-6 py-6 text-[19px] font-semibold text-om-navy [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <Plus aria-hidden="true" className="h-5 w-5 shrink-0 text-om-blue transition-transform group-open:rotate-45" />
                </summary>
                <p className="max-w-2xl pb-6 text-[17px] leading-relaxed text-om-muted">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 11 — Final CTA on the arctic glass ground */}
      <section aria-labelledby="final-title" className="om-section pb-[var(--om-section-space)]">
        <div className={wrap}>
          <div className="relative overflow-hidden rounded-3xl bg-om-arctic">
            <div aria-hidden="true" className="absolute inset-0">
              <BrandPicture image={brandImages.arctic} className="h-full w-full object-cover object-right-bottom" />
            </div>
            <div className="relative max-w-2xl space-y-6 px-7 py-14 sm:px-12 sm:py-20 md:px-16">
              <h2 id="final-title" className={h2Class}>{finalCta.h2}</h2>
              <p className={bodyClass}>{finalCta.text}</p>
              <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                <button type="button" onClick={() => openAnalysis('home_final_cta')} className="om-btn om-btn-primary cursor-pointer">
                  {finalCta.primary}
                  <ArrowRight aria-hidden="true" className="h-5 w-5" />
                </button>
                <SheenPillLink to={finalCta.secondary.href}>{finalCta.secondary.label}</SheenPillLink>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
