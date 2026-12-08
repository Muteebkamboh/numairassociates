import Hero from '../components/Hero';
import Stats from '../components/Stats';
import Philosophy from '../components/Philosophy';
import PlotGuide from '../components/PlotGuide';
import Leadership from '../components/Leadership';
import Consultation from '../components/Consultation';
import Projects from '../components/Projects';
import WhyNumair from '../components/WhyNumair';
import PropertyJourney from '../components/PropertyJourney';
import StartConversation from '../components/StartConversation';
import Services from '../components/Services';
import Contact from '../components/Contact';

/*
  Earlier sections (SelectedProperties, FeaturedResidence, Locations, Journal) are kept in
  src/components/ and can be added back here at any time.
*/
function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <Philosophy />
      <Projects />
      {/* Below the projects: why Numair Associates, the property journey and a call to talk */}
      <WhyNumair />
      <PropertyJourney />
      <StartConversation />
      <Services />
      <PlotGuide />
      <Leadership />
      <Consultation />
      <Contact />
    </>
  );
}

export default HomePage;
