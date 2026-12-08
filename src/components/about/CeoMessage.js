import { ceo } from '../../data/content';
import { ceoMessage } from '../../data/about';
import { PortraitPlaceholder } from '../Leadership';
import { OutlineButton, Tag } from '../projects/ProjectSections';
import { Container, Reveal } from '../ui';

// Message from the CEO, as on the reference About page: portrait on the left, the message on the right
function CeoMessage() {
  return (
    <section className="bg-ivory py-20 lg:py-28">
      <Container className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
        <Reveal className="mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
          <div className="aspect-[4/5] overflow-hidden rounded-xl bg-charcoal shadow-[0_30px_60px_-40px_rgba(36,35,33,0.55)]">
            {/* Official photograph: src/assets/images/ceo-numair.jpg (see data/content.js) */}
            {ceo.photo ? (
              // The source photo is square and shows a whole desk; this crop centres on Numair
              <img
                src={ceo.photo}
                alt={ceo.photoAlt}
                loading="lazy"
                className="h-full w-full origin-[53%_42%] scale-[1.18] object-cover object-[53%_center]"
              />
            ) : (
              <PortraitPlaceholder />
            )}
          </div>
        </Reveal>

        <div className="lg:col-span-7">
          <Reveal y={16}>
            <Tag>CEO Message</Tag>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="heading-section mt-5 uppercase sm:text-[32px] lg:text-[36px]">A Message From Our Leadership</h2>
          </Reveal>
          <Reveal delay={0.14}>
            <div className="mt-6 space-y-5 text-[15px] leading-[1.85] text-charcoal/70 sm:text-[16px]">
              {ceoMessage.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>
          </Reveal>

          {/* Sign-off */}
          <Reveal delay={0.2}>
            <div className="mt-8 flex flex-col gap-6 border-t border-charcoal/10 pt-7 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="heading-card text-[20px]">{ceo.name}</p>
                <p className="mt-1.5 text-[11px] font-semibold uppercase tracking-label text-[#8C7550]">
                  CEO — Numair Associates
                </p>
              </div>
              <div>
                <OutlineButton to="/#contact">Get in Touch</OutlineButton>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

export default CeoMessage;
