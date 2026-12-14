import { Link } from '../../router';
import { ArrowIcon } from '../ui';
import ProjectImage from './ProjectImage';

// A card links to `href` when given (e.g. a DHA phase on the DHA page), otherwise to its project page
const projectHref = (project) => project.href || `/projects/${project.slug}`;
const pad = (n) => String(n).padStart(2, '0');

/*
  Project card, following the reference portfolio cards: the image on top, then a small numbered
  label, the project name, a short description and a "Learn More" button. Used on the Projects
  page, the homepage and in "Explore More Opportunities", so every listing looks the same.
  The image and name also link to the project's page.
*/
function ProjectCard({ project, number }) {
  const href = projectHref(project);

  return (
    <article className="group isolate flex h-full flex-col overflow-hidden rounded-xl border border-charcoal/10 bg-white font-display shadow-[0_24px_48px_-40px_rgba(36,35,33,0.5)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_32px_60px_-36px_rgba(36,35,33,0.55)]">
      <Link to={href} tabIndex={-1} aria-hidden="true" className="relative block overflow-hidden">
        <ProjectImage
          src={project.image}
          alt={project.imageAlt}
          fit={project.imageFit || (project.imageIsLogo ? 'contain' : 'cover')}
          position={project.imagePosition}
          zoom={project.imageZoom}
          zoomOrigin={project.imageZoomOrigin}
          className="aspect-[4/3]"
          imgClassName="transition-transform duration-[1.4s] ease-out group-hover:scale-[1.06]"
        />
        <span
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100"
        />
      </Link>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <p className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-label text-[#8C7550]">
          <span>{project.type}</span>
          {number && (
            <>
              <span className="h-px w-5 bg-accent/60" aria-hidden="true" />
              <span>{pad(number)}</span>
            </>
          )}
        </p>
        <h3 className="mt-3 text-[18px] font-bold leading-snug text-charcoal">
          <Link to={href} className="transition-colors duration-300 hover:text-[#8C7550]">
            {project.name}
          </Link>
        </h3>
        <p className="mt-1.5 text-[11px] font-medium text-taupe">{project.shortLocation}</p>
        <p className="mt-4 line-clamp-3 text-[13px] leading-relaxed text-charcoal/65">{project.summary}</p>

        <Link
          to={href}
          aria-label={`Learn more about ${project.name}`}
          className="mt-auto self-start pt-6"
        >
          <span className="inline-flex items-center gap-3 rounded-[6px] border border-charcoal/20 px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-charcoal transition-colors duration-300 group-hover:border-charcoal group-hover:bg-charcoal group-hover:text-ivory">
            Learn More
            <ArrowIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        </Link>
      </div>
    </article>
  );
}

export default ProjectCard;
