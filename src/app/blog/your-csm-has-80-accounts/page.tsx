import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata = {
  title: "Your CSM Has 80 Accounts. Which 10 Need Them Today? | Muster AI",
  description:
    "Why Customer Success is becoming less about monitoring dashboards and more about prioritising the right actions. How Muster AI helps CSMs focus on the accounts that need attention today.",
  alternates: { canonical: "/blog/your-csm-has-80-accounts" },
  openGraph: {
    title: "Your CSM Has 80 Accounts. Which 10 Need Them Today?",
    description:
      "Customer Success is becoming less about monitoring dashboards and more about prioritising the right actions.",
    url: "/blog/your-csm-has-80-accounts",
    images: ["/muster/poster-endcard.jpg"],
  },
};

const priorities = [
  {
    title: "A potential churn risk",
    text: "Early signs that an account is drifting — spotted while there is still time to act, not after the renewal conversation has already gone quiet.",
  },
  {
    title: "An upcoming renewal",
    text: "Renewals do not need attention on the day they close. They need it weeks earlier, when the next step can still change the outcome.",
  },
  {
    title: "A customer engagement issue",
    text: "Activity dropping, conversations slowing, champions going quiet. Identifying these signals early helps CSMs focus their time where it matters most.",
  },
];

export default function Csm80AccountsBlogPage() {
  return (
    <div style={{ backgroundColor: "var(--nw-canvas)" }}>
      {/* Hero — Muster violet */}
      <section
        className="sp-section"
        style={{
          background:
            "radial-gradient(720px 340px at 50% -60px, rgba(91,42,122,0.08), transparent 70%), var(--nw-canvas)",
        }}
      >
        <div className="container-nw max-w-4xl page-intro">
          <p className="eyebrow mb-6" style={{ color: "var(--mx-violet)" }}>
            Blog · Muster AI by NexaWorks · Customer Success
          </p>
          <h1 className="article-title mb-6" style={{ color: "var(--nw-ink)" }}>
            Your CSM has 80 accounts. Which 10 need them{" "}
            <em style={{ color: "var(--mx-violet)", fontStyle: "italic" }}>today?</em>
          </h1>
          <p
            className="text-xl leading-relaxed mb-6"
            style={{ color: "var(--nw-ink-soft)" }}
          >
            Why Customer Success is becoming less about monitoring dashboards
            and more about prioritising the right actions.
          </p>
          <p className="text-sm mb-10" style={{ color: "var(--nw-ink-soft)" }}>
            By Muster AI · NexaWorks · 1 December 2026 · 3 min read
          </p>
          <p
            className="text-lg leading-relaxed"
            style={{ color: "var(--nw-ink-soft)" }}
          >
            Imagine starting your day as a Customer Success Manager (CSM) with
            80 accounts to manage. Some customers are actively using your
            product, some have upcoming renewals, while others may be showing
            early signs of churn. With so much information to monitor, one
            question becomes important:
          </p>
          <blockquote
            className="mt-10 rounded-2xl p-8"
            style={{
              backgroundColor: "rgba(91,42,122,0.07)",
              border: "1px solid rgba(91,42,122,0.25)",
            }}
          >
            <p
              className="text-2xl leading-snug"
              style={{
                color: "var(--mx-violet-deep)",
                fontFamily: 'Georgia, "Times New Roman", serif',
              }}
            >
              Which accounts need attention today — and what should happen
              next?
            </p>
          </blockquote>
        </div>
      </section>

      {/* The challenge */}
      <section className="sp-section" style={{ backgroundColor: "white" }}>
        <div className="container-nw max-w-4xl">
          <p className="eyebrow mb-6" style={{ color: "var(--mx-violet)" }}>
            01 · The challenge
          </p>
          <h2 className="text-3xl mb-6" style={{ color: "var(--nw-ink)" }}>
            The challenge of managing multiple accounts.
          </h2>
          <p
            className="text-lg leading-relaxed mb-6"
            style={{ color: "var(--nw-ink-soft)" }}
          >
            Dashboards help CSMs understand what&apos;s happening across their
            accounts. But knowing what&apos;s happening and knowing what to do
            next are two different things.
          </p>
          <p
            className="text-lg leading-relaxed mb-6"
            style={{ color: "var(--nw-ink-soft)" }}
          >
            A dashboard might highlight declining customer activity, but the
            CSM still needs to investigate the issue and decide on the next
            step.
          </p>
          <p
            className="text-lg leading-relaxed"
            style={{ color: "var(--nw-ink)" }}
          >
            The real need is not more data. It&apos;s better prioritisation.
          </p>
        </div>
      </section>

      {/* From insights to action */}
      <section
        className="sp-section"
        style={{ backgroundColor: "var(--nw-canvas)" }}
      >
        <div className="container-nw max-w-4xl">
          <p className="eyebrow mb-6" style={{ color: "var(--mx-violet)" }}>
            02 · From insights to action
          </p>
          <h2 className="text-3xl mb-6" style={{ color: "var(--nw-ink)" }}>
            From insights to action.
          </h2>
          <p
            className="text-lg leading-relaxed mb-10"
            style={{ color: "var(--nw-ink-soft)" }}
          >
            Imagine beginning your day with a clear view of the accounts that
            need attention first. Whether it&apos;s a potential churn risk, an
            upcoming renewal or a customer engagement issue, identifying these
            signals early can help CSMs focus their time where it matters
            most.
          </p>
          <div className="space-y-10 mb-12">
            {priorities.map((item, i) => (
              <div key={item.title} className="flex gap-6 items-start">
                <div
                  className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium"
                  style={{ backgroundColor: "var(--mx-violet)", color: "white" }}
                >
                  {i + 1}
                </div>
                <div>
                  <h3 className="text-xl mb-2" style={{ color: "var(--nw-ink)" }}>
                    {item.title}
                  </h3>
                  <p
                    className="leading-relaxed"
                    style={{ color: "var(--nw-ink-soft)" }}
                  >
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div
            className="rounded-2xl p-8"
            style={{
              backgroundColor: "white",
              border: "1px solid rgba(91,42,122,0.4)",
            }}
          >
            <p className="eyebrow mb-4" style={{ color: "var(--mx-violet)" }}>
              Where AI can help
            </p>
            <p
              className="text-lg leading-relaxed mb-6"
              style={{ color: "var(--nw-ink-soft)" }}
            >
              This is where AI can help. Muster AI aims to help Customer
              Success teams identify important customer signals, highlight
              potential risks and opportunities, and prepare relevant drafts
              and recommendations for CSMs to review and approve.
            </p>
            <p className="text-lg leading-relaxed" style={{ color: "var(--nw-ink)" }}>
              The goal is simple: help CSMs spend less time figuring out what
              needs attention and more time taking meaningful action.
            </p>
            <div className="mt-8">
              <Link
                href="/muster"
                className="inline-flex h-14 items-center justify-center rounded-full px-8 text-sm font-medium text-white transition-colors"
                style={{ backgroundColor: "var(--mx-violet)" }}
              >
                See how Muster AI works <ArrowRight size={18} className="ml-2" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* The bigger picture */}
      <section className="sp-section" style={{ backgroundColor: "white" }}>
        <div className="container-nw max-w-4xl">
          <p className="eyebrow mb-6" style={{ color: "var(--mx-violet)" }}>
            03 · The bigger picture
          </p>
          <h2 className="text-3xl mb-6" style={{ color: "var(--nw-ink)" }}>
            The bigger picture.
          </h2>
          <p
            className="text-lg leading-relaxed mb-6"
            style={{ color: "var(--nw-ink-soft)" }}
          >
            Customer Success isn&apos;t about giving equal attention to every
            account every day. It&apos;s about understanding customer needs
            and knowing where attention matters most.
          </p>
          <p
            className="text-lg leading-relaxed"
            style={{ color: "var(--nw-ink-soft)" }}
          >
            So, if your CSM has 80 accounts, the question isn&apos;t how to
            monitor all 80. It&apos;s which 10 need attention today, and what
            should happen next?
          </p>
        </div>
      </section>

      {/* Final CTA — Muster violet band */}
      <section
        className="sp-section"
        style={{
          background:
            "linear-gradient(165deg, #5b2a7a 0%, #3d1a55 100%)",
          color: "#f6efe6",
        }}
      >
        <div className="container-nw max-w-4xl">
          <p
            className="eyebrow mb-6"
            style={{ color: "#d26b46" }}
          >
            Muster AI · By NexaWorks
          </p>
          <h2 className="text-3xl mb-6" style={{ color: "#f6efe6" }}>
            Start the day knowing which 10 accounts need you.
          </h2>
          <p
            className="text-lg leading-relaxed mb-10"
            style={{ color: "rgba(246,239,230,0.85)" }}
          >
            Muster AI watches every account, highlights the risks and
            opportunities, and drafts the next step for your CSMs to review
            and approve.
          </p>
          <div className="flex flex-col sm:flex-row gap-6">
            <Link
              href="/muster"
              className="inline-flex h-14 items-center justify-center rounded-full px-8 text-sm font-medium transition-colors"
              style={{ backgroundColor: "#fff", color: "#3d1a55" }}
            >
              Explore Muster AI <ArrowRight size={18} className="ml-2" />
            </Link>
            <Link
              href="/guides/attention-list"
              className="inline-flex h-14 items-center justify-center rounded-full px-8 text-sm font-medium transition-colors"
              style={{
                border: "1px solid rgba(246,239,230,0.5)",
                color: "#f6efe6",
              }}
            >
              Read: From dashboards to attention lists
            </Link>
          </div>
          <div
            className="mt-12 pt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm"
            style={{ borderTop: "1px solid rgba(246,239,230,0.25)" }}
          >
            <Link href="/guides/customer-health-score" style={{ color: "#f6efe6" }}>
              Guide: Health scores that predict churn
            </Link>
            <Link href="/guides/green-then-gone" style={{ color: "#f6efe6" }}>
              Guide: Why healthy accounts churn
            </Link>
            <Link href="/guides/renewal-risk" style={{ color: "#f6efe6" }}>
              Guide: Renewal risk at 90, 60 and 30 days
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
