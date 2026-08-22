import { motion } from 'framer-motion';
import { Award, Flame, Target } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { RevealGroup } from '../components/Reveal';
import { Blob, Sparkle } from '../components/Decor';
import { achievements } from '../lib/data';
import { popIn } from '../lib/motion';

const ICONS: Record<string, LucideIcon> = {
  award: Award,
  flame: Flame,
  target: Target,
};

/** Achievements and certifications, as three pop-in glass cards. */
export default function Achievements() {
  return (
    <section id="achievements" className="relative overflow-hidden bg-cream">
      <Blob className="left-1/2 top-10 h-72 w-72 -translate-x-1/2" color="rose" delay={3} />

      <div className="section-pad relative z-10">
        <SectionHeading
          eyebrow="Achievements"
          title="Certifications & milestones"
          subtitle="Proof that the habits stuck."
        />

        <RevealGroup className="grid gap-6 md:grid-cols-3" stagger={0.14}>
          {achievements.map((item) => {
            const Icon = ICONS[item.icon] ?? Award;
            return (
              <motion.div
                key={item.title}
                variants={popIn}
                whileHover={{ y: -8, rotate: -0.6 }}
                transition={{ type: 'spring', stiffness: 250, damping: 18 }}
                className="glass group relative overflow-hidden p-7 text-center transition-shadow duration-500 hover:shadow-glow"
                data-cursor="grow"
              >
                <Sparkle className="right-5 top-4 text-blush/70" size={14} />

                <span className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-petal text-plum shadow-petal transition-transform duration-500 group-hover:scale-110">
                  <Icon className="h-6 w-6" aria-hidden />
                </span>

                <h3 className="font-display text-lg font-semibold tracking-wide text-plum">
                  {item.title}
                </h3>
                <p className="mt-1 font-body text-xs font-semibold uppercase tracking-[0.18em] text-blush-deep">
                  {item.org}
                </p>
                <p className="mt-4 font-body text-sm leading-relaxed text-plum/70">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
