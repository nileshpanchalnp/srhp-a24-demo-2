import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';
import logo from '../../img/srhp_logo.webp';

export const NAV = [
  { label: 'Films', to: '/films' },
  { label: 'News', to: '/newsandevent' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

/**
 * A24-style header.
 * Transparent with white type while any element marked `data-hero` sits under it,
 * solid page colour once the visitor scrolls past it (works on every page with a hero).
 */
const useOverHero = () => {
  const { pathname } = useLocation();
  const [over, setOver] = useState(false);
  useEffect(() => {
    const check = () => {
      const hero = document.querySelector('[data-hero]');
      setOver(!!hero && hero.getBoundingClientRect().bottom > 64);
    };
    check();
    const t = window.setTimeout(check, 120); // after the route's page has mounted
    window.addEventListener('scroll', check, { passive: true });
    window.addEventListener('resize', check);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener('scroll', check);
      window.removeEventListener('resize', check);
    };
  }, [pathname]);
  return over;
};

const ThemeSwitch = ({ className = '' }: { className?: string }) => {
  const { isDark, toggleTheme } = useTheme();
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      className={`relative h-[18px] w-8 rounded-full border border-current transition-colors ${className}`}
    >
      <span className={`absolute top-[2px] h-3 w-3 rounded-full bg-current transition-all duration-300 ${isDark ? 'left-[15px]' : 'left-[2px]'}`} />
    </button>
  );
};

export const Navbar = () => {
  const over = useOverHero();
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : '';
  }, [open]);

  const tone = over ? 'text-white' : 'text-fg';

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${over ? 'bg-transparent' : 'bg-bg/95 backdrop-blur-md border-b border-line/10'} ${tone}`}
      >
        {over && <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-black/45 to-transparent" />}
        <div className="wrap grid h-14 md:h-16 grid-cols-[1fr_auto_1fr] items-center">
          <nav aria-label="Primary" className="hidden md:flex items-center gap-6 lg:gap-8">
            {NAV.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) =>
                  `text-[12px] font-medium uppercase tracking-[0.02em] u-link ${isActive ? '!bg-[length:100%_1px]' : ''}`
                }
              >
                {l.label}
              </NavLink>
            ))}
          </nav>
          <button
            type="button"
            className="md:hidden justify-self-start text-[12px] font-medium uppercase"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
          >
            Menu
          </button>

          <Link to="/" aria-label="SRHP Films, home" className="justify-self-center">
            <img src={logo} alt="SRHP Films" className="h-8 md:h-10 w-auto" />
          </Link>

          <div className="flex items-center justify-self-end gap-4 md:gap-5">
            <ThemeSwitch className="hidden sm:block" />
            <Link to="/contact" className="hidden md:inline text-[12px] font-medium uppercase tracking-[0.02em] u-link">
              Get in touch →
            </Link>
            <ThemeSwitch className="sm:hidden" />
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[60] flex flex-col bg-black text-white"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.55, ease: [0.7, 0, 0.2, 1] }}
          >
            <div className="wrap flex h-14 items-center justify-between">
              <img src={logo} alt="" className="h-8 w-auto" />
              <button onClick={() => setOpen(false)} className="text-[12px] font-medium uppercase">Close</button>
            </div>
            <nav aria-label="Mobile" className="wrap mt-6 flex flex-col">
              {[{ label: 'Home', to: '/' }, ...NAV].map((l, i) => (
                <motion.div
                  key={l.to}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + i * 0.06, duration: 0.5 }}
                  className="border-t border-white/20"
                >
                  <Link to={l.to} className="block py-3 t-giant text-[clamp(2.75rem,13vw,5rem)]">{l.label}</Link>
                </motion.div>
              ))}
            </nav>
            <div className="wrap mt-auto pb-8 t-label text-white/60">SR &amp; HP Films LLC — Evans, Georgia</div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
