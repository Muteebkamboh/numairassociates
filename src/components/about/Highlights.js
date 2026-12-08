import { highlights } from '../../data/about';
import Icon from '../icons';
import { Container, Reveal, motionTokens } from '../ui';

/*
  Company highlights, continuing the dark "Our Story" section as simple rounded cards (in the place
  the reference shows statistics; brand qualities are used instead, so no figures are claimed).
*/
function Highlights() {
  return (
    <section aria-labelledby="highlights-heading" className="bg-ink pb-20 pt-6 text-ink-text lg:pb-28 lg:pt-10">
      <Container>
        <h2 id="highlights-heading" className="sr-only">
          Company highlights
        </h2>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {highlights.map((item, index) => (
            <Reveal
              key={item.title}
              as="li"
              delay={index * motionTokens.stagger}
              className="rounded-xl border border-white/[0.08] bg-white/[0.04] p-7 transition-colors duration-500 hover:border-gold/40"
            >
              <Icon name={item.icon} className="h-7 w-7 text-gold" />
              <h3 className="heading-card mt-6 text-[17px] uppercase tracking-[0.02em] text-ivory">{item.title}</h3>
              <p className="mt-3 text-[14px] leading-relaxed text-ink-muted">{item.text}</p>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}

export default Highlights;
