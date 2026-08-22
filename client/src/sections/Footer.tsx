import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Phone, Heart } from 'lucide-react';
import { Sparkle } from '../components/Decor';
import { navLinks, profile } from '../lib/data';

const SOCIALS = [
  { icon: Github, href: profile.github, label: 'GitHub' },
  { icon: Linkedin, href: profile.linkedin, label: 'LinkedIn' },
  { icon: Mail, href: `mailto:${profile.email}`, label: 'Email' },
  { icon: Phone, href: profile.phoneHref, label: 'Phone' },
];

/** Footer: soft gradient wash, drifting sparkles, quick links and socials. */
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-gradient-to-b from-blush-light/60 via-lavender/50 to-cream">
      {/* Ambient sparkles */}
      <Sparkle className="left-[12%] top-10 text-white" size={16} />
      <Sparkle className="right-[18%] top-20 text-blush-deep/60" size={12} delay={0.9} />
      <Sparkle className="left-[42%] top-6 text-rose" size={10} delay={1.8} />
      <Sparkle className="right-[8%] bottom-16 text-white" size={14} delay={2.4} />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 py-16 sm:px-8">
        <div className="flex flex-col items-center gap-8 text-center">
          <a href="#home" className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/70 font-display text-2xl font-semibold text-plum shadow-petal backdrop-blur">
              L
            </span>
            <span className="font-display text-2xl font-semibold tracking-[0.2em] text-plum">
              Lahari
            </span>
          </a>

          <p className="max-w-md text-balance font-body text-sm leading-relaxed text-plum/70">
            {profile.tagline}
          </p>

          {/* Quick links */}
          <nav aria-label="Footer">
            <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="font-body text-sm font-medium text-plum/65 transition-colors hover:text-blush-deep"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Socials with a soft bounce on hover */}
          <ul className="flex items-center gap-4">
            {SOCIALS.map(({ icon: Icon, href, label }) => (
              <li key={label}>
                <motion.a
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noreferrer noopener' : undefined}
                  aria-label={label}
                  whileHover={{ y: -6, scale: 1.12, rotate: -6 }}
                  whileTap={{ scale: 0.92 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 12 }}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/70 bg-white/60 text-plum shadow-petal backdrop-blur transition-colors hover:text-blush-deep"
                >
                  <Icon className="h-4 w-4" aria-hidden />
                </motion.a>
              </li>
            ))}
          </ul>

          <div className="h-px w-full max-w-sm bg-gradient-to-r from-transparent via-blush/70 to-transparent" />

          <p className="flex flex-wrap items-center justify-center gap-1.5 font-body text-xs text-plum/55">
            <span>&copy; {year} Lahari. Built with</span>
            <motion.span
              animate={{ scale: [1, 1.25, 1] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
              className="inline-flex"
            >
              <Heart className="h-3.5 w-3.5 fill-blush text-blush-deep" aria-hidden />
            </motion.span>
            <span>React, Tailwind and Framer Motion.</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
