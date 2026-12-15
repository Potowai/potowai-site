import type { ReactNode } from 'react';
import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import '@/styles/tokens.css';
import '@/styles/globals.css';

/*
 * Newsreader variable, self-hostée. Une seule famille, deux styles (normal et
 * italique) dans une seule déclaration : `variable` expose --font-newsreader
 * sur <html>, que les CSS Modules pourront consommer via var(--font-newsreader).
 * Aucun @font-face n'est écrit à la main dans tokens.css.
 */
const newsreader = localFont({
  src: [
    {
      path: '../../public/fonts/newsreader-latin-var.woff2',
      weight: '200 800',
      style: 'normal',
    },
    {
      path: '../../public/fonts/newsreader-italic-latin-var.woff2',
      weight: '200 800',
      style: 'italic',
    },
  ],
  variable: '--font-newsreader',
  display: 'swap',
  fallback: ['Times New Roman', 'Georgia', 'serif'],
});

/* Valeurs partagées par toutes les routes : les pages surchargent seulement
   title / description / canonical / OpenGraph, pas ces champs. */
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f7f3eb' },
    { media: '(prefers-color-scheme: dark)', color: '#18130c' },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL('https://potowai.tech'),
  applicationName: 'Alexis Fiolleau',
  authors: [{ name: 'Alexis Fiolleau', url: 'https://potowai.tech' }],
  creator: 'Alexis Fiolleau',
  robots: { index: true, follow: true },
  manifest: '/manifest.webmanifest',
  icons: {
    icon: ['/favicon.ico', '/icon.svg'],
    shortcut: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
  appleWebApp: { capable: true, title: 'Alexis Fiolleau' },
};

export default function EnglishRootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={newsreader.variable}>
      <head>
        <meta httpEquiv="Cache-Control" content="no-cache, no-store, must-revalidate" />
        <meta httpEquiv="Pragma" content="no-cache" />
        <meta httpEquiv="Expires" content="0" />
      </head>
      <body>{children}</body>
    </html>
  );
}
