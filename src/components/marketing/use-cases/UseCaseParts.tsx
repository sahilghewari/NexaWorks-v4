import { Check, Sparkles } from "lucide-react";
import type { UseCase } from "@/data/use-cases";
import "./use-cases.css";

/** Colour and a small, fictional example account per use case, for the product visuals. */
export const UC_LOOK: Record<
  string,
  { tone: string; ink: string; account: string; meta: string; status: string; draft: string; short: string }
> = {
  "renewal-risk": {
    tone: "#f9e2d6",
    ink: "#8a3d22",
    account: "Northgate Freight",
    meta: "$96K ARR · renews in 64 days",
    status: "At risk",
    draft: "Renewal brief and outreach ready",
    short: "Spot renewals slipping months early and draft the save.",
  },
  "renewal-forecast": {
    tone: "#e7e0fa",
    ink: "#3f2fa8",
    account: "Q1 renewals",
    meta: "$1.24M up for renewal · 31 accounts",
    status: "Forecast",
    draft: "Forecast summary for your CRO",
    short: "Know which renewals will close, with the reasons why.",
  },
  "champion-gone-quiet": {
    tone: "#f8dfe8",
    ink: "#8f2f57",
    account: "Brightwell Logistics",
    meta: "$58K ARR · champion left 6 days ago",
    status: "Champion lost",
    draft: "Intro email to the new VP Operations",
    short: "Catch a champion leaving and meet the new owner fast.",
  },
  "declining-usage": {
    tone: "#dde9f8",
    ink: "#24538a",
    account: "Halden Health",
    meta: "$41K ARR · weekly users down 38%",
    status: "Usage drop",
    draft: "Adoption check-in with a training offer",
    short: "See usage drops by team and feature before the score moves.",
  },
  "onboarding-stalled": {
    tone: "#dcefe4",
    ink: "#2f6e51",
    account: "Aspenwood Labs",
    meta: "Signed 21 days ago · 2 of 6 steps done",
    status: "Stalled",
    draft: "Nudge with the next onboarding step",
    short: "Find new accounts that stopped moving and get them going.",
  },
  "failed-payments": {
    tone: "#f8ecd2",
    ink: "#7f5a12",
    account: "Copperleaf Studio",
    meta: "$2,400 invoice · 2 failed charges",
    status: "Payment failed",
    draft: "Friendly card update reminder",
    short: "Turn failed charges into a friendly nudge before access is cut.",
  },
  "expansion-signals": {
    tone: "#d9f0ee",
    ink: "#1f6b66",
    account: "Lumen Retail",
    meta: "$72K ARR · 94% of seats in use",
    status: "Ready to grow",
    draft: "Expansion note for the account owner",
    short: "Spot accounts ready to grow and the right moment to ask.",
  },
};

export const lookFor = (slug: string) => UC_LOOK[slug] ?? UC_LOOK["renewal-risk"];

/** A calm product card: the flag Muster raises for this use case, its reasons and the waiting draft. */
export function FlagCard({ u, compact = false }: { u: UseCase; compact?: boolean }) {
  const look = lookFor(u.slug);
  const reasons = u.signals.slice(0, compact ? 2 : 3);
  return (
    <div className={`uc-flag${compact ? " is-compact" : ""}`} aria-hidden="true">
      <div className="uc-flag-head">
        <span className="uc-flag-avatar" style={{ background: look.tone, color: look.ink }}>
          {look.account[0]}
        </span>
        <span className="uc-flag-name">
          <strong>{look.account}</strong>
          <small>{look.meta}</small>
        </span>
        <span className="uc-flag-status" style={{ background: look.tone, color: look.ink }}>
          {look.status}
        </span>
      </div>
      <p className="uc-flag-label">Why Muster flagged it</p>
      {reasons.map((r) => (
        <div key={r.href} className="uc-flag-reason">
          <span className="uc-flag-dot" style={{ background: look.ink }} />
          {r.label}
        </div>
      ))}
      <div className="uc-flag-draft">
        <Sparkles size={13} />
        <span>
          {look.draft}
          <small>{u.agents[0]} · waiting for your approval</small>
        </span>
        <span className="uc-flag-approve">
          <Check size={12} /> Approve
        </span>
      </div>
    </div>
  );
}
