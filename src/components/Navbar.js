import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { contactDetails, logo, navLinks } from '../data/content';
import { Link, usePathname } from '../router';
import Icon from './icons';
import { ArrowIcon } from './ui';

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

// One line of the menu icon
const menuLine = 'absolute h-[1.5px] rounded-full transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]';

// `transparentAtTop`: the page opens on a dark hero photograph (see App.js)
function Navbar({ transparentAtTop = true }) {
  const [isOpen, setIsOpen] = useState(false);
  const { isHidden, isAtTop } = useHideOnScroll();
  const pathname = usePathname();
  const activeHref = useActiveHref(navLinks.map((link) => link.href), pathname);
  const isLinkActive = (href) => href === activeHref || isCurrentPage(href, pathname);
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

  // While the mobile menu is open, the page behind it stays still
  useEffect(() => {
    if (!isOpen) return undefined;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = overflow;
    };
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

        {/* Centre links (desktop) with a champagne-gold indicator under the active page or section
            (a softer one appears on hover).
            On smaller laptops they sit in the space between the logo and Call Us Now; from xl up
            they are centred on the page. */}
        <ul className="hidden items-center gap-6 lg:flex lg:flex-1 lg:justify-center xl:absolute xl:left-1/2 xl:flex-none xl:-translate-x-1/2 xl:gap-11">
          {navLinks.map((link) => {
            const isActive = isLinkActive(link.href);
            return (
              <li key={link.href}>
                <Link
                  to={link.href}
                  aria-current={isActive ? (link.href.includes('#') || link.href === '/' ? 'location' : 'page') : undefined}
                  className={`group relative whitespace-nowrap py-2 text-[13px] tracking-[0.04em] transition-colors duration-300 hover:text-ink-text ${
                    isActive ? 'text-ink-text' : 'text-ink-text/75'
                  }`}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-1 h-px origin-center transition-transform duration-300 ${
                      isActive ? 'scale-x-100 bg-gold' : 'scale-x-0 bg-gold/60 group-hover:scale-x-100'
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

          {/* Mobile and tablet menu control: three lines (the middle one champagne gold) that fold
              into a cross when the menu is open */}
          <button
            type="button"
            onClick={() => setIsOpen((open) => !open)}
            className={`group flex h-10 w-10 items-center justify-center rounded-full border transition-colors duration-300 lg:hidden ${
              isOpen ? 'border-gold bg-gold/10' : 'border-gold/50 hover:border-gold'
            }`}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
            aria-controls="site-menu"
          >
            <span aria-hidden="true" className="relative block h-3 w-[18px]">
              <span
                className={`${menuLine} top-0 w-full ${
                  isOpen ? 'translate-y-[5.25px] rotate-45 bg-gold' : 'bg-ink-text group-hover:bg-gold'
                }`}
              />
              <span
                className={`${menuLine} right-0 top-[5.25px] bg-gold ${isOpen ? 'w-0 opacity-0' : 'w-3/4 group-hover:w-full'}`}
              />
              <span
                className={`${menuLine} top-[10.5px] w-full ${
                  isOpen ? '-translate-y-[5.25px] -rotate-45 bg-gold' : 'bg-ink-text group-hover:bg-gold'
                }`}
              />
            </span>
          </button>
        </div>
      </nav>

      {/* Menu panel for mobile and tablet: the eight links in order, the current page in gold,
          and CALL US NOW at the bottom. Tapping a link closes it. */}
      <AnimatePresence>
        {isOpen && (
          // On tablets the panel is shorter than the screen: the page below is dimmed, and tapping it
          // closes the menu
          <motion.div
            key="menu-backdrop"
            aria-hidden="true"
            onClick={closeMenu}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-x-0 top-full hidden h-[calc(100svh-5rem)] bg-ink/60 backdrop-blur-[2px] sm:block lg:hidden"
          />
        )}
        {isOpen && (
          <motion.div
            key="menu-panel"
            id="site-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-x-0 top-full flex h-[calc(100svh-5rem)] flex-col overflow-y-auto border-b border-white/10 bg-ink text-ink-text sm:h-auto sm:max-h-[calc(100svh-5rem)] lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="px-5 pt-4 sm:px-8 sm:pt-6">
              <ul className="sm:grid sm:grid-flow-col sm:grid-cols-2 sm:grid-rows-4 sm:gap-x-10">
                {navLinks.map((link, index) => {
                  const isActive = isLinkActive(link.href);
                  return (
                    <motion.li
                      key={link.href}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.35, delay: 0.04 + index * 0.035, ease: 'easeOut' }}
                      className="border-b border-white/10"
                    >
                      <Link
                        to={link.href}
                        onClick={closeMenu}
                        aria-current={isActive ? (link.href.includes('#') || link.href === '/' ? 'location' : 'page') : undefined}
                        className={`group flex items-center justify-between gap-4 py-4 transition-colors duration-300 ${
                          isActive ? 'text-gold' : 'text-ink-text hover:text-gold'
                        }`}
                      >
                        <span className="flex items-center gap-3">
                          <span
                            aria-hidden="true"
                            className={`h-1.5 w-1.5 rounded-full transition-colors duration-300 ${
                              isActive ? 'bg-gold' : 'bg-white/15 group-hover:bg-gold/60'
                            }`}
                          />
                          <span className="font-display text-[20px] font-semibold tracking-[-0.01em] sm:text-[22px]">
                            {link.label}
                          </span>
                        </span>
                        <ArrowIcon
                          className={`h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 ${
                            isActive ? 'text-gold' : 'text-ink-text/35 group-hover:text-gold'
                          }`}
                        />
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>
            </nav>

            {/* CALL US NOW at the bottom of the menu */}
            <div className="mt-auto px-5 pb-8 pt-8 sm:px-8 sm:pb-8">
              <a
                href={contactDetails.phoneHref}
                aria-label={`Call us now: ${contactDetails.phone}`}
                className="group flex w-full items-center justify-center gap-3 rounded-full bg-gold px-6 py-4 text-[12px] font-semibold uppercase tracking-[0.18em] text-ink transition-colors duration-300 hover:bg-gold-light"
              >
                <Icon name="phone" className="h-4 w-4 transition-transform duration-300 group-hover:-rotate-12" />
                CALL US NOW
              </a>
              <p className="mt-3 text-center text-[12px] tracking-[0.06em] text-ink-muted">{contactDetails.phone}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Navbar;
