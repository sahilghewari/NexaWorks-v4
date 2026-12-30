"use client";

import Link from "next/link";
import { useEffect, useRef, type CSSProperties } from "react";
import { ArrowRight } from "lucide-react";
import { BOOK_DEMO_LINK } from "@/lib/booking";
import Dot, { type Who } from "@/components/dots/Dot";
import "./free-month.css";

/** The team files out of the door, one after another, as it opens. */
const OUT: Who[] = ["watcher", "champion", "support", "renewal"];

/**
 * Closing call to action above the footer, in the style of steep.app's "Get started for free":
 * a calm headline with two actions on the left, and a line-drawn door on the right that swings
 * open as the section scrolls into view, letting the agents walk out.
 */
export default function FreeMonth() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.setProperty("--open", "1");
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when the section top reaches the bottom of the screen, 1 when it is near the top.
      const p = Math.min(1, Math.max(0, (vh - r.top) / (vh * 0.9)));
      const eased = 1 - Math.pow(1 - p, 3);
      el.style.setProperty("--open", eased.toFixed(4));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section ref={ref} className="fm t-pink" aria-labelledby="fm-title">
      <div className="fm-wrap">
        <div className="fm-copy">
          <h2 id="fm-title">Start your free month</h2>
          <p>
            Try Muster free for a month with up to 5 users. Connect your CRM and support tools, and we help you set
            it up. No credit card needed.
          </p>
          <div className="fm-ctas">
            <Link href="/free-trial" className="fm-btn">
              Start free trial
            </Link>
            <Link {...BOOK_DEMO_LINK} className="fm-link">
              Book a demo <ArrowRight size={15} />
            </Link>
          </div>
        </div>

        <div className="fm-scene" aria-hidden="true">
          <span className="fm-floor fm-floor-l" />
          <span className="fm-floor fm-floor-r" />
          <span className="fm-spill" />
          <div className="fm-doorway">
            <i style={{ left: "22%", top: "18%" }} />
            <i style={{ left: "64%", top: "34%" }} />
            <i style={{ left: "38%", top: "58%" }} />
            <i style={{ left: "72%", top: "76%" }} />
            <i style={{ left: "18%", top: "84%" }} />
          </div>
          <div className="fm-door">
            <span className="fm-handle" />
          </div>
          <div className="fm-team" data-dots>
            {OUT.map((who, i) => (
              <span key={who} style={{ "--n": i } as CSSProperties}>
                <Dot who={who} />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
