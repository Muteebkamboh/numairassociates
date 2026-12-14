import { useState } from 'react';
import Icon from '../icons';

/*
  Project photograph with a graceful fallback. While no image has been added in the data file
  (or if a file fails to load), it shows a neutral placeholder instead of a broken image.
  `className` sizes the frame (e.g. aspect-[4/3]); `imgClassName` styles the photo (e.g. hover zoom).
  `fit="contain"` shows the whole image on white; `fit="plan"` shows a master plan whole on warm paper.
  `position` sets the focal point of a cropped photograph (CSS object-position, e.g. 'center 60%').
  `zoom` enlarges a cropped photograph slightly (e.g. 1.07) to keep a border out of the frame;
  `zoomOrigin` is the point that stays fixed (default: the centre).
  `fit="logo"` shows logo artwork on white with a margin; with `zoom` it trims the artwork's own
  outer edges (e.g. a frame) and sets how large the logo appears.
*/
function ProjectImage({ src, alt, className = '', imgClassName = '', fit = 'cover', position, zoom, zoomOrigin, priority = false }) {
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
    logo: { box: 'bg-white p-[9%]', img: 'object-cover' },
  };
  const frame = frames[fit] || frames.cover;
  const image = (
    <img
      src={src}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      onError={() => setFailed(true)}
      style={position && frame !== frames.contain && frame !== frames.plan ? { objectPosition: position } : undefined}
      className={`h-full w-full ${frame.img} ${imgClassName}`}
    />
  );
  // The zoom sits on a wrapper, so hover effects on the photograph still work
  const zoomed =
    zoom && (frame === frames.cover || frame === frames.logo) ? (
      <div className="h-full w-full" style={{ transform: `scale(${zoom})`, transformOrigin: zoomOrigin }}>
        {image}
      </div>
    ) : (
      image
    );
  return (
    <div className={`overflow-hidden ${frame.box} ${className}`}>
      {frame === frames.logo ? <div className="h-full w-full overflow-hidden">{zoomed}</div> : zoomed}
    </div>
  );
}

export default ProjectImage;
