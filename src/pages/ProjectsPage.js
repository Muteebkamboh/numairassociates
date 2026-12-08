import ProjectTabs from '../components/projects/ProjectTabs';
import { PageBanner } from '../components/projects/ProjectSections';
import { Container, Eyebrow, Reveal, motionTokens } from '../components/ui';
import { findProject } from '../data/projects';

// Banner photograph: one of the portfolio's own aerial views
const bannerImage = findProject('capital-smart-city-islamabad')?.image;

/*
  Projects page (/projects), following the reference portfolio page: a compact "Our Projects"
  banner, then "Featured Real Estate Projects" with ALL PROJECTS | DHA LAHORE category tabs.
  Project data: src/data/projects.js; DHA Lahore phases: src/data/dha.js.
*/
function ProjectsPage() {
  return (
    <div className="font-display">
      <PageBanner
        image={bannerImage}
        title="Our Projects"
        subtitle="Explore Pakistan’s finest real estate developments — trusted partnerships, premium locations."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Projects' }]}
      />

      {/* Featured real estate projects, with category tabs */}
      <section aria-labelledby="featured-projects-heading" className="bg-ivory py-20 lg:py-28">
        <Container>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="lg:col-span-6">
              <Reveal y={16}>
                <div className="flex items-center gap-4">
                  <span className="h-px w-10 bg-accent" aria-hidden="true" />
                  <Eyebrow className="font-semibold text-[#8C7550]">What We Offer</Eyebrow>
                </div>
              </Reveal>
              <Reveal delay={motionTokens.stagger}>
                <h2 id="featured-projects-heading" className="heading-section mt-6">
                  Featured Real Estate Projects
                </h2>
              </Reveal>
            </div>
            <Reveal delay={motionTokens.stagger * 2} className="lg:col-span-5 lg:col-start-8">
              <p className="text-[15px] leading-relaxed text-charcoal/70">
                From smart cities to luxury high-rises, Numair Associates brings you carefully
                selected real estate projects and promising investment opportunities across Pakistan.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.25} className="mt-12">
            <ProjectTabs idPrefix="projects-page" />
          </Reveal>
        </Container>
      </section>
    </div>
  );
}

export default ProjectsPage;
