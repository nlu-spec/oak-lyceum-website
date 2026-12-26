import { Photo, Reveal, Title } from '../components/animations';
import { Campus, CTA, Houses, Journey, More, PageHero, Pathways, Sel, Sports, Stats, Steps } from '../sections/shared';
import { AdmissionForm } from '../components/forms';
import { approach, documents, food, img, institutions, principles, school, sproutsUses, stages, transport } from '../lib/content';

export function About() {
  const themes = [
    ['Vision and learning approach', 'Clarity comes first. Ideas are explained simply, practised with purpose and built on strong foundations.'],
    ['Academic excellence', 'Strong foundations in the early grades lead to CBSE or Cambridge pathways from Grade 6.'],
    ['Student confidence', 'Individual attention helps each child ask, try and speak with assurance.'],
    ['Emotional well-being', 'Emotional security is treated as the ground on which learning happens.'],
    ['Ethical values', 'Values and ethics are part of daily school life, in keeping with the motto.'],
    ['Leadership development', 'School houses, activities and life-skills sessions give students room to lead.'],
    ['Individual potential', 'Every child has unique strengths and deserves an environment where they can develop.'],
    ['Parent–school partnership', 'Families and the school work together on each child’s progress.'],
  ];
  return (<>
    <PageHero eyebrow="About Oak Lyceum" title="Clear minds. Kind hearts." intro="A progressive international school in Velimela, built around learning that feels right." image="library" />
    <section className="sec bg-ivory"><div className="wrap">
      <Title text="“Learning that feels right.”" className="display italic max-w-[12ch]" />
      <div className="mt-14 grid gap-10 md:grid-cols-3">{principles.map((p) => <Reveal key={p.t} className="border-t border-navy pt-5"><h3 className="h3">{p.t}</h3><p className="mt-3">{p.d}</p></Reveal>)}</div>
    </div></section>
    <section className="sec"><div className="wrap grid gap-14 lg:grid-cols-[1fr_1.3fr]">
      <div className="lg:sticky lg:top-32 lg:self-start"><Title text="What we hold to." />
        <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm">{approach.map((a) => <li key={a} className="border-b border-terra pb-1">{a}</li>)}</ul></div>
      <div>{themes.map(([t, d]) => <Reveal key={t} className="border-t border-navy/25 py-8"><h3 className="h3">{t}</h3><p className="lead mt-2">{d}</p></Reveal>)}</div>
    </div></section>
    <section className="sec bg-navy text-white"><div className="wrap">
      <p className="eyebrow mb-4 text-ivory">{school.society}</p><Title text="Our family of institutions." />
      <ol className="mt-12">{institutions.map((n, i) => <li key={n} className="flex gap-8 border-t border-white/20 py-8"><span className="text-sm">0{i + 1}</span><span className="h3">{n}</span></li>)}</ol>
    </div></section>
    <CTA />
  </>);
}

export function Academics() {
  return (<>
    <PageHero eyebrow="Academics" title="Foundations first, then horizons." intro="An integrated foundation up to Grade 5, followed by a CBSE or Cambridge pathway from Grades 6 to 10." image="classroom" />
    <Journey />
    {stages.map((s, i) => (
      <section key={s.id} id={s.id} className={`sec scroll-mt-10 ${i % 2 ? 'bg-ivory' : ''}`}>
        <div className="wrap grid items-center gap-12 lg:grid-cols-2">
          <Photo src={img(s.image)} alt={`Illustration for ${s.name}`} className={`aspect-[5/4] ${i % 2 ? 'lg:order-2' : ''}`} />
          <div><p className="eyebrow mb-3">{s.range}</p><Title text={s.name} />
            <p className="h3 mt-4 italic">{s.line}</p>
            <ul className="mt-6 grid gap-x-6 sm:grid-cols-2">{s.focus.map((f) => <li key={f} className="border-b border-navy/20 py-3 text-sm">{f}</li>)}</ul></div>
        </div>
      </section>
    ))}
    <Pathways />
    <CTA />
  </>);
}

export function Admissions() {
  const facts = [['Starting grade', 'Nursery'], ['Starting age', '3 years'], ['Highest grade', 'Grade 10'], ['Applications', 'Year-round, as stated by the school'], ['Best time to apply', '3–4 months before the academic year'], ['Processing', 'Typically 7 working days after documents'], ['Interaction', 'Short and age-appropriate']];
  return (<>
    <PageHero eyebrow="Admissions" title="Your Child's Next Chapter Begins Here." intro="Admissions are offered from Nursery to Grade 10." image="sprouts" />
    <section className="sec bg-ivory"><div className="wrap grid gap-14 lg:grid-cols-2">
      <div className="lg:sticky lg:top-32 lg:self-start"><Title text="How admission works." />
        <dl className="mt-8">{facts.map(([a, b]) => <div key={a} className="flex justify-between gap-6 border-b border-navy/25 py-3"><dt className="eyebrow">{a}</dt><dd className="text-right text-sm">{b}</dd></div>)}</dl></div>
      <Steps />
    </div></section>
    <section id="documents" className="sec"><div className="wrap grid gap-12 lg:grid-cols-2">
      <Title text="Documents to bring." />
      <ol>{documents.map((d, i) => <li key={d} className="flex gap-6 border-t border-navy/25 py-4"><span className="font-serif text-2xl text-terra-deep">{i + 1}</span><span>{d}</span></li>)}</ol>
    </div></section>
    <section id="enquire" className="sec scroll-mt-10 bg-ivory"><div className="wrap max-w-4xl"><Title text="Admission enquiry." /><p className="lead mb-12 mt-4">Fields marked * are required.</p><AdmissionForm /></div></section>
  </>);
}

export function OurSchool() {
  return (<>
    <PageHero eyebrow="Our School" title="A Campus That Inspires Curious Minds." intro="Spaces for study, science, art, performance and play." image="campus" />
    <Campus />
    <section className="sec bg-ivory"><div className="wrap grid items-center gap-12 lg:grid-cols-2">
      <Photo src={img('sprouts')} alt="Illustration of a storytelling stage" className="aspect-[4/3]" />
      <div><Title text="Oak Sprouts Corner." /><p className="lead mt-5">A dedicated space where young children step into stories.</p>
        <ul className="mt-6">{sproutsUses.map((u) => <li key={u} className="h3 border-b border-navy/25 py-3 italic">{u}</li>)}</ul></div>
    </div></section>
    <Houses />
    <Sports />
    <Sel />
    <Stats />
    <CTA />
  </>);
}

export function FoodPage() {
  return (<>
    <PageHero eyebrow="Food and Dining" title="Wholesome Food for Growing Minds." intro="Vegetarian meals, freshly prepared in our on-campus kitchen." image="food" />
    {food.map((f, i) => (
      <section key={f.t} className={i % 2 ? 'bg-ivory' : ''}><div className="wrap grid gap-6 py-16 md:grid-cols-[auto_1fr_1fr] md:items-baseline md:gap-14">
        <span className="font-serif text-6xl text-terra-deep">0{i + 1}</span><Title text={f.t} className="h2" /><p className="lead">{f.d}</p></div></section>
    ))}
    <section className="bg-navy text-white"><Photo src={img('kitchen')} alt="Illustration of a clean school kitchen" className="h-[60vh]" />
      <div className="wrap sec"><Title text="Balance on every plate." /><p className="lead mt-6">Weekly menus bring together grains, vegetables and protein. For allergies or dietary needs, please speak to the school directly.</p><div className="mt-8"><More to="/contact">Ask about meals</More></div></div></section>
  </>);
}

export function TransportPage() {
  return (<>
    <PageHero eyebrow="Transportation" title="Safe, Comfortable Rides to School." intro="Transport covers major nearby areas. Routes are shared before the academic session starts." image="bus" />
    <section className="sec bg-ivory"><div className="wrap"><Title text="Safety, piece by piece." />
      <ol className="mt-12 grid gap-x-10 md:grid-cols-2 lg:grid-cols-3">{transport.map((t, i) => <li key={t} className="border-t border-navy py-7"><Reveal><span className="text-xs">{String(i + 1).padStart(2, '0')}</span><h3 className="h3 mt-3">{t}</h3></Reveal></li>)}</ol>
    </div></section>
    <section className="sec bg-navy text-white"><div className="wrap"><Title text="Is your area covered?" /><p className="lead mt-5">Call the school for current routes, timings and fees.</p><div className="mt-8 flex flex-wrap gap-4"><More to="/contact" solid>Contact the school</More></div></div></section>
  </>);
}
