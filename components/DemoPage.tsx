import type { JSX } from 'react';
import Link from 'next/link';

import { getDemo, type DemoSlug } from '@/content/demos';
import styles from './Demos.module.css';

/**
 * One demo site: a fictional café, motel or trade, built the way a real
 * client's one-page site would be. Labelled as a demo at the top, in the
 * hero and in the footer, so nobody can mistake it for a client.
 */
export function DemoPage({ slug }: { slug: DemoSlug }): JSX.Element {
  const demo = getDemo(slug);

  return (
    <div className={`${styles.page} ${styles[demo.slug]}`}>
      <p className={styles.banner}>
        Demo website by <Link href="/">Alexis Fiolleau</Link>. {demo.name} is a
        fictional business, not a client.
      </p>

      <main id="main" tabIndex={-1}>
        <section className={`${styles.wrap} ${styles.hero}`}>
          <p className={styles.badge}>Demo</p>
          <h1 className={styles.heroName}>{demo.name}</h1>
          <p className={styles.heroTagline}>{demo.tagline}</p>
          <div className={styles.heroActions}>
            <a className={styles.btnPrimary} href="#list">
              {demo.primaryCta}
            </a>
            <a className={styles.btnGhost} href="#visit">
              {demo.secondaryCta}
            </a>
          </div>
        </section>

        <div className={styles.wrap}>
          <ul className={styles.infoStrip}>
            {demo.info.map((item) => (
              <li key={item.label}>
                <span className={styles.infoLabel}>{item.label}</span>
                <span className={styles.infoValue}>{item.value}</span>
              </li>
            ))}
          </ul>
        </div>

        <section id="list" className={`${styles.wrap} ${styles.section}`}>
          <h2 className={styles.sectionTitle}>{demo.listTitle}</h2>
          <p className={styles.sectionNote}>{demo.listNote}</p>
          <ul className={styles.itemList}>
            {demo.items.map((item) => (
              <li key={item.name} className={styles.item}>
                <div>
                  <h3 className={styles.itemName}>{item.name}</h3>
                  <p className={styles.itemDetail}>{item.detail}</p>
                </div>
                <span className={styles.itemPrice}>{item.price}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className={`${styles.wrap} ${styles.section}`}>
          <h2 className={styles.sectionTitle}>{demo.featuresTitle}</h2>
          <ul className={styles.featureList}>
            {demo.features.map((feature) => (
              <li key={feature} className={styles.feature}>
                {feature}
              </li>
            ))}
          </ul>
        </section>

        <section id="visit" className={`${styles.wrap} ${styles.visit}`}>
          <h2 className={styles.sectionTitle}>{demo.visitTitle}</h2>
          <p>{demo.visitBody}</p>
          <Link className={styles.btnPrimary} href="/#contact">
            Want a page like this for your business?
          </Link>
        </section>
      </main>

      <footer className={`${styles.wrap} ${styles.footer}`}>
        <p>
          This is a demo built by Alexis Fiolleau to show the design. It is not
          a real business and has no customers or reviews.{' '}
          <Link href="/#work">See the other demos</Link> or{' '}
          <Link href="/#contact">ask for a free preview of yours</Link>.
        </p>
      </footer>

      <nav className={styles.stickyBar} aria-label="Demo actions">
        <a className={styles.btnPrimary} href="#list">
          {demo.primaryCta}
        </a>
        <Link className={styles.btnGhost} href="/#contact">
          Get yours
        </Link>
      </nav>
    </div>
  );
}
