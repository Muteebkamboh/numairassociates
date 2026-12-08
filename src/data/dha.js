/*
  DHA Lahore page data (/projects/dha-lahore). All text is as supplied by Numair Associates.

  ─── IMAGES ────────────────────────────────────────────────────────────────────────────────
  Official DHA Lahore images (https://dhalahore.org), used with Numair Associates' permission,
  saved in src/assets/images/projects/dha-lahore/. Each phase records what kind of image it is:
  - 'photo'   a photograph of a DHA facility located in that phase
  - 'plan'    the official DHA master plan of that phase (no phase photograph is published)
  - 'concept' DHA's official concept visual (Phase X is a planned expansion)
  To use a different image, save it in that folder, import it below and update the phase.
  ─────────────────────────────────────────────────────────────────────────────────────────
*/

// Hero: the client's DHA Lahore image (src/images/DHA Lahore.jpeg, logo artwork shown whole)
import dhaLahoreLogo from '../images/DHA Lahore.jpeg';
import phase1to5 from '../assets/images/projects/dha-lahore/dha-phase-1-defence-club-j-sector.jpg';
import phase6 from '../assets/images/projects/dha-lahore/dha-phase-6-sports-complex.jpg';
import phase7Plan from '../assets/images/projects/dha-lahore/dha-phase-7-master-plan.jpg';
import phase8 from '../assets/images/projects/dha-lahore/dha-phase-8-lemniscate-club.jpg';
import phase9TownPlan from '../assets/images/projects/dha-lahore/dha-phase-9-town-master-plan.jpg';
import phase9PrismPlan from '../assets/images/projects/dha-lahore/dha-phase-9-prism-master-plan.jpg';
import phase10Concept from '../assets/images/projects/dha-lahore/dha-phase-10-concept.jpg';

export const dha = {
  name: 'DHA Lahore',
  tagline: 'A Legacy of Premium Living and Real Estate Opportunities',

  // LOGO: src/images/DHA Lahore.jpeg (logo artwork, shown whole beside the overview)
  heroImage: dhaLahoreLogo,
  heroImageIsLogo: true,
  heroImageAlt: 'DHA Lahore logo',
  // PAGE BANNER: official DHA Lahore photograph (The Defence Club, J-Sector, Phase I)
  bannerImage: phase1to5,

  overview:
    'DHA Lahore is one of Pakistan’s most prestigious residential and commercial developments, managed by the Defence Housing Authority (DHA). Spanning approximately 160,000 Kanal across multiple phases, DHA Lahore offers a premium lifestyle with modern infrastructure, well-planned residential and commercial sectors, educational institutions, healthcare facilities, shopping destinations, parks and recreational facilities. Known for its high standards of development, secure environment and excellent connectivity, DHA Lahore provides outstanding opportunities for comfortable living, business, and real estate investment.',
  info: [
    { label: 'Management / Authority', value: 'Defence Housing Authority (DHA)' },
    { label: 'Total Area', value: 'Approximately 160,000 Kanal' },
    { label: 'Location', value: 'DHA Lahore, Pakistan' },
    { label: 'Development', value: 'Multiple Phases' },
  ],
};

/*
  DHA Lahore as the eighth card in the project listings (Projects page and homepage).
  Its Learn More opens /projects/dha-lahore. The summary is condensed from the overview above.
*/
export const dhaCard = {
  slug: 'dha-lahore',
  name: 'DHA Lahore',
  type: 'Residential & Commercial',
  city: 'Lahore',
  shortLocation: 'Multiple Phases, Lahore',
  // CARD IMAGE: official DHA Lahore photograph (The Defence Club, J-Sector, Phase I)
  image: phase1to5,
  imageAlt: 'The Defence Club, J-Sector, Phase I, DHA Lahore',
  credit: 'Image: DHA Lahore',
  summary:
    'One of Pakistan\u2019s most prestigious residential and commercial developments, managed by the Defence Housing Authority across multiple phases.',
};

export const dhaPhases = [
  {
    id: 'phases-1-5',
    label: 'Phases 1 – 5',
    title: 'DHA Lahore — Phases 1 to 5',

    image: phase1to5,
    imageKind: 'photo',
    caption: 'The Defence Club, J-Sector, Phase I',
    credit: 'Photo: DHA Lahore',

    description:
      'DHA Lahore Phases 1 to 5 represent the foundation of DHA’s established real estate market, offering well-developed residential communities, established commercial areas and convenient access to major city destinations. These phases feature a variety of residential plots, luxury houses, commercial properties, shopping centers, educational institutions, healthcare facilities, and recreational spaces, making them attractive for families, business owners and property investors.',
  },
  {
    id: 'phase-6',
    label: 'Phase 6',
    title: 'DHA Lahore — Phase 6',

    image: phase6,
    imageKind: 'photo',
    caption: 'Capt Fasih Babar Amin Shaheed Sports Complex, Phase 6',
    credit: 'Photo: DHA Lahore',

    description:
      'DHA Phase 6 is one of Lahore’s prominent premium residential and commercial destinations, known for its modern infrastructure, wide roads, well-planned sectors and upscale lifestyle. With luxury residences, residential plots, commercial opportunities, shopping destinations and proximity to Defence Raya, it offers an attractive environment for comfortable living and real estate investment.',
  },
  {
    id: 'phase-7',
    label: 'Phase 7',
    title: 'DHA Lahore — Phase 7',

    image: phase7Plan,
    imageKind: 'plan',
    caption: 'Official master plan, Phase VII',
    credit: 'Map: DHA Lahore',

    description:
      'DHA Phase 7 is a major residential development offering a range of residential plots, houses and commercial opportunities. Designed with modern urban planning, organized sectors, spacious roads and developing community facilities, the phase provides opportunities for property buyers, builders and investors seeking residential development and long-term potential.',
  },
  {
    id: 'phase-8',
    label: 'Phase 8',
    title: 'DHA Lahore — Phase 8',

    image: phase8,
    imageKind: 'photo',
    caption: 'Lemniscate Club, Phase 8',
    credit: 'Photo: DHA Lahore',

    description:
      'DHA Phase 8 is a prominent residential and commercial development featuring modern infrastructure, well-planned sectors, luxury residences and diverse investment opportunities. With access to Lahore Ring Road and proximity to Allama Iqbal International Airport, the phase offers residential plots, commercial properties, shopping destinations and premium lifestyle developments.',
  },
  {
    id: 'phase-9-town',
    label: 'Phase 9 Town',
    title: 'DHA Lahore — Phase 9 Town',

    image: phase9TownPlan,
    imageKind: 'plan',
    caption: 'Official master plan, DHA Town Phase IX',
    credit: 'Map: DHA Lahore',

    description:
      'DHA Phase 9 Town is a residential development offering well-planned sectors, modern infrastructure and a variety of residential plots and housing opportunities. With organized roads, developing community facilities and convenient connectivity to surrounding areas, Phase 9 Town provides attractive options for families seeking a residential property as well as investors exploring real estate opportunities in DHA Lahore.',
  },
  {
    id: 'phase-9-prism',
    label: 'Phase 9 Prism',
    title: 'DHA Lahore — Phase 9 Prism',

    image: phase9PrismPlan,
    imageKind: 'plan',
    caption: 'Official master plan, Phase IX (Prism)',
    credit: 'Map: DHA Lahore',

    description:
      'DHA Phase 9 Prism is a major residential development in DHA Lahore, planned with modern urban infrastructure, spacious roads, organized residential sectors and designated commercial areas. Offering a variety of residential plot sizes and future commercial opportunities, Phase 9 Prism attracts both end-users and investors looking for property opportunities in one of DHA Lahore’s major expansion projects.',
  },
  {
    id: 'phase-10',
    label: 'Phase 10',
    title: 'DHA Lahore — Phase 10',

    image: phase10Concept,
    imageKind: 'concept',
    caption: 'Official concept visual, Phase X',
    credit: 'Image: DHA Lahore',

    description:
      'DHA Phase 10 represents a planned expansion of DHA Lahore, offering potential opportunities for future residential and commercial development. It attracts the attention of property investors interested in exploring early-stage real estate opportunities and the long-term growth potential of DHA’s expanding development network.',
  },
];

// How each kind of phase image is framed: photographs fill the frame; master plans are shown whole
export const phaseImageFit = { photo: 'cover', plan: 'plan', concept: 'cover' };

/*
  The seven phase groups as cards for the DHA LAHORE tab (Projects page and homepage).
  Each card opens its own phase on the DHA Lahore page (/projects/dha-lahore#<phase id>).
*/
export const dhaPhaseCards = dhaPhases.map((phase) => ({
  slug: phase.id,
  href: `/projects/dha-lahore#${phase.id}`,
  name: phase.title,
  type: 'DHA Lahore',
  shortLocation: phase.label,
  summary: phase.description,
  image: phase.image,
  imageAlt: phase.caption,
  imageFit: phaseImageFit[phase.imageKind] || 'cover',
}));
