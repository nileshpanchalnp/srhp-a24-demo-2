import { ReactNode, useCallback, useEffect, useRef, useState } from 'react';
import { SectionHead } from './SectionHead';

/**
 * Horizontal rail with prev/next arrows (A24 "Watch at home" row).
 * Children are the cards; each is wrapped to a fixed responsive width.
 */
export const Rail = ({ title, to, linkLabel, children, itemClass = 'w-[78vw] sm:w-[46vw] lg:w-[31vw]' }: {
  title: string; to?: string; linkLabel?: string; children: ReactNode[]; itemClass?: string;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const update = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 8 });
  }, []);

  useEffect(() => {
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, [update]);

  const go = (dir: 1 | -1) => {
    const el = ref.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: 'smooth' });
  };

  const Arrow = ({ dir, off }: { dir: 1 | -1; off: boolean }) => (
    <button
      type="button"
      aria-label={dir === 1 ? 'Next' : 'Previous'}
      disabled={off}
      onClick={() => go(dir)}
      className="grid h-9 w-9 place-items-center text-fg transition-opacity disabled:opacity-25 hover:opacity-60"
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.4">
        <path d={dir === 1 ? 'M9 5l7 7-7 7' : 'M15 5l-7 7 7 7'} />
      </svg>
    </button>
  );

  return (
    <div>
      <SectionHead title={title} to={to} linkLabel={linkLabel}>
        {!(edge.start && edge.end) && (
          <div className="hidden sm:flex -my-2">
            <Arrow dir={-1} off={edge.start} />
            <Arrow dir={1} off={edge.end} />
          </div>
        )}
      </SectionHead>
      <div
        ref={ref}
        onScroll={update}
        className="group/rail no-scrollbar -mx-4 sm:-mx-6 lg:-mx-8 flex snap-x snap-mandatory gap-3 md:gap-4 overflow-x-auto px-4 sm:px-6 lg:px-8 scroll-px-4 sm:scroll-px-6 lg:scroll-px-8"
        data-lenis-prevent-wheel
      >
        {children.map((c, i) => (
          <div key={i} className={`shrink-0 snap-start ${itemClass}`}>{c}</div>
        ))}
      </div>
    </div>
  );
};
