import Link from "next/link";
import { CheckCircle2, Clock3 } from "lucide-react";
import "./security.css";

export const metadata = {
  title: { absolute: "Security | Muster AI: Revenue Retention Assistant for CS Teams" },
  description:
    "How Muster AI protects your customer data: separate workspaces, role-based access, encrypted credentials, an append-only audit trail and human approval before any customer email.",
  alternates: { canonical: "/security" },
};

const UPDATED = "4 December 2026";

type Block = { title: string; points: string[] };

/** Every point here is backed by the Muster AI code as of the date above. Keep it that way. */
const IN_PLACE: Block[] = [
  {
    title: "Your data stays in your workspace",
    points: [
      "Every workspace is walled off inside the database itself (Postgres row-level security), not only in the app.",
      "The app connects with a database role that cannot bypass those walls.",
      "Automated tests check that one workspace can never read another's records.",
    ],
  },
  {
    title: "Access and sign-in",
    points: [
      "Four roles: Admin, CS leader, CSM and Viewer, with permissions checked on the server.",
      "CSMs can be limited to their own book of accounts, and revenue figures can be hidden per person.",
      "Passwords are stored with argon2id and must be at least 12 characters.",
      "Repeated failed sign-ins are rate limited and the source IP is blocked.",
      "Sessions use secure, HttpOnly cookies.",
    ],
  },
  {
    title: "Encryption",
    points: [
      "All traffic uses HTTPS, with HSTS so browsers never fall back to plain HTTP.",
      "Connected-app credentials, sign-in tokens and contract notes are encrypted with AES-256-GCM before they are stored.",
      "API keys, invitation links and portal links are stored only as one-way hashes.",
    ],
  },
  {
    title: "AI and your data",
    points: [
      "Muster uses Anthropic's Claude models. Under Anthropic's commercial terms, your data is not used to train their models.",
      "Each AI request carries only your own workspace's records.",
      "Health, risk and revenue numbers are calculated by code, not guessed by the AI.",
      "AI prompts and answers are never written to our logs.",
    ],
  },
  {
    title: "Nothing reaches your customers without you",
    points: [
      "Every customer email starts as a draft that a person approves.",
      "Auto-send is off by default. Turning it on takes an Admin and is recorded in the audit log.",
      "Even with auto-send on, guards hold emails during quiet hours and weekends, stop double emails, and pause during serious support tickets.",
      "Anything about pricing, legal, security, cancellation or complaints always goes to a person.",
    ],
  },
  {
    title: "Your other tools",
    points: [
      "Muster reads from your CRM, billing, support, email and call tools to build each account view.",
      "Writing back to your CRM is off until an Admin turns it on, chooses the fields, and a person approves each update.",
    ],
  },
  {
    title: "A full audit trail",
    points: [
      "Every action by a person, an AI agent or an integration is recorded, with before and after values.",
      "The log is append-only: the database refuses edits and deletions.",
      "Admins can view and export the log.",
    ],
  },
  {
    title: "Your data, your call",
    points: [
      "Admins can export all workspace data as a ZIP file at any time.",
      "Deleting a workspace starts a 7-day grace period, after which all its data and files are permanently removed.",
    ],
  },
  {
    title: "Day-to-day safeguards",
    points: [
      "Uploaded files are scanned for malware before they are accepted.",
      "Our code is scanned for leaked secrets on every change, across its full history.",
      "Our logs strip out secrets, email addresses, message bodies and AI content.",
    ],
  },
];

const SUBPROCESSORS: { name: string; purpose: string; location: string }[] = [
  { name: "Our hosting provider", purpose: "Runs the Muster app, database and file storage", location: "India" },
  { name: "Anthropic", purpose: "AI processing (Claude models)", location: "United States" },
  { name: "Resend", purpose: "Sends invitations and the customer emails you approve", location: "United States" },
  { name: "Slack", purpose: "Notices to your own team, only if you connect Slack", location: "United States" },
];

const IN_PROGRESS = [
  "SOC 2 Type II audit (on our roadmap)",
  "Two-factor sign-in and single sign-on (SSO)",
  "Automated, off-site database backups",
  "A signed zero-data-retention agreement with our AI provider",
];

export default function SecurityPage() {
  return (
    <div className="sec">
      <section className="sec-hero" aria-labelledby="sec-title">
        <p className="sec-eyebrow">Security and trust</p>
        <h1 id="sec-title">Your customer data, handled with care.</h1>
        <p className="sec-sub">
          Muster reads your customer data to do its job, so this page says plainly what protects it today and what
          we are still building. Last updated {UPDATED}.
        </p>
        <div className="sec-status" role="note">
          <strong>SOC 2 status:</strong> Muster AI is not SOC 2 certified yet. Our controls follow SOC 2 principles,
          including workspace isolation, role-based access, encrypted credentials and an append-only audit trail, and a
          SOC 2 Type II audit is on our roadmap.
        </div>
      </section>

      <section className="sec-section" aria-labelledby="sec-inplace">
        <h2 id="sec-inplace">In place today</h2>
        <div className="sec-grid">
          {IN_PLACE.map((b) => (
            <article key={b.title} className="sec-card">
              <h3>{b.title}</h3>
              <ul>
                {b.points.map((p) => (
                  <li key={p}>
                    <CheckCircle2 size={16} aria-hidden="true" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="sec-section" aria-labelledby="sec-where">
        <h2 id="sec-where">Where your data goes</h2>
        <p className="sec-lead">
          The Muster app and your data are hosted in India. These services also handle customer data so Muster can
          work:
        </p>
        <div className="sec-table-wrap" tabIndex={0} role="region" aria-labelledby="sec-where">
          <table className="sec-table">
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
      </section>

      <section className="sec-section" aria-labelledby="sec-next">
        <h2 id="sec-next">What we are working on</h2>
        <ul className="sec-next">
          {IN_PROGRESS.map((p) => (
            <li key={p}>
              <Clock3 size={16} aria-hidden="true" />
              <span>{p}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="sec-section sec-contact" aria-labelledby="sec-contact">
        <h2 id="sec-contact">Questions or a security issue?</h2>
        <p>
          For a security review, a Data Processing Agreement (available on Enterprise), or to report a vulnerability,
          email <a href="mailto:hello@nexaworks.tech?subject=Security">hello@nexaworks.tech</a> with &ldquo;Security&rdquo;
          in the subject. We reply within one business day.
        </p>
        <p>
          See also our <Link href="/privacy">Privacy Policy</Link> and <Link href="/pricing">pricing</Link>.
        </p>
      </section>
    </div>
  );
}
