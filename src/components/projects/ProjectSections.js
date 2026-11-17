import { motion } from 'framer-motion';
import { directionsUrl, mapEmbedUrl, mapSearchUrl } from '../../data/projects';
import Icon from '../icons';
import { ArrowIcon, Container, Eyebrow, Reveal, RevealImage, ease, motionTokens, revealViewport } from '../ui';
import ProjectCard from './ProjectCard';
import ProjectImage from './ProjectImage';

// Small gold-ruled label above section headings
function SectionLabel({ children, tone = 'light' }) {
  return (
    <div className="flex items-center gap-4">
      <span className={`h-px w-10 ${tone === 'dark' ? 'bg-gold' : 'bg-accent'}`} aria-hidden="true" />
      <Eyebrow className={`font-semibold ${tone === 'dark' ? 'text-gold' : 'text-[#8C7550]'}`}>{children}</Eyebrow>
    </div>
  );
}

/*
  Project Overview: the complete supplied overview beside the project photograph.
  Text on the left and photograph on the right on desktop; stacked on phones.
  Without a photograph (e.g. DHA Lahore) the text spans a comfortable single column.
*/
export function ProjectOverview({ paragraphs, image }) {
  return (
    <section id="overview" className="bg-ivory py-20 lg:py-32">
      <Container className={`grid gap-14 lg:items-center lg:gap-16 ${image ? 'lg:grid-cols-12' : ''}`}>
        <div className={image ? 'lg:col-span-6' : 'max-w-3xl'}>
          <Reveal y={16}>
            <SectionLabel>Overview</SectionLabel>
          </Reveal>
          <Reveal delay={motionTokens.stagger}>
            <h2 className="heading-section mt-6">Project Overview</h2>
          </Reveal>
          <div className="mt-8 space-y-6 border-l-2 border-accent/40 pl-6 sm:pl-8">
            {paragraphs.map((paragraph, index) => (
              <Reveal key={paragraph.slice(0, 32)} delay={0.15 + index * motionTokens.stagger}>
                <p
                  className={
                    index === 0
                      ? 'text-[17px] font-medium leading-relaxed text-charcoal/85 sm:text-[18px]'
                      : 'text-[15px] leading-relaxed text-charcoal/70 sm:text-[16px]'
                  }
                >
                  {paragraph}
                </p>
              </Reveal>
            ))}
          </div>
        </div>

        {image && (
          <div className="relative lg:col-span-6">
            <span aria-hidden="true" className="absolute -left-4 -top-4 h-24 w-24 border-l-2 border-t-2 border-gold sm:-left-6 sm:-top-6" />
            <span aria-hidden="true" className="absolute -bottom-4 -right-4 h-24 w-24 border-b-2 border-r-2 border-gold sm:-bottom-6 sm:-right-6" />
            <RevealImage
              src={image.src}
              alt={image.alt}
              className="aspect-[4/3] lg:aspect-[5/4]"
              imgClassName="transition-transform duration-[1.6s] ease-out hover:scale-[1.04]"
            />
            {image.credit && (
              <p className="mt-3 text-right text-[10px] font-medium uppercase tracking-[0.14em] text-taupe">{image.credit}</p>
            )}
          </div>
        )}
      </Container>
    </section>
  );
}

// Icon for each kind of project fact
const infoIcons = {
  Developer: 'briefcase',
  'Total Area': 'plot',
  'Total Land Area': 'plot',
  'Master Planner': 'compass',
  'Project Category': 'layers',
  'Project Type': 'building',
  Location: 'pin',
  'Approval / NOC': 'seal',
  'Payment Plan': 'calendar',
  'Commercial Units': 'store',
  'Residential Units': 'home',
  'Management / Authority': 'seal',
  Development: 'layers',
};

/*
  Project Information: a specification panel listing only the facts supplied for this project.
  Each fact is a tile with an icon, a small gold label and a clear value.
*/
export function ProjectInfo({ items, name }) {
  return (
    <section className="bg-paper py-20 lg:py-28">
      <Container>
        <Reveal className="overflow-hidden rounded-[6px] border border-charcoal/10 bg-ivory shadow-[0_40px_80px_-56px_rgba(36,35,33,0.55)]">
          {/* Header strip */}
          <div className="relative flex flex-col gap-4 bg-charcoal px-6 py-9 text-ivory sm:flex-row sm:items-end sm:justify-between sm:px-10 lg:px-12">
            <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-gold via-gold/40 to-transparent" />
            <div>
              <SectionLabel tone="dark">Key Facts</SectionLabel>
              <h2 className="heading-section mt-5 text-ivory">Project Information</h2>
            </div>
            {name && <p className="text-[11px] font-semibold uppercase tracking-label text-ivory/50">{name}</p>}
          </div>

          {/* Fact tiles */}
          <dl className="grid gap-px bg-charcoal/[0.07] sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={revealViewport}
                transition={{ duration: 0.7, delay: (index % 3) * motionTokens.stagger, ease }}
                className="group flex gap-5 bg-ivory px-6 py-7 transition-colors duration-500 hover:bg-white sm:px-8 sm:py-8"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-accent/50 text-[#8C7550] transition-colors duration-500 group-hover:border-charcoal group-hover:bg-charcoal group-hover:text-gold">
                  <Icon name={infoIcons[item.label] || 'seal'} className="h-[18px] w-[18px]" />
                </span>
                <div className="min-w-0">
                  <dt className="text-[10px] font-semibold uppercase tracking-label text-[#8C7550]">{item.label}</dt>
                  <dd className="mt-2 text-[15px] font-semibold leading-snug text-charcoal">{item.value}</dd>
                </div>
              </motion.div>
            ))}
            {/* Fill the last row so the tiles always form a clean rectangle */}
            {Array.from({ length: (3 - (items.length % 3)) % 3 }).map((_, index) => (
              <div key={`fill-${index}`} aria-hidden="true" className="hidden bg-ivory lg:block" />
            ))}
            {items.length % 2 === 1 && <div aria-hidden="true" className="hidden bg-ivory sm:block lg:hidden" />}
          </dl>
        </Reveal>
      </Container>
    </section>
  );
}

/*
  Project Location: address and connectivity details on a dark panel beside a live Google Map
  of the supplied address (or the project's own map image when one is added in the data).
*/
export function ProjectLocation({ project }) {
  return (
    <section id="location" className="bg-ivory py-20 lg:py-28">
      <Container>
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal y={16}>
              <SectionLabel>Location</SectionLabel>
            </Reveal>
            <Reveal delay={motionTokens.stagger}>
              <h2 className="heading-section mt-6">Project Location</h2>
            </Reveal>
          </div>
        </div>

        <Reveal
          delay={0.15}
          className="mt-10 grid overflow-hidden rounded-[6px] border border-charcoal/10 shadow-[0_40px_80px_-56px_rgba(36,35,33,0.55)] lg:grid-cols-12"
        >
          {/* Details */}
          <div className="relative bg-charcoal p-7 text-ivory sm:p-10 lg:col-span-5 lg:p-12">
            <div aria-hidden="true" className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-gold/10 blur-[80px]" />
            <div className="relative flex items-start gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gold text-ink">
                <Icon name="pin" className="h-5 w-5" />
              </span>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-label text-gold">Address</p>
                <p className="mt-2 text-[18px] font-semibold leading-snug sm:text-[20px]">{project.location}</p>
              </div>
            </div>

            {project.locationNote && (
              <p className="relative mt-7 text-[14px] leading-relaxed text-ivory/70 sm:text-[15px]">{project.locationNote}</p>
            )}

            {project.locationAdvantages && (
              <div className="relative mt-8 border-t border-white/10 pt-7">
                <p className="text-[10px] font-semibold uppercase tracking-label text-gold">Key Location Advantages</p>
                <ul className="mt-4 space-y-3">
                  {project.locationAdvantages.map((item) => (
                    <li key={item} className="flex gap-3 text-[13px] leading-relaxed text-ivory/80 sm:text-[14px]">
                      <svg className="mt-1 h-4 w-4 shrink-0 text-gold" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                        <path d="m5 12 4.5 4.5L19 7" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {project.mapQuery && (
              <div className="relative mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href={directionsUrl(project.mapQuery)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-center gap-4 rounded-[2px] bg-gold px-7 py-4 text-[12px] font-semibold uppercase tracking-[0.18em] text-ink transition-colors duration-300 hover:bg-gold-light"
                >
                  Get Directions
                  <ArrowIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  <span className="sr-only">(opens Google Maps in a new tab)</span>
                </a>
                <a
                  href={mapSearchUrl(project.mapQuery)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-2 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-ivory/70 underline-offset-4 transition-colors duration-300 hover:text-gold hover:underline"
                >
                  View Larger Map
                  <span className="sr-only">(opens Google Maps in a new tab)</span>
                </a>
              </div>
            )}
          </div>

          {/* Map */}
          <div className="relative min-h-[360px] bg-[#E9E3D8] lg:col-span-7 lg:min-h-[520px]">
            {project.mapImage ? (
              <ProjectImage src={project.mapImage} alt={`Location map of ${project.name}`} className="absolute inset-0 h-full" />
            ) : (
              <iframe
                title={`Map showing the location of ${project.name}`}
                src={mapEmbedUrl(project.mapQuery)}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 h-full w-full border-0 grayscale-[35%] contrast-[1.05]"
              />
            )}
            <p className="pointer-events-none absolute bottom-4 left-4 bg-ivory/95 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-label text-charcoal shadow-sm">
              {project.shortLocation}
            </p>
          </div>
        </Reveal>
        <p className="mt-4 text-[12px] text-taupe">Map position is based on the project address.</p>
      </Container>
    </section>
  );
}

// One facility or option, with the supplied detail line where there is one
function FeatureCard({ feature, index }) {
  return (
    <Reveal
      as="li"
      delay={(index % 3) * 0.08}
      className="group relative flex h-full flex-col gap-4 overflow-hidden rounded-[4px] border border-charcoal/10 bg-ivory p-6 transition-all duration-500 hover:-translate-y-1 hover:border-charcoal/20 hover:bg-white hover:shadow-[0_24px_48px_-32px_rgba(36,35,33,0.45)] sm:p-7"
    >
      <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100" />
      <div className="flex items-center justify-between">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-sand text-[#8C7550] transition-colors duration-500 group-hover:bg-charcoal group-hover:text-gold">
          <Icon name={feature.icon} className="h-5 w-5" />
        </span>
        <span className="text-[11px] font-semibold tracking-[0.12em] text-taupe">{String(index + 1).padStart(2, '0')}</span>
      </div>
      <div>
        <h3 className="text-[15px] font-bold leading-snug text-charcoal sm:text-[16px]">{feature.label}</h3>
        {feature.detail && <p className="mt-2 text-[13px] leading-relaxed text-charcoal/60">{feature.detail}</p>}
      </div>
    </Reveal>
  );
}

/*
  What's Inside: the facilities and options named in the supplied project information, beside the
  project's "inside" photographs when there are any (otherwise the cards fill the width).
*/
export function WhatsInside({ features, visuals = [], name }) {
  const hasVisuals = visuals.length > 0;
  return (
    <section className="bg-paper py-20 lg:py-28">
      <Container>
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal y={16}>
              <SectionLabel>Facilities & Opportunities</SectionLabel>
            </Reveal>
            <Reveal delay={motionTokens.stagger}>
              <h2 className="heading-section mt-6">What&rsquo;s Inside</h2>
            </Reveal>
          </div>
          <Reveal delay={motionTokens.stagger * 2} className="lg:col-span-4 lg:col-start-9">
            <p className="text-[15px] leading-relaxed text-charcoal/70">
              The property options and community facilities included in the project&rsquo;s plan.
            </p>
          </Reveal>
        </div>

        <div className={`mt-12 grid gap-6 lg:gap-8 ${hasVisuals ? 'lg:grid-cols-12' : ''}`}>
          {hasVisuals && (
            <div className="grid gap-4 lg:col-span-5">
              {visuals.map((visual, index) => (
                <figure key={visual.src} className="group relative overflow-hidden rounded-[4px]">
                  <RevealImage
                    src={visual.src}
                    alt={visual.alt}
                    delay={index * 0.1}
                    className="aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[460px]"
                    imgClassName="transition-transform duration-[1.6s] ease-out group-hover:scale-[1.05]"
                  />
                  <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent px-6 pb-5 pt-16">
                    <p className="text-[10px] font-semibold uppercase tracking-label text-gold">Inside</p>
                    <p className="mt-1 text-[15px] font-semibold text-ivory">{name}</p>
                    {visual.credit && <p className="mt-1 text-[10px] uppercase tracking-[0.14em] text-white/60">{visual.credit}</p>}
                  </figcaption>
                </figure>
              ))}
            </div>
          )}
          <ul className={`grid gap-3 sm:grid-cols-2 sm:gap-4 ${hasVisuals ? 'lg:col-span-7 lg:content-start' : 'lg:grid-cols-4'}`}>
            {features.map((feature, index) => (
              <FeatureCard key={feature.label} feature={feature} index={index} />
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}

/*
  Gallery: extra images such as official master plans and location maps. Rendered only when the
  project has some. Plans (`fit: 'plan'`) are shown whole, never cropped.
*/
export function ProjectGallery({ images, name }) {
  if (!images || images.length === 0) return null;
  const single = images.length === 1;
  return (
    <section className="bg-paper pb-20 lg:pb-28">
      <Container>
        <Reveal y={16}>
          <SectionLabel>Plans &amp; Gallery</SectionLabel>
        </Reveal>
        <ul className={`mt-8 grid gap-6 ${single ? '' : 'sm:grid-cols-2 lg:grid-cols-3'}`}>
          {images.map((image, index) => (
            <motion.li
              key={image.src}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={revealViewport}
              transition={{ duration: motionTokens.duration, delay: (index % 3) * motionTokens.stagger, ease }}
            >
              <figure className="overflow-hidden rounded-[6px] border border-charcoal/10 bg-ivory shadow-[0_30px_60px_-48px_rgba(36,35,33,0.5)]">
                <ProjectImage
                  src={image.src}
                  alt={image.alt || `${name} — image ${index + 1}`}
                  fit={image.fit || 'cover'}
                  className={single ? 'aspect-[4/3] max-h-[760px] w-full sm:aspect-[16/10]' : 'aspect-[4/3]'}
                />
                {(image.caption || image.credit) && (
                  <figcaption className="flex items-center justify-between gap-4 border-t border-charcoal/10 px-5 py-4">
                    <span className="text-[13px] font-semibold text-charcoal">{image.caption}</span>
                    {image.credit && (
                      <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-taupe">{image.credit}</span>
                    )}
                  </figcaption>
                )}
              </figure>
            </motion.li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

// Other projects from the portfolio (the current project is excluded by the caller)
export function RelatedProjects({ projects }) {
  return (
    <section className="border-t border-line bg-ivory py-20 lg:py-28">
      <Container>
        <div className="text-center">
          <Reveal y={16}>
            <Eyebrow className="font-semibold text-[#8C7550]">Our Portfolio</Eyebrow>
          </Reveal>
          <Reveal delay={motionTokens.stagger}>
            <h2 className="heading-section mt-5">Explore More Opportunities</h2>
          </Reveal>
        </div>
        <ul className="mt-14 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <Reveal key={project.slug} as="li" delay={index * motionTokens.stagger}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
