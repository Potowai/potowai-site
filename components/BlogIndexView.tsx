import type { JSX } from 'react';
import Link from 'next/link';

import { blogPosts } from '@/content/blog';
import { Header } from './Header';
import { Footer } from './Footer';
import siteStyles from './Site.module.css';
import styles from './Pages.module.css';

export function BlogIndexView(): JSX.Element {
  return (
    <div className={siteStyles.site}>
      <Header />

      <main id="main" tabIndex={-1}>
        <section id="top" className={`${styles.hero} ${siteStyles.padSpacious}`}>
          <div className={styles.heroInner}>
            <nav className={styles.breadcrumb} aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span className={styles.breadcrumbSep} aria-hidden="true">/</span>
              <span aria-current="page">Blog</span>
            </nav>
            <p className={siteStyles.eyebrow}>Notes on websites for local business</p>
            <h1 className={styles.title}>Writing about clarity, speed and being found.</h1>
            <p className={styles.lede}>
              Short pieces on what makes a small business website work, what it
              should cost, and how to be found on Google and in AI answers.
            </p>
          </div>
        </section>

        <div className={styles.body}>
          {blogPosts.map((post) => (
            <article key={post.slug} className={`${siteStyles.section} ${siteStyles.reveal}`}>
              <div className={siteStyles.container}>
                <p className={siteStyles.eyebrow}>{post.date} · {post.readingTime}</p>
                <h2 className={styles.sectionHeading}>
                  <Link href={`/blog/${post.slug}/`} className={styles.textLink}>
                    {post.title}
                  </Link>
                </h2>
                <p className={styles.sectionBody}>{post.excerpt}</p>
                <ul className={styles.bullets}>
                  {post.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <section className={styles.ctaBlock}>
          <div className={styles.ctaInner}>
            <p className={styles.ctaText}>Want a site like the ones described here?</p>
            <Link className={siteStyles.btnPrimary} href="/#contact">
              See your free preview
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
