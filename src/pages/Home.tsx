import { useState } from 'react';
import { motion } from 'framer-motion';
import type { IFilm } from '../types/film.types';
import { HeroStack } from '../components/sections/HeroStack';
import { FounderSection } from '../components/sections/FounderSection';
import { FilmRails } from '../components/sections/FilmRails';
import { SpotlightSection } from '../components/sections/SpotlightSection';
import { AboutSection } from '../components/sections/AboutSection';
import { NewsSection } from '../components/sections/NewsSection';
import { ContactCta } from '../components/sections/ContactSection';
import { TrailerModal } from '../components/ui/TrailerModal';

/**
 * Home, in the order of a24films.com:
 * stacked full-screen hero (each film slides over the last) -> founder -> rails -> spotlight -> studio -> news -> CTA.
 */
const Home = () => {
  const [trailer, setTrailer] = useState<IFilm | null>(null);
  return (
    <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
      <HeroStack onTrailer={setTrailer} />
      <div className="relative z-10 bg-bg">
        <FounderSection />
        <FilmRails />
        <SpotlightSection />
        <AboutSection />
        <NewsSection />
        <ContactCta />
      </div>
      <TrailerModal url={trailer?.trailerUrl ?? null} title={trailer?.title ?? ''} onClose={() => setTrailer(null)} />
    </motion.main>
  );
};

export default Home;
