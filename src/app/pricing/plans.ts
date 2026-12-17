import { BOOK_DEMO_URL } from "@/lib/booking";

/**
 * Muster pricing: one flat monthly price per plan, with a customer-account limit and a set number of users
 * included (Starter 5, Growth 10, Pro 20). Yearly billing is ten months' price (two months free). Keep every number here in
 * step with the published price list.
 */

/** No self-serve signup exists yet. Swap this for the real trial signup URL when it ships. */
export const TRIAL_URL = "#signup";
export const DEMO_URL = BOOK_DEMO_URL;

export const EXTRA_USER = "$20 a month each";
export const USERS_NOTE =
  "Admins, CS leaders and CSMs count as users; Viewers are free. Starter includes 5 users, Growth 10 and Pro 20. Each extra user is $20 a month.";

export type Plan = {
  id: "starter" | "growth" | "pro" | "enterprise";
  name: string;
  tagline: string;
  monthly?: number;
  priceNote?: string;
  limits: string;
  cta: { label: string; href: string };
  ctaNote?: string;
  featured?: boolean;
  includesLead?: string;
  features: string[];
};

export const PLANS: Plan[] = [
  {
    id: "starter",
    name: "Starter",
    tagline: "For small books getting started with AI",
    monthly: 49,
    limits: "Up to 20 customer accounts · 5 users included",
    cta: { label: "Start free trial", href: TRIAL_URL },
    ctaNote: "1 month free, no card needed",
    includesLead: "Includes:",
    features: [
      "5 users included, then $20 a month each",
      "One account view: CRM, billing, support, email and calls joined per account, with full timeline and stakeholder map",
      "Health in 6 parts (Adoption, Engagement, Support, Relationship, Commercial, Sentiment), every score linked to its proof",
      "CSM Pulse: mark any account “actually fine” or “worried”",
      "Today queue ranked by money and urgency",
      "Approvals, tasks, notes and segments",
      "5 AI agents: Watcher, Health Analyst, Champion Guard, Support Risk Agent, Promise Keeper",
      "Ask AI: plain-English questions across all your accounts, with sources",
      "5 ready-made plays",
      "Every customer email is a draft for your approval",
      "Integrations: HubSpot, Salesforce, Stripe, Chargebee, CSV, Google and Microsoft email and calendar, Slack, Zendesk, Freshdesk",
      "Email support",
    ],
  },
  {
    id: "growth",
    name: "Growth",
    tagline: "For growing CS teams with more accounts to watch",
    monthly: 99,
    limits: "Up to 50 customer accounts · 10 users included",
    cta: { label: "Start free trial", href: TRIAL_URL },
    ctaNote: "1 month free, no card needed",
    includesLead: "Everything in Starter, plus:",
    features: [
      "Room for up to 50 customer accounts",
      "10 users included, then $20 a month each",
      "The same 5 AI agents watching every account",
      "Email support",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    tagline: "For CS teams that want every renewal watched",
    monthly: 625,
    limits: "Up to 500 customer accounts · 20 users included",
    cta: { label: "Start free trial", href: TRIAL_URL },
    ctaNote: "1 month free, no card needed",
    featured: true,
    includesLead: "Everything in Growth, plus:",
    features: [
      "20 users included, then $20 a month each",
      "AI agents that watch every account, including Renewal Manager, Expansion Finder, Onboarding Manager, Adoption Coach, Meeting & QBR Agent, Outreach Agent, Long-tail Coverage and Leader Reporter",
      "AI proposes your health model from your own churn history, with a back-test before you go live",
      "All 15 ready-made plays, plus a play builder with a safety check before publishing",
      "Auto-send for safe steps, with built-in guards (quiet hours, no double emails, never on pricing, legal, cancellation or complaints)",
      "Renewal Radar (12 months), forecast with reasons, one-page Renewal Brief",
      "Expansion pipeline and revenue view (ARR waterfall)",
      "Onboarding plans, time-to-value tracking, sales-to-CS handoff",
      "Pre-call briefs, call summaries and auto-drafted QBRs from real numbers",
      "“Did It Work?” outcome ledger: every AI flag tracked to its result at 7, 30 and 90 days",
      "AI accuracy view per agent and signal",
      "Campaigns, NPS / CSAT / CES surveys, shared customer success plan",
      "Weekly leader digest and ready-made reports",
      "More integrations: Gong, Fireflies, Zoom, Mixpanel, Amplitude, Segment, Usage API",
      "CRM write-back to Salesforce and HubSpot (you turn it on)",
      "Priority support and a guided setup session",
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    tagline: "For large CS organisations and custom needs",
    priceNote: "For more than 500 customer accounts",
    limits: "",
    cta: { label: "Book a call", href: DEMO_URL },
    includesLead: "Everything in Pro, plus:",
    features: [
      "Custom pricing for more than 500 accounts",
      "Custom number of users",
      "Higher AI usage limits",
      "A dedicated contact on our team",
      "Health model and plays reviewed with our team",
      "Security review and Data Processing Agreement (DPA)",
      "Custom contract terms and invoicing",
      "Data export and deletion terms in your contract",
      "Early access to new integrations (Intercom, Pendo, Snowflake, BigQuery, Teams)",
    ],
  },
];

const Y = "✓";
export const NOT_INCLUDED = "Not included";
const N = NOT_INCLUDED;

export const COMPARISON: [string, string, string, string, string][] = [
  ["Price", "$49 a month", "$99 a month", "$625 a month", "Talk to us"],
  ["Customer accounts", "Up to 20", "Up to 50", "Up to 500", "More than 500"],
  ["Users included", "5", "10", "20", "Custom"],
  ["Extra users", EXTRA_USER, EXTRA_USER, EXTRA_USER, "Custom"],
  ["One account view + timeline", Y, Y, Y, Y],
  ["6-part health with proof", Y, Y, Y, Y],
  ["AI-proposed health model + back-test", N, N, Y, Y],
  ["AI agents", "5", "5", "All 13", "All 13"],
  ["Ask AI with sources", Y, Y, Y, `${Y} (higher limits)`],
  ["Ready-made plays", "5", "5", "15 + builder", "15 + builder"],
  ["Drafts for approval", Y, Y, Y, Y],
  ["Auto-send with guards", N, N, Y, Y],
  ["Renewal Radar, forecast, briefs", N, N, Y, Y],
  ["Expansion pipeline + ARR view", N, N, Y, Y],
  ["Onboarding plans + time-to-value", N, N, Y, Y],
  ["Call summaries, briefs, QBRs", N, N, Y, Y],
  ["Outcome ledger + AI accuracy", N, N, Y, Y],
  ["Campaigns, surveys, success plans", N, N, Y, Y],
  ["CRM, billing, support, email, Slack", Y, Y, Y, Y],
  ["Calls + product usage integrations", N, N, Y, Y],
  ["CRM write-back", N, N, Y, Y],
  ["Roles, permissions, full audit trail", Y, Y, Y, Y],
  ["Support", "Email", "Email", "Priority + guided setup", "Dedicated CSM"],
  ["Security review + DPA", N, N, N, Y],
];

export const FAQS: { q: string; a: string }[] = [
  {
    q: "What counts as an account?",
    a: "One of your customers (a company you manage), not a person or a user login. If you manage 300 customer companies, that is 300 accounts.",
  },
  {
    q: "How many users do I get?",
    a: "Starter includes 5 users, Growth 10 and Pro 20. Each extra user is $20 a month. Admins, CS leaders and CSMs count as users; Viewers are free.",
  },
  {
    q: "What if I go over my plan's account limit?",
    a: "Move up to the next plan. Starter covers up to 20 accounts, Growth up to 50, Pro up to 500, and Enterprise anything above that.",
  },
  {
    q: "Is there a setup fee?",
    a: "No. There’s no implementation fee and no consultant needed. Pro includes a guided setup session.",
  },
  {
    q: "Can I try it first?",
    a: "Yes. Every plan starts with a free month (30 days) for up to 5 users, and no card is needed. Nothing is charged automatically when it ends.",
  },
  {
    q: "Can I switch plans?",
    a: "Yes, any time. Upgrades apply straight away; downgrades apply from your next billing period.",
  },
  {
    q: "Will the AI email my customers on its own?",
    a: "Not by default. Every customer email starts as a draft for your approval. On Pro, you can turn on auto-send for safe steps, with guards. Messages about pricing, legal, security, cancellation or complaints always go to a human.",
  },
  {
    q: "Is my data used to train AI?",
    a: "No. Your data is only used to serve your own company and never trains shared models.",
  },
  {
    q: "Are you SOC 2 certified?",
    a: "Not yet. Our controls follow SOC 2 principles: separate workspaces, role-based access, encrypted credentials and a full audit trail. SOC 2 Type II is on our roadmap, and a DPA is available on Enterprise. Our security page lists what is in place today.",
  },
  {
    q: "Can I cancel?",
    a: "Yes. Monthly plans can be cancelled any time. You can export all your data and ask for full deletion.",
  },
];

export function money(n: number): string {
  return `$${n.toLocaleString("en-US")}`;
}
