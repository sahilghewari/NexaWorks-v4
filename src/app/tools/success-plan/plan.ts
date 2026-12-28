import { z } from "zod";

/** Input limits, shared by the page and the API route. 80,000 characters is roughly a 90 minute call. */
export const MIN_CHARS = 400;
export const MAX_CHARS = 80_000;

const source = z
  .enum(["call", "suggested"])
  .describe("'call' only if it was said on the call. Otherwise 'suggested'.");
const quote = z
  .string()
  .describe("For 'call' items: a short passage copied word for word from the transcript, under 25 words. Otherwise an empty string.");

export const PlanSchema = z.object({
  usable: z.boolean().describe("false if the text is not a conversation or notes about a customer"),
  problem: z.string().describe("If usable is false, one plain sentence on what is missing. Otherwise an empty string."),
  customer: z.string().describe("The customer's company name, or 'Your customer' if it is never named"),
  goal: z.string().describe("The one result the customer is paying for, in one sentence, with numbers and date if given"),
  why: z.string().describe("Why it matters to their business, in one sentence"),
  outcomes: z.array(
    z.object({
      title: z.string(),
      baseline: z.string().describe("Where they are today. 'Not known yet' if it was never said."),
      target: z.string().describe("Where they want to be. 'Not agreed yet' if it was never said."),
      due: z.string().describe("The date or event as said. 'No date yet' if it was never said."),
      source,
      quote,
    }),
  ),
  actions: z.array(
    z.object({
      task: z.string(),
      owner: z.string().describe("The person named as owner. 'No owner yet' if nobody took it."),
      due: z.string().describe("As said on the call. 'No date yet' if it was never said."),
      source,
      quote,
    }),
  ),
  people: z.array(
    z.object({
      name: z.string(),
      role: z.string(),
      stance: z.enum(["champion", "supportive", "neutral", "doubtful", "not met yet"]),
      note: z.string().describe("What this person cares about, in one short sentence"),
    }),
  ),
  risks: z.array(
    z.object({
      title: z.string(),
      level: z.enum(["high", "medium", "low"]),
      detail: z.string(),
      next: z.string().describe("The single best next step to deal with it"),
      quote,
    }),
  ),
  questions: z.array(
    z.object({
      ask: z.string().describe("A question to ask on the next call, worded as you would say it"),
      why: z.string().describe("The gap in the plan it fills, in a few words"),
    }),
  ),
  email: z.object({ subject: z.string(), body: z.string() }),
});

export type Plan = z.infer<typeof PlanSchema>;

const flat = (s: string) =>
  s
    .toLowerCase()
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201c\u201d]/g, '"')
    .replace(/[^a-z0-9\u00c0-\uffff]+/g, " ")
    .trim();

/**
 * Every "from the call" label has to be backed by words that are in the transcript. Anything that is not
 * becomes a suggestion, so a made-up quote never reaches the page.
 */
export function checkEvidence(plan: Plan, transcript: string): Plan {
  const hay = ` ${flat(transcript)} `;
  const real = (q: string) => {
    const f = flat(q);
    return f.length > 0 && hay.includes(` ${f} `);
  };
  const checked = <T extends { source: "call" | "suggested"; quote: string }>(item: T): T =>
    item.source === "call" && real(item.quote) ? item : { ...item, source: "suggested", quote: "" };
  return {
    ...plan,
    outcomes: plan.outcomes.map(checked),
    actions: plan.actions.map(checked),
    risks: plan.risks.map((r) => (real(r.quote) ? r : { ...r, quote: "" })),
  };
}

/** The version that is safe to send: no risks, open questions, quotes or notes about people. */
export function customerCopy(p: Plan): Plan {
  return { ...p, people: p.people.map((x) => ({ ...x, note: "" })), risks: [], questions: [] };
}

export function planToText(p: Plan, forCustomer = false) {
  if (forCustomer) p = customerCopy(p);
  const tag = (s: string) => (s === "suggested" && !forCustomer ? " (suggested)" : "");
  const list = (title: string, rows: string[]) => (rows.length ? [title, ...rows.map((r) => `- ${r}`), ""] : []);
  return [
    `Success plan: ${p.customer}`,
    "",
    `Goal: ${p.goal}`,
    p.why,
    "",
    ...list("Outcomes", p.outcomes.map((o) => `${o.title}. Today: ${o.baseline}. Target: ${o.target}. Due: ${o.due}${tag(o.source)}`)),
    ...list("Next steps", p.actions.map((a) => `${a.task}. Owner: ${a.owner}. Due: ${a.due}${tag(a.source)}`)),
    ...list("People", p.people.map((x) => forCustomer ? `${x.name}, ${x.role}` : `${x.name}, ${x.role} (${x.stance}). ${x.note}`)),
    ...list("Risks", p.risks.map((r) => `${r.title} (${r.level}). ${r.detail} Next step: ${r.next}`)),
    ...list("Ask on the next call", p.questions.map((q) => q.ask)),
  ]
    .join("\n")
    .trim();
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Plain HTML with real tables, so it pastes cleanly into Google Docs, Word and Notion. */
export function planToHtml(p: Plan, forCustomer = false) {
  if (forCustomer) p = customerCopy(p);
  const cut = (cells: string[], keep: number) => (forCustomer ? cells.slice(0, keep) : cells);
  const row = (cells: string[], el = "td") =>
    `<tr>${cells.map((c) => `<${el} style="border:1px solid #d5cfc2;padding:6px 10px;text-align:left;vertical-align:top">${esc(c)}</${el}>`).join("")}</tr>`;
  const table = (title: string, head: string[], rows: string[][]) =>
    rows.length
      ? `<h2>${title}</h2><table style="border-collapse:collapse;width:100%">${row(head, "th")}${rows.map((r) => row(r)).join("")}</table>`
      : "";
  const from = (s: string) => (s === "suggested" ? "Suggested" : "From the call");
  return [
    `<h1>Success plan: ${esc(p.customer)}</h1>`,
    `<p><strong>Goal:</strong> ${esc(p.goal)}</p><p>${esc(p.why)}</p>`,
    table("Outcomes", cut(["Outcome", "Today", "Target", "Due", "Source"], 4), p.outcomes.map((o) => cut([o.title, o.baseline, o.target, o.due, from(o.source)], 4))),
    table("Next steps", cut(["Step", "Owner", "Due", "Source"], 3), p.actions.map((a) => cut([a.task, a.owner, a.due, from(a.source)], 3))),
    table("People", cut(["Name", "Role", "Stance", "Cares about"], 2), p.people.map((x) => cut([x.name, x.role, x.stance, x.note], 2))),
    table("Risks", ["Risk", "Level", "Detail", "Next step"], p.risks.map((r) => [r.title, r.level, r.detail, r.next])),
    p.questions.length ? `<h2>Ask on the next call</h2><ul>${p.questions.map((q) => `<li>${esc(q.ask)}</li>`).join("")}</ul>` : "",
  ].join("");
}

/** Removes the timing lines from .vtt and .srt caption files. */
export function cleanTranscript(text: string) {
  if (!text.includes("-->")) return text.trim();
  return text
    .replace(/^\uFEFF?WEBVTT.*$/m, "")
    .replace(/^\d+\s*$/gm, "")
    .replace(/^.*\d{2}:\d{2}[.,]\d{3}\s*-->.*$/gm, "")
    .replace(/<\/?v[^>]*>|<\/?c[^>]*>/g, (t) => (t.startsWith("<v ") ? `${t.slice(3, -1)}: ` : ""))
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}
