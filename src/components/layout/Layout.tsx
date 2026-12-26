import { Suspense, useEffect, useRef } from 'react';
import { useLocation, useOutlet } from 'react-router-dom';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import Lenis from 'lenis';
import { gsap, ScrollTrigger } from '../../lib/gsap';
import { useReducedMotion, useSeo } from '../../hooks';
import Header from './Header';
import Footer from './Footer';

export default function Layout() {
  const { pathname, hash } = useLocation();
  const outlet = useOutlet();
  const reduced = useReducedMotion();
  const lenis = useRef<Lenis | null>(null);
  useSeo();

  useEffect(() => {
    if (reduced) return;
    const l = new Lenis({ lerp: 0.1 });
    lenis.current = l;
    l.on('scroll', ScrollTrigger.update);
    const tick = (t: number) => l.raf(t * 1000);
    gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
    return () => { gsap.ticker.remove(tick); l.destroy(); lenis.current = null; };
  }, [reduced]);

  const settle = () => {
    ScrollTrigger.refresh();
    const el = hash && document.querySelector(hash);
    if (el) el.scrollIntoView();
  };
  const toTop = () => { lenis.current?.scrollTo(0, { immediate: true, force: true }); window.scrollTo(0, 0); };

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[90] focus:bg-white focus:px-4 focus:py-2">Skip to content</a>
      <Header />
      <AnimatePresence mode="wait" initial={false} onExitComplete={toTop}>
        <motion.main id="main" key={pathname} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }} onAnimationComplete={settle}>
          <Suspense fallback={<div className="min-h-screen bg-navy" />}>{outlet}</Suspense>
        </motion.main>
      </AnimatePresence>
      <Footer />
    </MotionConfig>
  );
}
