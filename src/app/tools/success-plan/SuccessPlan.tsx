"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Copy, FileUp, Lock, Mail, Plus, Printer, Quote, X } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { MAX_CHARS, MIN_CHARS, cleanTranscript, planToHtml, planToText, type Plan } from "./plan";
import { SAMPLE_PLAN, SAMPLE_TRANSCRIPT } from "./sample";

const STAGES = [
  "Reading the call",
  "Finding what the customer wants",
  "Matching owners and dates",
  "Looking for risks and gaps",
  "Writing the plan",
];

/** Text you can click and change. Saves on every keystroke, so copying never misses an edit. */
function Edit({
  value,
  onSave,
  label,
  className = "",
  multiline = false,
}: {
  value: string;
  onSave: (v: string) => void;
  label: string;
  className?: string;
  multiline?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  // React leaves the text alone while someone types in it; this puts state back in when it changes.
  useEffect(() => {
    if (ref.current && ref.current.innerText !== value) ref.current.innerText = value;
  }, [value]);
  return (
    <span
      ref={ref}
      className={`sp-edit ${className}`}
      contentEditable="plaintext-only"
      suppressContentEditableWarning
      role="textbox"
      aria-label={label}
      aria-multiline={multiline}
      spellCheck={false}
      onKeyDown={(e) => {
        if (e.key === "Enter" && !multiline) {
          e.preventDefault();
          e.currentTarget.blur();
        }
      }}
      onInput={(e) => onSave(e.currentTarget.innerText)}
      onBlur={(e) => onSave(e.currentTarget.innerText.trim())}
    />
  );
}

function Source({ source, quote }: { source: "call" | "suggested"; quote: string }) {
  if (source === "suggested" || !quote) return <span className="sp-tag sp-tag-idea">Suggested</span>;
  return (
    <details className="sp-proof">
      <summary className="sp-tag sp-tag-call">
        <Quote size={11} aria-hidden="true" /> From the call
      </summary>
      <q>{quote}</q>
    </details>
  );
}

function Remove({ onClick, what }: { onClick: () => void; what: string }) {
  return (
    <button type="button" className="sp-remove" onClick={onClick} aria-label={`Remove ${what}`} title="Remove">
      <X size={14} aria-hidden="true" />
    </button>
  );
}

const MISSING = /^(no date yet|no owner yet|not agreed yet|not known yet)$/i;
const gap = (v: string) => (MISSING.test(v.trim()) ? "is-missing" : "");

type ListKey = "outcomes" | "actions" | "people" | "risks" | "questions";
type View = { plan: Plan; sample: boolean; id: number };

export default function SuccessPlan() {
  const [text, setText] = useState("");
  const [trap, setTrap] = useState("");
  const [error, setError] = useState("");
  const [stage, setStage] = useState(-1);
  const [view, setView] = useState<View | null>(null);
  const [forCustomer, setForCustomer] = useState(false);
  const [copied, setCopied] = useState<"plan" | "email" | "">("");
  const fileRef = useRef<HTMLInputElement>(null);
  const running = useRef<AbortController | null>(null);
  const busy = stage >= 0;

  useEffect(() => () => running.current?.abort(), []);

  useEffect(() => {
    if (!busy) return;
    const t = setInterval(() => setStage((s) => (s < 0 ? s : Math.min(s + 1, STAGES.length - 1))), 7000);
    return () => clearInterval(t);
  }, [busy]);

  function show(next: Omit<View, "id">) {
    // A new id redraws the sheet, so nothing typed into the last plan can carry over.
    setView((v) => ({ ...next, id: (v?.id ?? 0) + 1 }));
    setForCustomer(false);
    requestAnimationFrame(() => {
      const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      document.getElementById("sp-plan")?.scrollIntoView({ behavior: calm ? "auto" : "smooth" });
    });
  }

  function openSample() {
    setError("");
    setText(SAMPLE_TRANSCRIPT);
    show({ plan: structuredClone(SAMPLE_PLAN), sample: true });
    trackEvent("success_plan_sample");
  }

  async function build() {
    const transcript = text.trim();
    setError("");
    if (transcript === SAMPLE_TRANSCRIPT) return openSample();
    if (transcript.length < MIN_CHARS) {
      setError("That's a bit short to plan from. Paste more of the call, or open the sample to see how it works.");
      return;
    }
    if (transcript.length > MAX_CHARS) {
      setError("That transcript is too long. Paste the main 90 minutes or less.");
      return;
    }
    const ctl = new AbortController();
    running.current = ctl;
    setStage(0);
    const started = Date.now();
    try {
      const res = await fetch("/api/success-plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ transcript, company_site: trap }),
        signal: ctl.signal,
      });
      const data = (await res.json().catch(() => ({}))) as { plan?: Plan; error?: string };
      if (!res.ok || !data.plan) {
        setError(data.error || "We couldn't make the plan just now. Please try again in a minute.");
        trackEvent("success_plan_error", { status: res.status });
        return;
      }
      show({ plan: data.plan, sample: false });
      trackEvent("success_plan_run", { seconds: Math.round((Date.now() - started) / 1000) });
    } catch {
      if (!ctl.signal.aborted) setError("We lost the connection. Your text is still here, so please try again.");
    } finally {
      setStage(-1);
    }
  }

  async function onFile(file: File | undefined) {
    if (!file) return;
    setError("");
    if (file.size > 2_000_000) {
      setError("That file is over 2 MB. Save the transcript as plain text and try again.");
      return;
    }
    const raw = await file.text().catch(() => "");
    if (!raw || raw.includes("\u0000")) {
      setError("We can only read text files: .txt, .vtt, .srt or .md. For Word or PDF, copy the text and paste it.");
      return;
    }
    setText(cleanTranscript(raw));
  }

  const plan = view?.plan;
  const change = (fn: (draft: Plan) => void) =>
    setView((v) => {
      if (!v) return v;
      const draft = structuredClone(v.plan);
      fn(draft);
      return { ...v, plan: draft };
    });
  const drop = (key: ListKey, i: number) => change((d) => void d[key].splice(i, 1));

  async function copy(what: "plan" | "email") {
    if (!plan) return;
    const plain = what === "plan" ? planToText(plan, forCustomer) : `Subject: ${plan.email.subject}\n\n${plan.email.body}`;
    try {
      if (what === "plan" && typeof ClipboardItem !== "undefined") {
        await navigator.clipboard.write([
          new ClipboardItem({
            "text/plain": new Blob([plain], { type: "text/plain" }),
            "text/html": new Blob([planToHtml(plan, forCustomer)], { type: "text/html" }),
          }),
        ]);
      } else {
        await navigator.clipboard.writeText(plain);
      }
      setCopied(what);
      setTimeout(() => setCopied(""), 2000);
      trackEvent("success_plan_copy", { what });
    } catch {
      setError("Your browser blocked copying. Use Save as PDF, or select the text yourself.");
    }
  }

  return (
    <>
      <section className="sx-section sp-input">
        <div className="sx-wrap">
          <div className="sp-box">
            <label htmlFor="sp-text">Your call transcript or notes</label>
            <textarea
              id="sp-text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              readOnly={busy}
              placeholder={"Alex: What does a good year look like for you?\nDana: Honestly, reply times. We need them under two hours by June..."}
              rows={6}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                if (!e.dataTransfer.files.length) return;
                e.preventDefault();
                void onFile(e.dataTransfer.files[0]);
              }}
            />
            <input
              className="sp-trap"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              name="company_site"
              value={trap}
              onChange={(e) => setTrap(e.target.value)}
            />
            <div className="sp-bar">
              <button type="button" className="rc-link sp-file" onClick={() => fileRef.current?.click()} disabled={busy}>
                <FileUp size={15} aria-hidden="true" /> Add a .txt, .vtt or .srt file
              </button>
              <span className={text.length > MAX_CHARS ? "is-over" : ""}>
                {text.length ? `${text.length.toLocaleString("en-US")} / ${MAX_CHARS.toLocaleString("en-US")}` : ""}
              </span>
              <input
                ref={fileRef}
                type="file"
                accept=".txt,.vtt,.srt,.md,text/plain"
                hidden
                onChange={(e) => {
                  void onFile(e.target.files?.[0]);
                  e.target.value = "";
                }}
              />
            </div>
          </div>

          <div className="sx-ctas sp-ctas">
            {busy ? (
              <>
                <p className="sp-stage" role="status">
                  <i aria-hidden="true" /> {STAGES[stage]}…
                </p>
                <button type="button" className="sx-btn sx-btn-ghost" onClick={() => running.current?.abort()}>
                  Stop
                </button>
              </>
            ) : (
              <>
                <button type="button" className="sx-btn sx-btn-primary" onClick={build}>
                  Build my plan <ArrowRight size={16} aria-hidden="true" />
                </button>
                <button type="button" className="sx-btn sx-btn-ghost" onClick={openSample}>
                  See a sample
                </button>
              </>
            )}
          </div>
          {error && (
            <p className="sp-error" role="alert">
              {error}
            </p>
          )}
          <p className="sp-private">
            <Lock size={14} aria-hidden="true" />
            <span>
              We don&apos;t save your transcript or your plan. Our AI provider, Anthropic, processes it and may keep it for up
              to 30 days. It isn&apos;t used to train AI. <Link href="/privacy">Privacy policy</Link>
            </span>
          </p>
        </div>
      </section>

      {plan && (
        <section className="sx-section" id="sp-plan" key={view.id}>
          <div className="sx-wrap">
            <div className="sp-tools">
              <p>{view.sample ? "Sample plan from a made-up call. Click any text to edit it." : "Click any text to edit it."}</p>
              <div>
                <div className="sp-switch" role="group" aria-label="Version">
                  <button type="button" aria-pressed={!forCustomer} onClick={() => setForCustomer(false)}>
                    Team copy
                  </button>
                  <button type="button" aria-pressed={forCustomer} onClick={() => setForCustomer(true)}>
                    Customer copy
                  </button>
                </div>
                <button type="button" className="sx-btn sx-btn-primary" onClick={() => copy("plan")}>
                  {copied === "plan" ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
                  {copied === "plan" ? "Copied" : "Copy for Docs"}
                </button>
                <button
                  type="button"
                  className="sx-btn sx-btn-ghost"
                  onClick={() => {
                    trackEvent("success_plan_print");
                    window.print();
                  }}
                >
                  <Printer size={16} aria-hidden="true" /> Save as PDF
                </button>
              </div>
            </div>

            <article className="sp-sheet">
              <header>
                <p className="sp-kicker">Success plan</p>
                <h2>
                  <Edit label="Customer" value={plan.customer} onSave={(v) => change((d) => void (d.customer = v))} />
                </h2>
                <p className="sp-goal">
                  <Edit label="Goal" value={plan.goal} onSave={(v) => change((d) => void (d.goal = v))} />
                </p>
                <p className="sp-why">
                  <Edit label="Why it matters" value={plan.why} onSave={(v) => change((d) => void (d.why = v))} />
                </p>
              </header>

              {plan.outcomes.length > 0 && (
                <section>
                  <h3>What success looks like</h3>
                  <ul className="sp-outcomes">
                    {plan.outcomes.map((o, i) => (
                      <li key={i}>
                        <Remove what="outcome" onClick={() => drop("outcomes", i)} />
                        <h4>
                          <Edit label="Outcome" value={o.title} onSave={(v) => change((d) => void (d.outcomes[i].title = v))} />
                        </h4>
                        <dl>
                          {(["baseline", "target", "due"] as const).map((k) => (
                            <div key={k} className={k === "target" ? "is-target" : ""}>
                              <dt>{k === "baseline" ? "Today" : k === "target" ? "Target" : "By"}</dt>
                              <dd className={gap(o[k])}>
                                <Edit label={k} value={o[k]} onSave={(v) => change((d) => void (d.outcomes[i][k] = v))} />
                              </dd>
                            </div>
                          ))}
                        </dl>
                        {!forCustomer && <Source source={o.source} quote={o.quote} />}
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              <section>
                <h3>Next steps</h3>
                <ol className="sp-actions">
                  {plan.actions.map((a, i) => (
                    <li key={i}>
                      <div className="sp-task">
                        <Edit label="Step" value={a.task} onSave={(v) => change((d) => void (d.actions[i].task = v))} />
                        {!forCustomer && <Source source={a.source} quote={a.quote} />}
                      </div>
                      <p className={gap(a.owner)}>
                        <b>Owner</b>
                        <Edit label="Owner" value={a.owner} onSave={(v) => change((d) => void (d.actions[i].owner = v))} />
                      </p>
                      <p className={gap(a.due)}>
                        <b>Due</b>
                        <Edit label="Due" value={a.due} onSave={(v) => change((d) => void (d.actions[i].due = v))} />
                      </p>
                      <Remove what="step" onClick={() => drop("actions", i)} />
                    </li>
                  ))}
                </ol>
                <button
                  type="button"
                  className="sp-add"
                  onClick={() =>
                    change((d) => void d.actions.push({ task: "New step", owner: "No owner yet", due: "No date yet", source: "suggested", quote: "" }))
                  }
                >
                  <Plus size={14} aria-hidden="true" /> Add a step
                </button>
              </section>

              {plan.people.length > 0 && (
                <section>
                  <h3>People</h3>
                  <ul className="sp-people">
                    {plan.people.map((x, i) => (
                      <li key={i}>
                        <Remove what="person" onClick={() => drop("people", i)} />
                        <h4>
                          <Edit label="Name" value={x.name} onSave={(v) => change((d) => void (d.people[i].name = v))} />
                        </h4>
                        <p className="sp-role">
                          <Edit label="Role" value={x.role} onSave={(v) => change((d) => void (d.people[i].role = v))} />
                        </p>
                        {!forCustomer && (
                          <>
                            <span className={`sp-stance sp-stance-${x.stance.replace(/ /g, "-")}`}>{x.stance}</span>
                            <p>
                              <Edit label="Cares about" value={x.note} onSave={(v) => change((d) => void (d.people[i].note = v))} />
                            </p>
                          </>
                        )}
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {!forCustomer && (plan.risks.length > 0 || plan.questions.length > 0) && (
                <section className="sp-internal">
                  <p className="sp-only-you">Only in the team copy. Switch to the customer copy before you share.</p>
                  {plan.risks.length > 0 && (
                    <>
                      <h3>What could go wrong</h3>
                      <ul className="sp-risks">
                        {plan.risks.map((r, i) => (
                          <li key={i}>
                            <span className={`sp-level sp-level-${r.level}`}>{r.level}</span>
                            <div>
                              <h4>
                                <Edit label="Risk" value={r.title} onSave={(v) => change((d) => void (d.risks[i].title = v))} />
                              </h4>
                              <p>
                                <Edit label="Detail" value={r.detail} onSave={(v) => change((d) => void (d.risks[i].detail = v))} />
                              </p>
                              <p className="sp-next">
                                <b>Do next</b>
                                <Edit label="Next step" value={r.next} onSave={(v) => change((d) => void (d.risks[i].next = v))} />
                              </p>
                              {r.quote && <Source source="call" quote={r.quote} />}
                            </div>
                            <Remove what="risk" onClick={() => drop("risks", i)} />
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                  {plan.questions.length > 0 && (
                    <>
                      <h3>Ask on the next call</h3>
                      <ul className="sp-questions">
                        {plan.questions.map((q, i) => (
                          <li key={i}>
                            <div>
                              <Edit label="Question" value={q.ask} onSave={(v) => change((d) => void (d.questions[i].ask = v))} />
                              <small>{q.why}</small>
                            </div>
                            <Remove what="question" onClick={() => drop("questions", i)} />
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                </section>
              )}
            </article>

            <div className="sp-mail">
              <div className="sp-mail-top">
                <h3>
                  <Mail size={18} aria-hidden="true" /> Follow-up email, ready to send
                </h3>
                <button type="button" className="sx-btn sx-btn-ghost" onClick={() => copy("email")}>
                  {copied === "email" ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
                  {copied === "email" ? "Copied" : "Copy email"}
                </button>
              </div>
              <p className="sp-subject">
                <Edit label="Subject" value={plan.email.subject} onSave={(v) => change((d) => void (d.email.subject = v))} />
              </p>
              <div className="sp-body">
                <Edit
                  label="Email"
                  multiline
                  value={plan.email.body}
                  onSave={(v) => change((d) => void (d.email.body = v))}
                />
              </div>
            </div>

            <div className="sx-cta sp-cta">
              <h2>A plan is only as good as the follow-up.</h2>
              <p>
                Muster watches your accounts every day, notices when a promise is slipping or a champion goes quiet, and
                drafts the next step for you to approve.
              </p>
              <div className="sx-ctas">
                <Link
                  href="/free-trial"
                  className="sx-btn sx-btn-primary"
                  onClick={() => trackEvent("success_plan_cta", { cta: "free_trial" })}
                >
                  Start your free month <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
              <p className="sx-note">1 month free, no card needed.</p>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
