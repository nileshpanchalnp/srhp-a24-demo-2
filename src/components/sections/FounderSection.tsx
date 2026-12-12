import { Link } from 'react-router-dom';
import { FOUNDER, LEADERS } from '../../data/aboutData';
import { Reveal } from '../ui/Reveal';

const photo = LEADERS.find((l) => l.name === FOUNDER.name);

/** First block after the hero: the person behind the studio, with his Instagram. */
export const FounderSection = () => (
  <section className="wrap pt-14 md:pt-24">
    <div className="grid gap-8 md:gap-12 lg:grid-cols-12 border-t border-line pt-4 md:pt-6">
      <Reveal className="lg:col-span-4">
        <div className="aspect-[4/5] max-w-md overflow-hidden bg-surface">
          {photo && (
            <img src={photo.photo} alt={FOUNDER.name} loading="lazy"
              className="h-full w-full object-cover" style={{ objectPosition: photo.focus }} />
          )}
        </div>
      </Reveal>

      <Reveal delay={0.1} className="lg:col-span-8 flex flex-col justify-between gap-10">
        <div>
          <p className="t-label text-muted">{FOUNDER.role}</p>
          <h2 className="t-giant mt-2 text-[clamp(3rem,9vw,9rem)]">{FOUNDER.name}</h2>
          <p className="t-h2 mt-6 md:mt-8 max-w-2xl">{FOUNDER.lead}</p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 md:items-end">
          <div className="space-y-4 text-[15px] leading-relaxed max-w-md">
            {FOUNDER.text.map((t) => <p key={t}>{t}</p>)}
          </div>
          <div className="flex flex-wrap gap-2 md:justify-end">
            {FOUNDER.instagram && (
              <a href={FOUNDER.instagram} target="_blank" rel="noopener noreferrer" className="btn-solid">Instagram →</a>
            )}
            <Link to="/about" className="btn"><span>About the studio →</span></Link>
          </div>
        </div>
      </Reveal>
    </div>
  </section>
);
