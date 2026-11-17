import { ourStory } from '../../data/about';
import { Container, Eyebrow, Reveal, RevealImage, motionTokens } from '../ui';

// Company story: copy on the left, a two-photograph collage on the right
function OurStory() {
  return (
    <section className="overflow-hidden bg-paper py-20 lg:py-32">
      <Container className="grid gap-16 lg:grid-cols-12 lg:items-center lg:gap-12">
        <div className="lg:col-span-5">
          <Reveal y={16}>
            <div className="flex items-center gap-4">
              <span className="h-px w-10 bg-accent" aria-hidden="true" />
              <Eyebrow className="text-[#8C7550]">Our Story</Eyebrow>
            </div>
          </Reveal>
          <Reveal delay={motionTokens.stagger}>
            <h2 className="heading-section mt-6">A More Thoughtful Approach to Real Estate.</h2>
          </Reveal>
          <Reveal delay={motionTokens.stagger * 2}>
            <p className="mt-7 text-[16px] leading-relaxed text-charcoal/70">
              Numair Associates is built around a simple belief: every property decision should
              begin with understanding, not pressure. We help clients explore plots, houses,
              high-rise developments, and investment opportunities through professional
              consultation, market insight, and clear communication.
            </p>
          </Reveal>

          {/* What the firm helps with */}
          <Reveal delay={motionTokens.stagger * 3}>
            <p className="mt-10 text-[11px] uppercase tracking-label text-taupe">We help you explore</p>
            <ul className="mt-4 grid grid-cols-1 border-t border-charcoal/10 sm:grid-cols-2">
              {ourStory.focus.map((item, index) => (
                <li
                  key={item}
                  className="group flex items-center gap-4 border-b border-charcoal/10 py-4 sm:odd:pr-6"
                >
                  <span className="font-display text-[12px] font-semibold tracking-[0.12em] text-[#8C7550]">
                    0{index + 1}
                  </span>
                  <span className="heading-card text-[16px] transition-transform duration-300 group-hover:translate-x-1">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* Collage: main photograph with a smaller interior detail overlapping its corner */}
        <div className="relative lg:col-span-6 lg:col-start-7">
          <RevealImage
            src={ourStory.image}
            alt={ourStory.imageAlt}
            className="aspect-[4/5] w-full sm:ml-auto sm:w-[86%] lg:aspect-auto lg:h-[620px]"
            imgClassName="object-[58%_center]"
          />
          <RevealImage
            src={ourStory.detailImage}
            alt={ourStory.detailImageAlt}
            delay={0.25}
            className="absolute -bottom-10 left-0 hidden aspect-square w-[44%] border-[10px] border-paper sm:block lg:-bottom-12"
          />
          <span aria-hidden="true" className="absolute -top-5 right-6 hidden h-24 w-px bg-accent sm:block" />
        </div>
      </Container>
    </section>
  );
}

export default OurStory;
