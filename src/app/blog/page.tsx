import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import FreeMonth from "@/components/marketing/muster-home/FreeMonth";
import { listPublishedPosts } from "@/lib/blog/posts";
import { formatDate, readingMinutes } from "@/lib/blog/types";
import { OG_IMAGES } from "@/lib/og";
import "./blog.css";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Blog: Customer Success, Churn and Renewals",
  description:
    "Practical writing for customer success teams from Muster AI: catching churn early, saving renewals and getting more from every CSM's book.",
  alternates: { canonical: "/blog" },
  openGraph: { title: "Muster AI Blog", url: "/blog", images: OG_IMAGES },
};

/** Hand-built posts that live as their own pages, listed alongside the ones from the admin. */
const STATIC_POSTS = [
  {
    slug: "your-csm-has-80-accounts",
    title: "Your CSM Has 80 Accounts. Which 10 Need Them Today?",
    excerpt:
      "Customer success is moving from watching dashboards to picking the right actions. How Muster helps CSMs focus on the accounts that need them today.",
    cover_image: "/muster/poster-endcard.jpg",
    tags: ["Customer success"],
    author_name: "Muster team",
    published_at: "2026-11-20T00:00:00.000Z",
    minutes: 4,
  },
];

export default async function BlogIndexPage() {
  const posts = await listPublishedPosts();
  const all = [
    ...posts.map((p) => ({ ...p, minutes: readingMinutes(p.content) })),
    ...STATIC_POSTS.filter((s) => !posts.some((p) => p.slug === s.slug)),
  ].sort((a, b) => (b.published_at ?? "").localeCompare(a.published_at ?? ""));

  const [lead, ...rest] = all;

  return (
    <div className="bl">
      <section className="bl-hero">
        <p className="bl-eyebrow">Blog</p>
        <h1>Notes on keeping the revenue you already won.</h1>
        <p>Practical writing for customer success teams: catching churn early, saving renewals and getting more from every CSM&apos;s book.</p>
      </section>

      {lead && (
        <section className="bl-wrap">
          <Link href={`/blog/${lead.slug}`} className="bl-lead">
            <div className="bl-lead-img">
              {lead.cover_image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={lead.cover_image} alt="" />
              ) : (
                <span className="bl-placeholder" aria-hidden="true" />
              )}
            </div>
            <div className="bl-lead-body">
              {lead.tags[0] && <span className="bl-tag">{lead.tags[0]}</span>}
              <h2>{lead.title}</h2>
              <p>{lead.excerpt}</p>
              <span className="bl-meta">
                {lead.author_name && <>{lead.author_name} · </>}
                {formatDate(lead.published_at)} · {lead.minutes} min read
              </span>
              <span className="bl-read">
                Read the post <ArrowRight size={15} />
              </span>
            </div>
          </Link>

          {rest.length > 0 && (
            <div className="bl-grid">
              {rest.map((p) => (
                <Link key={p.slug} href={`/blog/${p.slug}`} className="bl-card">
                  <div className="bl-card-img">
                    {p.cover_image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={p.cover_image} alt="" loading="lazy" />
                    ) : (
                      <span className="bl-placeholder" aria-hidden="true" />
                    )}
                  </div>
                  {p.tags[0] && <span className="bl-tag">{p.tags[0]}</span>}
                  <h3>{p.title}</h3>
                  <p>{p.excerpt}</p>
                  <span className="bl-meta">
                    {formatDate(p.published_at)} · {p.minutes} min read
                  </span>
                </Link>
              ))}
            </div>
          )}
        </section>
      )}

      <FreeMonth />
    </div>
  );
}
