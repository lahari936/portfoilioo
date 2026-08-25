import { motion, useReducedMotion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import portrait from '../assets/lahari.png';
import { profile } from '../lib/data';

/**
 * Hero portrait: the photo inside a rounded arch frame with a soft gradient
 * halo, a rotating dashed ring, and two floating credential cards.
 *
 * The arch (fully rounded top, softer bottom) is what keeps it feeling
 * editorial rather than "avatar in a circle".
 */
export default function Portrait() {
  const reduced = useReducedMotion();

  return (
    <div className="relative w-[17rem] sm:w-[20rem] lg:w-[22rem]">
      {/* Ambient halo */}
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-10 rounded-full bg-gradient-petal opacity-25 blur-3xl"
      />

      {/* Rotating dashed ring */}
      {!reduced && (
        <motion.span
          aria-hidden
          className="pointer-events-none absolute -inset-5 rounded-[13rem_13rem_9rem_9rem] border border-dashed border-blush/50"
          animate={{ rotate: 360 }}
          transition={{ duration: 46, repeat: Infinity, ease: 'linear' }}
        />
      )}

      {/* Photo frame */}
      <motion.div
        className="relative overflow-hidden rounded-[11rem_11rem_2rem_2rem] border border-white/70 bg-cream shadow-petalLg"
        animate={reduced ? undefined : { y: [0, -10, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      >
        <img
          src={portrait}
          alt={`${profile.name}, ${profile.tagline}`}
          width={800}
          height={800}
          loading="eager"
          className="aspect-square w-full object-cover object-top"
        />

        {/* Warm gradient wash so the photo sits inside the palette */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-plum/25 via-transparent to-blush-light/20 mix-blend-multiply"
        />
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-[11rem_11rem_2rem_2rem] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.6)]"
        />
      </motion.div>

      {/* Floating credential card - top left */}
      <motion.div
        initial={{ opacity: 0, x: -20, y: 10 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ delay: 0.9, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="absolute -left-4 top-14 sm:-left-10"
      >
        <motion.div
          animate={reduced ? undefined : { y: [0, 8, 0] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
          className="glass flex items-center gap-2.5 rounded-full px-4 py-2.5"
        >
          <Sparkles className="h-3.5 w-3.5 text-blush-deep" aria-hidden />
          <span className="whitespace-nowrap font-body text-xs font-semibold text-plum">
            Multi-Agent Systems
          </span>
        </motion.div>
      </motion.div>

      {/* Floating credential card - bottom right */}
      <motion.div
        initial={{ opacity: 0, x: 20, y: -10 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ delay: 1.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="absolute -right-3 bottom-16 sm:-right-8"
      >
        <motion.div
          animate={reduced ? undefined : { y: [0, -9, 0] }}
          transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
          className="glass rounded-2xl px-4 py-3"
        >
          <p className="font-body text-[9px] uppercase tracking-[0.2em] text-plum/60">
            Now building
          </p>
          <p className="mt-0.5 whitespace-nowrap font-body text-xs font-semibold text-plum">
            AWS &middot; Omnigen
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}
