import { Link } from 'react-router-dom';
import { INTRO, INTRO_SHORT, HOW_WE_WORK, PIPELINE, LEADERS, GLOBAL_COPY, LOCATIONS, STATS } from '../../data/aboutData';
import { SectionHead } from '../ui/SectionHead';
import { Reveal } from '../ui/Reveal';

/** compact = home teaser · full = /about page */
export const AboutSection = ({ full = false }: { full?: boolean }) => (
  <section className={`wrap ${full ? 'pt-6 pb-20 md:pb-32' : 'pt-20 md:pt-32'}`}>
    {!full && <SectionHead title="The studio" to="/about" linkLabel="About us" />}

    <Reveal>
      <p className="font-display font-normal tracking-[-0.035em] leading-[1.02] text-[clamp(1.9rem,4.6vw,4.6rem)] max-w-[22ch] md:max-w-[26ch]">
        {full ? INTRO : INTRO_SHORT}
      </p>
    </Reveal>

    <dl className="mt-10 md:mt-16 grid grid-cols-1 sm:grid-cols-3 border-t border-line">
      {STATS.map((s) => (
        <div key={s.label} className="border-b sm:border-b-0 sm:border-r last:border-r-0 border-line/20 py-5 sm:pr-6">
          <dt className="t-label text-muted order-2">{s.label}</dt>
          <dd className="t-giant text-[clamp(3rem,7vw,7rem)] mt-1">{s.value}</dd>
        </div>
      ))}
    </dl>

    {full && (
      <>
        {/* leadership */}
        <div className="mt-20 md:mt-32">
          <SectionHead title="People" />
          <div className="grid gap-8 md:grid-cols-3 group/rail">
            {LEADERS.map((p) => (
              <Reveal key={p.name}>
                <article className="group/card transition-opacity duration-500 group-hover/rail:opacity-40 hover:!opacity-100">
                  <div className="aspect-[4/5] overflow-hidden bg-surface">
                    <img src={p.photo} alt={p.name} loading="lazy"
                      className="h-full w-full object-cover grayscale transition duration-[900ms] group-hover/card:grayscale-0 group-hover/card:scale-[1.03]"
                      style={{ objectPosition: p.focus }} />
                  </div>
                  <h3 className="t-h3 mt-3">{p.name}</h3>
                  <p className="text-[12px] text-muted">{p.role}</p>
                  <p className="mt-3 max-w-md text-[14px] leading-relaxed">{p.bio}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        {/* how we work: a real sequence */}
        <div className="mt-20 md:mt-32">
          <SectionHead title="How we work" />
          <div className="grid gap-10 lg:grid-cols-12">
            <p className="lg:col-span-5 text-[17px] md:text-[19px] leading-relaxed tracking-[-0.01em]">{HOW_WE_WORK}</p>
            <ol className="lg:col-span-7 lg:col-start-6 border-t border-line">
              {PIPELINE.map((p, i) => (
                <li key={p.step} className="grid grid-cols-[2.5rem_1fr] md:grid-cols-[3rem_1fr_1fr] gap-x-4 border-b border-line/20 py-5">
                  <span className="t-label text-muted pt-1.5">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h3 className="t-h3">{p.step}</h3>
                    <p className="text-[12px] text-muted mt-0.5">{p.where}</p>
                  </div>
                  <p className="col-start-2 md:col-start-auto mt-2 md:mt-0 text-[14px] leading-relaxed text-muted">{p.note}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* global */}
        <div className="mt-20 md:mt-32">
          <SectionHead title="Global footprint" />
          <div className="grid gap-10 lg:grid-cols-12">
            <p className="lg:col-span-5 text-[17px] md:text-[19px] leading-relaxed tracking-[-0.01em]">{GLOBAL_COPY}</p>
            <div className="lg:col-span-7 lg:col-start-6 border-t border-line">
              {LOCATIONS.map((l) => (
                <div key={l.label} className="grid grid-cols-[6rem_1fr_auto] gap-x-4 border-b border-line/20 py-4 items-baseline">
                  <span className="t-label text-muted">{l.label}</span>
                  <span className="t-h3">{l.value}</span>
                  <span className="text-[12px] text-muted">{l.note}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </>
    )}

    {!full && (
      <Link to="/about" className="btn mt-10"><span>Meet the team →</span></Link>
    )}
  </section>
);
