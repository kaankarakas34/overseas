import { useLocation } from 'react-router-dom';
import { UK_PAGES } from '../data/ukPages.mjs';
import { HealthTourismSeoPage } from './HealthTourismSeoPage';
import { NotFoundPage } from './NotFoundPage';

/** İngiltere'deki klinikler için yazılmış bağımsız sayfalar (/en/...). Türkçe karşılıkları yoktur. */
export function UkPage({ onOpenConsultation }: { onOpenConsultation: () => void }) {
  const path = useLocation().pathname.replace(/\/+$/, '').toLowerCase();
  const page = UK_PAGES.find(item => item.path === path);
  return page ? <HealthTourismSeoPage key={path} guide={page} onOpenConsultation={onOpenConsultation} /> : <NotFoundPage />;
}
