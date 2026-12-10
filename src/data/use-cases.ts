/**
 * Use-case pages (/use-cases/[slug]). One page per warning sign a CS team needs to catch.
 * Every product claim here must match src/app/pricing/plans.ts. No customer results are
 * claimed: we have none published yet. No em dashes in any copy.
 */

export type SignalLink = { label: string; href: string };

export type UseCase = {
  slug: string;
  /** Short name used in nav, cards and breadcrumbs. */
  name: string;
  /** <title> without the site suffix. Keep under ~55 characters. */
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  /** One or two sentences under the H1. */
  lede: string;
  /** Why teams miss it today. */
  problem: { title: string; body: string }[];
  /** What Muster watches, in plain words. */
  watches: string[];
  /** The agent(s) that own this job. */
  agents: string[];
  /** What happens, in order. */
  steps: { title: string; body: string }[];
  /** What Muster will never do here on its own. */
  never: string[];
  /** Which plan includes it. */
  plan: string;
  signals: SignalLink[];
  faqs: { q: string; a: string }[];
};

const S = (label: string, page: string, slug: string): SignalLink => ({
  label,
  href: `/signals/${page}#${slug}`,
});

export const USE_CASES: UseCase[] = [
  {
    slug: "renewal-risk",
    name: "Renewal risk",
    metaTitle: "Renewal Risk: Catch At-Risk Renewals Early",
    metaDescription:
      "Muster watches every renewal for 12 months out, flags the ones showing warning signs while there is still time, and drafts the save for your CSM to approve.",
    eyebrow: "Use case · Renewal risk",
    h1: "Know which renewals are in trouble while you can still save them.",
    lede:
      "Most renewals are lost months before the date. Muster watches every renewal coming up, tells you which ones are slipping and why, and drafts the next step for your CSM to approve.",
    problem: [
      {
        title: "The warning signs live in five tools",
        body: "A quieter champion in email, more tickets in Zendesk, fewer logins in the product and a late invoice in Stripe can all point at the same renewal. Nobody sees them together.",
      },
      {
        title: "Big accounts get the attention",
        body: "CSMs spend their week on the largest and loudest accounts. The mid-sized renewal that went quiet gets noticed when the cancellation email arrives.",
      },
      {
        title: "Reviews start too late",
        body: "A renewal check at 30 days out leaves no room to fix adoption, find a new sponsor or rebuild value.",
      },
    ],
    watches: [
      "Every renewal date for the next 12 months, from your CRM or billing",
      "Health across 6 parts: adoption, engagement, support, relationship, commercial and sentiment",
      "Champion and sponsor activity in email, calls and meetings",
      "Ticket spikes, severity and reopened tickets in the run-up to renewal",
      "Late payments, seat cuts and requests for shorter terms",
    ],
    agents: ["Renewal Manager", "Watcher", "Health Analyst"],
    steps: [
      {
        title: "Spot it",
        body: "Renewal Radar ranks every renewal in the next 12 months by money and risk. An account moves up when two or more warning signs show at once.",
      },
      {
        title: "Explain it",
        body: "Each flag lists its reasons, and every reason links to the email, ticket or invoice behind it. No evidence, no flag.",
      },
      {
        title: "Draft the save",
        body: "Renewal Manager writes a one-page Renewal Brief and drafts the outreach. It waits in Approvals until your CSM says yes.",
      },
      {
        title: "Check it worked",
        body: "The Did It Work? ledger follows each flag to its result at 7, 30 and 90 days, so you learn which saves actually save.",
      },
    ],
    never: [
      "Offer a discount, change a price or agree contract terms",
      "Reply to anything about cancellation, legal, pricing or complaints",
      "Email a customer without approval, unless you turn on auto-send for a safe step",
    ],
    plan: "Renewal Radar, Renewal Brief and the Renewal Manager agent are on Pro. Health with reasons and the Today queue are on every plan.",
    signals: [
      S("Renewal close-date slippage", "crm", "renewal-close-date-slippage"),
      S("Support cases spike pre-renewal", "crm", "support-cases-spike-pre-renewal"),
      S("Renewal thread moves to procurement", "email-slack", "renewal-thread-to-procurement"),
      S("Shorter term requested", "billing-payments", "shorter-term-requested"),
    ],
    faqs: [
      {
        q: "How far ahead does Muster look?",
        a: "Twelve months. Renewal Radar shows every renewal in that window, ranked by money and risk, so you can start on the hard ones early.",
      },
      {
        q: "Where do renewal dates come from?",
        a: "Your CRM (HubSpot or Salesforce) or your billing tool (Stripe or Chargebee). You can also start from a CSV.",
      },
      {
        q: "Will it email my customers by itself?",
        a: "No. Every customer email is a draft that waits for your approval. On Pro you can choose to auto-send safe steps, with guards that block pricing, legal, cancellation and complaint topics.",
      },
    ],
  },
  {
    slug: "renewal-forecast",
    name: "Renewal forecast",
    metaTitle: "Renewal Forecast With Reasons for CS Teams",
    metaDescription:
      "A renewal forecast your CS team can explain: every account's likely outcome with the reasons behind it, a revenue view of what is at risk, and a weekly digest for leaders.",
    eyebrow: "Use case · Renewal forecast",
    h1: "A renewal forecast you can explain line by line.",
    lede:
      "Stop rebuilding the renewal spreadsheet every month. Muster forecasts each renewal with the reasons behind it and keeps a revenue view of what is at risk, saved and lost.",
    problem: [
      {
        title: "Forecasts are gut feel",
        body: "Most renewal forecasts are a CSM's best guess typed into a CRM field. When the number moves, nobody can say why.",
      },
      {
        title: "The spreadsheet is always stale",
        body: "Someone exports the CRM, joins billing by hand and updates it before the leadership meeting. By next week it is out of date.",
      },
      {
        title: "Leaders get the number, not the story",
        body: "A CS leader needs to know which accounts drive the risk and what the team is doing about them, not just a total.",
      },
    ],
    watches: [
      "Renewal dates, contract values and terms from CRM and billing",
      "Each account's health and the reasons behind it",
      "What your CSMs think: mark any account “actually fine” or “worried” with CSM Pulse",
      "Expansion, contraction and churn in billing, for the ARR waterfall",
    ],
    agents: ["Renewal Manager", "Leader Reporter"],
    steps: [
      {
        title: "Forecast every renewal",
        body: "Each renewal gets a likely outcome with the reasons behind it, pulled from health, engagement and billing.",
      },
      {
        title: "Add your team's judgement",
        body: "CSMs can mark an account “actually fine” or “worried”. Their view sits next to the data, so the forecast reflects both.",
      },
      {
        title: "See the money",
        body: "The revenue view shows an ARR waterfall: what renewed, what expanded, what shrank and what was lost.",
      },
      {
        title: "Brief your leaders",
        body: "Leader Reporter sends a weekly digest and keeps ready-made reports, so the CS lead walks into every review with the story behind the number.",
      },
    ],
    never: [
      "Change a forecast or a CRM field without your say-so",
      "Hide where a number came from: every line links to its source",
    ],
    plan: "The renewal forecast, revenue view, weekly leader digest and reports are on Pro.",
    signals: [
      S("Renewal close-date slippage", "crm", "renewal-close-date-slippage"),
      S("Seats or modules cut", "billing-payments", "seats-modules-cut"),
      S("Discount pressure escalates", "billing-payments", "discount-pressure-escalates"),
    ],
    faqs: [
      {
        q: "Is the forecast a black-box score?",
        a: "No. Each account's forecast shows its reasons, and each reason links to the record behind it.",
      },
      {
        q: "Who is the revenue view for?",
        a: "The CS lead. It shows renewed, expanded, contracted and lost ARR, and which accounts drove each line, so you can report on retention without a spreadsheet.",
      },
      {
        q: "Does it write back to our CRM?",
        a: "Only if you turn it on. CRM write-back to HubSpot and Salesforce is available on Pro and is off by default.",
      },
    ],
  },
  {
    slug: "champion-gone-quiet",
    name: "Champion gone quiet",
    metaTitle: "Champion Gone Quiet: Spot Champion Loss Early",
    metaDescription:
      "When your main contact goes silent, changes role or leaves, Muster notices, tells your CSM, and drafts the outreach to rebuild the relationship before the renewal.",
    eyebrow: "Use case · Champion gone quiet",
    h1: "Notice when your champion goes quiet, before the renewal does.",
    lede:
      "Losing your champion is one of the most common reasons a renewal falls apart. Muster watches the people, not just the account, and drafts the outreach to rebuild the relationship.",
    problem: [
      {
        title: "Silence does not trigger an alert",
        body: "An angry email gets a reply. A champion who simply stops answering looks like nothing at all.",
      },
      {
        title: "Role changes happen out of sight",
        body: "Your sponsor moves teams or leaves the company, and the first you hear is an unknown name on the renewal thread.",
      },
      {
        title: "One contact is a single point of failure",
        body: "Many accounts rest on one relationship. When that person goes, so does the context of why they bought.",
      },
    ],
    watches: [
      "Reply times compared with that person's own normal",
      "Fewer people on email threads and meetings",
      "A sponsor who stops attending calls or skips reviews",
      "Bounced emails, new titles and new names appearing late",
    ],
    agents: ["Champion Guard", "Outreach Agent"],
    steps: [
      {
        title: "Notice the change",
        body: "Champion Guard compares each contact with their own usual pattern, so a slow replier is not flagged but a fast one going silent is.",
      },
      {
        title: "Tell the CSM why",
        body: "The flag shows exactly what changed: the last reply, the missed meetings, the bounced email.",
      },
      {
        title: "Draft the outreach",
        body: "A short, personal check-in to the champion, or an introduction note to a new stakeholder. It waits in Approvals.",
      },
    ],
    never: [
      "Contact anyone at the customer without approval",
      "Guess at a role change it has no evidence for",
    ],
    plan: "Champion Guard is on every plan, including Starter.",
    signals: [
      S("Champion goes quiet", "crm", "champion-goes-quiet"),
      S("Executive sponsor change", "crm", "executive-sponsor-change"),
      S("Champion reply latency doubles", "email-slack", "champion-reply-latency-doubles"),
      S("Thread participants shrink", "email-slack", "thread-participants-shrink"),
      S("Sponsor stops attending calls", "call-transcripts", "sponsor-stops-attending"),
    ],
    faqs: [
      {
        q: "How does Muster know a champion has gone quiet?",
        a: "It compares each contact with their own normal reply time and meeting habits, using your connected email, calendar and calls.",
      },
      {
        q: "Does it read our email?",
        a: "Only the mailboxes you connect, and only to watch your accounts. Your data is never used to train AI models.",
      },
      {
        q: "Is this on the Starter plan?",
        a: "Yes. Champion Guard is one of the 5 agents on Starter.",
      },
    ],
  },
  {
    slug: "declining-usage",
    name: "Declining usage",
    metaTitle: "Declining Product Usage: Catch Adoption Drops",
    metaDescription:
      "Muster compares each account's product usage with its own normal, flags real drops in the week they start, explains what changed, and drafts a check-in for approval.",
    eyebrow: "Use case · Declining usage",
    h1: "Catch the usage drop in the week it starts.",
    lede:
      "Usage rarely falls off a cliff. It slides. Muster compares every account with its own normal, flags real drops early and tells your CSM what changed.",
    problem: [
      {
        title: "Fixed thresholds lie",
        body: "A rule like “under 10 logins a week” flags small, healthy accounts and misses a large account that halved.",
      },
      {
        title: "Usage data sits with product",
        body: "Mixpanel or Amplitude knows. The CSM, working from the CRM, does not.",
      },
      {
        title: "Nobody looks until renewal",
        body: "A slow slide over three months is easy to miss week to week and obvious in hindsight.",
      },
    ],
    watches: [
      "Active users compared with the account's own usual month",
      "Feature breadth: fewer features used over time",
      "Power users who stop logging in",
      "Seat utilisation and API or integration volume",
    ],
    agents: ["Adoption Coach", "Watcher"],
    steps: [
      {
        title: "Measure against its own normal",
        body: "Each account is compared with its own history, not a one-size threshold.",
      },
      {
        title: "Explain the drop",
        body: "The flag shows which users and features fell away, and since when.",
      },
      {
        title: "Draft the check-in",
        body: "Adoption Coach drafts a short note or a training offer aimed at what actually dropped. It waits in Approvals.",
      },
    ],
    never: [
      "Email end users directly without approval",
      "Treat a planned seasonal dip as risk once your CSM marks it “actually fine”",
    ],
    plan: "Adoption Coach and product analytics connections (Mixpanel, Amplitude, Segment, Usage API) are on Pro. Health with an adoption part is on every plan.",
    signals: [
      S("Core user activity drop", "product-usage", "core-user-activity-drop"),
      S("Feature breadth narrows", "product-usage", "feature-breadth-narrows"),
      S("Power-user attrition", "product-usage", "power-user-attrition"),
      S("Seat utilization falls", "product-usage", "seat-utilization-falls"),
    ],
    faqs: [
      {
        q: "Which product analytics tools work?",
        a: "Mixpanel, Amplitude, Segment, or your own data through the Usage API. These are on the Pro plan.",
      },
      {
        q: "What if usage is seasonal?",
        a: "Your CSM can mark the account “actually fine” with CSM Pulse, and that judgement sits next to the data.",
      },
    ],
  },
  {
    slug: "onboarding-stalled",
    name: "Onboarding stalled",
    metaTitle: "Stalled Onboarding: Keep New Customers Moving",
    metaDescription:
      "Muster tracks onboarding plans and time to value, flags new customers who stall, and drafts the nudge or hands the account to a person before the first renewal is at risk.",
    eyebrow: "Use case · Onboarding stalled",
    h1: "Spot a stalled onboarding before it becomes a lost renewal.",
    lede:
      "Customers who never reach value rarely renew. Muster tracks each onboarding against its plan, flags the ones that stall and drafts the nudge.",
    problem: [
      {
        title: "The handoff drops context",
        body: "Sales promised things in the deal. The CSM starts onboarding without knowing what they were.",
      },
      {
        title: "Stalls look like patience",
        body: "A customer who has not finished setup in three weeks might be busy, or might have given up.",
      },
      {
        title: "Time to value is not measured",
        body: "Without a target, nobody knows an onboarding is late until the customer says so.",
      },
    ],
    watches: [
      "Onboarding milestones against the plan and the target date",
      "New teams or users who were invited but never activated",
      "Promises made during the sale and the handoff",
      "Silence from the customer's project lead",
    ],
    agents: ["Onboarding Manager", "Promise Keeper"],
    steps: [
      {
        title: "Start from the handoff",
        body: "The sales-to-CS handoff brings the deal's promises and goals into the onboarding plan.",
      },
      {
        title: "Track time to value",
        body: "Each milestone has a date. Muster flags the account when it falls behind.",
      },
      {
        title: "Nudge, then escalate",
        body: "Onboarding Manager drafts a nudge for approval. If it gets no reply, the account is handed to a person.",
      },
    ],
    never: [
      "Promise a feature or date on your behalf",
      "Keep nudging a customer who has gone quiet: it hands over to a person",
    ],
    plan: "Onboarding plans, time-to-value tracking and the sales-to-CS handoff are on Pro. Promise Keeper is on every plan.",
    signals: [
      S("New team activation stalls", "product-usage", "new-team-activation-stalls"),
      S("Value rituals skipped", "email-slack", "value-rituals-skipped"),
    ],
    faqs: [
      {
        q: "Can we use our own onboarding plan?",
        a: "Yes. Set your milestones and target dates, and Muster tracks each new customer against them.",
      },
      {
        q: "What does Promise Keeper do?",
        a: "It tracks what your team promised a customer, by when, and flags anything about to be missed.",
      },
    ],
  },
  {
    slug: "failed-payments",
    name: "Failed payments",
    metaTitle: "Failed Payments: Stop Involuntary Churn",
    metaDescription:
      "Muster reads Stripe and Chargebee for failed payments, late invoices and dunning, tells the CSM which accounts are affected and drafts a friendly note for approval.",
    eyebrow: "Use case · Failed payments",
    h1: "Don't lose a customer to an expired card.",
    lede:
      "Some churn has nothing to do with value. Muster reads your billing for failed payments and late invoices, and drafts a friendly note before the account lapses.",
    problem: [
      {
        title: "Billing and CS don't talk",
        body: "Finance sees the failed payment. The CSM, who has the relationship, often does not.",
      },
      {
        title: "Automatic dunning is impersonal",
        body: "A system email about a failed card is easy to ignore. A note from the person they know is not.",
      },
      {
        title: "Late payment can mean more",
        body: "Days-to-pay creeping up is often an early sign of a budget review, not just admin.",
      },
    ],
    watches: [
      "Failed payments and dunning events in Stripe or Chargebee",
      "Invoices paid later than that account usually pays",
      "Seat or module cuts and disputed true-ups",
    ],
    agents: ["Watcher", "Outreach Agent"],
    steps: [
      {
        title: "See it in the account",
        body: "Billing events show on the account timeline next to emails, tickets and usage.",
      },
      {
        title: "Tell the right person",
        body: "The owning CSM sees the failed payment in their Today queue, ranked by money and urgency.",
      },
      {
        title: "Draft a personal note",
        body: "A short, friendly email from the CSM. It waits in Approvals.",
      },
    ],
    never: [
      "Retry a charge, move money or change a subscription",
      "Mention pricing changes or discounts",
    ],
    plan: "Stripe and Chargebee connections are on every plan, including Starter.",
    signals: [
      S("Late payments start", "billing-payments", "late-payments-start"),
      S("Dunning events increase", "billing-payments", "dunning-events-increase"),
      S("True-up disputes", "billing-payments", "true-up-disputes"),
    ],
    faqs: [
      {
        q: "Which billing tools are supported?",
        a: "Stripe and Chargebee, on every plan. You can also start from a CSV.",
      },
      {
        q: "Can Muster change anything in Stripe?",
        a: "No. It reads billing data to watch your accounts. It never retries charges or changes subscriptions.",
      },
    ],
  },
  {
    slug: "expansion-signals",
    name: "Expansion signals",
    metaTitle: "Expansion Signals: Find Upsell Moments in CS",
    metaDescription:
      "Muster spots accounts ready to grow, such as seat pressure, new teams and rising usage, keeps an expansion pipeline and drafts the conversation opener for approval.",
    eyebrow: "Use case · Expansion signals",
    h1: "Find the accounts ready to grow, not just the ones at risk.",
    lede:
      "Retention is half the job. Muster also spots seat pressure, new teams and rising usage, keeps an expansion pipeline and drafts the opener for your CSM.",
    problem: [
      {
        title: "Risk crowds out growth",
        body: "CSMs spend their time firefighting. Healthy accounts that are ready to buy more get no attention.",
      },
      {
        title: "Growth signals are scattered",
        body: "Seats near the limit live in billing, new teams in product usage, a new project in an email thread.",
      },
      {
        title: "Timing is everything",
        body: "Ask too early and it feels pushy. Too late and they found a workaround.",
      },
    ],
    watches: [
      "Seats close to the plan limit",
      "New teams or departments starting to use the product",
      "Usage growing faster than the account's usual pace",
      "Expansion deals that stall in the CRM",
    ],
    agents: ["Expansion Finder", "Outreach Agent"],
    steps: [
      {
        title: "Spot the moment",
        body: "Expansion Finder flags accounts showing real signs of growth, with the evidence.",
      },
      {
        title: "Track the pipeline",
        body: "Flagged accounts move into an expansion pipeline next to your revenue view.",
      },
      {
        title: "Draft the opener",
        body: "A short note that starts the conversation around what the customer is already doing. It waits in Approvals.",
      },
    ],
    never: [
      "Quote a price, offer a discount or agree terms",
      "Contact a customer with an open complaint about expansion",
    ],
    plan: "Expansion Finder and the expansion pipeline are on Pro.",
    signals: [
      S("Stalled expansion pipeline", "crm", "stalled-expansion-pipeline"),
    ],
    faqs: [
      {
        q: "Does Muster sell for us?",
        a: "No. It finds the moment and drafts the opener. Your team runs the conversation and owns any pricing.",
      },
      {
        q: "Which plan has expansion?",
        a: "Pro, which includes Expansion Finder, the expansion pipeline and the revenue view.",
      },
    ],
  },
];

export const useCaseBySlug = (slug: string) => USE_CASES.find((u) => u.slug === slug);
