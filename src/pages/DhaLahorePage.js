import CtaBanner from '../components/CtaBanner';
import { prefillEnquiry } from '../components/Contact';
import ProjectHero from '../components/projects/ProjectHero';
import ProjectImage from '../components/projects/ProjectImage';
import { ProjectInfo, ProjectOverview } from '../components/projects/ProjectSections';
import { Container, Eyebrow, Reveal, motionTokens } from '../components/ui';
import { dha, dhaPhases } from '../data/dha';

const info = (label) => dha.info.find((item) => item.label === label);

// How each kind of phase image is framed: photographs fill the frame; plans and the concept
// visual are shown whole so nothing is cropped away
const phaseFit = { photo: 'cover', plan: 'plan', concept: 'cover' };

// One phase group: image and text side by side, alternating sides down the page
function PhaseRow({ phase, index }) {
  const imageFirst = index % 2 === 0;
  return (
    <Reveal
      as="article"
      className="group grid overflow-hidden rounded-[6px] border border-charcoal/10 bg-ivory shadow-[0_30px_60px_-48px_rgba(36,35,33,0.5)] lg:grid-cols-12"
    >
      <figure className={`relative overflow-hidden lg:col-span-6 ${imageFirst ? '' : 'lg:order-2'}`}>
        <ProjectImage
          src={phase.image}
          alt={phase.caption || phase.title}
          fit={phaseFit[phase.imageKind] || 'cover'}
          className="aspect-[16/10] h-full lg:aspect-auto lg:min-h-[420px]"
          imgClassName="transition-transform duration-[1.6s] ease-out group-hover:scale-[1.04]"
        />
        {phase.caption && (
          <figcaption className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 sm:bottom-4 sm:left-4 sm:right-auto">
            <span className="bg-ink/85 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-ivory backdrop-blur-sm">
              {phase.caption}
            </span>
            <span className="bg-ivory/90 px-2 py-1.5 text-[9px] font-medium uppercase tracking-[0.14em] text-charcoal/70">
              {phase.credit}
            </span>
          </figcaption>
        )}
      </figure>
      <div className={`relative flex flex-col justify-center p-7 sm:p-10 lg:col-span-6 lg:p-14 ${imageFirst ? '' : 'lg:order-1'}`}>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-6 top-4 select-none text-[88px] font-extrabold leading-none text-charcoal/[0.04] lg:text-[120px]"
        >
          {String(index + 1).padStart(2, '0')}
        </span>
        <div className="flex items-center gap-4">
          <span className="text-[13px] font-semibold tracking-[0.12em] text-[#8C7550]">
            {String(index + 1).padStart(2, '0')}
          </span>
          <span className="h-px w-10 bg-accent transition-all duration-500 group-hover:w-16" aria-hidden="true" />
          <span className="text-[11px] font-semibold uppercase tracking-label text-taupe">{phase.label}</span>
        </div>
        <h3 className="mt-6 text-[24px] font-bold uppercase leading-tight tracking-[0.01em] text-charcoal sm:text-[28px]">
          {phase.title}
        </h3>
        <p className="mt-5 text-[15px] leading-relaxed text-charcoal/70 sm:text-[16px]">{phase.description}</p>
      </div>
    </Reveal>
  );
}

/*
  DHA Lahore (/projects/dha-lahore): its own page, with every phase group described directly here.
  Phases intentionally have no "Learn More" links. Content and images: src/data/dha.js
*/
function DhaLahorePage() {
  return (
    <div className="font-display">
      <ProjectHero
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Projects', to: '/projects' }, { label: dha.name }]}
        eyebrow={dha.tagline}
        title={dha.name}
        image={dha.heroImage}
        imageAlt={dha.heroImageAlt}
        imageIsLogo={dha.heroImageIsLogo}
        facts={[info('Management / Authority'), info('Total Area'), info('Development')]}
        badge={info('Location')}
        links={[
          { label: 'Project Overview', href: '#overview' },
          { label: 'Explore Phases', href: '#phases' },
        ]}
      />

      <ProjectOverview paragraphs={[dha.overview]} />
      <ProjectInfo items={dha.info} name={dha.name} />

      {/* Phases, each described in full on this page */}
      <section id="phases" className="bg-ivory py-20 lg:py-28">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <Reveal y={16}>
              <Eyebrow className="font-semibold text-[#8C7550]">DHA Lahore Phases</Eyebrow>
            </Reveal>
            <Reveal delay={motionTokens.stagger}>
              <h2 className="heading-section mt-5">Explore DHA Lahore Phases</h2>
            </Reveal>
            <Reveal delay={motionTokens.stagger * 2}>
              <p className="mt-5 text-[15px] leading-relaxed text-charcoal/70">
                Discover the different phases of DHA Lahore and explore their residential and commercial
                property opportunities.
              </p>
            </Reveal>
          </div>

          <div className="mt-14 space-y-6 lg:mt-20 lg:space-y-8">
            {dhaPhases.map((phase, index) => (
              <PhaseRow key={phase.id} phase={phase} index={index} />
            ))}
          </div>
        </Container>
      </section>

      <CtaBanner
        eyebrow="DHA Lahore"
        title="Explore Property Opportunities in DHA Lahore"
        text="Looking for residential or commercial property in DHA Lahore? Connect with Numair Associates for professional guidance and assistance."
        buttonLabel="Contact Our Team"
        onClick={() =>
          prefillEnquiry({
            interest: 'Buying a plot or property',
            message: 'I am interested in property opportunities in DHA Lahore.',
          })
        }
      />
    </div>
  );
}

export default DhaLahorePage;
