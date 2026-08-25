import { motion } from 'framer-motion';
import { Github, ArrowUpRight } from 'lucide-react';
import { useTilt } from '../hooks/useTilt';
import { fadeUp } from '../lib/motion';
import type { Project } from '../lib/data';

// Accent only tints the top edge of the card, not the whole fill - the old
// full-card gradient read as candy at this size.
const ACCENTS = {
  blush: 'from-blush via-rose to-transparent',
  lavender: 'from-lavender-deep via-lavender to-transparent',
  rose: 'from-rose-deep via-rose to-transparent',
} as const;

/**
 * Project card with 3D tilt on mouse move, a hairline that lights up on
 * hover, and a "View Details" panel that slides over the card to reveal the
 * longer description.
 */
export default function ProjectCard({ project, index }: { project: Project; index: number }) {
  const tilt = useTilt(6);

  return (
    <motion.article
      variants={fadeUp}
      className="group relative h-full [perspective:1400px]"
      data-cursor="grow"
    >
      <motion.div
        ref={tilt.ref}
        onMouseMove={tilt.onMouseMove}
        onMouseLeave={tilt.onMouseLeave}
        style={{ rotateX: tilt.rotateX, rotateY: tilt.rotateY, transformStyle: 'preserve-3d' }}
        whileHover={{ y: -6 }}
        transition={{ type: 'spring', stiffness: 220, damping: 22 }}
        className="glass relative flex h-full flex-col overflow-hidden p-7 transition-shadow duration-500 group-hover:shadow-glow"
      >
        {/* Accent edge */}
        <span
          aria-hidden
          className={`absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r ${ACCENTS[project.accent]}`}
        />

        <div style={{ transform: 'translateZ(35px)' }} className="flex h-full flex-col">
          <div className="mb-5 flex items-start justify-between gap-4">
            <span className="font-display text-sm font-medium tabular-nums text-plum/45">
              {String(index + 1).padStart(2, '0')}
            </span>

            {project.featured && (
              <span className="rounded-full border border-plum/[0.08] bg-white/70 px-2.5 py-1 font-body text-[9px] font-semibold uppercase tracking-[0.18em] text-blush-deep">
                Featured
              </span>
            )}
          </div>

          <h3 className="text-balance font-display text-[1.4rem] font-semibold leading-tight text-plum">
            {project.title}
          </h3>

          <p className="mt-3 text-pretty font-body text-[14px] leading-relaxed text-plum/65">
            {project.blurb}
          </p>

          <ul className="mt-6 flex flex-wrap gap-1.5">
            {project.tech.map((tech) => (
              <li key={tech}>
                <span className="chip">{tech}</span>
              </li>
            ))}
          </ul>

          <div className="mt-auto flex items-center justify-between gap-4 pt-7">
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1.5 font-body text-[13px] font-semibold text-plum/70 transition-colors hover:text-blush-deep"
              aria-label={`${project.title} on GitHub`}
            >
              <Github className="h-3.5 w-3.5" aria-hidden />
              Source
            </a>

            <span className="inline-flex items-center gap-1 font-body text-[13px] font-medium text-plum/55 transition-opacity duration-300 group-hover:opacity-0">
              Details
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
            </span>
          </div>
        </div>

        {/* Hover reveal: the long-form description slides up from the bottom. */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-full border-t border-plum/[0.06] bg-cream/95 p-7 backdrop-blur-xl transition-transform duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-focus-within:translate-y-0">
          <p className="label mb-2.5">Details</p>
          <p className="text-pretty font-body text-[13.5px] leading-relaxed text-plum/80">
            {project.details}
          </p>
        </div>
      </motion.div>
    </motion.article>
  );
}
