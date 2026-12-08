import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { dhaPhaseCards } from '../../data/dha';
import { projects } from '../../data/projects';
import { ease } from '../ui';
import ProjectCard from './ProjectCard';

// The two categories: the seven projects, and DHA Lahore's seven phase groups
const tabs = [
  { id: 'all', label: 'All Projects', items: projects },
  { id: 'dha', label: 'DHA Lahore', items: dhaPhaseCards },
];

/*
  Category tabs (ALL PROJECTS | DHA LAHORE) above a grid of project cards, following the
  reference portfolio page. Used on the Projects page and the homepage. `idPrefix` keeps the
  tab ids unique if the component appears more than once.
*/
function ProjectTabs({ idPrefix = 'projects' }) {
  const [active, setActive] = useState('all');
  const buttons = useRef([]);
  const current = tabs.find((tab) => tab.id === active);

  // Arrow keys move between the tabs, as in a standard tab list
  const handleKeyDown = (event, index) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    const next = (index + (event.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length;
    setActive(tabs[next].id);
    buttons.current[next]?.focus();
  };

  return (
    <div>
      <div
        role="tablist"
        aria-label="Project categories"
        className="flex flex-wrap items-center gap-2 rounded-full border border-charcoal/10 bg-white p-1.5 shadow-[0_18px_40px_-32px_rgba(36,35,33,0.5)] sm:inline-flex"
      >
        {tabs.map((tab, index) => {
          const isActive = tab.id === active;
          return (
            <button
              key={tab.id}
              ref={(el) => (buttons.current[index] = el)}
              type="button"
              role="tab"
              id={`${idPrefix}-tab-${tab.id}`}
              aria-selected={isActive}
              aria-controls={`${idPrefix}-panel`}
              tabIndex={isActive ? 0 : -1}
              onClick={() => setActive(tab.id)}
              onKeyDown={(event) => handleKeyDown(event, index)}
              className={`relative flex-1 whitespace-nowrap rounded-full px-4 py-3 font-display text-[10px] font-semibold uppercase tracking-[0.14em] transition-colors duration-300 sm:flex-none sm:px-8 sm:text-[11px] sm:tracking-[0.2em] ${
                isActive ? 'text-ivory' : 'text-charcoal/60 hover:text-charcoal'
              }`}
            >
              {/* The highlight slides between tabs */}
              {isActive && (
                <motion.span
                  layoutId={`${idPrefix}-tab-highlight`}
                  aria-hidden="true"
                  className="absolute inset-0 -z-0 rounded-full bg-charcoal"
                  transition={{ duration: 0.45, ease }}
                />
              )}
              <span className="relative">
                {tab.label}
                <span className={`ml-2 text-[10px] ${isActive ? 'text-gold' : 'text-taupe'}`}>{tab.items.length}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div role="tabpanel" id={`${idPrefix}-panel`} aria-labelledby={`${idPrefix}-tab-${active}`} className="mt-12">
        <AnimatePresence mode="wait" initial={false}>
          <motion.ul
            key={active}
            aria-label={current.label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8, transition: { duration: 0.2 } }}
            transition={{ duration: 0.5, ease }}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          >
            {current.items.map((item, index) => (
              <motion.li
                key={item.slug}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: (index % 4) * 0.07, ease }}
              >
                <ProjectCard project={item} number={index + 1} />
              </motion.li>
            ))}
          </motion.ul>
        </AnimatePresence>
      </div>
    </div>
  );
}

export default ProjectTabs;
