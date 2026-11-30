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
    </footer>
  );
}
