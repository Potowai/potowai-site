import type { Metadata } from 'next';
import { infoPages } from '@/content/pages';
import { InfoPageView } from '@/components/InfoPageView';

const slug = 'pricing';

export const metadata: Metadata = {
  metadataBase: new URL('https://potowai.tech'),
  title: infoPages[slug].meta.title,
  description: infoPages[slug].meta.description,
  alternates: { canonical: '/pricing/' },
  openGraph: {
    type: 'website',
    images: ['/og-image.png'],
    siteName: 'Alexis Fiolleau',
    title: infoPages[slug].meta.title,
    description: infoPages[slug].meta.description,
    url: '/pricing/',
    locale: 'en_NZ',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: infoPages[slug].meta.title,
    description: infoPages[slug].meta.description,
  },
};

export default function PricingPage() {
  return <InfoPageView slug={slug} />;
}
