export type Project = { index: string; title: string; tag: string; summary: string; body: string[]; image: string; imageAlt: string; href: string; hrefLabel: string; facts: string[] };
export type Quote = { text: string; author: string; source: string };
export type FaqItem = { q: string; a: string };
export type SiteContent = {
  meta: { title: string; description: string; ogTitle: string; ogDescription: string };
  nav: { work: string; approach: string; proof: string; faq: string; contact: string; cta: string };
  hero: { eyebrow: string; title: string; titleAccent: string; lede: string; note: string; parcours: string; cta: string; ctaSecondary: string; price: string };
  demos: { eyebrow: string; title: string; intro: string };
  payment: { title: string; items: string[]; note: string };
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
    cta: 'Send your link',
  },
  hero: {
    eyebrow: 'Independent developer · Nantes, France / New Zealand',
    title: 'A small site,',
    titleAccent: 'done properly.',
    lede: 'I make one-page websites for local cafés, motels, holiday parks and makers. Clear for Google, easy on a phone, and built before you pay anything.',
    note: 'You deal with me directly — no agency. Based in Nantes, currently travelling New Zealand by campervan.',
    parcours: 'Master in full-stack development, three years building software at La Poste in France, now building sites with Next.js.',
    cta: 'See your free preview',
    ctaSecondary: 'See the work',
    price: 'From NZ$800',
  },
  figures: [
    { value: '3', label: 'years as a full-stack developer at La Poste, after a Master in full-stack development' },
    { value: '5', label: 'languages on one client site: FR, EN, ES, RO, AR' },
    { value: '36', label: 'five-star Google reviews for my earlier computer-repair work in Nantes' },
  ],
  demos: {
    eyebrow: 'Work',
    title: 'See what yours could look like',
    intro: 'I have no New Zealand client sites to show yet, so I built three demos instead: a café, a motel and a trade. They are fictional businesses, labelled Demo on every page. Open one on your phone. That is the standard your page would be built to.',
  },
  payment: {
    title: 'How payment works',
    items: [
      'Zero deposit. Nothing to pay to start.',
      'You see the finished draft first and ask for changes.',
      'Invoice only after you approve the draft. If it is not right, you pay nothing.',
      'The domain is registered in your name, and the code is yours.',
    ],
    note: 'One-page site from NZ$800, extra features NZ$100 each, hosting NZ$50 a month or NZ$100 with small monthly updates. Scope and price are confirmed in writing before work starts. Hosting covers the site being online with HTTPS and the domain looked after; you can also take the code and domain and leave, with no exit fee.',
  },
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
    intro: 'Three demos for the businesses I serve here, then eleven builds. One habit: work out what a visitor needs, then take away everything that slows them down.',
    projects: [
      {
        index: '01',
        title: 'RateBench',
        tag: 'Mobile app · Android + PWA + Supabase',
        summary: 'A mobile-first app to catalog, rate and photograph remarkable public benches and rest spots. Android (Kotlin) + PWA + Supabase backend.',
        body: [
          'RateBench is a real product: a mobile-first app that lets you catalog, rate and photograph public benches and rest spots worth remembering.',
          'Built with Android (Kotlin) for the native experience and a PWA for the web, backed by Supabase for storage and auth. The idea is simple: benches and rest spots are everywhere, and no one catalogues them.',
          'It shows end-to-end mobile development: native Android, web PWA, and a real backend with auth and storage.',
        ],
        image: '',
        imageAlt: '',
        href: 'https://github.com/Potowai/RateBench',
        hrefLabel: 'View on GitHub',
        facts: ['Android (Kotlin)', 'PWA', 'Supabase', 'Auth + storage'],
      },
      {
        index: '02',
        title: 'NeoGuessr',
        tag: 'Arcade game · TypeScript',
        summary: 'Neon Atlas: an arcade geography game with satellite imagery, neon map, indices and scoring. Built in TypeScript.',
        body: [
          'NeoGuessr is an arcade-style geography guessing game. Satellite imagery, a neon-styled map, progressive hints and a scoring system that rewards accuracy and speed.',
          'Built in TypeScript with a focus on visual polish and game feel. The neon aesthetic and the scoring loop make it engaging rather than educational.',
          'It demonstrates game logic, state management and real-time interaction in a browser.',
        ],
        image: '',
        imageAlt: '',
        href: 'https://github.com/Potowai/NeoGuessr',
        hrefLabel: 'View on GitHub',
        facts: ['TypeScript', 'Arcade game', 'Satellite imagery', 'Scoring system'],
      },
      {
        index: '03',
        title: 'CarbonSite',
        tag: 'PWA · Hackathon Capgemini',
        summary: 'A mobile-first PWA that estimates the carbon footprint of any website. Built during a Capgemini hackathon.',
        body: [
          'CarbonSite estimates the carbon footprint of a website from its size, requests and hosting. Mobile-first, with a REST API backend.',
          'Built during a Capgemini hackathon (#26). The idea: make the environmental cost of web pages visible and actionable, not abstract.',
          'It shows full-stack development under time pressure: React front-end, Flask API, SQLite storage, and a clear user-facing metric.',
        ],
        image: '',
        imageAlt: '',
        href: 'https://github.com/Potowai/carbon-site',
        hrefLabel: 'View on GitHub',
        facts: ['PWA', 'React', 'Flask API', 'SQLite', 'Hackathon'],
      },
      {
        index: '04',
        title: 'Copilot Tracker',
        tag: 'Desktop widget · Windows',
        summary: 'A lightweight Windows system-tray widget that tracks GitHub Copilot credits and Claude Code usage in real time.',
        body: [
          'A small Windows widget that sits in the system tray and shows remaining Copilot credits, reset countdown and weekly usage bars. No window clutter, just an icon and a tooltip.',
          'Built in Python with a native system-tray integration. It reads local usage data and updates without blocking the desktop.',
          'It demonstrates desktop-app thinking: small footprint, useful at a glance, and built for a real daily need.',
        ],
        image: '',
        imageAlt: '',
        href: 'https://potowai.github.io/github-copilot-tracker/',
        hrefLabel: 'Visit the app',
        facts: ['Python', 'Windows widget', 'System tray', 'Real-time usage'],
      },
      {
        index: '05',
        title: 'Service Web Back',
        tag: 'Backend API · NestJS',
        summary: 'A typed REST API with modules, guards, validation and Swagger documentation. RabbitMQ, Mongoose, TypeORM, PostgreSQL.',
        body: [
          'A NestJS backend with a typed REST API, modular architecture, guards, validation pipes and auto-generated Swagger documentation.',
          'It uses RabbitMQ for messaging, Mongoose and TypeORM for data, and PostgreSQL for persistence. The architecture is layered and testable.',
          'It shows backend engineering: clean module boundaries, typed contracts, and documentation that stays in sync with the code.',
        ],
        image: '',
        imageAlt: '',
        href: 'https://service-web-back.vercel.app',
        hrefLabel: 'Visit the API',
        facts: ['NestJS', 'TypeScript', 'RabbitMQ', 'PostgreSQL', 'Swagger'],
      },
      {
        index: '06',
        title: 'AI Benchmark Explorer',
        tag: 'Dashboard · Full-stack',
        summary: 'A dashboard comparing 110+ LLMs by Chatbot Arena Elo and API price, with a SQLite backend and REST API.',
        body: [
          'A comparison dashboard for 110+ large language models: Chatbot Arena Elo scores, API pricing, and side-by-side filtering.',
          'Backed by SQLite with a REST API, served from a single page. The goal is to make model selection a data decision, not a marketing one.',
          'It shows full-stack work: data ingestion, a REST API, and a dense but readable interface for comparing numbers.',
        ],
        image: '',
        imageAlt: '',
        href: 'https://github.com/Potowai/improved-system',
        hrefLabel: 'View on GitHub',
        facts: ['Flask', 'SQLite', 'REST API', '110+ models', 'Data viz'],
      },
      {
        index: '07',
        title: 'Interactive Portfolio',
        tag: 'Creative dev · Next.js + WebGL',
        summary: 'An interactive portfolio with a Bento Grid, WebGL scenes and animations. Next.js 15, React Three Fiber, Tailwind.',
        body: [
          'An interactive portfolio built with Next.js 15, React Three Fiber and Tailwind. Bento grid layout, WebGL scenes, and scroll-driven animations.',
          'The WebGL scenes are not decoration: they are the portfolio. The page exists to show what the code can do.',
          'It demonstrates creative development: 3D in the browser, animation choreography, and a layout that breaks the grid on purpose.',
        ],
        image: '',
        imageAlt: '',
        href: 'https://alexisf.vercel.app',
        hrefLabel: 'Visit the site',
        facts: ['Next.js 15', 'React Three Fiber', 'WebGL', 'Tailwind', 'Animations'],
      },
      {
        index: '08',
        title: 'Lootopia',
        tag: 'PWA game · Next.js',
        summary: 'A Next.js PWA game with Tailwind: React, TypeScript, offline support and installable.',
        body: [
          'Lootopia is a game built as a Next.js PWA: React, TypeScript, Tailwind, and service-worker offline support. Installable on mobile and desktop.',
          'The PWA layer is the point: a web game that behaves like a native app, with offline play and push notifications.',
          'It shows modern front-end engineering: a component architecture, PWA capabilities, and a game loop in the browser.',
        ],
        image: '',
        imageAlt: '',
        href: 'https://front-lootopia.vercel.app',
        hrefLabel: 'Play the game',
        facts: ['Next.js', 'TypeScript', 'Tailwind', 'PWA', 'Offline support'],
      },
      {
        index: '09',
        title: 'Cat Years',
        tag: 'Web app · TanStack Start',
        summary: "Calculate your cat's real age in human years, with scientific rigour. TanStack Start, deployed on Vercel.",
        body: [
          "A small, polished web app that converts a cat's age to human years using a real formula, not a joke. Built with TanStack Start and deployed on Vercel.",
          'The point is the craft: a single-purpose tool with a clear result, fast load, and no clutter. Sometimes the best product is a small one.',
          'It shows that a focused tool can be more useful than a large one, and that TanStack Start is ready for production.',
        ],
        image: '',
        imageAlt: '',
        href: 'https://cat-years-iota.vercel.app',
        hrefLabel: 'Try it',
        facts: ['TanStack Start', 'TypeScript', 'Vercel', 'Single-purpose tool'],
      },
      {
        index: '10',
        title: 'Atelier Fiolleau',
        tag: 'Client work · Web design',
        summary: 'A five-page showcase site for a web-design practice in Nantes: clear offers, a four-step process, guides and client reviews.',
        body: [
          'A five-page showcase site for a web-design practice in Nantes. Clear offers, a four-step process, guides and client reviews — all without making anyone hunt for the point.',
          'Built with unique design, responsive layout, SEO from the first line of code, and hosting plus HTTPS included.',
          'It is the reference for what a small business site should feel like: calm, fast, and obvious.',
        ],
        image: '/images/atelier.webp',
        imageAlt: 'Homepage of the Atelier Fiolleau website, a web-design practice in Nantes',
        href: 'https://atelier-fiolleau.vercel.app',
        hrefLabel: 'Visit the site',
        facts: ['5 pages', '4-step process', 'Guides', 'Client reviews', 'SEO from day one'],
      },
      {
        index: '11',
        title: 'Manuela Edom',
        tag: 'Client · Web design · Nantes',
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
    ],
    cta: 'Send me your link',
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
        body: 'Once I have your text and photos, I usually show a first draft within 7 to 10 working days. You see the finished pages before anything is invoiced. Tell me what should change; if the result is not right for you, you pay nothing.',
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
        a: 'A custom one-page site, structured for Google and assistants, mobile-first and fast. Hosting is NZ$50 a month, or NZ$100 with small monthly updates. We confirm the exact scope and price in writing.',
      },
      {
        q: 'How long will it take?',
        a: 'I reply within two working days. Once we have agreed the scope in writing and I have your text and photos, I usually show a first draft within 7 to 10 working days. If that timing does not work, I will say so before we start, not after.',
      },
      {
        q: 'How and when do I pay?',
        a: 'There is no deposit. I build the site, you see the finished draft and ask for changes, and I only invoice you after you approve it. If it is not right for you, you pay nothing. The domain is registered in your name.',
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
    lede: 'Send me your business link today and tell me where you want to be found. I reply personally, with a few questions and an honest answer about whether I am a good fit.',
    note: 'No agency and no sales call — just a direct conversation. If the site is not right when you see it, you pay nothing.',
    cta: 'Message me now',
    channels: [
      { label: 'WhatsApp', value: '+64 27 345 3686', href: 'https://wa.me/64273453686' },
      { label: 'Email', value: 'alexis@potowai.tech', href: 'mailto:alexis@potowai.tech' },
      { label: 'LinkedIn', value: 'linkedin.com/in/alexis-fiolleau', href: 'https://linkedin.com/in/alexis-fiolleau' },
      { label: 'Earlier activity', value: 'atelier-fiolleau.fr', href: 'https://atelier-fiolleau.fr/' },
    ],
    footer: 'Alexis Fiolleau — independent developer. Nantes / New Zealand.',
  },
};
