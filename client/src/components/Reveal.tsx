import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { fadeUp, staggerContainer } from '../lib/motion';

type Props = {
  children: ReactNode;
  className?: string;
  /** Variants for this element itself. Defaults to the standard fade-up. */
  variants?: Variants;
  delay?: number;
  as?: 'div' | 'section' | 'li' | 'article' | 'span';
};

/**
 * Scroll-reveal wrapper. Fires once when ~20% of the element enters the
 * viewport. Wrap a group in <RevealGroup> to stagger its children.
 */
export default function Reveal({
  children,
  className = '',
  variants = fadeUp,
  delay = 0,
  as = 'div',
}: Props) {
  const Tag = motion[as];

  return (
    <Tag
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      transition={{ delay }}
    >
      {children}
    </Tag>
  );
}

/**
 * Staggering parent. Children using the `fadeUp` variants (or any variants
 * keyed "hidden"/"show") animate in sequence.
 */
export function RevealGroup({
  children,
  className = '',
  stagger = 0.12,
  delay = 0,
  as = 'div',
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
  delay?: number;
  as?: 'div' | 'ul' | 'section';
}) {
  const Tag = motion[as];

  return (
    <Tag
      className={className}
      variants={staggerContainer(stagger, delay)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.15 }}
    >
      {children}
    </Tag>
  );
}
