import { ChevronDown } from 'lucide-react';

type Item = { id: string; title: string };

function Links({ items }: { items: Item[] }) {
  return (
    <ul className="mt-3 space-y-1">
      {items.map(({ id, title }) => (
        <li key={id}><a href={`#${id}`} className="om-focus block py-1.5 text-[15px] leading-snug text-[var(--om-muted)] hover:text-[var(--om-blue)]">{title}</a></li>
      ))}
    </ul>
  );
}

/** İçindekiler: açılır panel. `sidebar` verilirse geniş ekranda panel yerine yanda duran liste görünür. */
export function PageContents({ label, items, sidebar = false }: { label: string; items: Item[]; sidebar?: boolean }) {
  return (
    <nav aria-label={label} className={sidebar ? 'lg:sticky lg:top-32 lg:self-start' : undefined}>
      <details className={`group rounded-3xl border border-[var(--om-border)] bg-white/70 px-6 py-4 ${sidebar ? 'lg:hidden' : ''}`}>
        <summary className="om-focus flex cursor-pointer list-none items-center justify-between gap-4 text-[16px] font-semibold text-[var(--om-navy)] [&::-webkit-details-marker]:hidden">
          {label}
          <ChevronDown size={20} aria-hidden="true" className="shrink-0 text-[var(--om-blue)] transition-transform group-open:rotate-180" />
        </summary>
        <Links items={items} />
      </details>
      {sidebar && (
        <div className="hidden lg:block">
          <p className="text-[15px] font-semibold text-[var(--om-navy)]">{label}</p>
          <Links items={items} />
        </div>
      )}
    </nav>
  );
}
