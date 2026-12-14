import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Reveal, ease } from '../ui';
import ProjectImage from './ProjectImage';

/*
  A project's further photographs and plans (on its own page, under "What's Inside").
  The layout adapts to how many images there are, so every project looks composed:
  - 1 image:   one wide frame
  - 2 images:  two equal frames side by side
  - 3 images:  a large lead frame beside two stacked frames
  - 4 or more: a wide lead frame, then the rest in a row of three
  Photographs are cropped with `object-fit: cover` (each may set `position`); plans and visuals
  with lettering (`fit: 'plan'`) are always shown whole. Any image opens full size in a viewer.
*/

function layoutFor(count) {
  if (count === 1) return { list: 'mx-auto max-w-5xl', tile: () => 'aspect-[16/9]' };
  if (count === 2) return { list: 'grid gap-5 sm:grid-cols-2', tile: () => 'aspect-[4/3]' };
  if (count === 3) {
    return {
      list: 'grid gap-5 lg:grid-cols-12 lg:grid-rows-2',
      item: (index) => (index === 0 ? 'lg:col-span-7 lg:row-span-2' : 'lg:col-span-5'),
      tile: (index) => (index === 0 ? 'aspect-[4/3] lg:aspect-auto lg:h-full' : 'aspect-[16/10]'),
    };
  }
  return {
    list: 'grid gap-5 sm:grid-cols-2 lg:grid-cols-3',
    item: (index) => (index === 0 ? 'sm:col-span-2 lg:col-span-3' : ''),
    tile: (index) => (index === 0 ? 'aspect-[16/10] lg:aspect-[21/9]' : 'aspect-[4/3]'),
  };
}

function ExpandIcon({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7" />
    </svg>
  );
}

function Chevron({ direction, className = '' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d={direction === 'left' ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} />
    </svg>
  );
}

// Full-size viewer: Escape closes, the arrow keys move between images
function Lightbox({ visuals, index, onClose, onMove }) {
  const closeRef = useRef(null);
  const visual = visuals[index];
  const many = visuals.length > 1;

  useEffect(() => {
    const previousFocus = document.activeElement;
    closeRef.current?.focus();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = overflow;
      previousFocus?.focus?.();
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
      if (many && event.key === 'ArrowRight') onMove(1);
      if (many && event.key === 'ArrowLeft') onMove(-1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [many, onClose, onMove]);

  const roundButton =
    'flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-ivory transition-colors duration-300 hover:border-gold hover:bg-gold hover:text-ink';

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Image viewer"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 z-[60] flex flex-col bg-ink/95 backdrop-blur-sm"
      onClick={onClose}
    >
      <div className="flex items-center justify-between px-5 py-4 sm:px-8" onClick={(event) => event.stopPropagation()}>
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ivory/60">
          {many && `${index + 1} / ${visuals.length}`}
        </p>
        <button ref={closeRef} type="button" onClick={onClose} aria-label="Close image viewer" className={roundButton}>
          <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d="M3 3l10 10M13 3L3 13" />
          </svg>
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 flex-col items-center justify-center px-4 pb-6 sm:flex-row sm:px-20 sm:pb-4">
        <AnimatePresence mode="wait" initial={false}>
          <motion.figure
            key={visual.src}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.35, ease }}
            className="flex max-h-full flex-col items-center"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={visual.src}
              alt={visual.alt}
              className={`max-h-[calc(100svh-15rem)] sm:max-h-[calc(100svh-11rem)] w-auto max-w-full rounded-lg object-contain ${
                visual.fit === 'plan' ? 'bg-[#F4EFE6] p-2 sm:p-4' : ''
              }`}
            />
            <figcaption className="mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center">
              <span className="text-[13px] font-medium text-ivory/85">{visual.caption || visual.alt}</span>
              {visual.credit && (
                <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-ivory/45">Image: {visual.credit}</span>
              )}
            </figcaption>
          </motion.figure>
        </AnimatePresence>

        {/* Below the image on phones; at the sides from sm up */}
        {many && (
          <div className="mt-5 flex justify-center gap-4 sm:contents">
            <button
              type="button"
              aria-label="Previous image"
              onClick={(event) => {
                event.stopPropagation();
                onMove(-1);
              }}
              className={`${roundButton} bg-ink/60 sm:absolute sm:left-6 sm:top-1/2 sm:-translate-y-1/2`}
            >
              <Chevron direction="left" className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Next image"
              onClick={(event) => {
                event.stopPropagation();
                onMove(1);
              }}
              className={`${roundButton} bg-ink/60 sm:absolute sm:right-6 sm:top-1/2 sm:-translate-y-1/2`}
            >
              <Chevron direction="right" className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </motion.div>
  );
}

function ProjectGallery({ visuals }) {
  const [openIndex, setOpenIndex] = useState(null);
  const close = useCallback(() => setOpenIndex(null), []);
  const move = useCallback(
    (step) => setOpenIndex((current) => (current + step + visuals.length) % visuals.length),
    [visuals.length]
  );

  if (!visuals.length) return null;
  const layout = layoutFor(visuals.length);

  return (
    <>
      <ul aria-label="Project gallery" className={`mt-12 lg:mt-14 ${layout.list}`}>
        {visuals.map((visual, index) => {
          const isPlan = visual.fit === 'plan';
          return (
            <Reveal as="li" key={visual.src} delay={Math.min(index, 3) * 0.06} y={20} className={layout.item ? layout.item(index) : ''}>
              <button
                type="button"
                onClick={() => setOpenIndex(index)}
                aria-label={`View larger: ${visual.alt}`}
                className="group relative block h-full w-full overflow-hidden rounded-xl border border-white/10 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
              >
                <ProjectImage
                  src={visual.src}
                  alt={visual.alt}
                  fit={visual.fit || 'cover'}
                  position={visual.position}
                  className={layout.tile(index)}
                  imgClassName={
                    isPlan ? '' : 'transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]'
                  }
                />
                {/* Soft shade so the caption stays legible on photographs */}
                {!isPlan && (
                  <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-ink/60 to-transparent" />
                )}
                <span
                  aria-hidden="true"
                  className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-ink/70 text-ivory opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 sm:right-4 sm:top-4"
                >
                  <ExpandIcon className="h-4 w-4" />
                </span>
                <span className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center gap-2 sm:bottom-4 sm:left-4">
                  <span className="rounded-full border border-gold/60 bg-ink/75 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-gold backdrop-blur-sm">
                    {visual.caption || visual.alt}
                  </span>
                  {visual.credit && (
                    <span className="rounded-full bg-ivory/90 px-2.5 py-1 text-[9px] font-medium uppercase tracking-[0.14em] text-charcoal/70">
                      {visual.credit}
                    </span>
                  )}
                </span>
              </button>
            </Reveal>
          );
        })}
      </ul>

      <AnimatePresence>
        {openIndex !== null && <Lightbox visuals={visuals} index={openIndex} onClose={close} onMove={move} />}
      </AnimatePresence>
    </>
  );
}

export default ProjectGallery;
