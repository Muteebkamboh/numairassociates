import { useId, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link } from '../../router';
import { ArrowIcon, ease } from '../ui';

// One question: a button that expands its answer smoothly. Several can be open at once.
function FaqItem({ item }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const buttonId = `${id}-question`;
  const panelId = `${id}-answer`;

  return (
    <li className="border-b border-charcoal/15">
      <h3>
        <button
          id={buttonId}
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((value) => !value)}
          className="group flex w-full items-start justify-between gap-6 py-6 text-left"
        >
          <span
            className={`text-[16px] font-semibold leading-snug transition-colors duration-300 sm:text-[17px] ${
              open ? 'text-[#8C7550]' : 'text-charcoal group-hover:text-[#8C7550]'
            }`}
          >
            {item.question}
          </span>
          {/* Plus that turns into a minus */}
          <span
            aria-hidden="true"
            className={`relative mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 ${
              open ? 'border-accent bg-accent text-ivory' : 'border-charcoal/25 text-charcoal group-hover:border-accent'
            }`}
          >
            <span className="absolute h-px w-3 bg-current" />
            <span
              className={`absolute h-3 w-px bg-current transition-transform duration-300 ${open ? 'scale-y-0' : 'scale-y-100'}`}
            />
          </span>
        </button>
      </h3>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            role="region"
            aria-labelledby={buttonId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease }}
            className="overflow-hidden"
          >
            <div className="max-w-3xl pb-7 pr-12">
              {item.answer.map((paragraph) => (
                <p key={paragraph.slice(0, 40)} className="mt-3 font-sans text-[15px] leading-relaxed text-charcoal/75 first:mt-0">
                  {paragraph}
                </p>
              ))}
              {item.link && (
                <Link
                  to={item.link.to}
                  className="group/link mt-5 inline-flex items-center gap-2.5 border-b border-charcoal/30 pb-0.5 text-[11px] font-bold uppercase tracking-[0.16em] text-charcoal transition-colors duration-300 hover:border-[#8C7550] hover:text-[#8C7550]"
                >
                  {item.link.label}
                  <ArrowIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover/link:translate-x-0.5" />
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}

// A list of questions
function FaqAccordion({ items }) {
  return (
    <ul className="border-t border-charcoal/15">
      {items.map((item) => (
        <FaqItem key={item.question} item={item} />
      ))}
    </ul>
  );
}

export default FaqAccordion;
