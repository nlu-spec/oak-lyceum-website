import { Link } from 'react-router-dom';
import { school, socialLinks, tel } from '../../lib/content';

const cols = [
  { h: 'Quick links', l: [['/about','About'],['/our-school','Our School'],['/gallery','Gallery'],['/calendar','Calendar'],['/careers','Careers'],['/contact','Contact']] },
  { h: 'Academics', l: [['/academics#early','Early Years'],['/academics#primary','Primary School'],['/academics#middle','Middle School'],['/academics#secondary','Secondary School'],['/food','Food & Dining'],['/transport','Transport']] },
  { h: 'Admissions', l: [['/admissions','Process'],['/admissions#documents','Documents'],['/admissions#enquire','Enquire'],['/mandatory-disclosures','Mandatory Disclosures'],['/privacy','Privacy Policy']] },
];

export default function Footer() {
  return (
    <footer className="bg-navy-deep text-ivory">
      <div className="wrap grid gap-12 py-20 lg:grid-cols-[1.3fr_2fr]">
        <div>
          <img src="/logos/stacked-ivory.svg" alt={school.name} loading="lazy" width={190} height={199} className="w-44" />
          <address className="mt-8 max-w-xs text-sm not-italic leading-relaxed">{school.address}</address>
          <div className="mt-4 flex flex-col items-start text-sm">
            {school.phones.map((p) => <a key={p} href={tel(p)} className="py-1.5 hover:underline">{p}</a>)}
            <a href={`mailto:${school.email}`} className="py-1.5 hover:underline">{school.email}</a>
          </div>
          {socialLinks.length > 0 && <ul className="mt-4 flex gap-5 text-sm">{socialLinks.map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="noreferrer">{s.label}</a></li>)}</ul>}
        </div>
        <div className="grid grid-cols-2 gap-10 md:grid-cols-3">
          {cols.map((c) => (
            <nav key={c.h} aria-label={c.h}>
              <p className="eyebrow mb-5 text-white">{c.h}</p>
              <ul>{c.l.map(([to, label]) => <li key={to}><Link to={to} className="block py-2 text-sm hover:underline">{label}</Link></li>)}</ul>
            </nav>
          ))}
        </div>
      </div>
      <div className="wrap flex flex-wrap justify-between gap-3 border-t border-white/10 py-6 text-xs">
        <p>© {new Date().getFullYear()} {school.name}. {school.society}.</p>
        <p className="tracking-[0.2em]">{school.motto}</p>
      </div>
    </footer>
  );
}
