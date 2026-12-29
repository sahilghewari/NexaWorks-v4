"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import SoftAurora from "./SoftAurora";
import Backers from "./Backers";
import DemoShowcase from "./DemoShowcase";
import { BOOK_DEMO_LINK } from "@/lib/booking";
import "./assemble-hero.css";
import "./hero-video.css";

/**
 * Homepage hero: the headline, then one frame holding the demo videos and their tabs. Scrolling
 * brings the frame to the middle of the screen, where it grows to full size and rests for a moment.
 */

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

export default function Hero() {
  const trackRef = useRef<HTMLDivElement>(null);
  // Hovering or focusing "Start free trial" speeds the aurora and its colour shift up.
  const [boost, setBoost] = useState(false);

  // --grow goes 0 to 1 as the frame travels from its first position to the middle of the screen.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const top = track.getBoundingClientRect().top;
      const start = top + window.scrollY;
      const grow = start > 0 ? 1 - Math.max(0, top - 90) / Math.max(1, start - 90) : 1;
      track.style.setProperty("--grow", Math.min(1, Math.max(0, grow)).toFixed(4));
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
    <section className="hv" aria-labelledby="mh-hero-title">
      <div className="hv-sky" aria-hidden="true">
        <div className="mh-hero-glow" />
        <SoftAurora
          className="hv-aurora"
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
      </div>

      <div className="hv-copy">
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

      <div className="hv-track" ref={trackRef}>
        <DemoShowcase />
      </div>
    </section>
  );
}
