import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Check } from "lucide-react";
import { USE_CASES } from "@/data/use-cases";
import { FlagCard, lookFor } from "@/components/marketing/use-cases/UseCaseParts";
import FreeMonth from "@/components/marketing/muster-home/FreeMonth";
import { BOOK_DEMO_URL } from "@/lib/booking";

export const metadata: Metadata = {
  title: { absolute: "Use Cases: Churn, Renewals and Expansion | Muster AI" },
  description:
    "How Muster helps CS teams with renewal risk, renewal forecasts, champion loss, usage drops, stalled onboarding, failed payments and expansion. One assistant, every account watched.",
  alternates: { canonical: "/use-cases" },
};

export default function UseCasesIndex() {
  return (
    <main className="uc">
      <section className="uc-hero uc-hero-center">
        <div className="uc-wrap">
          <p className="uc-eyebrow">Use cases</p>
          <h1>
            Every warning sign,
            <br />
            <em>on every account.</em>
          </h1>
          <p className="uc-lede">
            Revenue rarely slips in one moment. It goes through a quiet champion, a usage drop or a failed card. Here
            is how Muster catches each one and drafts the save for your CSM to approve.
          </p>
          <div className="uc-ctas">
            <Link href="/free-trial" className="uc-btn">
              Start free trial
            </Link>
            <a href={BOOK_DEMO_URL} target="_blank" rel="noopener noreferrer" className="uc-link">
              Book a demo <ArrowRight size={15} />
            </a>
          </div>
          <nav className="uc-jump" aria-label="Jump to a use case">
            {USE_CASES.map((u) => (
              <a key={u.slug} href={`#${u.slug}`}>
                <span className="uc-jump-dot" style={{ background: lookFor(u.slug).ink }} />
                {u.name}
              </a>
            ))}
          </nav>
        </div>
      </section>

      <div className="uc-stories">
        {USE_CASES.map((u, i) => {
          const look = lookFor(u.slug);
          return (
            <section key={u.slug} id={u.slug} className={`uc-story${i % 2 ? " is-flip" : ""}`}>
              <div className="uc-wrap uc-story-grid">
                <div className="uc-story-copy">
                  <p className="uc-num">0{i + 1}</p>
                  <h2>{u.name}</h2>
                  <p className="uc-story-short">{look.short}</p>
                  <ul className="uc-checks">
                    {u.watches.slice(0, 3).map((w) => (
                      <li key={w}>
                        <Check size={15} style={{ color: look.ink }} />
                        {w}
                      </li>
                    ))}
                  </ul>
                  <Link href={`/use-cases/${u.slug}`} className="uc-link">
                    See how it works <ArrowRight size={15} />
                  </Link>
                </div>
                <Link
                  href={`/use-cases/${u.slug}`}
                  className="uc-stage"
                  style={{ background: look.tone }}
                  aria-label={`${u.name}: see how it works`}
                >
                  <FlagCard u={u} />
                </Link>
              </div>
            </section>
          );
        })}
      </div>

      <FreeMonth />
    </main>
  );
}
