import { useRef } from 'react';
import { useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion';

/**
 * 3D tilt-on-mouse-move for cards.
 *
 * Returns the props to spread on the tilting element plus the spring-backed
 * rotation values. Automatically flat when the user prefers reduced motion.
 */
export function useTilt(maxTilt = 9) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  // Normalised pointer position within the card, -0.5 .. 0.5
  const px = useMotionValue(0);
  const py = useMotionValue(0);

  const springCfg = { stiffness: 180, damping: 18, mass: 0.6 };
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [maxTilt, -maxTilt]), springCfg);
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-maxTilt, maxTilt]), springCfg);

  function onMouseMove(event: React.MouseEvent<HTMLDivElement>) {
    if (reduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    px.set((event.clientX - rect.left) / rect.width - 0.5);
    py.set((event.clientY - rect.top) / rect.height - 0.5);
  }

  function onMouseLeave() {
    px.set(0);
    py.set(0);
  }

  return {
    ref,
    onMouseMove,
    onMouseLeave,
    rotateX: reduced ? 0 : rotateX,
    rotateY: reduced ? 0 : rotateY,
  };
}
