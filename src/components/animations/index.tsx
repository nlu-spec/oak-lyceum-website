import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { motion, useInView } from 'framer-motion';
import { gsap, MOTION } from '../../lib/gsap';

const ease = [0.22, 1, 0.36, 1] as const;

export function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 36 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }} transition={{ duration: 0.9, delay, ease }}>{children}</motion.div>
  );
}

/** Word-by-word masked heading reveal. Screen readers get the plain sentence. */
export function Title({ text, as: Tag = 'h2', className = 'h2' }: { text: string; as?: 'h1' | 'h2' | 'h3'; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, margin: '0px 0px -10% 0px' });
  return (
    <Tag className={className} aria-label={text}>
      <span ref={ref} aria-hidden>
        {text.split(' ').map((w, i) => (
          <span key={i} className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom mr-[0.22em]">
            <motion.span className="inline-block" initial={{ y: '110%' }} animate={seen ? { y: 0 } : undefined}
              transition={{ duration: 1, delay: i * 0.06, ease }}>{w}</motion.span>
          </span>
        ))}
      </span>
    </Tag>
  );
}

/** Image with scroll-driven mask opening and parallax. */
export function Photo({ src, alt, className = '', eager = false }: { src: string; alt: string; className?: string; eager?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION, () => {
      const el = ref.current!;
      gsap.fromTo(el, { clipPath: 'inset(12% 8% 12% 8%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: { trigger: el, start: 'top 92%', end: 'top 40%', scrub: true } });
      gsap.fromTo(el.querySelector('img'), { yPercent: -6, scale: 1.16 }, { yPercent: 6, scale: 1.16, ease: 'none', scrollTrigger: { trigger: el, scrub: true } });
    });
    return () => mm.revert();
  }, []);
  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" width={1600} height={1100} className="h-full w-full object-cover" />
    </div>
  );
}

export function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true });
  const [n, set] = useState(value);
  useEffect(() => {
    if (!seen || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const o = { v: 0 };
    const t = gsap.to(o, { v: value, duration: 1.6, ease: 'power3.out', onUpdate: () => set(Math.round(o.v)) });
    return () => { t.kill(); set(value); };
  }, [seen, value]);
  return <span ref={ref}>{n}{suffix}</span>;
}
