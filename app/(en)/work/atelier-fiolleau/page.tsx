import type { Metadata } from 'next';
import { caseStudies } from '@/content/caseStudies';
import { CaseStudyView } from '@/components/CaseStudyView';

const slug = 'atelier-fiolleau';
const study = caseStudies.find((item) => item.slug === slug)!;

export const metadata: Metadata = {
  metadataBase: new URL('https://potowai.tech'),
  title: study.meta.title,
  description: study.meta.description,
  alternates: { canonical: '/work/atelier-fiolleau/' },
  openGraph: {
    type: 'article',
    images: ['/og-image.png'],
    siteName: 'Alexis Fiolleau',
    title: study.meta.title,
    description: study.meta.description,
    url: '/work/atelier-fiolleau/',
    locale: 'en_NZ',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: study.meta.title,
    description: study.meta.description,
  },
};

export default function AtelierFiolleauCase() {
  return <CaseStudyView slug={slug} />;
}
