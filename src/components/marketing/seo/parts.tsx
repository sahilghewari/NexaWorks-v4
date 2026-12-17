import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { BOOK_DEMO_URL } from "@/lib/booking";
import "./seo-pages.css";

export const TRIAL_HREF = "/free-trial";

export function Crumb({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href} className="sx-crumb">
      <ArrowLeft size={16} aria-hidden="true" /> {label}
    </Link>
  );
}

export function HeroCtas({ note = "1 month free, no card needed. Live in 48 hours." }: { note?: string }) {
  return (
    <>
      <div className="sx-ctas">
        <Link href={TRIAL_HREF} className="sx-btn sx-btn-primary">
          Start your free month <ArrowRight size={16} aria-hidden="true" />
        </Link>
        <a href={BOOK_DEMO_URL} target="_blank" rel="noopener noreferrer" className="sx-btn sx-btn-ghost">
          Book a 15-min call <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>
      <p className="sx-note">{note}</p>
    </>
  );
}

export function FaqSection({ title = "Questions", faqs }: { title?: string; faqs: { q: string; a: string }[] }) {
  if (!faqs.length) return null;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  return (
    <section className="sx-section">
      <div className="sx-wrap sx-narrow">
        <h2>{title}</h2>
        <div className="sx-faq" style={{ marginTop: 24 }}>
          {faqs.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </section>
  );
}

export function ClosingCta({
  title = "See it on your own accounts.",
  body = "Connect your CRM, billing and support tools, or start from a CSV. Your first risk brief lands within 48 hours, and your CSMs approve every customer email.",
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section className="sx-wrap">
      <div className="sx-cta">
        <h2 style={{ fontSize: "clamp(1.6rem, 3vw, 2.3rem)", lineHeight: 1.15, margin: "0 0 12px" }}>{title}</h2>
        <p style={{ maxWidth: "58ch", lineHeight: 1.6, margin: 0 }}>{body}</p>
        <HeroCtas note="Plans from $49 a month: Starter $49, Growth $99, Pro $625. Flat price, 5 to 20 users included." />
      </div>
    </section>
  );
}
