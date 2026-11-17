import { motion } from 'framer-motion';
import { ceo } from '../../data/content';
import { ceoMessage } from '../../data/about';
import { Link } from '../../router';
import { PortraitPlaceholder } from '../Leadership';
import { ArrowIcon, Container, Eyebrow, Reveal, ease, motionTokens, revealViewport } from '../ui';

// Message from the CEO: framed portrait on the left, a letter-style message on the right
function CeoMessage() {
  return (
    <section className="overflow-hidden bg-ivory py-20 lg:py-32">
      <Container className="grid gap-16 lg:grid-cols-12 lg:items-center lg:gap-12">
        <div className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
          {/* Offset gold frame behind the photograph */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={revealViewport}
            transition={{ duration: 1.2, delay: 0.4, ease }}
            className="absolute -bottom-4 -left-3 right-4 top-4 border border-accent/60 sm:-bottom-6 sm:-left-6 sm:right-6 sm:top-6"
          />
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={revealViewport}
            transition={{ duration: motionTokens.imageDuration, ease }}
            className="relative aspect-[4/5] overflow-hidden bg-charcoal"
          >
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
          </motion.div>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <Reveal y={16}>
            <div className="flex items-center gap-4">
              <span className="h-px w-10 bg-accent" aria-hidden="true" />
              <Eyebrow className="text-[#8C7550]">CEO Message</Eyebrow>
            </div>
          </Reveal>
          <Reveal delay={motionTokens.stagger}>
            <h2 className="heading-section mt-6">A Message From Our Leadership</h2>
          </Reveal>

          {/* Large opening quotation mark, then the message itself */}
          <Reveal delay={motionTokens.stagger * 2} x={32} y={0}>
            <div className="relative mt-10">
              <span
                aria-hidden="true"
                className="absolute -left-1 -top-8 font-display text-[88px] font-extrabold leading-none text-accent/30"
              >
                “
              </span>
              <div className="relative space-y-5 text-[16px] leading-relaxed text-charcoal/75">
                {ceoMessage.map((paragraph) => (
                  <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Sign-off */}
          <Reveal delay={motionTokens.stagger * 3}>
            <div className="mt-10 flex flex-col gap-8 border-t border-charcoal/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="heading-card text-[22px]">{ceo.name}</p>
                <p className="mt-1.5 text-[11px] uppercase tracking-label text-[#8C7550]">
                  CEO — Numair Associates
                </p>
              </div>
              <Link
                to="/#contact"
                className="group inline-flex items-center gap-4 self-start border border-charcoal/25 px-7 py-4 text-[12px] uppercase tracking-[0.18em] transition-colors duration-300 hover:border-charcoal hover:bg-charcoal hover:text-ivory sm:self-auto"
              >
                Get in Touch
                <ArrowIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

export default CeoMessage;
