export type InfoPageKey = 'about' | 'pricing' | 'cafes-restaurants' | 'motels-holiday-parks' | 'trades-services';
export type PageSection = { heading: string; body: string[]; bullets?: string[]; link?: { label: string; href: string } };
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
          'I hold a Master in full-stack development and spent three years building software at La Poste in France. I now build sites with Next.js.',
          'Before that, I spent five years repairing computers in Nantes. The 36 five-star Google reviews come from that repair work, not from web design. I kept the same habit of explaining a problem plainly.',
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
          'Mobile comes first and pages load quickly; hosting is NZ$50 a month. I also work in several languages: the Manuela Edom site in Nantes runs in French, English, Spanish, Romanian and Arabic.',
        ],
        bullets: ['Atelier Fiolleau — five-page web-design site', 'A phone-first tool for Vinted and Le Bon Coin listings'],
      },
      {
        heading: 'How I work',
        body: [
          'We agree the scope in writing before I start. Then I build the site and show it to you. If it is not what you wanted, you pay nothing; payment comes after you are happy with what you see.',
          'The code, domain, hosting and passwords are yours from day one, with no exit fee and no lock-in. Reach me on WhatsApp at +64 27 345 3686 or at alexis@potowai.tech.',
        ],
      },
    ],
    cta: { label: 'Send your link', href: '/#contact' },
    meta: {
      title: 'About Alexis Fiolleau — Independent Web Developer, Nantes',
      description: 'Alexis Fiolleau, French developer in Nantes, now travelling New Zealand by campervan. One point of contact, no agency: one-page sites for local businesses.',
    },
  },
  pricing: {
    eyebrow: 'Pricing',
    title: 'Simple packs,',
    titleAccent: 'no agency prices.',
    lede: 'One-page website: from NZ$800. Built before you pay. I show you the finished draft first, you only pay if you like it.',
    sections: [
      {
        heading: 'One-page website: from NZ$800',
        body: [
          'Built before you pay. I show you the finished draft first, you only pay if you like it. Custom responsive design, basic SEO, your services or rooms, prices, photos and a clear contact button.',
        ],
      },
      {
        heading: 'Extra features: NZ$100 each',
        body: [
          'Add only what you need. Each extra feature is NZ$100, agreed in writing before work starts.',
        ],
        bullets: [
          'WhatsApp button',
          'Contact form',
          'Online booking link',
          'Photo gallery',
          'Online menu',
          'Google reviews section',
          'Extra page',
          'Extra language',
          'Simple blog',
          'Google Maps',
        ],
      },
      {
        heading: 'Hosting',
        body: [
          'Hosting: NZ$50 a month. Hosting plus small monthly updates: NZ$100 a month. That covers the site being online with HTTPS and the domain looked after, so there is nothing for you to maintain. Your domain stays in your name, and you can take the code and domain and leave at any time, with no exit fee.',
        ],
      },
      {
        heading: 'How payment works',
        body: [
          'Zero deposit: nothing to pay to start. I build the site and show you the finished draft. You ask for changes, and I only invoice you after you approve it. If it is not right for you, you pay nothing.',
          'The domain is registered in your name from the start, and the code is yours. Scope and price are confirmed in writing before work starts, so the invoice holds no surprises.',
        ],
      },
      {
        heading: 'How long it takes',
        body: [
          'I reply within two working days. Once the scope is agreed in writing and I have your text and photos, I usually show a first draft within 7 to 10 working days. If that timing does not work, I will say so before we start.',
        ],
      },
      {
        heading: 'Something bigger?',
        body: [
          'Need a simple online shop or something bigger? Ask me, I will quote it separately.',
        ],
      },
    ],
    cta: { label: 'See your free preview', href: previewHref },
    meta: {
      title: 'Pricing — One-Page Website From NZ$800, Features NZ$100 Each',
      description: 'Simple packs, no agency prices. One-page website from NZ$800, extra features NZ$100 each, hosting NZ$50 a month. Built before you pay, domain stays in your name.',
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
        heading: 'See a demo',
        body: [
          'I have no café client site to show yet, so I built a demo instead: Harbour Light Café, a fictional café with a menu, hours and a map link on one page. Open it on your phone to judge the design.',
        ],
        link: { label: 'Open the café demo', href: '/demo/cafe/' },
      },
      {
        heading: 'Your place',
        body: [
          'Tell me what you serve, where you are and how people usually find you. I will send back a short written scope and a preview before any payment is discussed.',
          'Working holiday or Nantes, the same rules apply: one page, one person building it, and the site in your name from the first day.',
        ],
      },
    ],
    cta: { label: 'See your preview', href: previewHref },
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
        heading: 'See a demo',
        body: [
          'I have no motel client site to show yet, so I built a demo instead: Palm Court Motor Lodge, a fictional motel with rooms, rates and a direct booking path on one page. Open it on your phone to judge the design.',
        ],
        link: { label: 'Open the motel demo', href: '/demo/motel/' },
      },
      {
        heading: 'One owner',
        body: [
          'You own the code, the domain, the hosting and the passwords from day one. If we stop working together, nothing has to be handed back and there is no exit fee.',
          'Send me your place and I will show you a preview before talking about payment. Light maintenance, if you want it, is NZ$50–100 a month.',
        ],
      },
    ],
    cta: { label: 'See your free preview', href: previewHref },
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
        heading: 'See a demo',
        body: [
          'I have no trade client site to show yet, so I built a demo instead: Summit Plumbing & Gas, a fictional trade business with services, area and a call button that stays in reach. Open it on your phone to judge the design.',
        ],
        link: { label: 'Open the trade demo', href: '/demo/trade/' },
      },
      {
        heading: 'How we start',
        body: [
          'One-page websites start from NZ$800, with the scope agreed in writing first. You see the finished page before any invoice; if it does not fit, you pay nothing.',
          'The site is yours from day one — code, domain, hosting and passwords. Hosting is NZ$50 a month, or NZ$100 with small monthly updates.',
        ],
      },
    ],
    cta: { label: 'See your preview', href: previewHref },
    meta: {
      title: 'Trades & Services Websites — What You Do, Where You Work',
      description: 'One-page sites for local trades in NZ and France: services, area, hours and click-to-call. From NZ$800. See a free preview before you pay anything.',
    },
  },
};
