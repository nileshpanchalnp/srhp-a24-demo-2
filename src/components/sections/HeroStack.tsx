import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import type { IFilm } from '../../types/film.types';
import { VISIBLE, filmPath, genreOf, stillOf, yearOf } from '../../lib/films';
import { FilmArt } from '../ui/FilmArt';

/** Films that have a wide still, in slate order. */
const SLIDES = VISIBLE.filter((f) => stillOf(f)).slice(0, 5);

const Panel = ({ film, index, last, onTrailer }: { film: IFilm; index: number; last: boolean; onTrailer: (f: IFilm) => void }) => {
  const ref = useRef<HTMLElement>(null);
  /* while the NEXT panel slides up over this one, this one recedes: slight scale + dim */
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, last ? 1 : 0.94]);
  const dim = useTransform(scrollYProgress, [0, 1], [0, last ? 0 : 0.65]);
  const titleY = useTransform(scrollYProgress, [0, 1], ['0%', last ? '0%' : '-12%']);

  return (
    <section ref={ref} className="sticky top-0 h-[100svh] overflow-hidden bg-black text-white" aria-label={film.title}>
      <motion.div style={{ scale }} className="absolute inset-0 origin-center">
        <FilmArt film={film} src={stillOf(film)} eager={index === 0} className="h-full w-full" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/25" />
        <motion.div aria-hidden style={{ opacity: dim }} className="absolute inset-0 bg-black" />
      </motion.div>

      {/* top-right action, like "BUY TICKETS" on a24films.com */}
      <div className="absolute right-4 sm:right-6 lg:right-8 top-[26%] md:top-[30%]">
        {film.trailerUrl ? (
          <button onClick={() => onTrailer(film)} className="btn-on-photo">Watch trailer <span aria-hidden>→</span></button>
        ) : (
          <Link to={filmPath(film)} className="btn-on-photo">View film <span aria-hidden>→</span></Link>
        )}
      </div>

      {/* giant title, bottom-left, whole width */}
      <motion.div style={{ y: titleY }} className="absolute inset-x-0 bottom-0 wrap pb-5 md:pb-8">
        <p className="t-label mb-3 flex flex-wrap gap-x-5 gap-y-1 text-white/85">
          <span>{film.statusLabel ?? film.status}</span>
          <span>{genreOf(film)}</span>
          <span>{yearOf(film)}</span>
        </p>
        <Link to={filmPath(film)} className="block">
          <h2
            className="t-giant whitespace-nowrap"
            /* one line, always: size shrinks with title length so it spans the screen like A24 */
            style={{ fontSize: `min(17vw, 19rem, ${(168 / Math.max(film.title.length, 6)).toFixed(2)}vw)` }}
          >
            {film.title}
          </h2>
        </Link>
      </motion.div>
    </section>
  );
};

export const HeroStack = ({ onTrailer }: { onTrailer: (f: IFilm) => void }) => (
  <div data-hero className="relative">
    {SLIDES.map((f, i) => (
      <Panel key={f.id} film={f} index={i} last={i === SLIDES.length - 1} onTrailer={onTrailer} />
    ))}
  </div>
);
