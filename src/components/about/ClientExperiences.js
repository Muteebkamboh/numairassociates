import { commitments, testimonials } from '../../data/about';
import { DarkSectionHeader } from '../projects/ProjectSections';
import { Container, Reveal, motionTokens } from '../ui';

const card = 'flex flex-col rounded-xl border border-white/[0.08] bg-white/[0.04] p-7 lg:p-8';

/*
  Client experiences (dark), laid out like the reference's "What they say". Shows genuine
  testimonials from data/about.js when there are any; until then it shows the firm's own
  commitments to clients, presented as such (not as reviews).
*/
function ClientExperiences() {
  const hasTestimonials = testimonials.length > 0;

  return (
    <section className="bg-ink py-20 text-ivory lg:py-28">
      <Container>
        <DarkSectionHeader
          tag="Client Experiences"
          title="Trust Is Built Through Every Interaction."
          text={
            hasTestimonials
              ? undefined
              : 'We are building our reputation one client relationship at a time. These are the commitments we make in every interaction.'
          }
        />

        <ul className="mt-12 grid gap-5 md:grid-cols-3 lg:mt-14">
          {hasTestimonials
            ? testimonials.map((item, index) => (
                <Reveal key={item.name} as="li" delay={index * motionTokens.stagger} className={card}>
                  <span aria-hidden="true" className="text-[44px] font-extrabold leading-none text-gold/50">
                    “
                  </span>
                  <blockquote className="mt-1 flex-1 text-[15px] italic leading-relaxed text-ivory/75">{item.quote}</blockquote>
                  <p className="heading-card mt-7 text-[16px]">{item.name}</p>
                  {item.detail && <p className="mt-1 text-[12px] text-ivory/50">{item.detail}</p>}
                </Reveal>
              ))
            : commitments.map((item, index) => (
                <Reveal key={item.title} as="li" delay={index * motionTokens.stagger} className={card}>
                  <span className="text-[13px] font-semibold tracking-[0.12em] text-gold">0{index + 1}</span>
                  <h3 className="heading-card mt-5 text-[18px] uppercase tracking-[0.02em] text-ivory">{item.title}</h3>
                  <p className="mt-3 text-[14px] leading-relaxed text-ivory/65">{item.text}</p>
                  <p className="mt-auto pt-7 text-[10px] uppercase tracking-label text-ivory/35">Our commitment</p>
                </Reveal>
              ))}
        </ul>
      </Container>
    </section>
  );
}

export default ClientExperiences;
