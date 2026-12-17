/**
 * Muster ROI model. Pure functions so the numbers can be checked in isolation.
 *
 * Gain = churned revenue Muster helps save + CSM time handed back.
 * Cost = the Muster plan the account count lands on, plus extra users above the 5 included.
 * Every assumption is an input the visitor can change; nothing is hidden.
 */

export type ScenarioId = "conservative" | "expected" | "strong";

export const SCENARIOS: Record<ScenarioId, { label: string; churnCut: number; hoursSaved: number }> = {
  conservative: { label: "Conservative", churnCut: 10, hoursSaved: 4 },
  expected: { label: "Expected", churnCut: 20, hoursSaved: 8 },
  strong: { label: "Strong", churnCut: 30, hoursSaved: 12 },
};

export type Inputs = {
  accounts: number; // customer accounts managed
  acv: number; // average yearly revenue per account, $
  churn: number; // % of revenue lost to churn per year
  csms: number; // people who use Muster (CSMs and leads)
  csmCost: number; // fully loaded yearly cost per CSM, $
  churnCut: number; // % of that churn Muster helps prevent
  hoursSaved: number; // hours saved per CSM per week
};

export const DEFAULT_INPUTS: Inputs = {
  accounts: 200,
  acv: 20000,
  churn: 12,
  csms: 4,
  csmCost: 90000,
  churnCut: SCENARIOS.expected.churnCut,
  hoursSaved: SCENARIOS.expected.hoursSaved,
};

/** Yearly Muster price. Flat plans; yearly billing is ten months' price. */
const PLANS = [
  { name: "Starter", maxAccounts: 20, monthly: 49, includedUsers: 5 },
  { name: "Growth", maxAccounts: 50, monthly: 99, includedUsers: 10 },
  { name: "Pro", maxAccounts: 500, monthly: 625, includedUsers: 20 },
] as const;
const EXTRA_USER_MONTHLY = 20;
const WORK_WEEK_HOURS = 40;

export type Plan =
  | { name: "Starter" | "Growth" | "Pro"; yearly: number; base: number; extraUsers: number; extraUsersCost: number }
  | { name: "Enterprise" };

export function planFor(accounts: number, users: number): Plan {
  const plan = PLANS.find((p) => accounts <= p.maxAccounts);
  if (!plan) return { name: "Enterprise" };
  const base = plan.monthly * 12;
  const extraUsers = Math.max(0, users - plan.includedUsers);
  const extraUsersCost = extraUsers * EXTRA_USER_MONTHLY * 12;
  return { name: plan.name, yearly: base + extraUsersCost, base, extraUsers, extraUsersCost };
}

export type Result = {
  revenueAtRisk: number;
  revenueSaved: number;
  hoursBack: number; // per year, whole team
  timeValue: number;
  fteEquivalent: number;
  gain: number;
  plan: Plan;
  net: number | null;
  roiMultiple: number | null;
  paybackDays: number | null;
};

export const WORK_WEEKS = 46;

export function calculate(i: Inputs): Result {
  const revenueAtRisk = i.accounts * i.acv * (i.churn / 100);
  const revenueSaved = revenueAtRisk * (i.churnCut / 100);
  const share = Math.min(i.hoursSaved, WORK_WEEK_HOURS) / WORK_WEEK_HOURS;
  const timeValue = i.csms * i.csmCost * share;
  const hoursBack = i.csms * i.hoursSaved * WORK_WEEKS;
  const fteEquivalent = i.csms * share;
  const gain = revenueSaved + timeValue;
  const plan = planFor(i.accounts, i.csms);
  if (plan.name === "Enterprise" || plan.yearly <= 0) {
    return { revenueAtRisk, revenueSaved, hoursBack, timeValue, fteEquivalent, gain, plan, net: null, roiMultiple: null, paybackDays: null };
  }
  const net = gain - plan.yearly;
  const roiMultiple = gain / plan.yearly;
  const paybackDays = gain > 0 ? Math.max(1, Math.ceil((plan.yearly / gain) * 365)) : null;
  return { revenueAtRisk, revenueSaved, hoursBack, timeValue, fteEquivalent, gain, plan, net, roiMultiple, paybackDays };
}

export function usd(n: number): string {
  const abs = Math.abs(n);
  const s =
    abs >= 1_000_000
      ? `$${(abs / 1_000_000).toFixed(abs >= 10_000_000 ? 1 : 2).replace(/\.?0+$/, "")}M`
      : `$${Math.round(abs).toLocaleString("en-US")}`;
  return n < 0 ? `-${s}` : s;
}

export function usdFull(n: number): string {
  return `${n < 0 ? "-" : ""}$${Math.round(Math.abs(n)).toLocaleString("en-US")}`;
}

/** Short keys for shareable links. */
export const URL_KEYS: Record<keyof Inputs, string> = {
  accounts: "a",
  acv: "v",
  churn: "c",
  csms: "u",
  csmCost: "s",
  churnCut: "r",
  hoursSaved: "h",
};
