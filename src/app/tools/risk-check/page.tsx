import { pageMetadata } from "@/lib/og";
import type { Metadata } from "next";
import { FaqSection } from "@/components/marketing/seo/parts";
import RiskCheck from "./RiskCheck";
import "./risk-check.css";

export const metadata: Metadata = pageMetadata({
  title: "Free Churn Risk Check: Find Your 10 Riskiest Accounts | Muster AI",
  description:
    "Upload a CSV of your accounts and see your 10 riskiest customers in seconds, with the reasons. Free, no signup, and your file never leaves your browser.",
  path: "/tools/risk-check",
});

const FAQS = [
  {
    q: "Is my data uploaded anywhere?",
    a: "No. The file is read and scored inside your browser. Nothing is sent to Muster or anyone else, and nothing is stored.",
  },
  {
    q: "What file do I need?",
    a: "A CSV with one row per account. Only an account name column is required. Add ARR, renewal date, last contact date, usage change, open tickets, failed payments, champion left, NPS or health score for a sharper read.",
  },
  {
    q: "How accurate is it?",
    a: "It is a quick first read using simple rules, shown on this page. Muster goes further: it reads emails, calls, tickets and billing every day and compares each account with its own normal.",
  },
  {
    q: "Do I need to sign up?",
    a: "No. There is no form and no email needed.",
  },
];

export default function RiskCheckPage() {
  return (
    <main className="sx">
      <section className="sx-hero">
        <div className="sx-wrap">
          <p className="sx-eyebrow">Free tool · No signup</p>
          <h1>Find your 10 riskiest accounts in 60 seconds.</h1>
          <p className="sx-lede">
            Drop in a CSV of your accounts. We score each one on renewal timing, silence, usage, support load and
            billing, and show you which to call first, with the reasons.
          </p>
        </div>
      </section>
      <RiskCheck />
      <FaqSection faqs={FAQS} />
    </main>
  );
}
