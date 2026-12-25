import { pageMetadata } from "@/lib/og";
export const metadata = pageMetadata({
  title: "Refund Policy",
  description:
    "How NexaWorks Technologies handles refunds for Muster AI subscriptions and for our one-time AI Visibility Audits.",
  path: "/refund-policy",
});

const sections = [
  {
    h: "Muster AI subscriptions",
    p: [
      "The Muster free trial needs no card, so there is nothing to refund: nothing is charged automatically when it ends.",
      "Monthly plans can be cancelled at any time, so you are not billed again after you cancel. For any question about a subscription charge, write to hello@nexaworks.tech with your invoice and we will look into it.",
    ],
  },
  {
    h: "AI Visibility Audits: no refunds",
    p: [
      "Payments for our one-time AI Visibility Audits are final. We do not offer refunds once a payment has been completed, including for change of mind, delayed internal review or results you disagree with.",
      "This is because each audit is custom, expert-delivered digital work that begins as soon as payment is confirmed, and the effort cannot be recovered or resold.",
      "Please ask every question you have before you pay, because the payment cannot be reversed afterwards.",
    ],
  },
  {
    h: "Duplicate or erroneous charges",
    p: [
      "If you were charged twice for the same purchase because of a technical error on our side, write to hello@nexaworks.tech within 7 days with your payment receipt. Genuine duplicate charges will be corrected.",
    ],
  },
  {
    h: "Chargebacks",
    p: [
      "Please contact us before raising a chargeback or payment dispute with your bank. For audits, a chargeback raised without contacting us first ends the engagement immediately, with no deliverable owed.",
    ],
  },
  {
    h: "Questions",
    p: [
      "hello@nexaworks.tech or +91 83569 54152.",
    ],
  },
];

export default function RefundPolicyPage() {
  return (
    <section className="sp-section" style={{ backgroundColor: "var(--nw-canvas)" }}>
      <div className="container-nw max-w-4xl pt-16 pb-24">
        <p className="eyebrow mb-6" style={{ color: "var(--nw-accent)" }}>
          Legal
        </p>
        <h1 className="mb-4" style={{ color: "var(--nw-ink)" }}>
          Refund Policy
        </h1>
        <p className="text-sm mb-16" style={{ color: "var(--nw-ink-soft)" }}>
          Last updated: December 8, 2026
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
