import Link from "next/link";
import { ArrowRight, Check, Sparkles } from "lucide-react";
import Dot from "@/components/dots/Dot";
import { CONNECTORS } from "./connector-logos";
import { USE_CASES } from "@/data/use-cases";
import "./home-sections.css";

/*
 * Homepage sections between the hero and the FAQ. Layout follows steep.app (one idea per
 * section, big headline, one calm visual); content follows what makes CS buyers trust a tool
 * (name the pain, show the loop, say what the AI will never do, show the use cases).
 */

/* ---------- 1. Logo strip under the hero ---------- */

export function LogoStrip() {
  const logos = CONNECTORS.filter((c) => c.path);
  return (
    <section className="hs-strip" aria-label="Integrations">
      <p>Built around the tools your team already uses</p>
      <div className="hs-strip-track-wrap">
        <div className="hs-strip-track">
          {[...logos, ...logos].map((c, i) => (
            <span key={`${c.name}-${i}`} className="hs-strip-logo" title={c.name} aria-hidden={i >= logos.length}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d={c.path!} />
              </svg>
              {c.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- 3. How it works ---------- */

export function HowItWorks() {
  return (
    <section className="hs hs-how" id="how" aria-labelledby="how-title">
      <div className="hs-wrap">
        <header className="hs-center">
          <p className="hs-eyebrow">How it works</p>
          <h2 id="how-title">
            Watch. Draft. <em>Approve.</em>
          </h2>
          <p className="hs-lede">Muster does the watching and the writing. Your team makes the call.</p>
        </header>

        <ol className="hs-steps">
          <li className="hs-step">
            <div className="hs-visual">
              <p className="hs-mini-label">Brightwell Logistics · what changed</p>
              {[
                ["Usage down 38%", "Product"],
                ["Champion left the company", "CRM"],
                ["9 tickets in 14 days", "Support"],
              ].map(([t, src]) => (
                <div key={t} className="hs-signal">
                  <span className="hs-dot" />
                  <span>{t}</span>
                  <small>{src}</small>
                </div>
              ))}
            </div>
            <p className="hs-num">01</p>
            <h3>Watch every account</h3>
            <p>Muster reads your CRM, billing, support, email and calls, and flags what changed, with the evidence.</p>
          </li>

          <li className="hs-step">
            <div className="hs-visual">
              <p className="hs-mini-label"><span className="tiny-dot" data-dots><Dot who="champion" /></span> Champion Guard · draft ready</p>
              <strong>Quick hello after Maya&apos;s move</strong>
              <small className="hs-to">To Daniel Reyes, VP Operations</small>
              <span className="hs-line" />
              <span className="hs-line" />
              <span className="hs-line is-short" />
              <p className="hs-why">
                <Sparkles size={12} /> Why now: champion left, renewal in 52 days
              </p>
            </div>
            <p className="hs-num">02</p>
            <h3>Draft the save</h3>
            <p>When an account slips, Muster explains why and drafts the next step: an email, a call plan or a task.</p>
          </li>

          <li className="hs-step">
            <div className="hs-visual hs-visual-approve">
              <div className="hs-approve-row">
                <span className="hs-btn is-primary">
                  <Check size={13} /> Approve
                </span>
                <span className="hs-btn">Edit</span>
              </div>
              <div className="hs-sent">
                <Check size={14} />
                <span>
                  Sent by Leo
                  <small>Brightwell Logistics · 9:42 am</small>
                </span>
              </div>
            </div>
            <p className="hs-num">03</p>
            <h3>Your CSM approves</h3>
            <p>Your CSM reads it, edits if needed, and says yes. This is the default workflow.</p>
          </li>
        </ol>
      </div>
    </section>
  );
}

/* ---------- 5. Use cases ---------- */

const BLURB: Record<string, string> = {
  "renewal-risk": "Spot renewals slipping months early and draft the save.",
  "renewal-forecast": "Know which renewals will close, with the reasons why.",
  "champion-gone-quiet": "Catch a champion leaving and meet the new owner fast.",
  "declining-usage": "See usage drops by team and feature before they show in the score.",
  "onboarding-stalled": "Find new accounts that stopped moving and get them back on track.",
  "failed-payments": "Turn failed charges into a friendly nudge before access is cut.",
  "expansion-signals": "Spot accounts ready to grow and the right moment to ask.",
};

export function UseCasesStrip() {
  return (
    <section className="hs hs-uses" aria-labelledby="uses-title">
      <div className="hs-wrap">
        <header className="hs-row-head">
          <div>
            <p className="hs-eyebrow">Use cases</p>
            <h2 id="uses-title">
              Built for the moments <em>that cost renewals.</em>
            </h2>
          </div>
          <Link href="/use-cases" className="hs-all">
            All use cases <ArrowRight size={15} />
          </Link>
        </header>
        <div className="hs-use-grid">
          {USE_CASES.map((u) => (
            <Link key={u.slug} href={`/use-cases/${u.slug}`} className="hs-use">
              <h3>{u.name}</h3>
              <p>{BLURB[u.slug] ?? ""}</p>
              <span className="hs-use-go">
                Read more <ArrowRight size={14} />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
