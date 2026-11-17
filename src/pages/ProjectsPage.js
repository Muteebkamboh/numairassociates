import { motion } from 'framer-motion';
import Breadcrumb from '../components/projects/Breadcrumb';
import CompanyIntro from '../components/projects/CompanyIntro';
import ProjectBrowser from '../components/projects/ProjectBrowser';
import { Container, ease } from '../components/ui';
import { projects } from '../data/projects';

const TITLE = 'Projects';

/*
  Projects page (/projects), following the client's reference: a warm-white header with a large
  centred PROJECTS title and breadcrumb, a search and filter bar, then the project grid.
  The whole page uses the homepage hero's Montserrat. Project data: src/data/projects.js
*/
function ProjectsPage() {
  return (
    <div className="font-display">
      <section className="relative isolate overflow-hidden bg-ivory pb-14 pt-16 text-center sm:pt-20 lg:pb-20 lg:pt-24">
        {/* Soft gold light above the title */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 -z-10 h-full bg-[radial-gradient(ellipse_60%_55%_at_50%_0%,rgba(201,169,110,0.20),transparent_70%)]"
        />
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease }}
            className="flex items-center justify-center gap-4"
          >
            <span className="h-px w-10 bg-accent" aria-hidden="true" />
            <p className="text-[11px] font-semibold uppercase tracking-label text-[#8C7550]">Numair Associates · Portfolio</p>
            <span className="h-px w-10 bg-accent" aria-hidden="true" />
          </motion.div>

          {/* Each letter rises in turn */}
          <h1
            aria-label={TITLE}
            className="mt-6 text-[60px] font-extrabold uppercase leading-[0.9] tracking-[-0.035em] text-charcoal min-[400px]:text-[68px] sm:text-[110px] lg:text-[148px]"
          >
            {TITLE.split('').map((letter, index) => (
              <motion.span
                key={`${letter}-${index}`}
                aria-hidden="true"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 + index * 0.05, ease }}
                className="inline-block"
              >
                {letter}
              </motion.span>
            ))}
          </h1>

          <motion.span
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1, delay: 0.6, ease }}
            className="mx-auto mt-7 block h-[3px] w-20 bg-gold"
          />
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.7, ease }}
            className="mt-6"
          >
            <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Projects' }]} />
          </motion.div>
        </Container>
      </section>

      <ProjectBrowser projects={projects} />
      <CompanyIntro />
    </div>
  );
}

export default ProjectsPage;
