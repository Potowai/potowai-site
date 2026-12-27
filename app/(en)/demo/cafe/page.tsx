import type { Metadata } from 'next';

import { DemoPage } from '@/components/DemoPage';

export const metadata: Metadata = {
  metadataBase: new URL('https://potowai.tech'),
  title: 'Harbour Light Café — demo website by Alexis Fiolleau',
  description:
    'Demo one-page website for a fictional café. Built by Alexis Fiolleau to show the design. Not a real business, not a client.',
  alternates: { canonical: '/demo/cafe/' },
  robots: { index: false, follow: true },
};

export default function DemoCafeRoute() {
  return <DemoPage slug="cafe" />;
}
