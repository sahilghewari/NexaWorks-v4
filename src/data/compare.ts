/**
 * Competitor comparison pages (/compare/[slug]). Muster-first and punchy, but every claim about a
 * competitor must come from its own website and carry the check date below. Muster facts must
 * match src/app/pricing/plans.ts. No em dashes in any copy.
 */

export const COMPARE_CHECKED = "10 December 2026";

export type CompareRow = { label: string; muster: string; them: string };

export type Competitor = {
  slug: string;
  name: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  lede: string;
  /** Three reasons, shown as cards under the hero. */
  reasons: { title: string; body: string }[];
  rows: CompareRow[];
  /** "Pick them if" honesty line, kept short. */
  pickThem: string;
  switching: { title: string; body: string };
  faqs: { q: string; a: string }[];
  sources: { label: string; href: string }[];
};

/** Rows every page shares on the Muster side. */
const M = {
  price: "Published: Starter $49, Growth $99, Pro $625 a month. Flat price, 5 to 20 users included, $20 for each extra user",
  trial: "1 month free, no card needed",
  setup: "Days. First risk brief within 48 hours. No implementation project, no admin to hire",
  ai: "13 AI agents watch every account and draft the work. Customer emails require approval by default",
  autonomy:
    "Drafts by default. On Pro you can auto-send safe steps, with guards: never on pricing, legal, cancellation or complaints",
  crm: "Works with HubSpot and Salesforce, plus Stripe, Chargebee, Zendesk, Freshdesk, Slack, Gmail, Outlook or a CSV",
  proof: "Every flag lists its reasons and links to the record behind it. The Did It Work? ledger tracks each flag at 7, 30 and 90 days",
};

export const COMPETITORS: Competitor[] = [
  {
    slug: "gainsight",
    name: "Gainsight",
    metaTitle: "Muster vs Gainsight: A Lighter Gainsight Alternative",
    metaDescription:
      "Muster vs Gainsight for small and mid-sized CS teams: published flat pricing, a 1-month free trial, a first risk brief in 48 hours and AI that drafts for CSM approval.",
    h1: "All the watching. None of the Gainsight project.",
    lede:
      "Gainsight is a full platform built for large CS organisations. Muster is an assistant for lean CS teams: it watches every account, warns you early and drafts the save, and it is live in days.",
    reasons: [
      {
        title: "A price you can see",
        body: "Gainsight's pricing page says “Request Pricing”. Muster starts at $49 a month, flat, on our pricing page.",
      },
      {
        title: "Try it before you buy it",
        body: "Gainsight offers a free trial for its Product Experience product, not for CS. Muster gives you a full month free, no card.",
      },
      {
        title: "Your CSMs stay in charge",
        body: "Gainsight's Atlas service emails customers and handles objections itself. Muster drafts, and your CSM approves.",
      },
    ],
    rows: [
      { label: "Pricing", muster: M.price, them: "Not published. Essentials and Enterprise both say “Request Pricing”" },
      { label: "Free trial", muster: M.trial, them: "No CS trial listed. A free trial is offered for Product Experience only" },
      { label: "Time to value", muster: M.setup, them: "No setup time stated on the site" },
      {
        label: "AI and customers",
        muster: M.autonomy,
        them: "Atlas is a managed renewal service that reaches out by email and handles objections within agreed guardrails. Agent Studio waits for approval",
      },
      { label: "CRM", muster: M.crm, them: "Salesforce Edition, plus a HubSpot connector that syncs at most hourly" },
      { label: "Built for", muster: "B2B SaaS teams from founder-led CS up to 30 CSMs", them: "Growing businesses (Essentials) up to the full enterprise platform" },
    ],
    pickThem:
      "Pick Gainsight if you have a CS Ops team to run it, need a full digital-adoption suite, or are a large enterprise with deep Salesforce customisation.",
    switching: {
      title: "Run Muster next to Gainsight",
      body: "You don't have to rip anything out. Point Muster at the accounts your team can't get to, compare what it flags, and decide at renewal time.",
    },
    faqs: [
      {
        q: "Is Muster a Gainsight alternative?",
        a: "For lean B2B SaaS CS teams, yes. Muster covers the daily work: watching accounts, health with reasons, renewal risk and drafted outreach. It does not try to match Gainsight's enterprise configuration depth.",
      },
      {
        q: "How much does Gainsight cost?",
        a: `Gainsight does not publish prices; its pricing page asks you to request pricing (checked ${COMPARE_CHECKED}). Muster is $49 a month on Starter, $99 on Growth and $625 on Pro.`,
      },
      {
        q: "Can I import from Gainsight?",
        a: "Yes. Connect the same CRM, billing and support tools Gainsight reads, or start from a CSV export.",
      },
    ],
    sources: [
      { label: "Gainsight pricing", href: "https://www.gainsight.com/pricing/" },
      { label: "Gainsight Atlas", href: "https://www.gainsight.com/atlas/" },
      { label: "Gainsight Agent Studio", href: "https://www.gainsight.com/agent-studio/" },
      { label: "Gainsight HubSpot connector", href: "https://support.gainsight.com/docs/hubspot-connector" },
    ],
  },
  {
    slug: "churnzero",
    name: "ChurnZero",
    metaTitle: "Muster vs ChurnZero: Published Pricing, Faster Start",
    metaDescription:
      "Muster vs ChurnZero for lean CS teams: a published flat price, a 1-month free trial, 13 AI agents that draft for CSM approval, and a first risk brief in 48 hours.",
    h1: "Muster vs ChurnZero: one assistant that does the watching.",
    lede:
      "ChurnZero is a CS platform with a long menu of AI agents, several still coming soon. Muster gives a lean team 13 agents that work today, a published price and a free month to prove it.",
    reasons: [
      {
        title: "No sales call to see a price",
        body: "ChurnZero does not publish pricing. Muster starts at $49 a month, flat, with 5 users included.",
      },
      {
        title: "A free month",
        body: "ChurnZero's site does not mention a trial. Muster gives you a month free on your own data, no card.",
      },
      {
        title: "Agents that work today",
        body: "ChurnZero lists its AI CSM and Kit agents as coming soon. All 13 Muster agents are live on Pro.",
      },
    ],
    rows: [
      { label: "Pricing", muster: M.price, them: "Not published" },
      { label: "Free trial", muster: M.trial, them: "No trial mentioned on the site" },
      { label: "Time to value", muster: M.setup, them: "No setup time stated; onboarding support from their team" },
      {
        label: "AI",
        muster: M.ai,
        them: "Around 20 named AI agents. AI CSM and Kit are listed as coming soon",
      },
      { label: "AI and customers", muster: M.autonomy, them: "AI CSM is shown acting where you allow it, once released" },
      { label: "CRM", muster: M.crm, them: "Salesforce, HubSpot, Dynamics 365, Zoho and more" },
    ],
    pickThem:
      "Pick ChurnZero if you want a large catalogue of in-app and tech-touch features and are happy to buy through a sales process.",
    switching: {
      title: "Try Muster on your hardest accounts",
      body: "Connect your CRM and billing, let Muster watch the accounts your team has no time for, and compare what it catches during your free month.",
    },
    faqs: [
      {
        q: "How much does ChurnZero cost?",
        a: "ChurnZero does not publish pricing on its site. Muster is $49 a month on Starter, $99 on Growth and $625 on Pro, with 5 users included.",
      },
      {
        q: "Does Muster have AI agents like ChurnZero?",
        a: "Yes. Muster has 13 agents, including Watcher, Champion Guard, Renewal Manager and Expansion Finder. They draft the work and your CSMs approve it.",
      },
    ],
    sources: [
      { label: "ChurnZero AI", href: "https://churnzero.com/features/customer-success-ai/" },
      { label: "ChurnZero integrations", href: "https://churnzero.com/integrations/" },
    ],
  },
  {
    slug: "vitally",
    name: "Vitally",
    metaTitle: "Muster vs Vitally: Live in Days, Not Months",
    metaDescription:
      "Muster vs Vitally for B2B SaaS CS teams: a published flat price, a free month on your own data, and AI that watches every account and drafts the save.",
    h1: "Your first risk brief in 48 hours, not 1.9 months.",
    lede:
      "Vitally is a workspace your team runs every day. Muster does the watching for them: it reads every account, warns you early and drafts the save for approval.",
    reasons: [
      {
        title: "Days, not months",
        body: "Vitally's own pricing page cites 1.9 months to go live. Muster sends your first risk brief within 48 hours.",
      },
      {
        title: "A price on the page",
        body: "All three Vitally plans say “Request Pricing”. Muster starts at $49 a month, flat.",
      },
      {
        title: "It tells you, you don't ask",
        body: "Vitally's Quin answers questions and drafts emails. Muster's agents watch every account and come to you with what changed.",
      },
    ],
    rows: [
      { label: "Pricing", muster: M.price, them: "Not published. Tech-Touch, Hybrid-Touch and High-Touch all say “Request Pricing”" },
      { label: "Free trial", muster: M.trial, them: "No free trial; a trial sandbox with your data" },
      { label: "Time to value", muster: M.setup, them: "1.9 months to go live, per G2 data on Vitally's pricing page" },
      { label: "AI", muster: M.ai, them: "Vitally AI and the Quin assistant: Ask AI, summaries, drafted emails and follow-ups" },
      { label: "Proof", muster: M.proof, them: "Dashboards and reporting" },
      { label: "CRM", muster: M.crm, them: "Salesforce and HubSpot sync" },
    ],
    pickThem:
      "Pick Vitally if you want a flexible workspace and docs tool your team lives in all day, and you have time for a longer setup.",
    switching: {
      title: "Keep your workflow, add the watching",
      body: "Muster connects to the same CRM, billing and support tools. Start with a free month and see what it flags that you missed.",
    },
    faqs: [
      {
        q: "How long does Vitally take to set up?",
        a: "Vitally's pricing page cites 1.9 months to go live, based on G2 data. Muster sends your first risk brief within 48 hours of connecting your tools.",
      },
      {
        q: "Is Vitally pricing public?",
        a: "No. Vitally's plans say “Request Pricing”. Muster's prices are published: $49 a month on Starter, $99 on Growth and $625 on Pro.",
      },
    ],
    sources: [
      { label: "Vitally pricing", href: "https://www.vitally.io/pricing" },
      { label: "Vitally AI", href: "https://www.vitally.io/product/ai" },
    ],
  },
  {
    slug: "planhat",
    name: "Planhat",
    metaTitle: "Muster vs Planhat: Keep Your CRM, Add the Watching",
    metaDescription:
      "Muster vs Planhat: keep HubSpot or Salesforce as your CRM and add an AI assistant that watches every account and drafts the save. Published pricing, 1 month free.",
    h1: "Keep your CRM. Add the watching.",
    lede:
      "Planhat pitches itself as a CRM replacement. Muster works on top of the CRM you already have, so your sales team changes nothing and your CS team gets every account watched.",
    reasons: [
      {
        title: "No migration",
        body: "Planhat offers to migrate your commercial data onto its platform. Muster reads HubSpot or Salesforce where it is.",
      },
      {
        title: "Published price",
        body: "Planhat's pricing page only offers a demo. Muster starts at $49 a month, flat.",
      },
      {
        title: "A free month",
        body: "Planhat's site does not mention a trial. Muster gives you a month free, no card.",
      },
    ],
    rows: [
      { label: "Pricing", muster: M.price, them: "Not published; “Request a Demo”" },
      { label: "Free trial", muster: M.trial, them: "No trial mentioned on the site" },
      { label: "Role", muster: "An assistant on top of your CRM", them: "Positioned as a CRM replacement, or run alongside your CRM with two-way sync" },
      { label: "AI", muster: M.ai, them: "Pi, a customer agent built on Claude and Slack, with you in the loop" },
      { label: "Time to value", muster: M.setup, them: "Depends on migration or sync path" },
      { label: "CRM", muster: M.crm, them: "Two-way sync with Salesforce or HubSpot" },
    ],
    pickThem:
      "Pick Planhat if you want to move sales, CS and services onto one new system of record.",
    switching: {
      title: "Nothing to migrate",
      body: "Connect your CRM, billing and support tools in a few clicks. Your data stays where it is.",
    },
    faqs: [
      {
        q: "Do I need to replace my CRM to use Muster?",
        a: "No. Muster reads HubSpot or Salesforce and only writes back if you turn that on (Pro).",
      },
      {
        q: "How much does Planhat cost?",
        a: "Planhat does not publish prices. Muster is $49 a month on Starter, $99 on Growth and $625 on Pro.",
      },
    ],
    sources: [
      { label: "Planhat pricing", href: "https://www.planhat.com/pricing" },
      { label: "Planhat", href: "https://www.planhat.com/" },
    ],
  },
  {
    slug: "hubspot",
    name: "HubSpot",
    metaTitle: "Muster vs HubSpot Customer Success Workspace",
    metaDescription:
      "Already on HubSpot? Compare HubSpot's Customer Success Workspace with adding Muster: AI that watches every account across CRM, billing, support and email, with reasons.",
    h1: "Keep HubSpot. Let Muster do the watching.",
    lede:
      "HubSpot's Customer Success Workspace needs Service Hub Professional seats and gives you health scores inside HubSpot. Muster reads HubSpot plus billing, tickets, email and calls, and tells you what changed and why.",
    reasons: [
      {
        title: "One flat price for the team",
        body: "Service Hub Professional is $90 to $100 per seat per month, plus a required $1,500 onboarding fee. Muster is $49 a month for 5 users on Starter.",
      },
      {
        title: "Reasons, not just a status",
        body: "HubSpot health scores are healthy, neutral or at risk. Muster's health has 6 parts, and every score links to its proof.",
      },
      {
        title: "Beyond the CRM",
        body: "Muster joins HubSpot with Stripe, Chargebee, Zendesk, Freshdesk, email and calls on one account view.",
      },
    ],
    rows: [
      {
        label: "Price",
        muster: M.price,
        them: "Service Hub Professional, $90 to $100 per seat per month, plus a required $1,500 one-time onboarding fee",
      },
      { label: "Free trial", muster: M.trial, them: "Free CRM plan; the CS Workspace needs Professional or Enterprise" },
      { label: "Health", muster: "6 parts with reasons, every score linked to its proof. AI can propose your model from your churn history (Pro)", them: "Healthy, neutral or at-risk status with alerts" },
      { label: "Data it reads", muster: "CRM, billing, support, product usage, email, calendar and calls", them: "HubSpot CRM data" },
      { label: "AI and customers", muster: M.autonomy, them: "Customer Agent answers customers on its own across channels" },
    ],
    pickThem:
      "Stay with HubSpot alone if you have a handful of accounts and one person who knows them all.",
    switching: {
      title: "Nothing changes in HubSpot",
      body: "Muster reads HubSpot and writes back only if you turn it on. Your team keeps working where it works today.",
    },
    faqs: [
      {
        q: "Does Muster replace HubSpot?",
        a: "No. Muster works on top of HubSpot. It reads your CRM alongside billing, support and email, and drafts the work for your CSMs.",
      },
      {
        q: "What does HubSpot's Customer Success Workspace cost?",
        a: "It needs Service Hub Professional or Enterprise seats. Professional is $90 to $100 per seat per month, plus a required $1,500 one-time onboarding fee.",
      },
    ],
    sources: [
      { label: "HubSpot Service Hub pricing", href: "https://www.hubspot.com/pricing/service" },
      {
        label: "HubSpot Customer Success Workspace",
        href: "https://knowledge.hubspot.com/customer-success/use-the-customer-success-workspace",
      },
    ],
  },
  {
    slug: "spreadsheets",
    name: "Spreadsheets",
    metaTitle: "Muster vs Spreadsheets for Customer Success",
    metaDescription:
      "Still tracking customer health in a spreadsheet? Muster watches every account every day across CRM, billing, support and email, and drafts the save for approval.",
    h1: "Your spreadsheet can't watch 200 accounts. Muster can.",
    lede:
      "A spreadsheet is free and flexible, and it is out of date the moment you close it. Muster updates every account every day and tells you which ones need you, and why.",
    reasons: [
      {
        title: "Always current",
        body: "No more Monday exports. Muster reads your CRM, billing and support tools continuously.",
      },
      {
        title: "It notices for you",
        body: "A quiet champion or a slow usage slide never shows up in a cell. Muster flags it the week it starts.",
      },
      {
        title: "It drafts the next step",
        body: "Every flag comes with a drafted email or task, waiting for your approval.",
      },
    ],
    rows: [
      { label: "Price", muster: "From $49 a month, flat, 5 to 20 users included", them: "Free" },
      { label: "Updates", muster: "Every day, from your connected tools", them: "When someone exports and pastes" },
      { label: "Warning signs", muster: "Flags with reasons and links to the evidence", them: "Whatever you remember to check" },
      { label: "Next step", muster: "Drafted email or task, waiting for approval", them: "You write it" },
      { label: "Time to start", muster: "Start from the same CSV. First risk brief within 48 hours", them: "Already there" },
    ],
    pickThem: "Stay on a spreadsheet if you have a handful of accounts and one person who knows them all.",
    switching: {
      title: "Start from your spreadsheet",
      body: "Upload the CSV you already have. Connect your CRM and billing later, when you are ready.",
    },
    faqs: [
      {
        q: "Can I start from a CSV?",
        a: "Yes. Upload your current account list and Muster starts watching. Add your CRM, billing and support tools whenever you like.",
      },
      {
        q: "When does a spreadsheet stop working?",
        a: "Usually once one person can no longer keep every account in their head, often somewhere past 50 accounts.",
      },
    ],
    sources: [],
  },
];

export const competitorBySlug = (slug: string) => COMPETITORS.find((c) => c.slug === slug);
