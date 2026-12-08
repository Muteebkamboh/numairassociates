import { ourStory } from '../../data/about';
import { Tag } from '../projects/ProjectSections';
import { Container, Reveal } from '../ui';

/*
  Company story on a dark ground, as the reference's "Who are we?" section: the copy on the left,
  two photographs on the right. The highlights below continue on the same dark ground.
*/
function OurStory() {
  return (
    <section className="bg-ink pb-16 pt-20 text-ivory lg:pb-20 lg:pt-28">
      <Container className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
        <div className="lg:col-span-6">
          <Reveal y={16}>
            <Tag tone="dark">Our Story</Tag>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="heading-section mt-5 uppercase text-ivory sm:text-[32px] lg:text-[36px]">
              A More Thoughtful Approach to Real Estate.
            </h2>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="mt-6 text-[15px] leading-[1.85] text-ivory/65 sm:text-[16px]">
              Numair Associates is built around a simple belief: every property decision should
              begin with understanding, not pressure. We help clients explore plots, houses,
              high-rise developments, and investment opportunities through professional
              consultation, market insight, and clear communication.
            </p>
          </Reveal>

          {/* What the firm helps with */}
          <Reveal delay={0.2}>
            <p className="mt-9 text-[11px] font-semibold uppercase tracking-label text-gold">We help you explore</p>
            <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 sm:gap-x-8">
              {ourStory.focus.map((item, index) => (
                <li key={item} className="flex items-center gap-4 border-b border-white/10 py-4">
                  <span className="text-[12px] font-semibold tracking-[0.12em] text-gold">0{index + 1}</span>
                  <span className="heading-card text-[15px] text-ivory sm:text-[16px]">{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* Main photograph, with the interior detail overlapping its lower corner */}
        <Reveal delay={0.1} className="relative lg:col-span-6">
          <img
            src={ourStory.image}
            alt={ourStory.imageAlt}
            loading="lazy"
            className="aspect-[4/3] w-full rounded-xl object-cover object-[58%_center] sm:ml-auto sm:w-[88%] lg:aspect-[4/5] lg:max-h-[560px]"
          />
          <img
            src={ourStory.detailImage}
            alt={ourStory.detailImageAlt}
            loading="lazy"
            className="absolute -bottom-8 left-0 hidden aspect-square w-[38%] rounded-lg border-[8px] border-ink object-cover sm:block"
          />
        </Reveal>
      </Container>
    </section>
  );
}

export default OurStory;
