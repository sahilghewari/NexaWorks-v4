import { pageMetadata } from "@/lib/og";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Check } from "lucide-react";
import { COMPETITORS } from "@/data/compare";
import { Mono, MusterBadge } from "@/components/marketing/compare/CompareParts";
import FreeMonth from "@/components/marketing/muster-home/FreeMonth";
import { BOOK_DEMO_URL } from "@/lib/booking";

export const metadata: Metadata = pageMetadata({
  title: "Gainsight, ChurnZero and Vitally Alternative | Muster AI",
  description:
    "How Muster compares with Gainsight, ChurnZero, Vitally, Planhat, HubSpot and spreadsheets: published pricing, a free month and live in 48 hours.",
  path: "/compare",
});

const FACTS = [
  { big: "$49", small: "a month on Starter. Growth is $99, Pro is $625. All published, all flat." },
  { big: "1 month", small: "free trial with up to 5 users. No credit card needed." },
  { big: "48 hours", small: "to your first risk brief. No implementation project." },
  { big: "Approval", small: "is required by default. Pro admins can enable guarded auto-send." },
];

export default function CompareIndex() {
  return (
    <main className="uc">
      <section className="uc-hero uc-hero-center">
        <div className="uc-wrap">
          <p className="uc-eyebrow">Compare</p>
          <h1>
            Every account watched,
            <br />
            <em>without the enterprise price tag.</em>
          </h1>
          <p className="uc-lede">
            Most CS platforms hide their price, skip the free trial and take months to set up. Muster publishes its
            price, gives you a month free and sends your first risk brief within 48 hours.
          </p>
          <div className="uc-ctas">
            <Link href="/free-trial" className="uc-btn">
              Start free trial
            </Link>
            <a href={BOOK_DEMO_URL} target="_blank" rel="noopener noreferrer" className="uc-link">
              Book a demo <ArrowRight size={15} />
            </a>
          </div>
        </div>
      </section>

      {/* Muster at a glance */}
      <section className="cp-facts-sec">
        <div className="uc-wrap">
          <div className="cp-facts">
            {FACTS.map((f) => (
              <div key={f.big} className="cp-fact">
                <strong>{f.big}</strong>
                <p>{f.small}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The comparisons */}
      <section className="uc-sec">
        <div className="uc-wrap">
          <header className="uc-center">
            <p className="uc-eyebrow">Side by side</p>
            <h2>
              Pick a tool to <em>compare.</em>
            </h2>
            <p className="uc-lede">
              Every claim about another tool comes from its own website, with the date we checked.
            </p>
          </header>
          <div className="cp-grid">
            {COMPETITORS.map((c) => (
              <Link key={c.slug} href={`/compare/${c.slug}`} className="cp-card">
                <div className="cp-card-vs">
                  <MusterBadge size={44} />
                  <span className="cp-card-vs-word">vs</span>
                  <Mono name={c.name} size={44} />
                  <span className="cp-card-name">{c.name}</span>
                </div>
                <h3>{c.h1}</h3>
                <ul>
                  {c.reasons.map((r) => (
                    <li key={r.title}>
                      <Check size={14} /> {r.title}
                    </li>
                  ))}
                </ul>
                <span className="cp-card-go">
                  Muster vs {c.name} <ArrowRight size={14} />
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
