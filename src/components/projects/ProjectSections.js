import { motion } from 'framer-motion';
import { Link } from '../../router';
import { ArrowIcon, Container, Reveal, ease } from '../ui';
import Breadcrumb from './Breadcrumb';
import ProjectImage from './ProjectImage';

/*
  Building blocks for the Projects pages, following the reference project pages: a compact photo
  banner, an overview with a photograph, a project-details table beside "About the Project", a dark
  "What's Inside" section and a closing enquiry banner. Simple, with restrained styling.
*/

// Small tag above section headings (light or dark sections)
export function Tag({ children, tone = 'light' }) {
  return (
    <span
      className={`inline-block rounded-[4px] px-3 py-1 text-[12px] font-medium tracking-[0.02em] ${
        tone === 'dark' ? 'bg-white/10 text-ivory/90' : 'bg-sand text-charcoal'
      }`}
    >
      {children}
    </span>
  );
}

const buttonBase =
  'group inline-flex items-center justify-center gap-3 rounded-[6px] px-6 py-3 text-[11px] font-bold uppercase tracking-[0.18em] transition-colors duration-300';

// Outlined button, as on the reference pages. Internal paths use the router; http(s) links open a new tab.
export function OutlineButton({ to, onClick, children, tone = 'light' }) {
  const className = `${buttonBase} border-2 ${
    tone === 'dark'
      ? 'border-ivory/80 text-ivory hover:border-gold hover:bg-gold hover:text-ink'
      : 'border-charcoal text-charcoal hover:bg-charcoal hover:text-ivory'
  }`;
  const content = (
    <>
      {children}
      <ArrowIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
    </>
  );
  if (/^https?:/.test(to)) {
    return (
      <a href={to} target="_blank" rel="noopener noreferrer" className={className}>
        {content}
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    );
  }
  return (
    <Link to={to} onClick={onClick} className={className}>
      {content}
    </Link>
  );
}

/*
  Compact page banner: a photograph under a dark wash, with an optional small badge, the page
  title, a short line and the breadcrumb. It sits under the transparent navbar.
*/
export function PageBanner({ image, imagePosition = 'center', badge, title, subtitle, crumbs }) {
  const rise = (delay) => ({
    initial: { opacity: 0, y: 14 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay, ease },
  });
  return (
    <section className="relative isolate -mt-20 flex min-h-[360px] items-center overflow-hidden bg-ink pt-20 text-ivory sm:min-h-[400px] lg:min-h-[440px]">
      {image && (
        <motion.img
          src={image}
          alt=""
          aria-hidden="true"
          initial={{ scale: 1.06 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.8, ease }}
          style={{ objectPosition: imagePosition }}
          className="absolute inset-0 -z-20 h-full w-full object-cover"
        />
      )}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-ink/70" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-gradient-to-t from-ink/60 to-transparent" />

      <Container className="py-14 text-center lg:py-16">
        {badge && (
          <motion.p
            {...rise(0)}
            className="mx-auto mb-5 inline-block rounded-full border border-gold/60 bg-ink/30 px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-gold"
          >
            {badge}
          </motion.p>
        )}
        <motion.h1
          {...rise(0.08)}
          className="mx-auto max-w-4xl font-display text-[30px] font-bold uppercase leading-[1.12] tracking-[0.01em] text-[#F7F5EF] sm:text-[40px] lg:text-[48px]"
        >
          {title}
        </motion.h1>
        <motion.span
          aria-hidden="true"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.9, delay: 0.3, ease }}
          className="mx-auto mt-5 block h-[2px] w-14 bg-gold"
        />
        {subtitle && (
          <motion.p
            {...rise(0.18)}
            className="mx-auto mt-5 max-w-2xl text-[15px] leading-relaxed text-ivory/70 sm:text-[17px]"
          >
            {subtitle}
          </motion.p>
        )}
        {crumbs && (
          <motion.div {...rise(0.28)} className="mt-7">
            <Breadcrumb items={crumbs} tone="dark" />
          </motion.div>
        )}
      </Container>
    </section>
  );
}

/*
  Project Overview: tag, project name, the opening paragraph and an Enquire Now button, beside a
  photograph (or any `aside`, e.g. a logo panel). Stacked on phones.
*/
export function ProjectOverview({ title, paragraphs, image, aside, enquire }) {
  return (
    <section id="overview" className="scroll-mt-20 bg-paper py-20 lg:py-28">
      <Container className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div>
          <Reveal y={16}>
            <Tag>Project Overview</Tag>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="heading-section mt-5 uppercase sm:text-[32px] lg:text-[36px]">{title}</h2>
          </Reveal>
          {paragraphs.map((paragraph, index) => (
            <Reveal key={paragraph.slice(0, 32)} delay={0.14 + index * 0.06}>
              <p className="mt-6 text-[15px] leading-[1.85] text-charcoal/70 sm:text-[16px]">{paragraph}</p>
            </Reveal>
          ))}
          {enquire && (
            <Reveal delay={0.22} className="mt-8">
              <OutlineButton to="/#contact" onClick={enquire}>
                Enquire Now
              </OutlineButton>
            </Reveal>
          )}
        </div>

        <Reveal delay={0.1} className="lg:pl-4">
          {aside ||
            (image && (
              <figure>
                <ProjectImage
                  src={image.src}
                  alt={image.alt}
                  fit={image.fit || 'cover'}
                  className="aspect-[16/11] rounded-xl shadow-[0_30px_60px_-40px_rgba(36,35,33,0.55)]"
                />
                {image.credit && (
                  <figcaption className="mt-3 text-right text-[10px] font-medium uppercase tracking-[0.14em] text-taupe">
                    {image.credit}
                  </figcaption>
                )}
              </figure>
            ))}
        </Reveal>
      </Container>
    </section>
  );
}

// The supplied facts as a simple two-column table on a soft card
export function DetailsTable({ items, title = 'Project Details' }) {
  return (
    <div className="rounded-xl border border-accent/30 bg-[#FAF7F1] p-6 sm:p-9">
      <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#8C7550]">{title}</p>
      <dl className="mt-5">
        {items.map((item) => (
          <div
            key={item.label}
            className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-4 border-b border-charcoal/10 py-4 last:border-b-0 last:pb-0"
          >
            <dt className="text-[13px] text-charcoal/55">{item.label}</dt>
            <dd className="text-[14px] font-semibold leading-snug text-charcoal">{item.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

const Check = ({ className = '' }) => (
  <svg className={`h-4 w-4 shrink-0 ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path d="m5 12 4.5 4.5L19 7" />
  </svg>
);

/*
  Project details table beside "About the Project": further supplied text, an optional checklist
  (e.g. key location advantages) and action buttons.
*/
export function ProjectDetails({ items, label = 'About the Project', title, paragraphs = [], listTitle, list, actions }) {
  return (
    <section className="bg-paper pb-20 lg:pb-28">
      <Container className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
        <Reveal className="lg:col-span-5">
          <DetailsTable items={items} />
        </Reveal>
        <div className="lg:col-span-7">
          <Reveal y={16}>
            <Tag>{label}</Tag>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="heading-section mt-5 uppercase sm:text-[32px] lg:text-[36px]">{title}</h2>
          </Reveal>
          {paragraphs.map((paragraph, index) => (
            <Reveal key={paragraph.slice(0, 32)} delay={0.14 + index * 0.06}>
              <p className="mt-6 text-[15px] leading-[1.85] text-charcoal/70 sm:text-[16px]">{paragraph}</p>
            </Reveal>
          ))}
          {list && list.length > 0 && (
            <Reveal delay={0.2} className="mt-7">
              {listTitle && <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#8C7550]">{listTitle}</p>}
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {list.map((item) => (
                  <li key={item} className="flex gap-3 text-[14px] leading-relaxed text-charcoal/75">
                    <Check className="mt-1 text-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          )}
          {actions && (
            <Reveal delay={0.24} className="mt-8 flex flex-wrap gap-3">
              {actions}
            </Reveal>
          )}
        </div>
      </Container>
    </section>
  );
}

// Dark section heading, centred, as on the reference pages
export function DarkSectionHeader({ tag, title, text }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <Reveal y={16}>
        <Tag tone="dark">{tag}</Tag>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className="heading-section mt-5 uppercase sm:text-[32px] lg:text-[36px] text-ivory">{title}</h2>
      </Reveal>
      {text && (
        <Reveal delay={0.14}>
          <p className="mt-5 text-[15px] leading-relaxed text-ivory/60">{text}</p>
        </Reveal>
      )}
    </div>
  );
}

/*
  What's Inside (dark): the project's further photographs and plans, then the facilities and
  options named in the supplied project information as a checklist.
*/
export function WhatsInside({ features, visuals = [] }) {
  return (
    <section className="bg-ink py-20 text-ivory lg:py-28">
      <Container>
        <DarkSectionHeader
          tag="Facilities & Opportunities"
          title="What’s Inside"
          text="The property options and community facilities included in the project’s plan."
        />

        {visuals.length > 0 && (
          <ul className={`mx-auto mt-12 grid gap-5 lg:mt-14 ${visuals.length === 1 ? 'max-w-4xl' : 'sm:grid-cols-2'}`}>
            {visuals.map((visual) => (
              <Reveal as="li" key={visual.src}>
                <figure className="relative overflow-hidden rounded-xl border border-white/10">
                  <ProjectImage src={visual.src} alt={visual.alt} fit={visual.fit || 'cover'} className="aspect-[16/10]" />
                  <figcaption className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center gap-2 sm:bottom-4 sm:left-4">
                    <span className="rounded-full border border-gold/60 bg-ink/75 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-gold backdrop-blur-sm">
                      {visual.caption || visual.alt}
                    </span>
                    {visual.credit && (
                      <span className="rounded-full bg-ivory/90 px-2.5 py-1 text-[9px] font-medium uppercase tracking-[0.14em] text-charcoal/70">
                        {visual.credit}
                      </span>
                    )}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </ul>
        )}

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
          {features.map((feature, index) => (
            <Reveal
              as="li"
              key={feature.label}
              delay={(index % 4) * 0.06}
              className="flex gap-3 rounded-lg border border-white/[0.08] bg-white/[0.04] px-5 py-5"
            >
              <Check className="mt-0.5 text-gold" />
              <div>
                <p className="text-[14px] font-medium leading-snug text-ivory">{feature.label}</p>
                {feature.detail && <p className="mt-1 text-[12px] leading-relaxed text-ivory/55">{feature.detail}</p>}
              </div>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
