import { ChevronDown, HelpCircle } from 'lucide-react';
import { ServiceSections } from './ServiceSections';

interface PlacePage {
  cta: string;
  faq: { q: string; a: string }[];
  sections: unknown[];
}

/** Ülke ve şehir sayfalarının gövdesi: kendi bölümleri ve soruları. */
export function PlacePageBody({ page, isEn, onOpenConsultation }: { page: PlacePage; isEn: boolean; onOpenConsultation: () => void }) {
  return (
    <>
      <section className="py-12">
        <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8">
          <ServiceSections content={page} onOpenConsultation={onOpenConsultation} />
        </div>
      </section>
      <section className="py-16 text-left">
        <div className="mx-auto w-full max-w-[920px] px-5 sm:px-8">
          <h2 className="mb-10 flex items-center justify-center gap-3 text-center text-[clamp(28px,3.4vw,42px)] font-bold leading-[1.12] text-om-navy text-balance">
            <HelpCircle className="h-6 w-6 text-om-blue" /> {isEn ? 'Frequently Asked Questions' : 'Sıkça Sorulan Sorular'}
          </h2>
          <div className="space-y-4">
            {page.faq.map(({ q, a }) => (
              <details key={q} className="om-glass group overflow-hidden">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 text-[17px] font-semibold text-om-navy sm:px-6 [&::-webkit-details-marker]:hidden">
                  {q}
                  <ChevronDown className="h-4 w-4 shrink-0 text-om-blue transition-transform group-open:rotate-180" />
                </summary>
                <p className="px-5 pb-5 text-[17px] leading-[1.6] text-om-muted sm:px-6">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
