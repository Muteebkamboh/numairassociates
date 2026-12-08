import { motion } from 'framer-motion';
import { journeySteps } from '../data/content';
import { Container, Eyebrow, Reveal, ease, motionTokens, revealViewport } from './ui';

/*
  "Your Property Journey" (homepage, below the projects): three steps on a timeline. On desktop the
  steps sit in a row joined by a gold line that draws across; on phones they stack, joined by a
  vertical line. Content: journeySteps in data/content.js.
*/
function PropertyJourney() {
  return (
    <section id="property-journey" className="bg-paper py-20 lg:py-28">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <Reveal y={16}>
            <div className="flex items-center justify-center gap-4">
              <span className="h-px w-10 bg-accent" aria-hidden="true" />
              <Eyebrow className="text-[#8C7550]">Your Property Journey</Eyebrow>
              <span className="h-px w-10 bg-accent" aria-hidden="true" />
            </div>
          </Reveal>
          <Reveal delay={motionTokens.stagger}>
            <h2 className="heading-section mt-6">From First Conversation to the Right Investment</h2>
          </Reveal>
        </div>

        <div className="relative mt-14 lg:mt-20">
          {/* Desktop: horizontal line through the step markers */}
          <motion.span
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={revealViewport}
            transition={{ duration: 1.4, delay: 0.2, ease }}
            className="absolute left-[16.67%] right-[16.67%] top-7 hidden h-px origin-left bg-accent/60 lg:block"
          />
          {/* Phones and tablets: vertical line through the step markers */}
          <span aria-hidden="true" className="absolute bottom-7 left-7 top-7 w-px bg-accent/40 lg:hidden" />

          <ol className="relative grid gap-10 lg:grid-cols-3 lg:gap-10">
            {journeySteps.map((step, index) => (
              <Reveal
                key={step.title}
                as="li"
                delay={0.15 + index * 0.15}
                className="grid grid-cols-[3.5rem_1fr] gap-x-6 lg:flex lg:flex-col lg:items-center lg:text-center"
              >
                <span className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border border-accent bg-paper font-display text-[15px] font-semibold tracking-[0.06em] text-[#8C7550] shadow-[0_0_0_8px_#FBFAF6]">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div className="pt-2 lg:max-w-xs lg:pt-0">
                  <h3 className="heading-card text-[20px] lg:mt-8 lg:text-[21px]">{step.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-charcoal/70">{step.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}

export default PropertyJourney;
