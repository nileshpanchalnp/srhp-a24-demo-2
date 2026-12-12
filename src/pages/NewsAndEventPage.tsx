import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { NEWS } from '../data/newsData';
import { NewsCard } from '../components/ui/NewsCard';
import { PageHeader } from '../components/ui/PageHeader';

const PAGE = 12;

const NewsAndEventPage = () => {
  const tags = useMemo(() => ['All', ...Array.from(new Set(NEWS.map((n) => n.tag))).sort()], []);
  const [tag, setTag] = useState('All');
  const [shown, setShown] = useState(PAGE);

  const list = useMemo(() => NEWS.filter((n) => tag === 'All' || n.tag === tag), [tag]);
  const lead = list[0];
  const rest = list.slice(1, shown);

  return (
    <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="min-h-screen">
      <PageHeader title="News">Festival recognition, market appearances and coverage of SRHP Films from publications around the world.</PageHeader>

      <div className="wrap pb-20 md:pb-32">
        <div className="border-t border-line pt-3 mb-6 flex flex-wrap items-center gap-x-6 gap-y-2" role="tablist" aria-label="Filter news">
          {tags.map((t) => (
            <button key={t} role="tab" aria-selected={tag === t} onClick={() => { setTag(t); setShown(PAGE); }}
              className={`text-[12px] font-medium uppercase tracking-[0.02em] u-link ${tag === t ? '!bg-[length:100%_1px]' : 'opacity-60 hover:opacity-100'}`}>
              {t}
            </button>
          ))}
          <span className="t-label text-muted ml-auto">{list.length} stories</span>
        </div>

        {lead && (
          <a href={lead.link} target="_blank" rel="noopener noreferrer" className="group grid gap-5 md:grid-cols-12 mb-12 md:mb-16">
            <div className="relative md:col-span-8 aspect-[16/10] overflow-hidden bg-surface">
              {lead.img && <img src={lead.img} alt="" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-[1.03]" />}
            </div>
            <div className="md:col-span-4 flex flex-col justify-end">
              <p className="t-label text-muted">{lead.publication} · {lead.year} · {lead.tag}</p>
              <h2 className="t-h2 mt-3 text-[clamp(1.5rem,2.6vw,2.6rem)] u-link inline">{lead.title}</h2>
              <span className="btn mt-6 self-start"><span>Read story →</span></span>
            </div>
          </a>
        )}

        <div className="group/rail grid gap-x-3 md:gap-x-4 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {rest.map((n) => <NewsCard key={n.id} item={n} />)}
        </div>

        {shown < list.length && (
          <div className="mt-14 flex justify-center">
            <button onClick={() => setShown((s) => s + PAGE)} className="btn"><span>Load more ({list.length - shown})</span></button>
          </div>
        )}
      </div>
    </motion.main>
  );
};

export default NewsAndEventPage;
