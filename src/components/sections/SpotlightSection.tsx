import { Link } from 'react-router-dom';
import { findFilm, filmPath, stillOf } from '../../lib/films';
import { FESTIVAL_AWARDS, MARKET_APPEARANCE } from '../../data/pressData';
import { FilmArt } from '../ui/FilmArt';
import { SectionHead } from '../ui/SectionHead';
import { Reveal } from '../ui/Reveal';

/** Home "spotlight": the festival-winning feature, with its recognition listed like credits. */
export const SpotlightSection = () => {
  const film = findFilm('2');
  if (!film) return null;
  return (
    <section className="wrap pt-20 md:pt-32">
      <SectionHead title="Festival spotlight" to={filmPath(film)} linkLabel="View film" />
      <div className="grid gap-8 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <Link to={filmPath(film)} className="group block">
            <FilmArt film={film} src={stillOf(film)} className="aspect-[16/10]"
              imgClassName="transition-transform duration-[1200ms] ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-[1.03]" />
            <h3 className="t-giant mt-4 text-[clamp(3rem,9vw,9rem)]">{film.title}</h3>
          </Link>
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-5 lg:pt-1">
          <p className="t-h3 max-w-md">{film.statusLabel} · {film.statusNote}</p>
          <p className="mt-4 max-w-md text-[15px] leading-relaxed text-muted">{film.synopsis}</p>
          <ul className="mt-8 border-t border-line">
            {FESTIVAL_AWARDS.map((a) => (
              <li key={a.festival} className="grid grid-cols-[1fr_auto] gap-x-4 border-b border-line/20 py-2.5 text-[13px] leading-snug">
                <span>{a.festival}{a.note ? <span className="text-muted"> · {a.note}</span> : null}</span>
                <span className="text-right text-muted">{a.category ?? a.status}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 t-label text-muted">
            {MARKET_APPEARANCE.event}, {MARKET_APPEARANCE.date}: {MARKET_APPEARANCE.badge.presenting.join(' & ')} presented to buyers.
          </p>
        </Reveal>
      </div>
    </section>
  );
};
