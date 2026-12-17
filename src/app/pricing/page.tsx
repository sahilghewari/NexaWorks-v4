import { ChevronDown } from "lucide-react";
import { COMPARISON, DEMO_URL, FAQS, NOT_INCLUDED, TRIAL_URL, USERS_NOTE } from "./plans";
import { PlansSection } from "./PricingClient";
import FreeTrialForm from "@/components/marketing/FreeTrialForm";
import "./pricing.css";
import { OG_IMAGES } from "@/lib/og";

export const metadata = {
  title: { absolute: "Pricing: Plans from $49 a Month | Muster AI" },
  description:
    "Simple, published pricing. Starter $49, Growth $99 and Pro $625 a month. 5 to 20 users included and no implementation fee.",
  alternates: { canonical: "/pricing" },
  openGraph: {
    title: "Pricing | Muster AI",
    description:
      "Simple, published pricing. Starter $49, Growth $99 and Pro $625 a month. 5 to 20 users included and no implementation fee.",
    url: "/pricing",
    images: OG_IMAGES,
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const external = (href: string) =>
  href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {};

export default function PricingPage() {
  return (
    <div className="pr">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <section className="pr-hero" aria-labelledby="pr-title">
        <p className="pr-eyebrow">Pricing</p>
        <h1 id="pr-title">Simple pricing. One number. Published.</h1>
        <p className="pr-sub">
          One flat monthly price for each plan. 5 to 20 users included, no implementation fee, no sales call needed to
          see the price.
        </p>
      </section>

      <section className="pr-section pr-plans" aria-label="Plans">
        <PlansSection />
        <p className="pr-all-plans">
          All plans: 5 to 20 users included · no implementation fee · month-to-month or yearly · cancel anytime · your data
          never trains shared AI models.
        </p>
      </section>

      <section className="pr-section" aria-labelledby="pr-compare-title">
        <h2 id="pr-compare-title">Compare plans</h2>
        <div className="pr-table-wrap" tabIndex={0} role="region" aria-labelledby="pr-compare-title">
          <table className="pr-table">
            <thead>
              <tr>
                <th scope="col">Feature</th>
                <th scope="col">Starter</th>
                <th scope="col">Growth</th>
                <th scope="col" className="is-featured">
                  Pro
                </th>
                <th scope="col">Enterprise</th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON.map(([feature, ...cells]) => (
                <tr key={feature}>
                  <th scope="row">{feature}</th>
                  {cells.map((c, i) => (
                    <td key={i} className={`${i === 2 ? "is-featured" : ""} ${c === NOT_INCLUDED ? "is-no" : ""}`}>
                      {c}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="pr-table-note">{USERS_NOTE}</p>
      </section>

      <section className="pr-section pr-why" aria-labelledby="pr-why-title">
        <h2 id="pr-why-title">Other CS platforms hide the price and add a setup project.</h2>
        <p>
          Most customer success platforms cost $25,000–$50,000+ a year and need a setup project. Muster Pro is
          $625 a month, or $6,250 a year billed yearly, with no setup fee.
        </p>
        <a href="/roi-calculator" className="pr-btn pr-btn-secondary pr-why-link">
          Work out your ROI
        </a>
      </section>

      <section className="pr-section pr-faq" aria-labelledby="pr-faq-title">
        <h2 id="pr-faq-title">Questions about pricing</h2>
        <div className="pr-faq-list">
          {FAQS.map((f) => (
            <details key={f.q}>
              <summary>
                <span>{f.q}</span>
                <ChevronDown size={18} aria-hidden="true" />
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="pr-section pr-final" aria-labelledby="pr-final-title">
        <h2 id="pr-final-title">See which accounts need you next.</h2>
        <p>Connect your CRM and billing and see your accounts&rsquo; health with proof.</p>
        <div className="pr-final-ctas">
          <a href={TRIAL_URL} className="pr-btn pr-btn-primary" {...external(TRIAL_URL)}>
            Start free trial
          </a>
          <a href={DEMO_URL} className="pr-btn pr-btn-secondary" {...external(DEMO_URL)}>
            Book a demo
          </a>
        </div>
            </section>

      <section className="pr-section pr-signup" id="signup" aria-labelledby="pr-signup-title">
        <div className="pr-signup-copy">
          <h2 id="pr-signup-title">Start your free month</h2>
          <p>
            No card needed. Tell us about your team and we reply within one business day to connect your CRM
            and billing read-only, or start from a CSV. Your first risk brief can land within 48 hours.
          </p>
        </div>
        <div className="pr-signup-card">
          <FreeTrialForm placement="pricing" />
        </div>
      </section>
    </div>
  );
}
