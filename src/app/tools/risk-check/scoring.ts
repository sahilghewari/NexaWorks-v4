/**
 * Free risk check: scores an uploaded account list in the browser. Nothing is sent anywhere.
 * The rules are deliberately simple and explained on the page, so every score has its reasons.
 */

export type Field =
  | "account"
  | "arr"
  | "renewal"
  | "lastContact"
  | "usageChange"
  | "tickets"
  | "failedPayments"
  | "championLeft"
  | "nps"
  | "health";

export const FIELDS: { key: Field; label: string; hint: string; aliases: string[] }[] = [
  { key: "account", label: "Account name", hint: "Required", aliases: ["account", "account name", "company", "company name", "customer", "customer name", "name"] },
  { key: "arr", label: "ARR or MRR", hint: "Yearly or monthly revenue", aliases: ["arr", "annual recurring revenue", "acv", "contract value", "mrr", "monthly recurring revenue", "revenue", "amount"] },
  { key: "renewal", label: "Renewal date", hint: "Any date format", aliases: ["renewal date", "renewal", "renews on", "contract end", "contract end date", "end date", "renewal_date"] },
  { key: "lastContact", label: "Last contact date", hint: "Last reply, meeting or touch", aliases: ["last contact", "last contact date", "last activity", "last activity date", "last touch", "last meeting", "last reply", "last engagement", "last_contacted"] },
  { key: "usageChange", label: "Usage change %", hint: "e.g. -25 for a 25% drop", aliases: ["usage change", "usage change %", "usage trend", "usage %", "usage delta", "active users change", "login change", "usage_change"] },
  { key: "tickets", label: "Open tickets", hint: "Number", aliases: ["open tickets", "tickets", "open cases", "support tickets", "ticket count", "open_tickets"] },
  { key: "failedPayments", label: "Failed payments", hint: "Number, last 90 days", aliases: ["failed payments", "failed payment", "late invoices", "overdue invoices", "dunning", "payment failures", "failed_payments"] },
  { key: "championLeft", label: "Champion left", hint: "yes or no", aliases: ["champion left", "champion gone", "champion changed", "sponsor left", "champion_left"] },
  { key: "nps", label: "NPS score", hint: "0 to 10", aliases: ["nps", "nps score", "last nps"] },
  { key: "health", label: "Health score", hint: "0 to 100", aliases: ["health", "health score", "healthscore", "health_score"] },
];

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9%]+/g, " ").trim();

/** Small CSV parser: handles quotes, escaped quotes, commas and newlines inside quotes. */
export function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let quoted = false;
  const t = text.replace(/^﻿/, "");
  for (let i = 0; i < t.length; i++) {
    const ch = t[i];
    if (quoted) {
      if (ch === '"') {
        if (t[i + 1] === '"') {
          cell += '"';
          i++;
        } else quoted = false;
      } else cell += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === "," || ch === ";" || ch === "\t") {
      row.push(cell);
      cell = "";
    } else if (ch === "\n" || ch === "\r") {
      if (ch === "\r" && t[i + 1] === "\n") i++;
      row.push(cell);
      if (row.some((c) => c.trim() !== "")) rows.push(row);
      row = [];
      cell = "";
    } else cell += ch;
  }
  row.push(cell);
  if (row.some((c) => c.trim() !== "")) rows.push(row);
  return rows;
}

export function detectColumns(header: string[]): Partial<Record<Field, number>> {
  const map: Partial<Record<Field, number>> = {};
  const used = new Set<number>();
  const h = header.map(norm);
  // Exact alias matches first, then "contains" matches, so "account" does not steal "account owner".
  for (const pass of ["exact", "contains"] as const) {
    for (const f of FIELDS) {
      if (map[f.key] !== undefined) continue;
      const idx = h.findIndex(
        (col, i) =>
          !used.has(i) &&
          f.aliases.some((a) => (pass === "exact" ? col === norm(a) : col.includes(norm(a)) && norm(a).length > 3)),
      );
      if (idx >= 0) {
        map[f.key] = idx;
        used.add(idx);
      }
    }
  }
  return map;
}

const num = (v: string | undefined) => {
  if (v === undefined) return undefined;
  const n = parseFloat(v.replace(/[^0-9.\-]/g, ""));
  return Number.isFinite(n) ? n : undefined;
};

const date = (v: string | undefined) => {
  if (!v || !v.trim()) return undefined;
  const s = v.trim();
  // dd/mm/yyyy or dd-mm-yyyy (common outside the US): treat as day first when the first part > 12.
  const m = s.match(/^(\d{1,2})[/.-](\d{1,2})[/.-](\d{2,4})$/);
  if (m) {
    let [a, b, y] = [parseInt(m[1]), parseInt(m[2]), parseInt(m[3])];
    if (y < 100) y += 2000;
    const [day, month] = a > 12 ? [a, b] : [b, a];
    const d = new Date(y, month - 1, day);
    return isNaN(d.getTime()) ? undefined : d;
  }
  // yyyy-mm-dd: build a local date, so the day count doesn't shift by the time zone.
  const iso = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
  if (iso) return new Date(parseInt(iso[1]), parseInt(iso[2]) - 1, parseInt(iso[3]));
  const d = new Date(s);
  return isNaN(d.getTime()) ? undefined : d;
};

const yes = (v: string | undefined) => !!v && /^(y|yes|true|1|left|gone)$/i.test(v.trim());

export type Scored = {
  account: string;
  arr?: number;
  score: number;
  band: "High" | "Watch" | "Low";
  reasons: string[];
};

const DAY = 86_400_000;

export function scoreRows(rows: string[][], cols: Partial<Record<Field, number>>, today = new Date()): Scored[] {
  const get = (r: string[], f: Field) => (cols[f] === undefined ? undefined : r[cols[f]!]);
  const out: Scored[] = [];
  for (const r of rows) {
    const account = (get(r, "account") ?? "").trim();
    if (!account) continue;
    let score = 0;
    const reasons: string[] = [];

    const renewal = date(get(r, "renewal"));
    if (renewal) {
      const days = Math.ceil((renewal.getTime() - today.getTime()) / DAY);
      if (days >= 0 && days <= 30) {
        score += 25;
        reasons.push(`Renews in ${days} days`);
      } else if (days > 30 && days <= 90) {
        score += 15;
        reasons.push(`Renews in ${days} days`);
      } else if (days < 0 && days > -60) {
        score += 20;
        reasons.push(`Renewal date passed ${-days} days ago`);
      }
    }

    const last = date(get(r, "lastContact"));
    if (last) {
      const days = Math.round((today.getTime() - last.getTime()) / DAY);
      if (days > 60) {
        score += 22;
        reasons.push(`No contact for ${days} days`);
      } else if (days > 30) {
        score += 12;
        reasons.push(`No contact for ${days} days`);
      }
    }

    const usage = num(get(r, "usageChange"));
    if (usage !== undefined) {
      if (usage <= -30) {
        score += 25;
        reasons.push(`Usage down ${Math.abs(Math.round(usage))}%`);
      } else if (usage <= -15) {
        score += 15;
        reasons.push(`Usage down ${Math.abs(Math.round(usage))}%`);
      }
    }

    const tickets = num(get(r, "tickets"));
    if (tickets !== undefined) {
      if (tickets >= 5) {
        score += 15;
        reasons.push(`${tickets} open tickets`);
      } else if (tickets >= 3) {
        score += 8;
        reasons.push(`${tickets} open tickets`);
      }
    }

    const failed = num(get(r, "failedPayments"));
    if (failed !== undefined && failed >= 1) {
      score += 15;
      reasons.push(failed === 1 ? "A failed payment" : `${failed} failed payments`);
    }

    if (yes(get(r, "championLeft"))) {
      score += 25;
      reasons.push("Champion has left");
    }

    const nps = num(get(r, "nps"));
    if (nps !== undefined && nps <= 6) {
      score += 10;
      reasons.push(`NPS ${nps} (detractor)`);
    }

    const health = num(get(r, "health"));
    if (health !== undefined && health < 50) {
      score += 15;
      reasons.push(`Health score ${health}`);
    }

    score = Math.min(100, score);
    // Two or more warning signs together is what really separates risk from noise.
    const band = score >= 50 || reasons.length >= 3 ? "High" : score >= 25 ? "Watch" : "Low";
    out.push({ account, arr: num(get(r, "arr")), score, band, reasons });
  }
  return out.sort((a, b) => b.score - a.score || (b.arr ?? 0) - (a.arr ?? 0));
}

export const SAMPLE_CSV = `Account name,ARR,Renewal date,Last contact date,Usage change %,Open tickets,Failed payments,Champion left,NPS
Brightpath,48000,{{d+21}},{{d-52}},-34,2,0,no,6
Northwind Labs,92000,{{d+75}},{{d-12}},-8,6,0,yes,7
Cobalt Health,31000,{{d+140}},{{d-70}},-22,1,1,no,
Lumen Retail,15000,{{d+28}},{{d-5}},4,0,0,no,9
Atlas Freight,120000,{{d+60}},{{d-35}},-18,3,0,no,5
Quill & Co,8400,{{d+200}},{{d-8}},12,0,0,no,10
Harbor Analytics,26000,{{d+45}},{{d-95}},-41,0,2,no,
Vela Systems,57000,{{d+300}},{{d-20}},-5,4,0,no,8
Pinecrest Software,19000,{{d+15}},{{d-40}},-12,1,0,yes,
Orbit Travel,64000,{{d+110}},{{d-3}},9,1,0,no,9
Fernway Media,11000,{{d+80}},{{d-61}},-29,0,1,no,4
Granite Payroll,73000,{{d+33}},{{d-18}},-16,5,0,no,6`;

/** Fills the sample's {{d+N}} placeholders with real dates relative to today. */
export function sampleCsv(today = new Date()) {
  return SAMPLE_CSV.replace(/\{\{d([+-]\d+)\}\}/g, (_, n) => {
    const d = new Date(today.getTime() + parseInt(n) * DAY);
    return d.toISOString().slice(0, 10);
  });
}
