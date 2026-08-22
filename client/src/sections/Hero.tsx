import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, Download, Mail, FolderGit2, MapPin } from 'lucide-react';
import Button from '../components/Button';
import SparkleField from '../components/SparkleField';
import { Blob, FloralCorner, Sparkle } from '../components/Decor';
import { useTypewriter } from '../hooks/useTypewriter';
import { profile, typedPhrases } from '../lib/data';
import { fadeUp, staggerContainer } from '../lib/motion';

/**
 * Hero: staggered fade-up entrance, a typewriter that cycles job titles,
 * a drifting mesh-gradient background, and a canvas sparkle layer.
 */
export default function Hero() {
  const reduced = useReducedMotion();
  const { text } = useTypewriter(typedPhrases, { disabled: Boolean(reduced) });

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-cream pt-28"
    >
      {/* Layered soft background: mesh gradient + drifting blobs + sparkles */}
      <div className="pointer-events-none absolute inset-0 bg-mesh-blush opacity-70" aria-hidden />
      <Blob className="-left-24 top-10 h-80 w-80" color="blush" />
      <Blob className="right-[-6rem] top-24 h-96 w-96" color="lavender" delay={3} />
      <Blob className="bottom-[-8rem] left-1/3 h-80 w-80" color="rose" delay={6} />
      <SparkleField />

      <FloralCorner className="left-2 top-24 opacity-70" />
      <FloralCorner className="bottom-6 right-2 rotate-180 opacity-60" flip />

      <motion.div
        variants={staggerContainer(0.16, 0.15)}
        initial="hidden"
        animate="show"
        className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-24 sm:px-8"
      >
        {/* Availability pill */}
        <motion.div variants={fadeUp} className="mb-7 flex justify-center">
          <span className="glass-soft inline-flex items-center gap-2 rounded-full px-4 py-2 font-body text-xs font-medium tracking-wide text-plum/75">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blush opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-blush-deep" />
            </span>
            AI Developer Intern @ Forage AI
            <span className="hidden items-center gap-1 text-plum/50 sm:inline-flex">
              <MapPin className="h-3 w-3" aria-hidden />
              {profile.location}
            </span>
          </span>
        </motion.div>

        {/* Name */}
        <motion.h1
          variants={fadeUp}
          className="relative text-center font-display text-6xl font-semibold leading-[1.05] tracking-[0.06em] text-plum sm:text-7xl md:text-8xl"
        >
          <Sparkle className="-top-6 left-1/2 -translate-x-24 text-blush" size={22} />
          <Sparkle className="top-2 right-1/2 -translate-x-28 text-lavender" size={14} delay={1.2} />
          <span className="text-gradient animate-shimmer">{profile.name}</span>
        </motion.h1>

        {/* Cycling role, typed out character by character */}
        <motion.div
          variants={fadeUp}
          className="mt-6 flex min-h-[2.5rem] items-center justify-center"
          aria-live="polite"
        >
          <p className="font-body text-lg font-medium tracking-[0.18em] text-plum/80 sm:text-2xl">
            {text}
            {!reduced && (
              <span className="ml-1 inline-block h-6 w-[2px] translate-y-1 animate-blink bg-blush-deep sm:h-7" />
            )}
          </p>
        </motion.div>

        {/* Tagline + one-line bio */}
        <motion.p
          variants={fadeUp}
          className="mx-auto mt-5 max-w-2xl text-balance text-center font-body text-base leading-relaxed text-plum/70 sm:text-lg"
        >
          {profile.tagline}
        </motion.p>
        <motion.p
          variants={fadeUp}
          className="mx-auto mt-2 max-w-xl text-balance text-center font-body text-sm text-plum/55 sm:text-base"
        >
          {profile.shortBio}
        </motion.p>

        {/* CTAs */}
        <motion.div
          variants={fadeUp}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <Button as="a" href="#projects">
            <FolderGit2 className="h-4 w-4" aria-hidden />
            View Projects
          </Button>
          <Button as="a" href={profile.resumeUrl} download variant="ghost">
            <Download className="h-4 w-4" aria-hidden />
            Download Resume
          </Button>
          <Button as="a" href="#contact" variant="ghost">
            <Mail className="h-4 w-4" aria-hidden />
            Contact Me
          </Button>
        </motion.div>

        {/* Scroll cue */}
        <motion.a
          href="#about"
          variants={fadeUp}
          className="mx-auto mt-16 flex w-fit flex-col items-center gap-2 font-body text-[11px] uppercase tracking-[0.3em] text-plum/45"
        >
          Scroll
          <motion.span
            animate={reduced ? undefined : { y: [0, 8, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-blush/60 bg-white/50 backdrop-blur"
          >
            <ArrowDown className="h-4 w-4 text-blush-deep" aria-hidden />
          </motion.span>
        </motion.a>
      </motion.div>
    </section>
  );
}
