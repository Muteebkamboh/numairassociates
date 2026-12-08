import { render, screen, fireEvent, within, waitFor } from '@testing-library/react';
import App from './App';

// jsdom has no scrolling; the router calls these after switching pages
beforeAll(() => {
  window.scrollTo = jest.fn();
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

test('enquiry form shows errors when empty and is honest about a valid entry', () => {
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

  expect(screen.getByRole('status')).toHaveTextContent(/has not been sent/i);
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
  // The two smart cities now use their aerial photographs, cropped like the other cards
  ['Aerial view of Lahore Smart City', 'Aerial view of Capital Smart City'].forEach((alt) =>
    expect(within(all).getByAltText(alt)).toHaveClass('object-cover')
  );
  expect(within(all).queryByAltText(/logo/i)).not.toBeInTheDocument();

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

  // Relevant photographs: the tower in the overview, the play area under What's Inside
  expect(screen.getByRole('img', { name: /^IRIS Tower, a mixed-use high-rise/ })).toBeInTheDocument();
  expect(screen.getByRole('img', { name: 'Designated kids’ play area inside IRIS Tower' })).toBeInTheDocument();
  screen.getAllByRole('link', { name: /enquire now/i }).forEach((link) => expect(link).toHaveAttribute('href', '/#contact'));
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
  expect(screen.getAllByText('Image: Union Town').length).toBeGreaterThan(0);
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
  ['/', '/about', '/projects', '/projects/iris-tower', '/projects/dha-lahore'].forEach((path) => {
    window.history.pushState({}, '', path);
    const { unmount } = render(<App />);

    // One floating WhatsApp button, opening the chat in a new tab with the message pre-filled
    const whatsapp = screen.getByRole('link', { name: 'Chat with Numair Associates on WhatsApp (opens in a new tab)' });
    expect(whatsapp).toHaveAttribute('href', WHATSAPP);
    expect(whatsapp).toHaveAttribute('target', '_blank');
    expect(whatsapp).toHaveAttribute('rel', expect.stringContaining('noopener'));

    // One Call Now button in the navbar
    const nav = screen.getByRole('navigation', { name: 'Main navigation' });
    expect(within(nav).getAllByRole('link', { name: /^Call Now/ })).toHaveLength(1);
    expect(within(nav).getByRole('link', { name: /^Call Now/ })).toHaveAttribute('href', 'tel:+923181055182');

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
