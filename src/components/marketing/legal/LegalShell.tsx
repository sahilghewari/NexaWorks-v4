import Link from "next/link";
import type { ReactNode } from "react";
import "./legal.css";

/** Every legal page, in the order shown in the sidebar. */
export const LEGAL_PAGES = [
  { href: "/terms", label: "Terms of service" },
  { href: "/privacy", label: "Privacy policy" },
  { href: "/trial-terms", label: "Free trial terms" },
  { href: "/security", label: "Security" },
  { href: "/refund-policy", label: "Refund policy" },
  { href: "/cancellation-policy", label: "Cancellation policy" },
] as const;

export type LegalClause = { h: string; p: ReactNode[] };
export type LegalPoint = { k: string; v: ReactNode };
export type LegalSection = {
  h: string;
  intro?: ReactNode[];
  /** Bullets with a bold label, steep.app security style. */
  points?: LegalPoint[];
  /** Anything else, such as a table, shown after the bullets. */
  body?: ReactNode;
  clauses?: LegalClause[];
};

/**
 * Shared layout for legal pages (steep.app style): big title, a "last updated" pill,
 * numbered sections with sub-clauses, and a sticky sidebar linking every legal page.
 */
export default function LegalShell({
  title,
  updated,
  current,
  lead,
  sections,
  numbered = true,
}: {
  title: string;
  updated: string;
  current: string;
  lead: ReactNode;
  sections: LegalSection[];
  /** Number the section headings (terms) or not (security). */
  numbered?: boolean;
}) {
  return (
    <section className="lg">
      <div className="lg-wrap">
        <article className="lg-main">
          <h1 className="lg-title">{title}</h1>
          <p className="lg-updated">Last updated: {updated}</p>
          <div className="lg-lead">{lead}</div>

          {sections.map((s, si) => (
            <section key={s.h} className="lg-sec" id={`s${si + 1}`}>
              <h2>{numbered ? `${si + 1}. ${s.h}` : s.h}</h2>
              {s.intro?.map((p, i) => <p key={i}>{p}</p>)}
              {s.points && (
                <ul className="lg-points">
                  {s.points.map((pt) => (
                    <li key={pt.k}>
                      <strong>{pt.k}:</strong> {pt.v}
                    </li>
                  ))}
                </ul>
              )}
              {s.body}
              {s.clauses?.map((c, ci) => (
                <div key={c.h} className="lg-clause" id={`s${si + 1}-${ci + 1}`}>
                  <h3>
                    {si + 1}.{ci + 1}. {c.h}
                  </h3>
                  {c.p.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              ))}
            </section>
          ))}
        </article>

        <aside className="lg-side" aria-label="Legal pages">
          <p className="lg-side-h">Legal</p>
          <nav>
            {LEGAL_PAGES.map((l) => (
              <Link key={l.href} href={l.href} aria-current={l.href === current ? "page" : undefined}>
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="lg-side-contact">
            <p>Questions about our policies?</p>
            <a href="mailto:hello@nexaworks.tech">hello@nexaworks.tech</a>
          </div>
        </aside>
      </div>
    </section>
  );
}
