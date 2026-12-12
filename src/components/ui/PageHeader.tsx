import { ReactNode } from 'react';
import { motion } from 'framer-motion';

/** Page opener: giant title, small note on the right (A24 "Film", "Notes" index pages). */
export const PageHeader = ({ title, children }: { title: string; children?: ReactNode }) => (
  <header className="wrap pt-28 md:pt-40 pb-8 md:pb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
    <motion.h1
      className="t-h1"
      initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, ease: [0.2, 0.7, 0.2, 1] }}
    >
      {title}
    </motion.h1>
    {children && <div className="max-w-xs text-[14px] leading-relaxed text-muted md:pb-3">{children}</div>}
  </header>
);
