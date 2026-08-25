import { motion } from 'framer-motion';

/**
 * Decorative, non-semantic elements: organic background blobs, botanical
 * line-art corners, and small sparkle accents. All aria-hidden.
 */

/** Soft organic blob used as a section background wash. */
export function Blob({
  className = '',
  color = 'blush',
  delay = 0,
}: {
  className?: string;
  color?: 'blush' | 'lavender' | 'rose';
  delay?: number;
}) {
  const fill = {
    blush: 'bg-blush-light/60',
    lavender: 'bg-lavender/60',
    rose: 'bg-rose/50',
  }[color];

  return (
    <div
      aria-hidden
      style={{ animationDelay: `${delay}s` }}
      className={`blob-shape pointer-events-none absolute animate-drift blur-3xl ${fill} ${className}`}
    />
  );
}

/** Botanical line-art corner flourish. */
export function FloralCorner({
  className = '',
  flip = false,
}: {
  className?: string;
  flip?: boolean;
}) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 160 160"
      className={`pointer-events-none absolute h-32 w-32 text-blush/60 sm:h-40 sm:w-40 ${
        flip ? 'scale-x-[-1]' : ''
      } ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
    >
      {/* main stem */}
      <path d="M8 152C8 92 40 44 104 12" />
      {/* leaves along the stem */}
      <path d="M30 116c14 6 26 2 34-10-14-6-27-1-34 10Z" />
      <path d="M44 96c-2-15 4-26 18-31 3 15-4 27-18 31Z" />
      <path d="M62 74c14 5 26 1 33-11-14-6-26-1-33 11Z" />
      <path d="M78 54c-3-15 3-26 17-31 3 15-3 26-17 31Z" />
      {/* small blossoms */}
      <circle cx="104" cy="18" r="5" />
      <circle cx="116" cy="30" r="3.4" />
      <circle cx="93" cy="33" r="2.6" />
      <path d="M20 138c8 3 15 1 19-6-8-4-16-1-19 6Z" />
    </svg>
  );
}

/** Tiny four-point sparkle. Used near headings and CTAs. */
export function Sparkle({
  className = '',
  size = 18,
  delay = 0,
}: {
  className?: string;
  size?: number;
  delay?: number;
}) {
  return (
    <motion.svg
      aria-hidden
      width={size}
      height={size}
      viewBox="0 0 24 24"
      className={`pointer-events-none absolute ${className}`}
      initial={{ opacity: 0.35, scale: 0.8 }}
      animate={{ opacity: [0.35, 1, 0.35], scale: [0.8, 1.15, 0.8], rotate: [0, 25, 0] }}
      transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut', delay }}
    >
      <path
        d="M12 0c.7 6.2 5.1 10.6 12 12-6.9 1.4-11.3 5.8-12 12-.7-6.2-5.1-10.6-12-12C6.9 10.6 11.3 6.2 12 0Z"
        fill="currentColor"
      />
    </motion.svg>
  );
}

/**
 * Section divider: a slow, very low-contrast wave over the page background.
 *
 * Kept deliberately faint - at full opacity a wave shape reads as a template.
 * The point is a soft seam between sections, not a decoration in its own right.
 */
export function WaveDivider({ flip = false }: { flip?: boolean }) {
  const gradientId = flip ? 'waveFlip' : 'wave';

  return (
    <div
      aria-hidden
      className={`pointer-events-none relative h-16 w-full overflow-hidden bg-cream sm:h-24 ${
        flip ? 'rotate-180' : ''
      }`}
    >
      <svg
        className="absolute inset-0 h-full w-[200%] animate-wave"
        viewBox="0 0 2880 120"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id={gradientId} x1="0" x2="1">
            <stop offset="0%" stopColor="#FFD6E8" stopOpacity="0.55" />
            <stop offset="50%" stopColor="#E6D7FF" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#F6DCDD" stopOpacity="0.55" />
          </linearGradient>
        </defs>
        <path
          fill={`url(#${gradientId})`}
          d="M0 60c120-40 240-40 360 0s240 40 360 0 240-40 360 0 240 40 360 0 240-40 360 0 240 40 360 0 240-40 360 0 240 40 360 0v60H0Z"
        />
      </svg>

      {/* Hairline that keeps the seam crisp where the wave fades out. */}
      <span className="absolute inset-x-0 bottom-0 h-px bg-hairline" />
    </div>
  );
}
