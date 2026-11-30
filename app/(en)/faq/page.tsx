import type { Metadata } from 'next';
import { FaqPageView } from '@/components/FaqPageView';

export const metadata: Metadata = {
  metadataBase: new URL('https://potowai.tech'),
  title: 'FAQ — websites for local businesses',
  description:
    'Straight answers about scope, timing, ownership, price and what can honestly be promised for a one-page website: NZ$1,725 incl. GST, preview before payment, no lock-in.',
  alternates: { canonical: '/faq/' },
  openGraph: {
    type: 'website',
    images: ['/og-image.png'],
    siteName: 'Alexis Fiolleau',
    title: 'FAQ — websites for local businesses',
    description: 'Scope, timing, ownership, price and honest answers about search and AI visibility.',
    url: '/faq/',
    locale: 'en_NZ',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'FAQ — websites for local businesses',
    description: 'Scope, timing, ownership, price and honest answers about search and AI visibility.',
  },
};

export default function FaqRoute() {
  return <FaqPageView />;
}
