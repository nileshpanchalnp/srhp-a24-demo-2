import type { IFilm } from '../../types/film.types';

/** Film image, or a typographic card when no artwork has been supplied yet (e.g. Grace). */
export const FilmArt = ({ film, src, className = '', imgClassName = '', eager = false }: {
  film: IFilm; src?: string; className?: string; imgClassName?: string; eager?: boolean;
}) => {
  const url = src ?? (film.heroPosterUrl || film.posterUrl);
  return (
    <div className={`relative overflow-hidden bg-neutral-900 ${className}`}>
      {url ? (
        <img
          src={url}
          alt={film.title}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          className={`absolute inset-0 h-full w-full object-cover ${imgClassName}`}
        />
      ) : (
        <div className={`absolute inset-0 flex items-end bg-[radial-gradient(ellipse_at_30%_20%,#3a3a3a,#050505_70%)] p-[6%] ${imgClassName}`}>
          <span className="t-giant text-white/90 text-[clamp(2rem,9vw,7rem)]">{film.title}</span>
        </div>
      )}
    </div>
  );
};
