import { motion } from 'framer-motion';
import { Brain, Cloud, Code2, Sparkles } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { RevealGroup } from '../components/Reveal';
import { SkillBar, SkillRing } from '../components/SkillBar';
import { Blob } from '../components/Decor';
import { skillGroups } from '../lib/data';
import { fadeUp } from '../lib/motion';

const ICONS: Record<string, LucideIcon> = {
  brain: Brain,
  cloud: Cloud,
  code: Code2,
  sparkles: Sparkles,
};

/** Headline rings summarising the four skill areas. */
const RINGS = [
  { label: 'AI / ML', value: 90 },
  { label: 'Cloud', value: 85 },
  { label: 'Web Dev', value: 83 },
  { label: 'DSA', value: 85 },
];

/** Skills: four glass cards, each with animated progress bars. */
export default function Skills() {
  return (
    <section id="skills" className="relative overflow-hidden bg-cream">
      <Blob className="right-[-6rem] top-32 h-80 w-80" color="blush" delay={2} />
      <Blob className="bottom-10 left-[-4rem] h-64 w-64" color="lavender" delay={5} />

      <div className="section-pad relative z-10">
        <SectionHeading
          eyebrow="Skills"
          title="What I work with"
          accentWord="work"
          subtitle="Models on top, infrastructure underneath, and an interface so people can actually use it."
        />

        {/* Summary rings */}
        <RevealGroup className="mb-16 grid grid-cols-2 gap-8 sm:grid-cols-4" stagger={0.12}>
          {RINGS.map((ring) => (
            <motion.div key={ring.label} variants={fadeUp}>
              <SkillRing label={ring.label} value={ring.value} />
            </motion.div>
          ))}
        </RevealGroup>

        {/* Detailed groups */}
        <RevealGroup className="grid gap-6 md:grid-cols-2" stagger={0.14}>
          {skillGroups.map((group) => {
            const Icon = ICONS[group.icon] ?? Sparkles;
            return (
              <motion.div
                key={group.title}
                variants={fadeUp}
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 240, damping: 20 }}
                className="glass group p-7 transition-shadow duration-500 hover:shadow-glow"
                data-cursor="grow"
              >
                <div className="mb-6 flex items-start gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-petal text-plum shadow-petal transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-semibold tracking-wide text-plum">
                      {group.title}
                    </h3>
                    <p className="mt-1 font-body text-sm text-plum/60">{group.blurb}</p>
                  </div>
                </div>

                <ul className="space-y-5">
                  {group.skills.map((skill, i) => (
                    <SkillBar
                      key={skill.name}
                      name={skill.name}
                      level={skill.level}
                      delay={i * 0.08}
                    />
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
