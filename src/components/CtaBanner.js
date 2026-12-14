import { Link } from '../router';
import { ArrowIcon, Container, Eyebrow, Reveal, RevealImage, motionTokens } from './ui';

/*
  Closing invitation used at the end of inner pages: a contained dark photographic banner on a
  sand ground. `to` may be a page link or a web address (e.g. a WhatsApp enquiry link), which opens
  in a new tab. `onClick` can pre-fill the enquiry form (see prefillEnquiry in Contact.js).
  `image` is optional; without it the banner is plain charcoal with a soft gold glow.
  `rounded` gives the banner rounded corners (used on the About page).
*/
const buttonClass =
  'group mt-10 flex items-center justify-center gap-4 rounded-[2px] bg-gold px-8 py-4 text-[12px] font-medium uppercase tracking-[0.18em] text-ink transition-colors duration-300 hover:bg-gold-light sm:inline-flex';

function CtaBanner({ eyebrow, title, text, buttonLabel, to = '/#contact', onClick, image, rounded = false }) {
  return (
    <section className="bg-sand py-16 lg:py-24">
      <Container>
        <div className={`relative isolate overflow-hidden bg-ink text-ink-text ${rounded ? 'rounded-xl' : ''}`}>
          {image ? (
            <>
              <RevealImage src={image} alt="" className="absolute inset-0 -z-20 bg-ink" imgClassName="object-[center_45%]" />
              <div
                aria-hidden="true"
                className="absolute inset-0 -z-10 bg-gradient-to-r from-black/90 via-black/80 to-black/65 sm:via-black/70 sm:to-black/35"
              />
            </>
          ) : (
            <div
              aria-hidden="true"
              className="absolute -right-32 -top-32 -z-10 h-[420px] w-[420px] rounded-full bg-gold/15 blur-[110px]"
            />
          )}

          <div className="max-w-2xl px-6 py-16 sm:px-12 sm:py-20 lg:px-16 lg:py-28">
            <Reveal y={16}>
              <div className="flex items-center gap-4">
                <span className="h-px w-10 bg-gold" aria-hidden="true" />
                <Eyebrow className="text-gold">{eyebrow}</Eyebrow>
              </div>
            </Reveal>
            <Reveal delay={motionTokens.stagger}>
              <h2 className="heading-section mt-6 text-ink-text">{title}</h2>
            </Reveal>
            <Reveal delay={motionTokens.stagger * 2}>
              <p className="mt-6 max-w-xl text-[16px] leading-relaxed text-ink-text/75">{text}</p>
            </Reveal>
            <Reveal delay={motionTokens.stagger * 3}>
              {/^https?:/.test(to) ? (
                <a href={to} target="_blank" rel="noopener noreferrer" onClick={onClick} className={buttonClass}>
                  {buttonLabel}
                  <ArrowIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              ) : (
                <Link to={to} onClick={onClick} className={buttonClass}>
                  {buttonLabel}
                  <ArrowIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              )}
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default CtaBanner;
