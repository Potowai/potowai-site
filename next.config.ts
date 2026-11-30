import type { NextConfig } from 'next';

/*
 * Export statique (`output: 'export'`) : le site est publié sous forme de
 * fichiers statiques sur potowai.tech, sans serveur Node. Les rewrites et le
 * middleware sont donc interdits — ils n'auraient aucun runtime où s'exécuter.
 * Le site est désormais en anglais uniquement : un seul root layout (`(en)`),
 * avec deux routes réelles générées au build : `/` et `/work/`.
 */
const nextConfig: NextConfig = {
  output: 'export',
  // `/work/` est publié en `/work/index.html` : canonique et sitemap utilisent
  // la même forme avec slash final.
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default nextConfig;
