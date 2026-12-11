"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import "./why-muster.css";

/**
 * "A new kind of retention platform": three cards under the hero. The active card grows,
 * takes its colour and shows its line; the other two stay small and quiet. Hover, focus or
 * tap picks the active card. The heading and cards fade up once when the section scrolls in.
 * Line drawings are original SVGs in one consistent stroke style.
 */

function DataArt() {
  return (
    <svg viewBox="0 0 260 220" className="wm-art" aria-hidden="true">
      {/* source card feeding the stack */}
      <path className="wm-dash" d="M172 78 C160 84 156 92 148 92" />
      <rect className="wm-fill" x="172" y="40" width="66" height="48" rx="8" />
      <path d="M184 54 H220 M184 64 H228 M184 74 H206" />
      {/* database stack */}
      <path className="wm-fill" d="M58 66 V156 A46 14 0 0 0 150 156 V66" />
      <ellipse className="wm-fill" cx="104" cy="66" rx="46" ry="14" />
      <path d="M58 96 A46 14 0 0 0 150 96 M58 126 A46 14 0 0 0 150 126" />
      <circle cx="72" cy="111" r="2.4" />
      <circle cx="72" cy="141" r="2.4" />
      <circle cx="72" cy="170" r="2.4" />
      {/* cable and plug */}
      <path d="M150 140 C176 140 176 176 200 176" />
      <rect className="wm-fill" x="200" y="164" width="28" height="24" rx="5" />
      <path d="M228 170 H238 M228 182 H238" />
      {/* spark */}
      <path className="wm-fill" d="M34 34 Q36 44 46 46 Q36 48 34 58 Q32 48 22 46 Q32 44 34 34Z" />
    </svg>
  );
}

function AgentsArt() {
  return (
    <svg viewBox="0 0 260 220" className="wm-art" aria-hidden="true">
      {/* orbit with agents */}
      <ellipse className="wm-dash" cx="130" cy="118" rx="112" ry="42" transform="rotate(-12 130 118)" />
      <circle className="wm-fill" cx="26" cy="140" r="8" />
      <circle className="wm-fill" cx="232" cy="88" r="8" />
      <circle className="wm-fill" cx="196" cy="168" r="6" />
      {/* robot */}
      <path className="wm-fill" d="M106 142 L100 184 H160 L154 142" />
      <circle cx="130" cy="163" r="6" />
      <rect className="wm-fill" x="82" y="96" width="9" height="24" rx="3" />
      <rect className="wm-fill" x="169" y="96" width="9" height="24" rx="3" />
      <rect className="wm-fill" x="90" y="74" width="80" height="68" rx="18" />
      <path d="M130 74 V56" />
      <circle className="wm-fill" cx="130" cy="51" r="5" />
      <circle cx="114" cy="104" r="6" />
      <circle cx="146" cy="104" r="6" />
      <path d="M116 124 Q130 132 144 124" />
      {/* sparks */}
      <path className="wm-fill" d="M214 22 Q216 34 228 36 Q216 38 214 50 Q212 38 200 36 Q212 34 214 22Z" />
      <path className="wm-fill" d="M44 58 Q45 65 52 66 Q45 67 44 74 Q43 67 36 66 Q43 65 44 58Z" />
    </svg>
  );
}

function ApproveArt() {
  return (
    <svg viewBox="0 0 260 220" className="wm-art" aria-hidden="true">
      {/* trail */}
      <path className="wm-dash" d="M58 138 C30 150 28 186 58 190 C86 194 92 164 70 160" />
      {/* paper plane */}
      <path className="wm-fill" d="M56 128 L222 46 L150 176 L118 140 Z" />
      <path d="M222 46 L118 140" />
      <path className="wm-fill" d="M118 140 L114 178 L138 156" />
      {/* approved badge */}
      <circle className="wm-fill" cx="204" cy="160" r="22" />
      <path d="M193 160 L201 168 L216 151" />
      {/* spark */}
      <path className="wm-fill" d="M40 42 Q42 52 52 54 Q42 56 40 66 Q38 56 28 54 Q38 52 40 42Z" />
    </svg>
  );
}

const CARDS = [
  {
    title: "Built on your data",
    body: "CRM, billing, support and email joined into one view per account, with calls and product usage on Pro. Nothing new for your team to type in.",
    tone: "#f9e2d6",
    ink: "#8a3d22",
    Art: DataArt,
  },
  {
    title: "Powered by AI agents",
    body: "13 agents watch every account, explain what changed and why, and draft the save before your renewal call.",
    tone: "#e7e0fa",
    ink: "#3f2fa8",
    Art: AgentsArt,
  },
  {
    title: "Designed for your CSMs",
    body: "Muster drafts, your team decides. Nothing reaches a customer until a CSM approves it, so every relationship stays yours.",
    tone: "#dcefe4",
    ink: "#2f6e51",
    Art: ApproveArt,
  },
];

export default function WhyMuster() {
  const [active, setActive] = useState(0);
  const [seen, setSeen] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={ref} id="product" className={`wm${seen ? " is-in" : ""}`} aria-labelledby="why-title">
      <div className="wm-wrap">
        <h2 id="why-title" className="wm-title">
          A new kind of <em>retention platform</em>
        </h2>

        <div className="wm-cards">
          {CARDS.map(({ title, body, tone, ink, Art }, i) => (
            <article
              key={title}
              tabIndex={0}
              className={`wm-card${active === i ? " is-on" : ""}`}
              style={{ "--tone": tone, "--tone-ink": ink, "--i": i } as CSSProperties}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
            >
              <h3>{title}</h3>
              <Art />
              <p>{body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
