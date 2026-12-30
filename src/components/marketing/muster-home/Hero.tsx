import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import Backers from "./Backers";
import DemoShowcase from "./DemoShowcase";
import { BOOK_DEMO_LINK } from "@/lib/booking";
import "./assemble-hero.css";
import "./hero-video.css";

const rise = (d: string) => ({ "--d": d }) as CSSProperties;

/** Homepage hero: the promise on the left, what Muster is on the right, then the demo films. */
export default function Hero() {
  return (
    <section className="hv-dark ph" aria-labelledby="mh-hero-title">
      <div className="ph-wrap">
        <div className="ah-rise">
          <Backers />
        </div>
        <div className="ph-top">
          <h1 id="mh-hero-title" className="ah-rise" style={rise("0.1s")}>
            Protect the revenue <em>you already won.</em>
          </h1>
          <div className="ah-rise" style={rise("0.25s")}>
            <p className="ph-lede">
              <strong>Renewal risk software for B2B SaaS.</strong> See which customers may leave, why, and the next step
              to save them.
            </p>
            <div className="ph-ctas">
              <Link {...BOOK_DEMO_LINK} className="mh-btn mh-btn-light">
                Book a 15-min call <ArrowUpRight size={16} />
              </Link>
              <Link href="/free-trial" className="mh-btn mh-btn-outline">
                Start free trial
              </Link>
            </div>
          </div>
        </div>
        <div className="ph-film ah-rise" style={rise("0.4s")}>
          <DemoShowcase />
        </div>
      </div>
    </section>
  );
}
