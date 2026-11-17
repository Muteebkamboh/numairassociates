import { motion, useReducedMotion } from 'framer-motion';
import { ArrowIcon, Container, ease } from '../ui';
import Breadcrumb from './Breadcrumb';
import ProjectImage from './ProjectImage';

const fadeUp = (delay) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease },
});

// Title with its last word in champagne gold, e.g. "IRIS <gold>Tower</gold>"
function SplitTitle({ text }) {
  const words = text.split(' ');
  const last = words.pop();
  return (
    <>
      {words.length > 0 && <span>{words.join(' ')} </span>}
      <span className="text-gold">{last}</span>
    </>
  );
}

/*
  Opening section of a project's own page (and DHA Lahore): a dark, cinematic split layout.
  Left: breadcrumb, a large bold title, a short introduction, key facts and two jump links.
  Right: the project's main image in a gold-framed panel, with its source credit
  (logo artwork is shown whole on white).
  It sits under the transparent navbar (-mt-20), like the homepage hero.

  `facts`: up to three { label, value } pairs from the supplied project information.
  `badge`: an optional { label, value } shown over the image (e.g. the approval).
  `links`: two jump links to sections further down the page (the first is the gold button).
*/
const defaultLinks = [
  { label: 'Project Overview', href: '#overview' },
  { label: 'View Location', href: '#location' },
];

function ProjectHero({ crumbs, eyebrow, title, intro, image, imageAlt, imageIsLogo, credit, facts = [], badge, links = defaultLinks }) {
  const [primary, secondary] = links;
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative isolate -mt-20 overflow-hidden bg-charcoal text-ivory">
      {/* Atmosphere: warm glow, a fine architectural grid and the outlined project name */}
      <div aria-hidden="true" className="absolute -right-40 -top-40 -z-10 h-[640px] w-[640px] rounded-full bg-gold/[0.14] blur-[150px]" />
      <div aria-hidden="true" className="absolute -bottom-48 -left-40 -z-10 h-[460px] w-[460px] rounded-full bg-gold/[0.08] blur-[130px]" />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:88px_88px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)]"
      />
      <motion.p
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2, delay: 0.6, ease }}
        className="pointer-events-none absolute -bottom-4 left-0 -z-10 select-none whitespace-nowrap text-[96px] font-extrabold uppercase leading-none tracking-[-0.03em] text-transparent [-webkit-text-stroke:1px_rgba(201,169,110,0.13)] sm:text-[150px] lg:-bottom-8 lg:text-[210px]"
      >
        {title}
      </motion.p>

      <Container className="grid gap-14 pb-20 pt-32 lg:min-h-[min(94svh,900px)] lg:grid-cols-12 lg:items-center lg:gap-10 lg:pb-28 lg:pt-32">
        <div className="lg:col-span-6 xl:col-span-6">
          <motion.div {...fadeUp(0.05)}>
            <Breadcrumb items={crumbs} tone="dark" align="left" />
          </motion.div>

          {eyebrow && (
            <motion.div {...fadeUp(0.15)} className="mt-9 flex items-center gap-4">
              <span className="h-px w-10 bg-gold" aria-hidden="true" />
              <p className="text-[11px] font-semibold uppercase tracking-label text-gold">{eyebrow}</p>
            </motion.div>
          )}

          <motion.h1
            {...fadeUp(0.25)}
            className="heading-hero mt-6 text-[40px] uppercase leading-[1.02] text-[#F4EEE2] min-[400px]:text-[46px] sm:text-[62px] lg:text-[64px] xl:text-[76px]"
          >
            <SplitTitle text={title} />
          </motion.h1>

          <motion.span
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.1, delay: 0.55, ease }}
            className="mt-8 block h-[3px] w-24 origin-left bg-gold"
          />

          {intro && (
            <motion.p {...fadeUp(0.4)} className="mt-8 max-w-xl text-[16px] leading-relaxed text-ivory/70 sm:text-[17px]">
              {intro}
            </motion.p>
          )}

          {facts.length > 0 && (
            <motion.dl {...fadeUp(0.5)} className="mt-10 grid max-w-xl gap-6 border-t border-white/10 pt-7 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-white/10">
              {facts.map((fact, index) => (
                <div key={fact.label} className={index > 0 ? 'sm:pl-6' : 'sm:pr-6'}>
                  <dt className="text-[10px] font-semibold uppercase tracking-label text-gold">{fact.label}</dt>
                  <dd className="mt-2 text-[14px] font-medium leading-snug text-ivory/90">{fact.value}</dd>
                </div>
              ))}
            </motion.dl>
          )}

          <motion.div {...fadeUp(0.6)} className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a
              href={primary.href}
              className="group inline-flex items-center justify-center gap-4 rounded-[2px] bg-gold px-8 py-4 text-[12px] font-semibold uppercase tracking-[0.18em] text-ink transition-colors duration-300 hover:bg-gold-light"
            >
              {primary.label}
              <ArrowIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            {secondary && (
              <a
                href={secondary.href}
                className="inline-flex items-center justify-center gap-3 border border-white/25 px-8 py-4 text-[12px] font-semibold uppercase tracking-[0.18em] text-ivory transition-colors duration-300 hover:border-gold hover:text-gold"
              >
                {secondary.label}
              </a>
            )}
          </motion.div>
        </div>

        {/* Main image in a gold-framed panel */}
        <div className="relative mx-auto w-full max-w-lg lg:col-span-6 lg:col-start-7 lg:max-w-none xl:col-span-5 xl:col-start-8">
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
            className="relative shadow-[0_40px_80px_-40px_rgba(0,0,0,0.7)]"
          >
            <ProjectImage
              src={image}
              alt={imageAlt}
              fit={imageIsLogo ? 'contain' : 'cover'}
              priority
              className="aspect-[4/5] sm:aspect-[5/4] lg:aspect-[4/5]"
            />
            {credit && image && (
              <p className="absolute right-3 top-3 bg-black/55 px-2 py-1 text-[9px] font-medium uppercase tracking-[0.14em] text-white/80 backdrop-blur-sm">
                {credit}
              </p>
            )}
          </motion.div>

          {badge && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 1.1, ease }}
              className="absolute -bottom-6 left-4 right-10 border-l-2 border-gold bg-ink/95 px-5 py-4 shadow-xl backdrop-blur-sm sm:-left-8 sm:right-auto sm:max-w-xs"
            >
              <p className="text-[10px] font-semibold uppercase tracking-label text-gold">{badge.label}</p>
              <p className="mt-1.5 text-[14px] font-semibold leading-snug text-ivory">{badge.value}</p>
            </motion.div>
          )}
        </div>
      </Container>
    </section>
  );
}

export default ProjectHero;
