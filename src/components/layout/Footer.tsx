import { COMPANY, LINKEDIN } from "@/lib/company";
import Link from "next/link";
import { MusterMark } from "@/components/brand/MusterMark";
import { Walkers, type Walker } from "@/components/dots/Dot";
import { BOOK_DEMO_URL } from "@/lib/booking";

/*
 * Quiet footer in the style of steep.app: logo mark, four columns of small links on one grid,
 * and a bottom row that lines up with the columns above. External links get a small arrow.
 */

/** The whole team walks along the top of the footer. */
const CREW: Walker[] = [
  { who: "watcher", from: 4, to: 22, size: 78, every: 28, delay: 3 },
  { who: "champion", from: 26, to: 44, size: 78, every: 32, delay: 14 },
  { who: "support", from: 50, to: 62, size: 74, every: 24, delay: 8 },
  { who: "renewal", from: 72, to: 90, size: 74, every: 30, delay: 19 },
];

type FooterLink = { name: string; href: string };

const COLUMNS: { title: string; links: FooterLink[] }[] = [
  {
    title: "Product",
    links: [
      { name: "Overview", href: "/#product" },
      { name: "Product tour", href: "/#tour" },
      { name: "Use cases", href: "/use-cases" },
      { name: "Integrations", href: "/#integrations" },
      { name: "Compare", href: "/compare" },
      { name: "Pricing", href: "/pricing" },
    ],
  },
  {
    title: "Resources",
    links: [
      { name: "Free risk check", href: "/tools/risk-check" },
      { name: "ROI calculator", href: "/roi-calculator" },
      { name: "How it works", href: "/#how" },
      { name: "Security", href: "/security" },
      { name: "Community", href: "/community" },
      { name: "FAQ", href: "/faq" },
    ],
  },
  {
    title: "Legal",
    links: [
      { name: "Terms of service", href: "/terms" },
      { name: "Privacy policy", href: "/privacy" },
      { name: "Trial terms", href: "/trial-terms" },
      { name: "Refund policy", href: "/refund-policy" },
      { name: "Cancellation policy", href: "/cancellation-policy" },
      { name: "Cookie settings", href: "#cookie-settings" },
    ],
  },
  {
    title: "Contact",
    links: [
      { name: "hello@nexaworks.tech", href: "mailto:hello@nexaworks.tech" },
      { name: "+91 83569 54152", href: "tel:+918356954152" },
      { name: "Start free trial", href: "/free-trial" },
      { name: "Book a demo", href: BOOK_DEMO_URL },
      { name: "LinkedIn", href: LINKEDIN },
      { name: "Meet the founders", href: COMPANY + "/company#founders" },
    ],
  },
];

function FooterAnchor({ link }: { link: FooterLink }) {
  if (link.href.startsWith("http")) {
    return (
      <a href={link.href} target="_blank" rel="noopener noreferrer">
        {link.name}
        <span className="mx-footer-ext" aria-hidden="true">
          ↗
        </span>
      </a>
    );
  }
  if (link.href.startsWith("mailto:") || link.href.startsWith("tel:") || link.href.startsWith("#")) {
    return <a href={link.href}>{link.name}</a>;
  }
  return <Link href={link.href}>{link.name}</Link>;
}

// `enterprise` is kept for the shared chrome's signature; the footer is the same on every page.
export default function Footer({}: { enterprise?: boolean }) {
  const year = new Date().getFullYear();
  return (
    <footer className="mx-footer">
      <Walkers crew={CREW} />
      <div className="mx-footer-grid">
        <Link href="/" className="mx-footer-mark" aria-label="Muster AI home">
          <MusterMark height={36} reversed />
        </Link>
        {COLUMNS.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <p className="mx-footer-h">{col.title}</p>
            <ul>
              {col.links.map((l) => (
                <li key={l.name}>
                  <FooterAnchor link={l} />
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="mx-footer-grid mx-footer-base">
        <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="mx-footer-social" aria-label="NexaWorks on LinkedIn">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
          </svg>
        </a>
        <span>© {year} NexaWorks Technologies</span>
        <a href={COMPANY}>Built by NexaWorks ↗</a>
        <span>1 month free, no card needed</span>
      </div>
    </footer>
  );
}
