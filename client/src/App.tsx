import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import Lenis from 'lenis';
import Home from './Home';
import About from './About';
import { Cursor, Footer, Header, Preloader, ToTop } from './ui';

const subscribe = (cb: () => void) => {
  window.addEventListener('hashchange', cb);
  return () => window.removeEventListener('hashchange', cb);
};
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Two pages (#/ and #/about), each opening behind the preloader. */
export default function App() {
  const about = useSyncExternalStore(subscribe, () => window.location.hash) === '#/about';
  const [loaded, setLoaded] = useState<boolean | null>(null);
  const lenis = useRef<Lenis>();

  useEffect(() => {
    if (reducedMotion) return;
    lenis.current = new Lenis({ autoRaf: true });
    return () => lenis.current?.destroy();
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
    lenis.current?.scrollTo(0, { immediate: true, force: true });
  }, [about]);

  const ready = reducedMotion || loaded === about;
  const toTop = () => (lenis.current ? lenis.current.scrollTo(0) : window.scrollTo(0, 0));

  return (
    <>
      <Cursor />
      {!ready && (
        <Preloader key={String(about)} word={loaded === null ? 'Welcome' : 'Loading'} onDone={() => setLoaded(about)} />
      )}
      <Header about={about} />
      {/* Re-keyed after the preloader so entrance animations play in view. */}
      <main key={`${about}-${ready}`}>{about ? <About /> : <Home />}</main>
      <Footer />
      <ToTop onClick={toTop} />
    </>
  );
}
