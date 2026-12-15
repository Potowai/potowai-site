import { Fragment, type JSX } from 'react';
import Image from 'next/image';
import Link from 'next/link';

import { caseStudies } from '@/content/caseStudies';
import { buildCaseStudyJsonLd } from '@/lib/jsonld';
import { Header } from './Header';
import { Footer } from './Footer';
import siteStyles from './Site.module.css';
import styles from './Pages.module.css';

const VERTICAL_LABELS: Record<string, string> = {
  'cafes-restaurants': 'Cafés and restaurants',
  'motels-holiday-parks': 'Motels and holiday parks',
  'trades-services': 'Trades and services',
};

export function CaseStudyView({ slug }: { slug: string }): JSX.Element {
  const study = caseStudies.find((item) => item.slug === slug);
  if (!study) {
    throw new Error(`Unknown case study: ${slug}`);
  }

  const words = study.title.split(/\s+/).filter(Boolean);
  const verticalLabel = VERTICAL_LABELS[study.relatedVertical] ?? study.relatedVertical;

  return (
    <div className={siteStyles.site}>
      <Header active="work" />

      <main id="main" tabIndex={-1}>
        <section id="top" className={`${styles.hero} ${siteStyles.padSpacious}`}>
          <div className={styles.heroInner}>
            <nav className={styles.breadcrumb} aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span className={styles.breadcrumbSep} aria-hidden="true">/</span>
              <Link href="/work/">Work</Link>
              <span className={styles.breadcrumbSep} aria-hidden="true">/</span>
              <span aria-current="page">{study.title}</span>
            </nav>
            <p className={siteStyles.eyebrow}>
              {study.projectIndex} / {study.tag}
            </p>
            <h1 className={styles.title}>
              {words.map((word, index) => (
                <Fragment key={`${word}-${index}`}>
                  {index > 0 ? ' ' : null}
                  <span
                    className={`${siteStyles.word} ${index === words.length - 1 ? styles.accent : ''}`}
                  >
                    {word}
                  </span>
                </Fragment>
              ))}
            </h1>
            <p className={styles.lede}>{study.summary}</p>
          </div>
        </section>

        <div className={styles.body}>
          <section className={`${styles.sectionBlock} ${siteStyles.reveal}`}>
            <h2 className={styles.sectionHeading}>The starting point</h2>
            <div className={styles.sectionBody}>
              <p>{study.context}</p>
              <span className={styles.caseIndex} aria-hidden="true">
                {study.projectIndex}
              </span>
            </div>
          </section>

          {study.image ? (
            <section className={`${styles.sectionBlock} ${siteStyles.reveal}`}>
              <h2 className={styles.sectionHeading}>The page</h2>
              <div className={styles.sectionBody}>
                <figure className={styles.caseMedia}>
                  <Image
                    className={styles.caseImage}
                    src={study.image}
                    alt={study.imageAlt}
                    fill
                    sizes="(min-width: 900px) 60vw, 100vw"
                  />
                </figure>
                <figcaption className={styles.caseCaption}>{study.imageAlt}</figcaption>
              </div>
            </section>
          ) : null}

          <section className={`${styles.sectionBlock} ${siteStyles.reveal}`}>
            <h2 className={styles.sectionHeading}>The decision</h2>
            <div className={styles.sectionBody}>
              <p>{study.decision}</p>
              <ul className={styles.caseFacts}>
                {study.facts.map((fact) => (
                  <li key={fact}>{fact}</li>
                ))}
              </ul>
            </div>
          </section>

          <section className={`${styles.sectionBlock} ${siteStyles.reveal}`}>
            <h2 className={styles.sectionHeading}>What is left</h2>
            <div className={styles.sectionBody}>
              <p>{study.outcome}</p>
              <div className={styles.caseLinks}>
                <Link className={styles.textLink} href="/work/">
                  ← All work
                </Link>
                <Link
                  className={styles.textLink}
                  href={`/${study.relatedVertical}/`}
                >
                  {verticalLabel} →
                </Link>
                {study.liveUrl ? (
                  <a
                    className={siteStyles.externalLink}
                    href={study.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {study.liveLabel}
                    <span className={styles.accent} aria-hidden="true"> ↗</span>
                  </a>
                ) : null}
              </div>
            </div>
          </section>
        </div>

        <section className={styles.ctaBlock}>
          <div className={styles.ctaInner}>
            <p className={styles.ctaText}>Want something like this for your business?</p>
            <Link className={siteStyles.btnPrimary} href="/#contact">
              See your free preview
            </Link>
          </div>
        </section>
      </main>

      <Footer />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildCaseStudyJsonLd(slug)) }}
      />
    </div>
  );
}
