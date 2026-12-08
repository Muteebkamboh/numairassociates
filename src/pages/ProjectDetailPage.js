import CtaBanner from '../components/CtaBanner';
import { prefillEnquiry } from '../components/Contact';
import {
  OutlineButton,
  PageBanner,
  ProjectDetails,
  ProjectOverview,
  WhatsInside,
} from '../components/projects/ProjectSections';
import { detailImages, directionsUrl } from '../data/projects';

/*
  One project's own page (/projects/<slug>), following the reference project pages:
  banner → Project Overview → Project Details + About the Project → What's Inside → enquiry banner.
  Only the supplied project information is shown (src/data/projects.js).
*/
function ProjectDetailPage({ project }) {
  const images = detailImages(project);
  const enquire = () =>
    prefillEnquiry({
      interest: 'Buying a plot or property',
      message: `I am interested in ${project.name}. Please share more information.`,
    });

  return (
    <div className="font-display">
      <PageBanner
        image={images.banner}
        imagePosition={project.bannerPosition}
        badge={project.type}
        title={project.name}
        subtitle={project.shortLocation}
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Projects', to: '/projects' }, { label: project.name }]}
      />

      <ProjectOverview title={project.name} paragraphs={project.overview.slice(0, 1)} image={images.overview} enquire={enquire} />

      <ProjectDetails
        items={project.info}
        title="Location & Opportunities"
        paragraphs={[...project.overview.slice(1), project.locationNote].filter(Boolean)}
        listTitle="Key Location Advantages"
        list={project.locationAdvantages}
        actions={
          <>
            <OutlineButton to="/#contact" onClick={enquire}>
              Enquire Now
            </OutlineButton>
            {project.mapQuery && <OutlineButton to={directionsUrl(project.mapQuery)}>Get Directions</OutlineButton>}
          </>
        }
      />

      <WhatsInside features={project.features} visuals={images.inside} />

      <CtaBanner
        eyebrow={project.name}
        title={`Get Expert Guidance on ${project.name}`}
        text="Our team is ready to help you make an informed decision. Contact Numair Associates for professional guidance on this project."
        buttonLabel="Enquire Now"
        onClick={enquire}
      />
    </div>
  );
}

export default ProjectDetailPage;
