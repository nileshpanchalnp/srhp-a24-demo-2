import { motion } from 'framer-motion';
import { PageHeader } from '../components/ui/PageHeader';
import { AboutSection } from '../components/sections/AboutSection';
import { ContactCta } from '../components/sections/ContactSection';

const AboutPage = () => (
  <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
    <PageHeader title="About" />
    <AboutSection full />
    <ContactCta />
  </motion.main>
);
export default AboutPage;
