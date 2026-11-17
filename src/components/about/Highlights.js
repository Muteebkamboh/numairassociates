import { highlights } from '../../data/about';
import Icon from '../icons';
import { Container, Reveal, motionTokens } from '../ui';

/*
  Company highlights: a dark band in the place a statistics strip would sit, using brand
  qualities instead of figures (no numbers are claimed).
*/
function Highlights() {
  return (
    <section aria-labelledby="highlights-heading" className="bg-ink py-16 text-ink-text lg:py-20">
      <Container>
        <h2 id="highlights-heading" className="sr-only">
          Company highlights
        </h2>
        <ul className="grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((item, index) => (
            <Reveal
              key={item.title}
              as="li"
              delay={index * motionTokens.stagger}
              className="group relative bg-ink px-6 py-10 transition-colors duration-500 hover:bg-ink-card sm:px-8 lg:py-12"
            >
              {/* Gold rule that draws across the top on hover */}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100"
              />
              <span className="flex h-14 w-14 items-center justify-center rounded-full border border-gold/40 text-gold transition-colors duration-500 group-hover:border-gold group-hover:bg-gold group-hover:text-ink">
                <Icon name={item.icon} className="h-6 w-6" />
              </span>
              <h3 className="heading-card mt-8 text-[20px] sm:text-[21px]">{item.title}</h3>
              <p className="mt-3 max-w-xs text-[14px] leading-relaxed text-ink-muted">{item.text}</p>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}

export default Highlights;
