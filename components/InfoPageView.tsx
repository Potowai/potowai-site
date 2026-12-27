import { Fragment, type JSX } from 'react';
import Link from 'next/link';

import { infoPages, type InfoPageKey } from '@/content/pages';
import { buildInfoPageJsonLd } from '@/lib/jsonld';
import { Header } from './Header';
import { Footer } from './Footer';
import siteStyles from './Site.module.css';
import styles from './Pages.module.css';

function splitWords(value: string): string[] {
  return value.trim().split(/\s+/).filter(Boolean);
}

// Le bloc de clôture annonce un état, le bouton porte l'action : une seule
// formulation par rôle (le même texte en titre et en bouton était redondant).
const CTA_STATEMENTS: Record<InfoPageKey, string> = {
  about: 'One person from first message to finished page.',
  pricing: 'Send a link. See a page.',
  'cafes-restaurants': 'Your menu and hours, in one place.',
  'motels-holiday-parks': 'Make the direct booking the easy choice.',
  'trades-services': 'Let people call you from the first screen.',
};

export function InfoPageView({ slug }: { slug: InfoPageKey }): JSX.Element {
  const page = infoPages[slug];
  const words = [
    ...splitWords(page.title).map((text) => ({ text, accent: false })),
    ...splitWords(page.titleAccent ?? '').map((text) => ({ text, accent: true })),
  ];
  const external = page.cta.href.startsWith('http');

  return (
    <div className={siteStyles.site}>
      <Header />

      <main id="main" tabIndex={-1}>
        <section id="top" className={`${styles.hero} ${siteStyles.padSpacious}`}>
          <div className={styles.heroInner}>
            <nav className={styles.breadcrumb} aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span className={styles.breadcrumbSep} aria-hidden="true">/</span>
              <span aria-current="page">{page.title}</span>
            </nav>
            <p className={siteStyles.eyebrow}>{page.eyebrow}</p>
            <h1 className={styles.title}>
              {words.map((word, index) => (
                <Fragment key={`${word.text}-${index}`}>
                  {index > 0 ? ' ' : null}
                  <span
                    className={`${siteStyles.word} ${word.accent ? styles.accent : ''}`}
                  >
                    {word.text}
                  </span>
                </Fragment>
              ))}
            </h1>
            <p className={styles.lede}>{page.lede}</p>
          </div>
        </section>

        <div className={styles.body}>
          {page.sections.map((section) => (
            <section
              key={section.heading}
              className={`${styles.sectionBlock} ${siteStyles.reveal}`}
            >
              <h2 className={styles.sectionHeading}>{section.heading}</h2>
              <div className={styles.sectionBody}>
                {section.body.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
                {section.link ? (
                  <p>
                    <Link className={siteStyles.btnSecondary} href={section.link.href}>
                      {section.link.label} →
                    </Link>
                  </p>
                ) : null}
                {section.bullets ? (
                  <ul className={styles.bullets}>
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </section>
          ))}
        </div>

        <section className={styles.ctaBlock}>
          <div className={styles.ctaInner}>
            <p className={styles.ctaText}>{CTA_STATEMENTS[slug]}</p>
            {external ? (
              <a
                className={siteStyles.btnPrimary}
                href={page.cta.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${page.cta.label} (opens in a new tab)`}
              >
                {page.cta.label}
              </a>
            ) : (
              <Link className={siteStyles.btnPrimary} href={page.cta.href}>
                {page.cta.label}
              </Link>
            )}
          </div>
        </section>
      </main>

      <Footer />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildInfoPageJsonLd(slug)) }}
      />
    </div>
  );
}
