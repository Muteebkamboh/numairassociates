import { motion } from 'framer-motion';
import { companyIntro, companyPillars, findProject } from '../../data/projects';
import { Link } from '../../router';
import Icon from '../icons';
import { ArrowIcon, Container, Eyebrow, Reveal, RevealImage, ease, motionTokens, revealViewport } from '../ui';

// Two images from the portfolio for the collage (official project images)
const asImage = (project) => ({ src: project.image, alt: project.imageAlt });
const unionTown = asImage(findProject('union-town-lahore'));
const bahriaOrchard = asImage(findProject('bahria-orchard-lahore'));

/*
  Company introduction (supplied text) on the Projects page: a photographic collage beside the
  brand message, four highlights drawn from that text, and the mission as a gold-ruled statement.
*/
function CompanyIntro() {
  return (
    <section className="relative isolate overflow-hidden bg-charcoal py-20 text-ivory lg:py-32">
      <div aria-hidden="true" className="absolute -left-40 top-1/3 -z-10 h-[520px] w-[520px] rounded-full bg-gold/10 blur-[140px]" />

      <Container className="grid gap-16 lg:grid-cols-12 lg:items-center lg:gap-12">
        {/* Collage */}
        <div className="relative pb-16 pr-10 sm:pb-20 sm:pr-16 lg:col-span-6 lg:pb-24">
          <RevealImage
            src={unionTown.src}
            alt={unionTown.alt}
            className="aspect-[4/5] rounded-[4px] sm:aspect-[5/4] lg:aspect-[4/5]"
            imgClassName="transition-transform duration-[1.6s] ease-out hover:scale-[1.04]"
          />
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={revealViewport}
            transition={{ duration: 1.1, delay: 0.3, ease }}
            className="absolute bottom-0 right-0 w-[52%] border-[6px] border-charcoal shadow-[0_30px_60px_-30px_rgba(0,0,0,0.8)]"
          >
            <RevealImage src={bahriaOrchard.src} alt={bahriaOrchard.alt} className="aspect-[4/3]" />
          </motion.div>
          <span aria-hidden="true" className="absolute left-6 top-6 h-20 w-20 border-l-2 border-t-2 border-gold" />
          <p className="absolute bottom-3 left-0 text-[10px] font-semibold uppercase tracking-label text-ivory/45">
            From our portfolio
          </p>
        </div>

        {/* Message */}
        <div className="lg:col-span-6 lg:col-start-7">
          <Reveal y={16}>
            <div className="flex items-center gap-4">
              <span className="h-px w-10 bg-gold" aria-hidden="true" />
              <Eyebrow className="font-semibold text-gold">About Numair Associates</Eyebrow>
            </div>
          </Reveal>
          <Reveal delay={motionTokens.stagger}>
            <h2 className="heading-section mt-6 text-ivory">
              Reliable Property Solutions <span className="text-gold">Across Pakistan.</span>
            </h2>
          </Reveal>
          <Reveal delay={motionTokens.stagger * 2}>
            <p className="mt-7 text-[16px] leading-relaxed text-ivory/75">{companyIntro[0]}</p>
          </Reveal>

          {/* Hairline grid drawn with borders, so nothing shows through while tiles fade in */}
          <ul className="mt-10 grid overflow-hidden rounded-[4px] border-l border-t border-white/10 sm:grid-cols-2">
            {companyPillars.map((pillar, index) => (
              <Reveal
                key={pillar.title}
                as="li"
                delay={0.2 + index * 0.08}
                className="group flex gap-4 border-b border-r border-white/10 p-5 transition-colors duration-500 hover:bg-ink-card sm:p-6"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/40 text-gold transition-colors duration-500 group-hover:bg-gold group-hover:text-ink">
                  <Icon name={pillar.icon} className="h-[18px] w-[18px]" />
                </span>
                <div>
                  <p className="text-[14px] font-bold text-ivory">{pillar.title}</p>
                  <p className="mt-1 text-[13px] leading-relaxed text-ivory/55">{pillar.text}</p>
                </div>
              </Reveal>
            ))}
          </ul>

          <Reveal delay={0.4}>
            <blockquote className="mt-10 border-l-2 border-gold pl-6">
              <p className="text-[15px] leading-relaxed text-ivory/80 sm:text-[16px]">{companyIntro[1]}</p>
            </blockquote>
            <Link
              to="/about"
              className="group mt-9 inline-flex items-center gap-4 rounded-[2px] border border-gold/60 px-7 py-4 text-[12px] font-semibold uppercase tracking-[0.18em] text-ivory transition-colors duration-300 hover:border-gold hover:bg-gold hover:text-ink"
            >
              More About Us
              <ArrowIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

export default CompanyIntro;
