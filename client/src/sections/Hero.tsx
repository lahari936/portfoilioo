import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, FileText, Mail, FolderGit2, MapPin } from 'lucide-react';
import Button from '../components/Button';
import SparkleField from '../components/SparkleField';
import Portrait from '../components/Portrait';
import Marquee from '../components/Marquee';
import { Blob, FloralCorner, Sparkle } from '../components/Decor';
import { useTypewriter } from '../hooks/useTypewriter';
import { profile, typedPhrases, heroStats, marqueeItems } from '../lib/data';
import { fadeUp, staggerContainer, slideInRight } from '../lib/motion';

/**
 * Hero: editorial two-column split - type on the left, portrait on the right.
 * Staggered fade-up entrance, a typewriter that cycles roles, a soft mesh
 * gradient behind everything and a slow keyword marquee along the bottom.
 */
export default function Hero() {
  const reduced = useReducedMotion();
  const { text } = useTypewriter(typedPhrases, { disabled: Boolean(reduced) });

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden bg-cream pt-32"
    >
      {/* Layered soft background: mesh gradient, drifting blobs, sparkles */}
      <div className="pointer-events-none absolute inset-0 bg-mesh-blush opacity-60" aria-hidden />
      <Blob className="-left-32 top-4 h-[26rem] w-[26rem] opacity-70" color="blush" />
      <Blob className="right-[-8rem] top-20 h-[30rem] w-[30rem] opacity-60" color="lavender" delay={4} />
      <Blob className="bottom-[-10rem] left-1/3 h-80 w-80 opacity-50" color="rose" delay={8} />
      <SparkleField />
      <FloralCorner className="left-1 top-32 opacity-30" />

      <motion.div
        variants={staggerContainer(0.13, 0.15)}
        initial="hidden"
        animate="show"
        className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8"
      >
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
          {/* ---------- Left: type ---------- */}
          <div className="text-center lg:text-left">
            {/* Availability pill */}
            <motion.div
              variants={fadeUp}
              className="mb-8 flex justify-center lg:justify-start"
            >
              <span className="glass-soft inline-flex items-center gap-2.5 rounded-full px-4 py-2 font-body text-xs font-medium text-plum/70">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blush opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-blush-deep" />
                </span>
                AI Developer Intern @ Forage AI
                <span className="hidden items-center gap-1 border-l border-plum/10 pl-2.5 text-plum/60 sm:inline-flex">
                  <MapPin className="h-3 w-3" aria-hidden />
                  {profile.location}
                </span>
              </span>
            </motion.div>

            <motion.p variants={fadeUp} className="label mb-4">
              Portfolio &mdash; 2026
            </motion.p>

            {/* Name */}
            <motion.h1
              variants={fadeUp}
              className="relative font-display text-[3.75rem] font-semibold leading-[0.95] text-plum sm:text-7xl lg:text-8xl"
            >
              <Sparkle
                className="-top-5 left-1/2 -translate-x-24 text-blush lg:left-auto lg:right-6 lg:translate-x-0"
                size={18}
              />
              <span className="text-gradient-ink animate-shimmer">{profile.name}</span>
            </motion.h1>

            {/* Cycling role, typed out character by character */}
            <motion.div
              variants={fadeUp}
              className="mt-5 flex min-h-[2rem] items-center justify-center lg:justify-start"
              aria-live="polite"
            >
              <span className="mr-3 hidden h-px w-10 bg-blush lg:block" aria-hidden />
              <p className="font-body text-base font-medium uppercase tracking-[0.2em] text-plum/75 sm:text-lg">
                {text}
                {!reduced && (
                  <span className="ml-1 inline-block h-4 w-[2px] translate-y-[2px] animate-blink bg-blush-deep sm:h-5" />
                )}
              </p>
            </motion.div>

            {/* Tagline + one-line bio */}
            <motion.p
              variants={fadeUp}
              className="mx-auto mt-7 max-w-xl text-pretty font-body text-base leading-[1.8] text-plum/65 lg:mx-0"
            >
              {profile.tagline}. {profile.shortBio}
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={fadeUp}
              className="mt-9 flex flex-wrap items-center justify-center gap-3 lg:justify-start"
            >
              <Button as="a" href="#projects">
                <FolderGit2 className="h-4 w-4" aria-hidden />
                View Projects
              </Button>
              <Button
                as="a"
                href={profile.resumeUrl}
                target="_blank"
                rel="noreferrer noopener"
                variant="ghost"
              >
                <FileText className="h-4 w-4" aria-hidden />
                View Resume
              </Button>
              <Button as="a" href="#contact" variant="ghost">
                <Mail className="h-4 w-4" aria-hidden />
                Contact
              </Button>
            </motion.div>

            {/* Headline stats */}
            <motion.dl
              variants={fadeUp}
              className="mt-12 grid max-w-lg grid-cols-3 gap-px overflow-hidden rounded-soft border border-plum/[0.07] bg-plum/[0.07] lg:mx-0"
            >
              {heroStats.map((stat) => (
                <div key={stat.label} className="bg-cream/80 px-4 py-4 backdrop-blur">
                  <dt className="font-body text-[10px] uppercase tracking-[0.18em] text-plum/60">
                    {stat.label}
                  </dt>
                  <dd className="mt-1.5 font-display text-2xl font-semibold text-plum">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </motion.dl>
          </div>

          {/* ---------- Right: portrait ---------- */}
          <motion.div variants={slideInRight} className="flex justify-center lg:justify-end">
            <Portrait />
          </motion.div>
        </div>
      </motion.div>

      {/* Keyword marquee + scroll cue */}
      <div className="relative z-10 mt-16 w-full">
        <div className="rule" />
        <Marquee items={marqueeItems} />
        <div className="rule" />

        <motion.a
          href="#about"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.8 }}
          className="mx-auto mt-8 flex w-fit items-center gap-3 pb-10 font-body text-[10px] uppercase tracking-label text-plum/55 transition-colors hover:text-plum/70"
        >
          Scroll to explore
          <motion.span
            animate={reduced ? undefined : { y: [0, 5, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-plum/10 bg-white/60 backdrop-blur"
          >
            <ArrowDown className="h-3.5 w-3.5 text-blush-deep" aria-hidden />
          </motion.span>
        </motion.a>
      </div>
    </section>
  );
}
