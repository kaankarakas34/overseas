import { Link } from 'react-router-dom';
import { teamNote } from '../data/teamNote.mjs';

const LINK = 'om-focus font-medium text-[var(--om-blue)] underline underline-offset-4 hover:text-[var(--om-blue-deep)]';

/** İşi yürüten ajansı, çalışma şeklini ve iletişim yolunu gösterir. Metin src/data/teamNote.mjs dosyasındadır. */
export function TeamNote({ path, lang, className = '' }: { path: string; lang: 'tr' | 'en'; className?: string }) {
  const note = teamNote(path, lang);
  if (!note) return null;
  return (
    <section id="kim-yurutuyor" aria-labelledby="kim-yurutuyor-baslik" className={`scroll-mt-32 rounded-3xl bg-[var(--om-arctic)] p-7 text-left sm:p-10 ${className}`}>
      <h2 id="kim-yurutuyor-baslik" className="text-[24px] font-semibold leading-tight text-[var(--om-navy)] sm:text-[30px]">{note.title}</h2>
      <p className="mt-4 max-w-[760px] text-[17px] leading-[1.7] text-[var(--om-navy)]">{note.text}</p>
      <p className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[16px] text-[var(--om-navy)]">
        <a href="tel:+905363197697" className={LINK}>+90 536 319 76 97</a>
        <span>{note.hours}</span>
        <Link to="/ekibimiz" className={LINK}>{note.team}</Link>
      </p>
    </section>
  );
}
