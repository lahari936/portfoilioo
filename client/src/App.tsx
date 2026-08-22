import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import CustomCursor from './components/CustomCursor';
import Loader from './components/Loader';
import BackToTop from './components/BackToTop';
import { WaveDivider } from './components/Decor';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Experience from './sections/Experience';
import Projects from './sections/Projects';
import Achievements from './sections/Achievements';
import Contact from './sections/Contact';
import Footer from './sections/Footer';
import { pageTransition } from './lib/motion';

/**
 * Single-page layout with smooth-scroll anchor navigation.
 *
 * The splash loader covers the first ~1.4s, then the page crossfades in.
 * (AnimatePresence here also gives route transitions for free if this ever
 * grows into a multi-page React Router app - wrap <Routes> the same way.)
 */
export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Lock scrolling while the splash is up so the page cannot be scrolled blind.
    document.body.style.overflow = 'hidden';

    const timer = window.setTimeout(() => {
      setLoading(false);
      document.body.style.overflow = '';
    }, 1400);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = '';
    };
  }, []);

  return (
    <>
      <CustomCursor />

      <AnimatePresence mode="wait">{loading && <Loader key="splash" />}</AnimatePresence>

      <AnimatePresence>
        {!loading && (
          <motion.div
            key="page"
            variants={pageTransition}
            initial="hidden"
            animate="show"
            exit="exit"
          >
            <Navbar />

            <main>
              <Hero />

              {/* Wavy dividers instead of hard section edges. */}
              <WaveDivider />
              <About />

              <WaveDivider flip />
              <Skills />

              <WaveDivider />
              <Experience />

              <WaveDivider flip />
              <Projects />

              <WaveDivider />
              <Achievements />

              <WaveDivider flip />
              <Contact />
            </main>

            <Footer />
            <BackToTop />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
