import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { youtubeId } from '../../lib/films';

export const TrailerModal = ({ url, title, onClose }: { url: string | null; title: string; onClose: () => void }) => {
  useEffect(() => {
    if (!url) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    document.documentElement.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.documentElement.style.overflow = '';
    };
  }, [url, onClose]);

  const id = url ? youtubeId(url) : null;

  return createPortal(
    <AnimatePresence>
      {url && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 md:p-10"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          onClick={onClose} role="dialog" aria-modal="true" aria-label={`${title} trailer`}
        >
          <button onClick={onClose} className="absolute right-4 top-4 md:right-8 md:top-6 text-[12px] font-medium uppercase text-white u-link">
            Close ✕
          </button>
          <motion.div
            className="aspect-video w-full max-w-6xl bg-black"
            initial={{ scale: 0.96, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.96, y: 20 }}
            transition={{ duration: 0.45, ease: [0.2, 0.7, 0.2, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            {id ? (
              <iframe className="h-full w-full" src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
                title={`${title} trailer`} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
            ) : (
              <a href={url} target="_blank" rel="noopener noreferrer" className="grid h-full place-items-center text-white u-link">Open trailer</a>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
};
