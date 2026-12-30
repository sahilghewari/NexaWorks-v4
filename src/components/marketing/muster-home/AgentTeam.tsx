"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import Dot, { Walkers, type Who } from "@/components/dots/Dot";
import "./agent-team.css";

/**
 * "Meet your AI team": one sample account (Brightwell, same as the hero and tour) passed from agent to
 * agent. Each job matches what that agent does in the product. Renewal Manager is a Pro agent.
 */
const AGENTS: { id: Who; name: string; job: string; plan?: string; tone: string; card: ReactNode }[] = [
  {
    id: "watcher",
    name: "Watcher",
    job: "Reads new emails, tickets, notes and calls, and marks the lines that matter.",
    tone: "#c6b4ff",
    card: (
      <>
        <p className="ag-from">Email from Maya, Brightwell Logistics</p>
        <p className="ag-letter">
          Thanks for the help this week. <mark>Friday is my last day here.</mark> <mark>Daniel Reyes is taking over the rollout,</mark>{" "}
          so please copy him from now on.
        </p>
        <ul className="ag-found">
          <li>Champion is leaving</li>
          <li>New owner: Daniel Reyes</li>
        </ul>
      </>
    ),
  },
  {
    id: "health",
    name: "Health Analyst",
    job: "Explains in plain words why a score moved, with the proof behind each reason.",
    tone: "#ffc0ab",
    card: (
      <>
        <p className="ag-from">Brightwell Logistics, health this week</p>
        <p className="ag-score">
          72 <ArrowRight size={26} /> <b>41</b>
        </p>
        <ul className="ag-rows">
          <li>
            Usage down 38% <small>Product</small>
          </li>
          <li>
            Champion left <small>Email</small>
          </li>
          <li>
            9 tickets in 14 days <small>Support</small>
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "champion",
    name: "Champion Guard",
    job: "Finds the next best person to reach when your champion leaves, and drafts the hello.",
    tone: "#a3e4c3",
    card: (
      <>
        <p className="ag-from">Draft to Daniel Reyes, VP Operations</p>
        <p className="ag-letter">
          Hi Daniel, Maya mentioned you are taking over the rollout. Could we take 15 minutes this week so nothing slips
          while you settle in?
        </p>
        <p className="ag-approve">
          <span>
            <Check size={14} /> Approve
          </span>
          <span>Edit</span>
        </p>
      </>
    ),
  },
  {
    id: "support",
    name: "Support Risk Agent",
    job: "Spots the ticket that could cost you the renewal, and drafts the reply.",
    tone: "#ffdb8f",
    card: (
      <>
        <p className="ag-from">Ticket from Brightwell, open 6 days</p>
        <p className="ag-letter">
          The export <mark>failed again before our board meeting.</mark> This is the third time.
        </p>
        <ul className="ag-rows">
          <li>
            Why it matters <small>Third repeat, renewal in 38 days</small>
          </li>
          <li>
            Reply <small>Drafted, waiting for your approval</small>
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "promise",
    name: "Promise Keeper",
    job: "Remembers what your team promised, and chases it inside your team when it runs late.",
    tone: "#aecdff",
    card: (
      <>
        <p className="ag-from">Promised on the 4 December call</p>
        <p className="ag-letter">&ldquo;We&rsquo;ll send you the single sign-on guide by Friday.&rdquo;</p>
        <ul className="ag-rows">
          <li>
            Status <small className="is-late">3 days late</small>
          </li>
          <li>
            Task for Leo <small>Send the guide today</small>
          </li>
          <li>
            Customer contacted <small>No, this stays in your team</small>
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "renewal",
    name: "Renewal Manager",
    job: "Writes the renewal plan, the talk track and the first email before the window opens.",
    plan: "Pro plan",
    tone: "#ffb3d0",
    card: (
      <>
        <p className="ag-from">Brightwell Logistics, $186K, renews in 38 days</p>
        <ol className="ag-plan">
          <li>Meet Daniel and agree what a good year looks like</li>
          <li>Close the export ticket and show the fix</li>
          <li>Bring usage back with the dispatch team</li>
          <li>Send the renewal note for your approval</li>
        </ol>
      </>
    ),
  },
];

export default function AgentTeam() {
  const [open, setOpen] = useState(AGENTS[0].id);
  return (
    <section className="ag t-violet" id="agents" aria-labelledby="agents-title">
      <div className="ag-wrap">
        <header>
          <h2 id="agents-title">
            Meet your <em>AI team.</em>
          </h2>
          <p>
            Each agent has one job. Here is how they handle a single account, from the first warning to the renewal plan.
          </p>
        </header>

        <ul className="ag-list">
          {AGENTS.map((a) => {
            const isOpen = a.id === open;
            return (
              <li key={a.id} className={isOpen ? "is-open" : ""}>
                <h3>
                  <button type="button" aria-expanded={isOpen} aria-controls={`ag-${a.id}`} onClick={() => setOpen(a.id)}>
                    <span className="ag-dot" data-dots>
                      <Dot who={a.id} />
                    </span>
                    <span className="ag-name">{a.name}</span>
                    {a.plan && <small>{a.plan}</small>}
                  </button>
                </h3>
                <div id={`ag-${a.id}`} hidden={!isOpen}>
                  <p className="ag-job">{a.job}</p>
                  <div className="ag-stage" style={{ background: a.tone }}>
                    <div className="ag-card">
                      <span className="ag-star" data-dots>
                        <Dot who={a.id} />
                      </span>
                      {a.card}
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        <p className="ag-foot">
          Five agents come with every plan, and Pro has 13. They write drafts, and your CSM approves by default.{" "}
          <Link href="/pricing">
            Compare plans <ArrowRight size={15} />
          </Link>
        </p>
      </div>
      <Walkers
        crew={[
          { who: "support", from: 6, to: 30, every: 32, delay: 6 },
          { who: "health", from: 62, to: 90, every: 36, delay: 16 },
        ]}
      />
    </section>
  );
}

/* ---------- the published benchmark, one dot per account ---------- */

const DOTS = [
  { key: "caught", n: 22, label: "Churned, and we warned 30 days before" },
  { key: "missed", n: 8, label: "Churned, and we missed it" },
  { key: "false", n: 2, label: "False alarm" },
  { key: "quiet", n: 95, label: "Stayed, and we stayed quiet" },
] as const;

export function Proof({ href }: { href: string }) {
  return (
    <section className="pf" aria-labelledby="proof-title">
      <div className="pf-wrap">
        <div>
          <h2 id="proof-title">
            We tested it, and we show <em>the misses too.</em>
          </h2>
          <p>
            We ran Muster on 127 test accounts, using only what was known 30 days before each renewal. It flagged 22 of the
            30 that churned.
          </p>
          <p className="pf-limit">
            These were test accounts, not live customers. We measured warnings, not revenue saved.
          </p>
          <a href={href}>
            Read how we tested <ArrowRight size={15} />
          </a>
        </div>
        <figure>
          <div className="pf-dots" aria-hidden="true">
            {DOTS.flatMap((d) => Array.from({ length: d.n }, (_, i) => <i key={`${d.key}${i}`} className={`is-${d.key}`} />))}
          </div>
          <figcaption>
            <ul>
              {DOTS.map((d) => (
                <li key={d.key}>
                  <i className={`is-${d.key}`} aria-hidden="true" />
                  <b>{d.n}</b> {d.label}
                </li>
              ))}
            </ul>
          </figcaption>
        </figure>
      </div>
      <Walkers crew={[{ who: "promise", from: 5, to: 38, every: 36, delay: 5 }]} />
    </section>
  );
}

/* ---------- getting started ---------- */

const START: { who: Who; when: string; what: string; how: string }[] = [
  { who: "watcher", when: "Day one", what: "Connect your tools", how: "Your CRM, support desk and billing. Or upload a spreadsheet." },
  { who: "health", when: "Within 48 hours", what: "Get your first risk brief", how: "The accounts to worry about, with the reasons." },
  { who: "promise", when: "From then on", what: "Approve and get on with it", how: "New risks come with a draft. Your CSM edits, approves or skips." },
];
const NOT_NEEDED = ["No card to start", "No setup fee", "No admin to hire"];

export function GetStarted() {
  return (
    <section className="gs" aria-labelledby="start-title">
      <div className="gs-wrap">
        <h2 id="start-title">
          Your first risk brief <em>in 48 hours.</em>
        </h2>
        <ol>
          {START.map((s) => (
            <li key={s.what}>
              <span className="gs-dot" data-dots>
                <Dot who={s.who} />
              </span>
              <span className="gs-when">{s.when}</span>
              <h3>{s.what}</h3>
              <p>{s.how}</p>
            </li>
          ))}
        </ol>
        <div className="gs-price">
          <p>
            <strong>Free for a month, then from $49 a month.</strong>
            <Link href="/pricing">
              See pricing <ArrowRight size={15} />
            </Link>
          </p>
          <ul>
            {NOT_NEEDED.map((n) => (
              <li key={n}>
                <Check size={14} aria-hidden="true" /> {n}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <Walkers crew={[{ who: "champion", from: 60, to: 90, every: 34, delay: 9 }]} />
    </section>
  );
}
