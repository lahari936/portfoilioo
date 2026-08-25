import { motion } from 'framer-motion';
import { GraduationCap, Cloud, Users, Bot, ArrowUpRight } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import Reveal, { RevealGroup } from '../components/Reveal';
import { Blob } from '../components/Decor';
import portrait from '../assets/lahari.png';
import { about, profile } from '../lib/data';
import { fadeUp, slideInLeft, slideInRight } from '../lib/motion';

const BADGES = [
  { icon: Bot, label: 'Multi-Agent Systems' },
  { icon: Cloud, label: 'AWS Infrastructure' },
  { icon: GraduationCap, label: 'CGPA 9.01' },
  { icon: Users, label: 'E-Cell Core Member' },
];

/** About: narrative on the left, portrait + credentials card on the right. */
export default function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-cream">
      <Blob className="-left-40 top-24 h-80 w-80 opacity-50" color="lavender" />
      <Blob className="bottom-0 right-[-7rem] h-72 w-72 opacity-40" color="blush" delay={5} />

      <div className="section-pad relative z-10">
        <SectionHeading
          eyebrow="About"
          title="Nice to meet you"
          accentWord="meet"
          subtitle="Student by day, systems builder the rest of the time."
        />

        <div className="grid items-start gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          {/* ---------- Narrative ---------- */}
          <RevealGroup className="space-y-6" stagger={0.13}>
            {/* Lead paragraph gets a larger, lighter treatment. */}
            <motion.p
              variants={slideInLeft}
              className="text-pretty font-display text-2xl font-normal italic leading-[1.5] text-plum/85 sm:text-[1.65rem]"
            >
              {about.paragraphs[0]}
            </motion.p>

            {about.paragraphs.slice(1).map((paragraph, i) => (
              <motion.p
                key={i}
                variants={slideInLeft}
                className="text-pretty font-body text-[15px] leading-[1.9] text-plum/65"
              >
                {paragraph}
              </motion.p>
            ))}

            <motion.div variants={fadeUp} className="rule !w-24" />

            <motion.ul variants={fadeUp} className="flex flex-wrap gap-2.5">
              {BADGES.map(({ icon: Icon, label }) => (
                <motion.li
                  key={label}
                  whileHover={{ y: -3 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                  className="flex items-center gap-2 rounded-full border border-plum/[0.08] bg-white/60 px-3.5 py-2 font-body text-[13px] font-medium text-plum/75 backdrop-blur"
                >
                  <Icon className="h-3.5 w-3.5 text-blush-deep" aria-hidden />
                  {label}
                </motion.li>
              ))}
            </motion.ul>

            <motion.a
              variants={fadeUp}
              href={`mailto:${profile.email}`}
              className="group inline-flex items-center gap-2 font-body text-sm font-semibold text-plum transition-colors hover:text-blush-deep"
            >
              {profile.email}
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden
              />
            </motion.a>
          </RevealGroup>

          {/* ---------- Portrait + credentials ---------- */}
          <Reveal variants={slideInRight} className="lg:sticky lg:top-28">
            <div className="space-y-5">
              {/* Photo */}
              <div className="group relative overflow-hidden rounded-blob border border-white/70 shadow-petalLg">
                <img
                  src={portrait}
                  alt={`${profile.name} at BVRIT Narsapur`}
                  width={800}
                  height={800}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover object-top transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
                />
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-plum/55 via-plum/5 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="font-display text-xl font-semibold tracking-editorial text-cream">
                    {profile.name}
                  </p>
                  <p className="mt-0.5 font-body text-[11px] uppercase tracking-[0.18em] text-cream/70">
                    BVRIT Narsapur &middot; {profile.location}
                  </p>
                </div>
              </div>

              {/* Credentials */}
              <div className="glass p-6">
                <p className="label">At a glance</p>

                <dl className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-soft border border-plum/[0.07] bg-plum/[0.07]">
                  {about.highlights.map((item) => (
                    <div key={item.label} className="bg-white/70 p-4">
                      <dt className="font-body text-[10px] uppercase tracking-[0.18em] text-plum/60">
                        {item.label}
                      </dt>
                      <dd className="mt-1 font-body text-[13px] font-semibold leading-snug text-plum">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-5 rounded-soft border border-plum/[0.07] bg-white/50 p-4">
                  <p className="font-body text-[10px] uppercase tracking-[0.18em] text-plum/60">
                    Also doing
                  </p>
                  <p className="mt-1.5 font-body text-[13px] leading-relaxed text-plum/75">
                    Google Gemini Student Campus Ambassador &middot; Core Member, E-Cell BVRIT
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
