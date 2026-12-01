import type { Metadata } from 'next';

import { BlogIndexView } from '@/components/BlogIndexView';

export const metadata: Metadata = {
  metadataBase: new URL('https://potowai.tech'),
  title: 'Blog — websites for local business',
  description:
    'Short notes on one-page websites for local businesses in New Zealand: what they cost, how to be found on Google and in AI answers, and when a Facebook page is not enough.',
  alternates: { canonical: '/blog/' },
  openGraph: {
    type: 'website',
    siteName: 'Alexis Fiolleau',
    title: 'Blog — websites for local business',
    description: 'Notes on one-page websites for local businesses in New Zealand.',
    url: '/blog/',
    locale: 'en_NZ',
    images: ['/og-image.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Blog — websites for local business',
    description: 'Notes on one-page websites for local businesses in New Zealand.',
    images: ['/og-image.png'],
  },
};

export default function BlogIndexRoute() {
  return <BlogIndexView />;
}
