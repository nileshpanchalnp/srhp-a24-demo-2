import { Link } from 'react-router-dom';
import type { IFilm } from '../../types/film.types';
import { FilmArt } from './FilmArt';
import { filmPath, yearOf } from '../../lib/films';

/**
 * A24 card: landscape still, title left, year right.
 * Parent should carry the `group/rail` class: hovering one card dims its siblings (the highlight).
 */
export const FilmCard = ({ film, ratio = 'aspect-[4/3]', poster = false }: { film: IFilm; ratio?: string; poster?: boolean }) => (
  <Link
    to={filmPath(film)}
    className="group/card block transition-opacity duration-500 group-hover/rail:opacity-40 hover:!opacity-100 focus-visible:!opacity-100"
  >
    <FilmArt
      film={film}
      src={poster ? film.posterUrl || film.heroPosterUrl : undefined}
      className={ratio}
      imgClassName="transition-transform duration-[900ms] ease-[cubic-bezier(.2,.7,.2,1)] group-hover/card:scale-[1.04]"
    />
    <div className="mt-2.5 flex items-baseline justify-between gap-4">
      <h3 className="text-[15px] md:text-[17px] leading-tight tracking-[-0.01em]">{film.title}</h3>
      <span className="text-[12px] text-muted tabular-nums shrink-0">{yearOf(film)}</span>
    </div>
    <p className="mt-0.5 text-[12px] text-muted">{film.statusLabel ?? film.status}{film.type === 'Web Series' ? ' · Series' : ''}</p>
  </Link>
);
