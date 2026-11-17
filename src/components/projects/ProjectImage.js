import { useState } from 'react';
import Icon from '../icons';

/*
  Project photograph with a graceful fallback. While no image has been added in the data file
  (or if a file fails to load), it shows a neutral placeholder instead of a broken image.
  `className` sizes the frame (e.g. aspect-[4/3]); `imgClassName` styles the photo (e.g. hover zoom).
  `fit="contain"` shows the whole image on white; `fit="plan"` shows a master plan whole on warm paper.
*/
function ProjectImage({ src, alt, className = '', imgClassName = '', fit = 'cover', priority = false }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={`${alt} (photograph coming soon)`}
        className={`flex flex-col items-center justify-center gap-3 bg-[linear-gradient(135deg,#EFE9DF_0%,#E3DACB_100%)] text-taupe ${className}`}
      >
        <Icon name="building" className="h-8 w-8 text-accent/70" />
        <span className="text-[10px] font-medium uppercase tracking-label">Photograph coming soon</span>
      </div>
    );
  }

  const frames = {
    cover: { box: 'bg-line', img: 'object-cover' },
    contain: { box: 'bg-white', img: 'object-contain p-[10%]' },
    plan: { box: 'bg-[#F4EFE6]', img: 'object-contain p-[4%]' },
  };
  const frame = frames[fit] || frames.cover;
  return (
    <div className={`overflow-hidden ${frame.box} ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        onError={() => setFailed(true)}
        className={`h-full w-full ${frame.img} ${imgClassName}`}
      />
    </div>
  );
}

export default ProjectImage;
