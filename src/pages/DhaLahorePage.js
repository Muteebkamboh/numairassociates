import CtaBanner from '../components/CtaBanner';
import { prefillEnquiry } from '../components/Contact';
import ProjectImage from '../components/projects/ProjectImage';
import {
  DarkSectionHeader,
  OutlineButton,
  PageBanner,
  ProjectDetails,
  ProjectOverview,
} from '../components/projects/ProjectSections';
import { Container, Reveal } from '../components/ui';
import { dha, dhaPhases, phaseImageFit } from '../data/dha';

const enquire = () =>
  prefillEnquiry({
    interest: 'Buying a plot or property',
    message: 'I am interested in property opportunities in DHA Lahore.',
  });

// One phase group: image and text side by side, alternating sides on desktop
function PhaseRow({ phase, index }) {
  const imageFirst = index % 2 === 0;
  return (
    <Reveal
      as="article"
      className="grid overflow-hidden rounded-xl border border-white/10 bg-white/[0.03] lg:grid-cols-2"
    >
      <figure className={`relative ${imageFirst ? '' : 'lg:order-2'}`}>
        <ProjectImage
          src={phase.image}
          alt={phase.caption || phase.title}
          fit={phaseImageFit[phase.imageKind] || 'cover'}
          className="aspect-[16/10] h-full lg:aspect-auto lg:min-h-[340px]"
        />
        {phase.caption && (
          <figcaption className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center gap-2 sm:bottom-4 sm:left-4">
            <span className="rounded-full border border-gold/60 bg-ink/75 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-gold backdrop-blur-sm">
              {phase.caption}
            </span>
            <span className="rounded-full bg-ivory/90 px-2.5 py-1 text-[9px] font-medium uppercase tracking-[0.14em] text-charcoal/70">
              {phase.credit}
            </span>
          </figcaption>
        )}
      </figure>
      <div className={`flex flex-col justify-center p-7 sm:p-10 lg:p-12 ${imageFirst ? '' : 'lg:order-1'}`}>
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold">{phase.label}</p>
        <h3 className="mt-3 text-[20px] font-bold uppercase leading-tight tracking-[0.01em] text-ivory sm:text-[24px]">
          {phase.title}
        </h3>
        <p className="mt-4 text-[15px] leading-[1.8] text-ivory/60">{phase.description}</p>
      </div>
    </Reveal>
  );
}

/*
  DHA Lahore (/projects/dha-lahore), in the same layout as the other project pages:
  banner → overview → details → the seven phase groups → enquiry banner.
  Each phase has an id so the DHA Lahore cards on the Projects page link straight to it.
  Content and images: src/data/dha.js
*/
function DhaLahorePage() {
  return (
    <div className="font-display">
      <PageBanner
        image={dha.bannerImage}
        badge="Defence Housing Authority"
        title={dha.name}
        subtitle={dha.tagline}
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Projects', to: '/projects' }, { label: dha.name }]}
      />

      <ProjectOverview
        title={dha.name}
        paragraphs={[dha.overview]}
        enquire={enquire}
        aside={
          // The client's DHA Lahore logo artwork, shown whole
          <ProjectImage
            src={dha.heroImage}
            alt={dha.heroImageAlt}
            fit="contain"
            className="aspect-[16/11] rounded-xl border border-charcoal/10 shadow-[0_30px_60px_-40px_rgba(36,35,33,0.45)]"
          />
        }
      />

      <ProjectDetails
        items={dha.info}
        title="Phases of DHA Lahore"
        paragraphs={[
          'Discover the different phases of DHA Lahore and explore their residential and commercial property opportunities.',
        ]}
        actions={
          <>
            <OutlineButton to="/projects/dha-lahore#phases">Explore Phases</OutlineButton>
            <OutlineButton to="/#contact" onClick={enquire}>
              Enquire Now
            </OutlineButton>
          </>
        }
      />

      <section id="phases" className="scroll-mt-20 bg-ink py-20 lg:py-28">
        <Container>
          <DarkSectionHeader tag="DHA Lahore Phases" title="Explore DHA Lahore Phases" />
          <div className="mt-12 space-y-6 lg:mt-14">
            {dhaPhases.map((phase, index) => (
              <div key={phase.id} id={phase.id} className="scroll-mt-24">
                <PhaseRow phase={phase} index={index} />
              </div>
            ))}
          </div>
        </Container>
      </section>

      <CtaBanner
        eyebrow="DHA Lahore"
        title="Explore Property Opportunities in DHA Lahore"
        text="Looking for residential or commercial property in DHA Lahore? Connect with Numair Associates for professional guidance and assistance."
        buttonLabel="Contact Our Team"
        onClick={enquire}
      />
    </div>
  );
}

export default DhaLahorePage;
