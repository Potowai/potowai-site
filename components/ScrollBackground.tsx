import type { JSX } from 'react';

import styles from './ScrollBackground.module.css';

/** Scroll-driven "video" background — pure CSS, no JS. */
export function ScrollBackground(): JSX.Element {
  return (
    <div className={styles.scrollBg} aria-hidden="true">
      <div className={`${styles.base}`} />
      <div className={`${styles.orb} ${styles.orb1}`} />
      <div className={`${styles.orb} ${styles.orb2}`} />
      <div className={`${styles.orb} ${styles.orb3}`} />
      <div className={styles.grid} />
      <div className={styles.vignette} />
    </div>
  );
}