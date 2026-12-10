import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { COMPETITORS } from "@/data/compare";
import { ClosingCta, HeroCtas } from "@/components/marketing/seo/parts";

export const metadata: Metadata = {
  title: { absolute: "Compare Muster: Gainsight, ChurnZero, Vitally Alternatives | Muster AI" },
  description:
    "How Muster compares with Gainsight, ChurnZero, Vitally, Planhat, HubSpot and spreadsheets: published flat pricing, a free month, live in 48 hours, and AI that drafts for CSM approval.",
  alternates: { canonical: "/compare" },
};

export default function CompareIndex() {
  return (
    <main className="sx">
      <section className="sx-hero">
        <div className="sx-wrap">
          <p className="sx-eyebrow">Compare</p>
          <h1>Every account watched, without the enterprise price tag.</h1>
          <p className="sx-lede">
            Most CS platforms hide their price, skip the free trial and take months to set up. Muster publishes its
            price, gives you a month free and sends your first risk brief within 48 hours.
          </p>
          <HeroCtas />
        </div>
      </section>

      <section className="sx-section">
        <div className="sx-wrap">
          <div className="sx-grid sx-grid-3">
            {COMPETITORS.map((c) => (
              <Link key={c.slug} href={`/compare/${c.slug}`} className="sx-card">
                <p className="sx-step-num">Muster vs {c.name}</p>
                <h3>{c.h1}</h3>
                <p>{c.reasons[0].body}</p>
                <span className="sx-card-more">
                  Compare <ArrowRight size={14} aria-hidden="true" />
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
