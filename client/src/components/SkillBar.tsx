import { motion, useReducedMotion } from 'framer-motion';
import { EASE_SOFT } from '../lib/motion';

/**
 * Horizontal skill bar that fills from 0 to `level` when scrolled into view,
 * with the percentage counting up alongside it.
 */
export function SkillBar({
  name,
  level,
  delay = 0,
}: {
  name: string;
  level: number;
  delay?: number;
}) {
  const reduced = useReducedMotion();

  return (
    <li className="group">
      <div className="mb-2 flex items-baseline justify-between gap-3">
        <span className="font-body text-sm font-medium text-plum/85">{name}</span>
        <motion.span
          className="font-body text-xs font-semibold tabular-nums text-blush-deep"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: delay + 0.35 }}
        >
          {level}%
        </motion.span>
      </div>

      <div
        className="h-2.5 w-full overflow-hidden rounded-full bg-white/70 shadow-inset"
        role="progressbar"
        aria-label={name}
        aria-valuenow={level}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <motion.div
          className="relative h-full rounded-full bg-gradient-petal bg-[length:200%_auto]"
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: reduced ? 0 : 1.1, delay, ease: EASE_SOFT }}
        >
          {/* Glossy highlight that sits at the leading edge of the fill. */}
          <span className="absolute right-0 top-0 h-full w-6 rounded-full bg-white/50 blur-[3px]" />
        </motion.div>
      </div>
    </li>
  );
}

/**
 * Circular variant of the same idea - used for the headline stats.
 * Draws an SVG ring whose stroke-dashoffset animates into view.
 */
export function SkillRing({
  label,
  value,
  size = 116,
  suffix = '%',
}: {
  label: string;
  value: number;
  size?: number;
  suffix?: string;
}) {
  const reduced = useReducedMotion();
  const stroke = 9;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - value / 100);

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90">
          <defs>
            <linearGradient id={`ring-${label.replace(/\W/g, '')}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FF9EC4" />
              <stop offset="60%" stopColor="#E6D7FF" />
              <stop offset="100%" stopColor="#E8B4B8" />
            </linearGradient>
          </defs>

          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="#FFF0F6"
            strokeWidth={stroke}
          />
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={`url(#ring-${label.replace(/\W/g, '')})`}
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            whileInView={{ strokeDashoffset: offset }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: reduced ? 0 : 1.3, ease: EASE_SOFT }}
          />
        </svg>

        <span className="absolute inset-0 flex items-center justify-center font-display text-xl font-semibold text-plum">
          {value}
          {suffix}
        </span>
      </div>
      <span className="font-body text-xs uppercase tracking-[0.2em] text-plum/60">{label}</span>
    </div>
  );
}
