import { NEWS } from '../../data/newsData';
import { Rail } from '../ui/Rail';
import { NewsCard } from '../ui/NewsCard';

export const NewsSection = () => (
  <section className="wrap pt-20 md:pt-32">
    <Rail title="Latest news" to="/newsandevent" linkLabel="All news" itemClass="w-[78vw] sm:w-[46vw] lg:w-[23.5vw]">
      {NEWS.slice(0, 8).map((n) => <NewsCard key={n.id} item={n} />)}
    </Rail>
  </section>
);
