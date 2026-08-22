import type { Variants } from 'framer-motion';

/**
 * Shared Framer Motion variants.
 *
 * Every section reuses these so the whole site moves with one rhythm:
 * a container staggers its children, each child fades up with a slight
 * scale-in. Easing is a soft custom cubic-bezier - nothing snappy.
 */

export const EASE_SOFT = [0.22, 1, 0.36, 1] as const;

/** Parent wrapper: reveals children one after another. */
export const staggerContainer = (stagger = 0.12, delay = 0): Variants => ({
  hidden: {},
  show: {
    transition: { staggerChildren: stagger, delayChildren: delay },
  },
});

/** Standard child: fade + rise + micro scale-in. */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28, scale: 0.98 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.7, ease: EASE_SOFT },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.8, ease: EASE_SOFT } },
};

export const slideInLeft: Variants = {
  hidden: { opacity: 0, x: -36 },
  show: { opacity: 1, x: 0, transition: { duration: 0.7, ease: EASE_SOFT } },
};

export const slideInRight: Variants = {
  hidden: { opacity: 0, x: 36 },
  show: { opacity: 1, x: 0, transition: { duration: 0.7, ease: EASE_SOFT } },
};

export const popIn: Variants = {
  hidden: { opacity: 0, scale: 0.8 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { type: 'spring', stiffness: 220, damping: 18 },
  },
};

/** Shared `whileInView` config: fire once, slightly before fully visible. */
export const inViewOnce = {
  initial: 'hidden',
  whileInView: 'show',
  viewport: { once: true, amount: 0.2 },
} as const;

/** Route/page crossfade used by AnimatePresence. */
export const pageTransition: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE_SOFT } },
  exit: { opacity: 0, y: -16, transition: { duration: 0.35, ease: EASE_SOFT } },
};
