import { contactDetails, footerLinks, services, socialLinks } from '../data/content';
import { portfolio } from '../data/projects';
import { Link } from '../router';
import BrandIcon from './BrandIcon';
import Icon from './icons';
import { Container, Reveal } from './ui';

function FooterColumn({ title, children }) {
  return (
    <div>
      <p className="text-[11px] uppercase tracking-label text-ink-muted/70">{title}</p>
      <ul className="mt-5 space-y-3 text-[14px]">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }) {
  return (
    <li>
      <Link
        to={href}
        className="text-ink-muted transition-colors duration-300 hover:text-ink-text"
      >
        {children}
      </Link>
    </li>
  );
}

// Phone, WhatsApp and email, each opening the right app
const contactRows = [
  { icon: <Icon name="phone" className="h-4 w-4" />, label: contactDetails.phone, href: contactDetails.phoneHref, title: 'Call' },
  {
    icon: <BrandIcon name="whatsapp" className="h-4 w-4" />,
    label: 'WhatsApp',
    href: contactDetails.whatsappHref,
    title: 'Chat on WhatsApp',
    external: true,
  },
  { icon: <Icon name="mail" className="h-4 w-4" />, label: contactDetails.email, href: contactDetails.emailHref, title: 'Email' },
];

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-ink-line bg-ink pb-24 pt-16 text-ink-text lg:pb-28 lg:pt-20">
      <Container>
        <Reveal y={16}>
          <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12">
            <div className="sm:col-span-2 lg:col-span-4">
              <Link to="/" className="font-display text-lg font-bold tracking-[0.16em]">
                NUMAIR ASSOCIATES
              </Link>
              <p className="mt-5 max-w-xs text-[14px] leading-relaxed text-ink-muted">
                Real estate consultants for plots, property and investment decisions, with
                transparent guidance from first conversation to final step.
              </p>

              {/* Say hello: direct contact */}
              <ul className="mt-8 space-y-3 text-[14px]">
                {contactRows.map((row) => (
                  <li key={row.title}>
                    <a
                      href={row.href}
                      {...(row.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="group inline-flex items-center gap-3 text-ink-text/85 transition-colors duration-300 hover:text-gold"
                    >
                      <span className="text-gold">{row.icon}</span>
                      <span className="break-all">{row.label}</span>
                      {row.external && <span className="sr-only">(opens in a new tab)</span>}
                    </a>
                  </li>
                ))}
              </ul>

              {/* Social media */}
              <ul className="mt-7 flex items-center gap-3" aria-label="Numair Associates on social media">
                {socialLinks.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${social.label} (opens in a new tab)`}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-ink-text/80 transition-colors duration-300 hover:border-gold hover:bg-gold hover:text-ink"
                    >
                      <BrandIcon name={social.icon} className="h-4 w-4" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-2 lg:col-start-6">
              <FooterColumn title="Explore">
                {footerLinks.map((link) => (
                  <FooterLink key={link.href} href={link.href}>
                    {link.label}
                  </FooterLink>
                ))}
              </FooterColumn>
            </div>

            <div className="lg:col-span-2">
              <FooterColumn title="Projects">
                <FooterLink href="/projects">All Projects</FooterLink>
                {portfolio.map((project) => (
                  <FooterLink key={project.slug} href={`/projects/${project.slug}`}>
                    {project.name}
                  </FooterLink>
                ))}
              </FooterColumn>
            </div>

            <div className="lg:col-span-2 lg:col-start-11">
              <FooterColumn title="Services">
                {services.map((service) => (
                  <FooterLink key={service.title} href="/#services">
                    {service.title}
                  </FooterLink>
                ))}
              </FooterColumn>
            </div>
          </div>

          <div className="mt-16 flex flex-col gap-3 border-t border-ink-line pt-6 text-[12px] text-ink-muted/70 sm:flex-row sm:justify-between">
            <p>© {year} Numair Associates. All rights reserved.</p>
            <p>Some photography via Pexels is representative only.</p>
          </div>
        </Reveal>
      </Container>
    </footer>
  );
}

export default Footer;
