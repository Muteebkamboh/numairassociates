import { whyNumair } from '../data/content';
import Icon from './icons';
import { Container, Eyebrow, Reveal, motionTokens } from './ui';

/*
  "Why Numair Associates" (homepage, below the projects): four qualities on a dark ground,
  separated by fine rules, with gold line icons. Content: whyNumair in data/content.js.
*/
function WhyNumair() {
  return (
    <section id="why-numair" className="relative isolate overflow-hidden bg-ink py-20 text-ink-text lg:py-28">
      <div aria-hidden="true" className="absolute -right-40 -top-40 -z-10 h-[460px] w-[460px] rounded-full bg-gold/[0.08] blur-[120px]" />

      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-7">
            <Reveal y={16}>
              <div className="flex items-center gap-4">
                <span className="h-px w-10 bg-gold" aria-hidden="true" />
                <Eyebrow className="text-gold">Why Numair Associates</Eyebrow>
              </div>
            </Reveal>
            <Reveal delay={motionTokens.stagger}>
              <h2 className="heading-section mt-6 text-ink-text">A Better Way to Navigate Real Estate</h2>
            </Reveal>
          </div>
          <Reveal delay={motionTokens.stagger * 2} className="lg:col-span-4 lg:col-start-9">
            <p className="text-[15px] leading-relaxed text-ink-muted">
              We help clients make informed decisions through market knowledge, professional guidance
              and a client-focused approach.
            </p>
          </Reveal>
        </div>

        {/* The 1px gaps between the cells draw the fine dividing rules */}
        <ul className="mt-14 grid gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {whyNumair.map((item, index) => (
            <Reveal
              key={item.title}
              as="li"
              delay={index * motionTokens.stagger}
              className="group bg-ink p-7 transition-colors duration-500 hover:bg-ink-card sm:p-8"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 text-gold transition-colors duration-500 group-hover:border-gold group-hover:bg-gold group-hover:text-ink">
                <Icon name={item.icon} className="h-5 w-5" />
              </span>
              <h3 className="heading-card mt-7 text-[19px] text-ink-text">{item.title}</h3>
              <p className="mt-3 max-w-xs text-[14px] leading-relaxed text-ink-muted">{item.text}</p>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}

export default WhyNumair;
