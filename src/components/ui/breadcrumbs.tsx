import { Fragment } from 'react';
import { Link } from 'react-router-dom';

/** Görünen sayfa yolu. Üst basamaklar BreadcrumbList verisiyle aynıdır; bulunulan sayfa hemen altındaki H1'de yazdığı için yalnız istenirse eklenir. */
export function Breadcrumbs({ items, current, className = '' }: { items: { name: string; to: string }[]; current?: string; className?: string }) {
  return (
    <nav aria-label="Breadcrumb" className={`flex flex-wrap items-center gap-2 text-[15px] font-medium text-[var(--om-muted)] ${className}`}>
      {items.map((item, index) => (
        <Fragment key={item.to}>
          {index > 0 && <span aria-hidden="true">/</span>}
          <Link to={item.to} className="om-focus transition-colors hover:text-[var(--om-blue)]">{item.name}</Link>
        </Fragment>
      ))}
      {current && <><span aria-hidden="true">/</span><span aria-current="page" className="font-semibold text-[var(--om-navy)]">{current}</span></>}
    </nav>
  );
}
