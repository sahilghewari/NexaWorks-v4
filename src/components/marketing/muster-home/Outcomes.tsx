"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from "react";
import { ArrowUp, Check, MousePointer2, Sparkles } from "lucide-react";
import Dot, { Walkers, type Who } from "@/components/dots/Dot";
import "./outcomes.css";

/**
 * Three outcomes under the hero: copy on one side, a small looping product demo on the other.
 * The agent dots act each demo out. Each demo is a list of timed steps. It plays only while on screen, and visitors who prefer
 * reduced motion see the finished frame. Sample data matches the product tour (Brightwell).
 */

/** Steps through `durations` (ms per step) in a loop while the element is on screen. */
function useSteps(durations: readonly number[]): [RefObject<HTMLDivElement | null>, number] {
  const ref = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const id = window.setTimeout(() => setStep(durations.length - 1), 0);
      return () => window.clearTimeout(id);
    }
    const io = new IntersectionObserver(([entry]) => setPlaying(entry.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, [durations]);

  useEffect(() => {
    if (!playing) return;
    const id = window.setTimeout(() => setStep((s) => (s + 1) % durations.length), durations[step]);
    return () => window.clearTimeout(id);
  }, [playing, step, durations]);

  return [ref, step];
}

const on = (show: boolean) => (show ? " is-in" : "");

/* ---------- 1. Ask Muster ---------- */

const QUESTION = "Which renewals are at risk?";
const SOURCES = ["CRM", "Billing", "Support", "Email"];
/** One dot per source: each jumps when its source has been checked. */
const READERS: Who[] = ["champion", "renewal", "support", "watcher"];
const AT_RISK = [
  { name: "Brightwell Logistics", why: "Champion left, usage down 38%", arr: "$186K" },
  { name: "Northgate Freight", why: "Renewal in 41 days, no owner reply", arr: "$142K" },
  { name: "Halden Retail", why: "Escalated ticket open 6 days", arr: "$44K" },
];
const ASK_STEPS = [700, 2100, 700, 450, 450, 450, 700, 700, 450, 450, 4600] as const;

function AskDemo() {
  const [ref, step] = useSteps(ASK_STEPS);
  return (
    <div ref={ref} className="oc-stage" role="img" aria-label="Sample: Muster answers which renewals are at risk, with three accounts and its sources">
      <div className="oc-card oc-ask" aria-hidden="true">
        <div className="oc-crew" data-dots>
          {READERS.map((who, i) => (
            <span key={who} className={step >= 3 + i ? "is-done" : step >= 2 ? "is-busy" : ""}>
              <Dot who={who} />
            </span>
          ))}
        </div>
        <p className="oc-bar">
          <Sparkles size={14} /> Ask Muster
        </p>
        <div className="oc-thread">
          <p className={`oc-q${on(step >= 2)}`}>{QUESTION}</p>
          <div className={`oc-sources${on(step >= 2)}`}>
            <span>Checked</span>
            {SOURCES.map((s, i) => (
              <i key={s} className={step >= 3 + i ? "is-done" : ""}>
                <Check size={11} /> {s}
              </i>
            ))}
          </div>
          <p className={`oc-a${on(step >= 7)}`}>3 renewals worth $372K need you before March.</p>
          <ul>
            {AT_RISK.map((r, i) => (
              <li key={r.name} className={on(step >= 8 + i).trim()}>
                <span>
                  <strong>{r.name}</strong>
                  <small>{r.why}</small>
                </span>
                <b>{r.arr}</b>
              </li>
            ))}
          </ul>
        </div>
        <div className="oc-input">
          <span className={step === 1 ? "is-typing" : ""}>{step === 1 ? QUESTION : "Ask about any account"}</span>
          <i>
            <ArrowUp size={14} />
          </i>
        </div>
      </div>
    </div>
  );
}

/* ---------- 2. Long tail ---------- */

const TAIL = [
  { name: "Fernway Studio", note: "Usage steady", tag: "Healthy" },
  { name: "Oakline Health", note: "Invoice paid", tag: "Healthy" },
  { name: "Pinecrest Labs", note: "No login in 21 days", tag: "Needs approval" },
  { name: "Harbor & Finch", note: "Ticket closed", tag: "Healthy" },
  { name: "Lumen Supply", note: "New admin added", tag: "Healthy" },
  { name: "Tideway Travel", note: "Usage steady", tag: "Healthy" },
];
const FLAGGED = 2;
const TAIL_STEPS = [900, 500, 500, 900, 500, 500, 1100, 1000, 700, 4200] as const;

function TailDemo() {
  const [ref, step] = useSteps(TAIL_STEPS);
  const approved = step >= 9;
  return (
    <div ref={ref} className="oc-stage" role="img" aria-label="Sample: Muster checks six small accounts, flags one and drafts a check-in that the CSM approves">
      <div className="oc-card oc-tail" aria-hidden="true">
        <span
          className="oc-runner"
          data-dots
          style={{ "--row": step >= 7 ? FLAGGED : Math.min(step, TAIL.length - 1) } as CSSProperties}
        >
          <Dot who={step >= 7 ? "champion" : "health"} key={step >= 7 ? "c" : "h"} className={step === 7 || step === 9 ? "is-jump" : ""} />
        </span>
        <p className="oc-bar">
          Long tail accounts <span>{Math.min(step, TAIL.length)} of 6 checked</span>
        </p>
        <ul>
          {TAIL.map((t, i) => {
            const done = step > i;
            const flagged = i === FLAGGED;
            return (
              <li key={t.name} className={`${done ? "is-done" : ""}${flagged && done && !approved ? " is-flagged" : ""}`}>
                <strong>{t.name}</strong>
                <small>{done ? t.note : "Checking"}</small>
                <em className={flagged && done ? (approved ? "is-ok" : "is-warn") : ""}>
                  {done ? (flagged && approved ? "Approved" : t.tag) : ""}
                </em>
              </li>
            );
          })}
        </ul>
        <div className={`oc-draft${on(step >= 7)}`}>
          <span>
            <small>Draft to Priya, Pinecrest Labs</small>
            <strong>Can I help you get the team set up?</strong>
          </span>
          <b className={approved ? "is-ok" : step === 8 ? "is-press" : ""}>
            <Check size={13} /> {approved ? "Approved" : "Approve"}
          </b>
          <MousePointer2 className={`oc-cursor${on(step === 8 || step === 9)}`} size={20} />
        </div>
      </div>
    </div>
  );
}

/* ---------- 3. Renewal ---------- */

const SAVE = [
  { when: "Day 1", title: "Risk found", note: "Champion left, usage down 38%", tone: "risk" },
  { when: "Day 1", title: "Save plan drafted", note: "Email to the new owner, plus a call plan", tone: "" },
  { when: "Day 2", title: "CSM approved", note: "Leo edited one line and sent it", tone: "" },
  { when: "Day 5", title: "Renewal call booked", note: "One-page brief ready", tone: "ok" },
];
/** Who handles each step of the save. */
const GUIDES: Who[] = ["health", "champion", "promise", "renewal"];
const SAVE_STEPS = [900, 1500, 1500, 1500, 1500, 4000] as const;

function RenewalDemo() {
  const [ref, step] = useSteps(SAVE_STEPS);
  const back = step >= 5;
  return (
    <div ref={ref} className="oc-stage" role="img" aria-label="Sample: a renewal at risk moves from risk found to a booked renewal call in five days">
      <div className="oc-card oc-save" aria-hidden="true">
        <span className="oc-guide" data-dots style={{ "--row": Math.max(0, Math.min(step, SAVE.length) - 1) } as CSSProperties}>
          <Dot who={GUIDES[Math.max(0, Math.min(step, SAVE.length) - 1)]} key={step} className={step === 5 ? "is-jump" : ""} />
        </span>
        <div className="oc-save-head">
          <span>
            <strong>Brightwell Logistics</strong>
            <small>Renews in 38 days</small>
          </span>
          <span className="oc-arr">
            <strong>$186K</strong>
            <em className={back ? "is-ok" : "is-risk"}>{back ? "Back on track" : "At risk"}</em>
          </span>
        </div>
        <ol style={{ "--p": Math.max(0, Math.min(step, SAVE.length) - 1) / (SAVE.length - 1) } as CSSProperties}>
          {SAVE.map((s, i) => (
            <li key={s.title} className={`${step > i ? "is-in" : ""} ${s.tone ? `is-${s.tone}` : ""}`}>
              <i>{s.tone === "risk" ? "!" : <Check size={12} />}</i>
              <span>
                <strong>{s.title}</strong>
                <small>{s.note}</small>
              </span>
              <time>{s.when}</time>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

/* ---------- section ---------- */

const ROWS: { id: string; title: ReactNode; body: string; points: string[]; Demo: () => ReactNode }[] = [
  {
    id: "know",
    title: (
      <>
        Know what changed in every account, <em>and why.</em>
      </>
    ),
    body: "Muster joins your CRM, billing, support and email into one view per account.",
    points: [
      "Ask any question and see the sources behind the answer",
      "Catch the risks a green health score hides",
      "Start each day with accounts ranked by money and urgency",
    ],
    Demo: AskDemo,
  },
  {
    id: "cover",
    title: (
      <>
        Cover the accounts <em>nobody has time for.</em>
      </>
    ),
    body: "Muster checks your long tail for you and drafts the follow-up when something slips. By default, your CSM reviews each draft before it goes out.",
    points: [],
    Demo: TailDemo,
  },
  {
    id: "protect",
    title: (
      <>
        Protect NRR <em>without adding headcount.</em>
      </>
    ),
    body: "Your CSMs spend their time on the save, not on finding the problem.",
    points: [
      "Warnings while a renewal can still be saved",
      "Save emails and next steps already drafted",
      "Renewal briefs and pre-call prep on Pro",
    ],
    Demo: RenewalDemo,
  },
];

export default function Outcomes() {
  return (
    <section id="product" className="oc" aria-label="What your team gets">
      <div className="oc-wrap">
        {ROWS.map(({ id, title, body, points, Demo }) => (
          <div key={id} className="oc-row">
            <div className="oc-copy">
              <h2>{title}</h2>
              <p>{body}</p>
              {points.length > 0 && (
                <ul>
                  {points.map((p) => (
                    <li key={p}>
                      <Check size={16} aria-hidden="true" /> {p}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <Demo />
          </div>
        ))}
      </div>
      <Walkers
        crew={[
          { who: "watcher", from: 4, to: 26, every: 30, delay: 4 },
          { who: "champion", from: 40, to: 60, every: 34, delay: 12 },
          { who: "renewal", from: 72, to: 92, every: 28, delay: 20 },
        ]}
      />
    </section>
  );
}
