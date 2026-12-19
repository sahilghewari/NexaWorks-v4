import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import FreeMonth from "@/components/marketing/muster-home/FreeMonth";
import { getPublishedPost, listPublishedPosts } from "@/lib/blog/posts";
import { formatDate, readingMinutes } from "@/lib/blog/types";
import { OG_IMAGES } from "@/lib/og";
import "../blog.css";

// Posts are rendered on first visit and refreshed every 5 minutes, or straight away when an
// editor saves (see /api/blog/revalidate).
export const revalidate = 300;
export const dynamicParams = true;

export async function generateStaticParams() {
  const posts = await listPublishedPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPublishedPost(slug);
  if (!post) return { title: "Post not found", robots: { index: false } };
  const title = post.seo_title || post.title;
  const description = post.seo_description || post.excerpt;
  return {
    title: { absolute: `${title} | Muster AI` },
    description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title,
      description,
      url: `/blog/${post.slug}`,
      publishedTime: post.published_at ?? undefined,
      modifiedTime: post.updated_at,
      authors: post.author_name ? [post.author_name] : undefined,
      tags: post.tags,
      images: post.cover_image ? [{ url: post.cover_image, width: 1600, height: 900, alt: post.title }] : OG_IMAGES,
    },
    twitter: { card: "summary_large_image", title, description, images: post.cover_image ? [post.cover_image] : undefined },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPublishedPost(slug);
  if (!post) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.seo_description || post.excerpt,
    image: post.cover_image ? [post.cover_image] : ["https://mustercs.com/og-image.webp"],
    datePublished: post.published_at,
    dateModified: post.updated_at,
    author: post.author_name ? { "@type": "Person", name: post.author_name } : { "@id": "https://mustercs.com/#organization" },
    publisher: { "@id": "https://mustercs.com/#organization" },
    mainEntityOfPage: `https://mustercs.com/blog/${post.slug}`,
    keywords: post.tags.join(", "),
  };

  return (
    <div className="bl">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <article className="bl-post">
        <header className="bl-post-head">
          <Link href="/blog" className="bl-back">
            <ArrowLeft size={15} /> All posts
          </Link>
          {post.tags.length > 0 && (
            <div className="bl-tags">
              {post.tags.map((t) => (
                <span key={t} className="bl-tag">
                  {t}
                </span>
              ))}
            </div>
          )}
          <h1>{post.title}</h1>
          {post.excerpt && <p className="bl-dek">{post.excerpt}</p>}
          <p className="bl-meta">
            {post.author_name && <>{post.author_name} · </>}
            {formatDate(post.published_at)} · {readingMinutes(post.content)} min read
          </p>
        </header>

        {post.cover_image && (
          // eslint-disable-next-line @next/next/no-img-element
          <img className="bl-cover" src={post.cover_image} alt="" />
        )}

        <div className="bl-prose">
          <MDXRemote
            source={post.content}
            options={{ mdxOptions: { format: "md", remarkPlugins: [remarkGfm] } }}
          />
        </div>
      </article>
      <FreeMonth />
    </div>
  );
}
