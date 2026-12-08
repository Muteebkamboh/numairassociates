import AboutIntro from '../components/about/AboutIntro';
import CtaBanner from '../components/CtaBanner';
import CeoMessage from '../components/about/CeoMessage';
import OurStory from '../components/about/OurStory';
import Highlights from '../components/about/Highlights';
import Mission from '../components/about/Mission';
import WhyChooseUs from '../components/about/WhyChooseUs';
import ClientExperiences from '../components/about/ClientExperiences';
import Services from '../components/Services';
import { ctaImage } from '../data/about';

/*
  About Us page (/about): its own page, rendered instead of the homepage sections (see App.js).
  The Navbar and Footer around it are shared with the homepage.
*/
function AboutPage() {
  return (
    <>
      <AboutIntro />
      <CeoMessage />
      <OurStory />
      <Highlights />
      <Mission />
      <Services
        eyebrow="What We Do"
        title="Services Designed Around Your Property Goals"
        intro="From initial consultation to exploring the right property opportunity, our services are designed to make every step clearer and more confident."
        variant="dark"
      />
      <WhyChooseUs />
      <ClientExperiences />
      <CtaBanner
        eyebrow="Start a Conversation"
        title="Let’s Find the Right Opportunity Together."
        text="Whether you are exploring a property, considering an investment, or simply need professional guidance, our team is here to help you take the next step with confidence."
        buttonLabel="Book a Consultation"
        image={ctaImage}
        rounded
      />
    </>
  );
}

export default AboutPage;
