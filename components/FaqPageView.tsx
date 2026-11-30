import { Fragment, type JSX } from 'react';
import Link from 'next/link';

import { content } from '@/content/site';
import { buildFaqJsonLd } from '@/lib/jsonld';
import { Header } from './Header';
import { Footer } from './Footer';
import siteStyles from './Site.module.css';
import styles from './Pages.module.css';

export function FaqPageView(): JSX.Element {
  const page = content.faq;
  const words = page.title.split(/\s+/).filter(Boolean);

  return (
    <div className={siteStyles.site}>
      <Header />

      <main id="main" tabIndex={-1}>
        <section id="top" className={`${styles.hero} ${siteStyles.padSpacious}`}>
          <div className={styles.heroInner}>
            <p className={siteStyles.eyebrow}>{page.eyebrow}</p>
            <h1 className={styles.title}>
              {words.map((word, index) => (
                <Fragment key={`${word}-${index}`}>
                  {index > 0 ? ' ' : null}
                  <span className={siteStyles.word}>{word}</span>
                </Fragment>
              ))}
            </h1>
            <p className={styles.lede}>
              Straight answers about scope, timing, ownership and what I can honestly
              promise. If something is not covered here, ask me directly.
            </p>
          </div>
        </section>

        <div className={styles.body}>
          <div className={`${siteStyles.faqList} ${siteStyles.reveal}`}>
            {page.items.map((item) => (
              <details key={item.q} className={`${siteStyles.faqItem} ${siteStyles.revealItem}`}>
                <summary className={siteStyles.faqSummary}>
                  <h2 className={siteStyles.faqQuestion}>{item.q}</h2>
                </summary>
                <div className={siteStyles.faqAnswer}>
                  <p>{item.a}</p>
                </div>
              </details>
            ))}
          </div>

          <p className={siteStyles.proofNote}>
            More detail on the price and what is included is on the{' '}
            <Link href="/pricing/">pricing page</Link>. Real examples are on the{' '}
            <Link href="/work/">work page</Link>.
          </p>
        </div>

        <section className={styles.ctaBlock}>
          <div className={styles.ctaInner}>
            <p className={styles.ctaText}>{content.contact.lede}</p>
            <Link className={siteStyles.btnPrimary} href="/#contact">
              {content.contact.cta}
            </Link>
          </div>
        </section>
      </main>

      <Footer />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqJsonLd()) }}
      />
    </div>
  );
}
