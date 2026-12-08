import { Link } from '../router';
import ProjectTabs from './projects/ProjectTabs';
import { ArrowIcon, Container, Reveal, SectionHeader } from './ui';

/*
  Homepage "Our Projects" section, matching the Projects page: heading and introduction,
  ALL PROJECTS | DHA LAHORE category tabs above the cards, and a View All Projects link.
  Project data: src/data/projects.js; DHA Lahore phases: src/data/dha.js.
*/
function Projects() {
  return (
    <section id="projects" className="border-b border-line bg-ivory py-20 lg:py-32">
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeader eyebrow="Our Portfolio" title="Our Projects">
            From smart cities to luxury high-rises, Numair Associates brings you carefully selected
            real estate projects and promising investment opportunities across Pakistan.
          </SectionHeader>
          <Reveal>
            <Link
              to="/projects"
              className="group inline-flex shrink-0 items-center gap-3 border-b border-charcoal/30 pb-1 font-display text-[12px] font-semibold uppercase tracking-[0.18em] text-charcoal transition-colors duration-300 hover:border-accent hover:text-[#8C7550]"
            >
              View All Projects
              <ArrowIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>

        <Reveal className="mt-12 lg:mt-14">
          <ProjectTabs idPrefix="home-projects" />
        </Reveal>
      </Container>
    </section>
  );
}

export default Projects;
