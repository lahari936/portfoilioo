import { motion } from 'framer-motion';

/**
 * Splash screen shown briefly on first load: a pulsing "L" monogram inside a
 * soft gradient ring, with a thin progress shimmer underneath.
 */
export default function Loader() {
  return (
    <motion.div
      key="loader"
      className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-cream"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }}
    >
      {/* Ambient blush glow behind the monogram */}
      <div className="pointer-events-none absolute h-72 w-72 rounded-full bg-blush-light/60 blur-3xl" />

      <motion.div
        className="relative flex h-28 w-28 items-center justify-center rounded-full bg-gradient-petal shadow-petalLg"
        animate={{ scale: [1, 1.08, 1] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
      >
        {/* Rotating outer ring */}
        <motion.span
          className="absolute inset-[-10px] rounded-full border-2 border-dashed border-blush/70"
          animate={{ rotate: 360 }}
          transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
        />
        <span className="font-display text-5xl font-semibold tracking-widest text-plum">L</span>
      </motion.div>

      <motion.p
        className="mt-8 font-body text-sm uppercase tracking-[0.4em] text-plum/60"
        animate={{ opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
      >
        Lahari
      </motion.p>

      {/* Progress shimmer */}
      <div className="mt-6 h-[3px] w-40 overflow-hidden rounded-full bg-blush-light/60">
        <motion.div
          className="h-full w-1/3 rounded-full bg-gradient-petal"
          animate={{ x: ['-120%', '360%'] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>
    </motion.div>
  );
}
