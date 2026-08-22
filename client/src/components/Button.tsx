import { useState } from 'react';
import type { ReactNode, MouseEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type Ripple = { id: number; x: number; y: number };

type CommonProps = {
  children: ReactNode;
  variant?: 'primary' | 'ghost';
  className?: string;
};

type ButtonProps = CommonProps & {
  as?: 'button';
  type?: 'button' | 'submit';
  disabled?: boolean;
  onClick?: (e: MouseEvent<HTMLElement>) => void;
};

type AnchorProps = CommonProps & {
  as: 'a';
  href: string;
  download?: boolean | string;
  target?: string;
  rel?: string;
  onClick?: (e: MouseEvent<HTMLElement>) => void;
};

type Props = ButtonProps | AnchorProps;

const BASE =
  'relative inline-flex select-none items-center justify-center gap-2 overflow-hidden rounded-full px-7 py-3 font-body text-sm font-semibold tracking-wide transition-transform duration-300 disabled:cursor-not-allowed disabled:opacity-60';

const VARIANTS = {
  // Gradient shifts on hover via a doubled background-size.
  primary:
    'text-plum shadow-petal bg-gradient-petal bg-[length:200%_auto] hover:bg-[position:right_center] hover:shadow-petalLg',
  ghost:
    'text-plum border border-blush/70 bg-white/60 backdrop-blur hover:border-blush hover:bg-white/80 hover:shadow-petal',
} as const;

/**
 * Gradient button with a click ripple.
 * Renders as <button> or <a> depending on the `as` prop.
 */
export default function Button(props: Props) {
  const { children, variant = 'primary', className = '', ...rest } = props as Props & {
    [k: string]: unknown;
  };
  const [ripples, setRipples] = useState<Ripple[]>([]);

  function spawnRipple(e: MouseEvent<HTMLElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const id = Date.now() + Math.random();
    setRipples((r) => [...r, { id, x: e.clientX - rect.left, y: e.clientY - rect.top }]);
    // Ripple removes itself once its animation is over.
    window.setTimeout(() => setRipples((r) => r.filter((item) => item.id !== id)), 650);
  }

  const handleClick = (e: MouseEvent<HTMLElement>) => {
    spawnRipple(e);
    (rest.onClick as ((e: MouseEvent<HTMLElement>) => void) | undefined)?.(e);
  };

  const inner = (
    <>
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
      <AnimatePresence>
        {ripples.map((r) => (
          <motion.span
            key={r.id}
            className="pointer-events-none absolute z-0 rounded-full bg-white/60"
            style={{ left: r.x, top: r.y, translateX: '-50%', translateY: '-50%' }}
            initial={{ width: 0, height: 0, opacity: 0.65 }}
            animate={{ width: 320, height: 320, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          />
        ))}
      </AnimatePresence>
    </>
  );

  const classes = `${BASE} ${VARIANTS[variant]} ${className}`;

  if (props.as === 'a') {
    const { href, download, target, rel } = props;
    return (
      <motion.a
        href={href}
        download={download}
        target={target}
        rel={rel}
        className={classes}
        onClick={handleClick}
        whileHover={{ y: -3 }}
        whileTap={{ scale: 0.96 }}
      >
        {inner}
      </motion.a>
    );
  }

  const { type = 'button', disabled } = props as ButtonProps;
  return (
    <motion.button
      type={type}
      disabled={disabled}
      className={classes}
      onClick={handleClick}
      whileHover={disabled ? undefined : { y: -3 }}
      whileTap={disabled ? undefined : { scale: 0.96 }}
    >
      {inner}
    </motion.button>
  );
}
