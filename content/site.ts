export type Project = { index: string; title: string; tag: string; summary: string; body: string[]; image: string; imageAlt: string; href: string; hrefLabel: string; facts: string[] };
export type Quote = { text: string; author: string; source: string };
export type FaqItem = { q: string; a: string };
export type SiteContent = {
  meta: { title: string; description: string; ogTitle: string; ogDescription: string };
  nav: { work: string; approach: string; proof: string; faq: string; contact: string; cta: string };
  hero: { eyebrow: string; title: string; titleAccent: string; lede: string; note: string; cta: string; ctaSecondary: string; price: string };
  figures: { value: string; label: string }[];
  verticals: { title: string; detail: string }[];
  proofBand: { label: string; items: string[] };
  answerDemo: { label: string; question: string; answer: string; source: string; caveat: string };
  ownership: { title: string; items: string[]; note: string };
  work: { eyebrow: string; title: string; intro: string; projects: Project[]; cta: string };
  approach: { eyebrow: string; title: string; intro: string; steps: { index: string; title: string; body: string }[] };
  proof: { eyebrow: string; title: string; intro: string; quotes: Quote[]; note: string; ratingLabel: string };
  faq: { eyebrow: string; title: string; items: FaqItem[] };
  contact: { eyebrow: string; title: string; lede: string; note: string; cta: string; channels: { label: string; value: string; href: string }[]; footer: string };
};

export const content: SiteContent = {
  meta: {
    title: 'Alexis Fiolleau — websites for local business',
    description: 'Custom one-page websites for cafés, motels, holiday parks and makers in New Zealand and France. Built before you pay. Scope and price confirmed in writing.',
    ogTitle: 'A small site, done properly',
    ogDescription: 'Clear, fast one-page websites for local businesses — in New Zealand and France. You see the finished site before you pay.',
  },
  nav: {
    work: 'Work',
    approach: 'Approach',
    proof: 'Reviews',
    faq: 'FAQ',
    contact: 'Contact',
    cta: 'Start a project',
  },
  hero: {
    eyebrow: 'Independent developer · Nantes, France / New Zealand',
    title: 'A small site,',
    titleAccent: 'done properly.',
    lede: 'I make one-page websites for local cafés, motels, holiday parks and makers. Clear for Google, easy on a phone, and built before you pay anything.',
    note: 'You deal with me directly — no agency. Based in Nantes, currently travelling New Zealand by campervan.',
    cta: 'Get a free preview',
    ctaSecondary: 'See the work',
    price: 'From NZ$1,725 incl. GST',
  },
  figures: [
    { value: '5', label: 'years repairing computers before I built websites' },
    { value: '36', label: 'five-star Google reviews for that repair work' },
    { value: '5', label: 'languages on one site: FR, EN, ES, RO, AR' },
  ],
  verticals: [
    { title: 'Cafés & restaurants', detail: 'Menu, hours and map in the first screen. One tap to call.' },
    { title: 'Motels & holiday parks', detail: 'Dates, rates and a direct booking path — no commission page in between.' },
    { title: 'Trades & services', detail: 'What you do, where you work, and a click-to-call button.' },
  ],
  proofBand: {
    label: 'Measured on this page',
    items: [
      '0 external requests',
      '0 trackers',
      'Pre-rendered static pages',
      'Fonts hosted here, not fetched elsewhere',
    ],
  },
  answerDemo: {
    label: 'Illustrative example — not a ranking claim',
    question: '“Who builds one-page websites for cafés in Nelson?”',
    answer: 'A useful answer names the business, says what it does, where it works, its opening hours and how to contact it. That is the information I put on the page and in the structured data.',
    source: 'Example only. It is not a real client result and no position or citation is promised.',
    caveat: 'No one can promise a Google position or an AI citation. I build the foundations that make a business easy to understand.',
  },
  ownership: {
    title: 'Yours from day one',
    items: ['Code', 'Domain', 'Hosting', 'Passwords'],
    note: 'No exit fee. No lock-in. If we stop working together, the site stays with your business.',
  },
  work: {
    eyebrow: '01 / Work',
    title: 'The work',
    intro: 'Three different jobs, one habit: work out what a visitor needs, then take away everything that slows them down.',
    projects: [
      {
        index: '01',
        title: 'Atelier Fiolleau',
        tag: 'Web design practice · Nantes',
        summary: 'Five pages that explain an offer, a four-step process, guides and what clients said — without making anyone hunt for the point.',
        body: [
          'A web-design practice in Nantes wanted a site that said plainly what it does and how a project actually runs.',
          'I designed and built all five pages: the offers, the four-step process, the guides and a place for clients’ words. I kept the paths short and the language calm, so the offer could be understood in one pass.',
          'The result is a quiet site that is easy to move through. Nothing is promised that cannot be shown.',
        ],
        image: '/images/atelier.webp',
        imageAlt: 'Homepage of the Atelier Fiolleau website, a web-design practice in Nantes',
        href: 'https://atelier-fiolleau.fr/',
        hrefLabel: 'Visit atelier-fiolleau.fr',
        facts: ['5 pages', '4-step process', 'Guides and client feedback'],
      },
      {
        index: '02',
        title: 'Manuela Edom',
        tag: 'Psychomotricienne · Nantes',
        summary: 'A calm five-language site: the approach, reasons to consult, sessions and fees, a FAQ and one clear way to book.',
        body: [
          'A psychomotricienne in Nantes needed to be findable by people looking for help — often on a phone, sometimes in another language.',
          'I built the site in French, English, Spanish, Romanian and Arabic. The section order stays the same in every version, so the content does the work rather than the navigation.',
          'The site stays readable in all five languages and gives visitors one direct route to booking.',
        ],
        image: '/images/manuela-edom.webp',
        imageAlt: 'Homepage of the Manuela Edom psychomotricienne website in Nantes',
        href: 'https://psychomotriciennenantes.fr/',
        hrefLabel: 'Visit psychomotriciennenantes.fr',
        facts: ['5 languages: FR · EN · ES · RO · AR', 'FAQ and booking', 'Nantes, France'],
      },
      {
        index: '03',
        title: 'A tool for myself',
        tag: 'Personal project · phone-first',
        summary: 'A small filtering app for Vinted and Le Bon Coin listings: instant search, filters, seen markers and tracking.',
        body: [
          'I wanted a quicker way to watch second-hand listings, so I built my own tool.',
          'Search responds as you type, and you can filter by condition, platform, brand and capacity. Listings can be marked as seen and followed over time, in an interface designed for a phone first.',
          'It is a personal project rather than a client site. It is here because it shows how I think about speed and real content.',
        ],
        image: '',
        imageAlt: '',
        href: '',
        hrefLabel: '',
        facts: ['Instant search', 'Condition · platform · brand · capacity filters', 'Seen markers and tracking'],
      },
    ],
    cta: 'Tell me what you need',
  },
  approach: {
    eyebrow: '02 / Approach',
    title: 'How we work',
    intro: 'You tell me what you need, I build it, and you see the finished pages before any money changes hands. The scope is written down first, so nothing comes as a surprise.',
    steps: [
      {
        index: '01',
        title: 'A short talk',
        body: 'We discuss your business, the people you want to reach and what a visitor should do next.',
      },
      {
        index: '02',
        title: 'Scope in writing',
        body: 'I send the pages, the features and the price in writing before any work starts. Nothing is invoiced before you see the finished site.',
      },
      {
        index: '03',
        title: 'Built, then shown',
        body: 'You see the finished pages before anything is invoiced. Tell me what should change; if the result is not right for you, you pay nothing.',
      },
      {
        index: '04',
        title: 'Yours to keep',
        body: 'You pay once you are satisfied. Hosting, HTTPS and light maintenance (NZ$50–100/month) are available, and the domain stays in your name.',
      },
    ],
  },
  proof: {
    eyebrow: '03 / Proof',
    title: 'What they said',
    intro: 'Before websites, I spent five years repairing computers in Nantes. The 36 five-star Google reviews below come from that earlier work — they are not reviews of my web design. I include them because they are real, and because they say something about how I work.',
    quotes: [
      {
        text: 'Many thanks for getting my computer back into working order. I was very happy to have it back so quickly, with clear advice on how to stop the problem coming back.',
        author: 'Claire D.',
        source: 'Translated from French · Google review, computer repair · share.google/6mTKR8mZiR7SISvaP',
      },
      {
        text: 'Fast, dependable service on an old laptop that was awkward to take apart. The cleaning was done properly and the follow-up was very professional.',
        author: 'Nicolas D.',
        source: 'Translated from French · Google review, computer repair · share.google/6mTKR8mZiR7SISvaP',
      },
      {
        text: 'Very responsive, skilled and a good listener. The advice I was given was useful and easy to put into practice.',
        author: 'Françoise L.',
        source: 'Translated from French · Google review, computer repair · share.google/6mTKR8mZiR7SISvaP',
      },
    ],
    note: 'Sources: https://share.google/6mTKR8mZiR7SISvaP and https://atelier-fiolleau.fr/. These reviews concern computer repair in Nantes, not web design.',
    ratingLabel: '36 Google reviews · 5.0 — computer repair, not web design',
  },
  faq: {
    eyebrow: '04 / FAQ',
    title: 'Good questions',
    items: [
      {
        q: 'What is included?',
        a: 'A custom one-page site, structured for Google and assistants, mobile-first and fast. Hosting and HTTPS are included; light maintenance is NZ$50–100/month. We confirm the exact scope and price in writing.',
      },
      {
        q: 'How long will it take?',
        a: 'It depends on the pages and the material you already have. I will give you a realistic timeline once we have agreed the scope in writing.',
      },
      {
        q: 'What should I prepare?',
        a: 'Your text, photos and opening hours, if you have them. That is enough to start — I will tell you if anything else would help.',
      },
      {
        q: 'Who owns the domain?',
        a: 'You do. I can help set it up, but the domain and the site stay in your name, so you are never tied to me.',
      },
      {
        q: 'Are you in New Zealand right now?',
        a: 'Yes, on a working holiday, travelling by campervan. My base is Nantes in France, and I work with clients in both countries.',
      },
      {
        q: 'Do you take clients in France?',
        a: 'Yes. I am French and based in Nantes, and I work with local businesses there too. The same written scope applies in either country.',
      },
      {
        q: 'Will I be first on Google or quoted by an AI?',
        a: 'No one can promise that. I build clear structure, Schema.org data, fast mobile pages, visible hours and a direct contact path — the foundations that help you get found.',
      },
    ],
  },
  contact: {
    eyebrow: '05 / Contact',
    title: 'Say hello',
    lede: 'Tell me what your business does and where you want to be found. I reply personally, with a few questions and an honest answer about whether I am a good fit.',
    note: 'No agency and no sales call — just a direct conversation. If the site is not right when you see it, you pay nothing.',
    cta: 'Message me on WhatsApp',
    channels: [
      { label: 'WhatsApp', value: '+64 27 345 3686', href: 'https://wa.me/64273453686' },
      { label: 'Email', value: 'fiolleaua@gmail.com', href: 'mailto:fiolleaua@gmail.com' },
      { label: 'LinkedIn', value: 'linkedin.com/in/alexis-fiolleau', href: 'https://linkedin.com/in/alexis-fiolleau' },
      { label: 'Earlier activity', value: 'atelier-fiolleau.fr', href: 'https://atelier-fiolleau.fr/' },
    ],
    footer: 'Alexis Fiolleau — independent developer. Nantes / New Zealand.',
  },
};
