import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

type Particle = {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  alpha: number;
  twinkle: number;
  hue: 'pink' | 'lavender' | 'gold';
};

const COLORS: Record<Particle['hue'], string> = {
  pink: '255, 158, 196',
  lavender: '198, 170, 255',
  gold: '232, 180, 184',
};

/**
 * Lightweight canvas particle layer: soft pink/lavender dots drifting upward
 * like fairy dust. Deliberately low opacity and low count so it never fights
 * with the content, and skipped entirely under prefers-reduced-motion.
 *
 * ponytail: hand-rolled canvas instead of a particles library - ~60 lines vs
 * a ~100kb dependency. Swap in react-tsparticles only if richer physics is needed.
 */
export default function SparkleField({ density = 0.00008 }: { density?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let particles: Particle[] = [];
    let frame = 0;
    let running = true;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    function size() {
      if (!canvas || !ctx) return;
      const { offsetWidth: w, offsetHeight: h } = canvas;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(120, Math.max(24, Math.round(w * h * density)));
      const hues: Particle['hue'][] = ['pink', 'lavender', 'gold'];
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 2.2 + 0.6,
        vx: (Math.random() - 0.5) * 0.16,
        vy: -(Math.random() * 0.28 + 0.06), // drift gently upward
        alpha: Math.random() * 0.5 + 0.2,
        twinkle: Math.random() * Math.PI * 2,
        hue: hues[Math.floor(Math.random() * hues.length)],
      }));
    }

    function draw() {
      if (!running || !canvas || !ctx) return;
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      ctx.clearRect(0, 0, w, h);

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.twinkle += 0.03;

        // Wrap around the edges so the field never empties out.
        if (p.y < -10) p.y = h + 10;
        if (p.x < -10) p.x = w + 10;
        if (p.x > w + 10) p.x = -10;

        const a = p.alpha * (0.55 + 0.45 * Math.sin(p.twinkle));
        const rgb = COLORS[p.hue];

        const glow = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 5);
        glow.addColorStop(0, `rgba(${rgb}, ${a})`);
        glow.addColorStop(1, `rgba(${rgb}, 0)`);

        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = `rgba(255, 255, 255, ${a * 0.8})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 0.5, 0, Math.PI * 2);
        ctx.fill();
      }

      frame = requestAnimationFrame(draw);
    }

    size();
    draw();
    window.addEventListener('resize', size);

    return () => {
      running = false;
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', size);
    };
  }, [density, reduced]);

  if (reduced) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
