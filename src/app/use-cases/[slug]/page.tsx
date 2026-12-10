import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowRight, Check, X } from "lucide-react";
import { USE_CASES, useCaseBySlug } from "@/data/use-cases";
import { ClosingCta, Crumb, FaqSection, HeroCtas } from "@/components/marketing/seo/parts";

export function generateStaticParams() {
  return USE_CASES.map((u) => ({ slug: u.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const u = useCaseBySlug(slug);
  if (!u) return {};
  return {
    title: { absolute: `${u.metaTitle} | Muster AI` },
    description: u.metaDescription,
    alternates: { canonical: `/use-cases/${u.slug}` },
    openGraph: { title: `${u.metaTitle} | Muster AI`, description: u.metaDescription },
  };
}

export default async function UseCasePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const u = useCaseBySlug(slug);
  if (!u) notFound();
  const others = USE_CASES.filter((o) => o.slug !== u.slug);

  return (
    <main className="sx">
      <section className="sx-hero">
        <div className="sx-wrap">
          <Crumb href="/use-cases" label="All use cases" />
          <p className="sx-eyebrow">{u.eyebrow}</p>
          <h1>{u.h1}</h1>
          <p className="sx-lede">{u.lede}</p>
          <HeroCtas />
        </div>
      </section>

      <section className="sx-section">
        <div className="sx-wrap">
          <h2>Why teams miss it today</h2>
          <div className="sx-grid sx-grid-3" style={{ marginTop: 24 }}>
            {u.problem.map((p) => (
              <div key={p.title} className="sx-card">
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sx-section">
        <div className="sx-wrap">
          <div className="sx-grid sx-grid-2" style={{ alignItems: "start" }}>
            <div>
              <h2>What Muster watches</h2>
              <ul className="sx-list sx-list-good" style={{ marginTop: 20 }}>
                {u.watches.map((w) => (
                  <li key={w}>
                    <Check size={18} aria-hidden="true" />
                    <span>{w}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="sx-card">
              <p className="sx-eyebrow" style={{ marginBottom: 12 }}>
                The agents on this job
              </p>
              <div className="sx-chips">
                {u.agents.map((a) => (
                  <span key={a} className="sx-chip sx-chip-agent">
                    {a}
                  </span>
                ))}
              </div>
              <p style={{ marginTop: 16 }}>
                Every flag shows its reasons, and every reason links to the record behind it. If the evidence is not
                there, the flag does not fire.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="sx-section">
        <div className="sx-wrap">
          <h2>How it works</h2>
          <div className={`sx-grid ${u.steps.length === 4 ? "sx-grid-4" : "sx-grid-3"}`} style={{ marginTop: 24 }}>
            {u.steps.map((s, i) => (
              <div key={s.title} className="sx-card">
                <p className="sx-step-num">0{i + 1}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </div>
            ))}
          </div>
          <p className="sx-plan">{u.plan}</p>
        </div>
      </section>

      <section className="sx-section">
        <div className="sx-wrap sx-narrow">
          <h2>What Muster never does on its own</h2>
          <p className="sx-section-sub">Your CSMs keep the relationship and the final say.</p>
          <ul className="sx-list sx-list-bad">
            {u.never.map((n) => (
              <li key={n}>
                <X size={18} aria-hidden="true" />
                <span>{n}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sx-section">
        <div className="sx-wrap">
          <h2>The signals behind it</h2>
          <p className="sx-section-sub">
            Each one is explained in our Signal Library, with how to detect it and when it gives a false alarm.
          </p>
          <div className="sx-chips">
            {u.signals.map((s) => (
              <Link key={s.href} href={s.href} className="sx-chip">
                {s.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FaqSection faqs={u.faqs} />

      <section className="sx-section">
        <div className="sx-wrap">
          <h2>More use cases</h2>
          <div className="sx-grid sx-grid-3" style={{ marginTop: 24 }}>
            {others.slice(0, 6).map((o) => (
              <Link key={o.slug} href={`/use-cases/${o.slug}`} className="sx-card">
                <h3>{o.name}</h3>
                <p>{o.metaDescription}</p>
                <span className="sx-card-more">
                  Read more <ArrowRight size={14} aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ClosingCta />
    </main>
  );
}
