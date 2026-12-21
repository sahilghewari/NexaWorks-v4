"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CONSENT_KEY } from "@/lib/analytics";
import "./cookie-banner.css";

type Choice = "granted" | "denied";

function readChoice(): Choice | null {
  try {
    const v = localStorage.getItem(CONSENT_KEY);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
}

function applyChoice(choice: Choice) {
  try {
    localStorage.setItem(CONSENT_KEY, choice);
  } catch {
    /* private mode: the choice lasts for this page only */
  }
  const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag;
  gtag?.("consent", "update", { analytics_storage: choice });
}

/**
 * Asks once whether Google Analytics may set cookies. Until the visitor accepts, GA runs in
 * Consent Mode without cookies. Any link to #cookie-settings (in the footer) reopens it.
 */
export default function CookieBanner() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const id = window.setTimeout(() => setOpen(readChoice() === null), 800);
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.('a[href="#cookie-settings"]');
      if (!a) return;
      e.preventDefault();
      setOpen(true);
    };
    document.addEventListener("click", onClick);
    return () => {
      window.clearTimeout(id);
      document.removeEventListener("click", onClick);
    };
  }, []);

  if (!open || pathname.startsWith("/admin")) return null;

  const choose = (choice: Choice) => {
    applyChoice(choice);
    setOpen(false);
  };

  return (
    <div className="ck" role="dialog" aria-live="polite" aria-label="Cookie preferences">
      <p className="ck-title">Cookies on mustercs.com</p>
      <p className="ck-text">
        We use analytics cookies to see which pages are useful and improve the site. No advertising trackers. You can
        change this any time from the footer. <Link href="/privacy">Privacy policy</Link>
      </p>
      <div className="ck-actions">
        <button type="button" className="ck-btn" onClick={() => choose("denied")}>
          Decline
        </button>
        <button type="button" className="ck-btn is-primary" onClick={() => choose("granted")}>
          Accept
        </button>
      </div>
    </div>
  );
}
