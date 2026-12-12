import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { VISIBLE } from '../lib/films';
import { FilmCard } from '../components/ui/FilmCard';
import { PageHeader } from '../components/ui/PageHeader';

const FILTERS = [
  { key: 'all', label: 'All', test: () => true },
  { key: 'soon', label: 'Coming soon', test: (s: string) => s !== 'Released' },
  { key: 'out', label: 'Released', test: (s: string) => s === 'Released' },
] as const;

export const AllFilmsPage = () => {
  const [key, setKey] = useState<(typeof FILTERS)[number]['key']>('all');
  const films = useMemo(() => {
    const f = FILTERS.find((x) => x.key === key)!;
    return VISIBLE.filter((film) => f.test(film.status));
  }, [key]);

  return (
    <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="min-h-screen">
      <PageHeader title="Films">The full SRHP slate: feature films and series, from festival award winners to titles in production.</PageHeader>
      <div className="wrap pb-20 md:pb-32">
        <div className="border-t border-line pt-3 mb-6 flex items-center justify-between gap-4">
          <div className="flex flex-wrap gap-x-6 gap-y-1" role="tablist" aria-label="Filter films">
            {FILTERS.map((f) => (
              <button key={f.key} role="tab" aria-selected={key === f.key} onClick={() => setKey(f.key)}
                className={`text-[12px] font-medium uppercase tracking-[0.02em] u-link ${key === f.key ? '!bg-[length:100%_1px]' : 'opacity-60 hover:opacity-100'}`}>
                {f.label}
              </button>
            ))}
          </div>
          <span className="t-label text-muted">{films.length} titles</span>
        </div>

        <motion.div layout className="group/rail grid gap-x-3 md:gap-x-4 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {films.map((f) => (
              <motion.div key={f.id} layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
                <FilmCard film={f} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </motion.main>
  );
};
