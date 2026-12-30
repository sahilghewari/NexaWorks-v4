import { pageMetadata } from "@/lib/og";
import { COMPANY } from "@/lib/company";
import Link from "next/link";
import {
  ArrowRight,
  ChevronDown,
  FileCheck2,
  KeyRound,
  Lock,
  Mail,
  MapPin,
  Phone,
  PlayCircle,
  Plug,
  Sparkles,
  Trash2,
  Users,
} from "lucide-react";
import { MusterLockup } from "@/components/brand/MusterMark";
import FreeTrialForm from "@/components/marketing/FreeTrialForm";
import DotLife from "@/components/dots/DotLife";
import { Floaters, type Floater } from "@/components/dots/Dot";
import "./free-trial.css";

const TEAM: Floater[] = [
  { who: "watcher", x: 9, y: 34, size: 124 },
  { who: "champion", x: 17, y: 74, size: 100, delay: 4 },
  { who: "support", x: 91, y: 36, size: 120, delay: 2 },
  { who: "promise", x: 82, y: 76, size: 98, delay: 5 },
];

const TITLE = "Start a free month of Muster AI | Customer Success Platform";
const DESCRIPTION =
  "Try Muster free for a month. See every account's risk in one place, from your CRM, email, calls and support data. No card, up to 5 users.";

export const metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: "/free-trial",
});

const SCATTER = [
  { tool: "CRM", note: "Renewal date, ARR, owner" },
  { tool: "Email", note: "The thread where the champion went quiet" },
  { tool: "Call notes", note: "The pricing worry raised last quarter" },
  { tool: "Support", note: "Three open P1 tickets" },
  { tool: "Product data", note: "Logins down 40% since March" },
];

const STEPS = [
  {
    icon: Plug,
    title: "Connect your tools",
    text: "Link your CRM, support desk, email, calls and product data with read-only access, or start from a spreadsheet. We help you set it up.",
  },
  {
    icon: Sparkles,
    title: "Muster builds account context",
    text: "Every signal is matched to the right account and kept current, so each account has one clear picture with the evidence behind it.",
  },
  {
    icon: Users,
    title: "Your team sees what needs attention",
    text: "A daily brief ranks the accounts at risk and the ones ready to grow, with the reason and a suggested next step for each.",
  },
];

const TRIAL_INCLUDES = [
  "Full access to Muster for 30 days",
  "Up to 5 users from your team",
  "Setup help from our team, including a kickoff call",
  "Connections to your CRM, support, email, calls and product data",
  "Daily risk and opportunity briefs on your real accounts",
];

const AFTER = [
  { name: "Starter", price: "$49", limit: "Up to 20 customer accounts" },
  { name: "Growth", price: "$99", limit: "Up to 50 customer accounts" },
  { name: "Pro", price: "$625", limit: "Up to 500 customer accounts" },
  { name: "Enterprise", price: "Talk to us", limit: "More accounts, custom terms" },
];

const SECURITY = [
  {
    icon: Lock,
    title: "Encrypted data",
    text: "Data is encrypted in transit. Connected-app credentials and sign-in tokens are encrypted with AES-256-GCM before they are stored.",
  },
  {
    icon: KeyRound,
    title: "Your data stays yours",
    text: "Each company gets its own separate workspace, with access set by role. We do not sell your data or share it with anyone else.",
  },
  {
    icon: Trash2,
    title: "Deletion on request",
    text: "Export everything as a ZIP at any time. Ask us to delete your workspace and all of its data is permanently removed.",
  },
  {
    icon: FileCheck2,
    title: "DPA available",
    text: "Need a data processing agreement for your legal team? We will send one on request before you connect anything.",
  },
];

const FAQS = [
  {
    q: "Do I need a credit card?",
    a: "No. You can start and use the full free month without entering any payment details.",
  },
  {
    q: "What happens after 30 days?",
    a: "Nothing is charged automatically. Before the month ends we check in with you. If you want to keep going, you choose Starter ($49 a month, up to 20 accounts), Growth ($99 a month, up to 50 accounts) or Pro ($625 a month, up to 500 accounts), or talk to us about Enterprise. If you do not choose a plan, your workspace is paused.",
  },
  {
    q: "Who can use it?",
    a: "Up to 5 people from your team during the trial, such as CS leaders, CSMs and CS Ops. Paid plans include 5 users on Starter, 10 on Growth and 20 on Pro, and each extra user is $20 a month.",
  },
  {
    q: "How is our data handled?",
    a: "Muster only needs read access to your tools. Data is encrypted in transit, connection credentials are encrypted at rest, and each company has its own workspace. We do not sell your data. A DPA is available on request, and our trust page has the full detail.",
  },
  {
    q: "Can we cancel?",
    a: "Yes, any time, with nothing to pay. Just tell us. You can export your data first, and we delete your workspace when you ask.",
  },
];

export default function FreeTrialPage() {
  return (
    <div className="ft">
      <a href="#main-content" className="ft-skip">
        Skip to content
      </a>
      <header className="ft-header">
        <div className="ft-wrap ft-header-in">
          <Link href="/" aria-label="Muster AI home">
            <MusterLockup />
          </Link>
          <a href="#signup" className="ft-btn ft-btn-light ft-btn-sm">
            Start your free month
          </a>
        </div>
      </header>

      <main id="main-content" tabIndex={-1}>
        {/* 1. Hero */}
        <section className="ft-hero" aria-labelledby="ft-title">
          <Floaters crew={TEAM} className="ft-team" />
          <div className="ft-wrap ft-hero-in">
            <p className="ft-eyebrow ft-eyebrow-dark">Muster by NexaWorks · Free for 1 month</p>
            <h1 id="ft-title">
              See every account&apos;s risk <em>in one place.</em>
            </h1>
            <p className="ft-hero-sub">
              Muster brings your CRM, email, calls, support and product data together so your CS team knows which
              accounts need attention next. Try it free for a month: no credit card, up to 5 users, and we help you set
              it up.
            </p>
            <div className="ft-hero-ctas">
              <a href="#signup" className="ft-btn ft-btn-light">
                Start your free month <ArrowRight size={17} aria-hidden="true" />
              </a>
              <a href="#demo" className="ft-btn ft-btn-outline">
                <PlayCircle size={17} aria-hidden="true" /> Watch the 1-min demo
              </a>
            </div>
            <p className="ft-hero-note">Built for B2B SaaS CS teams of 5 to 30 people.</p>
          </div>
        </section>

        {/* 2. Problem */}
        <section className="ft-section" aria-labelledby="ft-problem">
          <div className="ft-wrap ft-split">
            <div>
              <p className="ft-eyebrow">The problem</p>
              <h2 id="ft-problem">
                Before every renewal, your CSMs go <em>searching.</em>
              </h2>
              <p className="ft-lead">
                The real story of an account is spread across five tools. So before each renewal call or QBR, a CSM
                spends hours digging through the CRM, old email threads, call notes and support tickets, and the signal
                that mattered still gets missed.
              </p>
              <p className="ft-lead">
                By the time risk shows up in a health score, the customer has often already decided.
              </p>
            </div>
            <ul className="ft-scatter" aria-label="Where account context lives today">
              {SCATTER.map((s) => (
                <li key={s.tool}>
                  <span className="ft-scatter-tool">{s.tool}</span>
                  <span className="ft-scatter-note">{s.note}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 3. How it works */}
        <section className="ft-section ft-tint" aria-labelledby="ft-how">
          <div className="ft-wrap">
            <div className="ft-head">
              <p className="ft-eyebrow">How it works</p>
              <h2 id="ft-how">Three steps to one clear view</h2>
            </div>
            <ol className="ft-steps">
              {STEPS.map((s, i) => (
                <li key={s.title} className="ft-step">
                  <span className="ft-step-num">0{i + 1}</span>
                  <s.icon size={22} aria-hidden="true" className="ft-step-icon" />
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 4. Demo */}
        <section className="ft-section ft-demo" id="demo" aria-labelledby="ft-demo-title">
          <div className="ft-wrap">
            <div className="ft-head">
              <p className="ft-eyebrow">Product demo</p>
              <h2 id="ft-demo-title">See Muster in about a minute</h2>
            </div>
            <div className="ft-video">
              <video
                src="/muster/muster-film-web.mp4"
                poster="/muster/poster-hero.jpg"
                controls
                preload="none"
                playsInline
                aria-label="Muster AI product demo, 1 minute 5 seconds"
              />
            </div>
          </div>
        </section>

        {/* 5. Trial and after */}
        <section className="ft-section ft-tint" aria-labelledby="ft-trial">
          <div className="ft-wrap">
            <div className="ft-head">
              <p className="ft-eyebrow">The offer</p>
              <h2 id="ft-trial">What you get, and what happens after</h2>
            </div>
            <div className="ft-offer">
              <div className="ft-card">
                <h3>In your free month</h3>
                <ul className="ft-list">
                  {TRIAL_INCLUDES.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                <p className="ft-card-foot">No credit card. Nothing to install.</p>
              </div>
              <div className="ft-card">
                <h3>After 30 days</h3>
                <p className="ft-card-text">
                  We never charge you automatically. If Muster is earning its place, you pick a plan. If not, you walk
                  away and owe nothing.
                </p>
                <ul className="ft-plans">
                  {AFTER.map((p) => (
                    <li key={p.name}>
                      <span className="ft-plan-name">{p.name}</span>
                      <span className="ft-plan-limit">{p.limit}</span>
                      <span className="ft-plan-price">
                        {p.price}
                        {p.price.startsWith("$") && <small> /month</small>}
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="ft-card-foot">
                  5, 10 or 20 users included by plan, then $20 a month per extra user.{" "}
                  <Link href="/pricing">See full pricing</Link>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Security */}
        <section className="ft-section" aria-labelledby="ft-sec">
          <div className="ft-wrap">
            <div className="ft-head">
              <p className="ft-eyebrow">Security and compliance</p>
              <h2 id="ft-sec">Your customer data, handled with care</h2>
            </div>
            <div className="ft-sec-grid">
              {SECURITY.map((s) => (
                <div key={s.title} className="ft-sec-card">
                  <s.icon size={20} aria-hidden="true" />
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              ))}
            </div>
            <p className="ft-sec-link">
              <Link href="/security">
                Read how we protect your data on our trust page <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </p>
          </div>
        </section>

        {/* 7. FAQ */}
        <section className="ft-section ft-tint" aria-labelledby="ft-faq">
          <div className="ft-wrap ft-faq-layout">
            <div className="ft-head ft-head-left">
              <p className="ft-eyebrow">FAQ</p>
              <h2 id="ft-faq">Questions about the free month</h2>
            </div>
            <div className="ft-faq">
              {FAQS.map((f) => (
                <details key={f.q}>
                  <summary>
                    <span>{f.q}</span>
                    <ChevronDown size={18} aria-hidden="true" />
                  </summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* 8. Signup */}
        <section className="ft-section ft-signup" id="signup" aria-labelledby="ft-signup-title">
          <div className="ft-wrap ft-signup-in">
            <div className="ft-signup-copy">
              <p className="ft-eyebrow ft-eyebrow-dark">Start today</p>
              <h2 id="ft-signup-title">Start your free month</h2>
              <p>Tell us a little about your team. We will set up your workspace and help you connect your tools.</p>
              <ul className="ft-list ft-list-dark">
                <li>30 days free, no credit card</li>
                <li>Up to 5 users</li>
                <li>Setup help included</li>
                <li>No automatic billing</li>
              </ul>
            </div>
            <div className="ft-form-card">
              <FreeTrialForm placement="free-trial" />
            </div>
          </div>
        </section>
        <DotLife />
      </main>

      {/* 9. Footer */}
      <footer className="ft-footer">
        <div className="ft-wrap ft-footer-in">
          <div>
            <MusterLockup reversed />
            <p className="ft-footer-by">Muster AI is built by <a href={COMPANY}>NexaWorks Technologies</a>.</p>
          </div>
          <address className="ft-footer-contact">
            <span>
              <MapPin size={15} aria-hidden="true" /> NexaWorks, Mumbai, Maharashtra, India
            </span>
            <a href="mailto:hello@nexaworks.tech">
              <Mail size={15} aria-hidden="true" /> hello@nexaworks.tech
            </a>
            <a href="tel:+918356954152">
              <Phone size={15} aria-hidden="true" /> +91 83569 54152
            </a>
          </address>
          <nav aria-label="Legal" className="ft-footer-links">
            <Link href="/privacy">Privacy policy</Link>
            <Link href="/terms">Terms of service</Link>
            <Link href="/trial-terms">Trial terms</Link>
            <Link href="/security">Trust</Link>
            <Link href="/contact">Contact</Link>
          </nav>
        </div>
        <div className="ft-wrap">
          <p className="ft-footer-copy">© {new Date().getFullYear()} NexaWorks. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
