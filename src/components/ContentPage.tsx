import React, { lazy, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import CONTENT_ROUTES from 'virtual:content-routes';
import { useLanguage } from '../context/LanguageContext';

type Props = { onOpenConsultation: () => void };
type LazyPage = React.LazyExoticComponent<React.FC<Props>>;

const NotFoundPage = lazy(() => import('./NotFoundPage').then(m => ({ default: m.NotFoundPage })));
const pages = new Map<string, LazyPage>();

// Rehber ve makale metni yalnız kendi adresi açıldığında iner (scripts/contentChunks.mjs).
function pageFor(path: string): LazyPage | undefined {
  const route = CONTENT_ROUTES[path];
  if (!route) return undefined;
  if (!pages.has(path)) {
    pages.set(path, lazy(async () => {
      if (route.kind === 'guide') {
        const [{ default: guide }, { HealthTourismSeoPage }] = await Promise.all([route.load(), import('./HealthTourismSeoPage')]);
        const GuidePage: React.FC<Props> = ({ onOpenConsultation }) => {
          const { isEn } = useLanguage();
          return <HealthTourismSeoPage guide={isEn ? guide.en : guide.tr} onOpenConsultation={onOpenConsultation} />;
        };
        return { default: GuidePage };
      }
      const [{ default: article }, { SeoArticlePage }] = await Promise.all([route.load(), import('./SeoArticlePage')]);
      const ArticlePage: React.FC<Props> = ({ onOpenConsultation }) => {
        useEffect(() => { window.scrollTo({ top: 0, behavior: 'smooth' }); }, []);
        return <SeoArticlePage article={article} onOpenConsultation={onOpenConsultation} />;
      };
      return { default: ArticlePage };
    }));
  }
  return pages.get(path);
}

export const ContentPage: React.FC<Props> = ({ onOpenConsultation }) => {
  const path = useLocation().pathname.replace(/\/+$/, '').toLowerCase();
  const Page = pageFor(path) ?? NotFoundPage;
  return <Page key={path} onOpenConsultation={onOpenConsultation} />;
};
