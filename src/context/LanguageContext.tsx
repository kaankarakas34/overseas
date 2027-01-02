import React, { createContext, startTransition, useContext, useEffect, useState } from 'react';

import { Helmet } from 'react-helmet-async';
import { PROFILE_PAGES } from '../data/kaanProfile.mjs';

export type Language = 'tr' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  isEn: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const STORAGE_KEY = 'overseas_language';
// The language picked from the visitor's country, kept apart from a manual choice.
const GEO_KEY = 'overseas_geo_language';

// Crawlers and AI agents always get Turkish: Google crawls from the US, and an
// English swap would put English text on the Turkish URLs it indexes.
const BOT = /bot\b|bot\/|crawl|spider|slurp|mediapartners|google-|bingpreview|yandex|baiduspider|duckduck|facebookexternalhit|lighthouse|headlesschrome|gptbot|chatgpt-user|oai-searchbot|claudebot|claude-user|claude-searchbot|anthropic-ai|perplexity|bytespider/i;
const isBot = () => typeof navigator !== 'undefined' && BOT.test(navigator.userAgent);

// Only visitors from Turkey get Turkish; every other known country gets English.
const languageFor = (country: string | null): Language | null => (country ? (country === 'TR' ? 'tr' : 'en') : null);

function explicitLanguage(): Language | null {
  const path = window.location.pathname.replace(/\/$/, '');
  if (path.startsWith('/en/')) return 'en'; // İngilizce yazılmış bağımsız sayfalar
  if (path === PROFILE_PAGES.tr.path) return 'tr';
  const urlLang = new URLSearchParams(window.location.search).get('lang')?.toLowerCase();
  if (urlLang === 'en' || urlLang === 'tr') return urlLang;
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved === 'en' || saved === 'tr') return saved;
  return null;
}

const defaultContext: LanguageContextType = {
  language: 'tr',
  setLanguage: () => {},
  isEn: false,
};

export const LanguageProvider: React.FC<{ children: React.ReactNode; /** Yalnız derlemede: üretilen sayfanın dili. */ initialLanguage?: Language }> = ({ children, initialLanguage = 'tr' }) => {
  // Order: the page's own language, ?lang, a manual choice, then the country.
  const [language, setLanguageState] = useState<Language>(() => {
    try {
      if (typeof window !== 'undefined') {
        const explicit = explicitLanguage();
        if (explicit) return explicit;
        if (!isBot()) {
          const geo = localStorage.getItem(GEO_KEY);
          if (geo === 'en' || geo === 'tr') return geo;
        }
      }
    } catch {
      // Storage access may be restricted
    }
    return initialLanguage;
  });

  useEffect(() => {
    try {
      if (explicitLanguage() || isBot() || localStorage.getItem(GEO_KEY)) return;
    } catch {
      return;
    }
    let cancelled = false;
    // İstek index.html'de, betikler inmeden başlar.
    const early = (window as { omGeo?: Promise<{ country?: string | null } | null> }).omGeo;
    (early ?? fetch('/api/geo', { headers: { Accept: 'application/json' } }).then(res => (res.ok ? res.json() : null)))
      .then((data: { country?: string | null } | null) => {
        const lang = languageFor(data?.country ?? null);
        if (!lang || cancelled) return;
        try { localStorage.setItem(GEO_KEY, lang); } catch { /* Storage write may be restricted */ }
        // A choice made while the request ran wins.
        try { if (localStorage.getItem(STORAGE_KEY)) return; } catch { /* ignore */ }
        // İngilizce sayfanın dosyaları inene kadar Türkçesi ekranda kalır; yoksa sayfa boşalır ve altı yukarı sıçrar.
        startTransition(() => setLanguageState(lang));
      })
      .catch(() => { /* No country (local dev, network): keep Turkish. */ });
    return () => { cancelled = true; };
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    try {
      if (typeof window !== 'undefined') {
        localStorage.setItem(STORAGE_KEY, lang);
      }
    } catch {
      // Storage write may be restricted
    }
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, isEn: language === 'en' }}>
      <Helmet htmlAttributes={{ lang: language }} />
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  return context || defaultContext;
};
