import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { useScrolledPast } from '../hooks/useScrollSpy';

/** Floating back-to-top button. Appears once the hero has scrolled away. */
export default function BackToTop() {
  // ~80vh: roughly the height of the hero.
  const visible = useScrolledPast(typeof window !== 'undefined' ? window.innerHeight * 0.8 : 600);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="fixed bottom-6 right-6 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-petal text-plum shadow-petalLg"
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          whileHover={{ y: -4, scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          transition={{ type: 'spring', stiffness: 300, damping: 22 }}
        >
          {/* Soft pulsing halo */}
          <motion.span
            className="absolute inset-0 rounded-full bg-blush/50"
            animate={{ scale: [1, 1.35], opacity: [0.5, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut' }}
          />
          <ArrowUp className="relative h-5 w-5" aria-hidden />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
