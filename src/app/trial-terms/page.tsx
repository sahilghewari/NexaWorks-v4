import { pageMetadata } from "@/lib/og";
import Link from "next/link";

export const metadata = pageMetadata({
  title: "Free Trial Terms",
  description:
    "The terms of the Muster AI free trial: 30 days, up to 5 users, no automatic billing, what happens to your data at the end, and acceptable use.",
  path: "/trial-terms",
});

const sections = [
  {
    h: "1. Who these terms are with",
    p: [
      "Muster AI (\"Muster\"), the revenue retention assistant for CS teams, is built and run by NexaWorks Technologies (\"NexaWorks\"), based in Mumbai, Maharashtra, India. These trial terms apply when you or your company start a free trial of Muster. Our general Terms of Service and Privacy Policy also apply. Where they differ, these trial terms win for the trial.",
    ],
  },
  {
    h: "2. Trial length",
    p: [
      "The free trial lasts 30 days, starting on the day we give you access to your Muster workspace. One free trial is available per company.",
      "If setup on our side delays your start, we may extend the trial at our discretion. We will confirm any extension by email.",
    ],
  },
  {
    h: "3. Users",
    p: [
      "A trial workspace can have up to 5 users. Users must be employees or contractors of the company that signed up. Accounts are personal: please do not share sign-in details.",
    ],
  },
  {
    h: "4. No payment and no automatic billing",
    p: [
      "The trial is free. We do not ask for a credit card or any other payment details to start it.",
      "When the trial ends, you are not charged automatically and you are not moved onto a paid plan without your clear agreement. If you want to continue, you choose a plan (Starter, Growth, Pro or Enterprise) and confirm it in writing. Current prices are on our pricing page.",
    ],
  },
  {
    h: "5. Your data during and after the trial",
    p: [
      "You keep ownership of all data you connect or upload. We use it only to provide Muster to you, as described in our Privacy Policy, and we do not sell it.",
      "At any time during the trial you can export your workspace data or ask us to delete it.",
      "If the trial ends and you do not choose a paid plan, your workspace is paused and access stops. We keep the data for 30 days in case you change your mind, then permanently delete it. If you ask us to delete it sooner, we will. Deletion also removes the connections to your tools; you can revoke our access in those tools yourself at any time.",
      "A data processing agreement (DPA) is available on request.",
    ],
  },
  {
    h: "6. Acceptable use",
    p: [
      "You agree to use Muster only for your company's own customer success work, and not to: connect data you do not have the right to share with us; use Muster to send spam or unlawful messages; try to break, overload, probe or get around the security of the service; copy, resell or reverse engineer the product; or use it to build a competing product.",
      "We may suspend or end a trial that breaks these rules or puts the service or other customers at risk. Where we reasonably can, we will tell you first.",
    ],
  },
  {
    h: "7. The service during the trial",
    p: [
      "The trial is offered as is. We work hard to keep Muster accurate and available, but risk scores and suggestions are there to support your team's judgment, not replace it. We may improve or change features during the trial.",
      "To the maximum extent the law allows, we are not liable for indirect or consequential losses arising from a free trial.",
    ],
  },
  {
    h: "8. Ending the trial early",
    p: [
      "You can end the trial at any time, with nothing to pay, by emailing hello@nexaworks.tech. We can end a trial with reasonable notice, or straight away under section 6.",
    ],
  },
  {
    h: "9. Changes and contact",
    p: [
      "We may update these terms. The version in place when your trial started applies to that trial. Questions: hello@nexaworks.tech or +91 83569 54152.",
      "These terms are governed by the laws of India, with jurisdiction in Mumbai, Maharashtra.",
    ],
  },
];

export default function TrialTermsPage() {
  return (
    <section className="sp-section" style={{ backgroundColor: "var(--nw-canvas)" }}>
      <div className="container-nw max-w-4xl pt-16 pb-24">
        <p className="eyebrow mb-6" style={{ color: "var(--nw-accent)" }}>
          Legal
        </p>
        <h1 className="mb-4" style={{ color: "var(--nw-ink)" }}>
          Free Trial Terms
        </h1>
        <p className="text-sm mb-6" style={{ color: "var(--nw-ink-soft)" }}>
          Last updated: December 8, 2026
        </p>
        <p className="text-lg leading-relaxed max-w-3xl mb-16" style={{ color: "var(--nw-ink-soft)" }}>
          In short: 30 days free, up to 5 users, no credit card, and no automatic billing at the end. Your data stays
          yours, and we delete it if you do not continue. Ready to start?{" "}
          <Link href="/free-trial#signup" className="underline">
            Start your free month
          </Link>
          .
        </p>
        <div className="space-y-12">
          {sections.map((s) => (
            <div key={s.h} className="pb-12" style={{ borderBottom: "1px solid var(--nw-line-light)" }}>
              <h3 className="mb-4 text-2xl" style={{ color: "var(--nw-ink)" }}>
                {s.h}
              </h3>
              {s.p.map((para, i) => (
                <p key={i} className="text-lg leading-relaxed max-w-3xl mb-4" style={{ color: "var(--nw-ink-soft)" }}>
                  {para}
                </p>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
