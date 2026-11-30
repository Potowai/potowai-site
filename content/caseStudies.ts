export type CaseStudy = {
  slug: string;
  projectIndex: string;
  client: string;
  tag: string;
  title: string;
  summary: string;
  context: string;
  decision: string;
  outcome: string;
  facts: string[];
  image: string;
  imageAlt: string;
  liveUrl: string;
  liveLabel: string;
  relatedVertical: string;
  meta: { title: string; description: string };
};

export const caseStudies: CaseStudy[] = [
  {
    slug: 'atelier-fiolleau',
    projectIndex: '01',
    client: 'Atelier Fiolleau',
    tag: 'Web design practice · Nantes',
    title: 'Five pages that say one thing clearly',
    summary:
      'A Nantes web-design practice: the offer, a four-step process, guides and client feedback, set out so the point is clear at a glance.',
    context:
      'Atelier Fiolleau is a web-design practice based in Nantes. The site needed to explain the offer, how a project runs, the guides and what clients had said. All of it had to make sense at a glance.',
    decision:
      'Short paths and calm language did most of the work. The content was split into five pages, so the offers, the four steps, the guides and the feedback each have one clear place. Extra claims were left out on purpose.',
    outcome:
      'Visitors move through five short pages without hunting for the point. Every part of the offer has a place of its own. Nothing on the site claims more than the work can show.',
    facts: ['Five pages', 'Four-step process', 'Practical guides', 'Client feedback'],
    image: '/images/atelier.webp',
    imageAlt: 'The Atelier Fiolleau homepage — a web-design practice in Nantes',
    liveUrl: 'https://atelier-fiolleau.fr/',
    liveLabel: 'See the live site',
    relatedVertical: 'trades-services',
    meta: {
      title: 'Atelier Fiolleau — A Five-Page Site for a Nantes Practice',
      description:
        'A Nantes web-design practice wanted a clear offer at a glance. Five pages cover the four steps, guides and client feedback, with no claim the work cannot show.',
    },
  },
  {
    slug: 'manuela-edom',
    projectIndex: '02',
    client: 'Manuela Edom',
    tag: 'Psychomotricienne · Nantes',
    title: 'One clear path, in five languages',
    summary:
      'A Nantes psychomotricienne’s site in five languages — approach, reasons to consult, sessions, fees, a FAQ and one direct way to book.',
    context:
      'A psychomotricienne in Nantes wanted people to understand her work before they got in touch — often on a phone, sometimes in another language. The site covers the approach, reasons to consult, sessions and fees, plus a FAQ. This is a consultation practice, not a café; the link to the cafés-and-restaurants vertical is an example of local clarity, not a description of the business.',
    decision:
      'The site was written in French, English, Spanish, Romanian and Arabic. The same sections appear in the same order in each version, so the content carries the explanation instead of the navigation. Booking sits on one direct path from every language.',
    outcome:
      'Every version reads cleanly, with the same information in the same place. Visitors can reach the booking page without switching language or searching the menu. It is a small local practice with a single, plain next step.',
    facts: [
      'Five languages: FR · EN · ES · RO · AR',
      'FAQ and fees',
      'Online booking',
      'Nantes, France',
    ],
    image: '/images/manuela-edom.webp',
    imageAlt: 'The Manuela Edom site — a psychomotricienne practice in Nantes',
    liveUrl: 'https://psychomotriciennenantes.fr/',
    liveLabel: 'See the live site',
    relatedVertical: 'cafes-restaurants',
    meta: {
      title: 'Manuela Edom — Five Languages, One Booking Path in Nantes',
      description:
        'A Nantes psychomotricienne, five languages and one booking path. Approach, fees and FAQ stay in the same order in French, English, Spanish, Romanian and Arabic.',
    },
  },
  {
    slug: 'listings-tool',
    projectIndex: '03',
    client: 'Personal project',
    tag: 'Personal tool · phone-first',
    title: 'A faster way to scan second-hand listings',
    summary:
      'A personal filtering tool for Vinted and Le Bon Coin: instant search, filters for condition, platform, brand and capacity, plus seen markers and progress tracking.',
    context:
      'Watching second-hand listings means scanning a lot of noise quickly. I wanted one place to search Vinted and Le Bon Coin and to remember what I had already seen. The tool was made for my own use, not for a client.',
    decision:
      'The phone came first, because that is where listings get checked. Search reacts as you type, and filters stay limited to condition, platform, brand and capacity. Seen markers keep a listing from being read twice; a simple view shows progress over time.',
    outcome:
      'It is still a personal project, shared as a way of thinking about speed and real content. The interface stays small and quick to scan on a phone. It shares only the theme of fast mobile search with the motels-and-holiday-parks vertical — there is no direct link between the two.',
    facts: [
      'Instant search',
      'Condition · platform · brand · capacity filters',
      'Seen markers',
      'Progress tracking',
    ],
    image: '',
    imageAlt: '',
    liveUrl: '',
    liveLabel: '',
    relatedVertical: 'motels-holiday-parks',
    meta: {
      title: 'Listings Tool — Fast Second-Hand Search, Built Phone-First',
      description:
        'A personal tool for Vinted and Le Bon Coin: search as you type, filters for condition, platform, brand and capacity, plus seen markers and progress on a phone.',
    },
  },
];
