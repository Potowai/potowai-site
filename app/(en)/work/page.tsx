import type { Metadata } from 'next';

import { content } from '@/content/site';
import { WorkPage } from '@/components/WorkPage';

export const metadata: Metadata = {
  metadataBase: new URL('https://potowai.tech'),
  title: `Selected work — Alexis Fiolleau`,
  description: content.work.intro,
  alternates: { canonical: '/work/' },
  openGraph: {
    type: 'website',
    images: ['/og-image.png'],
    siteName: 'Alexis Fiolleau',
    title: 'Selected work',
    description: content.work.intro,
    url: '/work/',
    locale: 'en_NZ',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Selected work',
    description: content.work.intro,
  },
};

export default function WorkRoute() {
  return <WorkPage />;
}
