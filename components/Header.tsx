'use client';

import { useEffect, useState, type JSX } from 'react';
import Link from 'next/link';

import { content } from '@/content/site';
import styles from './Chrome.module.css';

const links = [
  { label: content.nav.work, href: '/work/', key: 'work' },
  { label: 'Pricing', href: '/pricing/', key: 'pricing' },
  { label: content.nav.approach, href: '/#approach', key: 'approach' },
  { label: content.nav.proof, href: '/#proof', key: 'proof' },
  { label: content.nav.faq, href: '/#faq', key: 'faq' },
  { label: content.nav.contact, href: '/#contact', key: 'contact' },
  { label: 'Blog', href: '/blog/', key: 'blog' },
  { label: 'About', href: '/about/', key: 'about' },
] as const;

export function Header({ active = 'home' }: { active?: 'home' | 'work' }): JSX.Element {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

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

          <button
            type="button"
            className={styles.burger}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className={styles.burgerBar} aria-hidden="true" />
            <span className={styles.burgerBar} aria-hidden="true" />
            <span className={styles.burgerBar} aria-hidden="true" />
          </button>
        </div>

        <nav
          id="mobile-menu"
          className={menuOpen ? `${styles.mobilePanel} ${styles.mobilePanelOpen}` : styles.mobilePanel}
          aria-label="Mobile navigation"
          hidden={!menuOpen}
        >
          {links.map((link) => (
            <Link
              key={link.key}
              className={styles.mobileLink}
              href={link.href}
              aria-label={link.key === 'faq' ? 'FAQ on this page' : undefined}
              aria-current={active === link.key ? 'page' : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </header>
    </>
  );
}
