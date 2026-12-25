import { pageMetadata } from "@/lib/og";
import { BENCHMARK } from "@/lib/company";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, Check, ShieldCheck, X } from "lucide-react";
import { USE_CASES, useCaseBySlug as findUseCase } from "@/data/use-cases";
import { FlagCard, lookFor } from "@/components/marketing/use-cases/UseCaseParts";
import FreeMonth from "@/components/marketing/muster-home/FreeMonth";
import { BOOK_DEMO_URL } from "@/lib/booking";

export function generateStaticParams() {
  return USE_CASES.map((u) => ({ slug: u.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const u = findUseCase(slug);
  if (!u) return {};
  return pageMetadata({
    title: `${u.metaTitle} | Muster AI`,
    description: u.metaDescription,
    path: `/use-cases/${u.slug}`,
  });
}

export default async function UseCasePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const u = findUseCase(slug);
  if (!u) notFound();
  const look = lookFor(u.slug);
  const others = USE_CASES.filter((o) => o.slug !== u.slug);
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: u.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <main className="uc" style={{ ["--tone" as string]: look.tone, ["--tone-ink" as string]: look.ink }}>
      {/* Hero: words left, the flag Muster raises on the right */}
      <section className="uc-hero">
        <div className="uc-wrap uc-hero-grid">
          <div>
            <Link href="/use-cases" className="uc-crumb">
              <ArrowLeft size={15} /> All use cases
            </Link>
            <p className="uc-eyebrow">{u.name}</p>
            <h1 className="uc-h1-detail">{u.h1}</h1>
            <p className="uc-lede">{u.lede}</p>
            <div className="uc-ctas">
              <Link href="/free-trial" className="uc-btn">
                Start free trial
              </Link>
              <a href={BOOK_DEMO_URL} target="_blank" rel="noopener noreferrer" className="uc-link">
                Book a demo <ArrowRight size={15} />
              </a>
            </div>
          </div>
          <div className="uc-stage uc-stage-hero">
            <FlagCard u={u} />
          </div>
        </div>
      </section>

      {/* Why teams miss it */}
      <section className="uc-sec">
        <div className="uc-wrap uc-split">
          <header className="uc-sticky">
            <p className="uc-eyebrow">The problem</p>
            <h2>
              Why teams <em>miss it</em> today
            </h2>
          </header>
          <ol className="uc-problems">
            {u.problem.map((p, i) => (
              <li key={p.title}>
                <span className="uc-problem-num">0{i + 1}</span>
                <div>
                  <h3>{p.title}</h3>
                  <p>{p.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* How it works */}
      <section className="uc-sec uc-sec-tint">
        <div className="uc-wrap">
          <header className="uc-center">
            <p className="uc-eyebrow">How it works</p>
            <h2>
              From first signal to <em>saved renewal.</em>
            </h2>
          </header>
          <ol className={`uc-steps${u.steps.length === 4 ? " is-4" : ""}`}>
            {u.steps.map((s, i) => (
              <li key={s.title}>
                <span className="uc-step-dot">{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </li>
            ))}
          </ol>
          <p className="uc-plan">{u.plan}</p>
          {slug === "renewal-risk" && (
            <p className="uc-plan">
              In a test of 127 accounts, Muster flagged 22 of 30 churns 30 days before renewal. It missed eight and raised two false alarms. The test measured detection only.{" "}
              <a className="underline underline-offset-4" href={BENCHMARK}>Read the NexaWorks benchmark and its limits ↗</a>
            </p>
          )}
        </div>
      </section>

      {/* What it watches + the agents */}
      <section className="uc-sec">
        <div className="uc-wrap uc-split">
          <div>
            <p className="uc-eyebrow">What Muster watches</p>
            <h2>
              Every signal, <em>in one place.</em>
            </h2>
            <ul className="uc-watch">
              {u.watches.map((w) => (
                <li key={w}>
                  <span className="uc-watch-tick">
                    <Check size={14} />
                  </span>
                  {w}
                </li>
              ))}
            </ul>
          </div>
          <aside className="uc-agents">
            <p className="uc-mini">The agents on this job</p>
            <div className="uc-agent-list">
              {u.agents.map((a) => (
                <span key={a} className="uc-agent">
                  <span className="uc-agent-av">{a[0]}</span>
                  {a}
                </span>
              ))}
            </div>
            <p className="uc-agents-note">
              <ShieldCheck size={16} />
              Every flag shows its reasons, and every reason links to the record behind it. No evidence, no flag.
            </p>
            <p className="uc-mini" style={{ marginTop: 28 }}>
              Signals behind it
            </p>
            <div className="uc-signals">
              {u.signals.map((s) => (
                <Link key={s.href} href={s.href}>
                  {s.label} <ArrowRight size={13} />
                </Link>
              ))}
            </div>
          </aside>
        </div>
      </section>

      {/* Guardrails */}
      <section className="uc-sec uc-dark">
        <div className="uc-wrap uc-split">
          <header>
            <p className="uc-eyebrow">Guardrails</p>
            <h2>
              What Muster <em>never</em> does on its own.
            </h2>
            <p className="uc-lede">Your CSMs keep the relationship and the final say.</p>
          </header>
          <ul className="uc-never">
            {u.never.map((n) => (
              <li key={n}>
                <span className="uc-x">
                  <X size={14} />
                </span>
                {n}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      {u.faqs.length > 0 && (
        <section className="uc-sec">
          <div className="uc-wrap uc-split">
            <header>
              <p className="uc-eyebrow">FAQ</p>
              <h2>
                Questions, <em>answered.</em>
              </h2>
            </header>
            <div className="uc-faq">
              {u.faqs.map((f) => (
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

      {/* More use cases */}
      <section className="uc-sec uc-sec-tint">
        <div className="uc-wrap">
          <header className="uc-row-head">
            <h2>
              More <em>use cases</em>
            </h2>
            <Link href="/use-cases" className="uc-link">
              All use cases <ArrowRight size={15} />
            </Link>
          </header>
          <div className="uc-more">
            {others.map((o) => {
              const l = lookFor(o.slug);
              return (
                <Link key={o.slug} href={`/use-cases/${o.slug}`} className="uc-more-card">
                  <span className="uc-more-tone" style={{ background: l.tone, color: l.ink }}>
                    {l.status}
                  </span>
                  <h3>{o.name}</h3>
                  <p>{l.short}</p>
                  <span className="uc-more-go">
                    Read more <ArrowRight size={14} />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <FreeMonth />
    </main>
  );
}
