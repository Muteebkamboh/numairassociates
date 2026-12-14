import { render, screen, fireEvent, within, waitFor } from '@testing-library/react';
import App from './App';

// jsdom has no scrolling; the router calls these after switching pages
beforeAll(() => {
  window.scrollTo = jest.fn();
  window.open = jest.fn(); // the enquiry form opens WhatsApp in a new tab
  Element.prototype.scrollIntoView = jest.fn();
});

// Every test starts on the homepage
afterEach(() => window.history.pushState({}, '', '/'));

test('renders the hero heading', () => {
  render(<App />);
  const heading = screen.getByRole('heading', { level: 1 });
  expect(heading).toHaveTextContent(/the right property\.? a smarter investment/i);
});

test('renders the seven projects, six services and the CEO section', () => {
  render(<App />);
  const projects = document.getElementById('projects');
  expect(within(projects).getAllByRole('article')).toHaveLength(7);

  const services = document.getElementById('services');
  expect(within(services).getAllByRole('listitem')).toHaveLength(6);

  expect(screen.getByRole('heading', { name: 'Numair Naseer Khan' })).toBeInTheDocument();
});

test('hero has no featured property card and the navbar shows the logo', () => {
  render(<App />);
  expect(screen.queryByText(/featured property/i)).not.toBeInTheDocument();
  expect(screen.queryByText(/illustrative price/i)).not.toBeInTheDocument();
  expect(screen.getByRole('img', { name: /numair associates/i })).toBeInTheDocument();
});

test('enquiry form shows errors when empty, then opens WhatsApp with the details', () => {
  render(<App />);
  const submit = screen.getByRole('button', { name: /send enquiry/i });
  fireEvent.click(submit);

  expect(screen.getByText('Please enter your full name.')).toBeInTheDocument();
  expect(screen.getByLabelText('Email address')).toHaveAttribute('aria-invalid', 'true');
  expect(screen.getByRole('status')).toHaveTextContent(/correct the highlighted fields/i);

  fireEvent.change(screen.getByLabelText('Full name'), { target: { value: 'Ayesha Khan' } });
  fireEvent.change(screen.getByLabelText('Email address'), {
    target: { value: 'ayesha@example.com' },
  });
  fireEvent.change(screen.getByLabelText('Message'), {
    target: { value: 'I would like to view a family home.' },
  });
  fireEvent.click(submit);

  // Send Enquiry opens WhatsApp on the official number with the general message and the details
  const expected = [
    'Hello Numair Associates, I would like to know more about your real estate services.',
    '',
    'Name: Ayesha Khan',
    'Email: ayesha@example.com',
    'Enquiry type: Buying a plot or property',
    'Message: I would like to view a family home.',
  ].join('\n');
  const href = `https://wa.me/923181055182?text=${encodeURIComponent(expected)}`;
  expect(window.open).toHaveBeenCalledWith(href, '_blank', 'noopener,noreferrer');
  expect(screen.getByRole('status')).toHaveTextContent(/WhatsApp has opened with your enquiry/i);
  expect(screen.getByRole('link', { name: /continue on WhatsApp/ })).toHaveAttribute('href', href);
});

test('menu button opens the site menu', () => {
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name: /open menu/i }));
  expect(document.getElementById('site-menu')).toBeInTheDocument();
});

test('property category links prefill the enquiry form', async () => {
  render(<App />);
  fireEvent.click(screen.getByRole('link', { name: /houses & residences/i }));
  expect(screen.getByLabelText('Message')).toHaveValue('I would like to explore houses and residences.');
  expect(screen.getByLabelText('Enquiry type')).toHaveValue('Buying a plot or property');
  expect(screen.getByText('Purpose Before Property')).toBeInTheDocument();
  // Let jsdom finish the link's #contact jump before the next test changes page
  await new Promise((resolve) => setTimeout(resolve, 0));
});

test('the About link opens the About page and back again', async () => {
  render(<App />);
  fireEvent.click(screen.getAllByRole('link', { name: 'About' })[0]);
  expect(
    await screen.findByRole('heading', { level: 1, name: /building trust\. creating real estate opportunities\./i })
  ).toBeInTheDocument();
  expect(window.location.pathname).toBe('/about');
  expect(screen.getByRole('heading', { name: 'A Message From Our Leadership' })).toBeInTheDocument();
  expect(screen.getByText('Numair Naseer Khan')).toBeInTheDocument();
  expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);

  // The closing call to action returns to the homepage enquiry form
  const ctaLinks = screen.getAllByRole('link', { name: /book a consultation/i });
  fireEvent.click(ctaLinks[ctaLinks.length - 1]);
  expect(await screen.findByLabelText('Message')).toBeInTheDocument();
  expect(window.location.pathname).toBe('/');
  expect(window.location.hash).toBe('#contact');
});

test('visiting /about directly shows the About page with its breadcrumb', () => {
  window.history.pushState({}, '', '/about');
  render(<App />);
  expect(screen.getByRole('navigation', { name: 'Breadcrumb' })).toHaveTextContent('Home/About Us');

  // The first section presents the company introduction exactly, with the values highlighted
  expect(screen.getByText(/^Numair Associates is a professional real estate agency committed to providing reliable property solutions/)).toBeInTheDocument();
  ['integrity', 'transparency', 'professionalism'].forEach((value) =>
    expect(screen.getByText(value)).toHaveClass('font-semibold')
  );
  expect(screen.getByText('Who We Are')).toBeInTheDocument();
  expect(document.title).toBe('About Us — Numair Associates');

  // Only About content: none of the homepage sections or the enquiry form
  ['home', 'projects', 'plots', 'consultation', 'contact'].forEach((id) =>
    expect(document.getElementById(id)).toBeNull()
  );
  expect(screen.queryByLabelText('Message')).not.toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Our Mission' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /services designed around your property goals/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /trust is built through every interaction/i })).toBeInTheDocument();

  // The breadcrumb's Home link returns to the homepage
  fireEvent.click(within(screen.getByRole('navigation', { name: 'Breadcrumb' })).getByRole('link', { name: 'Home' }));
  expect(window.location.pathname).toBe('/');
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/the right property/i);
});

const PROJECT_NAMES = [
  'Lahore Smart City',
  'Al Kabir Town Phase 2',
  'Capital Smart City Islamabad',
  'IRIS Tower',
  'Union Town, Lahore',
  'Bahria Orchard Lahore',
  'HS Prime Tower Lahore',
];
const DHA_PHASES = [
  'DHA Lahore \u2014 Phases 1 to 5',
  'DHA Lahore \u2014 Phase 6',
  'DHA Lahore \u2014 Phase 7',
  'DHA Lahore \u2014 Phase 8',
  'DHA Lahore \u2014 Phase 9 Town',
  'DHA Lahore \u2014 Phase 9 Prism',
  'DHA Lahore \u2014 Phase 10',
];
const cardNames = (container) =>
  within(container)
    .getAllByRole('article')
    .map((card) => within(card).getByRole('heading', { level: 3 }).textContent);

test('the homepage Our Projects section has working ALL PROJECTS and DHA LAHORE tabs', async () => {
  render(<App />);
  const section = document.getElementById('projects');
  expect(within(section).getByRole('heading', { level: 2, name: 'Our Projects' })).toBeInTheDocument();
  const tabs = within(section).getAllByRole('tab');
  expect(tabs.map((tab) => tab.textContent.replace(/\d+$/, ''))).toEqual(['All Projects', 'DHA Lahore']);
  expect(tabs[0]).toHaveAttribute('aria-selected', 'true');

  // ALL PROJECTS: the seven projects, no DHA phases
  expect(cardNames(within(section).getByRole('list', { name: 'All Projects' }))).toEqual(PROJECT_NAMES);
  expect(within(section).getByRole('link', { name: 'Learn more about IRIS Tower' })).toHaveAttribute('href', '/projects/iris-tower');

  // DHA LAHORE: the seven phase groups, each linking to its phase on the DHA page
  fireEvent.click(tabs[1]);
  expect(tabs[1]).toHaveAttribute('aria-selected', 'true');
  const dhaList = await within(section).findByRole('list', { name: 'DHA Lahore' }, { timeout: 3000 });
  expect(cardNames(dhaList)).toEqual(DHA_PHASES);
  expect(within(dhaList).getByRole('link', { name: 'Learn more about DHA Lahore \u2014 Phase 6' })).toHaveAttribute(
    'href',
    '/projects/dha-lahore#phase-6'
  );
  expect(within(section).queryAllByText('Photograph coming soon')).toHaveLength(0);

  fireEvent.click(within(section).getByRole('link', { name: /view all projects/i }));
  expect(await screen.findByRole('heading', { level: 1, name: 'Our Projects' })).toBeInTheDocument();
  expect(window.location.pathname).toBe('/projects');
}, 15000);

test('the Projects navbar link opens the Projects page from the top, with the What We Offer tabs', async () => {
  render(<App />);
  const nav = screen.getByRole('navigation', { name: 'Main navigation' });
  const projectsLink = within(nav).getByRole('link', { name: 'Projects' });
  expect(projectsLink).toHaveAttribute('href', '/projects');
  expect(document.getElementById('projects-menu')).toBeNull();

  window.scrollTo.mockClear();
  fireEvent.click(projectsLink);
  expect(await screen.findByRole('heading', { level: 1, name: 'Our Projects' })).toBeInTheDocument();
  expect(window.location.pathname).toBe('/projects');
  expect(window.location.hash).toBe('');
  expect(window.scrollTo).toHaveBeenCalledWith(expect.objectContaining({ top: 0 }));
  expect(within(nav).getByRole('link', { name: 'Projects' })).toHaveAttribute('aria-current', 'page');
  expect(
    screen.getByText('Explore Pakistan’s finest real estate developments — trusted partnerships, premium locations.')
  ).toBeInTheDocument();
  expect(screen.getByRole('navigation', { name: 'Breadcrumb' })).toHaveTextContent('Home/Projects');

  // The exact section content, and no separate Featured Projects heading
  expect(screen.getByText('What We Offer')).toBeInTheDocument();
  expect(screen.getByRole('heading', { level: 2, name: 'Featured Real Estate Projects' })).toBeInTheDocument();
  expect(
    screen.getByText(/^From smart cities to luxury high-rises, Numair Associates brings you carefully selected real estate projects/)
  ).toBeInTheDocument();
  expect(screen.queryByRole('heading', { name: 'Featured Projects' })).not.toBeInTheDocument();
  expect(screen.queryByText(/masters real estate/i)).not.toBeInTheDocument();

  // ALL PROJECTS: seven cards with Learn More links and relevant images
  const all = screen.getByRole('list', { name: 'All Projects' });
  expect(cardNames(all)).toEqual(PROJECT_NAMES);
  PROJECT_NAMES.forEach((name) =>
    expect(within(all).getByRole('link', { name: `Learn more about ${name}` })).toHaveAttribute(
      'href',
      expect.stringMatching(/^\/projects\/[a-z0-9-]+$/)
    )
  );
  expect(within(all).getAllByAltText('IRIS Tower, a mixed-use high-rise in Al Kabir Downtown, Lahore').length).toBe(1);
  // The two smart cities' card images are cropped like the other cards
  ['Lahore Smart City', 'Landmark building and lake at Capital Smart City'].forEach((alt) =>
    expect(within(all).getByAltText(alt)).toHaveClass('object-cover')
  );

  // DHA LAHORE: seven phase cards, with the official phase images (plans shown whole)
  fireEvent.click(screen.getByRole('tab', { name: /dha lahore/i }));
  const dhaList = await screen.findByRole('list', { name: 'DHA Lahore' }, { timeout: 3000 });
  expect(cardNames(dhaList)).toEqual(DHA_PHASES);
  expect(within(dhaList).getAllByAltText('Official master plan, Phase VII')[0]).toHaveClass('object-contain');
  expect(screen.queryByRole('list', { name: 'All Projects' })).not.toBeInTheDocument();
  expect(screen.queryAllByText('Photograph coming soon')).toHaveLength(0);

  // Only the reference sections: no search box or extra promotional sections
  expect(screen.queryByRole('searchbox')).not.toBeInTheDocument();
  expect(screen.queryByText(/looking for something specific/i)).not.toBeInTheDocument();
  ['home', 'contact'].forEach((id) => expect(document.getElementById(id)).toBeNull());
}, 15000);

test('Learn More opens a project page with only the reference sections', async () => {
  window.history.pushState({}, '', '/projects');
  render(<App />);
  fireEvent.click(within(screen.getByRole('list', { name: 'All Projects' })).getByRole('link', { name: 'Learn more about IRIS Tower' }));

  expect(await screen.findByRole('heading', { level: 1, name: 'IRIS Tower' })).toBeInTheDocument();
  expect(window.location.pathname).toBe('/projects/iris-tower');
  expect(document.title).toBe('IRIS Tower — Numair Associates');
  expect(screen.getByRole('navigation', { name: 'Breadcrumb' })).toHaveTextContent('Home/Projects/IRIS Tower');

  // Banner, overview, details + about, What's Inside and the closing enquiry banner — nothing else
  expect(screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent)).toEqual([
    'IRIS Tower',
    'Location & Opportunities',
    'What’s Inside',
    'Get Expert Guidance on IRIS Tower',
  ]);
  expect(screen.getByText('Project Overview')).toBeInTheDocument();
  expect(screen.getByText('Project Details')).toBeInTheDocument();
  expect(screen.queryByText(/interested in this project/i)).not.toBeInTheDocument();
  expect(document.querySelector('iframe')).toBeNull();
  expect(screen.queryAllByRole('link', { name: /^Learn more about / })).toHaveLength(0);

  // Only the supplied facts
  expect(screen.getAllByText('Lumina Developers (Pvt.) Ltd.').length).toBeGreaterThan(0);
  expect(screen.getAllByText('4 Years').length).toBeGreaterThan(0);
  expect(screen.queryByText('Master Planner')).not.toBeInTheDocument();
  expect(screen.getByText('Four-Year Payment Plan')).toBeInTheDocument();

  // The inside photograph (the lobby) beside the overview; the card photograph is not repeated
  expect(screen.getByRole('img', { name: 'Reception lobby of IRIS Tower' })).toBeInTheDocument();
  expect(screen.queryByRole('img', { name: /^IRIS Tower, a mixed-use high-rise/ })).not.toBeInTheDocument();
  screen.getAllByRole('link', { name: /enquire now/i }).forEach((link) =>
    expect(link).toHaveAttribute('href', expect.stringMatching(/^https:\/\/wa\.me\/923181055182\?text=/))
  );
});

test('HS Prime Tower has its own page with only the supplied information', () => {
  window.history.pushState({}, '', '/projects/hs-prime-tower-lahore');
  render(<App />);
  expect(screen.getByRole('heading', { level: 1, name: 'HS Prime Tower Lahore' })).toBeInTheDocument();
  expect(screen.getAllByText('Hafiz Sajjad Builders').length).toBeGreaterThan(0);
  expect(screen.getAllByText('Approximately 5 Kanal').length).toBeGreaterThan(0);
  expect(screen.getAllByText('Mixed-Use High-Rise Development').length).toBeGreaterThan(0);
  expect(screen.getByText('Hotel Suites')).toBeInTheDocument();
  ['Payment Plan', 'Approval / NOC', 'Master Planner'].forEach((label) => expect(screen.queryByText(label)).not.toBeInTheDocument());
});

test('official project images are shown with their source credit', () => {
  window.history.pushState({}, '', '/projects/union-town-lahore');
  render(<App />);
  expect(screen.getByRole('heading', { level: 1, name: 'Union Town, Lahore' })).toBeInTheDocument();
  expect(screen.getByRole('img', { name: 'Commercial boulevard and clock tower at Union Town, Lahore' })).toBeInTheDocument();
  expect(screen.getAllByText('Union Town').length).toBeGreaterThan(0); // credit beside the official image
  expect(screen.getByRole('img', { name: 'Official location map of Union Town and its surroundings' })).toHaveClass('object-contain');
  expect(screen.getByText('Key Location Advantages')).toBeInTheDocument();
  expect(screen.getByText('Sports Complex')).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /get directions/i })).toHaveAttribute(
    'href',
    expect.stringContaining('https://www.google.com/maps/dir/?api=1&destination=Union%20Town')
  );
});

test('Al Kabir Town Phase 2 shows its aerial view, entrance gate and official master plan', () => {
  window.history.pushState({}, '', '/projects/al-kabir-town-phase-2');
  render(<App />);
  expect(screen.getAllByRole('img', { name: 'Aerial view of Al-Kabir Town Phase II, Lahore' }).length).toBeGreaterThan(0);
  expect(screen.getByRole('img', { name: 'Entrance gate of Al-Kabir Town' })).toBeInTheDocument();
  expect(screen.getByRole('img', { name: 'Official master plan of Al-Kabir Town Phase II' })).toHaveClass('object-contain');
});

test('a DHA LAHORE phase card opens the DHA page with all seven phase groups and no Learn More links', async () => {
  window.history.pushState({}, '', '/projects');
  render(<App />);
  fireEvent.click(screen.getByRole('tab', { name: /dha lahore/i }));
  const dhaList = await screen.findByRole('list', { name: 'DHA Lahore' }, { timeout: 3000 });
  fireEvent.click(within(dhaList).getByRole('link', { name: 'Learn more about DHA Lahore \u2014 Phase 6' }));

  expect(await screen.findByRole('heading', { level: 1, name: 'DHA Lahore' })).toBeInTheDocument();
  expect(window.location.pathname).toBe('/projects/dha-lahore');
  expect(window.location.hash).toBe('#phase-6');
  expect(document.getElementById('phase-6')).not.toBeNull();
  expect(screen.getAllByText('Approximately 160,000 Kanal').length).toBeGreaterThan(0);
  expect(screen.getByRole('heading', { level: 2, name: 'Explore DHA Lahore Phases' })).toBeInTheDocument();

  const phases = within(document.getElementById('phases')).getAllByRole('article');
  expect(phases.map((phase) => within(phase).getByRole('heading', { level: 3 }).textContent)).toEqual([
    'DHA Lahore — Phases 1 to 5',
    'DHA Lahore — Phase 6',
    'DHA Lahore — Phase 7',
    'DHA Lahore — Phase 8',
    'DHA Lahore — Phase 9 Town',
    'DHA Lahore — Phase 9 Prism',
    'DHA Lahore — Phase 10',
  ]);
  phases.forEach((phase) => expect(within(phase).queryAllByRole('link')).toHaveLength(0));
  // Every phase has its own official DHA image (photograph, master plan or concept visual)
  expect(phases.map((phase) => within(phase).getByRole('img').getAttribute('alt'))).toEqual([
    'The Defence Club, J-Sector, Phase I',
    'Capt Fasih Babar Amin Shaheed Sports Complex, Phase 6',
    'Official master plan, Phase VII',
    'Lemniscate Club, Phase 8',
    'Official master plan, DHA Town Phase IX',
    'Official master plan, Phase IX (Prism)',
    'Official concept visual, Phase X',
  ]);
  expect(within(document.getElementById('phases')).queryByText(/learn more/i)).not.toBeInTheDocument();
  expect(screen.getByRole('img', { name: 'DHA Lahore logo' })).toHaveClass('object-contain');
});

test('WhatsApp, Call Now, email and social links open the right apps on every page', () => {
  const WHATSAPP =
    'https://wa.me/923181055182?text=Hello%20Numair%20Associates%2C%20I%20am%20interested%20in%20your%20real%20estate%20services.%20I%20would%20like%20to%20get%20more%20information.';
  ['/', '/about', '/projects', '/projects/iris-tower', '/projects/dha-lahore', '/construction', '/news', '/news/why-location-matters-in-real-estate', '/faq'].forEach((path) => {
    window.history.pushState({}, '', path);
    const { unmount } = render(<App />);

    // One floating WhatsApp button, opening the chat in a new tab with the message pre-filled
    const whatsapp = screen.getByRole('link', { name: 'Chat with Numair Associates on WhatsApp (opens in a new tab)' });
    expect(whatsapp).toHaveAttribute('href', WHATSAPP);
    expect(whatsapp).toHaveAttribute('target', '_blank');
    expect(whatsapp).toHaveAttribute('rel', expect.stringContaining('noopener'));

    // One Call Now button in the navbar
    const nav = screen.getByRole('navigation', { name: 'Main navigation' });
    expect(within(nav).getAllByRole('link', { name: /^Call us now/i })).toHaveLength(1);
    expect(within(nav).getByRole('link', { name: /^Call us now/i })).toHaveAttribute('href', 'tel:+923181055182');

    // Footer: phone, email and social profiles
    const footer = document.querySelector('footer');
    expect(within(footer).getByRole('link', { name: /\+92 318 1055182/ })).toHaveAttribute('href', 'tel:+923181055182');
    expect(within(footer).getByRole('link', { name: /propertynumairkhan@gmail\.com/ })).toHaveAttribute(
      'href',
      'mailto:propertynumairkhan@gmail.com'
    );
    const facebook = within(footer).getByRole('link', { name: 'Facebook (opens in a new tab)' });
    expect(facebook).toHaveAttribute('href', 'https://www.facebook.com/share/1CSCWPLfa6/?mibextid=wwXIfr');
    expect(facebook).toHaveAttribute('target', '_blank');
    expect(within(footer).getByRole('link', { name: 'Instagram (opens in a new tab)' })).toHaveAttribute(
      'href',
      'https://www.instagram.com/numair_associates?hvrq=MTJjMzJiNjl6ZW9zaQ%3D%3D&utm_source=qr'
    );
    expect(within(footer).queryByText(/contact details coming soon/i)).not.toBeInTheDocument();
    unmount();
  });

  // The homepage contact section lists the same details as working links
  window.history.pushState({}, '', '/');
  render(<App />);
  const contact = document.getElementById('contact');
  expect(within(contact).getByRole('link', { name: 'propertynumairkhan@gmail.com' })).toHaveAttribute('href', 'mailto:propertynumairkhan@gmail.com');
  const numbers = within(contact).getAllByRole('link', { name: '+92 318 1055182' });
  expect(numbers.map((link) => link.getAttribute('href'))).toEqual(['tel:+923181055182', WHATSAPP]);
  expect(screen.queryByText(/to be confirmed/i)).not.toBeInTheDocument();
});

test('Construction, News and FAQ are linked from the navbar, the mobile menu and the footer', async () => {
  render(<App />);
  const nav = screen.getByRole('navigation', { name: 'Main navigation' });
  const footer = document.querySelector('footer');
  [
    ['Construction', '/construction'],
    ['News', '/news'],
    ['FAQ', '/faq'],
  ].forEach(([label, href]) => {
    expect(within(nav).getByRole('link', { name: label })).toHaveAttribute('href', href);
    expect(within(footer).getAllByRole('link', { name: label }).map((link) => link.getAttribute('href'))).toContain(href);
  });

  fireEvent.click(screen.getByRole('button', { name: /open menu/i }));
  const menu = document.getElementById('site-menu');
  expect(within(menu).getByRole('link', { name: /Construction/ })).toHaveAttribute('href', '/construction');

  // Each navbar link opens its page from the top, with its banner heading
  const pages = [
    ['Construction', 'Construction & Development'],
    ['News', 'Real Estate News & Insights'],
    ['FAQ', 'Frequently Asked Questions'],
  ];
  for (const [label, heading] of pages) {
    window.scrollTo.mockClear();
    fireEvent.click(within(screen.getByRole('navigation', { name: 'Main navigation' })).getByRole('link', { name: label }));
    expect(await screen.findByRole('heading', { level: 1, name: heading })).toBeInTheDocument();
    expect(window.scrollTo).toHaveBeenCalledWith({ top: 0, behavior: 'instant' });
    const current = within(screen.getByRole('navigation', { name: 'Main navigation' })).getByRole('link', { name: label });
    expect(current).toHaveAttribute('aria-current', 'page');
  }
});

test('the Construction page explains the six stages as guidance, with Call Us Now and WhatsApp', () => {
  window.history.pushState({}, '', '/construction');
  render(<App />);
  expect(document.title).toBe('Construction & Development — Numair Associates');
  expect(
    screen.getByText('Understanding the process behind well-planned properties and modern developments.')
  ).toBeInTheDocument();

  const stages = screen.getByRole('heading', { name: 'Six Stages of Construction' }).closest('section');
  expect(within(stages).getAllByRole('heading', { level: 3 }).map((h) => h.textContent)).toEqual([
    'Planning & Design',
    'Site Preparation',
    'Foundation & Structure',
    'Grey Structure',
    'Finishing & Interiors',
    'Final Inspection & Handover',
  ]);

  const quality = screen.getByRole('heading', { name: 'Quality Considerations' }).closest('section');
  expect(within(quality).getAllByRole('heading', { level: 3 }).map((h) => h.textContent)).toEqual([
    'Construction Quality',
    'Project Planning',
    'Infrastructure & Utilities',
    'Developer Credibility',
    'Development Progress',
    'Location & Accessibility',
  ]);

  const contact = screen.getByRole('heading', { name: 'Looking for the Right Property Opportunity?' }).closest('section');
  expect(within(contact).getByRole('link', { name: /^Call Us Now/ })).toHaveAttribute('href', 'tel:+923181055182');
  expect(within(contact).getByRole('link', { name: /WhatsApp/ })).toHaveAttribute(
    'href',
    expect.stringMatching(/^https:\/\/wa\.me\/923181055182/)
  );

  // Educational guidance only: no claims that Numair Associates builds or guarantees anything
  const text = document.querySelector('main').textContent;
  expect(text).not.toMatch(/we (build|construct)|our engineers|guarantee/i);
});

test('the News page lists six articles with category, date and Read More, and filters by category', () => {
  window.history.pushState({}, '', '/news');
  render(<App />);
  expect(screen.getByText('Stay informed about property developments, market trends and investment opportunities.')).toBeInTheDocument();

  const articles = screen.getAllByRole('article');
  expect(articles).toHaveLength(6);
  articles.forEach((article) => {
    expect(article.querySelector('img')).toHaveAttribute('src', expect.any(String));
    expect(within(article).getByText('14 December 2026')).toHaveAttribute('dateTime', '2026-12-14');
    expect(within(article).getByRole('link', { name: /^Read more:/ })).toHaveAttribute('href', expect.stringMatching(/^\/news\//));
  });
  [
    'Understanding Real Estate Investment Opportunities in Pakistan',
    'Lahore Smart City: An Overview',
    'Capital Smart City Islamabad: Overview and Location',
    'Factors to Consider Before Buying Property',
    'Residential vs Commercial Property: Which Is Right for You?',
    'Why Location Matters in Real Estate',
  ].forEach((title) => expect(screen.getByRole('link', { name: title })).toBeInTheDocument());

  fireEvent.click(screen.getByRole('button', { name: 'Investment Insights' }));
  expect(screen.getByRole('button', { name: 'Investment Insights' })).toHaveAttribute('aria-pressed', 'true');
  expect(screen.getAllByRole('article')).toHaveLength(2);
  fireEvent.click(screen.getByRole('button', { name: 'All Articles' }));
  expect(screen.getAllByRole('article')).toHaveLength(6);
});

test('Read More opens the full article, with related articles and Back to News', async () => {
  window.history.pushState({}, '', '/news');
  render(<App />);
  fireEvent.click(screen.getByRole('link', { name: 'Read more: Lahore Smart City: An Overview' }));

  expect(await screen.findByRole('heading', { level: 1, name: 'Lahore Smart City: An Overview' })).toBeInTheDocument();
  expect(window.location.pathname).toBe('/news/lahore-smart-city-overview');
  expect(document.title).toBe('Lahore Smart City: An Overview — Numair Associates');
  expect(screen.getByRole('img', { name: 'Aerial view of Lahore Smart City' })).toBeInTheDocument();
  expect(screen.getByText(/Kala Shah Kaku, on Main GT Road/)).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /View Project/ })).toHaveAttribute('href', '/projects/lahore-smart-city');

  const related = screen.getByRole('heading', { name: 'Related Articles' }).closest('section');
  const relatedCards = within(related).getAllByRole('article');
  expect(relatedCards).toHaveLength(3);
  expect(within(related).queryByRole('link', { name: 'Lahore Smart City: An Overview' })).not.toBeInTheDocument();

  // A related article opens in place
  fireEvent.click(within(relatedCards[0]).getByRole('link', { name: /^Read more:/ }));
  await waitFor(() => expect(window.location.pathname).not.toBe('/news/lahore-smart-city-overview'));
  expect(screen.getByRole('heading', { level: 1 })).not.toHaveTextContent('Lahore Smart City: An Overview');

  fireEvent.click(screen.getByRole('link', { name: 'Back to News' }));
  expect(await screen.findByRole('heading', { level: 1, name: 'Real Estate News & Insights' })).toBeInTheDocument();
  expect(window.location.pathname).toBe('/news');
});

test('an unknown article address shows the News page', () => {
  window.history.pushState({}, '', '/news/not-a-real-article');
  render(<App />);
  expect(screen.getByRole('heading', { level: 1, name: 'Real Estate News & Insights' })).toBeInTheDocument();
});

test('FAQ accordions open and close, and project questions use only supplied information', async () => {
  window.history.pushState({}, '', '/faq');
  render(<App />);
  expect(screen.getByText('Find helpful answers about our real estate services, projects and investment guidance.')).toBeInTheDocument();

  ['General Questions', 'Buying & Investment', 'Project Questions', 'Contact & Consultation'].forEach((name) =>
    expect(screen.getByRole('heading', { level: 2, name })).toBeInTheDocument()
  );
  const section = (id) => document.getElementById(id);
  expect(within(section('general')).getAllByRole('button', { expanded: false })).toHaveLength(5);
  expect(within(section('buying-investment')).getAllByRole('button', { expanded: false })).toHaveLength(5);
  expect(within(section('contact-consultation')).getAllByRole('button', { expanded: false })).toHaveLength(3);

  // Open and close a question
  const question = screen.getByRole('button', { name: 'What does Numair Associates do?' });
  expect(screen.queryByText(/professional real estate agency specializing/)).not.toBeInTheDocument();
  fireEvent.click(question);
  expect(question).toHaveAttribute('aria-expanded', 'true');
  expect(screen.getByRole('region', { name: 'What does Numair Associates do?' })).toHaveTextContent(
    /professional real estate agency specializing/
  );
  fireEvent.click(question);
  expect(question).toHaveAttribute('aria-expanded', 'false');
  await waitFor(() => expect(screen.queryByText(/professional real estate agency specializing/)).not.toBeInTheDocument());

  // Every project group is available, and answers come from the project data
  const projects = section('projects');
  const groups = [
    'Lahore Smart City',
    'Al Kabir Town Phase 2',
    'Capital Smart City Islamabad',
    'IRIS Tower',
    'Union Town, Lahore',
    'Bahria Orchard Lahore',
    'HS Prime Tower Lahore',
    'DHA Lahore',
  ];
  groups.forEach((name) => expect(within(projects).getByRole('button', { name })).toBeInTheDocument());

  fireEvent.click(within(projects).getByRole('button', { name: 'IRIS Tower' }));
  expect(within(projects).getByRole('button', { name: 'IRIS Tower' })).toHaveAttribute('aria-pressed', 'true');
  fireEvent.click(within(projects).getByRole('button', { name: 'What are the current prices and payment plans for IRIS Tower?' }));
  expect(within(projects).getByText(/payment plan of 4 years.*Contact Numair Associates for the latest information/)).toBeInTheDocument();
  expect(within(projects).getByRole('link', { name: 'View IRIS Tower' })).toHaveAttribute('href', '/projects/iris-tower');

  fireEvent.click(within(projects).getByRole('button', { name: 'DHA Lahore' }));
  ['Phases 1 – 5', 'Phase 6', 'Phase 7', 'Phase 8', 'Phase 9 Town', 'Phase 9 Prism', 'Phase 10'].forEach((phase) =>
    expect(within(projects).getByRole('button', { name: `What does DHA Lahore ${phase} offer?` })).toBeInTheDocument()
  );
  fireEvent.click(within(projects).getByRole('button', { name: 'What does DHA Lahore Phase 8 offer?' }));
  expect(within(projects).getByText(/Lemniscate|proximity to Allama Iqbal International Airport/)).toBeInTheDocument();

  // An answer link goes to its page
  fireEvent.click(screen.getByRole('button', { name: 'Which projects do you work with?' }));
  fireEvent.click(screen.getByRole('link', { name: 'Explore our projects' }));
  expect(await screen.findByRole('heading', { level: 1, name: 'Our Projects' })).toBeInTheDocument();
}, 20000); // many clicks; allow for slower machines

// The client's folder rule (src/images/): "<Project>.jpeg" is the card image and
// "<Project> inside.*" is the image for the project's own page. Union Town and Bahria Orchard keep
// their original official cover photographs on the card (also in their page galleries).
const PROJECT_PHOTOS = [
  ['lahore-smart-city', 'Lahore Smart City', 'Lahore smart city.jpeg', 'Lahore smart city inside.jpg'],
  ['al-kabir-town-phase-2', 'Al Kabir Town Phase 2', 'Al Kabir Town.jpeg', 'Al Kabir Town inside.jpg'],
  ['capital-smart-city-islamabad', 'Capital Smart City Islamabad', 'Capital smart city.jpg', 'Capital smart city (2).jpg'],
  ['iris-tower', 'IRIS Tower', 'IRIS tower.jpeg', 'IRIS tower inside.jpg'],
  ['union-town-lahore', 'Union Town, Lahore', 'union-town-commercial-boulevard.jpg', 'Union Town inside.jpeg', true],
  ['bahria-orchard-lahore', 'Bahria Orchard Lahore', 'bahria-orchard-entrance.jpg', 'Bahria Orchard Lahore inside.jpeg', true],
  ['hs-prime-tower-lahore', 'HS Prime Tower Lahore', 'Hs prime tower.jpeg', 'Hs prime tower inside.jpeg'],
];
const sources = (root) => [...root.querySelectorAll('img')].map((img) => img.getAttribute('src'));

test('project cards show the cover photographs and project pages show the inside photographs', () => {
  window.history.pushState({}, '', '/projects');
  const { unmount } = render(<App />);
  const all = screen.getByRole('list', { name: 'All Projects' });
  PROJECT_PHOTOS.forEach(([, name, cover, inside]) => {
    const card = within(all).getByRole('link', { name: `Learn more about ${name}` }).closest('article');
    expect(sources(card)).toEqual([cover]);
    expect(sources(all)).not.toContain(inside);
  });
  unmount();

  PROJECT_PHOTOS.forEach(([slug, name, cover, inside, coverInGallery]) => {
    window.history.pushState({}, '', `/projects/${slug}`);
    const view = render(<App />);
    const page = document.querySelector('main');
    const overview = document.getElementById('overview');
    // The inside photograph is the banner and the overview image; the cover is not repeated
    expect(sources(page)[0]).toBe(inside);
    expect(sources(overview)).toEqual([inside]);
    if (coverInGallery) {
      expect(sources(screen.getByRole('list', { name: 'Project gallery' }))).toContain(cover);
    } else {
      expect(sources(page)).not.toContain(cover);
    }
    expect(screen.getByRole('heading', { level: 1, name })).toBeInTheDocument();
    view.unmount();
  });
});

test('a project gallery opens its images full size', async () => {
  window.history.pushState({}, '', '/projects/al-kabir-town-phase-2');
  render(<App />);
  const gallery = screen.getByRole('list', { name: 'Project gallery' });
  expect(within(gallery).getAllByRole('button').map((button) => button.getAttribute('aria-label'))).toEqual([
    'View larger: Aerial view of Al-Kabir Town Phase II, Lahore',
    'View larger: Entrance gate of Al-Kabir Town',
    'View larger: Official master plan of Al-Kabir Town Phase II',
  ]);

  // The viewer opens full size, moves between images and closes with Escape
  fireEvent.click(within(gallery).getByRole('button', { name: 'View larger: Official master plan of Al-Kabir Town Phase II' }));
  const viewer = screen.getByRole('dialog', { name: 'Image viewer' });
  expect(within(viewer).getByRole('img', { name: 'Official master plan of Al-Kabir Town Phase II' })).toBeInTheDocument();
  expect(within(viewer).getByText('3 / 3')).toBeInTheDocument();
  fireEvent.click(within(viewer).getByRole('button', { name: 'Next image' }));
  expect(within(viewer).getByText('1 / 3')).toBeInTheDocument();
  fireEvent.keyDown(window, { key: 'Escape' });
  await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
});

test('the construction photograph heads the Construction page and the News emblem is on the News page', () => {
  window.history.pushState({}, '', '/construction');
  let view = render(<App />);
  expect(document.querySelector('main section img').getAttribute('src')).toMatch(/Construction/);
  view.unmount();
  window.history.pushState({}, '', '/news');
  view = render(<App />);
  expect(screen.getByRole('img', { name: /Estate News/ })).toBeInTheDocument();
});

const waText = (link) => decodeURIComponent(link.getAttribute('href').split('?text=')[1]);

test('every Enquire Now button opens WhatsApp on the official number with the project named', () => {
  const pages = [
    ['/projects/lahore-smart-city', 'Lahore Smart City'],
    ['/projects/al-kabir-town-phase-2', 'Al Kabir Town Phase 2'],
    ['/projects/capital-smart-city-islamabad', 'Capital Smart City Islamabad'],
    ['/projects/iris-tower', 'IRIS Tower'],
    ['/projects/union-town-lahore', 'Union Town Lahore'],
    ['/projects/bahria-orchard-lahore', 'Bahria Orchard Lahore'],
    ['/projects/hs-prime-tower-lahore', 'HS Prime Tower Lahore'],
    ['/projects/dha-lahore', 'DHA Lahore'],
  ];
  pages.forEach(([path, name]) => {
    window.history.pushState({}, '', path);
    const { unmount } = render(<App />);
    const buttons = [
      ...screen.getAllByRole('link', { name: /enquire now/i }),
      ...screen.queryAllByRole('link', { name: /contact our team/i }),
    ];
    expect(buttons).toHaveLength(3);
    buttons.forEach((link) => {
      expect(link.getAttribute('href')).toMatch(/^https:\/\/wa\.me\/923181055182\?text=/);
      expect(waText(link)).toBe(`Hello Numair Associates, I am interested in ${name}. Please share more details.`);
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', expect.stringContaining('noopener'));
    });
    unmount();
  });
});

test('service Enquire cards open WhatsApp with the general enquiry message', () => {
  ['/', '/about'].forEach((path) => {
    window.history.pushState({}, '', path);
    const { unmount } = render(<App />);
    const cards = screen.getAllByRole('link', { name: /: enquire on WhatsApp/ });
    expect(cards).toHaveLength(6);
    cards.forEach((card) => {
      expect(waText(card)).toBe('Hello Numair Associates, I would like to know more about your real estate services.');
      expect(card).toHaveAttribute('target', '_blank');
    });
    unmount();
  });
});

const NAV_ORDER = ['Home', 'About', 'Services', 'Projects', 'Construction', 'News', 'FAQ', 'Contact'];
const NAV_HREFS = ['/', '/about', '/#services', '/projects', '/construction', '/news', '/faq', '/#contact'];

test('the navbar shows the eight links in order, with CALL US NOW on the right', () => {
  render(<App />);
  const nav = screen.getByRole('navigation', { name: 'Main navigation' });
  const links = within(nav.querySelector('ul')).getAllByRole('link');
  expect(links.map((link) => link.textContent)).toEqual(NAV_ORDER);
  expect(links.map((link) => link.getAttribute('href'))).toEqual(NAV_HREFS);
  expect(within(nav).getByRole('link', { name: /^Call us now/i })).toHaveAttribute('href', 'tel:+923181055182');
});

test('the hamburger menu opens the links in order, highlights the page, and closes on navigation', async () => {
  window.history.pushState({}, '', '/news');
  render(<App />);
  const toggle = screen.getByRole('button', { name: 'Open menu' });
  expect(toggle).toHaveAttribute('aria-expanded', 'false');

  // Opens, and the same button closes it again
  fireEvent.click(toggle);
  expect(toggle).toHaveAttribute('aria-expanded', 'true');
  expect(toggle).toHaveAccessibleName('Close menu');
  let menu = screen.getByRole('navigation', { name: 'Mobile navigation' });
  expect(within(menu).getAllByRole('link').map((link) => link.textContent)).toEqual(NAV_ORDER);
  expect(within(menu).getByRole('link', { name: 'News' })).toHaveAttribute('aria-current', 'page');
  expect(within(document.getElementById('site-menu')).getByRole('link', { name: /^Call us now/i })).toHaveAttribute(
    'href',
    'tel:+923181055182'
  );
  fireEvent.click(toggle);
  await waitFor(() => expect(document.getElementById('site-menu')).not.toBeInTheDocument());

  // Tapping a link goes to that page from the top and closes the menu
  fireEvent.click(toggle);
  menu = screen.getByRole('navigation', { name: 'Mobile navigation' });
  window.scrollTo.mockClear();
  fireEvent.click(within(menu).getByRole('link', { name: 'Construction' }));
  expect(await screen.findByRole('heading', { level: 1, name: 'Construction & Development' })).toBeInTheDocument();
  expect(window.scrollTo).toHaveBeenCalledWith({ top: 0, behavior: 'instant' });
  await waitFor(() => expect(document.getElementById('site-menu')).not.toBeInTheDocument());
  expect(screen.getByRole('button', { name: 'Open menu' })).toHaveAttribute('aria-expanded', 'false');

  // The floating WhatsApp button is still there
  expect(screen.getByRole('link', { name: 'Chat with Numair Associates on WhatsApp (opens in a new tab)' })).toBeInTheDocument();
});

test('the Construction and News overviews show their photographs beside the overview text', () => {
  window.history.pushState({}, '', '/construction');
  let view = render(<App />);
  const construction = screen.getByRole('heading', { name: 'How Well-Planned Developments Take Shape' }).closest('section');
  const photo = within(construction).getByRole('img', { name: /building under construction/i });
  expect(photo.getAttribute('src')).toMatch(/Construction\.jpg$/);
  expect(photo).toHaveClass('object-cover');
  expect(photo.parentElement).toHaveClass('aspect-[16/11]', 'rounded-xl');
  view.unmount();

  window.history.pushState({}, '', '/news');
  view = render(<App />);
  const news = screen.getByRole('heading', { name: 'Insights to Guide Your Property Decisions' }).closest('section');
  const emblem = within(news).getByRole('img', { name: /Estate News/ });
  expect(emblem.getAttribute('src')).toMatch(/News\.jpg$/);
  expect(emblem).toHaveClass('object-contain');
  expect(emblem.parentElement).toHaveClass('aspect-[16/11]', 'rounded-xl');
  // Shown once, in the overview; the articles still follow
  expect(screen.getAllByRole('img', { name: /Estate News/ })).toHaveLength(1);
  expect(screen.getAllByRole('article')).toHaveLength(6);
});
