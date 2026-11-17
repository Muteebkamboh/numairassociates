import { motion, useReducedMotion } from 'framer-motion';
import { aboutHero } from '../../data/about';
import { companyIntro } from '../../data/projects';
import Breadcrumb from '../projects/Breadcrumb';
import { Container, ease } from '../ui';

const fadeUp = (delay) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease },
});

// The company's values, highlighted in gold wherever they appear in the introduction
const VALUES = /(integrity|transparency|professionalism)/i;

function Highlighted({ text }) {
  return text.split(VALUES).map((part, index) =>
    VALUES.test(part) ? (
      <span key={index} className="relative whitespace-nowrap font-semibold text-gold">
        {part}
        <span aria-hidden="true" className="absolute inset-x-0 -bottom-0.5 h-px bg-gold/50" />
      </span>
    ) : (
      part
    )
  );
}

// Buy, sell or invest: the three journeys named in the company introduction
const journeys = ['Buy', 'Sell', 'Invest'];

/*
  First section of the About page: the company introduction (the client's exact text) on a dark
  charcoal stage, beside a gold-framed architectural photograph. It sits under the transparent
  navbar (-mt-20), like the homepage hero.
*/
function AboutIntro() {
  const reduceMotion = useReducedMotion();
  const [introduction, mission] = companyIntro;

  return (
    <section className="relative isolate -mt-20 overflow-hidden bg-charcoal text-ivory">
      {/* Atmosphere: warm glow and a fine architectural grid */}
      <div aria-hidden="true" className="absolute -right-48 -top-40 -z-10 h-[680px] w-[680px] rounded-full bg-gold/[0.13] blur-[150px]" />
      <div aria-hidden="true" className="absolute -bottom-56 -left-48 -z-10 h-[520px] w-[520px] rounded-full bg-gold/[0.07] blur-[130px]" />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:88px_88px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)]"
      />

      <Container className="grid gap-16 pb-20 pt-32 lg:grid-cols-12 lg:items-center lg:gap-12 lg:pb-24 lg:pt-36">
        {/* Introduction */}
        <div className="lg:col-span-7">
          <motion.div {...fadeUp(0.05)}>
            <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'About Us' }]} tone="dark" align="left" />
          </motion.div>

          <motion.div {...fadeUp(0.15)} className="mt-10 flex items-center gap-4">
            <span className="h-px w-10 bg-gold" aria-hidden="true" />
            <p className="text-[11px] font-semibold uppercase tracking-label text-gold">Who We Are</p>
          </motion.div>

          <motion.h1
            {...fadeUp(0.25)}
            className="heading-hero mt-6 text-[36px] leading-[1.06] text-[#F4EEE2] min-[400px]:text-[40px] sm:text-[54px] lg:text-[54px] xl:text-[62px]"
          >
            <span className="block">Building Trust.</span>{' '}
            <span className="block text-gold">Creating Real Estate Opportunities.</span>
          </motion.h1>

          <motion.span
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.1, delay: 0.55, ease }}
            className="mt-8 block h-[3px] w-24 origin-left bg-gold"
          />

          <motion.p {...fadeUp(0.4)} className="mt-8 max-w-2xl text-[16px] leading-[1.8] text-ivory/80 sm:text-[17px]">
            {introduction}
          </motion.p>

          <motion.blockquote {...fadeUp(0.5)} className="relative mt-9 max-w-2xl border-l-2 border-gold py-1 pl-6 sm:pl-8">
            <p className="text-[15px] leading-[1.8] text-ivory/70 sm:text-[16px]">
              <Highlighted text={mission} />
            </p>
          </motion.blockquote>
        </div>

        {/* Gold-framed photograph with a small focus card */}
        <div className="relative mx-auto w-full max-w-lg lg:col-span-5 lg:max-w-none">
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, x: 16, y: 16 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 1.2, delay: 0.7, ease }}
            className="absolute -bottom-5 -right-4 left-5 top-5 border border-gold/50 sm:-bottom-7 sm:-right-7 sm:left-7 sm:top-7"
          />
          <motion.div
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, clipPath: 'inset(16% 0% 0% 0%)' }}
            animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
            transition={{ duration: 1.4, delay: 0.3, ease }}
            className="relative overflow-hidden shadow-[0_40px_80px_-40px_rgba(0,0,0,0.7)]"
          >
            <motion.img
              src={aboutHero.image}
              alt={aboutHero.imageAlt}
              fetchPriority="high"
              initial={{ scale: 1.1 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.8, delay: 0.3, ease }}
              className="aspect-[4/5] w-full object-cover object-[62%_center] sm:aspect-[5/4] lg:aspect-[4/5]"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.1, ease }}
            className="absolute -bottom-7 left-4 right-10 border-l-2 border-gold bg-ink/95 px-5 py-4 shadow-xl backdrop-blur-sm sm:-left-8 sm:right-auto sm:max-w-xs"
          >
            <p className="text-[10px] font-semibold uppercase tracking-label text-gold">Across Pakistan</p>
            <p className="mt-1.5 text-[14px] font-semibold leading-snug text-ivory">Residential &amp; Commercial Real Estate</p>
          </motion.div>
        </div>
      </Container>

      {/* Buy · Sell · Invest strip */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.9, ease }}
        className="border-t border-white/10"
      >
        <Container className="flex flex-wrap items-center justify-between gap-x-10 gap-y-4 py-6 text-[11px] font-semibold uppercase tracking-label">
          <p className="text-ivory/45">Your real estate journey</p>
          <ul className="flex items-center gap-6 sm:gap-10">
            {journeys.map((journey, index) => (
              <li key={journey} className="flex items-center gap-3 text-ivory/85">
                <span className="text-gold">{String(index + 1).padStart(2, '0')}</span>
                {journey}
              </li>
            ))}
          </ul>
          <p className="hidden text-ivory/45 md:block">Smooth · Secure · Rewarding</p>
        </Container>
      </motion.div>
    </section>
  );
}

export default AboutIntro;
