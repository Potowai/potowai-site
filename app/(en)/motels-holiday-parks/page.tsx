import type { Metadata } from 'next';
import { infoPages } from '@/content/pages';
import { InfoPageView } from '@/components/InfoPageView';

const slug = 'motels-holiday-parks';

export const metadata: Metadata = {
  metadataBase: new URL('https://potowai.tech'),
  title: infoPages[slug].meta.title,
  description: infoPages[slug].meta.description,
  alternates: { canonical: '/motels-holiday-parks/' },
  openGraph: {
    type: 'website',
    siteName: 'Alexis Fiolleau',
    title: infoPages[slug].meta.title,
    description: infoPages[slug].meta.description,
    url: '/motels-holiday-parks/',
    locale: 'en_NZ',
  },
  twitter: {
    card: 'summary_large_image',
    title: infoPages[slug].meta.title,
    description: infoPages[slug].meta.description,
  },
};

export default function MotelsHolidayParksPage() {
  return <InfoPageView slug={slug} />;
}
