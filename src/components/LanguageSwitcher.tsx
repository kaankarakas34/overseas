import React from 'react';
import { useLanguage } from '../context/LanguageContext';

interface LanguageSwitcherProps {
  className?: string;
}

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({ className = '' }) => {
  const { language, setLanguage } = useLanguage();

  return (
    <div
      className={`inline-flex h-11 items-center gap-0.5 rounded-full bg-white/30 p-1 shadow-[inset_0_1px_2px_rgba(18,48,88,0.12)] ${className}`}
      role="group"
      aria-label="Language Selector"
    >
      <button
        type="button"
        onClick={() => setLanguage('tr')}
        className={`flex h-9 items-center gap-1.5 rounded-full px-3 text-xs font-bold transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-om-blue ${
          language === 'tr'
            ? 'bg-white text-om-blue shadow-[0_4px_12px_-6px_rgba(16,44,84,0.45),inset_0_1px_1px_#fff]'
            : 'text-om-muted hover:text-om-navy hover:bg-white/50'
        }`}
        title="Türkçe"
        aria-pressed={language === 'tr'}
      >
        <span className="text-sm">🇹🇷</span>
        <span>TR</span>
      </button>

      <button
        type="button"
        onClick={() => setLanguage('en')}
        className={`flex h-9 items-center gap-1.5 rounded-full px-3 text-xs font-bold transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-om-blue ${
          language === 'en'
            ? 'bg-white text-om-blue shadow-[0_4px_12px_-6px_rgba(16,44,84,0.45),inset_0_1px_1px_#fff]'
            : 'text-om-muted hover:text-om-navy hover:bg-white/50'
        }`}
        title="English"
        aria-pressed={language === 'en'}
      >
        <span className="text-sm">🇬🇧</span>
        <span>EN</span>
      </button>
    </div>
  );
};
