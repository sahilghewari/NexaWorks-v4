import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { USE_CASES } from "@/data/use-cases";
import { ClosingCta, HeroCtas } from "@/components/marketing/seo/parts";

export const metadata: Metadata = {
  title: { absolute: "Use Cases: Churn, Renewals and Expansion | Muster AI" },
  description:
    "How Muster helps CS teams with renewal risk, renewal forecasts, champion loss, usage drops, stalled onboarding, failed payments and expansion. One assistant, every account watched.",
  alternates: { canonical: "/use-cases" },
};

export default function UseCasesIndex() {
  return (
    <main className="sx">
      <section className="sx-hero">
        <div className="sx-wrap">
          <p className="sx-eyebrow">Use cases</p>
          <h1>Every warning sign, watched on every account.</h1>
          <p className="sx-lede">
            Revenue is rarely lost in one moment. It slips through a quiet champion, a usage drop or a failed card.
            Here is how Muster catches each one and drafts the save for your CSM to approve.
          </p>
          <HeroCtas />
        </div>
      </section>

      <section className="sx-section">
        <div className="sx-wrap">
          <div className="sx-grid sx-grid-3">
            {USE_CASES.map((u) => (
              <Link key={u.slug} href={`/use-cases/${u.slug}`} className="sx-card">
                <p className="sx-step-num">{u.agents.join(" · ")}</p>
                <h3>{u.name}</h3>
                <p>{u.metaDescription}</p>
                <span className="sx-card-more">
                  See how it works <ArrowRight size={14} aria-hidden="true" />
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
