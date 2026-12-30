"use client";

import { useCallback, useRef, useState, type KeyboardEvent } from "react";
import DemoVideo, { type Film } from "./DemoVideo";
import "./demo-showcase.css";

/**
 * The hero frame: one demo at a time, with a tab for each under it.
 *
 * To swap or add a film: put the 1080 and 720 mp4s and a poster in public/video, then edit DEMOS.
 * Each film plays on into the next, and the last goes back to the first.
 */
type Demo = { id: string; label: string; film: Film };

const DEMOS: Demo[] = [
  {
    id: "save",
    label: "Save accounts at risk",
    film: {
      src: "/video/muster-risk.mp4",
      srcSmall: "/video/muster-risk-720.mp4",
      poster: "/video/muster-risk-poster.webp",
      length: 28.8,
      description:
        "A 28 second cartoon: an orange dot stands on a wire holding up a customer's health score. Three warnings land like weights and the score sinks from 72 to 41. Muster shows the proof behind each one and drafts an email, a person approves it, and the dots knock the weights off until the score is back to 72.",
    },
  },
  {
    id: "renewals",
    label: "See every renewal coming",
    film: {
      src: "/video/muster-renewals.mp4",
      srcSmall: "/video/muster-renewals-720.mp4",
      poster: "/video/muster-renewals-poster.webp",
      length: 28.8,
      description:
        "A 28 second cartoon: a pink dot rolls past every renewal due in the next 90 days and sorts $800K into $428K on track and $372K at risk. It shows why one account is at risk, a person approves the plan, and the account renews.",
    },
  },
  {
    id: "data",
    label: "Bring scattered data together",
    film: {
      src: "/video/muster-data.mp4",
      srcSmall: "/video/muster-data-720.mp4",
      poster: "/video/muster-data-poster.webp",
      length: 28.8,
      description:
        "A 28 second cartoon: news about one customer is spread over email, product usage, support, CRM, calls and billing. Six coloured dots pull out the line that matters in each and join them like a jigsaw, which turns over to show one short story with each part matched to its source.",
    },
  },
  {
    id: "agents",
    label: "Meet the agents at work",
    film: {
      src: "/video/muster-agents.mp4",
      srcSmall: "/video/muster-agents-720.mp4",
      poster: "/video/muster-agents-poster.webp",
      length: 29.4,
      description:
        "A 29 second cartoon: six agents, drawn as colourful dots, pass one customer's case along. One spots an email, the others explain it, find the next contact, flag a ticket, remember a promise and plan the renewal. A person approves the drafted email.",
    },
  },
];

export default function DemoShowcase() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const bar = useRef<HTMLDivElement>(null);
  const soundRef = useRef(false);

  const show = useCallback((i: number) => {
    bar.current?.style.setProperty("--played", "0");
    setActive(i);
  }, []);

  const onKeyDown = (e: KeyboardEvent) => {
    const last = DEMOS.length - 1;
    const to =
      e.key === "ArrowRight" ? (active === last ? 0 : active + 1)
      : e.key === "ArrowLeft" ? (active === 0 ? last : active - 1)
      : e.key === "Home" ? 0
      : e.key === "End" ? last
      : null;
    if (to === null) return;
    e.preventDefault();
    show(to);
    tabs.current[to]?.focus();
  };

  const demo = DEMOS[active];
  return (
    <div className="ds">
      <div className="ds-screen" role="tabpanel" id="demo-panel" aria-labelledby={`demo-tab-${demo.id}`} key={demo.id}>
        <DemoVideo
          film={demo.film}
          soundRef={soundRef}
          onProgress={(share) => bar.current?.style.setProperty("--played", share.toFixed(4))}
          onEnded={() => show((active + 1) % DEMOS.length)}
        />
      </div>
      <div className="ds-tabs" role="tablist" aria-label="Product demos" ref={bar} onKeyDown={onKeyDown}>
        {DEMOS.map((d, i) => (
          <button
            key={d.id}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`demo-tab-${d.id}`}
            aria-selected={i === active}
            aria-controls="demo-panel"
            tabIndex={i === active ? 0 : -1}
            onClick={() => show(i)}
          >
            {d.label}
          </button>
        ))}
      </div>
    </div>
  );
}
