import type { INewsData } from '../../data/newsData';

export const NewsCard = ({ item, ratio = 'aspect-[4/3]' }: { item: INewsData; ratio?: string }) => (
  <a
    href={item.link}
    target="_blank"
    rel="noopener noreferrer"
    className="group/card block transition-opacity duration-500 group-hover/rail:opacity-40 hover:!opacity-100 focus-visible:!opacity-100"
  >
    <div className={`relative overflow-hidden bg-surface ${ratio}`}>
      {item.img ? (
        <img src={item.img} alt="" loading="lazy" decoding="async"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(.2,.7,.2,1)] group-hover/card:scale-[1.04]" />
      ) : (
        <div className="absolute inset-0 flex items-end p-5"><span className="t-h2">{item.publication}</span></div>
      )}
    </div>
    <div className="mt-2.5 flex items-baseline justify-between gap-4 text-[12px] text-muted">
      <span>{item.publication}</span>
      <span className="tabular-nums">{item.year}</span>
    </div>
    <h3 className="mt-1 text-[15px] md:text-[16px] leading-snug tracking-[-0.01em] line-clamp-3">{item.title}</h3>
  </a>
);
