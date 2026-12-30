"use client";

import { HERO_THEME } from "@/components/marketing/muster-home/hero-theme";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  Bot,
  Calculator,
  ChevronDown,
  CircleHelp,
  FileSearch,
  HeartPulse,
  Menu,
  Newspaper,
  Plug,
  Radar,
  Scale,
  ShieldCheck,
  Workflow,
  X,
  type LucideIcon,
} from "lucide-react";
import { MusterLockup } from "@/components/brand/MusterMark";
import { BOOK_DEMO_LINK } from "@/lib/booking";

type Item = { name: string; href: string; desc?: string; icon?: LucideIcon };
type Group = { title?: string; items: Item[] };
type NavMenu = { key: string; label: string; groups: Group[]; footer?: Item; wide?: boolean };

const MENUS: NavMenu[] = [
  {
    key: "product",
    label: "Product",
    groups: [
      {
        items: [
          { name: "How it works", href: "/#how", desc: "Watch, draft, approve: how Muster saves a renewal", icon: Workflow },
          { name: "Your AI team", href: "/#agents", desc: "What each agent does on a single account", icon: Bot },
          { name: "Integrations", href: "/integrations", desc: "Every connector, by section", icon: Plug },
          { name: "Guardrails and security", href: "/security", desc: "Emails wait for CSM approval by default. Your data stays yours", icon: ShieldCheck },
        ],
      },
    ],
  },
  {
    key: "use-cases",
    label: "Use cases",
    wide: true,
    groups: [
      {
        items: [
          { name: "Renewal risk", href: "/use-cases/renewal-risk", desc: "Spot slipping renewals while there's time" },
          { name: "Renewal forecast", href: "/use-cases/renewal-forecast", desc: "A forecast built from real signals" },
          { name: "Champion gone quiet", href: "/use-cases/champion-gone-quiet", desc: "Know when your contact goes silent or leaves" },
          { name: "Declining usage", href: "/use-cases/declining-usage", desc: "Catch the drop before the renewal call" },
        ],
      },
      {
        items: [
          { name: "Onboarding stalled", href: "/use-cases/onboarding-stalled", desc: "Get new accounts live on time" },
          { name: "Failed payments", href: "/use-cases/failed-payments", desc: "Stop involuntary churn early" },
          { name: "Expansion signals", href: "/use-cases/expansion-signals", desc: "Find accounts ready to grow" },
        ],
      },
    ],
    footer: { name: "All use cases", href: "/use-cases" },
  },
  {
    key: "resources",
    label: "Resources",
    wide: true,
    groups: [
      {
        title: "Learn",
        items: [
          { name: "Churn signal library", href: "/signals", desc: "40 warning signs by data source", icon: Radar },
          { name: "Renewal risk guide", href: "/guides/renewal-risk", desc: "What to check at 90, 60 and 30 days", icon: BookOpen },
          { name: "Health score guide", href: "/guides/customer-health-score", desc: "Build a score that predicts churn", icon: HeartPulse },
          { name: "Blog", href: "/blog", desc: "Notes on churn, renewals and CS teams", icon: Newspaper },
        ],
      },
      {
        title: "Tools and compare",
        items: [
          { name: "Free risk check", href: "/tools/risk-check", desc: "Upload a CSV, see your 10 riskiest accounts", icon: FileSearch },
          { name: "ROI calculator", href: "/roi-calculator", desc: "What better renewal coverage is worth", icon: Calculator },
          { name: "Compare", href: "/compare", desc: "Muster vs Gainsight, ChurnZero, Vitally and more", icon: Scale },
          { name: "FAQ", href: "/faq", desc: "Common questions, answered", icon: CircleHelp },
        ],
      },
    ],
  },
];

const TOUR: Item = { name: "Product tour", href: "/tour" };
const PRICING: Item = { name: "Pricing", href: "/pricing" };
const TRIAL: Item = { name: "Start free trial", href: "/free-trial" };

/**
 * Muster AI site header. On the homepage it floats over the dark hero and turns into
 * light glass once the page scrolls; everywhere else it is light from the start.
 * Product, Use cases and Resources open a panel on hover (or click / keyboard).
 */
export default function Navbar({
  enterprise = false,
  darkPage = false,
}: {
  enterprise?: boolean;
  /** The whole page is dark (e.g. /pricing): the header stays dark and turns into dark glass on scroll. */
  darkPage?: boolean;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(!enterprise);
  const [overHero, setOverHero] = useState(enterprise && HERO_THEME === "dark");
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = null;
  };
  const show = (key: string) => {
    cancelClose();
    setOpenMenu(key);
  };
  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = setTimeout(() => setOpenMenu(null), 140);
  };
  const closeAll = useCallback(() => setOpenMenu(null), []);

  useEffect(() => {
    if (!enterprise) return;
    const hero = document.querySelector(".hv-dark");
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      setOverHero(!!hero && hero.getBoundingClientRect().bottom > 76);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [enterprise]);

  // Close the open panel on outside click or Escape.
  useEffect(() => {
    if (!openMenu) return;
    const onDown = (e: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) closeAll();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        const trigger = navRef.current?.querySelector<HTMLButtonElement>(`[data-menu="${openMenu}"]`);
        closeAll();
        trigger?.focus();
      }
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [openMenu, closeAll]);

  useEffect(() => () => cancelClose(), []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!isOpen || !dialog) return;
    // Native modal behaviour keeps focus inside the menu and makes the page inert.
    dialog.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const desktop = window.matchMedia("(min-width: 1024px)");
    const closeOnDesktop = () => {
      if (desktop.matches) setIsOpen(false);
    };
    desktop.addEventListener("change", closeOnDesktop);
    closeOnDesktop();
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
      desktop.removeEventListener("change", closeOnDesktop);
    };
  }, [isOpen]);

  const dark = darkPage || (enterprise && overHero);

  return (
    <>
      <header
        className={`mx-header ${enterprise ? "is-overlay" : ""} ${dark ? "is-dark" : "is-light"} ${enterprise && !dark && !scrolled ? "is-clear" : ""} ${dark && scrolled ? "is-dark-glass" : ""}`}
      >
        <div className="mx-header-inner">
          <Link href="/" aria-label="Muster AI home" className="mx-header-logo">
            <MusterLockup reversed={dark} />
          </Link>

          <nav className="mx-header-nav" aria-label="Main" ref={navRef}>
            {MENUS.map((m) => {
              const open = openMenu === m.key;
              return (
                <div
                  key={m.key}
                  className="mx-dd"
                  data-open={open || undefined}
                  onMouseEnter={() => show(m.key)}
                  onMouseLeave={scheduleClose}
                >
                  <button
                    type="button"
                    className="mx-dd-trigger"
                    data-menu={m.key}
                    aria-expanded={open}
                    aria-controls={`mx-dd-${m.key}`}
                    onClick={() => (open ? closeAll() : show(m.key))}
                  >
                    {m.label}
                    <ChevronDown size={14} strokeWidth={2} aria-hidden="true" className="mx-dd-chev" />
                  </button>
                  <div className="mx-dd-pos" id={`mx-dd-${m.key}`}>
                    <div className={`mx-dd-panel ${m.wide ? "is-wide" : ""}`}>
                      <div className="mx-dd-groups" style={{ gridTemplateColumns: `repeat(${m.groups.length}, minmax(0, 1fr))` }}>
                        {m.groups.map((g, gi) => (
                          <div key={gi} className="mx-dd-group">
                            {g.title && <p className="mx-dd-title">{g.title}</p>}
                            <ul>
                              {g.items.map((it) => (
                                <li key={it.href}>
                                  <Link href={it.href} className="mx-dd-item" onClick={closeAll}>
                                    {it.icon && (
                                      <span className="mx-dd-icon" aria-hidden="true">
                                        <it.icon size={17} strokeWidth={1.8} />
                                      </span>
                                    )}
                                    <span className="mx-dd-text">
                                      <span className="mx-dd-name">{it.name}</span>
                                      {it.desc && <span className="mx-dd-desc">{it.desc}</span>}
                                    </span>
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                      {m.footer && (
                        <Link href={m.footer.href} className="mx-dd-foot" onClick={closeAll}>
                          {m.footer.name}
                          <ArrowRight size={14} aria-hidden="true" />
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
            {[TOUR, PRICING].map((it) => (
              <Link key={it.href} href={it.href} className="mx-dd-trigger" onMouseEnter={closeAll}>
                {it.name}
              </Link>
            ))}
          </nav>

          <div className="mx-header-actions">
            <Link {...BOOK_DEMO_LINK} className="mx-header-ghost">
              Book a demo
            </Link>
            <Link href={TRIAL.href} className="mx-header-cta">
              {TRIAL.name}
            </Link>
            <button
              className="mx-header-toggle"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Open menu"
              aria-expanded={isOpen}
              aria-controls="mobile-navigation"
            >
              {isOpen ? <X size={22} strokeWidth={1.5} /> : <Menu size={22} strokeWidth={1.5} />}
            </button>
          </div>
        </div>
      </header>
      <dialog
        ref={dialogRef}
        id="mobile-navigation"
        aria-label="Main navigation"
        onClose={() => setIsOpen(false)}
        className="mobile-navigation mx-mnav"
      >
        <div className="flex min-h-full flex-col p-6">
          <div className="mb-6 flex items-center justify-between">
            <MusterLockup />
            <button
              type="button"
              autoFocus
              aria-label="Close menu"
              className="p-3"
              onClick={() => setIsOpen(false)}
            >
              <X size={22} />
            </button>
          </div>
          <nav aria-label="Mobile" className="mx-mnav-list">
            {MENUS.map((m) => (
              <details key={m.key} className="mx-mnav-group">
                <summary>
                  {m.label}
                  <ChevronDown size={20} strokeWidth={1.8} aria-hidden="true" />
                </summary>
                <ul>
                  {m.groups
                    .flatMap((g) => g.items)
                    .concat(m.footer ? [m.footer] : [])
                    .map((it) => (
                      <li key={it.href}>
                        <Link href={it.href} onClick={() => setIsOpen(false)}>
                          {it.name}
                        </Link>
                      </li>
                    ))}
                </ul>
              </details>
            ))}
            {[TOUR, PRICING].map((it) => (
              <Link key={it.href} href={it.href} className="mx-mnav-top" onClick={() => setIsOpen(false)}>
                {it.name}
              </Link>
            ))}
          </nav>
          <div className="mt-auto flex flex-col gap-3 pb-4 pt-8">
            <Link
              href={TRIAL.href}
              className="flex h-14 items-center justify-center rounded-full text-base font-medium text-white"
              style={{ backgroundColor: "#1d1526" }}
              onClick={() => setIsOpen(false)}
            >
              {TRIAL.name}
            </Link>
            <Link
              {...BOOK_DEMO_LINK}
              className="flex h-14 items-center justify-center rounded-full border text-base font-medium"
              style={{ borderColor: "rgba(29,21,38,0.2)", color: "#1d1526" }}
              onClick={() => setIsOpen(false)}
            >
              Book a demo
            </Link>
          </div>
        </div>
      </dialog>
    </>
  );
}
