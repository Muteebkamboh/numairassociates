/*
  DHA Lahore page data (/projects/dha-lahore). All text is as supplied by Numair Associates.

  ─── ADDING PHOTOGRAPHS ─────────────────────────────────────────────────────────────────────
  Save DHA photographs in public/images/projects/dha-lahore/ and fill in the matching
  "ADD ... IMAGE HERE" line below, e.g. image: photo('dha-lahore/phase-6.jpg'),
  Until an image is filled in, the page shows a neutral placeholder.

  Phase photographs: no freely licensed, phase-verified photographs were found. Official
  photographs are published by DHA Lahore (https://dhalahore.org); please obtain permission (or
  photographs from the client's own visits) before adding them, and note the credit beside each.
  ─────────────────────────────────────────────────────────────────────────────────────────
*/

// photo() is used in the image lines below once DHA photographs are added
// eslint-disable-next-line no-unused-vars
import { photo } from './projects';
import dhaLahoreLogo from '../images/DHA Lahore.jpeg';

export const dha = {
  name: 'DHA Lahore',
  tagline: 'A Legacy of Premium Living and Real Estate Opportunities',

  // MAIN HERO IMAGE: src/images/DHA Lahore.jpeg (logo artwork, shown whole).
  // To use a photograph instead, import it here and set heroImageIsLogo to false.
  heroImage: dhaLahoreLogo,
  heroImageIsLogo: true,
  heroImageAlt: 'DHA Lahore logo',

  overview:
    'DHA Lahore is one of Pakistan’s most prestigious residential and commercial developments, managed by the Defence Housing Authority (DHA). Spanning approximately 160,000 Kanal across multiple phases, DHA Lahore offers a premium lifestyle with modern infrastructure, well-planned residential and commercial sectors, educational institutions, healthcare facilities, shopping destinations, parks and recreational facilities. Known for its high standards of development, secure environment and excellent connectivity, DHA Lahore provides outstanding opportunities for comfortable living, business, and real estate investment.',
  info: [
    { label: 'Management / Authority', value: 'Defence Housing Authority (DHA)' },
    { label: 'Total Area', value: 'Approximately 160,000 Kanal' },
    { label: 'Location', value: 'DHA Lahore, Pakistan' },
    { label: 'Development', value: 'Multiple Phases' },
  ],
};

export const dhaPhases = [
  {
    id: 'phases-1-5',
    label: 'Phases 1 – 5',
    title: 'DHA Lahore — Phases 1 to 5',

    // ADD DHA PHASES 1–5 IMAGE HERE
    // Save as public/images/projects/dha-lahore/phases-1-5.jpg, then: image: photo('dha-lahore/phases-1-5.jpg'),
    image: '',

    description:
      'DHA Lahore Phases 1 to 5 represent the foundation of DHA’s established real estate market, offering well-developed residential communities, established commercial areas and convenient access to major city destinations. These phases feature a variety of residential plots, luxury houses, commercial properties, shopping centers, educational institutions, healthcare facilities, and recreational spaces, making them attractive for families, business owners and property investors.',
  },
  {
    id: 'phase-6',
    label: 'Phase 6',
    title: 'DHA Lahore — Phase 6',

    // ADD DHA PHASE 6 IMAGE HERE
    // Save as public/images/projects/dha-lahore/phase-6.jpg, then: image: photo('dha-lahore/phase-6.jpg'),
    image: '',

    description:
      'DHA Phase 6 is one of Lahore’s prominent premium residential and commercial destinations, known for its modern infrastructure, wide roads, well-planned sectors and upscale lifestyle. With luxury residences, residential plots, commercial opportunities, shopping destinations and proximity to Defence Raya, it offers an attractive environment for comfortable living and real estate investment.',
  },
  {
    id: 'phase-7',
    label: 'Phase 7',
    title: 'DHA Lahore — Phase 7',

    // ADD DHA PHASE 7 IMAGE HERE
    // Save as public/images/projects/dha-lahore/phase-7.jpg, then: image: photo('dha-lahore/phase-7.jpg'),
    image: '',

    description:
      'DHA Phase 7 is a major residential development offering a range of residential plots, houses and commercial opportunities. Designed with modern urban planning, organized sectors, spacious roads and developing community facilities, the phase provides opportunities for property buyers, builders and investors seeking residential development and long-term potential.',
  },
  {
    id: 'phase-8',
    label: 'Phase 8',
    title: 'DHA Lahore — Phase 8',

    // ADD DHA PHASE 8 IMAGE HERE
    // Save as public/images/projects/dha-lahore/phase-8.jpg, then: image: photo('dha-lahore/phase-8.jpg'),
    image: '',

    description:
      'DHA Phase 8 is a prominent residential and commercial development featuring modern infrastructure, well-planned sectors, luxury residences and diverse investment opportunities. With access to Lahore Ring Road and proximity to Allama Iqbal International Airport, the phase offers residential plots, commercial properties, shopping destinations and premium lifestyle developments.',
  },
  {
    id: 'phase-9-town',
    label: 'Phase 9 Town',
    title: 'DHA Lahore — Phase 9 Town',

    // ADD DHA PHASE 9 TOWN IMAGE HERE
    // Save as public/images/projects/dha-lahore/phase-9-town.jpg, then: image: photo('dha-lahore/phase-9-town.jpg'),
    image: '',

    description:
      'DHA Phase 9 Town is a residential development offering well-planned sectors, modern infrastructure and a variety of residential plots and housing opportunities. With organized roads, developing community facilities and convenient connectivity to surrounding areas, Phase 9 Town provides attractive options for families seeking a residential property as well as investors exploring real estate opportunities in DHA Lahore.',
  },
  {
    id: 'phase-9-prism',
    label: 'Phase 9 Prism',
    title: 'DHA Lahore — Phase 9 Prism',

    // ADD DHA PHASE 9 PRISM IMAGE HERE
    // Save as public/images/projects/dha-lahore/phase-9-prism.jpg, then: image: photo('dha-lahore/phase-9-prism.jpg'),
    image: '',

    description:
      'DHA Phase 9 Prism is a major residential development in DHA Lahore, planned with modern urban infrastructure, spacious roads, organized residential sectors and designated commercial areas. Offering a variety of residential plot sizes and future commercial opportunities, Phase 9 Prism attracts both end-users and investors looking for property opportunities in one of DHA Lahore’s major expansion projects.',
  },
  {
    id: 'phase-10',
    label: 'Phase 10',
    title: 'DHA Lahore — Phase 10',

    // ADD DHA PHASE 10 IMAGE HERE
    // Save as public/images/projects/dha-lahore/phase-10.jpg, then: image: photo('dha-lahore/phase-10.jpg'),
    image: '',

    description:
      'DHA Phase 10 represents a planned expansion of DHA Lahore, offering potential opportunities for future residential and commercial development. It attracts the attention of property investors interested in exploring early-stage real estate opportunities and the long-term growth potential of DHA’s expanding development network.',
  },
];
