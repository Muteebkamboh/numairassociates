import { useEffect, useState } from 'react';

/*
  Minimal client-side router for the site's two pages ("/" and "/about"), using the browser
  History API, so no routing package is needed.

  Hosting note: the server must send index.html for /about (an SPA fallback). The development
  server does this automatically; most static hosts need a one-line rewrite rule.
*/

const ROUTE_EVENT = 'app:navigate';

// Current path, without a trailing slash (except for the home page)
function currentPath() {
  const path = window.location.pathname.replace(/\/+$/, '');
  return path || '/';
}

export function usePathname() {
  const [path, setPath] = useState(currentPath);

  useEffect(() => {
    const update = () => setPath(currentPath());
    window.addEventListener('popstate', update);
    window.addEventListener(ROUTE_EVENT, update);
    return () => {
      window.removeEventListener('popstate', update);
      window.removeEventListener(ROUTE_EVENT, update);
    };
  }, []);

  return path;
}

// After a page change, jump to the #section (once it has rendered) or to the top
function scrollAfterNavigation(hash) {
  if (!hash) {
    window.scrollTo({ top: 0, behavior: 'instant' });
    return;
  }
  let attempts = 0;
  const tryScroll = () => {
    const target = document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView({ behavior: 'instant', block: 'start' });
    else if (attempts++ < 30) window.requestAnimationFrame(tryScroll);
  };
  window.requestAnimationFrame(tryScroll);
}

export function navigate(to) {
  const url = new URL(to, window.location.origin);
  window.history.pushState({}, '', url.pathname + url.search + url.hash);
  window.dispatchEvent(new Event(ROUTE_EVENT));
  scrollAfterNavigation(url.hash);
}

/*
  Drop-in replacement for <a> on internal links such as "/about" or "/#contact".
  - Same page with a #section: the browser's own jump (and smooth scrolling) is kept.
  - Same page without a #section: scrolls smoothly back to the top.
  - Another page: switches page without a reload, then jumps to the section or the top.
  Ctrl/Cmd-click, middle-click and target="_blank" still behave like a normal link.
*/
export function Link({ to, onClick, children, ...props }) {
  const handleClick = (event) => {
    if (onClick) onClick(event);
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      props.target === '_blank'
    ) {
      return;
    }

    const url = new URL(to, window.location.origin);
    const samePage = (url.pathname.replace(/\/+$/, '') || '/') === currentPath();

    if (samePage && url.hash) return; // native in-page jump
    event.preventDefault();
    if (samePage) {
      window.history.pushState({}, '', url.pathname);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      navigate(to);
    }
  };

  return (
    <a href={to} onClick={handleClick} {...props}>
      {children}
    </a>
  );
}
