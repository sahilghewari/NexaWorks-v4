"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Download, FileUp, Lock } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { FIELDS, detectColumns, parseCsv, sampleCsv, scoreRows, type Field, type Scored } from "./scoring";

type Result = {
  rows: Scored[];
  cols: Partial<Record<Field, number>>;
  fileName: string;
};

const money = (n: number) =>
  n >= 1_000_000 ? `$${(n / 1_000_000).toFixed(1)}M` : n >= 1000 ? `$${Math.round(n / 1000)}K` : `$${Math.round(n)}`;

export default function RiskCheck() {
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState("");
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  function run(text: string, fileName: string, source: "upload" | "sample") {
    setError("");
    const all = parseCsv(text);
    if (all.length < 2) {
      setError("That file has no account rows. Check it has a header row and at least one account.");
      return;
    }
    const cols = detectColumns(all[0]);
    if (cols.account === undefined) {
      setError("We couldn't find an account name column. Name one column “Account name” and try again.");
      return;
    }
    const rows = scoreRows(all.slice(1), cols);
    if (!rows.length) {
      setError("No accounts found in that file.");
      return;
    }
    setResult({ rows, cols, fileName });
    trackEvent("risk_check_run", { source, accounts: rows.length, columns: Object.keys(cols).length });
    requestAnimationFrame(() => document.getElementById("rc-results")?.scrollIntoView({ behavior: "smooth" }));
  }

  function onFile(file: File | undefined) {
    if (!file) return;
    if (file.size > 5_000_000) {
      setError("That file is over 5 MB. Export just the columns listed below and try again.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => run(String(reader.result ?? ""), file.name, "upload");
    reader.onerror = () => setError("We couldn't read that file. Save it as CSV and try again.");
    reader.readAsText(file);
  }

  function downloadTemplate() {
    const blob = new Blob([sampleCsv()], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "muster-risk-check-template.csv";
    a.click();
    URL.revokeObjectURL(a.href);
    trackEvent("risk_check_template_download");
  }

  const top = result?.rows.slice(0, 10) ?? [];
  const high = result?.rows.filter((r) => r.band === "High") ?? [];
  const arrAtRisk = high.reduce((s, r) => s + (r.arr ?? 0), 0);
  const missing = result ? FIELDS.filter((f) => f.key !== "account" && result.cols[f.key] === undefined) : [];

  return (
    <>
      <section className="sx-section">
        <div className="sx-wrap">
          <div
            className={`rc-drop ${dragging ? "is-dragging" : ""}`}
            onDragOver={(e) => {
              e.preventDefault();
              setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragging(false);
              onFile(e.dataTransfer.files?.[0]);
            }}
          >
            <FileUp size={28} aria-hidden="true" />
            <p className="rc-drop-title">Drop your account list here</p>
            <p>A CSV export from your CRM, billing tool or spreadsheet. One row per account.</p>
            <div className="sx-ctas" style={{ justifyContent: "center", marginTop: 20 }}>
              <button type="button" className="sx-btn sx-btn-primary" onClick={() => inputRef.current?.click()}>
                Choose a CSV file
              </button>
              <button
                type="button"
                className="sx-btn sx-btn-ghost"
                onClick={() => run(sampleCsv(), "Sample data", "sample")}
              >
                Try it with sample data
              </button>
            </div>
            <input
              ref={inputRef}
              type="file"
              accept=".csv,text/csv"
              hidden
              onChange={(e) => {
                onFile(e.target.files?.[0]);
                e.target.value = "";
              }}
            />
            <p className="rc-private">
              <Lock size={14} aria-hidden="true" /> Your file never leaves your browser. Nothing is uploaded or stored.
            </p>
          </div>
          {error && (
            <p className="rc-error" role="alert">
              {error}
            </p>
          )}

          <div className="sx-grid sx-grid-2" style={{ marginTop: 28 }}>
            <div className="sx-card">
              <h3>Columns we read</h3>
              <p style={{ marginBottom: 12 }}>
                Only “Account name” is required. Every extra column makes the read sharper. Column names don't have to
                match exactly.
              </p>
              <ul className="rc-fields">
                {FIELDS.map((f) => (
                  <li key={f.key}>
                    <strong>{f.label}</strong> <span>{f.hint}</span>
                  </li>
                ))}
              </ul>
              <button type="button" className="rc-link" onClick={downloadTemplate}>
                <Download size={14} aria-hidden="true" /> Download a template CSV
              </button>
            </div>
            <div className="sx-card">
              <h3>How we score</h3>
              <p style={{ marginBottom: 12 }}>Simple rules you can check. Each account gets points for:</p>
              <ul className="rc-fields">
                <li>
                  <strong>Renewal soon</strong> <span>within 30 days +25, within 90 days +15</span>
                </li>
                <li>
                  <strong>Gone quiet</strong> <span>no contact for 60+ days +22, 30+ days +12</span>
                </li>
                <li>
                  <strong>Usage drop</strong> <span>30%+ down +25, 15%+ down +15</span>
                </li>
                <li>
                  <strong>Champion left</strong> <span>+25</span>
                </li>
                <li>
                  <strong>Support load</strong> <span>5+ open tickets +15, 3+ +8</span>
                </li>
                <li>
                  <strong>Failed payment</strong> <span>+15</span>
                </li>
                <li>
                  <strong>Low NPS or health</strong> <span>NPS 6 or less +10, health under 50 +15</span>
                </li>
              </ul>
              <p style={{ marginTop: 12 }}>
                High risk means 50+ points, or three warning signs at once. Muster itself goes much further: it reads
                emails, calls and tickets, and compares each account with its own normal.
              </p>
            </div>
          </div>
        </div>
      </section>

      {result && (
        <section className="sx-section" id="rc-results">
          <div className="sx-wrap">
            <p className="sx-eyebrow">Your results · {result.fileName}</p>
            <h2>Your 10 riskiest accounts</h2>
            <div className="sx-grid sx-grid-3" style={{ margin: "24px 0" }}>
              <div className="sx-card rc-stat">
                <p>Accounts checked</p>
                <strong>{result.rows.length}</strong>
              </div>
              <div className="sx-card rc-stat">
                <p>High risk</p>
                <strong>{high.length}</strong>
              </div>
              <div className="sx-card rc-stat">
                <p>Revenue on high-risk accounts</p>
                <strong>{result.cols.arr === undefined ? "Add ARR" : money(arrAtRisk)}</strong>
              </div>
            </div>

            <div className="sx-table-wrap">
              <table className="sx-table rc-table">
                <thead>
                  <tr>
                    <th scope="col">#</th>
                    <th scope="col">Account</th>
                    <th scope="col">Risk</th>
                    <th scope="col">Why</th>
                    {result.cols.arr !== undefined && <th scope="col">Revenue</th>}
                  </tr>
                </thead>
                <tbody>
                  {top.map((r, i) => (
                    <tr key={`${r.account}-${i}`}>
                      <td>{i + 1}</td>
                      <th scope="row">{r.account}</th>
                      <td>
                        <span className={`rc-band rc-band-${r.band.toLowerCase()}`}>
                          {r.band} · {r.score}
                        </span>
                      </td>
                      <td>{r.reasons.length ? r.reasons.join(" · ") : "No warning signs in this file"}</td>
                      {result.cols.arr !== undefined && <td>{r.arr !== undefined ? money(r.arr) : "-"}</td>}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {missing.length > 0 && (
              <p className="sx-table-note">
                Not in your file: {missing.map((m) => m.label).join(", ")}. Add them for a sharper read.
              </p>
            )}

            <div className="sx-cta" style={{ marginTop: 32 }}>
              <h2 style={{ fontSize: "clamp(1.5rem, 3vw, 2.1rem)", lineHeight: 1.15, margin: "0 0 12px" }}>
                This is a snapshot. Muster watches every day.
              </h2>
              <p style={{ maxWidth: "60ch", lineHeight: 1.6, margin: 0 }}>
                A spreadsheet only knows what you exported. Muster reads your CRM, billing, tickets, email and calls,
                flags new risk the week it starts and drafts the save for your CSM to approve.
              </p>
              <div className="sx-ctas">
                <Link
                  href="/free-trial"
                  className="sx-btn sx-btn-primary"
                  onClick={() => trackEvent("risk_check_cta", { cta: "free_trial" })}
                >
                  Start your free month <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
              <p className="sx-note">1 month free, no card needed. First risk brief within 48 hours.</p>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
