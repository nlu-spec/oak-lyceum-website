import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { img, moreNav, nav, school, tel } from '../../lib/content';

export default function Header() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [preview, setPreview] = useState('campus');
  const dialog = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40);
    on(); window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, [pathname]);
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const d = dialog.current!;
    const root = document.documentElement;
    root.style.overflow = 'hidden';
    d.querySelector<HTMLElement>('button')?.focus();
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
      if (e.key !== 'Tab') return;
      const f = [...d.querySelectorAll<HTMLElement>('a,button')];
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    window.addEventListener('keydown', key);
    const t = trigger.current;
    return () => { root.style.overflow = ''; window.removeEventListener('keydown', key); t?.focus(); };
  }, [open]);

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 text-white transition-colors duration-500 ${solid ? 'bg-navy border-b border-white/10' : 'bg-gradient-to-b from-navy/80 to-transparent'}`}>
        <div className="mx-auto flex h-20 items-center justify-between gap-4 px-5 lg:px-10">
          <Link to="/" aria-label={`${school.name}, home`} className="shrink-0">
            <img src="/logos/horizontal-ivory.svg" alt="" width={192} height={52} className="h-11 w-auto sm:h-[52px]" />
          </Link>
          <nav aria-label="Primary" className="hidden items-center gap-5 min-[1340px]:flex">
            {nav.map((n) => (
              <NavLink key={n.to} to={n.to} end className={({ isActive }) => `whitespace-nowrap border-b py-1 text-[13px] ${isActive ? 'border-terra' : 'border-transparent hover:border-ivory/50'}`}>{n.label}</NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Link to="/admissions#enquire" className="btn btn-terra hidden !min-h-11 sm:inline-flex">Apply</Link>
            <button ref={trigger} onClick={() => setOpen(true)} aria-expanded={open} className="flex min-h-11 cursor-pointer items-center gap-2 px-3 text-xs font-bold uppercase tracking-[0.16em]">
              <Menu size={20} aria-hidden /> Menu
            </button>
          </div>
        </div>
      </header>
      <AnimatePresence>
        {open && (
          <motion.div ref={dialog} role="dialog" aria-modal="true" aria-label="Site menu" data-lenis-prevent
            className="fixed inset-0 z-[60] overflow-y-auto bg-navy-deep text-white"
            initial={{ clipPath: 'inset(0 0 100% 0)' }} animate={{ clipPath: 'inset(0 0 0% 0)' }} exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}>
            <div className="wrap flex h-20 items-center justify-between">
              <img src="/logos/horizontal-ivory.svg" alt={school.name} className="h-11 w-auto" />
              <button onClick={() => setOpen(false)} className="flex min-h-11 cursor-pointer items-center gap-2 text-xs font-bold uppercase tracking-[0.16em]"><X size={20} aria-hidden /> Close</button>
            </div>
            <div className="wrap grid gap-12 pb-14 pt-4 lg:grid-cols-2">
              <ul>
                {nav.map((n, i) => (
                  <motion.li key={n.to} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + i * 0.05 }} className="border-b border-white/10">
                    <Link to={n.to} onClick={() => setOpen(false)} onMouseEnter={() => setPreview(n.image)} onFocus={() => setPreview(n.image)}
                      className="block py-2 font-serif text-[clamp(2.2rem,6vh,4rem)] leading-tight transition-all hover:pl-4 hover:italic hover:text-ivory">{n.label}</Link>
                  </motion.li>
                ))}
              </ul>
              <div className="flex flex-col justify-between gap-8">
                <img src={img(preview)} alt="" className="hidden aspect-[16/11] w-full object-cover lg:block" />
                <ul className="grid gap-x-6 sm:grid-cols-2">
                  {moreNav.map((n) => <li key={n.to}><Link to={n.to} onClick={() => setOpen(false)} className="block py-3 text-sm text-ivory hover:underline">{n.label}</Link></li>)}
                </ul>
                <p className="text-sm text-ivory/80">{school.phones.map((p) => <a key={p} href={tel(p)} className="mr-6 inline-block py-2 underline">{p}</a>)}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
