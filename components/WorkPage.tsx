import type { JSX } from 'react';
import Image from 'next/image';
import Link from 'next/link';

import { content } from '@/content/site';
import { buildJsonLd } from '@/lib/jsonld';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { DemoCards } from '@/components/DemoCards';
import siteStyles from '@/components/Site.module.css';
import styles from './WorkPage.module.css';

/**
 * Standalone /work/ page. Server-rendered, no client JavaScript: every motion
 * is a CSS scroll-driven animation with a static, always-visible fallback.
 */
export function WorkPage(): JSX.Element {
  const c = content.work;
  const total = String(c.projects.length).padStart(2, '0');

  // One short, new English title for this page. Split into words so the hero
  // cascade can address each one; only the last word takes the italic accent.
  const titleWords = ['Selected', 'work.'];

  return (
    <div className={styles.work}>
      <Header active="work" />

      <main id="main" tabIndex={-1}>
        {/* ---------------------------------------------------------------- */}
        {/* Page hero                                                         */}
        {/* ---------------------------------------------------------------- */}
        <section id="top" className={`${siteStyles.section} ${siteStyles.padSpacious}`}>
          <div className={siteStyles.container}>
            <p className={`${siteStyles.label} ${styles.heroEyebrow}`}>{c.eyebrow}</p>

            <h1 className={styles.heroTitle}>
              {titleWords.map((word, index) => (
                <span key={word}>
                  {index > 0 ? ' ' : null}
                  <span
                    className={[
                      siteStyles.word,
                      styles.heroWord,
                      index === titleWords.length - 1 ? siteStyles.accentWord : '',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                  >
                    {word}
                  </span>
                </span>
              ))}
            </h1>

            <p className={`${siteStyles.intro} ${styles.heroIntro}`}>{c.intro}</p>

            <div className={styles.progress}>
              <span className={siteStyles.label}>01 — {total}</span>
              <span className={styles.progressRail} aria-hidden="true">
                <span className={styles.progressFill} />
              </span>
            </div>
          </div>
        </section>

        {/* Demo sites first: what a café, motel or trade page looks like.   */}
        <section
          className={`${siteStyles.section} ${siteStyles.padCompact}`}
          aria-label="Demo websites"
        >
          <div className={siteStyles.container}>
            <p className={siteStyles.eyebrow}>{content.demos.eyebrow}</p>
            <h2 className={siteStyles.h2}>{content.demos.title}</h2>
            <p className={siteStyles.intro}>{content.demos.intro}</p>
            <DemoCards />
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/* Scroll-driven name band. Static and readable without support.    */}
        {/* ---------------------------------------------------------------- */}
        <div className={styles.marqueeHost}>
          <div className={styles.marqueeTrack}>
            {[...c.projects, ...c.projects].map((project, index) => (
              <span
                key={`${project.index}-${index}`}
                className={styles.marqueeItem}
                aria-hidden={index >= c.projects.length ? true : undefined}
              >
                <span className={styles.marqueeIndex} aria-hidden="true">
                  {project.index}
                </span>
                {project.title}
              </span>
            ))}
          </div>
        </div>

        {/* ---------------------------------------------------------------- */}
        {/* Scenes — asymmetric, alternating, variable height                 */}
        {/* ---------------------------------------------------------------- */}
        <section id="work" className={styles.scenes} aria-label={c.title}>
          {c.projects.map((project, index) => {
            const textOnly = !project.image;
            const reverse = index % 2 === 1;

            return (
              <article
                key={project.index}
                className={[
                  styles.scene,
                  styles.sceneIn,
                  reverse ? styles.sceneReverse : '',
                  textOnly ? styles.sceneText : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
              >
                <div className={`${siteStyles.container} ${styles.sceneGrid}`}>
                  {textOnly ? (
                    <div className={styles.kineticWrap} aria-hidden="true">
                      <span className={styles.kineticIndex}>{project.index}</span>
                    </div>
                  ) : null}

                  <div className={styles.sceneMeta}>
                    <span className={styles.metaIndex} aria-hidden="true">
                      {project.index}
                    </span>
                    <p className={`${siteStyles.label} ${styles.metaTag}`}>
                      <span className={styles.metaIndexInline}>{project.index}</span>
                      <span>{project.tag}</span>
                    </p>
                    <h2 className={styles.metaTitle}>{project.title}</h2>
                    <p className={styles.metaSummary}>{project.summary}</p>

                    <ul className={styles.facts}>
                      {project.facts.map((fact) => (
                        <li key={fact}>{fact}</li>
                      ))}
                    </ul>

                    {project.href ? (
                      <Link
                        className={siteStyles.externalLink}
                        href={project.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.hrefLabel} (opens in a new tab)`}
                      >
                        {project.hrefLabel}
                        <span className={siteStyles.arrow} aria-hidden="true"> →</span>
                      </Link>
                    ) : null}
                  </div>

                  {textOnly ? null : (
                    <figure className={styles.sceneMedia}>
                      <div className={styles.mediaFrame}>
                        <Image
                          className={styles.mediaImage}
                          src={project.image}
                          alt={project.imageAlt}
                          fill
                          sizes="(min-width: 900px) 55vw, 100vw"
                        />
                      </div>
                    </figure>
                  )}

                  <div className={styles.sceneBody}>
                    {project.body.map((paragraph, paragraphIndex) => (
                      <p
                        key={paragraphIndex}
                        className={`${styles.bodyParagraph} ${styles.reveal}`}
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </section>

        {/* ---------------------------------------------------------------- */}
        {/* Closing                                                           */}
        {/* ---------------------------------------------------------------- */}
        <section className={`${siteStyles.section} ${siteStyles.padSpacious} ${styles.closing}`}>
          <div className={siteStyles.container}>
            <p className={siteStyles.label}>{c.title}</p>
            <h2 className={styles.closingTitle}>{content.contact.title}</h2>
            <p className={`${siteStyles.intro} ${styles.closingNote}`}>
              {content.contact.note}
            </p>
            <Link
              className={`${siteStyles.btnPrimary} ${styles.closingLink}`}
              href="/#contact"
            >
              {c.cta}
            </Link>
          </div>
        </section>
      </main>

      <Footer />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd()) }}
      />
    </div>
  );
}
