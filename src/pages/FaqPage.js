import { useState } from 'react';
import FaqAccordion from '../components/faq/FaqAccordion';
import { PageBanner } from '../components/projects/ProjectSections';
import StartConversation from '../components/StartConversation';
import { Container, Eyebrow, Reveal, motionTokens } from '../components/ui';
import { faqSections } from '../data/faq';
import { Link } from '../router';

const bannerImage = `${process.env.PUBLIC_URL}/images/image2.png`;

// Project questions: a row of project names, showing one project's questions at a time
function ProjectQuestions({ groups }) {
  const [activeId, setActiveId] = useState(groups[0].id);
  const active = groups.find((group) => group.id === activeId);

  return (
    <div>
      <div role="group" aria-label="Choose a project" className="flex flex-wrap gap-2">
        {groups.map((group) => {
          const selected = group.id === activeId;
          return (
            <button
              key={group.id}
              type="button"
              aria-pressed={selected}
              onClick={() => setActiveId(group.id)}
              className={`rounded-full border px-4 py-2 text-[12px] font-semibold tracking-[0.02em] transition-colors duration-300 ${
                selected
                  ? 'border-charcoal bg-charcoal text-ivory'
                  : 'border-charcoal/20 text-charcoal/75 hover:border-charcoal hover:text-charcoal'
              }`}
            >
              {group.name}
            </button>
          );
        })}
      </div>

      <div className="mt-8 flex items-center justify-between gap-4">
        <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-taupe">{active.name}</p>
        <Link
          to={active.link.to}
          className="text-[11px] font-bold uppercase tracking-[0.16em] text-charcoal underline decoration-charcoal/30 underline-offset-4 transition-colors duration-300 hover:text-[#8C7550] hover:decoration-[#8C7550]"
        >
          {active.link.label}
        </Link>
      </div>
      {/* key gives each project its own, closed set of questions */}
      <div className="mt-4">
        <FaqAccordion key={active.id} items={active.items} />
      </div>
    </div>
  );
}

/*
  Frequently Asked Questions (/faq): a minimal layout with a sticky list of categories beside the
  questions, each answered in an accordion. Content: src/data/faq.js.
*/
function FaqPage() {
  return (
    <div className="font-display">
      <PageBanner
        image={bannerImage}
        title="Frequently Asked Questions"
        subtitle="Find helpful answers about our real estate services, projects and investment guidance."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'FAQ' }]}
      />

      <section aria-label="Questions and answers" className="bg-ivory py-20 lg:py-28">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Categories */}
          <aside className="lg:col-span-4 xl:col-span-3">
            <div className="lg:sticky lg:top-28">
              <Reveal y={16}>
                <div className="flex items-center gap-4">
                  <span className="h-px w-10 bg-accent" aria-hidden="true" />
                  <Eyebrow className="font-semibold text-[#8C7550]">Help Centre</Eyebrow>
                </div>
              </Reveal>
              <Reveal delay={motionTokens.stagger}>
                <nav aria-label="FAQ categories" className="mt-8">
                  <ol className="border-t border-charcoal/15">
                    {faqSections.map((section, index) => (
                      <li key={section.id} className="border-b border-charcoal/15">
                        <a
                          href={`#${section.id}`}
                          className="group flex items-baseline gap-4 py-4 text-[14px] font-semibold text-charcoal/75 transition-colors duration-300 hover:text-charcoal"
                        >
                          <span className="text-[11px] tracking-[0.18em] text-accent">{String.fromCharCode(65 + index)}</span>
                          {section.title}
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              </Reveal>
            </div>
          </aside>

          {/* Questions */}
          <div className="space-y-20 lg:col-span-8 xl:col-span-9">
            {faqSections.map((section, index) => (
              <section key={section.id} id={section.id} aria-labelledby={`${section.id}-heading`} className="scroll-mt-28">
                <Reveal y={16}>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-accent">
                    Category {String.fromCharCode(65 + index)}
                  </p>
                  <h2 id={`${section.id}-heading`} className="heading-section mt-3 uppercase sm:text-[28px] lg:text-[30px]">
                    {section.title}
                  </h2>
                </Reveal>
                <Reveal delay={motionTokens.stagger} y={20} className="mt-8">
                  {section.groups ? <ProjectQuestions groups={section.groups} /> : <FaqAccordion items={section.items} />}
                </Reveal>
              </section>
            ))}
          </div>
        </Container>
      </section>

      <StartConversation
        id="faq-contact"
        eyebrow="Still Have Questions?"
        title="Speak With Numair Associates"
        text="If you could not find the answer you were looking for, call or message us and we will be glad to help."
        className="bg-ivory pb-20 lg:pb-28"
      />
    </div>
  );
}

export default FaqPage;
