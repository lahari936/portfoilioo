import { motion } from 'framer-motion';
import { fadeUp, staggerContainer } from '../lib/motion';

type Props = {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'center' | 'left';
  /** Word to render in the gradient italic. Defaults to the last word. */
  accentWord?: string;
};

/**
 * Section heading: numbered-feeling label, large serif title with a gradient
 * accent word, and a hairline rule. Deliberately restrained - the ornament
 * budget is spent on the cards, not here.
 */
export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  accentWord,
}: Props) {
  const centered = align === 'center';

  // One word of the title carries the gradient italic; everything else is ink.
  const words = title.split(' ');
  const accentIndex = accentWord ? words.indexOf(accentWord) : words.length - 1;

  return (
    <motion.header
      variants={staggerContainer(0.09)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.4 }}
      className={`relative mb-16 ${centered ? 'text-center' : 'text-left'}`}
    >
      <motion.div
        variants={fadeUp}
        className={`mb-5 flex items-center gap-3 ${centered ? 'justify-center' : ''}`}
      >
        <span className="h-px w-8 bg-blush" aria-hidden />
        <p className="label">{eyebrow}</p>
        <span className="h-px w-8 bg-blush" aria-hidden />
      </motion.div>

      <motion.h2
        variants={fadeUp}
        className="text-balance font-display text-[2.5rem] font-semibold leading-[1.05] text-plum sm:text-5xl md:text-[3.5rem]"
      >
        {words.map((word, i) => (
          <span key={`${word}-${i}`} className={i === accentIndex ? 'text-gradient-ink italic' : ''}>
            {word}
            {i < words.length - 1 ? ' ' : ''}
          </span>
        ))}
      </motion.h2>

      {subtitle && (
        <motion.p
          variants={fadeUp}
          className={`mt-6 max-w-2xl text-pretty font-body text-[15px] leading-[1.8] text-plum/60 ${
            centered ? 'mx-auto' : ''
          }`}
        >
          {subtitle}
        </motion.p>
      )}
    </motion.header>
  );
}
