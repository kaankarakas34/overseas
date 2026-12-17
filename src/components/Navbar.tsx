import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, BadgeCheck, BookOpen, ChevronDown, LayoutGrid, Menu, Phone, Users, X } from 'lucide-react';
import navigation from '../data/headerNavigation.json';
import { megaMenuCopy, serviceDetails } from '../data/megaMenu';
import { LanguageSwitcher } from './LanguageSwitcher';
import { useLanguage } from '../context/LanguageContext';

interface NavbarProps {
  onNavigateHome: () => void;
  onNavigateService: (serviceId: string) => void;
  onNavigateAbout: () => void;
  onNavigateBlog: () => void;
  onNavigateCases: () => void;
  onNavigateContact: () => void;
  onOpenConsultation: () => void;
}
type Group = typeof navigation[number];

const GROUP_ICONS: Record<string, React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>> = {
  services: LayoutGrid, guide: BookOpen, references: BadgeCheck, about: Users,
};

function track(event: string, fields: Record<string, string>) {
  try { (window as Window & { gtag?: (...args: unknown[]) => void }).gtag?.('event', event, fields); }
  catch { /* Analytics must not interrupt navigation. */ }
}

// The group the current page belongs to: the longest matching url wins.
function activeGroupId(pathname: string): string | null {
  let best: { id: string; length: number } | null = null;
  for (const group of navigation) {
    for (const url of [group.url, ...group.links.map(link => link.url)]) {
      const hit = pathname === url || pathname.startsWith(`${url}/`);
      if (hit && (!best || url.length > best.length)) best = { id: group.id, length: url.length };
    }
  }
  return best?.id ?? null;
}

// Services mega menu (design A): icon cards with one-line descriptions and a
// growth-analysis card. Only links already in headerNavigation.json appear.
function ServicesPanel({ group, language, id, onSelect, onAnalysis }: {
  group: Group; language: 'tr' | 'en'; id: string;
  onSelect: (group: string, url: string) => void; onAnalysis: () => void;
}) {
  const focus = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-om-blue';
  const services = group.links.filter(item => item.url !== group.url);
  const width = 'min(1120px, calc(100vw - 48px))';
  return <div id={`${id}-panel`} style={{ width, marginLeft: `calc(${width} / -2)`, transformOrigin: '50% 0' }} className="om-dropdown absolute left-1/2 top-[calc(100%+14px)] grid max-h-[calc(100vh-110px)] grid-cols-[minmax(0,1fr)_320px] gap-3.5 overflow-y-auto !rounded-[28px] p-3.5">
    <div className="flex flex-col gap-3 px-2 pb-1 pt-3">
      <div className="flex items-baseline justify-between px-2">
        <p className="text-[13px] font-semibold uppercase tracking-[0.06em] text-om-muted">{megaMenuCopy.label[language]}</p>
        <Link to={group.url} onClick={() => onSelect(group.id, group.url)} className={`rounded-md text-[14px] font-semibold text-om-blue hover:text-om-navy ${focus}`}>{megaMenuCopy.all[language]} →</Link>
      </div>
      <ul className="grid grid-cols-2 gap-1.5">
        {services.map(item => {
          const detail = serviceDetails[item.url]; const Icon = detail?.icon;
          return <li key={item.url}>
            <Link to={item.url} onClick={() => onSelect(group.id, item.url)} className={`om-drop-item om-mega-card flex h-full gap-3.5 rounded-[18px] p-4 text-om-navy ${focus}`}>
              {Icon && <span className="grid h-11 w-11 shrink-0 place-items-center rounded-[14px] bg-om-arctic text-om-blue shadow-[inset_0_0_0_1px_#fff]"><Icon aria-hidden className="h-5 w-5" /></span>}
              <span className="grid content-start gap-1">
                <span className="text-[16px] font-semibold">{item.label[language]}</span>
                {detail && <span className="text-[14px] font-normal leading-[1.45] text-om-muted">{detail.text[language]}</span>}
              </span>
            </Link>
          </li>;
        })}
      </ul>
    </div>
    <div className="flex flex-col gap-[18px] rounded-[20px] bg-om-navy p-6 text-white shadow-[inset_1px_1px_1px_rgba(255,255,255,0.18)] [background-image:radial-gradient(90%_70%_at_80%_10%,rgba(37,99,235,0.55),transparent_70%)]">
      <span className="self-start rounded-full bg-white/12 px-3 py-1.5 text-[13px] font-semibold">{megaMenuCopy.card.badge[language]}</span>
      <p className="text-[25px] font-bold leading-[1.15] tracking-[-0.03em]">{megaMenuCopy.card.title[language]}</p>
      <ol className="grid gap-2.5 text-[14px] text-white/80">
        {megaMenuCopy.card.steps.map((step, i) => <li key={step.tr} className="flex gap-2.5"><span className="font-bold text-om-glacier">0{i + 1}</span>{step[language]}</li>)}
      </ol>
      <button type="button" onClick={onAnalysis} className={`om-icon-btn mt-auto inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-full bg-white text-[15px] font-semibold text-om-navy hover:bg-om-arctic focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white`}>
        {language === 'en' ? 'Get a Growth Analysis' : 'Büyüme Analizi Al'}<ArrowRight aria-hidden="true" className="h-4 w-4" />
      </button>
    </div>
  </div>;
}

function NavigationGroup({ group, language, mobile, current, onSelect, onAnalysis }: {
  group: Group; language: 'tr' | 'en'; mobile: boolean; current: boolean;
  onSelect: (group: string, url: string) => void; onAnalysis: () => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const id = `${mobile ? 'mobile' : 'desktop'}-${group.id}`;
  const Icon = GROUP_ICONS[group.id];
  const focus = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-om-blue';

  if (mobile && group.id === 'services') {
    return <div className="border-b border-om-border/70 pb-3 pt-1.5">
      <div className="flex min-h-11 items-center justify-between px-2">
        <Link to={group.url} onClick={() => onSelect(group.id, group.url)} className={`rounded-xl text-[18px] font-bold tracking-[-0.02em] text-om-navy ${focus}`}>{group.label[language]}</Link>
        <Link to={group.url} onClick={() => onSelect(group.id, group.url)} className={`rounded-md text-[14px] font-semibold text-om-blue ${focus}`}>{megaMenuCopy.all[language]} →</Link>
      </div>
      <ul className="mt-2 grid grid-cols-2 gap-2">
        {group.links.filter(item => item.url !== group.url).map(item => {
          const ItemIcon = serviceDetails[item.url]?.icon;
          return <li key={item.url}><Link to={item.url} onClick={() => onSelect(group.id, item.url)} className={`om-drop-item grid h-full gap-2.5 rounded-2xl bg-white/65 p-3.5 text-[14px] font-semibold leading-[1.3] text-om-navy shadow-[inset_0_1px_1px_#fff,0_6px_14px_-10px_rgba(16,44,84,0.4)] ${focus}`}>
            {ItemIcon && <span className="grid h-[34px] w-[34px] place-items-center rounded-[11px] bg-om-arctic text-om-blue"><ItemIcon aria-hidden className="h-[18px] w-[18px]" /></span>}
            {item.label[language]}
          </Link></li>;
        })}
      </ul>
    </div>;
  }

  if (mobile) {
    return <div className="relative border-b border-om-border/70 py-1.5 last:border-b-0">
      <Link to={group.url} onClick={() => onSelect(group.id, group.url)} className={`flex min-h-11 items-center gap-3 rounded-xl px-2 text-[16px] font-semibold text-om-navy ${focus}`}>
        {Icon && <Icon aria-hidden className="h-[18px] w-[18px] text-om-blue" />}{group.label[language]}
      </Link>
      <details className="group" onToggle={e => setExpanded(e.currentTarget.open)}>
        <summary aria-label={`${group.label[language]} ${language === 'en' ? 'submenu' : 'alt menüsü'}`} aria-expanded={expanded} aria-controls={`${id}-panel`} className={`absolute right-0 top-1.5 grid h-11 w-11 cursor-pointer list-none place-items-center rounded-full text-om-blue hover:bg-white/70 ${focus} [&::-webkit-details-marker]:hidden`}>
          <ChevronDown aria-hidden="true" className="h-4 w-4 transition-transform group-open:rotate-180" />
        </summary>
        <div id={`${id}-panel`} className="grid gap-1 pb-2 pl-9">
          {group.links.map(item => <Link key={item.url} to={item.url} onClick={() => onSelect(group.id, item.url)} className={`om-drop-item rounded-xl px-3 py-2.5 text-[15px] text-om-navy ${item.url === group.url ? 'font-semibold' : ''}`}>{item.label[language]}</Link>)}
        </div>
      </details>
    </div>;
  }

  const mega = group.id === 'services';
  return <div data-tab={group.id} className={`${mega ? '' : 'relative '}flex items-center`}>
    <Link to={group.url} onClick={() => onSelect(group.id, group.url)} data-on={current} aria-current={current ? 'page' : undefined} className={`om-tab inline-flex items-center gap-2 rounded-full py-2.5 pl-4 pr-1 text-[14px] font-semibold ${focus}`}>
      {Icon && <Icon aria-hidden className="hidden h-4 w-4 min-[1400px]:inline-block" />}{group.label[language]}
    </Link>
    <details className="group" onToggle={e => {
      const details = e.currentTarget; setExpanded(details.open);
      if (details.open) details.closest('nav')?.querySelectorAll('details').forEach(other => { if (other !== details) other.open = false; });
    }}>
      <summary aria-label={`${group.label[language]} ${language === 'en' ? 'submenu' : 'alt menüsü'}`} aria-expanded={expanded} aria-controls={`${id}-panel`} className={`om-tab grid h-10 w-8 cursor-pointer list-none place-items-center rounded-full ${focus} [&::-webkit-details-marker]:hidden`} data-on={current}>
        <ChevronDown aria-hidden="true" className="h-4 w-4 transition-transform duration-300 group-open:rotate-180" />
      </summary>
      {mega ? <ServicesPanel group={group} language={language} id={id} onSelect={onSelect} onAnalysis={onAnalysis} /> : <div id={`${id}-panel`} className={`om-dropdown absolute top-[calc(100%+14px)] ${group.id === 'about' ? 'right-0 origin-top-right' : 'left-0 origin-top-left'} grid w-72 max-h-[70vh] gap-1 overflow-y-auto p-2.5`}>
        {group.links.map(item => <Link key={item.url} to={item.url} onClick={() => onSelect(group.id, item.url)} className={`om-drop-item rounded-2xl px-3.5 py-3 text-[14px] text-om-navy ${item.url === group.url ? 'font-semibold' : 'font-medium'}`}>{item.label[language]}</Link>)}
      </div>}
    </details>
  </div>;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigateHome, onOpenConsultation }) => {
  const { language, isEn } = useLanguage(); const location = useLocation();
  const header = useRef<HTMLElement>(null); const toggle = useRef<HTMLButtonElement>(null);
  const tabs = useRef<HTMLElement>(null); const pill = useRef<HTMLSpanElement>(null);
  const [isScrolled, setIsScrolled] = useState(false); const [mobileOpen, setMobileOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const [liquid, setLiquid] = useState(false);
  const current = activeGroupId(location.pathname);
  const target = hovered ?? current;

  const closeMenus = () => header.current?.querySelectorAll('details').forEach(d => { d.open = false; });

  // Slide the white pill to the hovered tab, else to the current page's tab.
  const placePill = useCallback((animate: boolean) => {
    const el = pill.current; const nav = tabs.current;
    if (!el || !nav) return;
    const tab = target ? nav.querySelector<HTMLElement>(`[data-tab="${target}"]`) : null;
    if (!tab) { el.style.opacity = '0'; return; }
    const wasHidden = el.style.opacity !== '1';
    if (!animate || wasHidden) {
      el.style.transition = 'none';
      el.style.transform = `translateX(${tab.offsetLeft}px)`; el.style.width = `${tab.offsetWidth}px`;
      void el.offsetWidth; el.style.transition = '';
    } else {
      el.style.transform = `translateX(${tab.offsetLeft}px)`; el.style.width = `${tab.offsetWidth}px`;
    }
    el.style.opacity = '1';
  }, [target]);
  useLayoutEffect(() => { placePill(true); }, [placePill, language]);
  useEffect(() => {
    const nav = tabs.current; if (!nav) return;
    const ro = new ResizeObserver(() => placePill(false)); ro.observe(nav);
    document.fonts?.ready.then(() => placePill(false));
    return () => ro.disconnect();
  }, [placePill]);

  useEffect(() => {
    // Displacement in backdrop-filter is a Chromium feature; others keep plain blur.
    const ua = (navigator as Navigator & { userAgentData?: { brands: { brand: string }[] } }).userAgentData;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setLiquid(!reduce && !!ua?.brands.some(b => /Chromium/.test(b.brand)));
    const scroll = () => setIsScrolled(window.scrollY > 15); scroll();
    window.addEventListener('scroll', scroll, { passive: true });
    const dismiss = (event: Event) => { if (!header.current?.contains(event.target as Node)) { closeMenus(); setMobileOpen(false); } };
    const escape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      const opened = header.current?.querySelector<HTMLDetailsElement>('details[open]');
      if (opened) { opened.open = false; opened.querySelector<HTMLElement>('summary')?.focus(); }
      else if (header.current?.contains(document.activeElement)) { setMobileOpen(false); toggle.current?.focus(); }
    };
    const breakpoint = window.matchMedia('(min-width: 1280px)');
    const resize = () => { closeMenus(); setMobileOpen(false); };
    document.addEventListener('pointerdown', dismiss); document.addEventListener('keydown', escape); document.addEventListener('focusin', dismiss); breakpoint.addEventListener('change', resize);
    return () => { window.removeEventListener('scroll', scroll); document.removeEventListener('pointerdown', dismiss); document.removeEventListener('keydown', escape); document.removeEventListener('focusin', dismiss); breakpoint.removeEventListener('change', resize); };
  }, []);
  useEffect(() => { closeMenus(); setMobileOpen(false); setHovered(null); }, [location.pathname, location.search, language]);

  const select = (group: string, url: string) => { track('header_navigation_select', { navigation_group: group, target_path: url, language }); closeMenus(); setMobileOpen(false); };
  const openAnalysis = () => { closeMenus(); setMobileOpen(false); track('growth_analysis_open', { source: 'header', page_path: location.pathname, language }); onOpenConsultation(); };
  const analysis = isEn ? 'Get a Growth Analysis' : 'Büyüme Analizi Al';
  const focus = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-om-blue';

  return <header ref={header} style={{ fontFamily: 'var(--om-font)' }} className={`fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-5 sm:pt-4 ${liquid ? 'om-liquid' : ''} ${isScrolled || mobileOpen ? 'om-header-scrolled' : ''}`}>
    <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
      <filter id="om-liquid" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency="0.006 0.01" numOctaves={2} seed={11} result="noise" />
        <feGaussianBlur in="noise" stdDeviation={2.5} result="soft" />
        <feDisplacementMap in="SourceGraphic" in2="soft" scale={34} xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </svg>
    <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-3">
      <Link to="/" onClick={onNavigateHome} aria-label="Overseas Marketing" className={`om-island flex h-14 min-w-0 items-center px-5 sm:px-6 ${focus}`}>
        <img src="/logo2/siyah.png" alt="Overseas Marketing" width={1400} height={110} className="block h-auto w-[148px] max-w-full sm:w-[180px]" />
      </Link>

      <nav ref={tabs} aria-label={isEn ? 'Main navigation' : 'Ana navigasyon'} onPointerLeave={() => setHovered(null)} onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setHovered(null); }} className="om-island om-tabs hidden xl:flex">
        <span ref={pill} aria-hidden="true" className="om-tab-pill" />
        {navigation.map(group => <div key={group.id} onPointerEnter={() => setHovered(group.id)} onFocus={() => setHovered(group.id)}>
          <NavigationGroup group={group} language={language} mobile={false} current={current === group.id} onSelect={select} onAnalysis={openAnalysis} />
        </div>)}
      </nav>

      <div className="om-island flex h-14 items-center gap-1.5 p-1.5 sm:gap-2">
        <LanguageSwitcher />
        <button type="button" onClick={openAnalysis} className={`om-icon-btn hidden h-11 cursor-pointer items-center whitespace-nowrap gap-2 rounded-full bg-om-blue px-5 text-[14px] font-semibold text-white shadow-[0_10px_24px_-12px_rgba(37,99,235,0.9),inset_0_1px_1px_rgba(255,255,255,0.45)] hover:bg-[#1d4ed8] sm:inline-flex ${focus}`}>
          {analysis}<ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
        <button ref={toggle} type="button" onClick={() => { closeMenus(); setMobileOpen(open => !open); }} aria-label={isEn ? (mobileOpen ? 'Close navigation' : 'Open navigation') : (mobileOpen ? 'Menüyü Kapat' : 'Menüyü Aç')} aria-expanded={mobileOpen} aria-controls="mobile-navigation" className={`om-icon-btn grid h-11 w-11 cursor-pointer place-items-center rounded-full bg-white/70 text-om-navy shadow-[inset_0_1px_1px_#fff,0_4px_12px_-6px_rgba(16,44,84,0.4)] xl:hidden ${focus}`}>
          {mobileOpen ? <X aria-hidden="true" className="h-5 w-5" /> : <Menu aria-hidden="true" className="h-5 w-5" />}
        </button>
      </div>
    </div>

    {mobileOpen && <nav id="mobile-navigation" aria-label={isEn ? 'Mobile navigation' : 'Mobil navigasyon'} className="om-dropdown mx-auto mt-3 max-h-[calc(100dvh-96px)] max-w-[1440px] overflow-y-auto p-3 xl:hidden">
      {navigation.map(group => <NavigationGroup key={group.id} group={group} language={language} mobile current={current === group.id} onSelect={select} onAnalysis={openAnalysis} />)}
      <a href="tel:05363197697" className={`mt-1 flex min-h-11 items-center gap-2 rounded-xl px-2 text-[15px] font-medium text-om-blue ${focus}`}><Phone className="h-4 w-4" aria-hidden="true" />0536 319 76 97</a>
      <button type="button" onClick={openAnalysis} className={`om-icon-btn mt-2 inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-om-blue text-[15px] font-semibold text-white shadow-[0_10px_24px_-12px_rgba(37,99,235,0.9),inset_0_1px_1px_rgba(255,255,255,0.45)] ${focus}`}>{analysis}<ArrowRight className="h-4 w-4" aria-hidden="true" /></button>
    </nav>}
  </header>;
};
