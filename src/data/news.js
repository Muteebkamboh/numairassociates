/*
  News & Insights (/news and /news/<slug>).

  These are EVERGREEN guides written for the website, not breaking news. Keep it that way:
  - no invented events, statistics, prices, returns, payment plans, plot sizes, possession dates
    or approvals. Project facts must come from src/data/projects.js (as supplied by the client).
  - `published` is the date the article was added to this website. When you add or update an
    article, use the real date it goes live (YYYY-MM-DD).

  Each article's `body` is a list of blocks: { heading }, { text } or { list: [...] }.
  `project` (optional) links the article to a project page.
  To add an article, copy one below, give it a unique `slug` and pick one of `newsCategories`.
*/

import { findProject } from './projects';
import lahoreCommercial from '../assets/images/location-two.jpg'; // pexels.com/photo/37880937 — Mohsin Gillani (Lahore)
import lahoreRoad from '../assets/images/location-one.jpg'; // pexels.com/photo/37704879 — Muhammad Kshaf Asim (Lahore)
// The Lahore Smart City article keeps the aerial photograph as its cover
import lahoreSmartCityAerial from '../images/Lahore smart city inside.jpg';
// The client's News image (src/images/News.jpg): logo artwork, so it is shown whole, not cropped
import newsEmblemImage from '../images/News.jpg';

const publicImage = (file) => `${process.env.PUBLIC_URL}/images/${file}`;

export const newsCategories = [
  'Real Estate News',
  'Project Updates',
  'Investment Insights',
  'Property Guides',
  'Market Trends',
];

export const newsBanner = publicImage('hero-real-estate.jpg');
export const newsEmblem = { src: newsEmblemImage, alt: 'Estate News — Your Gateway To A Richer Life' };

const lahoreSmartCity = findProject('lahore-smart-city');
const capitalSmartCity = findProject('capital-smart-city-islamabad');

export const articles = [
  {
    slug: 'understanding-real-estate-investment-opportunities-in-pakistan',
    title: 'Understanding Real Estate Investment Opportunities in Pakistan',
    category: 'Investment Insights',
    published: '2026-12-14',
    image: publicImage('photo3.png'),
    imageAlt: 'Aerial view of a planned residential community with tree-lined roads',
    excerpt:
      'Real estate remains one of the most familiar ways to invest in Pakistan. Here is how to think about the opportunities, the options available and the questions to ask first.',
    body: [
      {
        text: 'For many families and investors in Pakistan, property is one of the most familiar ways to build long-term value. It is tangible, it can be used or rented, and it is closely tied to how cities grow. But not every property is the right investment, and a decision made on a single factor, such as price alone, can be costly. A clear understanding of the options helps you choose with confidence.',
      },
      { heading: 'The main types of opportunity' },
      {
        list: [
          'Residential plots in planned housing schemes, suited to those who want to build in future or hold land over the long term.',
          'Houses and apartments, which can be lived in or rented out.',
          'Commercial plots and shops, often located on main boulevards and commercial areas within a development.',
          'Mixed-use high-rise projects, which combine apartments with retail or business space in one building.',
        ],
      },
      { heading: 'What to consider before you invest' },
      {
        text: 'Start with your objective. Are you buying a home for your family, looking for rental income or planning to hold a property for the long term? Your answer shapes the type of property, the location and the budget that make sense.',
      },
      {
        text: 'Then look closely at the project itself: who the developer is, the project’s approval status with the relevant authority, the master plan, the infrastructure already in place and how development is progressing on the ground. Location and access to main roads, schools, healthcare and commercial areas matter just as much.',
      },
      { heading: 'Understanding the risks' },
      {
        text: 'Property values can rise or fall, and timelines in a development can change. No investment is guaranteed, so it is wise to verify documents, understand the payment terms in full and invest only what suits your financial position.',
      },
      { heading: 'How professional guidance helps' },
      {
        text: 'A knowledgeable consultant can help you compare options, understand a project’s background and avoid common mistakes. At Numair Associates, we help clients explore residential and commercial opportunities across Pakistan and make informed decisions based on their own goals.',
      },
    ],
  },
  {
    slug: 'lahore-smart-city-overview',
    title: 'Lahore Smart City: An Overview',
    category: 'Project Updates',
    published: '2026-12-14',
    image: lahoreSmartCityAerial,
    imageAlt: 'Aerial view of Lahore Smart City',
    project: lahoreSmartCity.slug,
    excerpt:
      'Pakistan’s second smart city, developed by Habib Rafiq (Pvt.) Ltd. on Main GT Road, Lahore. An overview of the project, its planning and the opportunities it offers.',
    body: [
      {
        text: 'Lahore Smart City is Pakistan’s second smart city, developed by Habib Rafiq (Pvt.) Ltd. across approximately 20,000 Kanal. Its master planning is by Surbana Jurong, Singapore, and the project is approved by the Lahore Development Authority (LDA).',
      },
      { heading: 'Location' },
      {
        text: 'The project is located at Kala Shah Kaku, on Main GT Road along the Eastern Bypass, Lahore.',
      },
      { heading: 'Planning and lifestyle' },
      {
        text: 'Lahore Smart City is designed to offer a modern and sustainable lifestyle through innovative urban planning, advanced infrastructure and contemporary development. The community is planned with educational institutions, healthcare facilities, shopping areas, mosques, parks and recreational spaces.',
      },
      { heading: 'Opportunities' },
      {
        text: 'The project features diverse residential and commercial opportunities, making it of interest both to families looking for a home in a planned community and to investors exploring real estate in Lahore.',
      },
      { heading: 'Before you decide' },
      {
        text: 'Prices, payment plans and availability change over time, so we do not publish them here. Contact Numair Associates for the latest information and guidance on whether Lahore Smart City suits your goals.',
      },
    ],
  },
  {
    slug: 'capital-smart-city-islamabad-overview-and-location',
    title: 'Capital Smart City Islamabad: Overview and Location',
    category: 'Real Estate News',
    published: '2026-12-14',
    image: capitalSmartCity.image,
    imageAlt: capitalSmartCity.imageAlt,
    project: capitalSmartCity.slug,
    excerpt:
      'Pakistan’s first smart city, on the M-2 Lahore–Islamabad Motorway near the New Islamabad International Airport. A look at the project and where it is located.',
    body: [
      {
        text: 'Capital Smart City is Pakistan’s first smart city. It is developed through a joint venture between Future Developments Holdings (FDHL) and Habib Rafiq (Pvt.) Ltd., with master planning by Surbana Jurong, Singapore, across approximately 80,000 Kanal.',
      },
      { heading: 'Location' },
      {
        text: 'The project is located on the M-2 Lahore–Islamabad Motorway near Thallian Interchange, Rawalpindi, and is near the New Islamabad International Airport. Its approval is from the Rawalpindi Development Authority (RDA).',
      },
      { heading: 'A planned smart city' },
      {
        text: 'Capital Smart City is designed around smart urban planning, sustainable development and modern technology, with the aim of introducing an innovative lifestyle for its residents.',
      },
      { heading: 'Opportunities' },
      {
        list: ['Residential plots', 'Villas', 'Commercial districts', 'Golf and leisure facilities'],
      },
      {
        text: 'These options offer diverse real estate opportunities for homeowners and investors alike.',
      },
      { heading: 'Before you decide' },
      {
        text: 'For current prices, payment plans and availability, contact Numair Associates. We will share the latest information and help you weigh the project against your requirements.',
      },
    ],
  },
  {
    slug: 'factors-to-consider-before-buying-property',
    title: 'Factors to Consider Before Buying Property',
    category: 'Property Guides',
    published: '2026-12-14',
    image: publicImage('photo1.png'),
    imageAlt: 'A modern house with a pool at dusk',
    excerpt:
      'Buying property is a major decision. These are the factors worth checking first, from your own budget and goals to the developer, documents and location.',
    body: [
      {
        text: 'Buying a property is one of the largest financial decisions most people make. Taking the time to check a few key factors before you commit can save a great deal of time, money and stress later.',
      },
      { heading: '1. Your purpose and budget' },
      {
        text: 'Decide whether you are buying to live in, to rent out or to hold as a long-term investment. Set a realistic budget that includes not just the price, but also taxes, transfer costs and any future construction or finishing costs.',
      },
      { heading: '2. The developer and approvals' },
      {
        text: 'Find out who is developing the project, what they have completed before and the project’s approval status with the relevant development authority.',
      },
      { heading: '3. Documents and ownership' },
      {
        text: 'Make sure the property’s documents are genuine and that the seller has the right to sell. When in doubt, seek qualified legal advice before making any payment.',
      },
      { heading: '4. Location and access' },
      {
        text: 'Consider access to main roads and your daily destinations, as well as nearby schools, healthcare and shopping. Location affects both convenience and long-term appeal.',
      },
      { heading: '5. Infrastructure and development progress' },
      {
        text: 'Check what roads, utilities and facilities are already in place and visit the site to see how development is progressing.',
      },
      { heading: '6. Payment terms' },
      {
        text: 'Read the payment schedule carefully and make sure it fits comfortably within your finances.',
      },
      {
        text: 'If you would like help working through these points for a specific property, Numair Associates can guide you through the process.',
      },
    ],
  },
  {
    slug: 'residential-vs-commercial-property',
    title: 'Residential vs Commercial Property: Which Is Right for You?',
    category: 'Investment Insights',
    published: '2026-12-14',
    image: lahoreCommercial,
    imageAlt: 'A commercial plaza in Lahore',
    excerpt:
      'Residential and commercial property serve different purposes and suit different goals. A simple comparison to help you decide which direction fits you.',
    body: [
      {
        text: 'One of the first choices an investor faces is whether to focus on residential or commercial property. Neither is better in every case. The right choice depends on your goals, your budget and how involved you want to be.',
      },
      { heading: 'Residential property' },
      {
        text: 'Residential property includes plots, houses and apartments intended for living. It is often the first choice for families buying a home, and for investors it is generally easier to understand. Demand is linked to everyday needs such as housing, schools and community facilities.',
      },
      { heading: 'Commercial property' },
      {
        text: 'Commercial property includes shops, offices and commercial plots. Its value is closely tied to business activity, footfall and visibility, so location within a development, such as a main boulevard or commercial area, matters greatly. Commercial property usually requires a larger budget and a closer understanding of the local market.',
      },
      { heading: 'Mixed-use developments' },
      {
        text: 'Some projects, such as mixed-use high-rise buildings, combine apartments with retail and business space. They offer both residential and commercial options within a single development.',
      },
      { heading: 'Questions to ask yourself' },
      {
        list: [
          'Is this property for my own use, for rental income or for long-term holding?',
          'What budget am I comfortable with, including future costs?',
          'How involved do I want to be in managing the property?',
          'How long do I plan to hold it?',
        ],
      },
      {
        text: 'Numair Associates specializes in both residential and commercial real estate and can help you compare options based on your own objectives.',
      },
    ],
  },
  {
    slug: 'why-location-matters-in-real-estate',
    title: 'Why Location Matters in Real Estate',
    category: 'Market Trends',
    published: '2026-12-14',
    image: lahoreRoad,
    imageAlt: 'A wide road leading towards the Lahore skyline',
    excerpt:
      'You can renovate a property, but you cannot move it. Why location shapes everyday convenience and long-term appeal, and what to look for.',
    body: [
      {
        text: 'You can change almost everything about a property: its design, its finishes, even its size. The one thing you cannot change is where it is. That is why location is one of the most important factors in any real estate decision.',
      },
      { heading: 'Connectivity' },
      {
        text: 'Access to main roads, ring roads and motorways makes daily travel easier and connects a community to the rest of the city. Projects near major routes and transport links tend to be easier to reach for residents and businesses alike.',
      },
      { heading: 'Everyday amenities' },
      {
        text: 'Schools, hospitals, mosques, parks and shopping areas nearby make a location practical for families and attractive to future buyers or tenants.',
      },
      { heading: 'Surrounding development' },
      {
        text: 'The neighbourhoods and projects around a property influence its character. Established communities nearby, and the direction in which a city is growing, are worth understanding.',
      },
      { heading: 'Location within a project' },
      {
        text: 'Even inside a single development, location matters. Plots facing parks or main boulevards, or close to commercial areas, can differ in appeal from those in other parts of the same project.',
      },
      { heading: 'Looking ahead' },
      {
        text: 'Planned roads and infrastructure can change how accessible an area becomes, but plans can also change. Treat future developments as one factor among many, and verify information before relying on it.',
      },
      {
        text: 'Numair Associates can help you understand the location of a project and how it fits your needs.',
      },
    ],
  },
];

export const findArticle = (slug) => articles.find((article) => article.slug === slug);

// "14 December 2026"
export const formatDate = (iso) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

// About 200 words a minute
export function readingTime(article) {
  const words = article.body
    .flatMap((block) => [block.heading, block.text, ...(block.list || [])])
    .filter(Boolean)
    .join(' ')
    .split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}

// Up to three other articles: the same category first, then the rest in order
export function relatedArticles(article, count = 3) {
  const others = articles.filter((item) => item.slug !== article.slug);
  return [
    ...others.filter((item) => item.category === article.category),
    ...others.filter((item) => item.category !== article.category),
  ].slice(0, count);
}
