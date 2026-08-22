import { useMemo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const COLORS = ['#FF9EC4', '#E6D7FF', '#E8B4B8', '#FFD6E8', '#FFFFFF'];

/**
 * One-shot sparkle burst fired when the contact form succeeds.
 * Pieces fly outward on a circle and fade - purely decorative.
 */
export default function ConfettiBurst({ pieces = 22 }: { pieces?: number }) {
  const reduced = useReducedMotion();

  // Angles/distances are randomised once so re-renders do not reshuffle them.
  const bits = useMemo(
    () =>
      Array.from({ length: pieces }, (_, i) => {
        const angle = (i / pieces) * Math.PI * 2 + Math.random() * 0.4;
        const distance = 60 + Math.random() * 90;
        return {
          id: i,
          x: Math.cos(angle) * distance,
          y: Math.sin(angle) * distance,
          size: 4 + Math.random() * 6,
          color: COLORS[i % COLORS.length],
          rotate: Math.random() * 360,
          round: Math.random() > 0.5,
        };
      }),
    [pieces]
  );

  if (reduced) return null;

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 flex items-center justify-center">
      {bits.map((bit) => (
        <motion.span
          key={bit.id}
          className="absolute"
          style={{
            width: bit.size,
            height: bit.size,
            backgroundColor: bit.color,
            borderRadius: bit.round ? '999px' : '2px',
          }}
          initial={{ x: 0, y: 0, opacity: 1, scale: 0.4, rotate: 0 }}
          animate={{
            x: bit.x,
            y: bit.y,
            opacity: 0,
            scale: 1,
            rotate: bit.rotate,
          }}
          transition={{ duration: 1.1, ease: 'easeOut' }}
        />
      ))}
    </div>
  );
}
