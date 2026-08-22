import { motion } from 'framer-motion';
import { Github, ArrowUpRight, Sparkles } from 'lucide-react';
import { useTilt } from '../hooks/useTilt';
import { fadeUp } from '../lib/motion';
import type { Project } from '../lib/data';

const ACCENTS = {
  blush: 'from-blush-light/70 to-white/40',
  lavender: 'from-lavender/70 to-white/40',
  rose: 'from-rose/60 to-white/40',
} as const;

/**
 * Project card with 3D tilt on mouse move, a pink glow border on hover, and
 * a "View Details" panel that slides up over the card to reveal the longer
 * description.
 */
export default function ProjectCard({ project }: { project: Project }) {
  const tilt = useTilt(8);

  return (
    <motion.article
      variants={fadeUp}
      className="group relative h-full [perspective:1200px]"
      data-cursor="grow"
    >
      <motion.div
        ref={tilt.ref}
        onMouseMove={tilt.onMouseMove}
        onMouseLeave={tilt.onMouseLeave}
        style={{ rotateX: tilt.rotateX, rotateY: tilt.rotateY, transformStyle: 'preserve-3d' }}
        whileHover={{ y: -8 }}
        transition={{ type: 'spring', stiffness: 220, damping: 20 }}
        className={`glass relative flex h-full flex-col overflow-hidden bg-gradient-to-br p-6 transition-shadow duration-500 group-hover:shadow-glow ${
          ACCENTS[project.accent]
        }`}
      >
        {/* Glow border that fades in on hover */}
        <span className="pointer-events-none absolute inset-0 rounded-blob border border-transparent transition-colors duration-500 group-hover:border-blush/80" />

        {/* Corner sparkle */}
        <Sparkles
          className="absolute right-5 top-5 h-4 w-4 text-blush-deep/60 transition-transform duration-500 group-hover:rotate-90 group-hover:scale-125"
          aria-hidden
        />

        <div style={{ transform: 'translateZ(40px)' }} className="flex h-full flex-col">
          {project.featured && (
            <span className="mb-3 w-fit rounded-full bg-white/70 px-3 py-1 font-body text-[10px] font-semibold uppercase tracking-[0.2em] text-blush-deep">
              Featured
            </span>
          )}

          <h3 className="pr-6 font-display text-xl font-semibold tracking-wide text-plum sm:text-2xl">
            {project.title}
          </h3>

          <p className="mt-3 font-body text-sm leading-relaxed text-plum/75">{project.blurb}</p>

          <ul className="mt-5 flex flex-wrap gap-2">
            {project.tech.map((tech) => (
              <li key={tech}>
                <span className="chip">{tech}</span>
              </li>
            ))}
          </ul>

          <div className="mt-auto flex items-center gap-4 pt-6">
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1.5 font-body text-sm font-semibold text-plum/80 transition-colors hover:text-blush-deep"
              aria-label={`${project.title} on GitHub`}
            >
              <Github className="h-4 w-4" aria-hidden />
              Code
            </a>

            <span className="inline-flex items-center gap-1 font-body text-sm font-medium text-plum/50 transition-opacity duration-300 group-hover:opacity-0">
              View Details
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </span>
          </div>
        </div>

        {/* Hover reveal: the long-form description slides up from the bottom. */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-full rounded-b-blob bg-gradient-to-t from-white/95 via-white/90 to-white/70 p-6 backdrop-blur-md transition-transform duration-500 ease-out group-hover:translate-y-0 group-focus-within:translate-y-0"
        >
          <p className="font-body text-sm leading-relaxed text-plum/85">{project.details}</p>
        </div>
      </motion.div>
    </motion.article>
  );
}
