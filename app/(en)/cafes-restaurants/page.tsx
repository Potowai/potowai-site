import type { Metadata } from 'next';
import { infoPages } from '@/content/pages';
import { InfoPageView } from '@/components/InfoPageView';

const slug = 'cafes-restaurants';

export const metadata: Metadata = {
  metadataBase: new URL('https://potowai.tech'),
  title: infoPages[slug].meta.title,
  description: infoPages[slug].meta.description,
  alternates: { canonical: '/cafes-restaurants/' },
  openGraph: {
    type: 'website',
    images: ['/og-image.png'],
    siteName: 'Alexis Fiolleau',
    title: infoPages[slug].meta.title,
    description: infoPages[slug].meta.description,
    url: '/cafes-restaurants/',
    locale: 'en_NZ',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: infoPages[slug].meta.title,
    description: infoPages[slug].meta.description,
  },
};

export default function CafesRestaurantsPage() {
  return <InfoPageView slug={slug} />;
}
