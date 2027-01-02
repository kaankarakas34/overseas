import React from 'react';
import { ArrowUp, Globe2, Mail, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { FOOTER_GROUPS, FOOTER_LEGAL } from '../data/footerLinks.mjs';
import { translations } from '../i18n/translations';

interface FooterProps {
  onSelectService?: (serviceId: string) => void;
  onNavigateDoctorBranding?: () => void;
  onOpenConsultation: () => void;
}

const LINK = 'om-focus inline-block py-1.5 text-slate-300 transition-colors hover:text-white';

/** Bağlantılar src/data/footerLinks.mjs dosyasındadır; statik HTML de aynı listeyi kullanır. */
export const Footer: React.FC<FooterProps> = ({ onOpenConsultation }) => {
  const { language, isEn } = useLanguage();
  const t = translations[language];
  const at = isEn ? 1 : 0;
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="relative z-[1] bg-[var(--om-navy)] pb-10 pt-16 text-left text-white">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid gap-12 border-b border-white/15 pb-12 lg:grid-cols-[1.1fr_2.4fr]">
          <div className="space-y-6">
            <Link to="/" onClick={scrollToTop} className="om-focus inline-block">
              <img src="/logo2/siyah.webp" alt="Overseas Marketing" width={1400} height={110} loading="lazy" decoding="async" className="h-6 w-auto max-w-[170px] object-contain brightness-0 invert" />
            </Link>
            <p className="max-w-[420px] text-[15px] leading-relaxed text-slate-300">{t.footer.desc}</p>
            <ul className="space-y-1 text-[15px]">
              <li><a href="tel:+905363197697" className={`${LINK} !inline-flex items-center gap-3`}><Phone size={17} aria-hidden="true" className="shrink-0" />+90 536 319 76 97</a></li>
              <li><a href="mailto:info@overseas.marketing" className={`${LINK} !inline-flex items-center gap-3`}><Mail size={17} aria-hidden="true" className="shrink-0" />info@overseas.marketing</a></li>
              <li className="flex items-start gap-3 py-1.5 text-slate-300"><Globe2 size={17} aria-hidden="true" className="mt-1 shrink-0" />{t.contact.addressText}</li>
            </ul>
            <button type="button" onClick={onOpenConsultation} className="om-btn om-btn-primary">{t.hero.ctaPrimary}</button>
          </div>

          <div className="grid grid-cols-1 gap-x-8 gap-y-10 min-[420px]:grid-cols-2 md:grid-cols-4">
            {FOOTER_GROUPS.map(({ title, links }) => (
              <nav key={title[0]} aria-label={title[at]}>
                <p className="text-[16px] font-semibold text-white">{title[at]}</p>
                <ul className="mt-3 text-[15px] leading-snug">
                  {links.map(link => <li key={link[0]}><Link to={link[0]} className={LINK}>{link[at + 1]}</Link></li>)}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-6 pt-8 md:flex-row md:items-start md:justify-between">
          <div className="space-y-4 text-[14px] text-slate-300">
            <ul className="flex flex-wrap gap-x-6">
              {FOOTER_LEGAL.map(link => <li key={link[0]}><Link to={link[0]} className={LINK}>{link[at + 1]}</Link></li>)}
            </ul>
            <p>© 2026 Overseas Marketing. {t.footer.rights}</p>
            <p className="max-w-[720px] leading-relaxed">{t.footer.disclaimer}</p>
          </div>
          <button type="button" onClick={scrollToTop} className="om-focus inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-white/30 px-5 py-3 text-[15px] text-white transition-colors hover:border-white">
            {isEn ? 'Back to Top' : 'Başa Dön'} <ArrowUp size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
};
