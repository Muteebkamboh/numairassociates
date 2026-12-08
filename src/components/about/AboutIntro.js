import { aboutHero } from '../../data/about';
import { companyIntro } from '../../data/projects';
import { PageBanner, Tag } from '../projects/ProjectSections';
import { Container, Reveal } from '../ui';

// The company's values, highlighted wherever they appear in the introduction
const VALUES = /(integrity|transparency|professionalism)/i;

function Highlighted({ text }) {
  return text.split(VALUES).map((part, index) =>
    VALUES.test(part) ? (
      <span key={index} className="whitespace-nowrap font-semibold text-[#8C7550]">
        {part}
      </span>
    ) : (
      part
    )
  );
}

// Buy, sell or invest: the three journeys named in the company introduction
const journeys = ['Buy', 'Sell', 'Invest'];

/*
  First section of the About page, following the reference About page: a compact photo banner with
  the page title and breadcrumb, then the company introduction (the client's exact text) beside a
  photograph. The banner sits under the transparent navbar.
*/
function AboutIntro() {
  const [introduction, mission] = companyIntro;

  return (
    <>
      <PageBanner
        image={aboutHero.image}
        imagePosition="center 60%"
        title={
          <>
            <span className="block">Building Trust.</span>{' '}
            <span className="block text-gold">Creating Real Estate Opportunities.</span>
          </>
        }
        crumbs={[{ label: 'Home', to: '/' }, { label: 'About Us' }]}
      />

      <section className="bg-paper py-20 lg:py-28">
        <Container className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div>
            <Reveal y={16}>
              <Tag>Who We Are</Tag>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="mt-6 text-[17px] leading-[1.8] text-charcoal/80 sm:text-[18px]">{introduction}</p>
            </Reveal>
            <Reveal delay={0.14}>
              <p className="mt-6 border-l-2 border-accent pl-5 text-[15px] leading-[1.85] text-charcoal/70 sm:pl-6 sm:text-[16px]">
                <Highlighted text={mission} />
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="relative">
            <img
              src={aboutHero.image}
              alt={aboutHero.imageAlt}
              loading="lazy"
              className="aspect-[4/3] w-full rounded-xl object-cover object-[62%_center] shadow-[0_30px_60px_-40px_rgba(36,35,33,0.55)]"
            />
            <div className="absolute bottom-4 left-4 right-4 rounded-lg bg-ink/90 px-5 py-4 backdrop-blur-sm sm:right-auto sm:max-w-xs">
              <p className="text-[10px] font-semibold uppercase tracking-label text-gold">Across Pakistan</p>
              <p className="mt-1.5 font-display text-[14px] font-semibold leading-snug text-ivory">Residential &amp; Commercial Real Estate</p>
            </div>
          </Reveal>
        </Container>

        {/* Buy · Sell · Invest */}
        <Container className="mt-14 lg:mt-20">
          <Reveal className="flex flex-wrap items-center justify-between gap-x-10 gap-y-4 rounded-xl bg-ink px-6 py-5 text-[11px] font-semibold uppercase tracking-label sm:px-8">
            <p className="text-ivory/50">Your real estate journey</p>
            <ul className="flex items-center gap-6 sm:gap-10">
              {journeys.map((journey, index) => (
                <li key={journey} className="flex items-center gap-3 text-ivory/90">
                  <span className="text-gold">{String(index + 1).padStart(2, '0')}</span>
                  {journey}
                </li>
              ))}
            </ul>
            <p className="hidden text-ivory/50 md:block">Smooth · Secure · Rewarding</p>
          </Reveal>
        </Container>
      </section>
    </>
  );
}

export default AboutIntro;
