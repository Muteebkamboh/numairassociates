import { generalEnquiryHref, services } from '../data/content';
import Icon from './icons';
import { DarkSectionHeader } from './projects/ProjectSections';
import { ArrowIcon, Container, Reveal, SectionHeader } from './ui';

// Each service card's "Enquire" opens WhatsApp with the general enquiry message
function ServiceCard({ service }) {
  return (
    // The hover lift lives on this inner element, so it never fights the scroll reveal
    <a
      href={generalEnquiryHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${service.title}: enquire on WhatsApp (opens in a new tab)`}
      className="group flex h-full flex-col border border-charcoal/10 bg-ivory p-8 transition-all duration-500 ease-out hover:-translate-y-1 hover:border-charcoal/25 hover:bg-paper sm:p-10 lg:p-9 xl:p-10"
    >
      <div className="flex items-start justify-between">
        <span className="flex h-14 w-14 items-center justify-center rounded-full border border-charcoal/15 text-charcoal transition-colors duration-500 group-hover:border-charcoal group-hover:bg-charcoal group-hover:text-ivory">
          <Icon name={service.icon} className="h-6 w-6" />
        </span>
        <span className="text-[11px] tracking-label text-taupe">{service.number}</span>
      </div>

      <h3 className="heading-card mt-12 text-[22px] sm:mt-14 sm:text-[24px]">
        {service.title}
      </h3>
      <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-charcoal/70">{service.text}</p>

      <span className="mt-auto flex items-center gap-3 pt-10 text-[11px] uppercase tracking-label text-charcoal/60 transition-colors duration-300 group-hover:text-charcoal">
        <span className="h-px w-8 bg-charcoal/30 transition-all duration-500 group-hover:w-12 group-hover:bg-accent" />
        Enquire
        <ArrowIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
      </span>
    </a>
  );
}

// About page version: simple rounded cards on a dark ground, as on the reference About page
function DarkServiceCard({ service }) {
  return (
    <a
      href={generalEnquiryHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${service.title}: enquire on WhatsApp (opens in a new tab)`}
      className="group flex h-full flex-col rounded-xl border border-white/[0.08] bg-white/[0.04] p-7 transition-colors duration-500 hover:border-gold/40 lg:p-8"
    >
      <div className="flex items-start justify-between">
        <Icon name={service.icon} className="h-7 w-7 text-gold" />
        <span className="text-[11px] tracking-label text-ivory/35">{service.number}</span>
      </div>
      <h3 className="heading-card mt-6 text-[17px] uppercase tracking-[0.02em] text-ivory">{service.title}</h3>
      <p className="mt-3 text-[14px] leading-relaxed text-ivory/60">{service.text}</p>
      <span className="mt-auto flex items-center gap-3 pt-7 text-[11px] uppercase tracking-label text-ivory/50 transition-colors duration-300 group-hover:text-gold">
        Enquire
        <ArrowIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
      </span>
    </a>
  );
}

/*
  Shared by the homepage and the About page; the About page passes its own heading text and
  `variant="dark"` (the homepage keeps the default light design).
*/
function Services({
  eyebrow = 'Our Services',
  title = 'Our Services',
  intro = 'Clear guidance and a thoughtful approach at every stage of your property journey.',
  variant = 'light',
}) {
  if (variant === 'dark') {
    return (
      <section id="services" className="bg-ink py-20 text-ivory lg:py-28">
        <Container>
          <DarkSectionHeader tag={eyebrow} title={title} text={intro} />
          <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:mt-14 lg:grid-cols-3">
            {services.map((service, index) => (
              <Reveal key={service.number} as="li" delay={(index % 3) * 0.1} className="h-full">
                <DarkServiceCard service={service} />
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>
    );
  }

  return (
    <section id="services" className="bg-sand py-24 lg:py-36">
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <SectionHeader eyebrow={eyebrow} title={title} className="lg:col-span-7" />
          <Reveal delay={0.12} className="lg:col-span-4 lg:col-start-9">
            <p className="text-[15px] leading-relaxed text-charcoal/70">{intro}</p>
          </Reveal>
        </div>

        {/* Three columns on large screens, two on tablets, one on phones */}
        <ul className="mt-14 grid gap-5 md:grid-cols-2 lg:mt-20 lg:grid-cols-3 lg:gap-6">
          {services.map((service, index) => (
            <Reveal key={service.number} as="li" delay={(index % 3) * 0.12} className="h-full">
              <ServiceCard service={service} />
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}

export default Services;
