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
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Alexis Fiolleau, websites for local business', type: 'image/png' }],
    siteName: 'Alexis Fiolleau',
    title: content.meta.ogTitle,
    description: content.meta.ogDescription,
    url: '/',
    locale: 'en_NZ',
  },
  twitter: {
    card: 'summary_large_image',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Alexis Fiolleau, websites for local business', type: 'image/png' }],
    title: content.meta.ogTitle,
    description: content.meta.ogDescription,
  },
};

export default function HomePage() {
  return <Site />;
}
