import { pageMetadata } from "@/lib/og";
export const metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "How NexaWorks Technologies collects, uses and protects personal data across Muster AI and our websites, and your rights under India's DPDP Act, 2023.",
  path: "/privacy",
});

const sections = [
  {
    h: "1. Who we are",
    p: [
      "NexaWorks Technologies (“NexaWorks”, “we”, “us”), based in Mumbai, Maharashtra, India, builds and runs Muster AI (“Muster”), the revenue retention assistant for CS teams. This policy explains what personal data we collect through Muster, our websites (mustercs.com and nexaworks.tech) and our one-time AI Visibility Audits, and how we use it.",
      "For the purposes of India's Digital Personal Data Protection Act, 2023 (the “DPDP Act”), NexaWorks is the data fiduciary for the personal data described here. Where we process your customers' data inside Muster on your behalf, your company decides why that data is processed, and we process it only to provide Muster to you.",
    ],
  },
  {
    h: "2. Information we collect",
    p: [
      "Information you give us: when you sign up for a trial, book a call, apply to our community or request an audit, we collect your name, work email, company, role, team size, the tools you use and anything else you include in our forms.",
      "Workspace data: when you connect tools to Muster or upload a file, Muster stores the account, ticket, billing, email and other records those sources send, so it can watch your accounts and draft work for your team.",
      "Payment information: audit payments are processed by Razorpay. We never see or store your card numbers, UPI IDs or bank credentials.",
      "Usage information: our websites use Google Analytics to count visits and see which pages people use. We do not run cross-site advertising trackers.",
      "Cookies: mustercs.com uses Google Analytics cookies to recognise a returning browser and measure visits. If you visit from the EU, the UK or Switzerland, they stay off until you accept them. Elsewhere they are on by default, and by using the site you agree to them. You can change this at any time with “Cookie settings” in the footer. While they are off, Google Analytics does not use cookies for your visits and we receive only basic, cookieless page signals.",
    ],
  },
  {
    h: "3. Why we use it",
    p: [
      "To provide Muster: watching your accounts, warning your team about risk, drafting work for approval, and supporting you during setup.",
      "To respond to your requests: setting up your trial, booking calls, delivering audits and replying to your questions.",
      "To send product emails only if you opted in. You can unsubscribe at any time.",
      "Your workspace data is used only to serve your own company. It is not used to train AI models and is never shared with other customers. We do not sell personal data.",
    ],
  },
  {
    h: "4. Who we share it with",
    p: [
      "We share the minimum needed with the service providers that help us run Muster and our websites: our hosting provider (India), Anthropic (AI processing, US), Resend (email delivery, US), Slack (notifications you turn on, US), Google (analytics and our internal records of signups) and Razorpay (audit payments). Our security page lists the providers that process workspace data.",
      "Our free success plan builder sends the text you paste to Anthropic to write the plan. We do not save the text or the plan. Anthropic may keep it for up to 30 days for safety checks and does not use it to train its models.",
      "We may disclose information if the law requires it or to protect our legal rights.",
    ],
  },
  {
    h: "5. How long we keep it",
    p: [
      "We keep personal data only as long as we need it for the purpose it was collected for, or as the law requires.",
      "Muster workspace data: admins can export all workspace data at any time. Deleting a workspace starts a 7-day grace period, after which its data and files are permanently removed. If a free trial ends and you do not choose a plan, we keep the workspace for 30 days and then permanently delete it, as our trial terms describe.",
    ],
  },
  {
    h: "6. Your rights under the DPDP Act",
    p: [
      "As a data principal, you can ask us to: tell you what personal data we hold about you and how we use it; correct, complete or update it; erase it when it is no longer needed for the purpose it was collected for; and withdraw consent you have given, with no effect on processing done before you withdrew it. You can also nominate another person to exercise these rights on your behalf.",
      "To use any of these rights, or to raise a grievance, write to hello@nexaworks.tech. If you are not satisfied with our response, you may complain to the Data Protection Board of India.",
    ],
  },
  {
    h: "7. Security",
    p: [
      "Each company's Muster data is kept in its own workspace with role-based access. Data is encrypted in transit, and connected-app credentials and sign-in tokens are encrypted with AES-256-GCM before they are stored. Our security page describes what is in place today and what we are still working on.",
    ],
  },
  {
    h: "8. Changes and contact",
    p: [
      "We may update this policy. The current version is always posted here with the date it was last updated.",
      "Questions about your privacy: hello@nexaworks.tech or +91 83569 54152.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <section className="sp-section" style={{ backgroundColor: "var(--nw-canvas)" }}>
      <div className="container-nw max-w-4xl pt-16 pb-24">
        <p className="eyebrow mb-6" style={{ color: "var(--nw-accent)" }}>
          Legal
        </p>
        <h1 className="mb-4" style={{ color: "var(--nw-ink)" }}>
          Privacy Policy
        </h1>
        <p className="text-sm mb-16" style={{ color: "var(--nw-ink-soft)" }}>
          Last updated: December 28, 2026
        </p>
        <div className="space-y-12">
          {sections.map((s) => (
            <div key={s.h} className="pb-12" style={{ borderBottom: "1px solid var(--nw-line-light)" }}>
              <h3 className="mb-4 text-2xl" style={{ color: "var(--nw-ink)" }}>
                {s.h}
              </h3>
              {s.p.map((para, i) => (
                <p key={i} id={para.startsWith("Cookies:") ? "cookies" : undefined} className="scroll-mt-28 text-lg leading-relaxed max-w-3xl mb-4" style={{ color: "var(--nw-ink-soft)" }}>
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
