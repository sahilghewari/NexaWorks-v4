"use client";

import Link from "next/link";
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import {
  ArrowUp,
  ArrowUpRight,
  Bot,
  Building2,
  CalendarCheck,
  Check,
  CheckSquare,
  CircleDollarSign,
  FileCheck,
  HeartPulse,
  Home,
  RefreshCw,
  Search,
  Sparkles,
  TriangleAlert,
  UserMinus,
} from "lucide-react";
import SoftAurora from "./SoftAurora";
import Backers from "./Backers";
import { MusterMark } from "@/components/brand/MusterMark";
import { BOOK_DEMO_LINK } from "@/lib/booking";
import "./assemble-hero.css";

/**
 * Scroll-assembled hero, built the way steep.app's works:
 *  1. Start: headline in the middle, four solid product cards parked at the edges of the screen.
 *  2. Scroll: the headline fades back, the full Muster app rises from below and grows to size,
 *     and each card slides into its exact slot in that app.
 *  3. Keep scrolling: the question in the Ask bar is answered. The dashboard cross-fades into
 *     Muster's answer while the app frame stays put.
 * The stage is sticky for the section's height; scroll progress drives everything through CSS
 * variables. Under 900px wide, or with reduced motion, cards are shown stacked with no effect.
 */

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
const ease = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

/** Progress marks (0 to 1 of the sticky scroll). */
const ASSEMBLED = 0.42;
const SWAP_FROM = 0.56;
const SWAP_LEN = 0.18;
const TYPE_FROM = 0.1;
const TYPE_LEN = 0.38;

function useAssembly(sectionRef: React.RefObject<HTMLElement | null>) {
  const [isStatic, setStatic] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const stage = section.querySelector<HTMLElement>(".ah-stage")!;
    const frame = section.querySelector<HTMLElement>(".ah-frame")!;
    const cards = Array.from(
      section.querySelectorAll<HTMLElement>("[data-card]"),
    );
    const typed = section.querySelector<HTMLElement>(".ah-typed")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const narrow = window.matchMedia("(max-width: 899px)");
    let raf = 0;
    let shown = -1;

    // Where each card starts: its centre as a fraction of the stage, turned into a pixel offset
    // from the card's final slot. Measured on load and on resize.
    const measure = () => {
      const w = stage.clientWidth;
      const h = stage.clientHeight;
      for (const c of cards) {
        const cx = frame.offsetLeft + c.offsetLeft + c.offsetWidth / 2;
        const cy = frame.offsetTop + c.offsetTop + c.offsetHeight / 2;
        c.style.setProperty(
          "--dx",
          `${(Number(c.dataset.fx) * w - cx).toFixed(1)}px`,
        );
        c.style.setProperty(
          "--dy",
          `${(Number(c.dataset.fy) * h - cy).toFixed(1)}px`,
        );
      }
    };

    const apply = (p: number) => {
      const app = ease(clamp01(p / ASSEMBLED));
      const copy = clamp01(1 - p / 0.22);
      const swap = ease(clamp01((p - SWAP_FROM) / SWAP_LEN));
      section.style.setProperty("--app", app.toFixed(4));
      section.style.setProperty("--copy", copy.toFixed(4));
      section.style.setProperty("--swap", swap.toFixed(4));
      // Dashboard leaves first, then the answer arrives, so the two never overlap.
      section.style.setProperty("--out", clamp01(swap * 2).toFixed(4));
      section.style.setProperty("--in", clamp01(swap * 2 - 1).toFixed(4));
      section.dataset.copyGone = copy < 0.5 ? "true" : "false";
      // The question types itself in as you scroll: placeholder first, then letter by letter
      // while the cards fly in, finished just after the Ask bar lands.
      const n = Math.round(QUESTION.length * clamp01((p - TYPE_FROM) / TYPE_LEN));
      if (n !== shown) {
        shown = n;
        typed.textContent = QUESTION.slice(0, n);
        section.dataset.typing = n === 0 ? "empty" : n === QUESTION.length ? "done" : "on";
      }
      for (const c of cards) {
        const d = Number(c.dataset.delay ?? 0);
        c.style.setProperty(
          "--e",
          ease(clamp01((p - d) / (ASSEMBLED - d))).toFixed(4),
        );
      }
    };

    const update = () => {
      raf = 0;
      const rect = section.getBoundingClientRect();
      const travel = section.offsetHeight - window.innerHeight;
      apply(travel > 0 ? clamp01(-rect.top / travel) : 1);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    const onResize = () => {
      measure();
      onScroll();
    };

    const setup = () => {
      const off = reduce.matches || narrow.matches;
      setStatic(off);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      if (off) {
        apply(0.5);
        return;
      }
      measure();
      update();
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onResize);
    };

    setup();
    // Cards stay hidden until they are measured with the final fonts, then fade in at their
    // start spots, so they never flash in the wrong place or jump.
    let cancelled = false;
    const fontsReady = Promise.race([
      document.fonts?.ready ?? Promise.resolve(),
      new Promise((r) => setTimeout(r, 900)),
    ]);
    void fontsReady.then(() => {
      if (cancelled) return;
      if (!reduce.matches && !narrow.matches) onResize();
      requestAnimationFrame(() => {
        if (!cancelled) section.dataset.ready = "true";
      });
    });
    reduce.addEventListener("change", setup);
    narrow.addEventListener("change", setup);
    return () => {
      cancelled = true;
      reduce.removeEventListener("change", setup);
      narrow.removeEventListener("change", setup);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [sectionRef]);

  return isStatic;
}

/* ---------------- sample data (same accounts as the product tour) ---------------- */

const TODAY = [
  {
    name: "Brightwell Logistics",
    why: "Champion left · usage down 38%",
    arr: "$186K",
    tone: "risk",
  },
  {
    name: "Northgate Freight",
    why: "Renewal in 41 days · plan drafted",
    arr: "$142K",
    tone: "watch",
  },
  {
    name: "Halden Retail",
    why: "Escalated ticket open 6 days",
    arr: "$44K",
    tone: "watch",
  },
  {
    name: "Aspenwood Fitness",
    why: "Renews Dec 11 · all signals healthy",
    arr: "$201K",
    tone: "ok",
  },
] as const;

const RENEWALS = [
  { name: "Northgate Freight", date: "Jan 6", conf: "Medium", tone: "watch" },
  { name: "Brightwell Logistics", date: "Jan 17", conf: "Low", tone: "risk" },
  { name: "Copperleaf Studios", date: "Feb 22", conf: "High", tone: "ok" },
] as const;

const ANSWER = [
  {
    name: "Brightwell Logistics",
    date: "Jan 17",
    arr: "$186K",
    why: "Champion left, usage down 38%",
    next: "Draft ready",
    tone: "risk",
  },
  {
    name: "Northgate Freight",
    date: "Jan 6",
    arr: "$142K",
    why: "No exec contact in 41 days",
    next: "Plan drafted",
    tone: "watch",
  },
  {
    name: "Halden Retail",
    date: "Mar 10",
    arr: "$44K",
    why: "Escalated ticket open 6 days",
    next: "Ticket nudge",
    tone: "watch",
  },
] as const;

const STEPS = [
  {
    tag: "Draft ready",
    tone: "plain",
    title: "Approve the hello to Daniel Reyes",
    why: "New owner at Brightwell since Maya left",
  },
  {
    tag: "This week",
    tone: "watch",
    title: "Book an exec call with Northgate",
    why: "No exec contact in 41 days, renews Jan 6",
  },
  {
    tag: "Today",
    tone: "risk",
    title: "Chase Halden's open ticket",
    why: "Escalated 6 days ago, blocking exports",
  },
] as const;

const QUESTION = "Which renewals are at risk this quarter?";

/* ---------------- pieces ---------------- */

/** Splits a line into words that rise in one after another on load (CSS only, no JS). */
function Words({ text, from = 0 }: { text: string; from?: number }) {
  return (
    <>
      {text.split(" ").map((w, i) => (
        <span key={i}>
          <span className="ah-w" style={{ "--i": from + i } as CSSProperties}>
            {w}
          </span>
          {i < text.split(" ").length - 1 ? " " : ""}
        </span>
      ))}
    </>
  );
}

function Card({
  name,
  fx,
  fy,
  delay,
  children,
}: {
  name: string;
  fx: number;
  fy: number;
  delay: number;
  children: ReactNode;
}) {
  return (
    <div
      className={`ah-card ah-${name}`}
      data-card
      data-fx={fx}
      data-fy={fy}
      data-delay={delay}
    >
      {children}
    </div>
  );
}

function Dot({ tone }: { tone: "risk" | "watch" | "ok" }) {
  return <span className={`ah-dot is-${tone}`} />;
}

const NAV: [typeof Home, string, string?][] = [
  [Home, "Home"],
  [CalendarCheck, "Today"],
  [FileCheck, "Approvals", "2"],
  [CheckSquare, "Tasks"],
  [Building2, "Accounts"],
  [HeartPulse, "Health"],
  [RefreshCw, "Renewals"],
  [CircleDollarSign, "Revenue"],
  [Sparkles, "Ask Muster"],
  [Bot, "AI team"],
];

/** The full app, minus the four floating cards (they live in .ah-slots above it). */
function AppShell() {
  return (
    <div className="ah-app" aria-hidden="true">
      <aside className="ah-side">
        <div className="ah-brand">
          <MusterMark height={15} />
        </div>
        {NAV.map(([Icon, label, badge], i) => (
          <span
            key={label}
            className={`ah-nav${label === "Today" ? " is-on" : ""}${i === 4 || i === 8 ? " gap" : ""}`}
          >
            <Icon />
            {label}
            {badge && <b>{badge}</b>}
          </span>
        ))}
        <span className="ah-me">
          <span className="ah-av">LM</span> Leo Marsh
        </span>
      </aside>

      <header className="ah-top">
        <span className="ah-crumb">Today</span>
        <span className="ah-search">
          <Search /> Search accounts, people, notes
        </span>
      </header>

      {/* Dashboard: fades out when the answer arrives. */}
      <div className="ah-dash">
        <div className="ah-hello">
          <h3>Good morning, Leo</h3>
          <p>3 accounts need you today · $372K of ARR at risk this quarter</p>
        </div>

        <div className="ah-recent">
          <p className="ah-label">Recent questions</p>
          <span>Why did Brightwell&apos;s health drop?</span>
          <span>Who owns Northgate now?</span>
          <span>Draft a QBR for Copperleaf</span>
        </div>

        <section className="ah-panel ah-today">
          <p className="ah-label">Today · ranked by money and urgency</p>
          {TODAY.map((r) => (
            <div key={r.name} className="ah-row">
              <Dot tone={r.tone} />
              <span className="ah-row-main">
                <strong>{r.name}</strong>
                <small>{r.why}</small>
              </span>
              <span className="ah-num">{r.arr}</span>
            </div>
          ))}
        </section>

        <section className="ah-panel ah-renew">
          <p className="ah-label">Renewals · next 90 days</p>
          {RENEWALS.map((r) => (
            <div key={r.name} className="ah-row">
              <span className="ah-row-main">
                <strong>{r.name}</strong>
                <small>Renews {r.date}</small>
              </span>
              <span className={`ah-pill is-${r.tone}`}>{r.conf}</span>
            </div>
          ))}
        </section>

        <section className="ah-panel ah-champ">
          <p className="ah-label">Champion watch</p>
          <div className="ah-person">
            <span className="ah-av is-warm">MO</span>
            <span>
              <strong>Maya Ortiz left Brightwell</strong>
              <small>Spotted in CRM · Nov 12</small>
            </span>
          </div>
          <p className="ah-champ-note">
            2 new contacts found: Daniel Reyes (VP Ops) and Priya Shah (Ops
            lead).
          </p>
          <span className="ah-flag">
            <UserMinus /> Review contacts
          </span>
        </section>
      </div>

      {/* Answer: fades in after the question is sent. */}
      <div className="ah-answer">
        <div className="ah-q">{QUESTION}</div>
        <div className="ah-a">
          <span className="ah-ai">
            <Sparkles />
          </span>
          <div className="ah-a-body">
            <p className="ah-a-lead">
              <strong>3 renewals worth $372K need you before March.</strong>{" "}
              Brightwell is the most urgent: the champion left and usage fell
              38% in 17 days.
            </p>
            <div className="ah-table">
              <div className="ah-tr ah-th">
                <span>Account</span>
                <span>Renews</span>
                <span>ARR</span>
                <span>Why</span>
                <span>Next step</span>
              </div>
              {ANSWER.map((r) => (
                <div key={r.name} className="ah-tr">
                  <span>
                    <Dot tone={r.tone} /> <strong>{r.name}</strong>
                  </span>
                  <span>{r.date}</span>
                  <span className="ah-num">{r.arr}</span>
                  <span>{r.why}</span>
                  <span>
                    <span className="ah-pill is-plain">{r.next}</span>
                  </span>
                </div>
              ))}
            </div>
            <p className="ah-sources">
              Sources: CRM, billing, support tickets, product usage. Updated 6
              minutes ago.
            </p>
            <div className="ah-a-actions">
              <span className="ah-btn is-primary">
                <Check /> Review Brightwell draft
              </span>
              <span className="ah-btn">Open renewals</span>
            </div>
            <p className="ah-label ah-steps-label">Suggested next steps</p>
            <div className="ah-steps">
              {STEPS.map((st) => (
                <div key={st.title} className="ah-step">
                  <span className={`ah-pill is-${st.tone}`}>{st.tag}</span>
                  <strong>{st.title}</strong>
                  <small>{st.why}</small>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** The four cards that start at the screen edges and land in their slots. */
function Slots() {
  return (
    <div className="ah-slots" aria-hidden="true">
      <Card name="ask" fx={0.62} fy={0.8} delay={0.06}>
        <Sparkles className="ah-violet" />
        <span className="ah-ask-text">
          <span className="ah-typed" />
          <i className="ah-caret" />
          <span className="ah-ph">Ask anything about your accounts</span>
        </span>
        <span className="ah-send">
          <ArrowUp />
        </span>
      </Card>

      <Card name="health" fx={0.09} fy={0.42} delay={0.02}>
        <p className="ah-label">Health · Brightwell</p>
        <div className="ah-ring" style={{ "--v": 41 } as CSSProperties}>
          <strong>41</strong>
          <small>was 72</small>
        </div>
        <ul className="ah-reasons">
          <li>
            <TriangleAlert /> Usage down 38%
          </li>
          <li>
            <TriangleAlert /> Champion left
          </li>
          <li>
            <TriangleAlert /> 9 tickets in 14 days
          </li>
        </ul>
      </Card>

      <Card name="arr" fx={0.91} fy={0.4} delay={0}>
        <p className="ah-label">ARR at risk · 90 days</p>
        <strong className="ah-big">$372K</strong>
        <small>6 renewals · 2 drafts waiting</small>
        <div className="ah-bars">
          {[34, 52, 40, 76, 58, 88, 62].map((h, i) => (
            <span key={i} style={{ height: `${h}%` }} />
          ))}
        </div>
      </Card>

      <Card name="draft" fx={0.2} fy={0.86} delay={0.04}>
        <p className="ah-label">Draft ready · Champion Guard</p>
        <strong>Quick hello after Maya&apos;s move</strong>
        <small>To Daniel Reyes, VP Operations</small>
        <p className="ah-mail">
          Hi Daniel, Maya mentioned you are taking over the rollout. 15 minutes
          this week?
        </p>
        <div className="ah-actions">
          <span className="ah-btn is-primary">
            <Check /> Approve
          </span>
          <span className="ah-btn">Edit</span>
        </div>
        <span className="ah-cursor">
          <svg viewBox="0 0 14 14">
            <path d="M1 1l11 5-5 1.5L5.5 13z" />
          </svg>
          <span>Leo</span>
        </span>
      </Card>
    </div>
  );
}

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  // Hovering or focusing "Start free trial" speeds the aurora and its colour shift up.
  const [boost, setBoost] = useState(false);
  const isStatic = useAssembly(sectionRef);

  return (
    <section
      ref={sectionRef}
      data-typing="empty"
      className={`ah${isStatic ? " is-static" : ""}`}
      aria-labelledby="mh-hero-title"
    >
      <div className="ah-stage">
        <div className="mh-hero-glow" aria-hidden="true" />
        <SoftAurora
          className="ah-aurora"
          color1="#f0a58a"
          color2="#9b5fd4"
          spectrum={0.2}
          colorSpeed={boost ? 3.2 : 0.6}
          speed={boost ? 1.6 : 0.45}
          scale={1.4}
          brightness={0.85}
          bandHeight={0.27}
          bandSpread={0.95}
          mouseInfluence={0.2}
          clickPulse={false}
          opacity={0.9}
        />

        <div className="ah-copy">
          <div className="ah-rise" style={{ "--d": "0s" } as CSSProperties}>
            <Backers />
          </div>
          <h1 id="mh-hero-title">
            <Words text="Protect the revenue" />{" "}
            <em>
              <Words text="you already won." from={3} />
            </em>
          </h1>
          <p className="mh-hero-sub ah-rise" style={{ "--d": "0.75s" } as CSSProperties}>
            AI agents watch every account, spot the renewals slipping away and
            draft the save. Your CSMs approve, then get back to customers.
          </p>
          <div className="mh-hero-ctas ah-rise" style={{ "--d": "0.9s" } as CSSProperties}>
            <Link
              href="/free-trial"
              className="mh-btn mh-btn-light"
              onMouseEnter={() => setBoost(true)}
              onMouseLeave={() => setBoost(false)}
              onFocus={() => setBoost(true)}
              onBlur={() => setBoost(false)}
            >
              Start free trial
            </Link>
            <Link {...BOOK_DEMO_LINK} className="mh-btn mh-btn-outline">
              Book a 15-min call <ArrowUpRight size={16} />
            </Link>
          </div>
          <p className="mh-hero-note ah-rise" style={{ "--d": "1.02s" } as CSSProperties}>
            1 month free, no card needed. Then from $49 a month. Or{" "}
            <Link href="#tour">try the live demo</Link>.
          </p>
        </div>

        <div className="ah-frame">
          <AppShell />
          <Slots />
        </div>
      </div>
    </section>
  );
}
