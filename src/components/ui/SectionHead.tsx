import { ReactNode } from 'react';
import { Link } from 'react-router-dom';

/** A24 section header: a full-width hairline, big title on the left, small link on the right. */
export const SectionHead = ({ title, to, linkLabel, children }: { title: string; to?: string; linkLabel?: string; children?: ReactNode }) => (
  <div className="border-t border-line pt-3 md:pt-4 mb-5 md:mb-7 flex items-start justify-between gap-6">
    <h2 className="t-h2">{title}</h2>
    <div className="flex items-center gap-4 pt-1 md:pt-2 shrink-0">
      {children}
      {to && (
        <Link to={to} className="text-[11px] md:text-[12px] font-medium uppercase tracking-[0.02em] u-link">
          {linkLabel ?? 'View all'} →
        </Link>
      )}
    </div>
  </div>
);
