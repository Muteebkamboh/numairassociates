import { Link } from '../../router';
import { ArrowIcon } from '../ui';
import ProjectImage from './ProjectImage';

/*
  Project card, as in the reference: image on top, then the title, location, a short overview
  and a LEARN MORE link, all centred. The image and title also link to the project's page.
*/
function ProjectCard({ project }) {
  const href = `/projects/${project.slug}`;

  return (
    <article className="group flex h-full flex-col text-center">
      <Link to={href} tabIndex={-1} aria-hidden="true" className="block">
        <div className="relative overflow-hidden rounded-[4px] ring-1 ring-charcoal/[0.06] transition-shadow duration-500 group-hover:shadow-[0_24px_48px_-28px_rgba(36,35,33,0.45)]">
          <ProjectImage
            src={project.image}
            alt={project.imageAlt}
            fit={project.imageIsLogo ? 'contain' : 'cover'}
            className="aspect-[4/3]"
            imgClassName="transition-transform duration-[1.4s] ease-out group-hover:scale-[1.05]"
          />
          {/* Gold rule that draws across the bottom of the image on hover */}
          <span
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100"
          />
        </div>
      </Link>

      <h3 className="mt-6 text-[16px] font-bold uppercase leading-snug tracking-[0.06em] text-charcoal sm:text-[17px]">
        <Link to={href} className="transition-colors duration-300 hover:text-[#8C7550]">
          {project.name}
        </Link>
      </h3>
      <p className="mt-2 text-[10px] font-semibold uppercase tracking-label text-[#8C7550]">{project.shortLocation}</p>
      <p className="mx-auto mt-4 max-w-xs text-[13px] leading-relaxed text-charcoal/65">{project.summary}</p>

      <Link
        to={href}
        aria-label={`Learn more about ${project.name}`}
        className="mx-auto mt-auto inline-flex items-center gap-2.5 pt-6 text-[11px] font-semibold uppercase tracking-[0.2em] text-charcoal"
      >
        <span className="border-b border-accent/60 pb-1 transition-colors duration-300 group-hover:border-charcoal">
          Learn More
        </span>
        <ArrowIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
      </Link>
    </article>
  );
}

export default ProjectCard;
