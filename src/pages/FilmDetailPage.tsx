import { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { VISIBLE, findFilm, filmPath, genreOf, stillOf, yearOf } from '../lib/films';
import { NEWS } from '../data/newsData';
import { FilmArt } from '../components/ui/FilmArt';
import { FilmCard } from '../components/ui/FilmCard';
import { NewsCard } from '../components/ui/NewsCard';
import { Rail } from '../components/ui/Rail';
import { Reveal } from '../components/ui/Reveal';
import { TrailerModal } from '../components/ui/TrailerModal';

const Row = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div className="grid grid-cols-[7.5rem_1fr] gap-4 border-t border-line/20 py-3 text-[14px] leading-snug">
    <dt className="t-label text-muted pt-0.5">{label}</dt>
    <dd>{children}</dd>
  </div>
);

export const FilmDetailPage = () => {
  const { id } = useParams();
  const film = findFilm(id);
  const [playing, setPlaying] = useState(false);
  if (!film) return <Navigate to="/films" replace />;

  const idx = VISIBLE.findIndex((f) => f.id === film.id);
  const next = VISIBLE[(idx + 1) % VISIBLE.length];
  const others = VISIBLE.filter((f) => f.id !== film.id);
  const press = NEWS.filter((n) => n.title.toLowerCase().includes(film.title.toLowerCase())).slice(0, 8);
  const poster = film.posterUrl;

  return (
    <motion.main key={film.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      {/* full-bleed still */}
      <section data-hero className="relative h-[68svh] md:h-[86svh] bg-black">
        <FilmArt film={film} src={stillOf(film)} eager className="h-full w-full" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/20" />
        {film.trailerUrl && (
          <button onClick={() => setPlaying(true)} aria-label={`Play ${film.title} trailer`}
            className="group absolute left-1/2 top-1/2 grid h-20 w-20 md:h-28 md:w-28 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/80 text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-black">
            <svg viewBox="0 0 24 24" className="ml-1 h-7 w-7 md:h-9 md:w-9" fill="currentColor"><path d="M7 4.5v15l13-7.5z" /></svg>
          </button>
        )}
      </section>

      {/* title left, credits right */}
      <section className="wrap pt-6 md:pt-8 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <motion.h1 className="t-giant" style={{ fontSize: `min(13vw, 14rem, ${(110 / Math.max(film.title.length, 5)).toFixed(2)}vw)` }}
            initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.9, ease: [0.2, 0.7, 0.2, 1] }}>
            {film.title}
          </motion.h1>
        </div>
        <dl className="lg:col-span-4 lg:pt-3">
          <Row label="Status">{film.statusLabel ?? film.status}{film.statusNote ? <span className="text-muted"> · {film.statusNote}</span> : null}</Row>
          <Row label="Genre">{genreOf(film)}</Row>
          <Row label="Year">{yearOf(film)}{film.type ? <span className="text-muted"> · {film.type}</span> : null}</Row>
          {film.contentRating && <Row label="Rated">{film.contentRating}</Row>}
          {film.rating > 0 && <Row label="Audience">{film.rating.toFixed(1)} / 10</Row>}
          {film.credits?.map((c) => <Row key={c.label} label={c.label}>{c.value}</Row>)}
          {film.platform.length > 0 && <Row label="Watch on">{film.platform.join(', ')}</Row>}
          <div className="border-t border-line/20 pt-5 flex flex-wrap gap-2">
            {film.trailerUrl && <button onClick={() => setPlaying(true)} className="btn-solid">Watch trailer →</button>}
            {film.links?.map((l) => (
              <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer" className="btn"><span>{l.label} →</span></a>
            ))}
          </div>
        </dl>
      </section>

      {/* synopsis + poster */}
      <section className="wrap pt-16 md:pt-28">
        <div className="border-t border-line pt-4 grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <h2 className="t-label text-muted mb-4">Synopsis</h2>
            <p className="font-display tracking-[-0.025em] leading-[1.12] text-[clamp(1.5rem,2.8vw,2.75rem)]">{film.synopsis}</p>
          </Reveal>
          {poster && (
            <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-9">
              <img src={poster} alt={`${film.title} poster`} loading="lazy" className="w-full max-w-sm lg:max-w-none" />
            </Reveal>
          )}
        </div>
      </section>

      {press.length > 0 && (
        <section className="wrap pt-20 md:pt-32">
          <Rail title="In the press" itemClass="w-[78vw] sm:w-[46vw] lg:w-[23.5vw]">
            {press.map((n) => <NewsCard key={n.id} item={n} />)}
          </Rail>
        </section>
      )}

      <section className="wrap pt-20 md:pt-32">
        <Rail title="More films" to="/films" linkLabel="All films">
          {others.map((f) => <FilmCard key={f.id} film={f} />)}
        </Rail>
      </section>

      {/* next film, as a full-width link */}
      <Link to={filmPath(next)} className="group mt-20 md:mt-32 block border-t border-line">
        <div className="wrap py-8 md:py-12 flex items-end justify-between gap-6">
          <div>
            <p className="t-label text-muted mb-2">Next film</p>
            <p className="t-giant text-[clamp(3rem,10vw,10rem)] transition-transform duration-500 group-hover:translate-x-3">{next.title}</p>
          </div>
          <span aria-hidden className="text-4xl md:text-6xl pb-2">→</span>
        </div>
      </Link>

      <TrailerModal url={playing ? film.trailerUrl : null} title={film.title} onClose={() => setPlaying(false)} />
    </motion.main>
  );
};
