import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, Check, Repeat, Scale } from "lucide-react";
import { COMPARE_CHECKED, COMPETITORS, competitorBySlug } from "@/data/compare";
import { Mono, MusterBadge, VsCard } from "@/components/marketing/compare/CompareParts";
import FreeMonth from "@/components/marketing/muster-home/FreeMonth";
import { BOOK_DEMO_URL } from "@/lib/booking";
import { OG_IMAGES } from "@/lib/og";

export function generateStaticParams() {
  return COMPETITORS.map((c) => ({ slug: c.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = competitorBySlug(slug);
  if (!c) return {};
  return {
    title: { absolute: `${c.metaTitle} | Muster AI` },
    description: c.metaDescription,
    alternates: { canonical: `/compare/${c.slug}` },
    openGraph: { title: `${c.metaTitle} | Muster AI`, description: c.metaDescription, images: OG_IMAGES },
  };
}

export default async function ComparePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = competitorBySlug(slug);
  if (!c) notFound();
  const others = COMPETITORS.filter((o) => o.slug !== c.slug);
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: c.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <main className="uc">
      {/* Hero */}
      <section className="uc-hero">
        <div className="uc-wrap uc-hero-grid">
          <div>
            <Link href="/compare" className="uc-crumb">
              <ArrowLeft size={15} /> All comparisons
            </Link>
            <p className="uc-eyebrow">Muster vs {c.name}</p>
            <h1 className="uc-h1-detail">{c.h1}</h1>
            <p className="uc-lede">{c.lede}</p>
            <div className="uc-ctas">
              <Link href="/free-trial" className="uc-btn">
                Start free trial
              </Link>
              <a href={BOOK_DEMO_URL} target="_blank" rel="noopener noreferrer" className="uc-link">
                Book a demo <ArrowRight size={15} />
              </a>
            </div>
          </div>
          <div className="uc-stage uc-stage-hero cp-stage">
            <VsCard c={c} />
          </div>
        </div>
      </section>

      {/* Three reasons */}
      <section className="uc-sec uc-sec-tint">
        <div className="uc-wrap">
          <header className="uc-center">
            <p className="uc-eyebrow">Why teams pick Muster</p>
            <h2>
              Three reasons, <em>in plain words.</em>
            </h2>
          </header>
          <div className="cp-reasons">
            {c.reasons.map((r, i) => (
              <div key={r.title} className="cp-reason">
                <span className="cp-reason-num">0{i + 1}</span>
                <h3>{r.title}</h3>
                <p>{r.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Side by side */}
      <section className="uc-sec">
        <div className="uc-wrap">
          <header className="uc-center">
            <p className="uc-eyebrow">Side by side</p>
            <h2>
              Muster and {c.name}, <em>row by row.</em>
            </h2>
          </header>

          <div className="cp-table" role="table" aria-label={`Muster compared with ${c.name}`}>
            <div className="cp-tr cp-thead" role="row">
              <span role="columnheader" className="cp-th-label" />
              <span role="columnheader" className="cp-th cp-th-us">
                <MusterBadge size={34} /> Muster
              </span>
              <span role="columnheader" className="cp-th">
                <Mono name={c.name} size={34} /> {c.name}
              </span>
            </div>
            {c.rows.map((r) => (
              <div key={r.label} className="cp-tr" role="row">
                <span role="rowheader" className="cp-label">
                  {r.label}
                </span>
                <span role="cell" className="cp-cell cp-us">
                  <span className="cp-cell-tag">Muster</span>
                  <span className="cp-cell-body">
                    <Check size={15} className="cp-cell-check" />
                    {r.muster}
                  </span>
                </span>
                <span role="cell" className="cp-cell">
                  <span className="cp-cell-tag">{c.name}</span>
                  <span className="cp-cell-body">{r.them}</span>
                </span>
              </div>
            ))}
          </div>

          {c.sources.length > 0 && (
            <p className="cp-sources">
              {c.name} details checked on their own website on {COMPARE_CHECKED}:{" "}
              {c.sources.map((s, i) => (
                <span key={s.href}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer nofollow">
                    {s.label}
                  </a>
                  {i < c.sources.length - 1 ? ", " : "."}
                </span>
              ))}{" "}
              Spotted something out of date? Tell us at hello@nexaworks.tech.
            </p>
          )}
        </div>
      </section>

      {/* Switching + honesty */}
      <section className="uc-sec cp-pair-sec">
        <div className="uc-wrap cp-pair">
          <div className="cp-panel cp-panel-us">
            <span className="cp-panel-icon">
              <Repeat size={18} />
            </span>
            <p className="uc-mini">Switching</p>
            <h3>{c.switching.title}</h3>
            <p>{c.switching.body}</p>
          </div>
          <div className="cp-panel">
            <span className="cp-panel-icon">
              <Scale size={18} />
            </span>
            <p className="uc-mini">Being honest</p>
            <h3>When {c.name} fits better</h3>
            <p>{c.pickThem}</p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      {c.faqs.length > 0 && (
        <section className="uc-sec">
          <div className="uc-wrap uc-split">
            <header>
              <p className="uc-eyebrow">FAQ</p>
              <h2>
                Questions, <em>answered.</em>
              </h2>
            </header>
            <div className="uc-faq">
              {c.faqs.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
        </section>
      )}

      {/* Other comparisons */}
      <section className="uc-sec uc-sec-tint">
        <div className="uc-wrap">
          <header className="uc-row-head">
            <h2>
              Other <em>comparisons</em>
            </h2>
            <Link href="/compare" className="uc-link">
              All comparisons <ArrowRight size={15} />
            </Link>
          </header>
          <div className="uc-more">
            {others.map((o) => (
              <Link key={o.slug} href={`/compare/${o.slug}`} className="uc-more-card">
                <span className="cp-mini-vs">
                  <MusterBadge size={30} />
                  <span>vs</span>
                  <Mono name={o.name} size={30} />
                </span>
                <h3>Muster vs {o.name}</h3>
                <p>{o.h1}</p>
                <span className="uc-more-go">
                  Compare <ArrowRight size={14} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FreeMonth />
    </main>
  );
}
