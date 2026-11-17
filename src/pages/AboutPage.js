import PageHero from '../components/PageHero';
import CtaBanner from '../components/CtaBanner';
import CeoMessage from '../components/about/CeoMessage';
import OurStory from '../components/about/OurStory';
import Highlights from '../components/about/Highlights';
import Mission from '../components/about/Mission';
import WhyChooseUs from '../components/about/WhyChooseUs';
import ClientExperiences from '../components/about/ClientExperiences';
import Services from '../components/Services';
import { aboutHero, ctaImage } from '../data/about';

/*
  About Us page (/about): its own page, rendered instead of the homepage sections (see App.js).
  The Navbar and Footer around it are shared with the homepage.
*/
function AboutPage() {
  return (
    <>
      <PageHero
        crumb="About Us"
        eyebrow="About Numair Associates"
        title={[{ text: 'Built on Trust.' }, { text: 'Guided by Insight.', gold: true }]}
        text="We believe every property decision deserves thoughtful guidance. From plots and residential properties to high-rise developments, we help clients explore opportunities with clarity and confidence."
        image={aboutHero.image}
        imageAlt={aboutHero.imageAlt}
        imagePosition="bg-[position:68%_center] lg:bg-[position:center_40%]"
      />
      <CeoMessage />
      <OurStory />
      <Highlights />
      <Mission />
      <Services
        eyebrow="What We Do"
        title="Services Designed Around Your Property Goals"
        intro="From initial consultation to exploring the right property opportunity, our services are designed to make every step clearer and more confident."
      />
      <WhyChooseUs />
      <ClientExperiences />
      <CtaBanner
        eyebrow="Start a Conversation"
        title="Let’s Find the Right Opportunity Together."
        text="Whether you are exploring a property, considering an investment, or simply need professional guidance, our team is here to help you take the next step with confidence."
        buttonLabel="Book a Consultation"
        image={ctaImage}
      />
    </>
  );
}

export default AboutPage;
