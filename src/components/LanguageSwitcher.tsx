import React from 'react';
import { GB, TR } from 'country-flag-icons/react/3x2';
import { useLanguage } from '../context/LanguageContext';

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
