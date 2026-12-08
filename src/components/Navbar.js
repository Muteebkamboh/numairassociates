import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { contactDetails, logo, navLinks, primaryLinks } from '../data/content';
import { Link, usePathname } from '../router';
import Icon from './icons';

// How far (in px) the page must move in one direction before the navbar reacts.
// This stops it flickering on slow scrolls or tiny trackpad movements.
const SCROLL_THRESHOLD = 10;
// Always show the navbar within this distance of the top of the page
const TOP_ZONE = 80;

// Hides the navbar while scrolling down and brings it back when scrolling up
function useHideOnScroll() {
  const [isHidden, setIsHidden] = useState(false);
  const [isAtTop, setIsAtTop] = useState(true);

  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;

    const update = () => {
      const y = window.scrollY;
      const delta = y - lastY;

      if (y < TOP_ZONE) {
        setIsHidden(false);
        lastY = y;
      } else if (Math.abs(delta) >= SCROLL_THRESHOLD) {
        setIsHidden(delta > 0); // moving down hides, moving up shows
        lastY = y;
      }
      setIsAtTop(y < 8);
      ticking = false;
    };

    // Read the scroll position at most once per frame
    const handleScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return { isHidden, isAtTop };
}

// The homepage section a nav link points at: "/" is the hero (#home), "/#projects" is #projects
const sectionIdFor = (href) => (href === '/' ? 'home' : href.split('#')[1]);

// On the homepage, tracks which section is in the middle of the screen for the gold
// active-link indicator. Other pages simply highlight their own link.
function useActiveHref(hrefs, pathname) {
  const [activeSection, setActiveSection] = useState(hrefs[0]);
  const isHome = pathname === '/';
  const key = hrefs.join(',');

  useEffect(() => {
    if (!isHome || !('IntersectionObserver' in window)) return undefined;
    const sections = key
      .split(',')
      .map((href) => ({ href, element: sectionIdFor(href) && document.getElementById(sectionIdFor(href)) }))
      .filter((section) => section.element);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const match = sections.find((section) => section.element === entry.target);
          if (entry.isIntersecting && match) setActiveSection(match.href);
        });
      },
      // A thin band across the middle of the viewport
      { rootMargin: '-45% 0px -50% 0px' }
    );
    sections.forEach((section) => observer.observe(section.element));
    return () => observer.disconnect();
  }, [key, isHome]);

  return isHome ? activeSection : pathname;
}

// Is this page link (not a homepage #section) for the current page or one of its sub-pages?
const isCurrentPage = (href, pathname) =>
  href !== '/' && !href.includes('#') && (pathname === href || pathname.startsWith(`${href}/`));

// `transparentAtTop`: the page opens on a dark hero photograph (see App.js)
function Navbar({ transparentAtTop = true }) {
  const [isOpen, setIsOpen] = useState(false);
  const { isHidden, isAtTop } = useHideOnScroll();
  const pathname = usePathname();
  const activeHref = useActiveHref(primaryLinks.map((link) => link.href), pathname);
  const hidden = isHidden && !isOpen; // never hide while the menu is open

  // Close the menu whenever the page changes
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // Close the menu with the Escape key
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  return (
    // Transparent over a dark hero photograph at the top of the page; otherwise (after scrolling,
    // or on pages that open on warm white) a dark bar, so the white links stay readable.
    <header
      className={`sticky top-0 z-50 border-b transition-[transform,opacity,background-color,border-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        hidden ? 'pointer-events-none -translate-y-full opacity-0' : 'translate-y-0 opacity-100'
      } ${
        transparentAtTop && isAtTop && !isOpen
          ? 'border-white/10 bg-transparent'
          : 'border-white/10 bg-ink/90 backdrop-blur-md'
      }`}
    >
      <nav
        className="relative flex h-20 items-center justify-between gap-6 px-5 sm:px-8 lg:px-14"
        aria-label="Main navigation"
      >
        <Link to="/" className="flex h-full shrink-0 items-center py-2" aria-label="Numair Associates home">
          {/* Light version of the logo (transparent background, ivory lettering) for dark backgrounds */}
          <img
            src={logo.lightSrc}
            alt={logo.alt}
            width={logo.width}
            height={logo.height}
            className="h-12 w-auto object-contain sm:h-14"
          />
        </Link>

        {/* Centre links (desktop) with a champagne-gold indicator under the active section */}
        <ul className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-7 lg:flex xl:gap-11">
          {primaryLinks.map((link) => {
            const isActive = link.href === activeHref || isCurrentPage(link.href, pathname);
            return (
              <li key={link.href}>
                <Link
                  to={link.href}
                  aria-current={isActive ? (link.href.includes('#') || link.href === '/' ? 'location' : 'page') : undefined}
                  className={`relative py-2 text-[13px] tracking-[0.04em] transition-colors duration-300 hover:text-ink-text ${
                    isActive ? 'text-ink-text' : 'text-ink-text/75'
                  }`}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-1 h-px origin-center bg-gold transition-transform duration-300 ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-3 sm:gap-4">
          {/* CALL US NOW (replaces Book a Consultation); a round phone button on phones */}
          <a
            href={contactDetails.phoneHref}
            aria-label={`Call us now: ${contactDetails.phone}`}
            className="group inline-flex h-10 w-10 items-center justify-center gap-3 rounded-full border border-gold/70 text-[12px] tracking-[0.06em] text-ink-text transition-colors duration-300 hover:border-gold hover:bg-gold hover:text-ink sm:h-auto sm:w-auto sm:px-6 sm:py-2.5"
          >
            <Icon name="phone" className="h-4 w-4 transition-transform duration-300 group-hover:-rotate-12" />
            <span className="hidden sm:inline">CALL US NOW</span>
          </a>

          {/* Mobile and tablet menu control: a plus that turns into a cross */}
          <button
            type="button"
            onClick={() => setIsOpen((open) => !open)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 text-ink-text transition-colors duration-300 hover:border-gold hover:text-gold lg:hidden"
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
            aria-controls="site-menu"
          >
            <svg
              className={`h-4 w-4 transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`}
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.25"
              aria-hidden="true"
            >
              <path d="M8 1v14M1 8h14" />
            </svg>
          </button>
        </div>
      </nav>

      {/* Full menu panel for mobile and tablet */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="site-menu"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="absolute inset-x-0 top-full h-[calc(100svh-5rem)] overflow-y-auto border-b border-white/10 bg-ink text-ink-text sm:h-auto sm:max-h-[calc(100svh-5rem)] lg:hidden"
          >
            <ul className="grid gap-x-10 px-5 py-6 sm:grid-cols-2 sm:px-8 lg:grid-cols-3 lg:px-14 lg:py-10">
              {navLinks.map((link, index) => (
                <li key={link.href} className="border-b border-white/10">
                  <Link
                    to={link.href}
                    onClick={closeMenu}
                    className="group flex items-baseline gap-4 py-4 transition-colors duration-300 hover:text-gold"
                  >
                    <span className="text-[11px] tracking-label text-gold">0{index + 1}</span>
                    <span className="font-display text-2xl font-semibold tracking-[-0.02em] lg:text-3xl">
                      {link.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Navbar;
