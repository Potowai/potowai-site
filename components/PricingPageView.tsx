import type { JSX } from 'react';
import Link from 'next/link';

import { buildInfoPageJsonLd } from '@/lib/jsonld';
import { Header } from './Header';
import { Footer } from './Footer';
import siteStyles from './Site.module.css';
import styles from './Pricing.module.css';

const PREVIEW_URL =
  'https://wa.me/64273453686?text=Hi%20Alexis%20%E2%80%94%20here%27s%20my%20business%3A%20%5Bpaste%20your%20website%20or%20social-page%20link%5D.%20I%27d%20like%20a%20free%20preview.';

const INCLUDED = [
  'Custom responsive design',
  'Basic SEO',
  'Your services or rooms',
  'Prices, shown clearly',
  'Your photos',
  'A clear contact button',
];

const FEATURES = [
  'WhatsApp button',
  'Contact form',
  'Online booking link',
  'Photo gallery',
  'Online menu',
  'Google reviews',
  'Extra page',
  'Extra language',
  'Simple blog',
  'Google Maps',
];

export function PricingPageView(): JSX.Element {
  return (
    <div className={siteStyles.site}>
      <Header />

      <main id="main" tabIndex={-1}>
        <section id="top" className={styles.hero}>
          <div className={styles.inner}>
            <nav className={styles.breadcrumb} aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span className={styles.breadcrumbSep} aria-hidden="true">/</span>
              <span aria-current="page">Pricing</span>
            </nav>
            <p className={siteStyles.eyebrow}>Pricing</p>
            <h1 className={styles.title}>
              Simple packs,{' '}
              <span className={styles.accent}>no agency prices.</span>
            </h1>
            <p className={styles.lede}>
              One clear base price, features only if you need them, and the
              scope agreed in writing before work starts. I build the site
              first: you see the finished draft, and you only pay if you
              like it.
            </p>
          </div>
        </section>

        <section className={styles.packs} aria-label="Pricing packs">
          <div className={styles.inner}>
            <div className={styles.grid}>
              <article className={`${styles.card} ${styles.featured}`}>
                <p className={styles.cardLabel}>The pack</p>
                <h2 className={styles.cardTitle}>One-page website</h2>
                <p className={styles.price}>
                  <span className={styles.from}>from</span> NZ$800
                </p>
                <p className={styles.cardNote}>
                  Built before you pay. Nothing is invoiced before you see
                  the finished site.
                </p>
                <ul className={styles.list}>
                  {INCLUDED.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <a
                  className={siteStyles.btnPrimary}
                  href={PREVIEW_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="See your free preview on WhatsApp (opens in a new tab)"
                >
                  See your free preview
                </a>
              </article>

              <article className={styles.card}>
                <p className={styles.cardLabel}>À la carte</p>
                <h2 className={styles.cardTitle}>Extra features</h2>
                <p className={styles.price}>
                  NZ$100 <span className={styles.from}>each</span>
                </p>
                <p className={styles.cardNote}>
                  Add only what your business needs. Each feature is agreed
                  in writing before work starts, no surprise on the invoice.
                </p>
                <ul className={`${styles.list} ${styles.featureList}`}>
                  {FEATURES.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>

              <article className={styles.card}>
                <p className={styles.cardLabel}>Every month</p>
                <h2 className={styles.cardTitle}>Hosting</h2>
                <p className={styles.price}>
                  NZ$50 <span className={styles.from}>a month</span>
                </p>
                <p className={styles.cardNote}>
                  Or NZ$100 a month with small monthly updates included:
                  hours, prices, a new photo, a seasonal note.
                </p>
                <ul className={styles.list}>
                  <li>Hosting and HTTPS</li>
                  <li>Domain stays in your name</li>
                  <li>Code and passwords are yours</li>
                  <li>No exit fee, no lock-in</li>
                </ul>
              </article>
            </div>

            <div className={styles.bigger}>
              <div>
                <h2 className={styles.biggerTitle}>Something bigger?</h2>
                <p className={styles.biggerText}>
                  A simple online shop, online booking with payments, or a
                  site with more pages: ask me and I will quote it
                  separately, in writing, before anything starts.
                </p>
              </div>
              <div className={styles.ctaActions}>
                <a
                  className={siteStyles.btnPrimary}
                  href={PREVIEW_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Message me now on WhatsApp (opens in a new tab)"
                >
                  WhatsApp +64 27 345 3686
                </a>
                <a className={siteStyles.btnSecondary} href="mailto:alexis.fiolleau.nz@gmail.com">
                  alexis.fiolleau.nz@gmail.com
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildInfoPageJsonLd('pricing')) }}
      />
    </div>
  );
}
