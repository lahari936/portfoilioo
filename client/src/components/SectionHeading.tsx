import { motion } from 'framer-motion';
import { Sparkle } from './Decor';
import { fadeUp, staggerContainer } from '../lib/motion';

type Props = {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'center' | 'left';
};

/** Section heading with eyebrow label, gradient title and sparkle accents. */
export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
}: Props) {
  const centered = align === 'center';

  return (
    <motion.header
      variants={staggerContainer(0.1)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.4 }}
      className={`relative mb-14 ${centered ? 'text-center' : 'text-left'}`}
    >
      <Sparkle
        className={`-top-6 text-blush ${centered ? 'left-1/2 -translate-x-16' : '-left-6'}`}
        size={16}
      />
      <Sparkle
        className={`-top-2 text-lavender ${centered ? 'left-1/2 translate-x-14' : 'left-24'}`}
        size={12}
        delay={0.8}
      />

      <motion.p
        variants={fadeUp}
        className="mb-3 font-body text-xs font-semibold uppercase tracking-[0.35em] text-blush-deep"
      >
        {eyebrow}
      </motion.p>

      <motion.h2
        variants={fadeUp}
        className="font-display text-4xl font-semibold tracking-wide text-plum sm:text-5xl"
      >
        <span className="text-gradient">{title}</span>
      </motion.h2>

      {/* Small ornamental rule under the title */}
      <motion.div
        variants={fadeUp}
        className={`mt-5 flex items-center gap-2 ${centered ? 'justify-center' : ''}`}
      >
        <span className="h-px w-10 bg-gradient-to-r from-transparent to-blush" />
        <span className="h-1.5 w-1.5 rotate-45 bg-rose" />
        <span className="h-px w-10 bg-gradient-to-l from-transparent to-lavender" />
      </motion.div>

      {subtitle && (
        <motion.p
          variants={fadeUp}
          className={`mt-5 max-w-2xl text-balance font-body text-base leading-relaxed text-plum/70 ${
            centered ? 'mx-auto' : ''
          }`}
        >
          {subtitle}
        </motion.p>
      )}
    </motion.header>
  );
}
