import { useState } from 'react';
import Icon from '../icons';

/*
  Project photograph with a graceful fallback. While no image has been added in the data file
  (or if a file fails to load), it shows a neutral placeholder instead of a broken image.
  `className` sizes the frame (e.g. aspect-[4/3]); `imgClassName` styles the photo (e.g. hover zoom).
  `fit="contain"` shows the whole image on a light panel (used for logo artwork).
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

  const contain = fit === 'contain';
  return (
    <div className={`overflow-hidden ${contain ? 'bg-white' : 'bg-line'} ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        onError={() => setFailed(true)}
        className={`h-full w-full ${contain ? 'object-contain p-[10%]' : 'object-cover'} ${imgClassName}`}
      />
    </div>
  );
}

export default ProjectImage;
