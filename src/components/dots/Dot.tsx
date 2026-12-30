import type { CSSProperties, ReactNode } from "react";
import "./dots.css";

/** Muster's six agents as dots, the same drawings as in the homepage films. */
export type Who = "watcher" | "health" | "champion" | "support" | "promise" | "renewal";

const INK = "#1d1526";

const Eyes = ({ cx = 100, y, gap = 20 }: { cx?: number; y: number; gap?: number }) => (
  <g className="d-look">
    <g className="d-lid">
      {[cx - gap, cx + gap].map((x) => (
        <rect key={x} x={x - 5.5} y={y - 13} width="11" height="26" rx="5.5" fill={INK} />
      ))}
    </g>
  </g>
);
const Smile = ({ x, y, w, c = INK, s = 5 }: { x: number; y: number; w: number; c?: string; s?: number }) => (
  <path d={`M${x - w} ${y}Q${x} ${y + w * 0.95} ${x + w} ${y}`} fill="none" stroke={c} strokeWidth={s} strokeLinecap="round" />
);

const ART: Record<Who, ReactNode> = {
  watcher: (
    <>
      <circle cx="100" cy="100" r="66" fill="#7a4dff" />
      <g className="d-lid">
        <circle cx="76" cy="92" r="23" fill="#fff" />
        <circle cx="124" cy="92" r="23" fill="#fff" />
        <g className="d-look">
          {[76, 124].map((x) => (
            <g key={x}>
              <circle cx={x} cy="92" r="11.5" fill={INK} />
              <circle cx={x + 4} cy="88" r="3" fill="#fff" />
            </g>
          ))}
        </g>
      </g>
    </>
  ),
  health: (
    <>
      <circle cx="100" cy="100" r="66" fill="#ff6a45" />
      <Eyes y={82} />
      <path
        d="M58 128h20l8-16 13 32 11-24 6 8h26"
        fill="none"
        stroke="#fff"
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>
  ),
  champion: (
    <>
      <circle cx="100" cy="100" r="66" fill="#14b071" />
      <Eyes cx={92} y={90} />
      <Smile x={92} y={116} w={11} />
      <g className="d-buddy">
        <circle cx="156" cy="146" r="22" fill="#86e3bd" />
        {[149, 163].map((x) => (
          <rect key={x} x={x - 2.5} y="138" width="5" height="11" rx="2.5" fill={INK} />
        ))}
      </g>
    </>
  ),
  support: (
    <>
      <circle cx="100" cy="100" r="66" fill="#ffb31f" />
      <Eyes y={96} />
      <path d="M34 100a66 66 0 0 1 132 0" fill="none" stroke={INK} strokeWidth="9" className="d-kit-line" />
      <rect x="22" y="86" width="22" height="40" rx="11" fill={INK} className="d-kit" />
      <rect x="156" y="86" width="22" height="40" rx="11" fill={INK} className="d-kit" />
      <path d="M167 122q0 26-36 28" fill="none" stroke={INK} strokeWidth="6" className="d-kit-line" />
      <circle cx="126" cy="150" r="8.5" fill="#e5402a" />
    </>
  ),
  promise: (
    <>
      <circle cx="100" cy="100" r="66" fill="#2f7dff" />
      <g className="d-look">
        <path d="M66 94q12-15 24 0M110 94q12-15 24 0" fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round" />
      </g>
      <Smile x={100} y={114} w={14} c="#fff" s={7} />
      <circle cx="156" cy="52" r="20" fill={INK} className="d-kit" />
      <path d="M147 53l7 7 12-14" className="d-tick" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  renewal: (
    <>
      <g className="d-spin">
        <path d="M100 22a78 78 0 1 1-67 39" fill="none" stroke="#f2478f" strokeWidth="10" strokeLinecap="round" />
        <path d="M103 6l-20 16 20 16z" fill="#f2478f" stroke="#f2478f" strokeWidth="5" strokeLinejoin="round" />
      </g>
      <circle cx="100" cy="100" r="54" fill="#f2478f" />
      <Eyes y={92} gap={17} />
      <Smile x={100} y={114} w={10} />
    </>
  ),
};

/** One dot. Decorative everywhere, so it is hidden from screen readers. */
export default function Dot({ who, size, className = "", style }: { who: Who; size?: number; className?: string; style?: CSSProperties }) {
  return (
    <svg
      viewBox="0 0 200 200"
      className={`dot dot-${who} ${className}`}
      style={size ? { width: size, height: size, ...style } : style}
      aria-hidden="true"
      focusable="false"
    >
      {ART[who]}
    </svg>
  );
}

/**
 * Dots that stroll along the bottom edge of the section they sit in (it needs `position: relative`).
 * `from` and `to` are percentages of the section's width, `size` is in pixels, `every` is seconds per round trip.
 */
export type Walker = { who: Who; from: number; to: number; size?: number; every?: number; delay?: number };

export function Walkers({ crew }: { crew: Walker[] }) {
  return (
    <div className="dw" data-dots aria-hidden="true">
      {crew.map(({ who, from, to, size = 84, every = 26, delay = 0 }) => (
        <span
          key={who}
          className="dw-i"
          style={{ "--a": from, "--b": to, "--s": `${size}px`, "--t": `${every}s`, "--dl": `${-delay}s` } as CSSProperties}
        >
          <span className="dw-hop">
            <Dot who={who} />
          </span>
        </span>
      ))}
    </div>
  );
}

/** Dots that hover in place, for the open space around a headline. x and y are percentages. */
export type Floater = { who: Who; x: number; y: number; size: number; delay?: number };

export function Floaters({ crew, className = "" }: { crew: Floater[]; className?: string }) {
  return (
    <div className={`df ${className}`} data-dots aria-hidden="true">
      {crew.map(({ who, x, y, size, delay = 0 }) => (
        <span
          key={who}
          className="df-i"
          style={{ left: `${x}%`, top: `${y}%`, "--s": `${size}px`, "--dl": `${-delay}s` } as CSSProperties}
        >
          <Dot who={who} />
        </span>
      ))}
    </div>
  );
}
