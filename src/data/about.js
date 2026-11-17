/*
  Content for the About Us page (/about).
  No founding dates, years of experience, client counts, project counts or awards are stated
  here: add them only once the client has confirmed them. All photographs are representative.
*/

import villaImage from '../assets/images/hero-villa.jpg'; // pexels.com/photo/10610733 — alleksana
import interiorImage from '../assets/images/journal-one.jpg'; // pexels.com/photo/10780943 — artyusufpatel

export const aboutHero = {
  // Villa and pool at dusk (public/images/photo1.png); deliberately not the homepage hero image
  image: `${process.env.PUBLIC_URL}/images/photo1.png`,
  imageAlt: 'Contemporary villa with warm interior lighting beside a reflecting pool at dusk',
};

// Proposed wording for the CEO's message: please have Numair Naseer Khan review and approve it
export const ceoMessage = [
  'When people come to us, they are rarely looking for just a property. They are planning a home, a future investment, or a place to build something that matters to them. That is why every conversation at Numair Associates begins with listening — understanding your goals, priorities and concerns before we recommend any opportunity.',
  'Trust is earned through the way we work: honest information, careful evaluation and advice that puts your interests first. Whether you are exploring a plot, a family home or a high-rise development, our role is to help you see the full picture so you can decide with confidence.',
  'Thank you for considering Numair Associates. We look forward to understanding your goals and helping you take your next step thoughtfully.',
];

export const ourStory = {
  image: villaImage,
  imageAlt: 'White contemporary residence with tall glass windows and an olive tree in a stone courtyard',
  detailImage: interiorImage,
  detailImageAlt: 'Sunlit interior with an arched doorway and a timber chair',
  focus: ['Plots & Land', 'Houses & Residences', 'High-Rise Living', 'Investment Opportunities'],
};

// Brand highlights in place of statistics: no figures are claimed
export const highlights = [
  {
    title: 'Client-Focused Guidance',
    text: 'Advice shaped around your goals, priorities and timeline.',
    icon: 'chat',
  },
  {
    title: 'Informed Property Decisions',
    text: 'Careful evaluation and relevant market insight before every recommendation.',
    icon: 'search',
  },
  {
    title: 'Diverse Property Opportunities',
    text: 'Plots, houses and high-rise developments, explored through one consistent approach.',
    icon: 'layers',
  },
  {
    title: 'Transparent Consultation',
    text: 'Clear, honest communication from the first conversation to the final step.',
    icon: 'seal',
  },
];

export const mission = {
  // Aerial view of a planned community at sunset (public/images/hero-real-estate.jpg)
  image: `${process.env.PUBLIC_URL}/images/hero-real-estate.jpg`,
  imageAlt: 'Aerial view of a planned residential community and city skyline at sunset',
};

export const whyChooseUs = [
  {
    title: 'Integrity First',
    text: 'Honest guidance and transparent communication.',
    icon: 'seal',
  },
  {
    title: 'Client-Centred Approach',
    text: 'Understanding individual goals before suggesting opportunities.',
    icon: 'handshake',
  },
  {
    title: 'Informed Decisions',
    text: 'Property guidance supported by careful research and market understanding.',
    icon: 'chart',
  },
  {
    title: 'Long-Term Perspective',
    text: 'Helping clients consider suitability and future potential, not just the immediate deal.',
    icon: 'compass',
  },
];

/*
  GENUINE testimonials only. Leave this empty until real clients have given permission to be
  quoted; while it is empty, the section shows the firm's own commitments (below) instead.
  Format: { quote: '...', name: 'Client name', detail: 'e.g. Plot purchase, Lahore' }
*/
export const testimonials = [];

// The firm's own commitments to every client (statements by Numair Associates, not reviews)
export const commitments = [
  {
    title: 'Listening First',
    text: 'Every engagement begins with understanding your goals, not with a sales pitch.',
  },
  {
    title: 'Clear Information',
    text: 'We explain the details that matter, so you always know where you stand.',
  },
  {
    title: 'Your Pace, Your Decision',
    text: 'We offer guidance and options; the final decision always remains yours.',
  },
];

// Closing banner photograph (public/images/image2.png)
export const ctaImage = `${process.env.PUBLIC_URL}/images/image2.png`;
