import type { Metadata } from 'next';

import { blogPosts } from '@/content/blog';
import { BlogPostView } from '@/components/BlogPostView';

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    metadataBase: new URL('https://potowai.tech'),
    title: post.metaTitle,
    description: post.metaDescription,
    alternates: { canonical: `/blog/${post.slug}/` },
    openGraph: {
      type: 'article',
      siteName: 'Alexis Fiolleau',
      title: post.metaTitle,
      description: post.metaDescription,
      url: `/blog/${post.slug}/`,
      locale: 'en_NZ',
      images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Alexis Fiolleau, websites for local business', type: 'image/png' }],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.metaTitle,
      description: post.metaDescription,
      images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Alexis Fiolleau, websites for local business', type: 'image/png' }],
    },
  };
}

export default async function BlogPostRoute({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <BlogPostView slug={slug} />;
}
