import type { JSX } from 'react';
import Link from 'next/link';

import { content } from '@/content/site';
import styles from './Chrome.module.css';

const links = [
  { label: content.nav.work, href: '/work/', key: 'work' },
  { label: content.nav.approach, href: '/#approach', key: 'approach' },
  { label: content.nav.proof, href: '/#proof', key: 'proof' },
  { label: content.nav.faq, href: '/#faq', key: 'faq' },
  { label: content.nav.contact, href: '/#contact', key: 'contact' },
  { label: 'Pricing', href: '/pricing/', key: 'pricing' },
  { label: 'Blog', href: '/blog/', key: 'blog' },
  { label: 'About', href: '/about/', key: 'about' },
] as const;

export function Header({ active = 'home' }: { active?: 'home' | 'work' }): JSX.Element {
  return (
    <>
      <a className={styles.skip} href="#main">Skip to content</a>
      <div className={styles.progress} aria-hidden="true" />
      <header className={styles.header}>
        <div className={styles.inner}>
          <Link className={styles.brand} href="/">Alexis Fiolleau.</Link>

          <nav className={styles.nav} aria-label="Main navigation">
            {links.map((link) => (
              <Link
                key={link.key}
                className={styles.navLink}
                href={link.href}
                aria-label={link.key === 'faq' ? 'FAQ on this page' : undefined}
                aria-current={active === link.key ? 'page' : undefined}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className={styles.actions}>
            <Link className={styles.cta} href="/#contact">
              {content.nav.cta}
            </Link>
          </div>
        </div>
      </header>
    </>
  );
}
