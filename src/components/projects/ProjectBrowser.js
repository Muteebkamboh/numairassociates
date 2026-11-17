import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Container, ease } from '../ui';
import Icon from '../icons';
import ProjectCard from './ProjectCard';

const unique = (values) => [...new Set(values.filter(Boolean))].sort();

// Filter field inside the search bar: a small caption above a borderless select with a fine chevron
function Select({ label, value, onChange, options, allLabel }) {
  return (
    <label className="relative block md:flex-1">
      <span className="pointer-events-none absolute left-5 top-3 text-[9px] font-semibold uppercase tracking-label text-[#8C7550]">
        {label}
      </span>
      <select
        aria-label={label}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-16 w-full cursor-pointer appearance-none border-0 bg-transparent pb-2 pl-5 pr-10 pt-6 text-[13px] font-medium text-charcoal transition-colors duration-300 hover:bg-paper focus:bg-paper focus:outline-none focus:ring-0"
      >
        <option value="">{allLabel}</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      <svg
        className="pointer-events-none absolute right-5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-charcoal/50"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        aria-hidden="true"
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
    </label>
  );
}

/*
  Search and filters above the project grid. Every control filters the cards immediately.
  Filter options come from the data, so a Status filter appears only once projects have a
  `status`, and Type / Location list only values that exist.
*/
function ProjectBrowser({ projects }) {
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('');
  const [type, setType] = useState('');
  const [city, setCity] = useState('');

  const options = useMemo(
    () => ({
      status: unique(projects.map((project) => project.status)),
      type: unique(projects.map((project) => project.type)),
      city: unique(projects.map((project) => project.city)),
    }),
    [projects]
  );

  const search = query.trim().toLowerCase();
  const visible = projects.filter(
    (project) =>
      (!search ||
        [project.name, project.location, project.shortLocation, project.city]
          .join(' ')
          .toLowerCase()
          .includes(search)) &&
      (!status || project.status === status) &&
      (!type || project.type === type) &&
      (!city || project.city === city)
  );
  const isFiltered = Boolean(search || status || type || city);
  const clearAll = () => {
    setQuery('');
    setStatus('');
    setType('');
    setCity('');
  };

  return (
    <section aria-label="Project listings" className="bg-ivory pb-24 lg:pb-32">
      <Container>
        {/* Search and filter row */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35, ease }}
          role="search"
          // One refined bar: search and filters separated by hairlines (stacked on phones)
          className="flex flex-col divide-y divide-charcoal/10 overflow-hidden rounded-[6px] border border-charcoal/10 bg-white shadow-[0_24px_48px_-36px_rgba(36,35,33,0.5)] md:flex-row md:divide-x md:divide-y-0"
        >
          <label className="relative block md:flex-[2]">
            <span className="sr-only">Search by project name or location</span>
            <Icon name="search" className="pointer-events-none absolute left-5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-[#8C7550]" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search by project name or location…"
              className="h-16 w-full border-0 bg-transparent pl-14 pr-5 text-[14px] text-charcoal placeholder:text-charcoal/40 transition-colors duration-300 hover:bg-paper focus:bg-paper focus:outline-none focus:ring-0"
            />
          </label>
          {options.status.length > 1 && (
            <Select label="Status" value={status} onChange={setStatus} options={options.status} allLabel="All statuses" />
          )}
          <Select label="Project type" value={type} onChange={setType} options={options.type} allLabel="All types" />
          <Select label="Location" value={city} onChange={setCity} options={options.city} allLabel="All locations" />
        </motion.div>

        <div className="mt-5 flex min-h-[24px] items-center justify-between text-[12px] font-medium text-taupe">
          <p aria-live="polite">
            Showing {visible.length} of {projects.length} projects
          </p>
          {isFiltered && (
            <button
              type="button"
              onClick={clearAll}
              className="uppercase tracking-[0.16em] text-charcoal underline-offset-4 transition-colors duration-300 hover:text-[#8C7550] hover:underline"
            >
              Clear filters
            </button>
          )}
        </div>

        {/* Four columns on large screens, three on laptops, two on tablets, one on phones */}
        <motion.ul layout className="mt-10 grid gap-x-6 gap-y-16 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {visible.map((project, index) => (
              <motion.li
                key={project.slug}
                layout
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.25, ease } }}
                transition={{ duration: 0.6, delay: (index % 4) * 0.08, ease }}
              >
                <ProjectCard project={project} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>

        {visible.length === 0 && (
          <div className="mx-auto max-w-md py-16 text-center">
            <p className="text-[20px] font-bold uppercase tracking-[0.06em]">No matching projects</p>
            <p className="mt-3 text-[14px] leading-relaxed text-charcoal/65">
              Try a different search or clear the filters to see all projects.
            </p>
            <button
              type="button"
              onClick={clearAll}
              className="mt-6 border border-charcoal/25 px-6 py-3 text-[11px] uppercase tracking-[0.18em] transition-colors duration-300 hover:border-charcoal hover:bg-charcoal hover:text-ivory"
            >
              Show All Projects
            </button>
          </div>
        )}
      </Container>
    </section>
  );
}

export default ProjectBrowser;
