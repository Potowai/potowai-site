import type { JSX } from 'react';
import Link from 'next/link';

import { demos } from '@/content/demos';
import styles from './Demos.module.css';

/**
 * The three demo sites as cards with a small live preview of each design.
 * Every card is labelled Demo: these are fictional businesses, not clients.
 */
export function DemoCards(): JSX.Element {
  return (
    <ul className={styles.cardGrid}>
      {demos.map((demo) => (
        <li key={demo.slug} className={`${styles.card} ${styles[demo.slug]}`}>
          <div className={styles.preview} aria-hidden="true">
            <div className={styles.previewBar}>
              <span className={styles.previewDot} />
              <span className={styles.previewDot} />
              <span className={styles.previewDot} />
              <span className={styles.previewUrl}>potowai.tech/demo/{demo.slug}</span>
            </div>
            <span className={styles.previewBadge}>Demo</span>
            <p className={styles.previewName}>{demo.name}</p>
            <p className={styles.previewTagline}>{demo.tagline}</p>
            <div className={styles.previewPills}>
              <span className={styles.previewPill}>{demo.primaryCta}</span>
              <span className={`${styles.previewPill} ${styles.previewPillGhost}`}>
                {demo.secondaryCta}
              </span>
            </div>
          </div>
          <div className={styles.cardBody}>
            <p className={styles.cardKind}>{demo.kind} · not a client</p>
            <h3 className={styles.cardTitle}>{demo.name}</h3>
            <p className={styles.cardDetail}>{demo.cardDetail}</p>
            <Link className={styles.cardLink} href={`/demo/${demo.slug}/`}>
              Open the {demo.slug} demo →
            </Link>
          </div>
        </li>
      ))}
    </ul>
  );
}
