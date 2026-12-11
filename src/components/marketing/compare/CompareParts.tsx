import { Check } from "lucide-react";
import { MusterMark } from "@/components/brand/MusterMark";
import type { Competitor } from "@/data/compare";
import { CONNECTORS } from "@/components/marketing/muster-home/connector-logos";
import "@/components/marketing/use-cases/use-cases.css";
import "./compare.css";

const HUBSPOT = CONNECTORS.find((c) => c.name === "HubSpot");

/** Official app icons, downloaded from each company's own website. Trademarks of their owners. */
const LOGOS: Record<string, { src: string; bleed?: boolean }> = {
  Gainsight: { src: "/logos/compare/gainsight.svg" },
  ChurnZero: { src: "/logos/compare/churnzero.png", bleed: true },
  Vitally: { src: "/logos/compare/vitally.png", bleed: true },
  Planhat: { src: "/logos/compare/planhat.png", bleed: true },
};

/** A competitor's logo in a rounded tile. Falls back to a monogram. */
export function Mono({ name, size = 40 }: { name: string; size?: number }) {
  const logo = LOGOS[name];
  if (logo) {
    return (
      <span className={`cp-logo${logo.bleed ? " is-bleed" : ""}`} style={{ width: size, height: size }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logo.src} alt={`${name} logo`} width={size} height={size} />
      </span>
    );
  }
  if (name === "HubSpot" && HUBSPOT?.path) {
    return (
      <span className="cp-logo" style={{ width: size, height: size }}>
        <svg viewBox="0 0 24 24" role="img" aria-label="HubSpot logo">
          <path d={HUBSPOT.path} fill={`#${HUBSPOT.hex}`} />
        </svg>
      </span>
    );
  }
  if (name === "Spreadsheets") {
    return (
      <span className="cp-logo" style={{ width: size, height: size }}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="3.5" y="3.5" width="17" height="17" rx="2.5" fill="#1f9d55" />
          <path d="M3.5 9.5h17M3.5 15h17M10 9.5v11" stroke="#fff" strokeWidth="1.6" />
        </svg>
      </span>
    );
  }
  return (
    <span className="cp-mono" style={{ width: size, height: size, fontSize: size * 0.42 }} aria-hidden="true">
      {name[0]}
    </span>
  );
}

export function MusterBadge({ size = 40 }: { size?: number }) {
  return (
    <span className="cp-badge" style={{ width: size, height: size }} aria-hidden="true">
      <MusterMark height={size * 0.46} />
    </span>
  );
}

/** Hero visual: Muster vs them, with the three reasons as quick checks. */
export function VsCard({ c }: { c: Competitor }) {
  return (
    <div className="cp-vs" aria-hidden="true">
      <div className="cp-vs-head">
        <span className="cp-vs-side">
          <MusterBadge size={52} />
          <strong>Muster</strong>
        </span>
        <span className="cp-vs-word">vs</span>
        <span className="cp-vs-side">
          <Mono name={c.name} size={52} />
          <strong>{c.name}</strong>
        </span>
      </div>
      <p className="cp-vs-label">Why teams pick Muster</p>
      {c.reasons.map((r) => (
        <div key={r.title} className="cp-vs-row">
          <span className="cp-tick">
            <Check size={13} />
          </span>
          {r.title}
        </div>
      ))}
      <div className="cp-vs-foot">
        <span>From $100 a month</span>
        <span>1 month free</span>
        <span>Live in 48 hours</span>
      </div>
    </div>
  );
}
