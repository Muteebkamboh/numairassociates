/*
  Construction & Development page (/construction).

  This page is EDUCATIONAL GUIDANCE: it explains how well-planned developments generally come
  together and what buyers can look for. Numair Associates is a real estate consultancy; it does
  not construct buildings, employ engineers or give construction guarantees, so keep the wording
  general and do not add technical specifications or claims about specific projects here.
*/

// The client's construction photograph (src/images/Construction.jpg): a building at the grey-structure
// stage, with scaffolding. It is the page banner and the overview photograph (as on the project
// pages). Construction photographs are used on this page only.
import constructionPhoto from '../images/Construction.jpg';

export const constructionImages = {
  banner: constructionPhoto,
  bannerPosition: 'center 40%',
  intro: constructionPhoto,
  introAlt: 'A building under construction at the grey-structure stage, with scaffolding and workers',
  introPosition: 'center 45%',
};

export const constructionIntro = [
  'Behind every well-planned property is a sequence of careful steps, from the first master plan to the day the keys are handed over. Understanding that sequence helps you ask better questions, read a project’s progress more clearly and make more confident decisions.',
  'This guide outlines the typical stages of a development and the qualities worth looking at before you invest. It is general information to support your decision; the construction itself is carried out by each project’s developer and the professionals they appoint.',
];

export const constructionStages = [
  {
    title: 'Planning & Design',
    text: 'Every development begins on paper. Site studies, master planning and architectural design set out how the land will be used: the layout of plots, roads, open spaces and buildings. The required approvals are sought from the relevant authority before work begins on site.',
  },
  {
    title: 'Site Preparation',
    text: 'The land is surveyed, cleared and levelled. Site boundaries, access routes and temporary facilities are set up, and ground conditions are assessed so that what is built above can be designed to suit the soil beneath it.',
  },
  {
    title: 'Foundation & Structure',
    text: 'Foundations carry the weight of a building safely into the ground. Once they are in place, the structural frame of columns, beams and slabs rises floor by floor, following the engineered drawings.',
  },
  {
    title: 'Grey Structure',
    text: 'At the grey-structure stage the building takes its full shape. Walls, roof and staircases are completed, along with the basic routes for electrical, plumbing and drainage lines, before any finishes are applied.',
  },
  {
    title: 'Finishing & Interiors',
    text: 'Plaster, flooring, doors, windows, fixtures, paint and fittings turn the structure into usable space. Services are connected and tested, and shared areas and landscaping are completed.',
  },
  {
    title: 'Final Inspection & Handover',
    text: 'Before handover, the completed work is checked against the approved plans, outstanding items are resolved and the necessary documentation is prepared, so that possession can be given to the owner.',
  },
];

export const qualityConsiderations = [
  {
    title: 'Construction Quality',
    text: 'Look at the materials, workmanship and finishing in completed parts of a project, and at how carefully the details have been handled.',
    icon: 'seal',
  },
  {
    title: 'Project Planning',
    text: 'A clear master plan, with sensible plot layouts, road widths, open spaces and zoning between residential and commercial areas, reflects a well-considered development.',
    icon: 'layers',
  },
  {
    title: 'Infrastructure & Utilities',
    text: 'Roads, drainage, water, electricity and gas shape day-to-day living as much as the property itself. Ask what is already in place and what is still planned.',
    icon: 'road',
  },
  {
    title: 'Developer Credibility',
    text: 'A developer’s track record, completed projects and the project’s approval status with the relevant authority are worth verifying before you commit.',
    icon: 'handshake',
  },
  {
    title: 'Development Progress',
    text: 'Visiting the site and comparing the work on the ground with what has been announced gives a realistic picture of where a project stands.',
    icon: 'chart',
  },
  {
    title: 'Location & Accessibility',
    text: 'Access to main roads, schools, healthcare and commercial areas affects both everyday convenience and a property’s long-term appeal.',
    icon: 'pin',
  },
];
