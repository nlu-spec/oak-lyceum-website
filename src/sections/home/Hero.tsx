import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useInView } from 'framer-motion';
import { gsap, MOTION } from '../../lib/gsap';
import { school } from '../../lib/content';
import { hasWebGL, useMedia, useReducedMotion } from '../../hooks';

const OakTree = lazy(() => import('../../components/three/OakTree'));
const meanings = [['Roots', 'Virtue and values'], ['Trunk', 'Strong foundations'], ['Branches', 'Knowledge and growth'], ['Leaves', 'Curiosity and possibilities']];

export default function Hero() {
  const root = useRef<HTMLElement>(null), progress = useRef(0);
  const reduced = useReducedMotion(), lite = useMedia('(max-width: 768px)');
  const active = useInView(root);
  const [ready, setReady] = useState(false);
  // Load 3D after first paint so the headline is never blocked.
  useEffect(() => { if (hasWebGL()) { const t = setTimeout(() => setReady(true), 250); return () => clearTimeout(t); } }, []);
  const show3d = ready && !reduced;

  useLayoutEffect(() => {
    const mm = gsap.matchMedia(root);
    mm.add(MOTION, () => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: 'top top', end: '+=1800', pin: true, scrub: 0.5, onUpdate: (s) => (progress.current = s.progress) } });
      tl.to('.hero-copy', { yPercent: -18, autoAlpha: 0, duration: 0.3 }, 0.05)
        .fromTo('.hero-meaning', { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, stagger: 0.07, duration: 0.12 }, 0.3)
        .to('.hero-meanings', { autoAlpha: 0, duration: 0.12 }, 0.72)
        .fromTo('.hero-veil', { clipPath: 'circle(0% at 50% 55%)' }, { clipPath: 'circle(120% at 50% 55%)', duration: 0.25 }, 0.75)
        .fromTo('.hero-next', { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.12 }, 0.86);
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} className="relative h-[100svh] min-h-[600px] overflow-hidden bg-navy text-white">
      <div className="absolute inset-0">
        {show3d ? <Suspense fallback={null}><OakTree progress={progress} lite={lite} active={active} /></Suspense>
          : (reduced || !hasWebGL()) && <img src="/logos/emblem-ivory.svg" alt="" className="absolute right-[6%] top-[14%] h-[46%] opacity-25 md:top-[18%] md:h-[68%]" />}
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-navy via-navy/80 to-transparent md:hidden" />
      <div className="hero-copy wrap pointer-events-none relative flex h-full flex-col justify-end pb-12 md:justify-center md:pb-0 md:pt-16">
        <p className="eyebrow mb-5 text-ivory">{school.name} · Velimela</p>
        <h1 className="display">{school.tagline.split(' ').map((w, i) => <span key={w} className={`block ${i === 2 ? 'italic text-ivory' : ''}`}>{w}</span>)}</h1>
        <p className="mt-6 font-serif text-2xl md:text-3xl">{school.statement}</p>
        <div className="pointer-events-auto mt-8 flex flex-wrap gap-3">
          <Link to="/admissions" className="btn btn-terra">Admissions</Link>
          <Link to="/our-school" className="btn btn-line">Discover the school</Link>
        </div>
      </div>
      {!reduced && <>
        <ul className="hero-meanings wrap pointer-events-none absolute inset-x-0 bottom-10 grid grid-cols-2 gap-5 lg:grid-cols-4">
          {meanings.map(([a, b]) => <li key={a} className="hero-meaning invisible border-t border-ivory/40 pt-3"><span className="block font-serif text-3xl">{a}</span><span className="text-sm text-ivory">{b}</span></li>)}
        </ul>
        <div className="hero-veil pointer-events-none absolute inset-0 grid place-items-center bg-ivory px-6 text-center text-navy" style={{ clipPath: 'circle(0% at 50% 55%)' }}>
          <p className="hero-next invisible font-serif text-[clamp(2.8rem,8vw,7rem)] leading-none"><span className="eyebrow mb-6 block">{school.motto}</span>Rooted in virtue,<br /><em>we grow in knowledge.</em></p>
        </div>
      </>}
    </section>
  );
}
