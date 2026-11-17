import ProjectHero from '../components/projects/ProjectHero';
import {
  ProjectGallery,
  ProjectInfo,
  ProjectLocation,
  ProjectOverview,
  RelatedProjects,
  WhatsInside,
} from '../components/projects/ProjectSections';
import { detailImages, relatedProjects } from '../data/projects';

const fact = (info, ...labels) => info.find((item) => labels.includes(item.label));

// Up to three supplied facts for the hero, and the approval (or category) for the image badge
function heroDetails(info) {
  const badge = fact(info, 'Approval / NOC') || fact(info, 'Project Category');
  const facts = [
    fact(info, 'Developer'),
    fact(info, 'Total Area', 'Total Land Area'),
    fact(info, 'Master Planner', 'Project Type', 'Payment Plan'),
  ].filter(Boolean);
  return { badge, facts };
}

// One project's own page (/projects/<slug>); the project comes from src/data/projects.js
function ProjectDetailPage({ project }) {
  const images = detailImages(project);
  const { badge, facts } = heroDetails(project.info);

  return (
    <div className="font-display">
      <ProjectHero
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Projects', to: '/projects' }, { label: project.name }]}
        eyebrow={`${project.type} · ${project.shortLocation}`}
        title={project.name}
        intro={project.summary}
        image={project.image}
        imageAlt={project.imageAlt}
        imageIsLogo={project.imageIsLogo}
        credit={project.credit}
        facts={facts}
        badge={badge}
      />
      <ProjectOverview paragraphs={project.overview} image={images.overview} />
      <ProjectInfo items={project.info} name={project.name} />
      <ProjectLocation project={project} />
      <WhatsInside features={project.features} visuals={images.inside} name={project.name} />
      <ProjectGallery images={project.gallery} name={project.name} />
      <RelatedProjects projects={relatedProjects(project)} />
    </div>
  );
}

export default ProjectDetailPage;
