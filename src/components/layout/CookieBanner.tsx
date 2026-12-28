"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ASK_FIRST_TIME_ZONES, CONSENT_KEY } from "@/lib/analytics";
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

/** True for visitors who must say yes before analytics cookies are used (EU, UK, Switzerland). */
function mustAsk(): boolean {
  try {
    return new RegExp(ASK_FIRST_TIME_ZONES).test(Intl.DateTimeFormat().resolvedOptions().timeZone);
  } catch {
    return false;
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
 * Small cookie bar. In the EU, UK and Switzerland it asks (Accept or Decline) and analytics cookies stay
 * off until the visitor accepts. Everywhere else they are on by default (see src/app/layout.tsx) and the
 * bar only says so. Any link to #cookie-settings (in the footer) opens the
 * settings view, where analytics can be turned off or back on.
 */
export default function CookieBanner() {
  const pathname = usePathname();
  const [view, setView] = useState<"ask" | "notice" | "settings" | null>(null);

  useEffect(() => {
    const id = window.setTimeout(() => {
      if (readChoice() === null) setView((v) => v ?? (mustAsk() ? "ask" : "notice"));
    }, 800);
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.('a[href="#cookie-settings"]');
      if (!a) return;
      e.preventDefault();
      setView("settings");
    };
    document.addEventListener("click", onClick);
    return () => {
      window.clearTimeout(id);
      document.removeEventListener("click", onClick);
    };
  }, []);

  if (!view || pathname.startsWith("/admin")) return null;

  const choose = (choice: Choice) => {
    applyChoice(choice);
    setView(null);
  };

  if (view === "ask") {
    return (
      <div className="ck ck-notice" role="region" aria-label="Cookie choice">
        <p className="ck-text">
          Can we use analytics cookies? <Link href="/privacy#cookies">Learn more</Link>
        </p>
        <div className="ck-pair">
          <button type="button" className="ck-btn" onClick={() => choose("denied")}>
            Decline
          </button>
          <button type="button" className="ck-btn" onClick={() => choose("granted")}>
            Accept
          </button>
        </div>
      </div>
    );
  }

  if (view === "notice") {
    return (
      <div className="ck ck-notice" role="region" aria-label="Cookie notice">
        <p className="ck-text">
          By using this site, you agree to our use of analytics cookies. <Link href="/privacy#cookies">Learn more</Link>
        </p>
        <button type="button" className="ck-btn is-primary" onClick={() => choose("granted")}>
          OK
        </button>
      </div>
    );
  }

  const saved = readChoice();
  const isOff = saved === "denied" || (saved === null && mustAsk());
  return (
    <div className="ck" role="dialog" aria-label="Cookie settings">
      <p className="ck-title">Analytics cookies are {isOff ? "off" : "on"}</p>
      <p className="ck-text">
        They show us which pages are useful. No advertising trackers. <Link href="/privacy#cookies">Learn more</Link>
      </p>
      <div className="ck-actions">
        <button type="button" className="ck-btn" onClick={() => choose("denied")}>
          {isOff ? "Keep off" : "Turn off"}
        </button>
        <button type="button" className="ck-btn is-primary" onClick={() => choose("granted")}>
          {isOff ? "Turn on" : "Keep on"}
        </button>
      </div>
    </div>
  );
}
