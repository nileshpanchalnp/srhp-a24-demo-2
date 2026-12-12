import { Rail } from '../ui/Rail';
import { FilmCard } from '../ui/FilmCard';
import { UPCOMING, RELEASED } from '../../lib/films';

export const FilmRails = () => (
  <section className="wrap pt-20 md:pt-32 space-y-16 md:space-y-24">
    <Rail title="Coming soon" to="/films" linkLabel="All films">
      {UPCOMING.map((f) => <FilmCard key={f.id} film={f} />)}
    </Rail>
    <Rail title="Watch at home" to="/films" linkLabel="All films">
      {RELEASED.map((f) => <FilmCard key={f.id} film={f} />)}
    </Rail>
  </section>
);
