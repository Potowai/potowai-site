import type { Metadata } from 'next';

import { DemoPage } from '@/components/DemoPage';

export const metadata: Metadata = {
  metadataBase: new URL('https://potowai.tech'),
  title: 'Palm Court Motor Lodge — demo website by Alexis Fiolleau',
  description:
    'Demo one-page website for a fictional motel. Built by Alexis Fiolleau to show the design. Not a real business, not a client.',
  alternates: { canonical: '/demo/motel/' },
  robots: { index: false, follow: true },
};

export default function DemoMotelRoute() {
  return <DemoPage slug="motel" />;
}
