import { whyChooseUs } from '../../data/about';
import { Link } from '../../router';
import Icon from '../icons';
import { ArrowIcon, Container, Eyebrow, Reveal, motionTokens } from '../ui';

// "Our edge": heading, short introduction and a button on the left; four feature cards on the right
function WhyChooseUs() {
  return (
    <section className="bg-ivory py-20 lg:py-32">
      <Container className="grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-12">
        <div className="lg:col-span-5">
          <Reveal y={16}>
            <div className="flex items-center gap-4">
              <span className="h-px w-10 bg-accent" aria-hidden="true" />
              <Eyebrow className="text-[#8C7550]">Our Edge</Eyebrow>
            </div>
          </Reveal>
          <Reveal delay={motionTokens.stagger}>
            <h2 className="heading-section mt-6">A Better Perspective on Every Property Decision.</h2>
          </Reveal>
          <Reveal delay={motionTokens.stagger * 2}>
            <p className="mt-7 max-w-md text-[16px] leading-relaxed text-charcoal/70">
              Choosing a property is about more than a single transaction. Our approach combines
              honest advice, careful research and a genuine interest in what is right for you.
            </p>
            <Link
              to="/#contact"
              className="group mt-10 inline-flex items-center gap-4 bg-charcoal px-7 py-4 text-[12px] uppercase tracking-[0.18em] text-ivory transition-colors duration-300 hover:bg-charcoal/85"
            >
              Contact Us
              <ArrowIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>

        {/* Four feature cards; on hover a card turns charcoal with a gold icon */}
        <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-7 lg:gap-5">
          {whyChooseUs.map((item, index) => (
            <Reveal
              key={item.title}
              as="li"
              delay={index * motionTokens.stagger}
              className={index % 2 === 1 ? 'sm:mt-8' : ''}
            >
              <div className="group flex h-full flex-col border border-charcoal/10 bg-paper p-8 transition-all duration-500 ease-out hover:-translate-y-1 hover:border-charcoal hover:bg-charcoal lg:p-9">
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-accent/50 text-[#8C7550] transition-colors duration-500 group-hover:border-gold group-hover:text-gold">
                    <Icon name={item.icon} className="h-5 w-5" />
                  </span>
                  <span className="font-display text-[12px] font-semibold tracking-[0.12em] text-taupe transition-colors duration-500 group-hover:text-gold">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="heading-card mt-10 text-[20px] transition-colors duration-500 group-hover:text-ivory sm:text-[21px]">
                  {item.title}
                </h3>
                <p className="mt-3 text-[14px] leading-relaxed text-charcoal/70 transition-colors duration-500 group-hover:text-ivory/70">
                  {item.text}
                </p>
              </div>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}

export default WhyChooseUs;
