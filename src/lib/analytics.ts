/** GA4 measurement ID. Set NEXT_PUBLIC_GA_ID in Vercel to switch properties without a code change. */
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "G-N6PJ501F3Z";

/** Where the visitor's cookie choice is stored ("granted" or "denied"). */
export const CONSENT_KEY = "muster-consent";

/** Sends a GA4 event if Google Analytics has loaded (it is added in src/app/layout.tsx). */
export function trackEvent(name: string, params: Record<string, string | number> = {}) {
  if (typeof window === "undefined") return;
  const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag;
  gtag?.("event", name, params);
}
