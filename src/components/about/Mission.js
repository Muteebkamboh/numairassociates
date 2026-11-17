import { mission } from '../../data/about';
import { Container, Eyebrow, Reveal, RevealImage, motionTokens } from '../ui';

// Mission statement: a tall photograph on the left, the statement in a panel that overlaps it
function Mission() {
  return (
    <section className="bg-sand py-20 lg:py-32">
      <Container className="grid lg:grid-cols-12 lg:items-center">
        <RevealImage
          src={mission.image}
          alt={mission.imageAlt}
          // Both items name their columns explicitly so they can overlap at column 7 on desktop
          className="aspect-[4/3] sm:aspect-[16/10] lg:col-span-7 lg:col-start-1 lg:row-start-1 lg:aspect-auto lg:h-[600px]"
          imgClassName="object-[center_60%]"
        />

        <Reveal
          x={40}
          y={0}
          className="relative z-10 mx-3 -mt-16 bg-charcoal px-7 py-10 text-ivory shadow-[0_30px_60px_-30px_rgba(36,35,33,0.5)] sm:mx-8 sm:-mt-24 sm:px-10 sm:py-12 lg:col-span-6 lg:col-start-7 lg:row-start-1 lg:mx-0 lg:mt-0 lg:px-14 lg:py-16"
        >
          <div className="flex items-center gap-4">
            <span className="h-px w-10 bg-gold" aria-hidden="true" />
            <Eyebrow className="text-gold">Our Purpose</Eyebrow>
          </div>
          <h2 className="heading-section mt-6 text-ivory">Our Mission</h2>
          <Reveal delay={motionTokens.stagger * 2}>
            <p className="mt-7 border-l border-gold/60 pl-6 font-display text-[18px] font-normal leading-relaxed tracking-[-0.01em] text-ivory/85 sm:text-[20px]">
              Our mission is to make property decisions more informed, transparent, and purposeful.
              We aim to guide every client through property selection, consultation, and investment
              opportunities with clarity, professional insight, and a genuine understanding of
              their goals.
            </p>
          </Reveal>
        </Reveal>
      </Container>
    </section>
  );
}

export default Mission;
