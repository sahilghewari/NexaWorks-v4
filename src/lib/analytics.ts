/** GA4 measurement ID. Set NEXT_PUBLIC_GA_ID in Vercel to switch properties without a code change. */
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "G-N6PJ501F3Z";

/** Where the visitor's cookie choice is stored ("granted" or "denied"). */
export const CONSENT_KEY = "muster-consent";

/**
 * Where analytics cookies need a yes first: the EU/EEA, UK and Switzerland. Google checks the country
 * codes against the visitor's IP. The time zone does the same job in the browser, where it also decides
 * which cookie bar to show. It is deliberately broad: a few extra European countries get asked too.
 */
export const ASK_FIRST_COUNTRIES =
  "AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE IS LI NO GB CH".split(" ");
export const ASK_FIRST_TIME_ZONES =
  "^(Europe/|Arctic/|Atlantic/(Reykjavik|Canary|Madeira|Azores|Faroe|Faeroe)|Asia/(Nicosia|Famagusta)|Africa/Ceuta|GB|Eire)";

/** Sends a GA4 event if Google Analytics has loaded (it is added in src/app/layout.tsx). */
export function trackEvent(name: string, params: Record<string, string | number> = {}) {
  if (typeof window === "undefined") return;
  const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag;
  gtag?.("event", name, params);
}
