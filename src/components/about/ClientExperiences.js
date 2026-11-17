import { commitments, testimonials } from '../../data/about';
import { Container, Eyebrow, Reveal, motionTokens } from '../ui';

/*
  Client experiences. Shows genuine testimonials from data/about.js when there are any; until
  then it shows the firm's own commitments to clients, presented as such (not as reviews).
*/
function ClientExperiences() {
  const hasTestimonials = testimonials.length > 0;

  return (
    <section className="bg-charcoal py-20 text-ivory lg:py-32">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <Reveal y={16}>
            <div className="flex items-center justify-center gap-4">
              <span className="h-px w-10 bg-gold" aria-hidden="true" />
              <Eyebrow className="text-gold">Client Experiences</Eyebrow>
              <span className="h-px w-10 bg-gold" aria-hidden="true" />
            </div>
          </Reveal>
          <Reveal delay={motionTokens.stagger}>
            <h2 className="heading-section mt-6">Trust Is Built Through Every Interaction.</h2>
          </Reveal>
          {!hasTestimonials && (
            <Reveal delay={motionTokens.stagger * 2}>
              <p className="mx-auto mt-6 max-w-xl text-[15px] leading-relaxed text-ivory/65">
                We are building our reputation one client relationship at a time. These are the
                commitments we make in every interaction.
              </p>
            </Reveal>
          )}
        </div>

        <ul className="mt-14 grid gap-5 md:grid-cols-3 lg:mt-20 lg:gap-6">
          {hasTestimonials
            ? testimonials.map((item, index) => (
                <Reveal
                  key={item.name}
                  as="li"
                  delay={index * motionTokens.stagger}
                  className="flex flex-col border border-white/10 bg-ink p-8 lg:p-10"
                >
                  <span aria-hidden="true" className="font-display text-[56px] font-extrabold leading-none text-gold/40">
                    “
                  </span>
                  <blockquote className="mt-2 flex-1 text-[16px] leading-relaxed text-ivory/80">
                    {item.quote}
                  </blockquote>
                  <p className="heading-card mt-8 text-[17px]">{item.name}</p>
                  {item.detail && <p className="mt-1 text-[12px] text-ivory/50">{item.detail}</p>}
                </Reveal>
              ))
            : commitments.map((item, index) => (
                <Reveal
                  key={item.title}
                  as="li"
                  delay={index * motionTokens.stagger}
                  className="group relative flex flex-col border border-white/10 bg-ink p-8 transition-colors duration-500 hover:border-gold/50 lg:p-10"
                >
                  <div className="flex items-center gap-4">
                    <span className="font-display text-[13px] font-semibold tracking-[0.12em] text-gold">
                      0{index + 1}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-px w-8 bg-gold/60 transition-all duration-500 group-hover:w-14 group-hover:bg-gold"
                    />
                  </div>
                  <h3 className="heading-card mt-10 text-[21px] sm:text-[22px]">{item.title}</h3>
                  <p className="mt-4 text-[15px] leading-relaxed text-ivory/65">{item.text}</p>
                  <p className="mt-auto pt-8 text-[10px] uppercase tracking-label text-ivory/35">
                    Our commitment
                  </p>
                </Reveal>
              ))}
        </ul>
      </Container>
    </section>
  );
}

export default ClientExperiences;
