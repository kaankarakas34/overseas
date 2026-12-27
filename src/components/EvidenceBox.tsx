import { serviceEvidence } from '../data/serviceEvidence.mjs';

/** Hizmet sayfasında verinin kaynağını, sınırını ve kontrol tarihini gösterir. Metin src/data/serviceEvidence.mjs dosyasındadır. */
export function EvidenceBox({ path, lang }: { path: string; lang: 'tr' | 'en' }) {
  const box = serviceEvidence(path, lang);
  if (!box) return null;
  return (
    <section id="nasil-olculur" aria-labelledby="nasil-olculur-baslik" className="scroll-mt-32 rounded-3xl border border-[var(--om-border)] bg-white/70 p-7 text-left sm:p-10">
      <h2 id="nasil-olculur-baslik" className="text-[24px] font-semibold leading-tight text-[var(--om-navy)] sm:text-[30px]">{box.title}</h2>
      <div className="mt-6 grid gap-8 md:grid-cols-3">
        {box.items.map(([title, text]) => (
          <div key={title}>
            <h3 className="text-[18px] font-semibold text-[var(--om-navy)]">{title}</h3>
            <p className="mt-2 text-[16px] leading-[1.65] text-[var(--om-muted)]">{text}</p>
          </div>
        ))}
      </div>
      <div className="mt-8 border-t border-[var(--om-border)] pt-5 text-[15px] text-[var(--om-muted)]">
        <ul className="flex flex-wrap gap-x-6 gap-y-2" aria-label={box.sourcesTitle}>
          {box.sources.map(([label, url]) => (
            <li key={url}><a href={url} target="_blank" rel="noopener noreferrer" className="om-focus text-[var(--om-blue)] underline underline-offset-4">{label}</a></li>
          ))}
        </ul>
        <p className="mt-3">{box.checked}</p>
      </div>
    </section>
  );
}
