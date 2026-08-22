import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';

/**
 * Custom cursor: a small blush dot that follows the pointer exactly, plus a
 * larger soft ring that trails behind on a spring. The ring grows and glows
 * over anything interactive.
 *
 * Rendered only on fine pointers (mouse); touch devices keep native behaviour.
 */
export default function CustomCursor() {
  const reduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [clicking, setClicking] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);

  // The trailing ring lags behind the dot - that lag is the "glow trail".
  const ringX = useSpring(x, { stiffness: 240, damping: 26, mass: 0.5 });
  const ringY = useSpring(y, { stiffness: 240, damping: 26, mass: 0.5 });

  useEffect(() => {
    // Only enable on devices with a precise pointer.
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
    setEnabled(fine.matches);

    const onChange = (e: MediaQueryListEvent) => setEnabled(e.matches);
    fine.addEventListener('change', onChange);
    return () => fine.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);

      // Grow whenever the pointer is over a link, button or opted-in element.
      const target = e.target as HTMLElement | null;
      setHovering(Boolean(target?.closest('a, button, [data-cursor="grow"], input, textarea')));
    };

    const down = () => setClicking(true);
    const up = () => setClicking(false);

    window.addEventListener('mousemove', move);
    window.addEventListener('mousedown', down);
    window.addEventListener('mouseup', up);
    return () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mousedown', down);
      window.removeEventListener('mouseup', up);
    };
  }, [enabled, x, y]);

  if (!enabled || reduced) return null;

  return (
    <>
      {/* Precise dot */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-2 w-2 rounded-full bg-blush-deep mix-blend-multiply"
        style={{ x, y, translateX: '-50%', translateY: '-50%' }}
        animate={{ scale: clicking ? 0.6 : 1 }}
        transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      />

      {/* Trailing glow ring */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[9998] rounded-full border border-blush/70"
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
          boxShadow: '0 0 24px 6px rgba(255,158,196,0.35)',
          background:
            'radial-gradient(circle, rgba(255,214,232,0.35) 0%, rgba(230,215,255,0.12) 60%, transparent 70%)',
        }}
        animate={{
          width: hovering ? 56 : 30,
          height: hovering ? 56 : 30,
          opacity: hovering ? 1 : 0.75,
        }}
        transition={{ type: 'spring', stiffness: 260, damping: 22 }}
      />
    </>
  );
}
