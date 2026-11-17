import { Link } from '../../router';

// Small uppercase breadcrumb for the Projects pages, e.g. HOME / PROJECTS / IRIS TOWER.
// `items` is a list of { label, to }; the last item is the current page and has no link.
// `tone="dark"` is for dark backgrounds; `align="left"` left-aligns it.
function Breadcrumb({ items, className = '', tone = 'light', align = 'center' }) {
  const dark = tone === 'dark';
  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol
        className={`flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] font-medium uppercase tracking-[0.2em] ${
          align === 'left' ? 'justify-start' : 'justify-center'
        } ${dark ? 'text-ivory/50' : 'text-taupe'}`}
      >
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={item.label} className="flex items-center gap-2.5">
              {isLast ? (
                <span aria-current="page" className={dark ? 'text-ivory/90' : 'text-charcoal'}>
                  {item.label}
                </span>
              ) : (
                <>
                  <Link
                    to={item.to}
                    className={`transition-colors duration-300 ${dark ? 'hover:text-gold' : 'hover:text-[#8C7550]'}`}
                  >
                    {item.label}
                  </Link>
                  <span aria-hidden="true" className={dark ? 'text-gold/70' : 'text-accent'}>
                    /
                  </span>
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export default Breadcrumb;
