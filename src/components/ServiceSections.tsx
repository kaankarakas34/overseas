import { Link } from 'react-router-dom';
import { splitLinks } from '../data/healthTourismSeoPage.mjs';
import { useLanguage } from '../context/LanguageContext';
import { PageContents } from './ui/page-contents';
import { SiteImage } from './ui/site-image';

interface ServiceSection {
  id: string;
  kicker: string;
  title: string;
  text: string[];
  image?: string;
  table?: { caption?: string; head: string[]; rows: string[][] };
  steps?: string[][];
  sources?: string[][];
}

const Rich = ({ text }: { text: string }) => (
  <>
    {(splitLinks(text) as { text: string; href?: string }[]).map((part, i) => part.href
      ? part.href.startsWith('/')
        ? <Link key={i} to={part.href} className="font-semibold text-om-blue underline underline-offset-4">{part.text}</Link>
        : <a key={i} href={part.href} {...(part.href.startsWith('#') ? {} : { target: '_blank', rel: 'noopener noreferrer' })} className="font-semibold text-om-blue underline underline-offset-4">{part.text}</a>
      : part.text)}
  </>
);

/** Hizmet sayfasının gövdesi; metin src/data altındaki sayfa dosyasından, seçili dilde gelir. */
export function ServiceSections({ content, onOpenConsultation }: { content: { cta?: string; sections: unknown[] }; onOpenConsultation?: () => void }) {
  const sections = content.sections as ServiceSection[];
  const { isEn } = useLanguage();
  const withImage = sections.filter(section => section.image);

  return (
    <div className="space-y-20 pt-10 text-left">
      {sections.length > 3 && <PageContents label={isEn ? 'Contents' : 'İçindekiler'} items={sections} />}
      {sections.map(section => {
        const flipped = withImage.indexOf(section) % 2 === 1;
        const copy = (
          <div className="max-w-3xl space-y-4">
            <p className="text-[15px] font-semibold text-om-blue">{section.kicker}</p>
            <h2 className="text-[clamp(28px,3.4vw,42px)] font-bold leading-[1.12] text-om-navy text-balance">{section.title}</h2>
            {section.text.map(text => (
              <p key={text} className="text-[17px] text-om-muted leading-relaxed"><Rich text={text} /></p>
            ))}
          </div>
        );
        return (
          <section key={section.id} id={section.id} className="scroll-mt-28 space-y-8">
            {section.image ? (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center lg:gap-14">
                <div className={`lg:col-span-7 ${flipped ? 'lg:order-2' : ''}`}>{copy}</div>
                <div className="lg:col-span-5 rounded-3xl overflow-hidden border border-om-border">
                  <SiteImage name={section.image as Parameters<typeof SiteImage>[0]['name']} className="block h-auto w-full" />
                </div>
              </div>
            ) : copy}

            {section.table && (
              <div className="overflow-x-auto rounded-2xl border border-om-border bg-white" tabIndex={0} role="region" aria-label={section.title}>
                <table className="w-full min-w-[680px] text-left border-collapse text-[16px]">
                  {section.table.caption && <caption className="caption-bottom px-4 py-3 text-left text-[14px] text-om-muted">{section.table.caption}</caption>}
                  <thead>
                    <tr className="bg-om-arctic text-om-navy">
                      {section.table.head.map(cell => <th key={cell} scope="col" className="py-3.5 px-4 font-semibold">{cell}</th>)}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-om-border">
                    {section.table.rows.map(row => (
                      <tr key={row[0]}>
                        {row.map((cell, i) => <td key={cell} className={`py-3.5 px-4 align-top ${i ? 'text-om-muted' : 'font-semibold text-om-navy'}`}><Rich text={cell} /></td>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {section.steps && (
              <ol className={`grid grid-cols-1 gap-6 ${section.steps.length === 4 ? 'md:grid-cols-2' : 'md:grid-cols-3'}`}>
                {section.steps.map(([title, text]) => (
                  <li key={title} className="om-glass p-6 space-y-2">
                    <h3 className="text-[17px] font-semibold text-om-navy">{title}</h3>
                    <p className="text-[16px] text-om-muted leading-relaxed"><Rich text={text} /></p>
                  </li>
                ))}
              </ol>
            )}

            {section.sources && (
              <ul className="space-y-1 text-[15px]">
                {section.sources.map(([label, url]) => (
                  <li key={url}><a href={url} target="_blank" rel="noopener noreferrer" className="text-om-blue underline underline-offset-4">{label}</a></li>
                ))}
              </ul>
            )}
          </section>
        );
      })}

      {content.cta && (
        <button type="button" onClick={onOpenConsultation} className="om-btn om-btn-primary">
          {content.cta}
        </button>
      )}
    </div>
  );
}
