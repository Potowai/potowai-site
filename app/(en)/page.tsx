import type { Metadata } from 'next';

import { content } from '@/content/site';
import { Site } from '@/components/Site';

export const metadata: Metadata = {
  metadataBase: new URL('https://potowai.tech'),
  title: content.meta.title,
  description: content.meta.description,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: 'Alexis Fiolleau',
    title: content.meta.ogTitle,
    description: content.meta.ogDescription,
    url: '/',
    locale: 'en_NZ',
  },
  twitter: {
    card: 'summary_large_image',
    title: content.meta.ogTitle,
    description: content.meta.ogDescription,
  },
};

export default function HomePage() {
  return <Site />;
}
