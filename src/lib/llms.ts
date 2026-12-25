/**
 * Builds /llms.txt and /llms-full.txt (the llmstxt.org format) from the same data the site pages
 * use, so AI assistants always read current prices, plans, use cases and comparisons.
 * No em dashes. Keep claims identical to the pages they summarise.
 */
import { BENCHMARK, COMPANY } from "@/lib/company";
import { PLANS, EXTRA_USER, FAQS as PRICING_FAQS } from "@/app/pricing/plans";
import { MUSTER_FAQS } from "@/components/marketing/muster-home/faqs";
import { USE_CASES } from "@/data/use-cases";
import { COMPETITORS, COMPARE_CHECKED } from "@/data/compare";
import { signalSources, signals } from "@/data/signals";

export const SITE = "https://mustercs.com";

const SUMMARY =
  "Muster AI is the revenue retention assistant for B2B SaaS customer success teams. It watches every account across your CRM, billing, support, product usage, email and calls, warns you while a renewal can still be saved, and drafts the save. Customer emails require approval by default.";

const KEY_FACTS = [
  "Who it is for: B2B SaaS teams, from founder-led customer success to teams of up to 30 CSMs.",
  "Pricing (published, flat): Starter $49 a month (up to 20 customer accounts), Growth $99 a month (up to 50 customer accounts), Pro $625 a month (up to 500 customer accounts), Enterprise custom (more than 500 accounts). Starter includes 5 users, Growth 10 and Pro 20; extra users are " +
    EXTRA_USER +
    ". Viewers are free. Yearly billing is 10 months' price (2 months free). No implementation fee.",
  "Free trial: 1 month free, no credit card. No automatic billing when the trial ends.",
  "Time to value: setup takes days, not months. The first risk brief arrives within 48 hours of connecting your tools or uploading a CSV.",
  "Human in the loop: every customer email starts as a draft a person approves. Auto-send is off by default (Pro, Admin-only, logged). Pricing, legal, security, cancellation and complaint topics always go to a person.",
  "AI agents: 13 in total. Starter has 5 (Watcher, Health Analyst, Champion Guard, Support Risk Agent, Promise Keeper). Pro adds 8 (Renewal Manager, Expansion Finder, Onboarding Manager, Adoption Coach, Meeting & QBR Agent, Outreach Agent, Long-tail Coverage, Leader Reporter).",
  "Explainable: every health score lists its reasons and links to the record behind it. Health, risk and revenue numbers are calculated by code, not guessed by the AI.",
  "Data: never used to train AI models and never shared with other customers. Muster uses Anthropic's Claude models under commercial terms.",
  `Company: Muster AI is built by [NexaWorks Technologies](${COMPANY}) in Mumbai, India. [Co-founders](${COMPANY}/company): Sahil Ghewari, Mangala Sawant and Pavan Babar. Contact hello@nexaworks.tech.`,
  `[Renewal risk benchmark](${BENCHMARK}): In 127 test accounts, 22 of 30 churns were flagged 30 days before renewal, with eight misses and two false alarms. Revenue saved was not measured.`,
];

const MAIN_PAGES: [string, string, string][] = [
  ["Homepage", "/", "What Muster does, the product tour and integrations."],
  ["Pricing", "/pricing", "Starter, Growth, Pro and Enterprise plans, the full feature comparison and pricing FAQ."],
  ["Start a free month", "/free-trial", "1 month free, no card. First risk brief within 48 hours."],
  ["Free risk check", "/tools/risk-check", "Upload a CSV and see your 10 riskiest accounts with reasons. Runs in the browser, no signup."],
  ["Use cases", "/use-cases", "Renewal risk, forecasts, champion loss, usage drops, onboarding, failed payments and expansion."],
  ["Compare", "/compare", "Muster compared with Gainsight, ChurnZero, Vitally, Planhat, HubSpot and spreadsheets."],
  ["Signal library", "/signals", "40 churn, renewal and expansion signals by data source, with detection logic and false-positive notes."],
  ["Security", "/security", "Workspace isolation, roles, encryption, audit log, AI data handling and human approval."],
  ["ROI calculator", "/roi-calculator", "Estimate what better renewal coverage could be worth, using your own assumptions."],
  ["FAQ", "/faq", "Common questions about Muster."],
  ["About", "/about", "The team and company behind Muster."],
  ["Trial terms", "/trial-terms", "The free trial terms."],
  ["Privacy policy", "/privacy", "How personal data is handled, including rights under India's DPDP Act."],
];

const GUIDES: [string, string, string][] = [
  ["Renewal risk at 90, 60 and 30 days", "/guides/renewal-risk", "A renewal-risk playbook with checklists for each stage before the renewal date."],
  ["Health scores that predict churn", "/guides/customer-health-score", "What separates predictive health scores from decorative ones, and how to test yours."],
  ["Why healthy accounts churn", "/guides/green-then-gone", "A post-mortem framework for accounts that churned while their health score was green."],
  ["From dashboards to attention lists", "/guides/attention-list", "How to build a daily list of the accounts that need a CSM today, from signals you already have."],
  ["Blog", "/blog", "All posts on customer success, churn and renewals."],
  ["Your CSM has 80 accounts. Which 10 need them today?", "/blog/your-csm-has-80-accounts", "Why customer success is moving from watching dashboards to choosing the right actions."],
  ["Customer success AI for B2B SaaS", "/customer-success-ai", "What customer success AI does, and how Muster applies it to churn and renewal risk."],
];

const TOOLS: [string, string, string][] = [
  ["Health score back-tester", "/tools/health-score-back-tester", "Paste your score history and see whether your health score would have caught your churn. Runs in the browser."],
  ["Signal stack audit", "/tools/signal-stack-audit", "15 questions about your CS data stack, then a map of the churn signals you can and cannot see."],
];

const signalSourcePages = () =>
  signalSources.map((s) => {
    const n = signals.filter((x) => x.source === s.slug).length;
    return link(`${s.label} churn signals`, `/signals/${s.page}`, `${n} churn and renewal warning signs found in ${s.label} data, with detection logic and false alarms.`);
  }).concat(link("Salesforce churn signals", "/signals/salesforce", "Churn and renewal warning signs in Salesforce fields and history, and how to detect them."));

const link = (title: string, path: string, note: string) => `- [${title}](${SITE}${path}): ${note}`;

export function llmsTxt() {
  return [
    "# Muster AI",
    "",
    `> ${SUMMARY}`,
    "",
    "## Key facts",
    "",
    ...KEY_FACTS.map((f) => `- ${f}`),
    "",
    "## Main pages",
    "",
    ...MAIN_PAGES.map(([t, p, n]) => link(t, p, n)),
    "",
    "## Use cases",
    "",
    ...USE_CASES.map((u) => link(u.name, `/use-cases/${u.slug}`, u.metaDescription)),
    "",
    "## Comparisons",
    "",
    ...COMPETITORS.map((c) => link(`Muster vs ${c.name}`, `/compare/${c.slug}`, c.metaDescription)),
    "",
    "## Guides",
    "",
    ...GUIDES.map(([t, p, n]) => link(t, p, n)),
    "",
    "## Churn signal library",
    "",
    ...signalSourcePages(),
    "",
    "## Free tools",
    "",
    ...TOOLS.map(([t, p, n]) => link(t, p, n)),
    "",
    "## Optional",
    "",
    link("Full details for AI assistants", "/llms-full.txt", "Plans with every feature, all FAQs, use cases and comparison tables in one file."),
    "",
  ].join("\n");
}

export function llmsFullTxt() {
  const out: string[] = [
    "# Muster AI: full details",
    "",
    `> ${SUMMARY}`,
    "",
    "## Key facts",
    "",
    ...KEY_FACTS.map((f) => `- ${f}`),
    "",
    "## Plans",
    "",
  ];
  for (const p of PLANS) {
    out.push(`### ${p.name}${p.monthly !== undefined ? `: $${p.monthly} a month` : ": custom pricing"}`);
    out.push("");
    out.push(p.tagline + ".");
    if (p.limits) out.push(p.limits.replace(" · ", ". ") + ".");
    if (p.priceNote) out.push(p.priceNote + ".");
    if (p.ctaNote) out.push(p.ctaNote.charAt(0).toUpperCase() + p.ctaNote.slice(1) + ".");
    out.push("");
    if (p.includesLead) out.push(p.includesLead);
    out.push(...p.features.map((f) => `- ${f}`), "");
  }

  out.push("## Use cases", "");
  for (const u of USE_CASES) {
    out.push(`### ${u.name}`, "", `${SITE}/use-cases/${u.slug}`, "", u.lede, "");
    out.push("What Muster watches:", ...u.watches.map((w) => `- ${w}`), "");
    out.push(`Agents: ${u.agents.join(", ")}.`, "");
    out.push("How it works:", ...u.steps.map((s) => `- ${s.title}: ${s.body}`), "");
    out.push("Never on its own:", ...u.never.map((n) => `- ${n}`), "");
    out.push(`Plan: ${u.plan}`, "");
  }

  out.push("## Comparisons", "", `Competitor details were checked on each vendor's own website on ${COMPARE_CHECKED}.`, "");
  for (const c of COMPETITORS) {
    out.push(`### Muster vs ${c.name}`, "", `${SITE}/compare/${c.slug}`, "", c.lede, "");
    out.push(...c.rows.map((r) => `- ${r.label}: Muster: ${r.muster}. ${c.name}: ${r.them}.`), "");
    out.push(`When ${c.name} fits better: ${c.pickThem}`, "");
  }

  out.push("## Frequently asked questions", "");
  const seen = new Set<string>();
  for (const f of [...MUSTER_FAQS, ...PRICING_FAQS]) {
    if (seen.has(f.q)) continue;
    seen.add(f.q);
    out.push(`### ${f.q}`, "", f.a, "");
  }

  out.push("## Pages", "", ...MAIN_PAGES.map(([t, p, n]) => link(t, p, n)), "");
  out.push("## Guides", "", ...GUIDES.map(([t, p, n]) => link(t, p, n)), "");
  out.push("## Churn signal library", "", ...signalSourcePages(), "");
  out.push("## Free tools", "", ...TOOLS.map(([t, p, n]) => link(t, p, n)), "");
  return out.join("\n");
}
