import { FILMS } from '../data/filmsData';
import type { IFilm } from '../types/film.types';

export const VISIBLE = FILMS.filter((f) => !f.hidden);
export const UPCOMING = VISIBLE.filter((f) => f.status !== 'Released');
export const RELEASED = VISIBLE.filter((f) => f.status === 'Released');

export const filmPath = (f: IFilm) => `/films/${f.id}`;
export const findFilm = (id?: string) => VISIBLE.find((f) => f.id === id);
export const yearOf = (f: IFilm) => f.yearLabel ?? String(f.year);
export const genreOf = (f: IFilm) => f.genreLabel ?? f.genre.join(', ');
export const stillOf = (f: IFilm) => f.heroPosterUrl || f.posterUrl || '';

/** YouTube id from any watch / youtu.be / embed url. */
export const youtubeId = (url: string) => {
  const m = url.match(/(?:v=|youtu\.be\/|embed\/)([\w-]{11})/);
  return m ? m[1] : null;
};
