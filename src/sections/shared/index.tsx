import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useInView } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { gsap, DESKTOP } from '../../lib/gsap';
import { activities, admissionSteps, facilities, food, houses, img, pathways, sel, sports, stages, stats, statsNote, transport } from '../../lib/content';
import { Counter, Photo, Reveal, Title } from '../../components/animations';
import { hasWebGL, useReducedMotion } from '../../hooks';

const Journey3D = lazy(() => import('../../components/three/Journey3D'));

export const More = ({ to, children, solid }: { to: string; children: string; solid?: boolean }) => (
  <Link to={to} className={`btn ${solid ? 'btn-terra' : 'btn-line'}`}>{children} <ArrowRight size={16} aria-hidden /></Link>
);

export function PageHero({ eyebrow, title, intro, image }: { eyebrow: string; title: string; intro: string; image: string }) {
  return (
    <section className="bg-navy pt-20 text-white">
      <div className="wrap grid items-end gap-10 py-14 md:py-24 lg:grid-cols-[1.45fr_1fr]">
        <div>
          <p className="eyebrow mb-6 text-ivory">{eyebrow}</p>
          <Title as="h1" text={title} className="text-[clamp(3rem,7vw,7rem)] leading-[0.95] tracking-[-0.02em]" />
        </div>
        <Reveal delay={0.2}><p className="lead text-ivory">{intro}</p></Reveal>
      </div>
      <Photo eager src={img(image)} alt={`Illustration accompanying ${eyebrow}`} className="h-[44vh] md:h-[68vh]" />
    </section>
  );
}

/** Keyboard-friendly tabs. */
export function Tabs({ items, value, onChange, label }: { items: string[]; value: number; onChange: (i: number) => void; label: string }) {
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const n = (value + d + items.length) % items.length;
    onChange(n);
    (e.currentTarget.children[n] as HTMLElement).focus();
  };
  return (
    <div role="tablist" aria-label={label} onKeyDown={onKey} className="flex flex-wrap border-b border-current/25">
      {items.map((t, i) => (
        <button key={t} role="tab" aria-selected={value === i} tabIndex={value === i ? 0 : -1} onClick={() => onChange(i)}
          className={`-mb-px min-h-12 cursor-pointer border-b-2 px-4 font-serif text-xl md:text-2xl ${value === i ? 'border-terra' : 'border-transparent'}`}>{t}</button>
      ))}
    </div>
  );
}

/** Pinned, scroll-driven journey (desktop); tap-to-explore on touch and reduced motion. */
export function Journey() {
  const root = useRef<HTMLElement>(null), progress = useRef(0);
  const [i, setI] = useState(0);
  const reduced = useReducedMotion();
  const near = useInView(root, { margin: '300px 0px' });
  const [seen, setSeen] = useState(false);
  const [gl] = useState(hasWebGL);
  useEffect(() => { if (near) setSeen(true); }, [near]);
  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(DESKTOP, () => {
      gsap.to({}, { scrollTrigger: { trigger: root.current, start: 'top top', end: '+=2400', pin: true, onUpdate: (s) => { progress.current = s.progress; setI(Math.min(3, Math.round(s.progress * 3))); } } });
    });
    return () => mm.revert();
  }, []);
  const pick = (n: number) => { setI(n); progress.current = n / 3; };
  const s = stages[i];
  return (
    <section ref={root} className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-navy pb-10 pt-24 text-white">
      <div className="wrap"><p className="eyebrow mb-4 text-ivory">The academic journey</p><h2 className="h2">From first play to Grade 10.</h2></div>
      <div className="h-[28vh] min-h-52 lg:h-[34vh]">
        {gl && !reduced && seen && <Suspense fallback={null}><Journey3D progress={progress} active={near} /></Suspense>}
        {(!gl || reduced) && <img src="/logos/emblem-ivory.svg" alt="" className="mx-auto h-full w-auto opacity-30" />}
      </div>
      <div className="wrap">
        <Tabs label="Educational stages" items={stages.map((x) => x.name)} value={i} onChange={pick} />
        <AnimatePresence mode="wait">
          <motion.div key={s.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }}
            className="grid min-h-44 gap-4 pt-6 md:grid-cols-[1fr_1.4fr]">
            <div><p className="eyebrow text-ivory">{s.range}</p><h3 className="h3 mt-3">{s.line}</h3></div>
            <ul className="flex flex-wrap content-start gap-x-6 gap-y-2 text-sm text-ivory">{s.focus.map((f) => <li key={f} className="border-b border-white/20 pb-1">{f}</li>)}</ul>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

export function Pathways() {
  const keys = ['CBSE', 'Cambridge'] as const;
  const [i, setI] = useState(0);
  const p = pathways[keys[i]];
  return (
    <section className="sec bg-ivory">
      <div className="wrap">
        <div className="grid gap-8 lg:grid-cols-2">
          <Title text="Two pathways. One strong foundation." />
          <Reveal><p className="lead">Every child shares an integrated foundation up to Grade 5. In Grades 6–10, the school offers a CBSE pathway and a Cambridge pathway. A student follows one of them, not both at once.</p></Reveal>
        </div>
        <div className="mt-14"><Tabs label="Curriculum pathway" items={[...keys]} value={i} onChange={setI} /></div>
        <AnimatePresence mode="wait">
          <motion.div key={i} role="tabpanel" initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} className="grid gap-10 pt-10 md:grid-cols-3">
            <p className="h3 italic">{p.intro}</p>
            {([['Middle School · Grades 6–8', p.middle], ['Secondary School · Grades 9–10', p.secondary]] as const).map(([h, list]) => (
              <div key={h}><p className="eyebrow mb-4">{h}</p><ul>{list.map((x) => <li key={x} className="border-b border-navy/20 py-3">{x}</li>)}</ul></div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

/** Horizontal storytelling: pinned on desktop, native swipe on touch. */
export function Campus() {
  const root = useRef<HTMLElement>(null), track = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(DESKTOP, () => {
      const t = track.current!;
      t.style.overflow = 'visible';
      const dist = () => t.scrollWidth - t.clientWidth;
      gsap.to(t, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: () => `+=${dist()}`, pin: true, scrub: 0.6, invalidateOnRefresh: true } });
      return () => { t.style.overflow = ''; };
    });
    return () => mm.revert();
  }, []);
  return (
    <section ref={root} className="flex min-h-screen flex-col justify-center overflow-hidden bg-white py-20 lg:pt-24">
      <div className="wrap mb-10 flex flex-wrap items-end justify-between gap-6">
        <Title text="A Campus That Inspires Curious Minds." className="h2 max-w-[14ch]" />
        <More to="/our-school">Explore the campus</More>
      </div>
      <div ref={track} className="swipe !gap-6 px-5 lg:px-14" tabIndex={0} role="region" aria-label="Campus facilities">
        {facilities.map((f, i) => (
          <figure key={f.t} className={`w-[78vw] shrink-0 snap-center sm:w-[46vw] lg:w-[34vw] ${i % 2 ? 'lg:mt-12' : ''}`}>
            <img src={img(f.i)} alt={`Illustration representing ${f.t.toLowerCase()}`} loading="lazy" width={1600} height={1100} className={`w-full object-cover ${i % 2 ? 'aspect-[4/3]' : 'aspect-[4/3] lg:aspect-[5/4] lg:max-h-[52vh]'}`} />
            <figcaption className="mt-3 flex items-baseline justify-between border-t border-navy/25 pt-3"><span className="h3">{f.t}</span><span className="text-xs">{String(i + 1).padStart(2, '0')}/{String(facilities.length).padStart(2, '0')}</span></figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

export function Sports() {
  const [i, setI] = useState(0);
  return (
    <section className="sec bg-navy text-white">
      <div className="wrap grid gap-12 lg:grid-cols-2">
        <div>
          <p className="eyebrow mb-4 text-ivory">Sports and beyond</p>
          <Title text="Play hard. Think deeply." />
          <img key={sports[i].t} src={img(sports[i].i)} alt={`Illustration for ${sports[i].t}`} loading="lazy" className="mt-10 aspect-[16/11] w-full object-cover" />
          <p className="eyebrow mt-10 mb-3 text-ivory">Other activities</p>
          <ul className="grid gap-x-8 sm:grid-cols-2">{activities.map((a) => <li key={a} className="border-b border-white/15 py-3 text-sm">{a}</li>)}</ul>
        </div>
        <ul className="self-center">
          {sports.map((s, k) => (
            <li key={s.t} className="border-b border-white/15">
              <button onMouseEnter={() => setI(k)} onFocus={() => setI(k)} onClick={() => setI(k)} aria-pressed={i === k}
                className={`w-full cursor-pointer py-3 text-left font-serif text-[clamp(2.2rem,5vw,4.5rem)] leading-none transition-all ${i === k ? 'pl-5 italic text-white' : 'text-ivory/70'}`}>{s.t}</button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Sel() {
  const [i, setI] = useState(0);
  return (
    <section className="sec bg-ivory">
      <div className="wrap">
        <p className="eyebrow mb-4">Social and emotional learning</p>
        <Title text="Character is taught, practised and felt." className="h2 max-w-[18ch]" />
        <div className="mt-14 grid items-center gap-10 lg:grid-cols-2">
          <svg viewBox="0 0 400 400" className="mx-auto w-full max-w-md" aria-hidden>
            {sel.map((_, k) => {
              const a = (k / sel.length) * Math.PI * 2 - Math.PI / 2, on = i === k;
              return <motion.circle key={k} cx={200 + Math.cos(a) * 78} cy={200 + Math.sin(a) * 78} r={105} stroke="#1D2A3D" strokeWidth={1}
                animate={{ fill: on ? '#B9745F' : '#E8E2D6', fillOpacity: on ? 0.75 : 0 }} />;
            })}
            <circle cx="200" cy="200" r="34" fill="#1D2A3D" />
          </svg>
          <ul>
            {sel.map((c, k) => (
              <li key={c.t} className="border-t border-navy/25 last:border-b">
                <button onClick={() => setI(k)} onMouseEnter={() => setI(k)} aria-expanded={i === k} className="flex w-full cursor-pointer items-baseline gap-5 py-5 text-left">
                  <span className="text-xs">0{k + 1}</span>
                  <span><span className="h3 block">{c.t}</span>
                    <motion.span className="block overflow-hidden" initial={false} animate={{ height: i === k ? 'auto' : 0, opacity: i === k ? 1 : 0 }}><span className="block pt-2">{c.d}</span></motion.span></span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

const houseTone = ['bg-navy text-white', 'bg-terra-deep text-white', 'bg-ivory text-navy', 'bg-white text-navy'];
export function Houses() {
  const [i, setI] = useState(0);
  return (
    <section className="bg-white">
      <div className="wrap py-16"><p className="eyebrow mb-4">School houses</p><Title text="Four houses, four kinds of courage." className="h2 max-w-[16ch]" /></div>
      <div className="flex flex-col border-y border-navy/20 lg:h-[72vh] lg:flex-row">
        {houses.map((h, k) => (
          <button key={h.name} onClick={() => setI(k)} onMouseEnter={() => setI(k)} onFocus={() => setI(k)} aria-pressed={i === k}
            className={`relative flex min-h-44 cursor-pointer flex-col justify-end overflow-hidden p-7 text-left transition-[flex-grow] duration-700 ease-out lg:basis-0 ${houseTone[k]} ${i === k ? 'lg:grow-[3]' : 'lg:grow'}`}>
            <span aria-hidden className="absolute -right-4 -top-8 font-serif text-[14rem] leading-none opacity-10">{h.name[0]}</span>
            <span className="font-serif text-5xl lg:text-6xl">{h.name}</span>
            <span className="mt-2 font-serif text-2xl italic">{h.motto}</span>
            <span className={`mt-3 max-w-xs text-sm transition-opacity duration-500 ${i === k ? 'opacity-100' : 'lg:opacity-0'}`}>{h.identity}</span>
          </button>
        ))}
      </div>
    </section>
  );
}

export function Food() {
  return (
    <section className="sec bg-ivory">
      <div className="wrap grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7"><Photo src={img('food')} alt="Illustration of a balanced vegetarian meal" className="aspect-[4/3]" /><Photo src={img('kitchen')} alt="Illustration of a school kitchen" className="ml-auto -mt-10 aspect-[16/10] w-3/5 border-8 border-ivory" /></div>
        <div className="lg:col-span-5">
          <Title text="Wholesome Food for Growing Minds." />
          <Reveal><p className="lead mt-6">Vegetarian meals, prepared in the on-campus kitchen.</p></Reveal>
          <dl className="mt-8">{food.map((f) => <div key={f.t} className="border-t border-navy/25 py-4"><dt className="font-serif text-2xl">{f.t}</dt><dd className="text-sm">{f.d}</dd></div>)}</dl>
          <More to="/food">Food and dining</More>
        </div>
      </div>
    </section>
  );
}

export function TransportBand() {
  return (
    <section className="bg-navy text-white">
      <Photo src={img('bus')} alt="Illustration of a school bus" className="h-[50vh] md:h-[75vh]" />
      <div className="wrap sec grid gap-10 lg:grid-cols-2">
        <div><Title text="Safe, Comfortable Rides to School." /><div className="mt-8"><More to="/transport">Transport and safety</More></div></div>
        <ul className="grid content-start gap-x-8 sm:grid-cols-2">{transport.map((t) => <li key={t} className="border-b border-white/15 py-3 text-sm">{t}</li>)}</ul>
      </div>
    </section>
  );
}

export function Stats() {
  return (
    <section className="sec bg-white" aria-label="School figures">
      <div className="wrap">
        <dl className="grid gap-x-10 md:grid-cols-2">
          {stats.map((s, i) => (
            <div key={s.label} className={`flex flex-col-reverse border-t border-navy py-8 ${i % 2 ? 'md:translate-y-16' : ''}`}>
              <dt className="eyebrow">{s.label}</dt>
              <dd className="font-serif text-[clamp(5rem,13vw,12rem)] leading-none pb-3"><Counter value={s.v} suffix={s.suffix} /></dd>
            </div>
          ))}
        </dl>
        <p className="mt-10 text-sm md:mt-24">{statsNote}</p>
      </div>
    </section>
  );
}

export function Steps() {
  const root = useRef<HTMLOListElement>(null);
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.rail', { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top 70%', end: 'bottom 60%', scrub: true } });
    }, root);
    return () => ctx.revert();
  }, []);
  return (
    <ol ref={root} className="relative pl-10">
      <span aria-hidden className="rail absolute bottom-0 left-2 top-0 w-px origin-top bg-terra" />
      {admissionSteps.map((s, i) => (
        <li key={s.t} className="border-b border-current/20 py-7"><Reveal><p className="eyebrow">Step {i + 1}</p><h3 className="h3 mt-2">{s.t}</h3><p className="mt-1 opacity-80">{s.d}</p></Reveal></li>
      ))}
    </ol>
  );
}

export function CTA() {
  return (
    <section className="relative overflow-hidden bg-terra-deep text-white">
      <img src="/logos/emblem-ivory.svg" alt="" aria-hidden loading="lazy" className="pointer-events-none absolute -right-20 top-1/2 h-[130%] -translate-y-1/2 opacity-10" />
      <div className="wrap sec relative">
        <p className="eyebrow mb-6">Admissions · Nursery to Grade 10</p>
        <Title text="Your Child's Next Chapter Begins Here." className="display max-w-[11ch]" />
        <div className="mt-12 flex flex-wrap gap-4">
          <Link to="/admissions#enquire" className="btn bg-white text-navy hover:bg-ivory">Start an enquiry</Link>
          <Link to="/contact#visit" className="btn btn-line">Plan a campus visit</Link>
        </div>
      </div>
    </section>
  );
}
