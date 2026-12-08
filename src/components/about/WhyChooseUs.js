import { whyChooseUs } from '../../data/about';
import Icon from '../icons';
import { OutlineButton, Tag } from '../projects/ProjectSections';
import { Container, Reveal, motionTokens } from '../ui';

// "Our edge", as the reference's "Why are we different?": heading, introduction and a button on
// the left; the four points as a simple icon list on the right
function WhyChooseUs() {
  return (
    <section className="bg-paper py-20 lg:py-28">
      <Container className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
        <div className="lg:col-span-5">
          <Reveal y={16}>
            <Tag>Our Edge</Tag>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="heading-section mt-5 uppercase sm:text-[32px] lg:text-[36px]">
              A Better Perspective on Every Property Decision.
            </h2>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="mt-6 text-[15px] leading-[1.85] text-charcoal/70 sm:text-[16px]">
              Choosing a property is about more than a single transaction. Our approach combines
              honest advice, careful research and a genuine interest in what is right for you.
            </p>
            <div className="mt-8">
              <OutlineButton to="/#contact">Contact Us</OutlineButton>
            </div>
          </Reveal>
        </div>

        <ul className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:col-span-7">
          {whyChooseUs.map((item, index) => (
            <Reveal key={item.title} as="li" delay={index * motionTokens.stagger} className="flex gap-5">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent text-ivory">
                <Icon name={item.icon} className="h-5 w-5" />
              </span>
              <div>
                <h3 className="heading-card text-[17px] uppercase tracking-[0.02em]">{item.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-charcoal/65">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}

export default WhyChooseUs;
