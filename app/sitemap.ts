import type { MetadataRoute } from 'next';

// Requis par `output: 'export'` (Next 16).
export const dynamic = 'force-static';

const ORIGIN = 'https://potowai.tech';
const LAUNCH_DATE = new Date('2026-11-30T00:00:00.000Z');

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${ORIGIN}/`,
      lastModified: LAUNCH_DATE,
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: `${ORIGIN}/work/`,
      lastModified: LAUNCH_DATE,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
  ];
}
