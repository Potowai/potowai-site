import type { JSX } from 'react';
import Link from 'next/link';

import { content } from '@/content/site';
import styles from './Chrome.module.css';

export function Footer(): JSX.Element {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerInner}>
        <span>{content.contact.footer}</span>
        <Link className={styles.footerTop} href="/#top">Back to top</Link>
      </div>
      <nav className={styles.footerNav} aria-label="Footer">
        <Link className={styles.footerLink} href="/work/">Work</Link>
        <Link className={styles.footerLink} href="/blog/">Blog</Link>
        <Link className={styles.footerLink} href="/pricing/">Pricing</Link>
        <Link className={styles.footerLink} href="/faq/" aria-label="FAQ page">FAQ</Link>
        <Link className={styles.footerLink} href="/about/">About</Link>
        <Link className={styles.footerLink} href="/cafes-restaurants/">Cafés</Link>
        <Link className={styles.footerLink} href="/motels-holiday-parks/">Motels</Link>
        <Link className={styles.footerLink} href="/trades-services/">Trades</Link>
      </nav>
    </footer>
  );
}
