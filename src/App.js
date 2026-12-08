import { useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ProjectsPage from './pages/ProjectsPage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import DhaLahorePage from './pages/DhaLahorePage';
import { findProject } from './data/projects';
import { usePathname } from './router';

/*
  Pages by path. `darkHero` pages open on a dark photograph, so the navbar starts transparent;
  the others open on warm white, so the navbar is solid from the start.
*/
const routes = {
  '/': { page: HomePage, title: 'Numair Associates — Real Estate Consultants', darkHero: true },
  '/about': { page: AboutPage, title: 'About Us — Numair Associates', darkHero: true },
  '/projects': { page: ProjectsPage, title: 'Projects — Numair Associates', darkHero: true },
  '/projects/dha-lahore': { page: DhaLahorePage, title: 'DHA Lahore — Numair Associates', darkHero: true },
};

// Exact routes first, then /projects/<slug> for each project in src/data/projects.js.
// Any unknown path shows the homepage (an unknown project slug shows the Projects page).
function resolveRoute(pathname) {
  if (routes[pathname]) return routes[pathname];
  const match = pathname.match(/^\/projects\/([a-z0-9-]+)$/);
  if (match) {
    const project = findProject(match[1]);
    if (project) {
      return { page: ProjectDetailPage, props: { project }, title: `${project.name} — Numair Associates`, darkHero: true };
    }
    return routes['/projects'];
  }
  return routes['/'];
}

function App() {
  const pathname = usePathname();
  const route = resolveRoute(pathname);
  const Page = route.page;

  useEffect(() => {
    document.title = route.title;
  }, [route.title]);

  return (
    // reducedMotion="user" turns movement off for visitors who prefer less motion
    <MotionConfig reducedMotion="user">
      {/* Framed canvas with fine side borders, as in the original design */}
      <div className="mx-auto min-h-screen max-w-[1440px] overflow-x-clip border-x border-line bg-ivory">
        <Navbar transparentAtTop={Boolean(route.darkHero)} />
        {/* key resets the page's state and animations when switching pages */}
        <main key={pathname}>
          <Page {...route.props} />
        </main>
        <Footer />
        <FloatingWhatsApp />
      </div>
    </MotionConfig>
  );
}

export default App;
