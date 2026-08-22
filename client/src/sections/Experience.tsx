import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { RevealGroup } from '../components/Reveal';
import { Blob, FloralCorner } from '../components/Decor';
import { experiences } from '../lib/data';
import { fadeUp, EASE_SOFT } from '../lib/motion';

/**
 * Experience: a vertical timeline whose gradient spine draws itself as the
 * section scrolls into view, with each entry fading up in sequence.
 */
export default function Experience() {
  return (
    <section id="experience" className="relative overflow-hidden bg-cream">
      <Blob className="left-[-5rem] top-24 h-72 w-72" color="rose" delay={1} />
      <FloralCorner className="bottom-8 left-2 opacity-40" />

      <div className="section-pad relative z-10">
        <SectionHeading
          eyebrow="Experience"
          title="Where I have built"
          subtitle="Internships, ambassadorships and the systems that came out of them."
        />

        <div className="relative mx-auto max-w-3xl pl-10 sm:pl-16">
          {/* Animated timeline spine */}
          <motion.span
            aria-hidden
            className="absolute left-[14px] top-2 w-[2px] origin-top rounded-full bg-gradient-to-b from-blush via-lavender to-rose sm:left-[22px]"
            style={{ bottom: '0.5rem' }}
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 1.4, ease: EASE_SOFT }}
          />

          <RevealGroup className="space-y-8" stagger={0.16} as="ul">
            {experiences.map((item) => (
              <motion.li key={`${item.org}-${item.role}`} variants={fadeUp} className="relative">
                {/* Timeline node */}
                <span
                  aria-hidden
                  className="absolute -left-10 top-6 flex h-7 w-7 items-center justify-center rounded-full border border-white bg-gradient-petal shadow-petal sm:-left-16"
                >
                  <Briefcase className="h-3.5 w-3.5 text-plum" />
                  {item.current && (
                    <motion.span
                      className="absolute inset-0 rounded-full bg-blush/60"
                      animate={{ scale: [1, 1.6], opacity: [0.6, 0] }}
                      transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }}
                    />
                  )}
                </span>

                <motion.div
                  whileHover={{ y: -5 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                  className="glass p-6 transition-shadow duration-500 hover:shadow-glow sm:p-7"
                  data-cursor="grow"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-xl font-semibold tracking-wide text-plum">
                      {item.role}
                    </h3>
                    <span
                      className={`rounded-full px-3 py-1 font-body text-[11px] font-semibold uppercase tracking-[0.18em] ${
                        item.current
                          ? 'bg-blush-light/90 text-blush-deep'
                          : 'bg-white/70 text-plum/50'
                      }`}
                    >
                      {item.period}
                    </span>
                  </div>

                  <p className="mt-1 font-body text-sm font-semibold text-blush-deep">{item.org}</p>

                  <ul className="mt-4 space-y-2">
                    {item.points.map((point) => (
                      <li
                        key={point}
                        className="flex gap-3 font-body text-sm leading-relaxed text-plum/75"
                      >
                        <span
                          aria-hidden
                          className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-rose"
                        />
                        {point}
                      </li>
                    ))}
                  </ul>

                  <ul className="mt-5 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <li key={tag}>
                        <span className="chip">{tag}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </motion.li>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}
