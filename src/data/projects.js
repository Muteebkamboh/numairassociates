/*
  Project data for the Projects page (/projects) and each project's own page (/projects/<slug>).
  All facts below are as supplied by Numair Associates; do not add details that are not confirmed.
  DHA Lahore has its own page and data: see src/data/dha.js.

  ─── PHOTOGRAPHS ────────────────────────────────────────────────────────────────────────────
  Project photographs live in src/images/ and are imported below.
  - `image`         main image: the All Projects card and the top of the project's page.
                    `imageIsLogo: true` shows it whole on a light panel (for logo artwork).
  - `insideImages`  the "… inside" photographs: shown on the project's own page
                    (Project Overview when the main image is a logo, and What's Inside).
  - `gallery`       optional extra photographs (a Gallery section appears when it has any).
  - `mapImage`      optional map artwork; otherwise a live Google Map of the address is shown.
  To change a photograph, replace the file in src/images/ (same name) or update the import.
  An empty image shows a neutral placeholder, never a broken image.
  ─────────────────────────────────────────────────────────────────────────────────────────
*/

import lahoreSmartCityImage from '../images/Lahore smart city.jpeg';
import lahoreSmartCityInside from '../images/Lahore smart city inside..jpeg';
import alKabirTownImage from '../images/Al Kabir Town.jpeg';
import capitalSmartCityImage from '../images/Smart City Capital.jpeg';
import capitalSmartCityInside from '../images/Smart City Capital inside.jpeg';
import irisTowerImage from '../images/IRIS tower.jpeg';
import irisTowerInside from '../images/IRIS tower inside.jpeg';
import unionTownImage from '../images/Union Town.jpeg';
import unionTownInside from '../images/Union Town inside.jpeg';
import bahriaOrchardImage from '../images/Bahria Orchard Lahore.jpeg';
import bahriaOrchardInside from '../images/Bahria Orchard Lahore inside.jpeg';
import hsPrimeTowerImage from '../images/Hs prime tower.jpeg';
import hsPrimeTowerInside from '../images/Hs prime tower inside.jpeg';

// Optional extra photographs can also be kept in public/images/projects/<slug>/ and used with
// photo(), e.g. gallery: [photo('iris-tower/lobby.jpg')]
export const photo = (file) => `${process.env.PUBLIC_URL}/images/projects/${file}`;

// Facilities and options shown under "What's Inside" (icon names come from components/icons.js).
// A `detail` line is only added where the supplied project information gives one.
const F = {
  residential: { label: 'Residential Opportunities', icon: 'home' },
  commercial: { label: 'Commercial Opportunities', icon: 'store' },
  residentialPlots: { label: 'Residential Plots', icon: 'plot' },
  commercialPlots: { label: 'Commercial Plots', icon: 'store' },
  education: { label: 'Educational Institutions', icon: 'education' },
  healthcare: { label: 'Healthcare Facilities', icon: 'health' },
  shopping: { label: 'Shopping Areas', icon: 'shopping' },
  mosques: { label: 'Mosques', icon: 'mosque' },
  parks: { label: 'Parks', icon: 'park' },
  recreation: { label: 'Recreational Spaces', icon: 'recreation' },
};

export const projects = [
  {
    slug: 'lahore-smart-city',
    name: 'Lahore Smart City',
    type: 'Smart City',
    city: 'Lahore',
    shortLocation: 'GT Road, Lahore',

    // MAIN IMAGE: src/images/Lahore smart city.jpeg (logo artwork, shown whole)
    image: lahoreSmartCityImage,
    imageIsLogo: true,
    imageAlt: 'Lahore Smart City logo',
    // INSIDE IMAGES: src/images/Lahore smart city inside..jpeg
    insideImages: [{ src: lahoreSmartCityInside, alt: 'Aerial view of Lahore Smart City' }],
    // ADD ADDITIONAL LAHORE SMART CITY GALLERY IMAGES HERE
    gallery: [],
    // ADD A LAHORE SMART CITY MAP IMAGE HERE (optional; replaces the live map)
    mapImage: '',

    summary:
      'Pakistan’s second smart city by Habib Rafiq (Pvt.) Ltd., spread across approximately 20,000 Kanal and approved by the LDA.',
    overview: [
      'Lahore Smart City is Pakistan’s second smart city, developed by Habib Rafiq (Pvt.) Ltd. across approximately 20,000 Kanal, with master planning by Surbana Jurong, Singapore. The project is designed to offer a modern and sustainable lifestyle through innovative urban planning, advanced infrastructure and contemporary development.',
      'Featuring diverse residential and commercial opportunities along with planned educational institutions, healthcare facilities, shopping areas, mosques, parks and recreational spaces, Lahore Smart City aims to provide an exceptional living experience and attractive real estate opportunities. The project is approved by the Lahore Development Authority (LDA).',
    ],
    info: [
      { label: 'Developer', value: 'Habib Rafiq (Pvt) Ltd' },
      { label: 'Total Area', value: '20,000 Kanal' },
      { label: 'Master Planner', value: 'Surbana Jurong, Singapore' },
      { label: 'Location', value: 'Kala Shah Kaku, Main GT Road, Eastern Bypass, Lahore' },
      { label: 'Approval / NOC', value: 'LDA (Lahore Development Authority)' },
    ],
    location: 'Kala Shah Kaku, Main GT Road, Eastern Bypass, Lahore',
    mapQuery: 'Lahore Smart City, Kala Shah Kaku, Main GT Road, Eastern Bypass, Lahore',
    features: [
      F.residential,
      F.commercial,
      F.education,
      F.healthcare,
      F.shopping,
      F.mosques,
      F.parks,
      F.recreation,
      { label: 'Advanced Infrastructure', icon: 'road' },
    ],
  },
  {
    slug: 'al-kabir-town-phase-2',
    name: 'Al Kabir Town Phase 2',
    type: 'Housing Scheme',
    city: 'Lahore',
    shortLocation: 'Main Raiwind Road, Lahore',

    // MAIN IMAGE: src/images/Al Kabir Town.jpeg
    image: alKabirTownImage,
    imageAlt: 'Entrance of Al Kabir Town',
    // INSIDE IMAGES: src/images/Al Kabir Town inside.jpeg is currently an identical copy of the
    // main image, so it is not repeated here. Replace that file with a different photograph and add:
    //   import alKabirTownInside from '../images/Al Kabir Town inside.jpeg';
    //   insideImages: [{ src: alKabirTownInside, alt: 'Inside Al Kabir Town Phase 2' }],
    insideImages: [],
    // ADD ADDITIONAL AL KABIR TOWN PHASE 2 GALLERY IMAGES HERE
    gallery: [],
    // ADD AN AL KABIR TOWN PHASE 2 MAP IMAGE HERE (optional; replaces the live map)
    mapImage: '',

    summary:
      'A modern residential and commercial development by Al-Kabir Developers, opposite Lake City on Main Raiwind Road.',
    overview: [
      'Al Kabir Town Phase 2 is a modern residential and commercial development by Al-Kabir Developers (Pvt.) Ltd., located opposite Lake City on Main Raiwind Road, Lahore. The project is designed to offer a comfortable and contemporary lifestyle through thoughtfully planned residential and commercial blocks, modern infrastructure and family-oriented facilities.',
      'Featuring a variety of residential and commercial plots along with educational institutions, healthcare facilities, shopping areas, mosques, parks and recreational spaces, Al Kabir Town Phase 2 provides diverse opportunities for homeowners and real estate investors.',
    ],
    info: [
      { label: 'Developer', value: 'Al-Kabir Developers (Pvt.) Ltd.' },
      { label: 'Total Area', value: '2,200 Kanal' },
      { label: 'Location', value: 'Main Raiwind Road, Lahore' },
      { label: 'Approval / NOC', value: 'LDA Approved' },
    ],
    location: 'Main Raiwind Road, Lahore (opposite Lake City)',
    mapQuery: 'Al Kabir Town Phase 2, Main Raiwind Road, Lahore',
    features: [
      F.residentialPlots,
      F.commercialPlots,
      F.education,
      F.healthcare,
      F.shopping,
      F.mosques,
      F.parks,
      F.recreation,
      { label: 'Modern Infrastructure', icon: 'road' },
      { label: 'Family-Oriented Facilities', icon: 'people' },
    ],
  },
  {
    slug: 'capital-smart-city-islamabad',
    name: 'Capital Smart City Islamabad',
    type: 'Smart City',
    city: 'Islamabad – Rawalpindi',
    shortLocation: 'M-2 Motorway, Rawalpindi',

    // MAIN IMAGE: src/images/Smart City Capital.jpeg (logo artwork, shown whole)
    image: capitalSmartCityImage,
    imageIsLogo: true,
    imageAlt: 'Capital Smart City logo',
    // INSIDE IMAGES: src/images/Smart City Capital inside.jpeg
    insideImages: [{ src: capitalSmartCityInside, alt: 'Aerial view of Capital Smart City' }],
    // ADD ADDITIONAL CAPITAL SMART CITY GALLERY IMAGES HERE
    gallery: [],
    // ADD A CAPITAL SMART CITY MAP IMAGE HERE (optional; replaces the live map)
    mapImage: '',

    summary:
      'Pakistan’s first smart city, near the New Islamabad International Airport on the M-2 Lahore–Islamabad Motorway.',
    overview: [
      'Capital Smart City is Pakistan’s first smart city, developed through a joint venture between Future Developments Holdings (FDHL) and Habib Rafiq (Pvt.) Ltd., with master planning by Surbana Jurong, Singapore. Located near the New Islamabad International Airport along the M-2 Lahore–Islamabad Motorway, the project is designed around smart urban planning, sustainable development and modern technology.',
      'It offers residential and commercial opportunities, including residential plots, villas, commercial districts, and golf and leisure facilities. Capital Smart City aims to introduce an innovative lifestyle while providing diverse real estate opportunities for homeowners and investors.',
    ],
    info: [
      { label: 'Developer', value: 'Future Developments Holdings (Pvt.) Ltd. & Habib Rafiq (Pvt.) Ltd.' },
      { label: 'Total Area', value: 'Approximately 80,000 Kanal' },
      { label: 'Master Planner', value: 'Surbana Jurong, Singapore' },
      { label: 'Location', value: 'M-2 Lahore–Islamabad Motorway, Near Thallian Interchange, Rawalpindi' },
      { label: 'Approval / NOC', value: 'Rawalpindi Development Authority (RDA)' },
    ],
    location: 'M-2 Lahore–Islamabad Motorway, Near Thallian Interchange, Rawalpindi',
    locationNote: 'Near the New Islamabad International Airport.',
    mapQuery: 'Capital Smart City, M-2 Lahore–Islamabad Motorway, Near Thallian Interchange, Rawalpindi',
    features: [
      F.residentialPlots,
      { label: 'Villas', icon: 'home' },
      { label: 'Commercial Districts', icon: 'building' },
      { label: 'Golf & Leisure Facilities', icon: 'golf' },
      { label: 'Smart Urban Planning', icon: 'layers' },
    ],
  },
  {
    slug: 'iris-tower',
    name: 'IRIS Tower',
    type: 'High-Rise',
    city: 'Lahore',
    shortLocation: 'Al Kabir Downtown, Lahore',

    // MAIN IMAGE: src/images/IRIS tower.jpeg
    image: irisTowerImage,
    imageAlt: 'IRIS Tower, a mixed-use high-rise in Al Kabir Downtown, Lahore',
    // INSIDE IMAGES: src/images/IRIS tower inside.jpeg
    insideImages: [{ src: irisTowerInside, alt: 'Designated kids’ play area inside IRIS Tower' }],
    // ADD ADDITIONAL IRIS TOWER GALLERY IMAGES HERE
    gallery: [],
    // ADD AN IRIS TOWER MAP IMAGE HERE (optional; replaces the live map)
    mapImage: '',

    summary:
      'A premium mixed-use high-rise in Al Kabir Downtown, Lahore, combining apartments with commercial retail spaces.',
    overview: [
      'IRIS Tower is a premium mixed-use high-rise development located in Al Kabir Downtown, Lahore, developed by Lumina Developers (Pvt.) Ltd. The project is designed to bring contemporary architecture, modern residential living and commercial opportunities together in one destination.',
      'Featuring thoughtfully designed studio, 1-bedroom and 2-bedroom apartments alongside commercial retail spaces, IRIS Tower aims to provide a convenient and elevated urban lifestyle. With modern facilities, dedicated recreational areas, business-friendly spaces and a flexible four-year payment plan, the project offers a range of options for both end users and property investors.',
    ],
    info: [
      { label: 'Developer', value: 'Lumina Developers (Pvt.) Ltd.' },
      { label: 'Project Category', value: 'High-Rise Development' },
      { label: 'Location', value: 'Al Kabir Downtown, Lahore' },
      { label: 'Project Type', value: 'Residential & Commercial' },
      { label: 'Commercial Units', value: 'Ground & First Floor Shops' },
      { label: 'Residential Units', value: '2nd Floor to 9th Floor (Studio, 1-Bed, 2-Bed & 3-Bed Apartments)' },
      { label: 'Payment Plan', value: '4 Years' },
      { label: 'Total Land Area', value: '4 Kanal' },
    ],
    location: 'Al Kabir Downtown, Lahore',
    mapQuery: 'IRIS Tower, Al Kabir Downtown, Lahore',
    features: [
      { label: 'Residential Apartments', icon: 'building', detail: '2nd floor to 9th floor' },
      { label: 'Commercial Retail Spaces', icon: 'store', detail: 'Ground and first floor shops' },
      { label: 'Modern Facilities', icon: 'seal' },
      { label: 'Dedicated Recreational Areas', icon: 'recreation' },
      { label: 'Business-Friendly Spaces', icon: 'briefcase' },
      { label: 'Four-Year Payment Plan', icon: 'calendar' },
    ],
  },
  {
    slug: 'union-town-lahore',
    name: 'Union Town, Lahore',
    type: 'Housing Scheme',
    city: 'Lahore',
    shortLocation: 'Pine Avenue, Lahore',

    // MAIN IMAGE: src/images/Union Town.jpeg (logo artwork, shown whole)
    image: unionTownImage,
    imageIsLogo: true,
    imageAlt: 'Union Town logo',
    // INSIDE IMAGES: src/images/Union Town inside.jpeg
    insideImages: [{ src: unionTownInside, alt: 'Aerial view of Union Town at sunset' }],
    // ADD ADDITIONAL UNION TOWN GALLERY IMAGES HERE
    gallery: [],
    // ADD A UNION TOWN MAP IMAGE HERE (optional; replaces the live map)
    mapImage: '',

    summary:
      'A residential and commercial community of approximately 1,500 Kanal at Abdul Sattar Edhi Road and Main Pine Avenue.',
    overview: [
      'Union Town is a modern residential and commercial community developed by Union Developers (Pvt.) Ltd., strategically located at the junction of Abdul Sattar Edhi Road and Main Pine Avenue, Lahore. Spread across approximately 1,500 Kanal, the project is designed to offer a contemporary lifestyle through modern infrastructure, planned residential and commercial developments and community-focused facilities.',
      'Featuring diverse residential and commercial opportunities along with planned educational institutions, healthcare facilities, shopping areas, mosques, parks, a sports complex and recreational spaces, Union Town aims to provide a comfortable living experience and attractive real estate opportunities. The project is presented as an LDA-approved housing scheme.',
    ],
    info: [
      { label: 'Developer', value: 'Union Developers (Pvt.) Ltd.' },
      { label: 'Total Area', value: 'Approximately 1,500 Kanal' },
      { label: 'Location', value: 'Junction of Abdul Sattar Edhi Road & Pine Avenue, Near Raiwind Road, Lahore' },
      { label: 'Approval / NOC', value: 'LDA (Lahore Development Authority)' },
    ],
    location: 'Junction of Abdul Sattar Edhi Road & Pine Avenue, Near Raiwind Road, Lahore',
    locationNote:
      'Union Town enjoys a prime and strategically connected location at the junction of Abdul Sattar Edhi Road and Main Pine Avenue, near Qazalbash Chowk, Raiwind Road, Lahore. Its location offers convenient access to major road networks, including Raiwind Road, Khayaban-e-Jinnah and Lahore Ring Road, providing connectivity to important residential, commercial and business hubs across the city.',
    locationAdvantages: [
      'Direct access from Abdul Sattar Edhi Road and Main Pine Avenue.',
      'Convenient connectivity to Raiwind Road and Khayaban-e-Jinnah.',
      'Easy approach towards Lahore Ring Road.',
      'Convenient access to Thokar Niaz Baig and M-2 Motorway.',
      'Close connectivity to Lake City, WAPDA Town, Valencia Town, DHA Rahbar and Bahria Town.',
      'Accessibility to Johar Town, Emporium Mall and major commercial destinations.',
    ],
    mapQuery: 'Union Town, Junction of Abdul Sattar Edhi Road & Pine Avenue, Near Raiwind Road, Lahore',
    features: [
      F.residential,
      F.commercial,
      F.education,
      F.healthcare,
      F.shopping,
      F.mosques,
      F.parks,
      { label: 'Sports Complex', icon: 'sports' },
      F.recreation,
      { label: 'Modern Infrastructure', icon: 'road' },
    ],
  },
  {
    slug: 'bahria-orchard-lahore',
    name: 'Bahria Orchard Lahore',
    type: 'Housing Scheme',
    city: 'Lahore',
    shortLocation: 'Main Raiwind Road, Lahore',

    // MAIN IMAGE: src/images/Bahria Orchard Lahore.jpeg (logo artwork, shown whole)
    image: bahriaOrchardImage,
    imageIsLogo: true,
    imageAlt: 'Bahria Orchard logo',
    // INSIDE IMAGES: src/images/Bahria Orchard Lahore inside.jpeg
    insideImages: [{ src: bahriaOrchardInside, alt: 'Tree-lined boulevard and homes in Bahria Orchard' }],
    // ADD ADDITIONAL BAHRIA ORCHARD GALLERY IMAGES HERE
    gallery: [],
    // ADD A BAHRIA ORCHARD MAP IMAGE HERE (optional; replaces the live map)
    mapImage: '',

    summary:
      'An established residential and commercial housing project by Bahria Town (Pvt.) Ltd. on Main Raiwind Road, Lahore.',
    overview: [
      'Bahria Orchard Lahore is a well-established residential and commercial housing project developed by Bahria Town (Pvt.) Ltd. Located on Main Raiwind Road, Lahore, the project offers a modern lifestyle with a range of residential and commercial investment opportunities.',
      'It features well-planned residential blocks, commercial areas, parks, educational institutions, healthcare facilities and other essential amenities. With its organized infrastructure and convenient access to major areas of Lahore, Bahria Orchard provides opportunities for both homeowners and real estate investors.',
    ],
    info: [
      { label: 'Developer', value: 'Bahria Town (Pvt.) Ltd.' },
      { label: 'Total Area', value: 'Approximately 10,000 Kanal' },
      {
        label: 'Location',
        value: 'Main Raiwind Road, Lahore, with additional access from Sharif Medical City Road and convenient connectivity to Lahore Ring Road',
      },
      { label: 'Approval / NOC', value: 'Phase I is approved by LDA' },
    ],
    location: 'Main Raiwind Road, Lahore',
    locationNote: 'Additional access from Sharif Medical City Road, with convenient connectivity to Lahore Ring Road.',
    mapQuery: 'Bahria Orchard, Main Raiwind Road, Lahore',
    features: [
      { label: 'Residential Blocks', icon: 'home' },
      { label: 'Commercial Areas', icon: 'store' },
      F.parks,
      F.education,
      F.healthcare,
      { label: 'Essential Amenities', icon: 'seal' },
    ],
  },
  {
    slug: 'hs-prime-tower-lahore',
    name: 'HS Prime Tower Lahore',
    type: 'High-Rise',
    city: 'Lahore',
    shortLocation: 'Main Airport Road, Lahore',

    // MAIN IMAGE: src/images/Hs prime tower.jpeg
    image: hsPrimeTowerImage,
    imageAlt: 'HS Prime Tower, a mixed-use high-rise on Main Airport Road, Lahore',
    // INSIDE IMAGES: src/images/Hs prime tower inside.jpeg
    insideImages: [{ src: hsPrimeTowerInside, alt: 'Aerial view of a roundabout and residential streets' }],
    // ADD ADDITIONAL HS PRIME TOWER GALLERY IMAGES HERE
    gallery: [],
    // ADD AN HS PRIME TOWER MAP IMAGE HERE (optional; replaces the live map)
    mapImage: '',

    summary:
      'A mixed-use high-rise by Hafiz Sajjad Builders on Main Airport Road, facing DHA Phase 8, with apartments, hotel suites and commercial spaces.',
    overview: [
      'HS Prime Tower is a modern mixed-use high-rise development introduced by Hafiz Sajjad Builders, offering a combination of residential apartments, hotel suites and commercial spaces. Located on Main Airport Road, Lahore, facing DHA Phase 8, the project is designed to provide contemporary urban living with convenient access to Lahore’s major commercial and residential areas.',
      'The development features studio, one-bedroom and two-bedroom apartments and hotel suites, along with dedicated commercial floors and modern lifestyle facilities. With its prime location near Allama Iqbal International Airport and Lahore Ring Road, HS Prime Tower offers residential and commercial opportunities for homeowners and investors.',
    ],
    info: [
      { label: 'Developer', value: 'Hafiz Sajjad Builders' },
      { label: 'Total Area', value: 'Approximately 5 Kanal' },
      {
        label: 'Location',
        value: 'Main Airport Road, Lahore, Facing DHA Phase 8, Near Allama Iqbal International Airport and Lahore Ring Road',
      },
      { label: 'Project Category', value: 'Mixed-Use High-Rise Development' },
      { label: 'Project Type', value: 'Residential, Hotel Suites & Commercial' },
    ],
    location: 'Main Airport Road, Lahore, Facing DHA Phase 8',
    locationNote: 'Near Allama Iqbal International Airport and Lahore Ring Road.',
    mapQuery: 'HS Prime Tower, Main Airport Road, Lahore',
    features: [
      { label: 'Residential Apartments', icon: 'building', detail: 'Studio, one-bedroom and two-bedroom apartments' },
      { label: 'Hotel Suites', icon: 'hotel' },
      { label: 'Commercial Spaces', icon: 'store', detail: 'Dedicated commercial floors' },
      { label: 'Modern Lifestyle Facilities', icon: 'seal' },
    ],
  },
];

export const findProject = (slug) => projects.find((project) => project.slug === slug);

// Up to three other projects for "Explore More Opportunities": same type first, then same city
export function relatedProjects(project, count = 3) {
  const score = (other) => (other.type === project.type ? 2 : 0) + (other.city === project.city ? 1 : 0);
  return projects
    .filter((other) => other.slug !== project.slug)
    .map((other, index) => ({ other, index }))
    .sort((a, b) => score(b.other) - score(a.other) || a.index - b.index)
    .slice(0, count)
    .map(({ other }) => other);
}

/*
  Images for a project's own page, so each photograph appears only once outside the top section:
  - overview: the main photograph, or the first inside photograph when the main image is a logo
  - inside:   the remaining inside photographs, for "What's Inside"
*/
export function detailImages(project) {
  const inside = project.insideImages || [];
  if (!project.imageIsLogo) {
    return { overview: { src: project.image, alt: project.imageAlt }, inside };
  }
  return { overview: inside[0] || null, inside: inside.slice(1) };
}

// Google Maps, based on the supplied address (no coordinates are assumed)
export const directionsUrl = (query) =>
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(query)}`;
export const mapEmbedUrl = (query) => `https://maps.google.com/maps?q=${encodeURIComponent(query)}&z=14&output=embed`;
export const mapSearchUrl = (query) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

// Company introduction, supplied by Numair Associates (shown on the Projects page)
export const companyIntro = [
  'Numair Associates is a professional real estate agency committed to providing reliable property solutions and valuable investment opportunities across Pakistan’s dynamic real estate market. We specialize in residential and commercial real estate, helping clients make informed decisions through market knowledge, professional guidance and a client-focused approach.',
  'Our mission is to build lasting relationships through integrity, transparency and professionalism. Whether you are looking to buy, sell or invest in real estate, Numair Associates is dedicated to making your real estate journey smooth, secure, and rewarding.',
];

// The qualities named in the company introduction above, shown as short highlights
export const companyPillars = [
  { title: 'Residential & Commercial', text: 'Specialist guidance across both property markets.', icon: 'building' },
  { title: 'Market Knowledge', text: 'Informed decisions grounded in market understanding.', icon: 'chart' },
  { title: 'Professional Guidance', text: 'Support whether you buy, sell or invest.', icon: 'handshake' },
  { title: 'Client-Focused', text: 'Lasting relationships built on integrity and transparency.', icon: 'seal' },
];
