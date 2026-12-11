import type { Metadata } from "next";
import Hero from "@/components/marketing/muster-home/Hero";
import WhyMuster from "@/components/marketing/muster-home/WhyMuster";
import { LogoStrip, Problem, HowItWorks, Guardrails, UseCasesStrip } from "@/components/marketing/muster-home/HomeSections";
import SmoothScroll from "@/components/marketing/muster-home/SmoothScroll";
import FreeMonth from "@/components/marketing/muster-home/FreeMonth";
import ProductTour from "@/components/marketing/muster-home/ProductTour";
import Connectors from "@/components/marketing/muster-home/Connectors";
import Faq from "@/components/marketing/muster-home/Faq";
import "./signal-surfaces.css";
import "./muster-home.css";

export const metadata: Metadata = {
  title: { absolute: "Muster AI | Revenue Retention Assistant for CS Teams" },
  description:
    "Muster AI is the revenue retention assistant for CS teams. It watches every account, warns you while a renewal can still be saved, and drafts the save for CSM approval.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <div className="mh">
      <SmoothScroll />
      <Hero />
      <LogoStrip />
      <WhyMuster />

      <Problem />
      <HowItWorks />

      <section className="mh-section" id="tour" aria-labelledby="tour-title">
        <div className="mh-wrap">
          <header className="mh-head">
            <p className="mh-eyebrow">Live demo</p>
            <h2 id="tour-title">
              Click through <em>Muster.</em>
            </h2>
            <p>Follow the highlight. Eight clicks, from a risk signal to the renewal and the revenue it protects.</p>
          </header>
        </div>
        <ProductTour />
      </section>

      <Guardrails />
      <UseCasesStrip />

      <section className="mh-section mh-section-tint" id="integrations" aria-labelledby="int-title">
        <div className="mh-wrap">
          <header className="mh-head">
            <p className="mh-eyebrow">Integrations</p>
            <h2 id="int-title">
              Connects to the tools <em>you already run.</em>
            </h2>
            <p>Read-only by default. Start with a CSV if you like.</p>
          </header>
        </div>
        <Connectors />
      </section>

      <section className="mh-section" id="faq" aria-labelledby="faq-title">
        <div className="mh-wrap mh-faq-layout">
          <header className="mh-head mh-head-left">
            <p className="mh-eyebrow">FAQ</p>
            <h2 id="faq-title">
              Questions, <em>answered.</em>
            </h2>
          </header>
          <Faq />
        </div>
      </section>

      <FreeMonth />
    </div>
  );
}
