import { pageMetadata } from "@/lib/og";
import type { Metadata } from "next";
import Link from "next/link";
import { X } from "lucide-react";
import LegalShell, { type LegalSection } from "@/components/marketing/legal/LegalShell";

export const metadata: Metadata = pageMetadata({
  title: "Security and Data Protection | Muster AI",
  description:
    "How Muster AI protects your data: separate workspaces, role-based access, encrypted credentials, a full audit trail and email approval controls.",
  path: "/security",
});

const UPDATED = "December 30, 2026";

const SUBPROCESSORS: { name: string; purpose: string; location: string }[] = [
  { name: "Our hosting provider", purpose: "Runs the Muster app, database and file storage", location: "India" },
  { name: "Anthropic", purpose: "AI processing (Claude models)", location: "United States" },
  { name: "Resend", purpose: "Sends invitations and the customer emails you approve", location: "United States" },
  { name: "Slack", purpose: "Notices to your own team, only if you connect Slack", location: "United States" },
];

/**
 * Every point here is backed by the Muster AI code as of the date above. Keep it that way:
 * no SOC 2 claims, and anything not built yet goes under "On our roadmap".
 */
const SECTIONS: LegalSection[] = [
  {
    h: "What Muster will never do",
    intro: ["Your team keeps the relationships and the final say. These are the rules Muster works by:"],
    body: (
      <ul className="lg-never">
        {[
          "Turn on auto-send by default",
          "Handle cancellation, pricing, legal or complaints on its own",
          "Train AI models on your data, or share it with other customers",
          "Flag an account without showing the evidence behind it",
          "Replace your CSMs or ask you to rip out your CRM",
        ].map((n) => (
          <li key={n}>
            <X size={16} aria-hidden="true" /> {n}
          </li>
        ))}
      </ul>
    ),
  },
  {
    h: "Data security",
    points: [
      { k: "Workspace isolation", v: "Every workspace is walled off inside the database itself (Postgres row-level security), not only in the app. The app connects with a database role that cannot bypass those walls, and automated tests check that one workspace can never read another's records." },
      { k: "Hosting", v: "The Muster app, database and file storage are hosted in India." },
      { k: "Encryption in transit", v: "All traffic uses HTTPS, with HSTS so browsers never fall back to plain HTTP." },
      { k: "Encryption at rest", v: "Connected-app credentials, sign-in tokens and contract notes are encrypted with AES-256-GCM before they are stored. API keys, invitation links and portal links are stored only as one-way hashes." },
      { k: "Export", v: "Admins can export all workspace data as a ZIP file at any time." },
      { k: "Deletion", v: "Deleting a workspace starts a 7-day grace period, after which all its data and files are permanently removed." },
    ],
  },
  {
    h: "Muster AI",
    points: [
      { k: "Model provider", v: "Muster uses Anthropic's Claude models. Under Anthropic's commercial terms, your data is not used to train their models." },
      { k: "No training on your data", v: "We do not use your data to train AI models, and it is never shared with other customers." },
      { k: "Scoped requests", v: "Each AI request carries only your own workspace's records." },
      { k: "Numbers by code", v: "Health, risk and revenue numbers are calculated by code, not guessed by the AI, and each one links to the records behind it." },
      { k: "No AI content in logs", v: "AI prompts and answers are never written to our logs." },
    ],
  },
  {
    h: "Human approval",
    points: [
      { k: "Drafts first", v: "Every customer email starts as a draft that a person approves." },
      { k: "Auto-send off by default", v: "Turning it on takes an Admin and is recorded in the audit log. Even with auto-send on, guards hold emails during quiet hours and weekends, stop double emails, and pause during serious support tickets." },
      { k: "Sensitive topics", v: "Anything about pricing, legal, security, cancellation or complaints always goes to a person." },
      { k: "CRM write-back", v: "Writing back to your CRM is off until an Admin turns it on and chooses the fields, and a person approves each update." },
    ],
  },
  {
    h: "Access control",
    points: [
      { k: "Roles", v: "Four roles: Admin, CS leader, CSM and Viewer, with permissions checked on the server." },
      { k: "Scoped visibility", v: "CSMs can be limited to their own book of accounts, and revenue figures can be hidden per person." },
      { k: "Passwords", v: "Passwords are stored with argon2id and must be at least 12 characters." },
      { k: "Brute-force protection", v: "Repeated failed sign-ins are rate limited and the source IP is blocked." },
      { k: "Sessions", v: "Sessions use secure, HttpOnly cookies." },
    ],
  },
  {
    h: "Application security",
    points: [
      { k: "Audit trail", v: "Every action by a person, an AI agent or an integration is recorded, with before and after values. The log is append-only: the database refuses edits and deletions. Admins can view and export it." },
      { k: "File scanning", v: "Uploaded files are scanned for malware before they are accepted." },
      { k: "Secret scanning", v: "Our code is scanned for leaked secrets on every change, across its full history." },
      { k: "Clean logs", v: "Our logs strip out secrets, email addresses, message bodies and AI content." },
    ],
  },
  {
    h: "Subprocessors",
    intro: ["These services handle customer data so Muster can work:"],
    body: (
      <div className="lg-table-wrap" tabIndex={0} role="region" aria-label="Subprocessors">
        <table className="lg-table">
          <thead>
            <tr>
              <th scope="col">Service</th>
              <th scope="col">What it does</th>
              <th scope="col">Location</th>
            </tr>
          </thead>
          <tbody>
            {SUBPROCESSORS.map((s) => (
              <tr key={s.name}>
                <th scope="row">{s.name}</th>
                <td>{s.purpose}</td>
                <td>{s.location}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    ),
  },
  {
    h: "Compliance and roadmap",
    intro: [
      "Muster AI is not SOC 2 certified yet. Our controls follow SOC 2 principles, and these are on our roadmap:",
    ],
    points: [
      { k: "SOC 2 Type II", v: "An independent audit of our controls." },
      { k: "Two-factor sign-in and SSO", v: "Two-factor authentication and single sign-on for workspaces." },
      { k: "Off-site backups", v: "Automated, off-site database backups." },
      { k: "Zero data retention", v: "A signed zero-data-retention agreement with our AI provider." },
    ],
  },
  {
    h: "Reporting security issues",
    intro: [
      <>
        To report a vulnerability, ask for a security review or request a Data Processing Agreement (available on Enterprise), email{" "}
        <a href="mailto:hello@nexaworks.tech?subject=Security">hello@nexaworks.tech</a> with &ldquo;Security&rdquo; in the subject. We reply within one business day.
      </>,
      <>
        See also our <Link href="/privacy">privacy policy</Link> and <Link href="/terms">terms of service</Link>.
      </>,
    ],
  },
];

export default function SecurityPage() {
  return (
    <LegalShell
      title="Security practices"
      updated={UPDATED}
      current="/security"
      numbered={false}
      sections={SECTIONS}
      lead={
        <>
          <p>
            Muster reads your customer data to do its job, so this page says plainly what protects it today and what we are still building.
          </p>
          <p className="lg-note">
            <strong>SOC 2 status:</strong> Muster AI is not SOC 2 certified yet. Our controls follow SOC 2 principles, including workspace isolation, role-based access, encrypted credentials and an append-only audit trail, and a SOC 2 Type II audit is on our roadmap.
          </p>
        </>
      }
    />
  );
}
