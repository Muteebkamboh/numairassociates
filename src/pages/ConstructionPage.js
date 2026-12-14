import { motion } from 'framer-motion';
import ProjectImage from '../components/projects/ProjectImage';
import { PageBanner } from '../components/projects/ProjectSections';
import StartConversation from '../components/StartConversation';
import Icon from '../components/icons';
import { Container, Eyebrow, Reveal, ease, motionTokens } from '../components/ui';
import {
  constructionImages,
  constructionIntro,
  constructionStages,
  qualityConsiderations,
} from '../data/construction';

// A faint drafting grid, used behind the dark stages section for an architectural feel
const blueprintGrid =
  'bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:48px_48px]';

function SectionLabel({ children, tone = 'light' }) {
  return (
    <div className="flex items-center gap-4">
      <span className={`h-px w-10 ${tone === 'dark' ? 'bg-gold' : 'bg-accent'}`} aria-hidden="true" />
      <Eyebrow className={tone === 'dark' ? 'text-gold' : 'font-semibold text-[#8C7550]'}>{children}</Eyebrow>
    </div>
  );
}

/*
  Construction & Development (/construction): an educational guide to how well-planned
  developments come together. Structured, architectural layout: a photo banner, an introduction
  beside a framed photograph, the six stages on a drafting grid, what to look for, and a contact
  panel. Content: src/data/construction.js.
*/
function ConstructionPage() {
  return (
    <div className="font-display">
      <PageBanner
        image={constructionImages.banner}
        imagePosition={constructionImages.bannerPosition}
        title="Construction & Development"
        subtitle="Understanding the process behind well-planned properties and modern developments."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Construction' }]}
      />

      {/* Overview: the text beside the construction photograph, laid out like a project page's
          Project Overview */}
      <section aria-labelledby="construction-intro-heading" className="bg-ivory py-20 lg:py-28">
        <Container className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div>
            <Reveal y={16}>
              <SectionLabel>A Buyer’s Guide</SectionLabel>
            </Reveal>
            <Reveal delay={motionTokens.stagger}>
              <h2 id="construction-intro-heading" className="heading-section mt-6 uppercase sm:text-[32px] lg:text-[36px]">
                How Well-Planned Developments Take Shape
              </h2>
            </Reveal>
            {constructionIntro.map((paragraph, index) => (
              <Reveal key={paragraph.slice(0, 24)} delay={motionTokens.stagger * (2 + index)}>
                <p className="mt-6 text-[15px] leading-relaxed text-charcoal/70 sm:text-[16px]">{paragraph}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1} className="lg:pl-4">
            <ProjectImage
              src={constructionImages.intro}
              alt={constructionImages.introAlt}
              position={constructionImages.introPosition}
              className="aspect-[16/11] rounded-xl shadow-[0_30px_60px_-40px_rgba(36,35,33,0.55)]"
            />
          </Reveal>
        </Container>
      </section>

      {/* The six stages */}
      <section aria-labelledby="construction-stages-heading" className="relative isolate overflow-hidden bg-ink py-20 text-ink-text lg:py-28">
        <div aria-hidden="true" className={`absolute inset-0 -z-10 ${blueprintGrid} [mask-image:linear-gradient(to_bottom,black,transparent_85%)]`} />
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <Reveal y={16}>
                <SectionLabel tone="dark">The Development Process</SectionLabel>
              </Reveal>
              <Reveal delay={motionTokens.stagger}>
                <h2 id="construction-stages-heading" className="heading-section mt-6 uppercase text-ink-text sm:text-[32px] lg:text-[36px]">
                  Six Stages of Construction
                </h2>
              </Reveal>
              <Reveal delay={motionTokens.stagger * 2}>
                <p className="mt-6 text-[15px] leading-relaxed text-ink-muted">
                  While every project is different, most developments move through these stages in
                  turn. Knowing them makes it easier to understand where a project stands.
                </p>
              </Reveal>
            </div>
          </div>

          <ol className="relative lg:col-span-8">
            {/* Vertical guide line that draws in as the list appears */}
            <motion.span
              aria-hidden="true"
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, margin: '0px 0px -20% 0px' }}
              transition={{ duration: 1.6, ease }}
              className="absolute bottom-6 left-[23px] top-6 w-px origin-top bg-gold/40"
            />
            {constructionStages.map((stage, index) => (
              <Reveal as="li" key={stage.title} delay={index * 0.06} y={20} className="relative flex gap-6 sm:gap-8">
                <span className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold/60 bg-ink text-[13px] font-semibold tracking-[0.08em] text-gold">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div
                  className={`flex-1 pt-2.5 ${
                    index < constructionStages.length - 1 ? 'mb-10 border-b border-white/10 pb-10' : ''
                  }`}
                >
                  <h3 className="text-[18px] font-semibold uppercase tracking-[0.04em] text-ink-text sm:text-[20px]">
                    {stage.title}
                  </h3>
                  <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-ink-muted">{stage.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      {/* What to look for */}
      <section aria-labelledby="construction-quality-heading" className="bg-paper py-20 lg:py-28">
        <Container>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="lg:col-span-6">
              <Reveal y={16}>
                <SectionLabel>What to Look For</SectionLabel>
              </Reveal>
              <Reveal delay={motionTokens.stagger}>
                <h2 id="construction-quality-heading" className="heading-section mt-6 uppercase sm:text-[32px] lg:text-[36px]">
                  Quality Considerations
                </h2>
              </Reveal>
            </div>
            <Reveal delay={motionTokens.stagger * 2} className="lg:col-span-5 lg:col-start-8">
              <p className="text-[15px] leading-relaxed text-charcoal/70">
                When you assess a development, these are the qualities worth looking at closely.
                Together they give a clearer picture than any single feature on its own.
              </p>
            </Reveal>
          </div>

          <ul className="mt-12 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {qualityConsiderations.map((item, index) => (
              <Reveal as="li" key={item.title} delay={(index % 3) * motionTokens.stagger} y={20} className="group bg-paper p-7 transition-colors duration-300 hover:bg-ivory sm:p-8">
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-accent/50 text-[#8C7550] transition-colors duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-ivory">
                  <Icon name={item.icon} className="h-5 w-5" />
                </span>
                <h3 className="mt-6 text-[16px] font-semibold uppercase tracking-[0.04em] text-charcoal">{item.title}</h3>
                <p className="mt-3 text-[14.5px] leading-relaxed text-charcoal/70">{item.text}</p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <StartConversation
        id="construction-contact"
        eyebrow="Speak With Our Team"
        title="Looking for the Right Property Opportunity?"
        text="Connect with Numair Associates for professional guidance on residential and commercial opportunities that match your goals."
        className="bg-paper pb-20 lg:pb-28"
      />
    </div>
  );
}

export default ConstructionPage;
