/** Site chrome and shared animations. */
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { animate, motion, useInView, useReducedMotion, useScroll } from 'framer-motion';
import { profile } from './lib/data';

const FULL = 'M0 1005S175 1005 500 1005s500 0 500 0V0H0Z';
const CURVE = 'M0 502S175 272 500 272s500 230 500 230V0H0Z';
const FLAT = 'M0 0S175 0 500 0s500 0 500 0V0H0Z';

/** Blinking letters, then the panel peels away with a curved edge. */
export function Preloader({ word, onDone }: { word: string; onDone: () => void }) {
  return (
    <div className="preloader" aria-hidden>
      <svg viewBox="0 0 1000 1000" preserveAspectRatio="none">
        <motion.path
          initial={{ d: FULL }}
          animate={{ d: [FULL, CURVE, FLAT] }}
          transition={{ delay: 1.6, duration: 1, times: [0, 0.5, 1], ease: 'easeInOut' }}
          onAnimationComplete={onDone}
        />
      </svg>
      <motion.div className="load-text" animate={{ y: -100, opacity: 0 }} transition={{ delay: 1.4, duration: 0.4 }}>
        {[...word].map((c, i) => (
          <span key={i} style={{ animationDelay: `${i / 10}s` }}>{c}</span>
        ))}
      </motion.div>
    </div>
  );
}

/** Trailing ring that vanishes over anything clickable. */
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const move = (e: PointerEvent) => {
      const el = ref.current!;
      el.style.translate = `${e.clientX}px ${e.clientY}px`;
      el.classList.add('on');
      el.classList.toggle('hovered', !!(e.target as Element).closest('a,button'));
    };
    window.addEventListener('pointermove', move);
    return () => window.removeEventListener('pointermove', move);
  }, []);
  return <div ref={ref} className="ball" aria-hidden />;
}

/** Back-to-top button whose ring tracks scroll progress. */
export function ToTop({ onClick }: { onClick: () => void }) {
  const { scrollY, scrollYProgress } = useScroll();
  const [show, setShow] = useState(false);
  useEffect(() => scrollY.on('change', (y) => setShow(y > 150)), [scrollY]);
  return (
    <button className={`to-top${show ? ' show' : ''}`} onClick={onClick} aria-label="Back to top">
      <svg viewBox="-4 -4 108 108">
        <motion.circle cx="50" cy="50" r="48" style={{ pathLength: scrollYProgress }} />
      </svg>
      ↑
    </button>
  );
}

/** fadeInUp on first scroll into view. */
export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
}

export function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true });
  useEffect(() => {
    if (!seen) return;
    const decimals = Number.isInteger(value) ? 0 : 2;
    const run = animate(0, value, {
      duration: 3,
      ease: 'linear',
      onUpdate: (v) => (ref.current!.textContent = v.toFixed(decimals) + suffix),
    });
    return () => run.stop();
  }, [seen, value, suffix]);
  return <span ref={ref} className="count">0</span>;
}

export function Header({ about }: { about: boolean }) {
  const { scrollY } = useScroll();
  const [fixed, setFixed] = useState(false);
  useEffect(() => scrollY.on('change', (y) => setFixed(y >= 100)), [scrollY]);
  return (
    <header className={`header${fixed ? ' fixed' : ''}`}>
      <a className="logo" href="#/">{profile.name}.</a>
      <nav>
        <span className="motto">{about ? 'Achieving that 1% every day!' : 'Build it, then try to break it.'}</span>
        <a href={about ? '#/' : '#/about'}>{about ? 'Home' : 'About'}</a>
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <p>Wanna work together?</p>
      <h2><a href={`mailto:${profile.email}`}>Hire me!</a></h2>
    </footer>
  );
}
