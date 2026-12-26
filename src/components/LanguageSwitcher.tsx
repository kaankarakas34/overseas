import React from 'react';
import { useLanguage } from '../context/LanguageContext';

// İki bayrak burada çizilir (country-flag-icons, MIT). Paketten alınırsa küredeki bütün bayraklar her sayfada iner.
const TR: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 513 342" {...props}><path fill="#E30A17" d="M0 0h513v342H0z"/><path fill="#FFF" d="M259.7 118.6c-13.1-9.5-29-14.6-45.3-14.5-40.8 0-73.8 30.8-73.8 68.9s33.1 68.9 73.8 68.9c17.1 0 32.9-5.4 45.3-14.5-30 38.6-85.7 45.6-124.3 15.5s-45.6-85.7-15.5-124.3 85.7-45.6 124.3-15.5c5.8 4.5 11 9.8 15.5 15.5zm39.9 65.8-18.1 21.9 1.2-28.4-26.4-10.4 27.3-7.6 1.8-28.3 15.6 23.7 27.5-7.1-17.5 22 15.3 23.9-26.7-9.7z"/></svg>
);

const GB: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 513 342" {...props}><g fill="#FFF"><path d="M0 0h513v341.3H0V0z"/><path d="M311.7 230 513 341.3v-31.5L369.3 230h-57.6zM200.3 111.3 0 0v31.5l143.7 79.8h56.6z"/></g><g fill="#012169"><path d="M393.8 230 513 295.7V230H393.8zm-82.1 0L513 341.3v-31.5L369.3 230h-57.6zm146.9 111.3-147-81.7v81.7h147zM90.3 230 0 280.2V230h90.3zm110 14.2v97.2H25.5l174.8-97.2zM118.2 111.3 0 45.6v65.7h118.2zm82.1 0L0 0v31.5l143.7 79.8h56.6zM53.4 0l147 81.7V0h-147zM421.7 111.3 513 61.1v50.2h-91.3zm-110-14.2V0h174.9L311.7 97.1z"/></g><g fill="#c8102e"><path d="M288 0h-64v138.7H0v64h224v138.7h64V202.7h224v-64H288V0z"/><path d="M311.7 230 513 341.3v-31.5L369.3 230h-57.6zM143.7 230 0 309.9v31.5L200.3 230h-56.6zM200.3 111.3 0 0v31.5l143.7 79.8h56.6zM368.3 111.3 513 31.5V0L311.7 111.3h56.6z"/></g></svg>
);

interface LanguageSwitcherProps {
  className?: string;
}

// Flags only: two round flags, the active one full colour with a blue ring.
// Real SVG flags, since Windows shows flag emoji as letters.
const LANGUAGES = [
  { code: 'tr', name: 'Türkçe', Flag: TR },
  { code: 'en', name: 'English', Flag: GB },
] as const;

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({ className = '' }) => {
  const { language, setLanguage } = useLanguage();

  return (
    <div
      className={`inline-flex h-11 items-center gap-1 rounded-full bg-white/30 p-1.5 shadow-[inset_0_1px_2px_rgba(18,48,88,0.12)] ${className}`}
      role="group"
      aria-label={language === 'en' ? 'Language' : 'Dil'}
    >
      {LANGUAGES.map(({ code, name, Flag }) => {
        const active = language === code;
        return (
          <button
            key={code}
            type="button"
            lang={code}
            onClick={() => setLanguage(code)}
            title={name}
            aria-label={name}
            aria-pressed={active}
            className={`om-icon-btn grid h-8 w-8 cursor-pointer place-items-center rounded-full transition-[opacity,box-shadow,filter] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-om-blue ${
              active
                ? 'shadow-[0_0_0_2px_#fff,0_0_0_3.5px_var(--om-blue),0_4px_10px_-4px_rgba(16,44,84,0.5)]'
                : 'opacity-55 saturate-50 hover:opacity-100 hover:saturate-100'
            }`}
          >
            <span className="block h-7 w-7 overflow-hidden rounded-full shadow-[inset_0_0_0_1px_rgba(16,33,61,0.12)]">
              <Flag aria-hidden="true" preserveAspectRatio="xMidYMid slice" className="h-full w-full" />
            </span>
          </button>
        );
      })}
    </div>
  );
};
