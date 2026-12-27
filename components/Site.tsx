import { Fragment, type JSX } from 'react';
import Image from 'next/image';
import Link from 'next/link';

import { content } from '@/content/site';
import { buildJsonLd } from '@/lib/jsonld';
import { Header } from './Header';
import { Footer } from './Footer';
import { DemoCards } from './DemoCards';
import styles from './Site.module.css';

const NEW_TAB = ' (opens in a new tab)';

// CTA principal : message pré-rempli. Le visiteur colle le lien de son
// commerce et reçoit une vraie page avant de payer — pas un formulaire de devis.
const PREVIEW_URL =
  'https://wa.me/64273453686?text=Hi%20Alexis%20%E2%80%94%20here%27s%20my%20business%3A%20%5Bpaste%20your%20website%20or%20social-page%20link%5D.%20I%27d%20like%20a%20free%20preview.';

// Transforme les URLs présentes dans le texte en liens cliquables.
function linkify(text: string): (string | JSX.Element)[] {
  const re = /(https?:\/\/[^\s]+|[a-z0-9.-]+\.(?:com|fr|net|nz|org|tech|google|io|dev)(?:\/[^\s]*)?)/gi;
  const out: (string | JSX.Element)[] = [];
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const raw = m[0].replace(/[.,;:!?)]+$/, '');
    const href = raw.startsWith('http') ? raw : 'https://' + raw;
    out.push(
      <a key={m.index} href={href} target="_blank" rel="noopener noreferrer">
        {raw}
      </a>
    );
    last = m.index + raw.length;
    re.lastIndex = last;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

// Ordre aligné sur content.verticals (cafés / motels / trades).
const VERTICAL_PATHS = [
  '/cafes-restaurants/',
  '/motels-holiday-parks/',
  '/trades-services/',
] as const;

function splitWords(value: string): string[] {
  return value.trim().split(/\s+/).filter(Boolean);
}

/** Single server-rendered English homepage. Work lives on its own page. */
export function Site(): JSX.Element {
  const c = content;

  const heroWords = [
    ...splitWords(c.hero.title).map((text) => ({ text, accent: false })),
    ...splitWords(c.hero.titleAccent).map((text) => ({ text, accent: true })),
  ];

  return (
    <div className={styles.site}>
      <Header active="home" />

      {/* tabIndex="-1" : le skip link reçoit réellement le focus. */}
      <main id="main" tabIndex={-1}>
        <section
          id="top"
          className={`${styles.section} ${styles.padRegular} ${styles.bleedHost}`}
        >
          <div className={styles.container}>
            <p className={`${styles.label} ${styles.heroEyebrow}`}>{c.hero.eyebrow}</p>

            <h1 className={styles.heroTitle}>
              {heroWords.map((word, index) => (
                <Fragment key={`${word.text}-${index}`}>
                  {index > 0 ? ' ' : null}
                  <span
                    className={`${styles.word} ${word.accent ? styles.accentWord : ''}`}
                  >
                    {word.text}
                  </span>
                </Fragment>
              ))}
            </h1>

            <div className={styles.heroDetail}>
              <div className={styles.heroMain}>
                <p className={styles.lede}>{c.hero.lede}</p>
                <div className={styles.actions}>
                  <Link
                    className={styles.btnPrimary}
                    href={PREVIEW_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${c.hero.cta}${NEW_TAB}`}
                  >
                    {c.hero.cta}
                  </Link>
                  <Link className={styles.btnSecondary} href="/work/">
                    {c.hero.ctaSecondary}
                  </Link>
                  <Link className={styles.btnSecondary} href="/pricing/">
                    Pricing
                  </Link>
                </div>
              </div>

              <div className={styles.heroAside}>
                <div className={styles.portrait}>
                  <Image
                    className={styles.portraitImage}
                    src="/images/alexis-fiolleau.svg"
                    alt="Alexis Fiolleau, the developer you would work with"
                    width={112}
                    height={112}
                    priority
                  />
                  <div>
                    <p className={styles.portraitName}>Alexis Fiolleau</p>
                    <p className={styles.note}>{c.hero.note}</p>
                  </div>
                </div>
                <p className={styles.parcours}>{c.hero.parcours}</p>
              </div>
            </div>
          </div>
        </section>

        <section
          className={`${styles.section} ${styles.padCompact} ${styles.figuresBand} ${styles.reveal}`}
          aria-label="Key figures"
        >
          <div className={styles.container}>
            <ul className={styles.figureList}>
              {c.figures.map((figure) => (
                <li key={figure.label} className={`${styles.figure} ${styles.revealItem}`}>
                  <span className={styles.figureValue}>{figure.value}</span>
                  <span className={styles.figureLabel}>{figure.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Bande cinétique : les trois métiers servis, pilotée par le scroll. */}
        <div className={styles.tickerBand} aria-hidden="true">
          <div className={styles.tickerTrack}>
            {[0, 1].map((copy) => (
              <span key={copy} className={styles.tickerGroup}>
                {c.verticals.map((vertical) => (
                  <span key={`${copy}-${vertical.title}`} className={styles.tickerItem}>
                    {vertical.title}
                    <span className={styles.tickerDot}> · </span>
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>

        <section className={`${styles.section} ${styles.padCompact} ${styles.reveal}`}>
          <div className={styles.container}>
            <p className={styles.eyebrow}>One page, three kinds of business</p>
            <ul className={styles.verticals}>
              {c.verticals.map((vertical, index) => (
                <li key={vertical.title} className={`${styles.vertical} ${styles.revealItem}`}>
                  <h2 className={styles.verticalTitle}>
                    <Link href={VERTICAL_PATHS[index]}>{vertical.title}</Link>
                  </h2>
                  <p className={styles.verticalDetail}>{vertical.detail}</p>
                </li>
              ))}
            </ul>
            <p className={`${styles.label} ${styles.measuredLabel}`}>{c.proofBand.label}</p>
            <ul className={styles.measuredList}>
              {c.proofBand.items.map((item) => (
                <li key={item} className={styles.measuredItem}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        <section
          id="work"
          className={`${styles.section} ${styles.padCompact} ${styles.withHead} ${styles.reveal}`}
        >
          <div className={styles.container}>
            <div className={styles.sectionHead}>
              <p className={styles.eyebrow}>{c.demos.eyebrow}</p>
              <h2 className={styles.h2}>{c.demos.title}</h2>
              <p className={styles.intro}>{c.demos.intro}</p>
            </div>
            <DemoCards />
            <p className={styles.workMore}>
              <Link className={styles.btnSecondary} href="/work/">
                See earlier builds and client work
              </Link>
            </p>
          </div>
        </section>

        <section
          id="approach"
          className={`${styles.section} ${styles.padSpacious} ${styles.withHead} ${styles.reveal}`}
        >
          <div className={styles.container}>
            <div className={styles.sectionHead}>
              <p className={styles.eyebrow}>{c.approach.eyebrow}</p>
              <h2 className={styles.h2}>{c.approach.title}</h2>
              <p className={styles.intro}>{c.approach.intro}</p>
            </div>

            <ol className={styles.steps}>
              {c.approach.steps.map((step) => (
                <li key={step.index} className={`${styles.step} ${styles.revealItem}`}>
                  <span className={styles.stepIndex} aria-hidden="true">
                    {step.index}
                  </span>
                  <div className={styles.stepBody}>
                    <h3 className={styles.stepTitle}>{step.title}</h3>
                    <p>{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className={`${styles.payment} ${styles.revealItem}`}>
              <h3 className={styles.paymentTitle}>{c.payment.title}</h3>
              <ul className={styles.paymentList}>
                {c.payment.items.map((item) => (
                  <li key={item} className={styles.paymentItem}>{item}</li>
                ))}
              </ul>
              <p className={styles.paymentNote}>{c.payment.note}</p>
            </div>
          </div>
        </section>


        <section
          id="proof"
          className={`${styles.section} ${styles.padCompact} ${styles.withHead} ${styles.reveal}`}
        >
          <div className={styles.container}>
            <div className={styles.sectionHead}>
              <p className={styles.eyebrow}>{c.proof.eyebrow}</p>
              <h2 className={styles.h2}>{c.proof.title}</h2>
              <p className={styles.intro}>{c.proof.intro}</p>
            </div>

            <ul className={styles.quotes}>
              {c.proof.quotes.map((quote) => (
                <li
                  key={quote.author}
                  className={`${styles.quoteItem} ${styles.revealItem}`}
                >
                  <blockquote className={styles.quote}>
                    <p className={styles.quoteText}>{quote.text}</p>
                    <footer className={styles.quoteMeta}>
                      <cite className={styles.quoteAuthor}>{quote.author}</cite>
                      <span className={styles.quoteSource}>{linkify(quote.source)}</span>
                    </footer>
                  </blockquote>
                </li>
              ))}
            </ul>

            <p className={styles.proofNote}>{linkify(c.proof.note)}</p>
            <p className={`${styles.label} ${styles.rating}`}>{c.proof.ratingLabel}</p>

            <aside className={`${styles.answerCard} ${styles.revealItem}`}>
              <p className={`${styles.label} ${styles.answerLabel}`}>{c.answerDemo.label}</p>
              <p className={styles.answerQuestion}>{c.answerDemo.question}</p>
              <p className={styles.answerText}>{c.answerDemo.answer}</p>
              <p className={styles.answerSource}>{linkify(c.answerDemo.source)}</p>
              <p className={styles.answerCaveat}>{c.answerDemo.caveat}</p>
            </aside>
          </div>
        </section>

        <section
          id="faq"
          className={`${styles.section} ${styles.padRegular} ${styles.withHead} ${styles.reveal}`}
        >
          <div className={styles.container}>
            <div className={styles.sectionHead}>
              <p className={styles.eyebrow}>{c.faq.eyebrow}</p>
              <h2 className={styles.h2}>{c.faq.title}</h2>
            </div>

            <div className={styles.faqList}>
              {c.faq.items.map((item) => (
                <details
                  key={item.q}
                  className={`${styles.faqItem} ${styles.revealItem}`}
                >
                  <summary className={styles.faqSummary}>
                    <h3 className={styles.faqQuestion}>{item.q}</h3>
                  </summary>
                  <div className={styles.faqAnswer}>
                    <p>{item.a}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section
          id="contact"
          className={`${styles.section} ${styles.padSpacious} ${styles.withHead} ${styles.reveal}`}
        >
          <div className={styles.container}>
            <div className={styles.sectionHead}>
              <p className={styles.eyebrow}>{c.contact.eyebrow}</p>
              <h2 className={`${styles.h2} ${styles.contactTitle}`}>{c.contact.title}</h2>
            </div>

            <p className={styles.lede}>{c.contact.lede}</p>
            <p className={styles.note}>{c.contact.note}</p>

            <Link
              className={`${styles.btnPrimary} ${styles.contactCta}`}
              href={c.contact.channels[0].href}
              aria-label={`${c.contact.cta}${NEW_TAB}`}
            >
              {c.contact.cta}
            </Link>

            <ul className={styles.channels}>
              {c.contact.channels.map((channel) => {
                const external = channel.href.startsWith('http');
                return (
                  <li key={channel.label} className={styles.channel}>
                    <span className={styles.channelLabel}>{channel.label}</span>
                    <Link
                      className={styles.channelLink}
                      href={channel.href}
                      aria-label={`${channel.label}: ${channel.value}${external ? NEW_TAB : ''}`}
                    >
                      {channel.value}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className={`${styles.ownership} ${styles.revealItem}`}>
              <h3 className={styles.ownershipTitle}>{c.ownership.title}</h3>
              <ul className={styles.ownershipList}>
                {c.ownership.items.map((item) => (
                  <li key={item} className={styles.ownershipItem}>{item}</li>
                ))}
              </ul>
              <p className={styles.ownershipNote}>{c.ownership.note}</p>
            </div>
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
