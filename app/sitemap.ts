import type { MetadataRoute } from 'next';

// Requis par `output: 'export'` (Next 16).
export const dynamic = 'force-static';

const ORIGIN = 'https://potowai.tech';
const LAUNCH_DATE = new Date('2026-11-30T00:00:00.000Z');

const PAGES: { path: string; priority: number }[] = [
  { path: '/', priority: 1 },
  { path: '/work/', priority: 0.9 },
  { path: '/blog/', priority: 0.8 },
  { path: '/blog/one-page-website-cost-new-zealand/', priority: 0.7 },
  { path: '/blog/get-found-google-ai-answers/', priority: 0.7 },
  { path: '/blog/website-vs-facebook-page/', priority: 0.7 },
  { path: '/about/', priority: 0.8 },
  { path: '/pricing/', priority: 0.8 },
  { path: '/faq/', priority: 0.8 },
  { path: '/cafes-restaurants/', priority: 0.8 },
  { path: '/motels-holiday-parks/', priority: 0.8 },
  { path: '/trades-services/', priority: 0.8 },
  { path: '/work/atelier-fiolleau/', priority: 0.8 },
  { path: '/work/manuela-edom/', priority: 0.8 },
  { path: '/work/listings-tool/', priority: 0.8 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map(
    (page): MetadataRoute.Sitemap[number] => ({
      url: `${ORIGIN}${page.path}`,
      lastModified: LAUNCH_DATE,
      changeFrequency: 'monthly',
      priority: page.priority,
    }),
  );
}
