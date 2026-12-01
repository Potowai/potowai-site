export type InfoPageKey = 'about' | 'pricing' | 'cafes-restaurants' | 'motels-holiday-parks' | 'trades-services';
export type PageSection = { heading: string; body: string[]; bullets?: string[] };
export type InfoPage = {
  eyebrow: string; title: string; titleAccent?: string; lede: string;
  sections: PageSection[];
  cta: { label: string; href: string };
  meta: { title: string; description: string };
};

const previewHref = 'https://wa.me/64273453686?text=Hi%20Alexis%20%E2%80%94%20here%27s%20my%20business%3A%20%5Bpaste%20your%20website%20or%20social-page%20link%5D.%20I%27d%20like%20a%20free%20preview.';

export const infoPages: Record<InfoPageKey, InfoPage> = {
  about: {
    eyebrow: 'About · Alexis Fiolleau',
    title: 'One person,',
    titleAccent: 'start to finish.',
    lede: 'I am Alexis Fiolleau, a French developer based in Nantes and currently in New Zealand on a working holiday, travelling by campervan. Local businesses here and in France ask me for a small website that says what they do and gets out of the way.',
    sections: [
      {
        heading: 'Who you talk to',
        body: [
          'There is no agency between us. You write to me, you talk to me, and I do the work myself. One person keeps the context, answers the questions and remembers what we agreed.',
          'I spent five years repairing computers in Nantes before I built websites. The 36 five-star Google reviews come from that repair work, not from web design. I kept the same habit of explaining a problem plainly.',
        ],
        bullets: ['Direct messages, not a sales call', 'Scope written down before work starts'],
      },
      {
        heading: 'Where I work',
        body: [
          'My base is Nantes; at the moment I am in New Zealand on a working holiday with a campervan. We agree the details by message, and I share the finished pages before any money changes hands.',
          'I take on cafés, motels, holiday parks and trades in both countries. The task is the same in each place: a short site a visitor can understand on a phone.',
        ],
      },
      {
        heading: 'What I make',
        body: [
          'The sites I build are one page, made for one business. Structure comes first, so Google and assistants can read the name, the offer, the hours and the contact details.',
          'Mobile comes first and pages load quickly; hosting and HTTPS are included. I also work in several languages: the Manuela Edom site in Nantes runs in French, English, Spanish, Romanian and Arabic.',
        ],
        bullets: ['Atelier Fiolleau — five-page web-design site', 'A phone-first tool for Vinted and Le Bon Coin listings'],
      },
      {
        heading: 'How I work',
        body: [
          'We agree the scope in writing before I start. Then I build the site and show it to you. If it is not what you wanted, you pay nothing; payment comes after you are happy with what you see.',
          'The code, domain, hosting and passwords are yours from day one, with no exit fee and no lock-in. Reach me on WhatsApp at +64 27 345 3686 or at fiolleaua@gmail.com.',
        ],
      },
    ],
    cta: { label: 'Start a conversation', href: '/#contact' },
    meta: {
      title: 'About Alexis Fiolleau — Independent Web Developer, Nantes',
      description: 'Alexis Fiolleau, French developer in Nantes, now travelling New Zealand by campervan. One point of contact, no agency: one-page sites for local businesses.',
    },
  },
  pricing: {
    eyebrow: 'Pricing · clear figures',
    title: 'One price for the site,',
    titleAccent: 'options if you need them.',
    lede: 'A custom one-page website costs NZ$1,725 including GST — NZ$1,500 plus GST. That figure buys a site built around your business, not a template left for you to fill in. Everything below is optional and agreed in writing before work starts.',
    sections: [
      {
        heading: 'The base price',
        body: [
          'You get a one-page site written for your business, structured so Google and assistants can read it, built mobile-first and kept fast. Hosting and HTTPS sit inside the price.',
          'We confirm exactly what the page will hold in writing before I begin. If something you want falls outside that scope, I will say so in the same message.',
        ],
        bullets: ['A custom one-page site', 'Structure for search and assistants', 'Mobile-first build, fast loading', 'Hosting and HTTPS included'],
      },
      {
        heading: 'Optional extras',
        body: [
          'Everything here is agreed in writing before work starts. Nothing is added to the bill without your approval.',
        ],
        bullets: [
          'Extra page (about, gallery, menu) — NZ$500 each',
          'Online booking or payments — from NZ$1,500 extra',
          'Second language on the same page — from NZ$400',
          'Logo and brand kit — from NZ$800',
        ],
      },
      {
        heading: 'After the preview',
        body: [
          'I build the site, then show it to you. Nothing is invoiced before that moment. Read it on your phone, ask for changes and decide from a finished page rather than a promise.',
          'If the result is not right for you, you pay nothing and we stop there. If it is right, you pay once you are satisfied with what you have seen.',
        ],
      },
      {
        heading: 'Monthly costs',
        body: [
          'Light maintenance is NZ$50–100 a month: small updates, checks and help when something needs a fix. You choose whether to take it. There is no compulsory subscription and no charge for leaving.',
          'Domains, hosting, passwords and code are in your name from day one. No exit fee, no lock-in — the site belongs to your business, not to me.',
        ],
      },
      {
        heading: 'Start here',
        body: [
          'Send your business name and a link to your current website or social page on WhatsApp. I will reply personally with a few questions and a free preview of what the page could look like.',
          'No sales call, no middle person. The same figures apply whether you are in New Zealand or France.',
        ],
      },
    ],
    cta: { label: 'Ask for a free preview', href: previewHref },
    meta: {
      title: 'Website Prices — NZ$1,725 Incl. GST, Options If You Need Them',
      description: 'Clear prices for a custom one-page website: NZ$1,725 incl. GST base price, optional extras from NZ$400, upkeep NZ$50–100/month. See the finished site before you pay.',
    },
  },
  'cafes-restaurants': {
    eyebrow: 'For cafés & restaurants',
    title: 'The essentials,',
    titleAccent: 'above the fold.',
    lede: 'Someone looking for a place to eat decides in seconds, usually on a phone. A small site can put the menu, hours and map in front of them straight away, with one tap to call.',
    sections: [
      {
        heading: 'First screen',
        body: [
          'The first screen carries what a hungry visitor came for: what you serve, when you are open, where you are and how to reach you. The menu sits one tap away, not three.',
          'Opening hours are written out in text, not trapped in an image. A map link and a click-to-call button make the next step obvious on a small screen.',
        ],
        bullets: ['Menu or a link to it', 'Opening hours in text', 'Map and directions'],
      },
      {
        heading: 'Why one page',
        body: [
          'A café does not need five pages to answer five questions. One well-ordered page holds the offer, the hours, the location and the contact details without sending anyone through a menu they did not ask for.',
          'That also keeps the site quick to load and simple to keep current. Change a seasonal dish or a holiday hour and there is only one place to update.',
        ],
      },
      {
        heading: 'A real example',
        body: [
          'Manuela Edom, a psychomotricienne in Nantes, is not a café — but her site shows the same idea at work. It sets out her approach, reasons people consult her, sessions and fees, a FAQ and a clear booking route.',
          'I built it in French, English, Spanish, Romanian and Arabic, with the same section order in every language. A visitor can find what matters without learning the layout first.',
        ],
      },
      {
        heading: 'Your place',
        body: [
          'Tell me what you serve, where you are and how people usually find you. I will send back a short written scope and a preview before any payment is discussed.',
          'Working holiday or Nantes, the same rules apply: one page, one person building it, and the site in your name from the first day.',
        ],
      },
    ],
    cta: { label: 'Ask for a preview', href: previewHref },
    meta: {
      title: 'Café & Restaurant Websites — One Page, Built to Be Found',
      description: 'One-page websites for cafés and restaurants in NZ and France: menu, hours and map on the first screen, click-to-call, fast on mobile. Preview before payment.',
    },
  },
  'motels-holiday-parks': {
    eyebrow: 'For motels & holiday parks',
    title: 'Fewer clicks,',
    titleAccent: 'direct bookings.',
    lede: 'A traveller on the road wants three things: dates, a price and a way to book. Put those on one fast page and the visitor can decide without going through a commission site.',
    sections: [
      {
        heading: 'Rates and dates',
        body: [
          'Show the nightly or weekly rate, what is included and which dates are open. Write it where a visitor can read it straight away, not behind a form or an external listing.',
          'If prices change by season, say how. A short note on what the rate covers prevents the most common question before it is asked.',
        ],
      },
      {
        heading: 'A direct path',
        body: [
          'The booking button should lead to your own booking system, your inbox or your phone — not to a page that takes a commission from every reservation. You decide which route suits your business.',
          'I keep that path visible on every screen. A guest scrolling with one thumb should never have to hunt for the next step.',
        ],
      },
      {
        heading: 'Built for the road',
        body: [
          'Most guests arrive on a phone, often with a poor connection. Pages load fast, text stays readable and the important details sit near the top.',
          'For a holiday park, that can also mean a simple park map, check-in times and a number that connects straight to reception. For a motel, it means room details and a clear call button.',
        ],
        bullets: ['Dates and rates up front', 'Booking route you control', 'Map, check-in times, phone'],
      },
      {
        heading: 'One owner',
        body: [
          'You own the code, the domain, the hosting and the passwords from day one. If we stop working together, nothing has to be handed back and there is no exit fee.',
          'Send me your place and I will show you a preview before talking about payment. Light maintenance, if you want it, is NZ$50–100 a month.',
        ],
      },
    ],
    cta: { label: 'Get a free preview', href: previewHref },
    meta: {
      title: 'Motel & Holiday Park Websites — Direct Booking, No Middlemen',
      description: 'One-page sites for motels and holiday parks: dates, rates and a direct booking path, no commission page. Fast on mobile, owned by you. Preview before payment.',
    },
  },
  'trades-services': {
    eyebrow: 'For trades & local services',
    title: 'Say what you do,',
    titleAccent: 'show where.',
    lede: 'A plumber, electrician or handyperson is judged on a few facts: the work, the area covered and whether someone can call. One page can carry all three without a visitor digging.',
    sections: [
      {
        heading: 'The clear answer',
        body: [
          'Visitors want to know what you do and whether you cover their street. Put the services and the service area in the first lines of the page, in words a person would actually use.',
          'Add the hours you answer the phone and what happens after a message. That is more useful than a long history of the company.',
        ],
      },
      {
        heading: 'One tap to call',
        body: [
          'On a phone, a visible call button beats a contact form. I place it where it can be reached without scrolling and keep the email address and message link close by.',
          'For jobs that need photos or an address, the same page can hold a short note on what to send before you arrive. Fewer messages back and forth, a quicker quote.',
        ],
      },
      {
        heading: 'Where you work',
        body: [
          'Name the towns and suburbs you cover rather than saying “the whole region”. A clear service area brings the right calls and saves time on the wrong ones.',
          'I build for local businesses in New Zealand and France. The structure is the same in both: offer, area, hours, contact. Search engines and assistants can read it without guesswork.',
        ],
        bullets: ['Services in plain language', 'Towns and suburbs covered', 'Hours and response time'],
      },
      {
        heading: 'How we start',
        body: [
          'The price is NZ$1,725 including GST, with the scope agreed in writing first. You see the finished page before any invoice; if it does not fit, you pay nothing.',
          'The site is yours from day one — code, domain, hosting and passwords. Hosting and HTTPS are included, and light maintenance is NZ$50–100 a month if you choose it.',
        ],
      },
    ],
    cta: { label: 'Ask for a preview', href: previewHref },
    meta: {
      title: 'Trades & Services Websites — What You Do, Where You Work',
      description: 'One-page sites for local trades in NZ and France: services, area, hours and click-to-call. NZ$1,725 incl. GST. See a free preview before you pay anything.',
    },
  },
};
