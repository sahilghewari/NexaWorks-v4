import { pageMetadata } from "@/lib/og";
import { BENCHMARK } from "@/lib/company";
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

export const metadata: Metadata = pageMetadata({
  title: "Muster AI | Churn and Renewal Risk Software for B2B SaaS",
  description:
    "Muster AI by NexaWorks helps customer success teams spot churn risk, review the signals behind each renewal and draft a follow-up. Try a sample account.",
  path: "/",
});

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
            <p>Follow a sample account from a risk signal to a follow-up. For the results of our separate 127-account test, <a className="underline underline-offset-4" href={BENCHMARK}>read the NexaWorks benchmark ↗</a>.</p>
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
