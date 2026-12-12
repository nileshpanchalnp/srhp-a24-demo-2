import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Lenis from '@studio-freight/lenis';
import { AnimatePresence } from 'framer-motion';
import Home from './pages/Home';
import NewsAndEventPage from './pages/NewsAndEventPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import { FilmDetailPage } from './pages/FilmDetailPage';
import { LegalPage } from './pages/LegalPage';
import { AllFilmsPage } from './pages/Allfilmspage';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';

function App() {
  const location = useLocation();

  /* smooth scroll (Lenis), disabled for people who prefer reduced motion */
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const lenis = new Lenis({ duration: 1.1, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
    let raf = 0;
    const loop = (time: number) => { lenis.raf(time); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); lenis.destroy(); };
  }, []);

  /* every page opens at the top */
  useEffect(() => { window.scrollTo(0, 0); }, [location.pathname]);

  return (
    <div className="min-h-screen bg-bg text-fg">
      <Navbar />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/films" element={<AllFilmsPage />} />
          <Route path="/films/:id" element={<FilmDetailPage />} />
          <Route path="/newsandevent" element={<NewsAndEventPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/terms" element={<LegalPage type="terms" />} />
          <Route path="/privacy" element={<LegalPage type="privacy" />} />
        </Routes>
      </AnimatePresence>
      <Footer />
    </div>
  );
}

export default App;
