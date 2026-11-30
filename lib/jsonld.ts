import { content } from '../content/site';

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
