import { motion } from 'framer-motion';
import { PageHeader } from '../components/ui/PageHeader';
import { ContactForm } from '../components/sections/ContactSection';

const ContactPage = () => (
  <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="min-h-screen">
    <PageHeader title="Contact" />
    <ContactForm />
  </motion.main>
);
export default ContactPage;
