import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CONTACT } from '../../data/pressData';
import { NAV } from './Navbar';
import sattvion from '../../img/sattvion_logo_one.png';

const SOCIAL = [
  { name: 'IMDb', href: 'https://www.imdb.com/name/nm10311957' },
  { name: 'YouTube', href: 'https://www.youtube.com/@SRHPFilms' },
];

const BIG = 'block text-[clamp(1.5rem,2.2vw,2.1rem)] leading-[1.12] tracking-[-0.02em] hover:opacity-60 transition-opacity';

/** Always black, like a24films.com: big link columns, then a giant wordmark. */
export const Footer = () => (
  <footer className="bg-black text-white overflow-hidden">
    <div className="wrap pt-14 md:pt-20">
      <div className="grid gap-10 md:grid-cols-4">
        <nav aria-label="Footer">
          {[{ label: 'Home', to: '/' }, ...NAV].map((l) => (
            <Link key={l.to} to={l.to} className={BIG}>{l.label}</Link>
          ))}
        </nav>
        <div>
          <Link to="/terms" className={BIG}>Terms</Link>
          <Link to="/privacy" className={BIG}>Privacy</Link>
        </div>
        <div>
          {SOCIAL.map((s) => (
            <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" className={BIG}>{s.name}</a>
          ))}
        </div>
        <div className="t-label text-white/70 space-y-5">
          <p>
            {CONTACT.company}<br />
            {CONTACT.addressLines.map((l) => (<span key={l}>{l}<br /></span>))}
          </p>
          <p>
            <a href={`mailto:${CONTACT.email}`} className="u-link break-all">{CONTACT.email}</a><br />
            <a href={CONTACT.phoneHref} className="u-link">{CONTACT.phone}</a>
          </p>
          <a href={CONTACT.mapsUrl} target="_blank" rel="noopener noreferrer" className="u-link">Get directions →</a>
        </div>
      </div>

      <div className="mt-14 md:mt-20 border-t border-white/25 pt-8 md:pt-10 grid gap-6 md:grid-cols-2 items-end">
        <div>
          <h2 className="t-h2 max-w-md">Distribution, festivals, co-productions.</h2>
          <Link to="/contact" className="btn mt-6 text-white"><span>Get in touch</span></Link>
        </div>
        <p className="t-label text-white/60 md:text-right max-w-sm md:ml-auto">
          Independent art-house thrillers for global distribution, made in Evans, Georgia.
        </p>
      </div>
    </div>

    {/* giant wordmark, rises into view */}
    <motion.div
      aria-hidden
      className="wrap select-none"
      initial={{ y: '40%', opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1.1, ease: [0.2, 0.7, 0.2, 1] }}
    >
      <p className="t-giant whitespace-nowrap text-left text-[clamp(3.5rem,15vw,15rem)] leading-[0.9] pt-12 pb-8 md:pb-10">SRHP</p>
    </motion.div>

    <div className="wrap border-t border-white/25 py-5 flex flex-col gap-3 md:flex-row md:items-center md:justify-between t-label text-white/60">
      <p>© {new Date().getFullYear()} SR &amp; HP Films LLC. All rights reserved.</p>
      <a href="https://digi.sattvion.com/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-white">
        Powered by Sattvion Digi Solutions
        <img src={sattvion} alt="" className="h-4 w-auto" />
      </a>
    </div>
  </footer>
);
