import { content } from '@/content/site';

const ORIGIN = 'https://potowai.tech';
const SITE_URL = `${ORIGIN}/`;

const PERSON_ID = `${SITE_URL}#person`;
const SERVICE_ID = `${SITE_URL}#professional-service`;
const WEBSITE_ID = `${SITE_URL}#website`;
const WEBPAGE_ID = `${SITE_URL}#webpage`;
const FAQ_ID = `${SITE_URL}#faq`;

export function buildJsonLd(): Record<string, unknown> {
  const site = content;
  const language = 'en';

  const personDescription = 'Independent web developer, French, based in Nantes and currently on a working holiday in New Zealand. Direct contact, no agency. He spent five years repairing computers in Nantes, where he received 36 five-star Google reviews for that repair work, not for web design.';

  const serviceDescription = 'Custom one-page websites for cafés, motels, holiday parks and makers in New Zealand and France. Clear structure for Google and AI assistants, mobile-first, fast, hosting and HTTPS included, light maintenance available. From NZ$1,725 incl. GST; maintenance NZ$50–100/month. One site was published in five languages (FR, EN, ES, RO, AR).';

  const person = {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: 'Alexis Fiolleau',
    url: SITE_URL,
    description: personDescription,
    jobTitle: 'Independent web developer',
    nationality: { '@type': 'Country', name: 'France' },
    address: { '@type': 'PostalAddress', addressLocality: 'Nantes', addressCountry: 'FR' },
    email: 'fiolleaua@gmail.com',
    telephone: '+64273453686',
    sameAs: ['https://linkedin.com/in/alexis-fiolleau', 'https://atelier-fiolleau.fr/'],
  };

  const service = {
    '@type': 'ProfessionalService',
    '@id': SERVICE_ID,
    name: 'Alexis Fiolleau — custom one-page websites',
    description: serviceDescription,
    url: SITE_URL,
    provider: { '@id': PERSON_ID },
    areaServed: [
      { '@type': 'Country', name: 'France' },
      { '@type': 'Country', name: 'New Zealand' },
    ],
    priceRange: site.hero.price,
    email: 'fiolleaua@gmail.com',
    telephone: '+64273453686',
  };

  const webSite = {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: SITE_URL,
    name: 'Potowai',
    description: site.meta.description,
    inLanguage: language,
    publisher: { '@id': PERSON_ID },
  };

  const webPage = {
    '@type': 'WebPage',
    '@id': WEBPAGE_ID,
    url: SITE_URL,
    name: site.meta.title,
    description: site.meta.description,
    inLanguage: language,
    isPartOf: { '@id': WEBSITE_ID },
    about: [{ '@id': PERSON_ID }, { '@id': SERVICE_ID }],
    mainEntity: { '@id': SERVICE_ID },
  };

  const faqPage = {
    '@type': 'FAQPage',
    '@id': FAQ_ID,
    url: FAQ_ID,
    name: site.faq.title,
    inLanguage: language,
    isPartOf: { '@id': WEBPAGE_ID },
    mainEntity: site.faq.items.map((item, index) => ({
      '@type': 'Question',
      '@id': `${SITE_URL}#faq-question-${index + 1}`,
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };

  return {
    '@context': 'https://schema.org',
    '@graph': [person, service, webSite, webPage, faqPage],
  };
}

type InfoPageSlug =
  | 'about'
  | 'pricing'
  | 'cafes-restaurants'
  | 'motels-holiday-parks'
  | 'trades-services';

type CaseStudySlug = 'atelier-fiolleau' | 'manuela-edom' | 'listings-tool';

type PageDefinition = { path: string; name: string; description: string; serviceType?: string };

const INFO_PAGES: Record<InfoPageSlug, PageDefinition> = {
  about: {
    path: 'about/',
    name: 'About — Alexis Fiolleau',
    description:
      'Independent web developer based in Nantes, France, currently on a working holiday in New Zealand. Direct contact, no agency. Five years repairing computers in Nantes before building websites.',
  },
  pricing: {
    path: 'pricing/',
    name: 'Pricing — custom one-page websites',
    description:
      'Custom one-page websites from NZ$1,725 incl. GST (NZ$1,500 + GST). Scope and price confirmed in writing before work starts. You see the finished site before you pay. Light maintenance NZ$50–100/month.',
  },
  'cafes-restaurants': {
    path: 'cafes-restaurants/',
    name: 'Websites for cafés and restaurants',
    description:
      'One-page websites for cafés and restaurants: menu, opening hours and a map in the first screen, with one tap to call. Scope and price are agreed in writing before work starts.',
    serviceType: 'Websites for cafés and restaurants',
  },
  'motels-holiday-parks': {
    path: 'motels-holiday-parks/',
    name: 'Websites for motels and holiday parks',
    description:
      'One-page websites for motels and holiday parks: dates, rates and a direct booking path without a commission page in between. Scope and price are agreed in writing before work starts.',
    serviceType: 'Websites for motels and holiday parks',
  },
  'trades-services': {
    path: 'trades-services/',
    name: 'Websites for trades and services',
    description:
      'One-page websites for trades and local services: what you do, where you work, and a click-to-call button. Scope and price are agreed in writing before work starts.',
    serviceType: 'Websites for trades and services',
  },
};

const VERTICAL_FAQS: Partial<Record<InfoPageSlug, { q: string; a: string }[]>> = {
  'cafes-restaurants': [
    {
      q: 'What can a café or restaurant site show?',
      a: 'A one-page site can put the menu, opening hours and a map in the first screen, with one tap to call. The pages and wording are agreed in writing before work starts.',
    },
    {
      q: 'Will this put my restaurant first on Google?',
      a: 'No. No one can guarantee a Google ranking or an AI citation. The site is built with clear structure, Schema.org data, fast mobile pages, visible opening hours and a direct contact path.',
    },
    {
      q: 'Who owns the site and the domain?',
      a: 'You do. The code, domain, hosting and passwords are yours from day one, with no exit fee and no lock-in.',
    },
  ],
  'motels-holiday-parks': [
    {
      q: 'What can a motel or holiday park site include?',
      a: 'A one-page site can show dates, rates and a direct booking path, without a commission page in between. What goes on the page is agreed in writing before work starts.',
    },
    {
      q: 'Is a top search position guaranteed?',
      a: 'No. No one can guarantee a Google ranking or an AI citation. The work focuses on clear structure, Schema.org data, fast pages on a phone and a direct way to book or call.',
    },
    {
      q: 'Do I keep control of the domain and hosting?',
      a: 'Yes. Code, domain, hosting and passwords stay in your name from day one, with no exit fee.',
    },
  ],
  'trades-services': [
    {
      q: 'What does a site for a trade or local service show?',
      a: 'It says what you do, where you work and gives visitors a click-to-call button. The scope is written down before work starts.',
    },
    {
      q: 'Can you guarantee leads or a Google position?',
      a: 'No. No one can guarantee a Google ranking, an AI citation or a number of enquiries. The site is made easy to understand, fast on a phone and direct to contact.',
    },
    {
      q: 'What does it cost and who owns it?',
      a: 'A one-page site starts at NZ$1,725 incl. GST, with light maintenance available at NZ$50–100/month. You own the code, domain, hosting and passwords from day one.',
    },
  ],
};

export function buildInfoPageJsonLd(slug: string): Record<string, unknown> {
  const page = INFO_PAGES[slug as InfoPageSlug];
  if (!page) {
    throw new Error(`Unknown info page slug: ${slug}`);
  }

  const pageUrl = `${SITE_URL}${page.path}`;
  const language = 'en';

  const webPage: Record<string, unknown> = {
    '@type': 'WebPage',
    '@id': `${pageUrl}#webpage`,
    url: pageUrl,
    name: page.name,
    description: page.description,
    inLanguage: language,
    isPartOf: { '@id': WEBSITE_ID },
    about: [{ '@id': PERSON_ID }],
  };

  const breadcrumb = {
    '@type': 'BreadcrumbList',
    '@id': `${pageUrl}#breadcrumb`,
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: page.name, item: pageUrl },
    ],
  };

  const graph: Record<string, unknown>[] = [webPage, breadcrumb];

  if (slug === 'pricing') {
    const offer = {
      '@type': 'Offer',
      '@id': `${pageUrl}#offer`,
      name: 'Custom one-page website',
      description: page.description,
      url: pageUrl,
      price: '1725',
      priceCurrency: 'NZD',
      priceSpecification: {
        '@type': 'PriceSpecification',
        price: '1725',
        priceCurrency: 'NZD',
        valueAddedTaxIncluded: true,
      },
    };
    const offerCatalog = {
      '@type': 'OfferCatalog',
      '@id': `${pageUrl}#offer-catalog`,
      name: 'One-page website offer',
      itemListElement: [offer],
    };
    webPage.mainEntity = { '@id': `${pageUrl}#offer-catalog` };
    graph.push(offerCatalog);
  } else if (slug === 'about') {
    const aboutPage = {
      '@type': 'AboutPage',
      '@id': `${pageUrl}#about-page`,
      url: pageUrl,
      name: page.name,
      description: page.description,
      inLanguage: language,
      isPartOf: { '@id': WEBSITE_ID },
      about: [{ '@id': PERSON_ID }],
      mainEntity: { '@id': PERSON_ID },
    };
    webPage.mainEntity = { '@id': `${pageUrl}#about-page` };
    graph.push(aboutPage);
  } else {
    const service = {
      '@type': 'Service',
      '@id': `${pageUrl}#service`,
      name: page.name,
      description: page.description,
      url: pageUrl,
      serviceType: page.serviceType ?? page.name,
      provider: { '@id': PERSON_ID },
      areaServed: [
        { '@type': 'Country', name: 'New Zealand' },
        { '@type': 'Country', name: 'France' },
      ],
    };
    const faqPage = {
      '@type': 'FAQPage',
      '@id': `${pageUrl}#faq`,
      url: pageUrl,
      name: `${page.name} — questions`,
      inLanguage: language,
      mainEntity: (VERTICAL_FAQS[slug as InfoPageSlug] ?? []).map((item, index) => ({
        '@type': 'Question',
        '@id': `${pageUrl}#faq-question-${index + 1}`,
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    };
    webPage.mainEntity = { '@id': `${pageUrl}#service` };
    graph.push(service, faqPage);
  }

  return { '@context': 'https://schema.org', '@graph': graph };
}

const CASE_STUDIES: Record<CaseStudySlug, number> = {
  'atelier-fiolleau': 0,
  'manuela-edom': 1,
  'listings-tool': 2,
};

export function buildCaseStudyJsonLd(slug: string): Record<string, unknown> {
  const projectIndex = CASE_STUDIES[slug as CaseStudySlug];
  if (projectIndex === undefined) {
    throw new Error(`Unknown case study slug: ${slug}`);
  }

  const project = content.work.projects[projectIndex];
  const caseUrl = `${SITE_URL}work/${slug}/`;
  const workUrl = `${SITE_URL}work/`;
  const language = 'en';

  const creativeWork = {
    '@type': 'CreativeWork',
    '@id': `${caseUrl}#creative-work`,
    url: caseUrl,
    name: project.title,
    description: project.summary,
    creator: { '@id': PERSON_ID },
    dateCreated: '2026',
    inLanguage: language,
    about: [{ '@id': PERSON_ID }],
  };

  const breadcrumb = {
    '@type': 'BreadcrumbList',
    '@id': `${caseUrl}#breadcrumb`,
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Work', item: workUrl },
      { '@type': 'ListItem', position: 3, name: project.title, item: caseUrl },
    ],
  };

  const webPage = {
    '@type': 'WebPage',
    '@id': `${caseUrl}#webpage`,
    url: caseUrl,
    name: `${project.title} — case study`,
    description: project.summary,
    inLanguage: language,
    isPartOf: { '@id': WEBSITE_ID },
    about: [{ '@id': PERSON_ID }],
    mainEntity: { '@id': `${caseUrl}#creative-work` },
  };

  return {
    '@context': 'https://schema.org',
    '@graph': [creativeWork, breadcrumb, webPage],
  };
}

export function buildFaqJsonLd(): Record<string, unknown> {
  const faqUrl = `${SITE_URL}faq/`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'FAQPage',
        '@id': `${faqUrl}#faq`,
        url: faqUrl,
        name: content.faq.title,
        inLanguage: 'en',
        mainEntity: content.faq.items.map((item, index) => ({
          '@type': 'Question',
          '@id': `${faqUrl}#question-${index + 1}`,
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a },
        })),
      },
    ],
  };
}
