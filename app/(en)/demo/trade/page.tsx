import type { Metadata } from 'next';

import { DemoPage } from '@/components/DemoPage';

export const metadata: Metadata = {
  metadataBase: new URL('https://potowai.tech'),
  title: 'Summit Plumbing & Gas — demo website by Alexis Fiolleau',
  description:
    'Demo one-page website for a fictional trade business. Built by Alexis Fiolleau to show the design. Not a real business, not a client.',
  alternates: { canonical: '/demo/trade/' },
  robots: { index: false, follow: true },
};

export default function DemoTradeRoute() {
  return <DemoPage slug="trade" />;
}
