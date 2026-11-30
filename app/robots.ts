import type { MetadataRoute } from 'next';

// Requis par `output: 'export'` : les fichiers de métadonnées doivent être
// explicitement marqués statiques (voir static-exports.md dans Next 16).
export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/' }],
    sitemap: 'https://potowai.tech/sitemap.xml',
    host: 'https://potowai.tech',
  };
}
