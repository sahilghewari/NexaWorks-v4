"use client";

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import "./free-trial-form.css";

const ROLES = [
  "VP of Customer Success",
  "Head of Customer Success",
  "Director of Customer Success",
  "CS Manager or Team Lead",
  "CSM",
  "CS Operations",
  "Other",
];

const TEAM_SIZES = ["1 to 4", "5 to 10", "11 to 20", "21 to 30", "More than 30"];

const TOOLS = [
  "HubSpot",
  "Salesforce",
  "Zendesk",
  "Intercom",
  "Freshdesk",
  "Gong or call recordings",
  "Slack",
  "Product usage data",
  "Spreadsheets",
];

function newId() {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

/** The one trial signup form, used on /free-trial and on /pricing#signup. */
export default function FreeTrialForm({ placement }: { placement: "free-trial" | "pricing" }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [teamSize, setTeamSize] = useState("");
  const [tools, setTools] = useState<string[]>([]);
  const [otherTools, setOtherTools] = useState("");
  const [productEmails, setProductEmails] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [error, setError] = useState("");
  const [submissionId] = useState(newId);

  const toggle = (tool: string) =>
    setTools((cur) => (cur.includes(tool) ? cur.filter((t) => t !== tool) : [...cur, tool]));

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setError("");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          company,
          role,
          csmSeats: teamSize,
          dataSources: otherTools.trim() ? [...tools, otherTools.trim()] : tools,
          productEmails,
          source: "muster-free-month",
          page: `/${placement}`,
          submissionId,
        }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Something went wrong. Please try again.");
      }
      trackEvent("sign_up", { method: "free_trial", form_location: `${placement.replace("-", "_")}_page`, team_size: teamSize });
      setStatus("success");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="ft-success" role="status">
        <span className="ft-success-icon" aria-hidden="true">
          <Check size={22} />
        </span>
        <h3>Your free month is on its way</h3>
        <p>
          Thanks, {name.split(" ")[0] || "there"}. We will email {email} within one business day to set up your
          workspace and book a short setup call. No card needed.
        </p>
      </div>
    );
  }

  return (
    <form className="ft-form" onSubmit={onSubmit} aria-busy={status === "loading"}>
      <div className="ft-row">
        <label className="ft-field">
          <span>Full name</span>
          <input required autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
        </label>
        <label className="ft-field">
          <span>Work email</span>
          <input
            required
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>
      </div>
      <div className="ft-row">
        <label className="ft-field">
          <span>Company</span>
          <input required autoComplete="organization" value={company} onChange={(e) => setCompany(e.target.value)} />
        </label>
        <label className="ft-field">
          <span>Your role</span>
          <select required value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="" disabled>
              Choose one
            </option>
            {ROLES.map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
        </label>
      </div>
      <label className="ft-field">
        <span>CS team size</span>
        <select required value={teamSize} onChange={(e) => setTeamSize(e.target.value)}>
          <option value="" disabled>
            Choose a size
          </option>
          {TEAM_SIZES.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </label>

      <fieldset className="ft-tools">
        <legend>Tools you use today (CRM, support and more)</legend>
        <div className="ft-chips">
          {TOOLS.map((t) => (
            <label key={t} className="ft-chip" data-on={tools.includes(t) ? "" : undefined}>
              <input type="checkbox" checked={tools.includes(t)} onChange={() => toggle(t)} />
              {t}
            </label>
          ))}
        </div>
        <label className="ft-field ft-field-sm">
          <span>Anything else? (optional)</span>
          <input value={otherTools} onChange={(e) => setOtherTools(e.target.value)} placeholder="e.g. Pipedrive, Jira" />
        </label>
      </fieldset>

      <label className="ft-check">
        <input type="checkbox" required />
        <span>
          I agree to the <a href="/trial-terms">trial terms</a> and the <a href="/privacy">privacy policy</a>.
        </span>
      </label>
      <label className="ft-check">
        <input type="checkbox" checked={productEmails} onChange={(e) => setProductEmails(e.target.checked)} />
        <span>Send me occasional product updates and tips by email. You can unsubscribe at any time. (optional)</span>
      </label>

      <button className="ft-submit" type="submit" disabled={status === "loading"}>
        {status === "loading" ? "Sending..." : "Start your free month"}
        {status !== "loading" && <ArrowRight size={17} aria-hidden="true" />}
      </button>
      <p className="ft-form-note">No credit card. No automatic billing. Cancel any time.</p>
      {status === "error" && (
        <p className="ft-error" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}
