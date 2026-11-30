import type { ReactNode } from 'react';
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

export default function EnglishRootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={newsreader.variable}>
      <body>{children}</body>
    </html>
  );
}
