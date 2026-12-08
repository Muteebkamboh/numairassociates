import { mission } from '../../data/about';
import { Tag } from '../projects/ProjectSections';
import { Container, Reveal } from '../ui';

// Mission statement, as on the reference About page: the statement on the left, a photograph on the right
function Mission() {
  return (
    <section className="bg-paper py-20 lg:py-28">
      <Container className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div>
          <Reveal y={16}>
            <Tag>Our Purpose</Tag>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="heading-section mt-5 uppercase sm:text-[32px] lg:text-[36px]">Our Mission</h2>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="mt-6 border-l-2 border-accent pl-5 text-[17px] leading-[1.8] text-charcoal/75 sm:pl-6 sm:text-[18px]">
              Our mission is to make property decisions more informed, transparent, and purposeful.
              We aim to guide every client through property selection, consultation, and investment
              opportunities with clarity, professional insight, and a genuine understanding of
              their goals.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <img
            src={mission.image}
            alt={mission.imageAlt}
            loading="lazy"
            className="aspect-[16/10] w-full rounded-xl object-cover object-[center_60%] shadow-[0_30px_60px_-40px_rgba(36,35,33,0.55)]"
          />
        </Reveal>
      </Container>
    </section>
  );
}

export default Mission;
