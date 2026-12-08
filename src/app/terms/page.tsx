export const metadata = {
  title: "Terms of Service",
  description:
    "The terms for using Muster AI, the revenue retention assistant for CS teams by NexaWorks Technologies, and for our one-time AI Visibility Audits.",
  alternates: { canonical: "/terms" },
};

const sections = [
  {
    h: "1. Who we are",
    p: [
      "NexaWorks Technologies (“NexaWorks”, “we”, “us”), operated by Sahil Sanjay Ghewari and based in Mumbai, Maharashtra, India, builds and runs Muster AI (“Muster”), the revenue retention assistant for CS teams. These terms govern your use of Muster, our websites, and our one-time AI Visibility Audits.",
    ],
  },
  {
    h: "2. Muster AI",
    p: [
      "Muster is software you subscribe to. It watches your customer accounts across the tools you connect, warns your team about risk and drafts work for approval. Nothing reaches a customer without approval from a person on your team, and messages about pricing, legal, security, cancellation or complaints always go to a person.",
      "Plans and prices are published on our pricing page. There is no implementation fee. Every plan includes 5 users, and each extra user is billed as shown on the pricing page.",
      "Free trials are covered by our Trial Terms. A trial is never converted to a paid plan without your clear agreement.",
    ],
  },
  {
    h: "3. Billing, plan changes and cancellation",
    p: [
      "Paid plans are billed monthly or yearly, as you choose. Upgrades apply straight away; downgrades apply from your next billing period.",
      "Monthly plans can be cancelled at any time. You can export all your data and ask for full deletion. Prices are exclusive of any applicable taxes unless stated otherwise.",
    ],
  },
  {
    h: "4. Your data",
    p: [
      "You own the data you connect or upload. We use it only to provide Muster to you, as described in our Privacy Policy. It is not used to train AI models and is not shared with other customers.",
    ],
  },
  {
    h: "5. Your responsibilities",
    p: [
      "Only connect data you have the right to share with us, keep your sign-in details to yourself, and review drafts before you approve them. Decisions about your customers remain yours.",
      "Do not misuse the service: no attempts to disrupt, overload or get around its security, no reverse engineering, and no use of Muster to build a competing product.",
    ],
  },
  {
    h: "6. AI Visibility Audits (one-time NexaWorks service)",
    p: [
      "Our AI Visibility Audits are a separate, one-time NexaWorks service and are not part of Muster. Each audit's scope, deliverables and delivery timeline are shown before you pay.",
      "Audits are billed upfront in INR or USD as quoted. Payments are processed through Razorpay; we never see or store your card, UPI or bank credentials. Work begins once payment is confirmed. Our Refund Policy and Cancellation Policy explain how audit payments are handled.",
      "Audit reports created for you are yours to use internally once paid. Our underlying methods, scoring models and templates remain our intellectual property.",
    ],
  },
  {
    h: "7. Limitation of liability",
    p: [
      "Muster and our audits provide analysis, warnings, drafts and recommendations; business decisions remain yours. To the maximum extent permitted by law, our total liability is limited to the fees you paid us for the service in question, and we are not liable for indirect, incidental or consequential losses.",
    ],
  },
  {
    h: "8. Changes and contact",
    p: [
      "We may update these terms. For questions, contact hello@nexaworks.tech or +91 83569 54152.",
      "These terms are governed by the laws of India, with jurisdiction in Mumbai, Maharashtra.",
    ],
  },
];

export default function TermsPage() {
  return (
    <section className="sp-section" style={{ backgroundColor: "var(--nw-canvas)" }}>
      <div className="container-nw max-w-4xl pt-16 pb-24">
        <p className="eyebrow mb-6" style={{ color: "var(--nw-accent)" }}>
          Legal
        </p>
        <h1 className="mb-4" style={{ color: "var(--nw-ink)" }}>
          Terms of Service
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
