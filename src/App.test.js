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

test('renders six projects, six services and the CEO section', () => {
  render(<App />);
  const projects = document.getElementById('projects');
  expect(within(projects).getAllByRole('article')).toHaveLength(6);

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
    expect(screen.getByText(value)).toHaveClass('text-gold')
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
const cardNames = () =>
  within(screen.getByRole('region', { name: 'Project listings' }))
    .queryAllByRole('article')
    .map((card) => within(card).getByRole('heading', { level: 3 }).textContent);

test('the Projects dropdown offers All Projects and DHA Lahore, and All Projects lists the seven projects', async () => {
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name: 'Projects' }));
  const menu = document.getElementById('projects-menu');
  expect(within(menu).getAllByRole('link').map((link) => link.textContent)).toEqual(['All Projects', 'DHA Lahore']);

  fireEvent.click(within(menu).getByRole('link', { name: 'All Projects' }));
  expect(await screen.findByRole('heading', { level: 1, name: 'Projects' })).toBeInTheDocument();
  expect(window.location.pathname).toBe('/projects');
  expect(cardNames()).toEqual(PROJECT_NAMES);
  // Every card has a Learn More link to its own page, and a real image (no placeholders)
  PROJECT_NAMES.forEach((name) =>
    expect(screen.getByRole('link', { name: `Learn more about ${name}` })).toHaveAttribute('href', expect.stringMatching(/^\/projects\/[a-z0-9-]+$/))
  );
  // Official images where they could be sourced (card images sit in aria-hidden links, so match
  // by alt text); a neutral placeholder for the other four
  expect(screen.getAllByAltText('Aerial view of Al-Kabir Town Phase II, Lahore').length).toBeGreaterThan(0);
  expect(screen.getAllByAltText('Landscaped entrance of Bahria Orchard, Lahore').length).toBeGreaterThan(0);
  expect(screen.getAllByAltText('Commercial boulevard and clock tower at Union Town, Lahore').length).toBeGreaterThan(0);
  // Projects without an official online image use the client's own photographs: no placeholders
  expect(screen.getAllByAltText('IRIS Tower, a mixed-use high-rise in Al Kabir Downtown, Lahore').length).toBeGreaterThan(0);
  expect(screen.getAllByAltText('Lahore Smart City logo').length).toBeGreaterThan(0);
  expect(screen.queryAllByText('Photograph coming soon')).toHaveLength(0);
  // The removed section stays removed; the company introduction remains
  expect(screen.queryByText(/looking for something specific/i)).not.toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /reliable property solutions across pakistan/i })).toBeInTheDocument();
  ['home', 'contact'].forEach((id) => expect(document.getElementById(id)).toBeNull());
});

test('project search and filters update the visible cards', async () => {
  window.history.pushState({}, '', '/projects');
  render(<App />);
  // No status data yet, so no Status filter
  expect(screen.queryByRole('combobox', { name: 'Status' })).not.toBeInTheDocument();

  fireEvent.change(screen.getByRole('searchbox', { name: /search by project name or location/i }), {
    target: { value: 'raiwind' },
  });
  await waitFor(
    () => expect(cardNames()).toEqual(['Al Kabir Town Phase 2', 'Union Town, Lahore', 'Bahria Orchard Lahore']),
    { timeout: 3000 }
  );

  fireEvent.click(screen.getByRole('button', { name: /clear filters/i }));
  fireEvent.change(screen.getByRole('combobox', { name: 'Project type' }), { target: { value: 'High-Rise' } });
  await waitFor(() => expect(cardNames()).toEqual(['IRIS Tower', 'HS Prime Tower Lahore']), { timeout: 3000 });

  fireEvent.change(screen.getByRole('combobox', { name: 'Project type' }), { target: { value: '' } });
  fireEvent.change(screen.getByRole('combobox', { name: 'Location' }), { target: { value: 'Islamabad – Rawalpindi' } });
  await waitFor(() => expect(cardNames()).toEqual(['Capital Smart City Islamabad']), { timeout: 3000 });

  fireEvent.change(screen.getByRole('searchbox', { name: /search/i }), { target: { value: 'no such project' } });
  await waitFor(() => expect(cardNames()).toEqual([]), { timeout: 3000 });
  expect(screen.getByText('No matching projects')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: /show all projects/i }));
  await waitFor(() => expect(cardNames()).toHaveLength(7), { timeout: 3000 });
}, 20000); // filtering waits for cards to finish their exit animation

test('Learn More opens a complete project page with every section', async () => {
  window.history.pushState({}, '', '/projects');
  render(<App />);
  fireEvent.click(screen.getByRole('link', { name: 'Learn more about IRIS Tower' }));

  expect(await screen.findByRole('heading', { level: 1, name: 'IRIS Tower' })).toBeInTheDocument();
  expect(window.location.pathname).toBe('/projects/iris-tower');
  expect(document.title).toBe('IRIS Tower — Numair Associates');
  ['Project Overview', 'Project Information', 'Project Location', 'What’s Inside', 'Explore More Opportunities'].forEach(
    (name) => expect(screen.getByRole('heading', { level: 2, name })).toBeInTheDocument()
  );
  // The removed enquiry section stays removed
  expect(screen.queryByText(/interested in this project/i)).not.toBeInTheDocument();
  expect(screen.getAllByText('Lumina Developers (Pvt.) Ltd.').length).toBeGreaterThan(0);
  expect(screen.getAllByText('4 Years').length).toBeGreaterThan(0);
  // Fields this project does not have are not shown
  expect(screen.queryByText('Master Planner')).not.toBeInTheDocument();
  // The client's IRIS Tower photographs: main image at the top and in the overview, inside photo under What's Inside
  expect(screen.getAllByRole('img', { name: /^IRIS Tower, a mixed-use high-rise/ }).length).toBeGreaterThanOrEqual(2);
  expect(screen.getByRole('img', { name: 'Designated kids’ play area inside IRIS Tower' })).toBeInTheDocument();
  // A live map of the supplied address
  expect(screen.getByTitle('Map showing the location of IRIS Tower')).toHaveAttribute(
    'src',
    expect.stringContaining('maps.google.com/maps?q=IRIS%20Tower%2C%20Al%20Kabir%20Downtown%2C%20Lahore')
  );
  // Related projects exclude the current one
  expect(screen.queryByRole('link', { name: 'Learn more about IRIS Tower' })).not.toBeInTheDocument();
  expect(screen.getAllByRole('link', { name: /^Learn more about / })).toHaveLength(3);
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
  expect(screen.getAllByRole('img', { name: 'Commercial boulevard and clock tower at Union Town, Lahore' }).length).toBeGreaterThanOrEqual(2);
  expect(screen.getAllByText('Image: Union Town').length).toBeGreaterThan(0);
  // The official location map is shown whole in the gallery
  expect(screen.getByRole('img', { name: 'Official location map of Union Town and its surroundings' })).toHaveClass('object-contain');
  expect(screen.getByText('Official location map')).toBeInTheDocument();
  expect(screen.getByText('Key Location Advantages')).toBeInTheDocument();
  expect(screen.getByText('Easy approach towards Lahore Ring Road.')).toBeInTheDocument();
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

test('DHA Lahore has its own page with all seven phase groups and no Learn More links', async () => {
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name: 'Projects' }));
  fireEvent.click(within(document.getElementById('projects-menu')).getByRole('link', { name: 'DHA Lahore' }));

  expect(await screen.findByRole('heading', { level: 1, name: 'DHA Lahore' })).toBeInTheDocument();
  expect(window.location.pathname).toBe('/projects/dha-lahore');
  expect(screen.getAllByText('Approximately 160,000 Kanal').length).toBeGreaterThan(0);
  expect(screen.getByRole('heading', { level: 2, name: 'Explore DHA Lahore Phases' })).toBeInTheDocument();

  const phases = screen.getAllByRole('article');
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
  // Every phase has its own official image (photograph, master plan or concept visual)
  expect(phases.map((phase) => within(phase).getByRole('img').getAttribute('alt'))).toEqual([
    'The Defence Club, J-Sector, Phase I',
    'Capt Fasih Babar Amin Shaheed Sports Complex, Phase 6',
    'Official master plan, Phase VII',
    'Lemniscate Club, Phase 8',
    'Official master plan, DHA Town Phase IX',
    'Official master plan, Phase IX (Prism)',
    'Official concept visual, Phase X',
  ]);
  // The hero uses the client's DHA Lahore image, shown whole
  expect(screen.getByRole('img', { name: 'DHA Lahore logo' })).toHaveClass('object-contain');
  expect(screen.queryAllByText('Photograph coming soon')).toHaveLength(0);
  expect(screen.queryByText(/learn more/i)).not.toBeInTheDocument();
});
