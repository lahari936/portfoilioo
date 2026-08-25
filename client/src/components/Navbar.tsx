import { useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Menu, X, Sparkles } from 'lucide-react';
import { navLinks, profile } from '../lib/data';
import { useScrollSpy, useScrolledPast } from '../hooks/useScrollSpy';

const SECTION_IDS = navLinks.map((l) => l.href.slice(1));

/**
 * Sticky top navigation. Turns into a frosted pill once the page scrolls,
 * highlights the section currently in view, and collapses into an animated
 * hamburger with a slide-in drawer on small screens.
 */
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const scrolled = useScrolledPast(40);
  const activeId = useScrollSpy(SECTION_IDS);

  // Reading-progress bar pinned to the very top of the viewport.
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });

  return (
    <>
      <motion.div
        aria-hidden
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gradient-petal"
      />

      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        className="fixed inset-x-0 top-0 z-50 px-4 pt-4"
      >
        <nav
          className={`mx-auto flex max-w-6xl items-center justify-between rounded-full px-5 py-3 transition-all duration-500 ${
            scrolled
              ? 'border border-white/70 bg-white/70 shadow-petal backdrop-blur-xl'
              : 'border border-transparent bg-transparent'
          }`}
          aria-label="Primary"
        >
          <a
            href="#home"
            className="group flex items-center gap-2.5 font-display text-lg font-semibold tracking-editorial text-plum"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-petal font-display text-lg text-plum shadow-petal">
              L
            </span>
            <span className="hidden sm:inline">Lahari</span>
            <Sparkles
              className="h-3.5 w-3.5 text-blush-deep opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              aria-hidden
            />
          </a>

          {/* Desktop links */}
          <ul className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => {
              const isActive = activeId === link.href.slice(1);
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={`relative rounded-full px-3.5 py-2 font-body text-[13px] font-medium transition-colors ${
                      isActive ? 'text-plum' : 'text-plum/60 hover:text-plum'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 -z-10 rounded-full bg-blush-light/80 shadow-[0_6px_16px_-8px_rgba(255,158,196,0.9)]"
                        transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                      />
                    )}
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="hidden rounded-full bg-gradient-petal bg-[length:200%_auto] px-5 py-2 font-body text-[13px] font-semibold tracking-wide text-plum shadow-petal transition-all duration-500 hover:bg-[position:right_center] hover:shadow-petalLg md:inline-block"
          >
            Resume
          </a>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/70 bg-white/70 text-plum shadow-petal backdrop-blur md:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            <AnimatePresence mode="wait" initial={false}>
              {open ? (
                <motion.span
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <X className="h-5 w-5" aria-hidden />
                </motion.span>
              ) : (
                <motion.span
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Menu className="h-5 w-5" aria-hidden />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </nav>
      </motion.header>

      {/* Mobile slide-in drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="scrim"
              className="fixed inset-0 z-40 bg-plum/20 backdrop-blur-sm md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />

            <motion.aside
              key="drawer"
              className="fixed right-0 top-0 z-50 flex h-full w-72 flex-col gap-2 border-l border-white/60 bg-cream/95 px-6 pb-10 pt-24 shadow-petalLg backdrop-blur-xl md:hidden"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 260, damping: 30 }}
            >
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 * i + 0.1 }}
                  className="rounded-2xl px-4 py-3 font-body text-base font-medium text-plum/80 transition-colors hover:bg-blush-light/60 hover:text-plum"
                >
                  {link.label}
                </motion.a>
              ))}

              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="mt-4 rounded-full bg-gradient-petal px-5 py-3 text-center font-body text-sm font-semibold text-plum shadow-petal"
              >
                View Resume
              </a>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
