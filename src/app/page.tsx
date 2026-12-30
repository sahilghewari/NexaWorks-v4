import { pageMetadata } from "@/lib/og";
import { BENCHMARK } from "@/lib/company";
import type { Metadata } from "next";
import Hero from "@/components/marketing/muster-home/Hero";
import AskAssembly from "@/components/marketing/muster-home/AskAssembly";
import AgentTeam, { GetStarted, Proof } from "@/components/marketing/muster-home/AgentTeam";
import Outcomes from "@/components/marketing/muster-home/Outcomes";
import { LogoStrip, Problem, HowItWorks, Guardrails, UseCasesStrip } from "@/components/marketing/muster-home/HomeSections";
import SmoothScroll from "@/components/marketing/muster-home/SmoothScroll";
import FreeMonth from "@/components/marketing/muster-home/FreeMonth";
import ProductTour from "@/components/marketing/muster-home/ProductTour";
import Connectors from "@/components/marketing/muster-home/Connectors";
import { Walkers } from "@/components/dots/Dot";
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
      <Outcomes />
      <AgentTeam />
      <Proof href={BENCHMARK} />

      <Problem />
      <AskAssembly />
      <HowItWorks />

      <section className="mh-section" id="tour" aria-labelledby="tour-title">
        <div className="mh-wrap">
          <header className="mh-head">
            <p className="mh-eyebrow">Live demo</p>
            <h2 id="tour-title">
              Click through <em>Muster.</em>
            </h2>
            <p>Follow a sample account from a risk signal to a follow-up.</p>
          </header>
        </div>
        <ProductTour />
        <Walkers
          crew={[
            { who: "champion", from: 3, to: 20, every: 26, delay: 6 },
            { who: "health", from: 72, to: 90, every: 30, delay: 14 },
          ]}
        />
      </section>

      <Guardrails />
      <UseCasesStrip />

      <section className="mh-section t-yellow" id="integrations" aria-labelledby="int-title">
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
        <Walkers
          crew={[
            { who: "promise", from: 6, to: 30, every: 30, delay: 3 },
            { who: "support", from: 60, to: 88, every: 36, delay: 15 },
          ]}
        />
      </section>

      <GetStarted />

      <section className="mh-section t-violet" id="faq" aria-labelledby="faq-title">
        <div className="mh-wrap mh-faq-layout">
          <header className="mh-head mh-head-left">
            <p className="mh-eyebrow">FAQ</p>
            <h2 id="faq-title">
              Questions, <em>answered.</em>
            </h2>
          </header>
          <Faq />
        </div>
        <Walkers crew={[{ who: "watcher", from: 5, to: 30, every: 30, delay: 8 }]} />
      </section>

      <FreeMonth />
    </div>
  );
}
