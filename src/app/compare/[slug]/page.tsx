import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { COMPARE_CHECKED, COMPETITORS, competitorBySlug } from "@/data/compare";
import { ClosingCta, Crumb, FaqSection, HeroCtas } from "@/components/marketing/seo/parts";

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
    openGraph: { title: `${c.metaTitle} | Muster AI`, description: c.metaDescription },
  };
}

export default async function ComparePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = competitorBySlug(slug);
  if (!c) notFound();
  const others = COMPETITORS.filter((o) => o.slug !== c.slug);

  return (
    <main className="sx">
      <section className="sx-hero">
        <div className="sx-wrap">
          <Crumb href="/compare" label="All comparisons" />
          <p className="sx-eyebrow">Muster vs {c.name}</p>
          <h1>{c.h1}</h1>
          <p className="sx-lede">{c.lede}</p>
          <HeroCtas />
        </div>
      </section>

      <section className="sx-section">
        <div className="sx-wrap">
          <h2>Why teams pick Muster</h2>
          <div className="sx-grid sx-grid-3" style={{ marginTop: 24 }}>
            {c.reasons.map((r) => (
              <div key={r.title} className="sx-card">
                <h3>{r.title}</h3>
                <p>{r.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sx-section">
        <div className="sx-wrap">
          <h2>Side by side</h2>
          <div className="sx-table-wrap" style={{ marginTop: 24 }}>
            <table className="sx-table">
              <thead>
                <tr>
                  <th scope="col"> </th>
                  <th scope="col">Muster</th>
                  <th scope="col">{c.name}</th>
                </tr>
              </thead>
              <tbody>
                {c.rows.map((r) => (
                  <tr key={r.label}>
                    <th scope="row">{r.label}</th>
                    <td className="sx-us">{r.muster}</td>
                    <td>{r.them}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {c.sources.length > 0 && (
            <p className="sx-table-note">
              {c.name} details checked on their own website on {COMPARE_CHECKED}:{" "}
              {c.sources.map((s, i) => (
                <span key={s.href}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer nofollow" style={{ textDecoration: "underline" }}>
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

      <section className="sx-section">
        <div className="sx-wrap">
          <div className="sx-grid sx-grid-2">
            <div className="sx-card">
              <p className="sx-eyebrow" style={{ marginBottom: 12 }}>
                {c.switching.title}
              </p>
              <p>{c.switching.body}</p>
            </div>
            <div className="sx-card">
              <p className="sx-eyebrow" style={{ marginBottom: 12 }}>
                When {c.name} fits better
              </p>
              <p>{c.pickThem}</p>
            </div>
          </div>
        </div>
      </section>

      <FaqSection faqs={c.faqs} />

      <section className="sx-section">
        <div className="sx-wrap">
          <h2>Other comparisons</h2>
          <div className="sx-grid sx-grid-3" style={{ marginTop: 24 }}>
            {others.map((o) => (
              <Link key={o.slug} href={`/compare/${o.slug}`} className="sx-card">
                <h3>Muster vs {o.name}</h3>
                <p>{o.lede}</p>
                <span className="sx-card-more">
                  Compare <ArrowRight size={14} aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ClosingCta title={`Try Muster before you talk to ${c.name}.`} />
    </main>
  );
}
