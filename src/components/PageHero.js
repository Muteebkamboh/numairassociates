import { motion } from 'framer-motion';
import { Link } from '../router';
import { Container, Eyebrow, ease } from './ui';

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease } },
};

/*
  Banner hero for inner pages (About, Projects): a full-width photograph with the breadcrumb,
  eyebrow, title and introduction anchored to the lower left. Shorter than the homepage hero.
  -mt-20 slides it under the transparent navbar.

  `title` is a list of lines; a line with `gold: true` is set in champagne gold.
  `imagePosition` adjusts the crop, e.g. 'bg-[position:68%_center]'.
*/
function PageHero({ crumb, eyebrow, title, text, image, imageAlt, imagePosition = 'bg-[position:center_40%]' }) {
  return (
    <section className="relative isolate -mt-20 flex min-h-[620px] flex-col justify-end overflow-hidden bg-ink text-ink-text sm:min-h-[680px] lg:min-h-[min(84svh,820px)]">
      {/* Background photograph: settles in from a slight zoom */}
      <motion.div
        role="img"
        aria-label={imageAlt}
        initial={{ opacity: 0, scale: 1.08 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.8, ease }}
        className={`absolute inset-0 -z-20 bg-cover bg-no-repeat ${imagePosition}`}
        style={{ backgroundImage: `url(${image})` }}
      />

      {/* Overlays: dark at the top (navbar) and strongest behind the text at the lower left */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-black/90 via-black/45 to-black/55" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-black/70 via-black/25 to-transparent" />

      <Container className="pb-14 pt-36 sm:pb-16 lg:pb-20">
        <motion.div variants={stagger} initial="hidden" animate="visible" className="max-w-3xl">
          <motion.nav variants={fadeUp} aria-label="Breadcrumb">
            <ol className="flex items-center gap-3 text-[12px] tracking-[0.06em] text-ink-text/60">
              <li>
                <Link to="/" className="transition-colors duration-300 hover:text-gold">
                  Home
                </Link>
              </li>
              <li aria-hidden="true" className="text-gold/80">
                /
              </li>
              <li aria-current="page" className="text-ink-text/90">
                {crumb}
              </li>
            </ol>
          </motion.nav>

          <motion.div variants={fadeUp} className="mt-8 flex items-center gap-4">
            <span className="h-px w-10 bg-gold" aria-hidden="true" />
            <Eyebrow className="text-gold">{eyebrow}</Eyebrow>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="heading-hero mt-6 text-[34px] text-[#F4EEE2] min-[400px]:text-[38px] sm:text-[52px] lg:text-[58px] xl:text-[64px]"
          >
            {title.map((line, index) => (
              <span key={line.text}>
                {index > 0 && ' '}
                <span className={`block ${line.gold ? 'text-gold' : ''}`}>{line.text}</span>
              </span>
            ))}
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-7 max-w-[600px] text-[15px] leading-relaxed text-ink-text/75 sm:text-base"
          >
            {text}
          </motion.p>
        </motion.div>
      </Container>

      {/* Fine gold rule along the bottom edge, drawn in after the text */}
      <motion.span
        aria-hidden="true"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.4, delay: 0.9, ease }}
        className="absolute inset-x-0 bottom-0 h-px origin-left bg-gradient-to-r from-gold via-gold/40 to-transparent"
      />
    </section>
  );
}

export default PageHero;
