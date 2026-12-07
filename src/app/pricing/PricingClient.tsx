"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { PLANS, money, type Plan } from "./plans";

function CtaLink({ href, className, children }: { href: string; className: string; children: React.ReactNode }) {
  const external = href.startsWith("http");
  return (
    <a href={href} className={className} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {children}
    </a>
  );
}

function PlanCard({ plan, yearly }: { plan: Plan; yearly: boolean }) {
  return (
    <article className={`pr-card ${plan.featured ? "is-featured" : ""}`} aria-labelledby={`plan-${plan.id}`}>
      {plan.featured && <span className="pr-badge">Most popular</span>}
      <h3 id={`plan-${plan.id}`} className="pr-plan-name">
        {plan.name}
      </h3>
      <p className="pr-tagline">{plan.tagline}</p>

      <div className="pr-price-block">
        {plan.monthly !== undefined ? (
          <>
            <p className="pr-price">
              {/* Yearly billing is ten months' price: two months free. */}
              <span className="pr-amount">{money(yearly ? plan.monthly * 10 : plan.monthly)}</span>
              <span className="pr-unit">{yearly ? "a year" : "a month"}</span>
            </p>
            <p className="pr-billing">
              {yearly ? `Billed yearly · ${money(plan.monthly * 12)} if paid monthly` : "Billed monthly"}
            </p>
          </>
        ) : (
          <>
            <p className="pr-price">
              <span className="pr-amount pr-amount-text">Talk to us</span>
            </p>
            <p className="pr-billing">{plan.priceNote}</p>
          </>
        )}
      </div>

      {/* Always rendered so every card has the same rows and the buttons line up. */}
      <p className="pr-limits">{plan.limits}</p>

      <div className="pr-cta">
        <CtaLink href={plan.cta.href} className={`pr-btn ${plan.featured ? "pr-btn-primary" : "pr-btn-secondary"}`}>
          {plan.cta.label}
        </CtaLink>
        {plan.ctaNote && <p className="pr-cta-note">{plan.ctaNote}</p>}
      </div>

      <p className="pr-includes">{plan.includesLead}</p>
      <ul className="pr-features">
        {plan.features.map((f) => (
          <li key={f}>
            <Check size={16} aria-hidden="true" />
            <span>{f}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}

export function PlansSection() {
  const [yearly, setYearly] = useState(false);
  return (
    <>
      <div className="pr-toggle" role="group" aria-label="Billing period">
        <button type="button" aria-pressed={!yearly} onClick={() => setYearly(false)}>
          Monthly
        </button>
        <button type="button" aria-pressed={yearly} onClick={() => setYearly(true)}>
          Yearly <span className="pr-toggle-save">Save 2 months</span>
        </button>
      </div>
      <div className="pr-cards">
        {PLANS.map((p) => (
          <PlanCard key={p.id} plan={p} yearly={yearly} />
        ))}
      </div>
    </>
  );
}
