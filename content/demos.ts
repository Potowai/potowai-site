/*
 * Demo sites. These are fictional businesses built by Alexis to show what a
 * one-page site looks like for each trade he serves. They are not clients,
 * they have no reviews, and every page says so. Never present them as work
 * done for a real business.
 */

export type DemoSlug = 'cafe' | 'motel' | 'trade';

export type Demo = {
  slug: DemoSlug;
  kind: string;
  name: string;
  tagline: string;
  cardDetail: string;
  primaryCta: string;
  secondaryCta: string;
  info: { label: string; value: string }[];
  listTitle: string;
  listNote: string;
  items: { name: string; detail: string; price: string }[];
  featuresTitle: string;
  features: string[];
  visitTitle: string;
  visitBody: string;
};

export const demos: Demo[] = [
  {
    slug: 'cafe',
    kind: 'Demo café',
    name: 'Harbour Light Café',
    tagline: 'Coffee, brunch and sea air, seven days a week.',
    cardDetail:
      'Menu, hours and map in the first screen, with one tap to call. The page a hungry visitor needs, nothing more.',
    primaryCta: 'See the menu',
    secondaryCta: 'Opening hours',
    info: [
      { label: 'Open today', value: '7am to 3pm' },
      { label: 'Kitchen closes', value: '2:30pm' },
      { label: 'Find us', value: 'Demo address, by the harbour' },
    ],
    listTitle: 'Menu',
    listNote: 'Demo menu and demo prices, to show the layout.',
    items: [
      { name: 'Flat white', detail: 'Double shot, local roaster', price: '$5.50' },
      { name: 'Big harbour breakfast', detail: 'Eggs, bacon, sourdough, hash', price: '$24' },
      { name: 'Eggs benedict', detail: 'Ham, salmon or spinach', price: '$21' },
      { name: 'Cabinet of the day', detail: 'Scones, slices and salads, baked here', price: 'from $6' },
      { name: 'Kids plate', detail: 'Toast, egg and fruit', price: '$12' },
    ],
    featuresTitle: 'Good to know',
    features: [
      'Outdoor tables, dogs welcome outside',
      'Gluten-free and vegetarian options',
      'Takeaway coffee, order at the counter',
      'Free parking behind the building',
    ],
    visitTitle: 'Visit us',
    visitBody:
      'On a real site, this is where your address, a map link and a click-to-call button sit, so a visitor on a phone can reach you in one tap.',
  },
  {
    slug: 'motel',
    kind: 'Demo motel',
    name: 'Palm Court Motor Lodge',
    tagline: 'Quiet, clean rooms two minutes from the beach.',
    cardDetail:
      'Rooms, rates and a direct booking path on one page. Guests book with you, not through a commission site.',
    primaryCta: 'See rooms and rates',
    secondaryCta: 'Check-in details',
    info: [
      { label: 'Check-in', value: 'From 2pm' },
      { label: 'Check-out', value: 'By 10am' },
      { label: 'Find us', value: 'Demo address, near the beach' },
    ],
    listTitle: 'Rooms and rates',
    listNote: 'Demo rooms and demo rates, to show the layout.',
    items: [
      { name: 'Studio unit', detail: 'Queen bed, kitchenette, sleeps 2', price: 'from $140' },
      { name: 'One-bedroom unit', detail: 'Separate lounge, sleeps 3', price: 'from $165' },
      { name: 'Family unit', detail: 'Two bedrooms, full kitchen, sleeps 5', price: 'from $195' },
      { name: 'Accessible unit', detail: 'Step-free entry, walk-in shower', price: 'from $150' },
    ],
    featuresTitle: 'Included with every stay',
    features: [
      'Free off-street parking at your door',
      'Fast wifi in every unit',
      'Guest laundry and barbecue area',
      'Late check-in by arrangement',
    ],
    visitTitle: 'Book direct',
    visitBody:
      'On a real site, this is where your booking link, phone number and map sit. Direct bookings mean no commission taken out of your rate.',
  },
  {
    slug: 'trade',
    kind: 'Demo trade',
    name: 'Summit Plumbing & Gas',
    tagline: 'Plumbing, gasfitting and hot water, done tidy.',
    cardDetail:
      'What you do, where you work and a click-to-call button that stays in reach. Built for the phone in a flooded kitchen.',
    primaryCta: 'See services',
    secondaryCta: 'Service area',
    info: [
      { label: 'Hours', value: 'Mon to Fri, 7:30am to 5pm' },
      { label: 'Emergencies', value: 'Callouts by phone' },
      { label: 'Area', value: 'Demo town and surrounds' },
    ],
    listTitle: 'Services',
    listNote: 'Demo services, to show the layout. Your real list and prices go here.',
    items: [
      { name: 'Blocked drains', detail: 'Cleared and camera-checked', price: 'Quote first' },
      { name: 'Hot water cylinders', detail: 'Repair, replacement and upgrades', price: 'Quote first' },
      { name: 'Bathroom renovations', detail: 'Plumbing for full or partial refits', price: 'Quote first' },
      { name: 'Gasfitting', detail: 'Hobs, heaters and compliance checks', price: 'Quote first' },
      { name: 'Leaks and burst pipes', detail: 'Found, fixed and made good', price: 'Quote first' },
    ],
    featuresTitle: 'How we work',
    features: [
      'Written quote before work starts',
      'Tidy work, site left clean',
      'Local, owner-operated',
      'Invoice sent by email',
    ],
    visitTitle: 'Get a quote',
    visitBody:
      'On a real site, this is where your phone number, service area and a short quote form sit, so a customer can reach you without hunting.',
  },
];

export function getDemo(slug: DemoSlug): Demo {
  const demo = demos.find((item) => item.slug === slug);
  if (!demo) throw new Error(`Unknown demo: ${slug}`);
  return demo;
}
