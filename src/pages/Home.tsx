import Hero from '../sections/home/Hero';
import { Photo, Reveal, Title } from '../components/animations';
import { Campus, CTA, Food, Houses, Journey, More, Pathways, Sel, Sports, Stats, Steps, TransportBand } from '../sections/shared';
import { gallery, img, principles, school } from '../lib/content';

export default function Home() {
  return (
    <>
      <Hero />
      <section className="sec bg-ivory">
        <div className="wrap">
          <p className="eyebrow mb-6">Our philosophy</p>
          <Title text="Learning that feels right." className="display italic" />
          <ol className="mt-16">
            {principles.map((p, i) => (
              <li key={p.t} className="border-t border-navy/30 py-8" style={{ paddingLeft: `${i * 8}%` }}>
                <Reveal className="grid gap-3 md:grid-cols-2"><h3 className="h2">{p.t}.</h3><p className="lead self-end">{p.d}</p></Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="sec bg-white">
        <div className="wrap grid items-center gap-12 lg:grid-cols-12">
          <Photo src={img('campus')} alt="Illustration of a school campus" className="aspect-[4/5] lg:col-span-5" />
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="eyebrow mb-4">Introducing Oak Lyceum</p>
            <Title text="A place where every child's strengths can grow." />
            <Reveal><p className="lead mt-8">{school.name} in Velimela is a progressive international school under the {school.society}. It is built around academic excellence, emotional security, independent thinking, strong values and holistic development.</p>
              <div className="mt-8"><More to="/about">About the school</More></div></Reveal>
          </div>
        </div>
      </section>
      <Journey />
      <Pathways />
      <Campus />
      <Sports />
      <Sel />
      <Houses />
      <Food />
      <TransportBand />
      <Stats />
      <section className="sec bg-ivory">
        <div className="wrap grid gap-14 lg:grid-cols-2">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <p className="eyebrow mb-4">Admissions</p>
            <Title text="Five calm steps to joining us." />
            <p className="lead mt-6">Nursery to Grade 10, starting from age 3.</p>
            <div className="mt-8"><More to="/admissions" solid>Admission details</More></div>
          </div>
          <Steps />
        </div>
      </section>
      <section className="sec bg-white">
        <div className="wrap">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6"><Title text="Life, in frames." /><More to="/gallery">Open the gallery</More></div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-12 md:gap-5">
            {[gallery[9], gallery[2], gallery[13], gallery[4], gallery[7]].map((g, i) => (
              <Photo key={g.src} src={g.src} alt={`Illustration: ${g.title}`} className={['col-span-2 aspect-[16/10] md:col-span-7', 'aspect-square md:col-span-5 md:aspect-auto', 'aspect-square md:col-span-4', 'aspect-square md:col-span-4', 'aspect-square md:col-span-4'][i]} />
            ))}
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}
