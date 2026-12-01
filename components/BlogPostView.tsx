import { Fragment, type JSX } from 'react';
import Link from 'next/link';

import { blogPosts, type BlogPost } from '@/content/blog';
import { Header } from './Header';
import { Footer } from './Footer';
import siteStyles from './Site.module.css';
import styles from './Pages.module.css';

function isHeading(text: string): boolean {
  const trimmed = text.trim();
  if (trimmed.length === 0 || trimmed.length > 60) return false;
  return !/[.!?]$/.test(trimmed);
}

export function BlogPostView({ slug }: { slug: string }): JSX.Element {
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) throw new Error(`Unknown blog post: ${slug}`);

  const words = post.title.split(/\s+/).filter(Boolean);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.metaDescription,
    datePublished: post.date,
    dateModified: post.date,
    author: { '@type': 'Person', name: 'Alexis Fiolleau', url: 'https://potowai.tech/' },
    publisher: { '@type': 'Person', name: 'Alexis Fiolleau' },
    mainEntityOfPage: `https://potowai.tech/blog/${post.slug}/`,
    keywords: post.tags.join(', '),
    inLanguage: 'en',
  };

  return (
    <div className={siteStyles.site}>
      <Header />

      <main id="main" tabIndex={-1}>
        <section id="top" className={`${styles.hero} ${siteStyles.padSpacious}`}>
          <div className={styles.heroInner}>
            <nav className={styles.breadcrumb} aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span className={styles.breadcrumbSep} aria-hidden="true">/</span>
              <Link href="/blog/">Blog</Link>
              <span className={styles.breadcrumbSep} aria-hidden="true">/</span>
              <span aria-current="page">{post.title}</span>
            </nav>
            <p className={siteStyles.eyebrow}>{post.date} · {post.readingTime}</p>
            <h1 className={styles.title}>
              {words.map((word, index) => (
                <Fragment key={`${word}-${index}`}>
                  {index > 0 ? ' ' : null}
                  <span className={siteStyles.word}>{word}</span>
                </Fragment>
              ))}
            </h1>
            <p className={styles.lede}>{post.excerpt}</p>
            <ul className={styles.bullets}>
              {post.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          </div>
        </section>

        <div className={styles.body}>
          {post.body.map((block, index) =>
            isHeading(block) ? (
              <h2 key={index} className={styles.sectionHeading}>{block}</h2>
            ) : (
              <p key={index} className={styles.sectionBody}>{block}</p>
            ),
          )}
        </div>

        <section className={styles.ctaBlock}>
          <div className={styles.ctaInner}>
            <p className={styles.ctaText}>
              Want a site like the ones described here?
            </p>
            <Link className={siteStyles.btnPrimary} href={post.relatedPage}>
              See the related page
            </Link>
          </div>
        </section>
      </main>

      <Footer />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </div>
  );
}
