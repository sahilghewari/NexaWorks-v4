import { pageMetadata } from "@/lib/og";
export const metadata = pageMetadata({
  title: "Cancellation Policy",
  description:
    "How to cancel a Muster AI trial or subscription, and how cancellations work for our one-time AI Visibility Audits.",
  path: "/cancellation-policy",
});

const sections = [
  {
    h: "Cancelling a Muster trial",
    p: [
      "You can end a free trial at any time, with nothing to pay, by emailing hello@nexaworks.tech. Our Trial Terms explain what happens to your data.",
    ],
  },
  {
    h: "Cancelling a Muster subscription",
    p: [
      "Monthly plans can be cancelled at any time. You can export all your data before you go and ask for full deletion. Downgrades apply from your next billing period.",
    ],
  },
  {
    h: "AI Visibility Audits",
    p: [
      "Once payment for an AI Visibility Audit is completed, it cannot be cancelled in exchange for a refund. Work begins immediately.",
      "If you need to pause an audit for a genuine reason, write to hello@nexaworks.tech and we will make a reasonable effort to reschedule delivery, but the fee remains non-refundable.",
      "You may decline any audit at any time before paying, with no charge and no obligation.",
    ],
  },
  {
    h: "Free snapshot requests",
    p: [
      "A free AI Visibility Snapshot request can be withdrawn at any time. Email hello@nexaworks.tech and we will delete your request and any associated data.",
    ],
  },
  {
    h: "Cancellation by us",
    p: [
      "In the rare case we cannot deliver a paid audit (for example, a conflict of interest, or no access to the data we need through no fault of yours), we will cancel it and refund the payment in full.",
    ],
  },
  {
    h: "Questions",
    p: [
      "hello@nexaworks.tech or +91 83569 54152.",
    ],
  },
];

export default function CancellationPolicyPage() {
  return (
    <section className="sp-section" style={{ backgroundColor: "var(--nw-canvas)" }}>
      <div className="container-nw max-w-4xl pt-16 pb-24">
        <p className="eyebrow mb-6" style={{ color: "var(--nw-accent)" }}>
          Legal
        </p>
        <h1 className="mb-4" style={{ color: "var(--nw-ink)" }}>
          Cancellation Policy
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
