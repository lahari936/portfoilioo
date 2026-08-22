import { motion } from 'framer-motion';
import { GraduationCap, Cloud, Users, Bot } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import Reveal, { RevealGroup } from '../components/Reveal';
import { Blob, FloralCorner } from '../components/Decor';
import { about, profile } from '../lib/data';
import { fadeUp, slideInLeft, slideInRight } from '../lib/motion';

const BADGES = [
  { icon: Bot, label: 'Multi-Agent Systems' },
  { icon: Cloud, label: 'AWS Infrastructure' },
  { icon: GraduationCap, label: 'CGPA 9.01' },
  { icon: Users, label: 'E-Cell Core Member' },
];

/** About: narrative on the left, stat card + role badges on the right. */
export default function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-cream">
      <Blob className="-left-32 top-20 h-72 w-72" color="lavender" />
      <Blob className="bottom-0 right-[-5rem] h-64 w-64" color="blush" delay={4} />
      <FloralCorner className="right-4 top-10 opacity-40" flip />

      <div className="section-pad relative z-10">
        <SectionHeading
          eyebrow="About Me"
          title="Nice to meet you"
          subtitle="Student by day, systems builder the rest of the time."
        />

        <div className="grid items-start gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          {/* Narrative */}
          <RevealGroup className="space-y-5" stagger={0.14}>
            {about.paragraphs.map((paragraph, i) => (
              <motion.p
                key={i}
                variants={slideInLeft}
                className="font-body text-base leading-[1.9] text-plum/80"
              >
                {paragraph}
              </motion.p>
            ))}

            <motion.ul variants={fadeUp} className="flex flex-wrap gap-3 pt-2">
              {BADGES.map(({ icon: Icon, label }) => (
                <motion.li
                  key={label}
                  whileHover={{ y: -4, scale: 1.05 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 16 }}
                  className="glass-soft flex items-center gap-2 rounded-full px-4 py-2 font-body text-sm font-medium text-plum/80"
                >
                  <Icon className="h-4 w-4 text-blush-deep" aria-hidden />
                  {label}
                </motion.li>
              ))}
            </motion.ul>
          </RevealGroup>

          {/* Stat card */}
          <Reveal variants={slideInRight} className="lg:sticky lg:top-28">
            <div className="glass relative overflow-hidden p-8">
              {/* Monogram watermark */}
              <span
                aria-hidden
                className="pointer-events-none absolute -right-6 -top-10 font-display text-[10rem] leading-none text-white/40"
              >
                L
              </span>

              <p className="relative font-display text-2xl font-semibold tracking-wide text-plum">
                At a glance
              </p>

              <dl className="relative mt-6 grid grid-cols-2 gap-5">
                {about.highlights.map((item) => (
                  <div key={item.label} className="rounded-soft bg-white/60 p-4 shadow-inset">
                    <dt className="font-body text-[10px] uppercase tracking-[0.22em] text-plum/50">
                      {item.label}
                    </dt>
                    <dd className="mt-1 font-body text-sm font-semibold leading-snug text-plum">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="relative mt-6 rounded-soft border border-white/70 bg-white/50 p-4">
                <p className="font-body text-xs uppercase tracking-[0.22em] text-plum/50">
                  Also doing
                </p>
                <p className="mt-2 font-body text-sm leading-relaxed text-plum/80">
                  Google Gemini Student Campus Ambassador &middot; Core Member, E-Cell BVRIT
                </p>
              </div>

              <a
                href={`mailto:${profile.email}`}
                className="relative mt-6 inline-flex items-center gap-2 font-body text-sm font-semibold text-blush-deep transition-colors hover:text-plum"
              >
                {profile.email}
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
