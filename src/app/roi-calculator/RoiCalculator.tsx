"use client";

import { useEffect, useId, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { Check, ChevronDown, Link2, Printer } from "lucide-react";
import { BOOK_DEMO_URL } from "@/lib/booking";
import {
  DEFAULT_INPUTS,
  SCENARIOS,
  URL_KEYS,
  WORK_WEEKS,
  calculate,
  usd,
  usdFull,
  type Inputs,
  type ScenarioId,
} from "./roi";

type FieldProps = {
  label: string;
  hint?: string;
  value: number;
  onChange: (n: number) => void;
  min: number;
  max: number;
  step: number;
  prefix?: string;
  suffix?: string;
  /** Typed values may go past the slider's range (e.g. 8,000 accounts). */
  hardMax?: number;
};

function Field({ label, hint, value, onChange, min, max, step, prefix, suffix, hardMax }: FieldProps) {
  const id = useId();
  // While the box is being typed in, show exactly what was typed; otherwise show the value.
  const [draft, setDraft] = useState<string | null>(null);

  const commit = (raw: string) => {
    const n = Number(raw.replace(/[^\d.]/g, ""));
    if (!Number.isFinite(n) || raw.trim() === "") return;
    onChange(Math.min(Math.max(n, min), hardMax ?? max));
  };

  return (
    <div className="roi-field">
      <div className="roi-field-top">
        <label htmlFor={id}>{label}</label>
        <div className="roi-num">
          {prefix && <span aria-hidden="true">{prefix}</span>}
          <input
            id={id}
            type="text"
            inputMode="decimal"
            value={draft ?? value.toLocaleString("en-US")}
            onFocus={() => setDraft(String(value))}
            onChange={(e) => {
              setDraft(e.target.value);
              commit(e.target.value);
            }}
            onBlur={() => setDraft(null)}
            aria-describedby={hint ? `${id}-hint` : undefined}
          />
          {suffix && <span aria-hidden="true">{suffix}</span>}
        </div>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={Math.min(value, max)}
        onChange={(e) => onChange(Number(e.target.value))}
        aria-label={label}
        style={{ ["--fill" as string]: `${((Math.min(value, max) - min) / (max - min)) * 100}%` }}
      />
      {hint && (
        <p id={`${id}-hint`} className="roi-hint">
          {hint}
        </p>
      )}
    </div>
  );
}

function scenarioOf(i: Inputs): ScenarioId | "custom" {
  const hit = (Object.keys(SCENARIOS) as ScenarioId[]).find(
    (k) => SCENARIOS[k].churnCut === i.churnCut && SCENARIOS[k].hoursSaved === i.hoursSaved
  );
  return hit ?? "custom";
}

function parseSearch(search: string): Partial<Inputs> {
  const q = new URLSearchParams(search);
  const out: Partial<Inputs> = {};
  (Object.keys(URL_KEYS) as (keyof Inputs)[]).forEach((k) => {
    const v = q.get(URL_KEYS[k]);
    if (v !== null && v !== "" && Number.isFinite(Number(v)) && Number(v) >= 0) out[k] = Number(v);
  });
  return out;
}

// The query string the page was opened with, captured once before the calculator starts
// rewriting the URL. Shared links carry their numbers here.
const INITIAL_SEARCH = typeof window !== "undefined" ? window.location.search : "";
const noSubscribe = () => () => {};

export default function RoiCalculator() {
  // null on the server and during hydration, the real query string after that.
  const search = useSyncExternalStore(
    noSubscribe,
    () => INITIAL_SEARCH,
    () => null
  );
  return (
    <Calculator
      key={search === null ? "server" : "client"}
      initial={{ ...DEFAULT_INPUTS, ...parseSearch(search ?? "") }}
      syncUrl={search !== null}
    />
  );
}

function Calculator({ initial, syncUrl }: { initial: Inputs; syncUrl: boolean }) {
  const [inputs, setInputs] = useState<Inputs>(initial);
  const [copied, setCopied] = useState(false);
  const [resultsVisible, setResultsVisible] = useState(false);
  const resultsRef = useRef<HTMLElement>(null);

  // The pinned mobile total is only needed while the full results card is off screen.
  useEffect(() => {
    const el = resultsRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([entry]) => setResultsVisible(entry.isIntersecting), {
      threshold: 0.15,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!syncUrl) return;
    const q = new URLSearchParams();
    (Object.keys(URL_KEYS) as (keyof Inputs)[]).forEach((k) => q.set(URL_KEYS[k], String(inputs[k])));
    window.history.replaceState(null, "", `${window.location.pathname}?${q.toString()}`);
  }, [inputs, syncUrl]);

  const set = <K extends keyof Inputs>(k: K) => (v: number) => setInputs((cur) => ({ ...cur, [k]: v }));
  const r = useMemo(() => calculate(inputs), [inputs]);
  const scenario = scenarioOf(inputs);

  const shareLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.prompt("Copy this link:", window.location.href);
    }
  };

  const revenueShare = r.gain > 0 ? (r.revenueSaved / r.gain) * 100 : 50;

  return (
    <div className="roi-layout">
      <div className="roi-inputs">
        <section className="roi-panel" aria-labelledby="roi-step1">
          <h2 id="roi-step1">Your team</h2>
          <p className="roi-panel-sub">Five numbers you already know. Rough is fine.</p>
          <Field
            label="Customer accounts you manage"
            value={inputs.accounts}
            onChange={set("accounts")}
            min={10}
            max={2000}
            step={10}
            hardMax={100000}
          />
          <Field
            label="Average yearly revenue per account"
            hint="Your average contract value (ACV)."
            value={inputs.acv}
            onChange={set("acv")}
            min={1000}
            max={200000}
            step={1000}
            hardMax={10000000}
            prefix="$"
          />
          <Field
            label="Revenue lost to churn each year"
            hint="Gross revenue churn. Most B2B SaaS teams sit between 8% and 20%."
            value={inputs.churn}
            onChange={set("churn")}
            min={0}
            max={50}
            step={1}
            suffix="%"
          />
          <Field
            label="CSMs and CS leads using Muster"
            value={inputs.csms}
            onChange={set("csms")}
            min={1}
            max={50}
            step={1}
            hardMax={1000}
          />
          <Field
            label="Yearly cost of one CSM"
            hint="Salary plus benefits and overheads."
            value={inputs.csmCost}
            onChange={set("csmCost")}
            min={30000}
            max={250000}
            step={5000}
            hardMax={1000000}
            prefix="$"
          />
        </section>

      </div>

      <aside ref={resultsRef} className="roi-results" aria-labelledby="roi-results-title" aria-live="polite">
        <div className="roi-card">
          <p className="roi-step">Your estimate</p>
          <h2 id="roi-results-title" className="sr-only">
            Your estimated return
          </h2>
          <div className="roi-scenario">
            <p className="roi-scenario-label">Your assumption</p>
            <div className="roi-seg" role="group" aria-label="Your assumption">
              {(Object.keys(SCENARIOS) as ScenarioId[]).map((k) => (
                <button
                  key={k}
                  type="button"
                  aria-pressed={scenario === k}
                  onClick={() =>
                    setInputs((cur) => ({ ...cur, churnCut: SCENARIOS[k].churnCut, hoursSaved: SCENARIOS[k].hoursSaved }))
                  }
                >
                  {SCENARIOS[k].label}
                </button>
              ))}
              {scenario === "custom" && <span className="roi-custom">Your own</span>}
            </div>
            <p className="roi-scenario-text">
              If you prevented <b>{inputs.churnCut}%</b> of your churn and saved each CSM{" "}
              <b>{inputs.hoursSaved} hours</b> a week. These are starting points, not promises: a trial on your own
              accounts shows the revenue at risk Muster actually catches.
            </p>
            <details className="roi-assume">
              <summary>
                Change these numbers <ChevronDown size={15} aria-hidden="true" />
              </summary>
              <Field
                label="Churn you assume is prevented"
                hint="Accounts saved because risk was spotted earlier and acted on."
                value={inputs.churnCut}
                onChange={set("churnCut")}
                min={0}
                max={50}
                step={1}
                suffix="%"
              />
              <Field
                label="Hours saved per CSM each week"
                hint="Account research, meeting prep, reporting and first drafts that Muster takes on."
                value={inputs.hoursSaved}
                onChange={set("hoursSaved")}
                min={0}
                max={20}
                step={1}
                suffix="h"
              />
            </details>
          </div>

          <p className="roi-big-label">{r.net !== null ? "Estimated net gain per year" : "Estimated gain per year"}</p>
          <p className="roi-big">{usd(r.net ?? r.gain)}</p>

          <div className="roi-kpis">
            <div>
              <span>Return</span>
              <strong>{r.roiMultiple !== null ? `${r.roiMultiple >= 100 ? Math.round(r.roiMultiple) : r.roiMultiple.toFixed(1)}x` : "Custom"}</strong>
            </div>
            <div>
              <span>Would pay back in</span>
              <strong>
                {r.paybackDays !== null
                  ? r.paybackDays > 365
                    ? "Over a year"
                    : `${r.paybackDays} day${r.paybackDays === 1 ? "" : "s"}`
                  : r.plan.name === "Enterprise"
                    ? "Custom"
                    : "Not yet"}
              </strong>
            </div>
            <div>
              <span>Hours back a year</span>
              <strong>{Math.round(r.hoursBack).toLocaleString("en-US")}</strong>
            </div>
          </div>

          <div className="roi-split" aria-hidden="true">
            <span className="is-rev" style={{ width: `${revenueShare}%` }} />
            <span className="is-time" style={{ width: `${100 - revenueShare}%` }} />
          </div>
          <dl className="roi-lines">
            <div>
              <dt>
                <i className="is-rev" /> Revenue you could keep
              </dt>
              <dd>{usd(r.revenueSaved)}</dd>
            </div>
            <div>
              <dt>
                <i className="is-time" /> CSM time back
              </dt>
              <dd>{usd(r.timeValue)}</dd>
            </div>
            <div className="is-cost">
              <dt>Muster {r.plan.name === "Enterprise" ? "Enterprise" : r.plan.name}</dt>
              <dd>{r.plan.name === "Enterprise" ? "Talk to us" : `-${usd(r.plan.yearly)}`}</dd>
            </div>
          </dl>

          <details className="roi-working">
            <summary>
              Show the working <ChevronDown size={16} aria-hidden="true" />
            </summary>
            <ol>
              <li>
                <span>
                  {inputs.accounts.toLocaleString("en-US")} accounts × {usdFull(inputs.acv)} × {inputs.churn}% churn
                </span>
                <b>{usdFull(r.revenueAtRisk)} lost a year</b>
              </li>
              <li>
                <span>× {inputs.churnCut}% you assume is prevented</span>
                <b>{usdFull(r.revenueSaved)} kept</b>
              </li>
              <li>
                <span>
                  {inputs.csms} CSM{inputs.csms === 1 ? "" : "s"} × {usdFull(inputs.csmCost)} × {inputs.hoursSaved} of 40 hours
                </span>
                <b>{usdFull(r.timeValue)} of time</b>
              </li>
              <li>
                <span>
                  {inputs.csms} × {inputs.hoursSaved}h × {WORK_WEEKS} working weeks
                </span>
                <b>{Math.round(r.hoursBack).toLocaleString("en-US")} hours, about {r.fteEquivalent.toFixed(1)} CSMs</b>
              </li>
              {r.plan.name !== "Enterprise" && (
                <li>
                  <span>
                    Muster {r.plan.name}, billed monthly
                    {r.plan.extraUsers > 0 ? ` + ${r.plan.extraUsers} extra user${r.plan.extraUsers === 1 ? "" : "s"}` : ""}
                  </span>
                  <b>{usdFull(r.plan.yearly)} a year</b>
                </li>
              )}
              <li className="is-total">
                <span>{r.net !== null ? "Gain minus Muster" : "Total gain"}</span>
                <b>{usdFull(r.net ?? r.gain)}</b>
              </li>
            </ol>
          </details>

          <div className="roi-actions">
            <a href="/pricing#signup" className="roi-btn roi-btn-primary">
              Start free trial
            </a>
            <a href={BOOK_DEMO_URL} target="_blank" rel="noopener noreferrer" className="roi-btn roi-btn-ghost">
              Book a 15-min call
            </a>
          </div>
          <div className="roi-share">
            <button type="button" onClick={shareLink}>
              {copied ? <Check size={15} aria-hidden="true" /> : <Link2 size={15} aria-hidden="true" />}
              {copied ? "Link copied" : "Copy link with my numbers"}
            </button>
            <button
              type="button"
              onClick={() => {
                // Print the working too, even if it is folded away on screen.
                document.querySelector<HTMLDetailsElement>(".roi-working")?.setAttribute("open", "");
                window.print();
              }}
            >
              <Printer size={15} aria-hidden="true" /> Save as PDF
            </button>
          </div>
        </div>
      </aside>

      <div className={`roi-mobile-bar ${resultsVisible ? "is-hidden" : ""}`} aria-hidden="true">
        <span>{r.net !== null ? "Net gain" : "Gain"} per year</span>
        <strong>{usd(r.net ?? r.gain)}</strong>
        {r.roiMultiple !== null && <em>{r.roiMultiple >= 100 ? Math.round(r.roiMultiple) : r.roiMultiple.toFixed(1)}x return</em>}
      </div>
    </div>
  );
}
