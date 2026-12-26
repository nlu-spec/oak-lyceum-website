import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ExternalLink, Mail, MapPin, Phone, X } from 'lucide-react';
import { Reveal, Title } from '../components/animations';
import { More, PageHero, Tabs } from '../sections/shared';
import { CareerForm, ContactForm } from '../components/forms';
import { calendar, culture, gallery, galleryCategories, school, tel } from '../lib/content';

export function Careers() {
  return (<>
    <PageHero eyebrow="Careers" title="Teach Where Values and Learning Grow Together." intro="A culture that looks after its educators, so they can look after children." image="classroom" />
    <section className="sec bg-ivory"><div className="wrap"><Title text="How we work together." />
      <ul className="mt-10">{culture.map((c) => <li key={c} className="border-t border-navy/30 py-5"><Reveal><span className="h2 block">{c}</span></Reveal></li>)}</ul></div></section>
    <section className="sec"><div className="wrap max-w-4xl"><Title text="Apply to teach." /><p className="lead mb-12 mt-4">All fields are required.</p><CareerForm /></div></section>
  </>);
}

export function CalendarPage() {
  const [i, setI] = useState(0);
  const [open, setOpen] = useState<number | null>(0);
  return (<>
    <PageHero eyebrow="What's On" title="The school year." intro="Terms, events and holidays. Current dates will appear here once the school releases them." image="event" />
    <section className="sec bg-ivory"><div className="wrap">
      <p className="mb-10 border-l-4 border-terra bg-white p-5">The entries below are placeholders, not confirmed dates. Please contact the school for the current calendar.</p>
      <p className="eyebrow mb-3">Academic calendar · {calendar.year}</p>
      <Tabs label="Term" items={calendar.terms.map((t) => t.name)} value={i} onChange={setI} />
      <ul role="tabpanel">{calendar.terms[i].events.map((e) => <li key={e} className="flex flex-wrap justify-between gap-3 border-b border-navy/25 py-5"><span className="h3">{e}</span><span className="text-sm">Date to be announced</span></li>)}</ul>
    </div></section>
    <section className="sec"><div className="wrap grid gap-14 lg:grid-cols-[1.4fr_1fr]">
      <div><Title text="Upcoming events." />
        <ul className="mt-8">{calendar.upcoming.map((e, k) => <li key={e.title} className="border-t border-navy/25">
          <button aria-expanded={open === k} onClick={() => setOpen(open === k ? null : k)} className="flex w-full cursor-pointer flex-wrap justify-between gap-2 py-5 text-left"><span className="h3">{e.title}</span><span className="text-sm">{e.date}</span></button>
          {open === k && <p className="pb-6">{e.detail}</p>}</li>)}</ul></div>
      <div><Title text="Holidays." /><ul className="mt-8">{calendar.holidays.map((h) => <li key={h} className="flex justify-between border-t border-navy/25 py-4"><span>{h}</span><span className="text-sm">To be announced</span></li>)}</ul></div>
    </div></section>
  </>);
}

export function Gallery() {
  const [cat, setCat] = useState('All');
  const [at, setAt] = useState<number | null>(null);
  const items = cat === 'All' ? gallery : gallery.filter((g) => g.cat === cat);
  const box = useRef<HTMLDivElement>(null), opener = useRef<HTMLElement | null>(null);
  const step = useCallback((d: number) => setAt((n) => (n === null ? n : (n + d + items.length) % items.length)), [items.length]);
  const isOpen = at !== null;
  useEffect(() => {
    if (!isOpen) return;
    const root = document.documentElement;
    root.style.overflow = 'hidden';
    box.current?.querySelector('button')?.focus();
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setAt(null);
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
      if (e.key === 'Tab') {
        const f = [...box.current!.querySelectorAll('button')];
        const n = (f.indexOf(document.activeElement as HTMLButtonElement) + (e.shiftKey ? -1 : 1) + f.length) % f.length;
        e.preventDefault(); f[n].focus();
      }
    };
    window.addEventListener('keydown', key);
    return () => { root.style.overflow = ''; window.removeEventListener('keydown', key); opener.current?.focus(); };
  }, [isOpen, step]);
  return (<>
    <PageHero eyebrow="Campus Life" title="Days full of making and doing." intro="The images here are original illustrations standing in until official school photography is added." image="performing" />
    <section className="sec"><div className="wrap">
      <div role="group" aria-label="Filter by category" className="mb-10 flex flex-wrap gap-2">
        {['All', ...galleryCategories].map((c) => <button key={c} aria-pressed={cat === c} onClick={() => setCat(c)} className={`min-h-11 cursor-pointer border px-4 text-sm ${cat === c ? 'border-navy bg-navy text-white' : 'border-navy/30'}`}>{c}</button>)}
      </div>
      <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
        {items.map((g, k) => (
          <motion.button key={cat + g.src} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: Math.min(k * 0.04, 0.4) }}
            onClick={(e) => { opener.current = e.currentTarget; setAt(k); }} className="group mb-5 block w-full cursor-zoom-in break-inside-avoid text-left">
            <span className="block overflow-hidden"><img src={g.src} alt={`Illustration: ${g.title}`} loading="lazy" width={1600} height={1100} className={`w-full object-cover transition-transform duration-700 group-hover:scale-105 ${g.tall ? 'aspect-[4/5]' : 'aspect-[4/3]'}`} /></span>
            <span className="mt-2 flex justify-between gap-3"><span className="font-serif text-2xl">{g.title}</span><span className="eyebrow self-center">{g.cat}</span></span>
          </motion.button>
        ))}
      </div>
    </div></section>
    <AnimatePresence>
      {at !== null && (
        <motion.div ref={box} role="dialog" aria-modal="true" aria-label="Image viewer" data-lenis-prevent initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] flex flex-col bg-navy-deep p-4 text-white md:p-8">
          <button onClick={() => setAt(null)} className="ml-auto flex min-h-11 cursor-pointer items-center gap-2"><X aria-hidden /> Close</button>
          <img key={items[at].src} src={items[at].src} alt={`Illustration: ${items[at].title}`} className="min-h-0 flex-1 object-contain" />
          <div className="flex items-center justify-between gap-4 pt-4">
            <button aria-label="Previous image" onClick={() => step(-1)} className="grid size-12 cursor-pointer place-items-center border border-white/40"><ChevronLeft aria-hidden /></button>
            <p aria-live="polite" className="text-center font-serif text-2xl">{items[at].title} <span className="font-sans text-xs">{at + 1}/{items.length}</span></p>
            <button aria-label="Next image" onClick={() => step(1)} className="grid size-12 cursor-pointer place-items-center border border-white/40"><ChevronRight aria-hidden /></button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  </>);
}

const NA = 'Not provided in the published disclosure';
function Block({ title, rows, children }: { title: string; rows?: (string | ReactNode)[][]; children?: ReactNode }) {
  return (
    <section id={title.toLowerCase().replace(/\W+/g, '-')} className="grid scroll-mt-28 gap-6 border-t border-navy py-12 lg:grid-cols-[1fr_2fr]">
      <h2 className="h3">{title}</h2>
      <div>{rows && <dl>{rows.map(([a, b], i) => <div key={i} className="grid gap-1 border-b border-navy/20 py-3 sm:grid-cols-2"><dt className="font-semibold">{a}</dt><dd className="break-words">{b}</dd></div>)}</dl>}{children}</div>
    </section>
  );
}
export function Disclosures() {
  const pdf = <a href={school.disclosurePdf} target="_blank" rel="noreferrer" className="btn btn-terra mt-6">Official disclosure PDF <ExternalLink size={16} aria-hidden /></a>;
  const names = ['General information','Infrastructure','Staff information','Certificates','Safety documents','Fee structure','Academic calendar','School Management Committee','Parent Teacher Association'];
  return (<>
    <section className="bg-navy pt-20 text-white"><div className="wrap py-16 md:py-24"><p className="eyebrow mb-5 text-ivory">Compliance</p><Title as="h1" text="Mandatory Disclosures." /><p className="lead mt-6">As published by the school. Blank items are shown as blank.</p>{pdf}</div></section>
    <div className="wrap py-14">
      <nav aria-label="Disclosure sections" className="mb-10 flex flex-wrap gap-x-6">{names.map((n) => <Link key={n} to={`#${n.toLowerCase().replace(/\W+/g, '-')}`} className="py-2 text-sm underline">{n}</Link>)}</nav>
      <Block title={names[0]} rows={[['School name','Oak Lyceum'],['Principal','Dr. Preethi'],['Principal qualification','MSc, BEd'],['School email', school.email],['Contact number','9908216000'],['Location','Velimela, Telangana'],['PIN','502300'],['Address','Sy. No. 518(P), Pipe Line Road, Velimela, Ramchandrapuram Mandal, Sangareddy District, Telangana – 502300'],['Affiliation number', NA],['School code', NA]]} />
      <Block title={names[1]} rows={[['Total campus area','9,509 square metres'],['Classrooms','70'],['Classroom size','56 square metres'],['Laboratories, including computer labs','4'],['Laboratory area','116 square metres'],['Internet facility','Yes'],['Girls’ toilets','52'],['Boys’ toilets','52']]} />
      <Block title={names[2]} rows={[['Total teachers','20'],['TGT','11'],['PRT','9'],['PGT','0'],['Teacher–section ratio','1 : 1.5'],['Special educator','Dr. Preethi'],['Counsellor and wellness teacher','Ms. Lavanya']]} />
      {[['Certificates','Certificates'],['Safety documents','Safety documents'],['Fee structure','Fee details']].map(([t, w]) => <Block key={t} title={t}><p>{w} are not reproduced on this site. Refer to the official disclosure PDF or contact the school.</p></Block>)}
      <Block title={names[6]}><p>The current calendar is awaited. See the <Link to="/calendar" className="underline">calendar page</Link>.</p></Block>
      <Block title={names[7]}><p>Committee members have not been supplied for this website.</p></Block>
      <Block title={names[8]}><p>Association members have not been supplied for this website.</p></Block>
    </div>
  </>);
}

export function Contact() {
  const q = encodeURIComponent(`Oak Lyceum International School, ${school.address}`);
  const [map, setMap] = useState(false);
  return (<>
    <PageHero eyebrow="Contact" title="Come and see us." intro="Call, write or plan a visit to our campus in Velimela." image="campus" />
    <section className="sec bg-ivory"><div className="wrap grid gap-12 lg:grid-cols-2">
      <div><Title text="Reach the school." />
        <address className="mt-8 flex gap-3 not-italic"><MapPin aria-hidden className="shrink-0" />{school.address}</address>
        <ul className="mt-6">{school.phones.map((p) => <li key={p}><a href={tel(p)} className="h3 flex items-center gap-4 py-3"><Phone aria-hidden size={20} />{p}</a></li>)}
          <li><a href={`mailto:${school.email}`} className="h3 flex items-center gap-4 break-all py-3"><Mail aria-hidden size={20} />{school.email}</a></li></ul>
        <a href={school.website} target="_blank" rel="noreferrer" className="underline">oaklyceum.org</a></div>
      <div className="min-h-96 bg-navy text-white">
        {map ? <iframe title="Map showing Oak Lyceum International School" src={`https://www.google.com/maps?q=${q}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-full min-h-96 w-full border-0" />
          : <div className="flex h-full min-h-96 flex-col items-center justify-center gap-5 p-8 text-center"><MapPin aria-hidden size={40} /><p className="max-w-sm text-sm">Loading the map connects your browser to Google.</p><button onClick={() => setMap(true)} className="btn btn-terra">Show Google Map</button>
            <a className="underline" target="_blank" rel="noreferrer" href={`https://www.google.com/maps/search/?api=1&query=${q}`}>Open in Google Maps</a></div>}
      </div>
    </div></section>
    <section id="visit" className="sec scroll-mt-10"><div className="wrap max-w-4xl"><Title text="Request a campus visit." /><p className="lead mb-12 mt-4">Choose “Campus visit” as the subject. All fields are required.</p><ContactForm /></div></section>
  </>);
}

export function Privacy() {
  const parts = [
    ['What this site collects', 'Only what you type into a form: enquiry, contact or career details, including a CV if you upload one.'],
    ['How it is used', 'To respond to your enquiry or application. If online submission is not connected, nothing leaves your browser until you send the email yourself.'],
    ['Third parties', 'The map loads from Google only when you ask for it. A form service, if the school connects one, will process what you submit.'],
    ['Cookies and tracking', 'This site sets no analytics or advertising cookies.'],
    ['Your choices', `To correct or delete information you have sent, write to ${school.email}.`],
  ];
  return (<div className="wrap max-w-3xl pb-24 pt-36"><h1 className="h2">Privacy Policy</h1><p className="mt-4 text-sm">Draft for the school to review before publication.</p>
    {parts.map(([h, t]) => <section key={h} className="mt-10"><h2 className="h3">{h}</h2><p className="mt-2 leading-relaxed">{t}</p></section>)}</div>);
}

export function NotFound() {
  return <div className="grid min-h-screen place-items-center bg-navy px-6 text-center text-white"><div><h1 className="h2">This page has not grown yet.</h1><p className="my-8">The address may be wrong.</p><More to="/" solid>Back to home</More></div></div>;
}
