/*
  Frequently Asked Questions (/faq).

  Answers only use information already on the website: the company introduction, the services,
  the contact details and the project facts in src/data/projects.js and src/data/dha.js (the
  project answers are built from that data, so they stay in step with it).
  Do not add prices, payment plans, plot sizes, possession dates, availability or approvals that
  have not been confirmed; for anything that changes, the answer directs visitors to contact us.

  An answer is a list of paragraphs. `link` (optional) adds a link under the answer.
*/

import { contactDetails } from './content';
import { dha, dhaPhases } from './dha';
import { findProject, portfolio } from './projects';

const CURRENT_INFO =
  'Prices, payment plans and availability change over time, so we do not publish them on the website. Contact Numair Associates for the latest information.';

const infoValue = (item, label) => item.info.find((row) => row.label === label)?.value;

export const generalFaqs = [
  {
    question: 'What does Numair Associates do?',
    answer: [
      'Numair Associates is a professional real estate agency specializing in residential and commercial real estate. We help clients make informed decisions through market knowledge, professional guidance and a client-focused approach, whether they are looking to buy, sell or invest.',
    ],
  },
  {
    question: 'Which services do you offer?',
    answer: [
      'Our services include real estate consultancy, investment advisory, property and market analysis, property sale and purchase, construction guidance and project marketing.',
    ],
    link: { label: 'View our services', to: '/#services' },
  },
  {
    question: 'Where is Numair Associates based?',
    answer: [
      `Our office is in ${contactDetails.office}. We help clients explore real estate opportunities across Pakistan, including projects in Lahore and Islamabad – Rawalpindi.`,
    ],
  },
  {
    question: 'Which projects do you work with?',
    answer: [`We currently feature ${portfolio.map((project) => project.name).join(', ')}.`],
    link: { label: 'Explore our projects', to: '/projects' },
  },
  {
    question: 'Do you help with both buying and selling property?',
    answer: [
      'Yes. We provide structured guidance, clear communication and support throughout the buying or selling process, as well as advice for those exploring investment opportunities.',
    ],
  },
];

export const buyingFaqs = [
  {
    question: 'How do I choose the right property?',
    answer: [
      'Start with your purpose: a home for your family, rental income or a long-term investment. Then consider your budget, the location, the developer and the project’s approval status, the infrastructure in place and how development is progressing. We can help you compare options against your own goals.',
    ],
  },
  {
    question: 'Should I invest in residential or commercial property?',
    answer: [
      'It depends on your objectives, budget and how involved you want to be. Residential property is linked to everyday housing needs, while commercial property is more closely tied to business activity and location. Many visitors find it helpful to discuss both options with us before deciding.',
    ],
    link: { label: 'Read: Residential vs Commercial Property', to: '/news/residential-vs-commercial-property' },
  },
  {
    question: 'What should I check before buying a property?',
    answer: [
      'Check the developer’s track record, the project’s approval status with the relevant authority, the property’s documents and ownership, the location and access, the infrastructure and development progress, and the payment terms. For legal matters, we recommend seeking qualified legal advice.',
    ],
    link: { label: 'Read: Factors to Consider Before Buying Property', to: '/news/factors-to-consider-before-buying-property' },
  },
  {
    question: 'Can you share current prices and payment plans?',
    answer: [
      'Yes, please contact us. Prices, payment plans and availability change over time, so we share the latest information directly rather than publishing it on the website.',
    ],
  },
  {
    question: 'Are returns on real estate investment guaranteed?',
    answer: [
      'No. Property values can rise or fall, and development timelines can change. We provide professional guidance to help you make informed decisions, but no real estate investment is guaranteed.',
    ],
  },
];

export const contactFaqs = [
  {
    question: 'How can I arrange a consultation?',
    answer: [
      `Call or WhatsApp us on ${contactDetails.phone}, email ${contactDetails.email}, or send an enquiry through the form on our homepage and we will get back to you.`,
    ],
    link: { label: 'Go to the enquiry form', to: '/#contact' },
  },
  {
    question: 'What should I share when I contact you?',
    answer: [
      'It helps to tell us what you are looking for (residential or commercial, buying, selling or investing), your preferred location or project, your approximate budget and your timeline. This lets us give you relevant guidance from the start.',
    ],
  },
  {
    question: 'What are your contact details?',
    answer: [
      `Phone and WhatsApp: ${contactDetails.phone}. Email: ${contactDetails.email}. Office: ${contactDetails.office}.`,
    ],
  },
];

// Questions for one project, built from its supplied information
function projectFaqs(slug) {
  const project = findProject(slug);
  const developer = infoValue(project, 'Developer');
  const area = infoValue(project, 'Total Area') || infoValue(project, 'Total Land Area');
  const approval = infoValue(project, 'Approval / NOC');
  const paymentPlan = infoValue(project, 'Payment Plan');

  const items = [
    {
      question: `What is ${project.name}?`,
      answer: [project.overview[0]],
    },
    {
      question: `Where is ${project.name} located?`,
      answer: [[`${project.location}.`, project.locationNote].filter(Boolean).join(' ')],
    },
  ];
  if (developer || area || approval) {
    items.push({
      question: `What are the key details of ${project.name}?`,
      answer: [
        [
          developer && `${project.name} is developed by ${developer}.`,
          area && `Total area: ${area}.`,
          approval && `Approval / NOC: ${approval}.`,
        ]
          .filter(Boolean)
          .join(' '),
      ],
    });
  }
  items.push({
    question: `What opportunities does ${project.name} offer?`,
    answer: [`${project.features.map((feature) => feature.label).join(', ')}.`],
  });
  items.push({
    question: `What are the current prices and payment plans for ${project.name}?`,
    answer: [
      paymentPlan
        ? `The project information we have lists a payment plan of ${paymentPlan.toLowerCase()}. ${CURRENT_INFO}`
        : CURRENT_INFO,
    ],
  });
  return { id: slug, name: project.name, link: { label: `View ${project.name}`, to: `/projects/${slug}` }, items };
}

const dhaGroup = {
  id: 'dha-lahore',
  name: dha.name,
  link: { label: 'View DHA Lahore', to: '/projects/dha-lahore' },
  items: [
    { question: 'What is DHA Lahore?', answer: [dha.overview] },
    {
      question: 'Which DHA Lahore phases do you cover?',
      answer: [`${dhaPhases.map((phase) => phase.label).join(', ')}.`],
    },
    ...dhaPhases.map((phase) => ({
      question: `What does DHA Lahore ${phase.label} offer?`,
      answer: [phase.description],
    })),
    {
      question: 'What are the current prices and availability in DHA Lahore?',
      answer: [CURRENT_INFO],
    },
  ],
};

export const projectFaqGroups = [
  projectFaqs('lahore-smart-city'),
  projectFaqs('al-kabir-town-phase-2'),
  projectFaqs('capital-smart-city-islamabad'),
  projectFaqs('iris-tower'),
  projectFaqs('union-town-lahore'),
  projectFaqs('bahria-orchard-lahore'),
  projectFaqs('hs-prime-tower-lahore'),
  dhaGroup,
];

export const faqSections = [
  { id: 'general', title: 'General Questions', items: generalFaqs },
  { id: 'buying-investment', title: 'Buying & Investment', items: buyingFaqs },
  { id: 'projects', title: 'Project Questions', groups: projectFaqGroups },
  { id: 'contact-consultation', title: 'Contact & Consultation', items: contactFaqs },
];
