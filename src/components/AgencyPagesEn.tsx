import { AGENCY_PAGES_EN } from '../data/agencyPagesEn.mjs';
import { HealthTourismSeoPage } from './HealthTourismSeoPage';

/** Ajans sayfalarının İngilizcesi; metni ayrı dosyada durur ki Türkçe ziyaretçiye yüklenmesin. */
export function AgencyPagesEn({ topic, onOpenConsultation }: { topic: 'seo' | 'ad' | 'clinic' | 'hospital' | 'guide'; onOpenConsultation: () => void }) {
  return <HealthTourismSeoPage key={topic} guide={AGENCY_PAGES_EN[topic]} onOpenConsultation={onOpenConsultation} />;
}
