import type { Metadata } from 'next';
import { FaqPageView } from '@/components/FaqPageView';

export const metadata: Metadata = {
  metadataBase: new URL('https://potowai.tech'),
  title: 'FAQ — websites for local businesses',
  description:
    'Straight answers about scope, timing, ownership, price and what can honestly be promised for a one-page website: from NZ$800, preview before payment, no lock-in.',
  alternates: { canonical: '/faq/' },
  openGraph: {
    type: 'website',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Alexis Fiolleau, websites for local business', type: 'image/png' }],
    siteName: 'Alexis Fiolleau',
    title: 'FAQ — websites for local businesses',
    description: 'Scope, timing, ownership, price and honest answers about search and AI visibility.',
    url: '/faq/',
    locale: 'en_NZ',
  },
  twitter: {
    card: 'summary_large_image',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Alexis Fiolleau, websites for local business', type: 'image/png' }],
    title: 'FAQ — websites for local businesses',
    description: 'Scope, timing, ownership, price and honest answers about search and AI visibility.',
  },
};

export default function FaqRoute() {
  return <FaqPageView />;
}
