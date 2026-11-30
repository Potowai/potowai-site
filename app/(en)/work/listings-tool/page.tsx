import type { Metadata } from 'next';
import { caseStudies } from '@/content/caseStudies';
import { CaseStudyView } from '@/components/CaseStudyView';

const slug = 'listings-tool';
const study = caseStudies.find((item) => item.slug === slug)!;

export const metadata: Metadata = {
  metadataBase: new URL('https://potowai.tech'),
  title: study.meta.title,
  description: study.meta.description,
  alternates: { canonical: '/work/listings-tool/' },
  openGraph: {
    type: 'article',
    images: ['/og-image.png'],
    siteName: 'Alexis Fiolleau',
    title: study.meta.title,
    description: study.meta.description,
    url: '/work/listings-tool/',
    locale: 'en_NZ',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: study.meta.title,
    description: study.meta.description,
  },
};

export default function ListingsToolCase() {
  return <CaseStudyView slug={slug} />;
}
