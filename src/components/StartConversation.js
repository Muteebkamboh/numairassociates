import { contactDetails } from '../data/content';
import BrandIcon from './BrandIcon';
import Icon from './icons';
import { Container, Eyebrow, Reveal, motionTokens } from './ui';

/*
  "Let's Start a Conversation" (homepage, below the projects): a charcoal panel with a soft gold
  glow and a fine gold frame, with two direct actions: Call Us Now and a WhatsApp icon button.
  Reused at the end of the Construction and FAQ pages with their own wording; the defaults are
  the homepage text.
*/
function StartConversation({
  id = 'start-conversation',
  eyebrow = 'Let’s Start a Conversation',
  title = 'Your Next Property Opportunity Starts Here',
  text = 'Whether you’re looking to buy, sell or explore investment opportunities, connect with Numair Associates for professional guidance.',
  className = 'bg-paper pb-20 pt-4 lg:pb-28',
}) {
  return (
    <section id={id} className={className}>
      <Container>
        <div className="relative isolate overflow-hidden rounded-2xl bg-ink px-6 py-16 text-center text-ink-text sm:px-12 lg:py-24">
          {/* Warm glow, a faint architectural grid and an inset gold frame */}
          <div aria-hidden="true" className="absolute left-1/2 top-0 -z-10 h-[420px] w-[720px] -translate-x-1/2 -translate-y-1/3 rounded-full bg-gold/[0.16] blur-[120px]" />
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]"
          />
          <div aria-hidden="true" className="pointer-events-none absolute inset-3 rounded-xl border border-gold/20 sm:inset-4" />

          <Reveal y={16}>
            <div className="flex items-center justify-center gap-4">
              <span className="h-px w-10 bg-gold" aria-hidden="true" />
              <Eyebrow className="text-gold">{eyebrow}</Eyebrow>
              <span className="h-px w-10 bg-gold" aria-hidden="true" />
            </div>
          </Reveal>
          <Reveal delay={motionTokens.stagger}>
            <h2 className="heading-section mx-auto mt-6 max-w-3xl text-ink-text">
              {title}
            </h2>
          </Reveal>
          <Reveal delay={motionTokens.stagger * 2}>
            <p className="mx-auto mt-6 max-w-xl text-[15px] leading-relaxed text-ink-muted sm:text-[16px]">
              {text}
            </p>
          </Reveal>

          <Reveal delay={motionTokens.stagger * 3} className="mt-10 flex items-center justify-center gap-4">
            <a
              href={contactDetails.phoneHref}
              aria-label={`Call Us Now: ${contactDetails.phone}`}
              className="group inline-flex h-14 items-center gap-3 rounded-full bg-gold px-8 text-[12px] font-semibold uppercase tracking-[0.18em] text-ink transition-colors duration-300 hover:bg-gold-light"
            >
              <Icon name="phone" className="h-4 w-4 transition-transform duration-300 group-hover:-rotate-12" />
              Call Us Now
            </a>
            <a
              href={contactDetails.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp Numair Associates (opens in a new tab)"
              className="flex h-14 w-14 items-center justify-center rounded-full border border-gold/50 text-ivory transition-colors duration-300 hover:border-[#25D366] hover:bg-[#25D366]"
            >
              <BrandIcon name="whatsapp" className="h-6 w-6" />
            </a>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

export default StartConversation;
