import { COMPANY_ID, ORGANIZATION } from "@/lib/company";
import type { Metadata, Viewport } from "next";
import Script from "next/script";
import localFont from "next/font/local";
import MarketingChrome from "@/components/layout/MarketingChrome";
import CookieBanner from "@/components/layout/CookieBanner";
import { ASK_FIRST_COUNTRIES, ASK_FIRST_TIME_ZONES, CONSENT_KEY, GA_ID } from "@/lib/analytics";
import "./globals.css";
import "./muster-brand.css";
import "./marketing-system.css";

/* Headlines: Bricolage Grotesque (OFL). Existing heading styles ask for weight 400, so the
   SemiBold file is registered as 400/500 and Bold as 600/700. Italic is browser-slanted. */
const displayFont = localFont({
  src: [
    { path: "./fonts/bricolage-600.woff2", weight: "400", style: "normal" },
    { path: "./fonts/bricolage-600.woff2", weight: "500", style: "normal" },
    { path: "./fonts/bricolage-700.woff2", weight: "600", style: "normal" },
    { path: "./fonts/bricolage-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-editorial",
  display: "swap",
  fallback: ["Arial"],
});
/* Body and interface text: Public Sans (OFL), variable weight. */
const sansFont = localFont({
  src: [
    { path: "./fonts/public-sans.woff2", weight: "100 900", style: "normal" },
    { path: "./fonts/public-sans-italic.woff2", weight: "100 900", style: "italic" },
  ],
  variable: "--font-interface",
  display: "swap",
  fallback: ["Arial"],
});
/* Card and small titles: Inter (OFL). */
const titleFont = localFont({
  src: "./fonts/inter.woff2",
  weight: "400 700",
  variable: "--font-title",
  display: "swap",
  fallback: ["Arial"],
});
const monoFont = localFont({
  src: "./fonts/plex-mono.woff2",
  weight: "400",
  variable: "--font-technical",
  display: "swap",
  preload: false,
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffe9b0",
};

export const metadata: Metadata = {
  title: {
    default: "Muster AI | Churn and Renewal Risk Software for B2B SaaS",
    template: "%s | Muster AI",
  },
  description:
    "Muster AI by NexaWorks helps customer success teams spot churn risk, review the signals behind each renewal and draft a follow-up. Try a sample account.",
  keywords: [
    "revenue retention",
    "Muster AI",
    "AI assistant for CSMs",
    "churn early warning",
    "customer success signals",
    "renewal risk alerts",
    "daily risk brief for CSMs",
    "B2B SaaS customer success",
  ],
  metadataBase: new URL("https://mustercs.com"),
  robots: { index: true, follow: true },
  openGraph: {
    title: "Muster AI | Churn and Renewal Risk Software for B2B SaaS",
    description:
      "Muster AI by NexaWorks helps customer success teams spot churn risk, review the signals behind each renewal and draft a follow-up. Try a sample account.",
    siteName: "Muster AI",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/og-muster.jpg",
        width: 1200,
        height: 630,
        alt: "Muster AI, the revenue retention assistant for CS teams",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Muster AI | Churn and Renewal Risk Software for B2B SaaS",
    description: "Protect the revenue you already won. Muster watches every account, warns you early and drafts the save. Your CSMs approve.",
    images: ["/og-muster.jpg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      ORGANIZATION,
      {
        "@type": "SoftwareApplication",
        "@id": "https://mustercs.com/#muster",
        name: "Muster AI",
        alternateName: ["Muster", "mustercs"],
        applicationCategory: "BusinessApplication",
        applicationSubCategory: "Customer success software",
        operatingSystem: "Web",
        url: "https://mustercs.com",
        image: "https://mustercs.com/og-muster.jpg",
        offers: [
          {
            "@type": "Offer",
            name: "Starter",
            price: "49",
            priceCurrency: "USD",
            priceSpecification: {
              "@type": "UnitPriceSpecification",
              price: "49",
              priceCurrency: "USD",
              unitText: "MONTH",
              referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: "MON" },
            },
            description: "Up to 20 customer accounts, 5 users included, $20 a month per extra user. 1 month free, no card.",
            url: "https://mustercs.com/pricing",
            availability: "https://schema.org/InStock",
          },
          {
            "@type": "Offer",
            name: "Growth",
            price: "99",
            priceCurrency: "USD",
            priceSpecification: {
              "@type": "UnitPriceSpecification",
              price: "99",
              priceCurrency: "USD",
              unitText: "MONTH",
              referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: "MON" },
            },
            description: "Up to 50 customer accounts, 10 users included, $20 a month per extra user. 1 month free, no card.",
            url: "https://mustercs.com/pricing",
            availability: "https://schema.org/InStock",
          },
          {
            "@type": "Offer",
            name: "Pro",
            price: "625",
            priceCurrency: "USD",
            priceSpecification: {
              "@type": "UnitPriceSpecification",
              price: "625",
              priceCurrency: "USD",
              unitText: "MONTH",
              referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: "MON" },
            },
            description: "Up to 500 customer accounts, 20 users included, $20 a month per extra user. 1 month free, no card.",
            url: "https://mustercs.com/pricing",
            availability: "https://schema.org/InStock",
          },
        ],
        publisher: {
          "@id": COMPANY_ID,
        },
        description:
          "Muster AI helps customer success teams identify renewal risk from CRM, support, billing, usage and call data. It explains flags and drafts follow-ups for review.",
      },
      {
        "@type": "WebSite",
        "@id": "https://mustercs.com/#website",
        name: "Muster AI",
        alternateName: "mustercs.com",
        url: "https://mustercs.com",
        inLanguage: "en",
        publisher: {
          "@id": COMPANY_ID,
        },
      },
      {
        "@type": "Service",
        "@id": "https://mustercs.com/#service",
        name: "Muster AI",
        provider: {
          "@id": COMPANY_ID,
        },
        description:
          "Muster AI, the revenue retention assistant for CS teams: it watches every account, warns you while a renewal can still be saved, and drafts the save for CSM approval. Starter $49 a month, Growth $99 a month, Pro $625 a month, Enterprise custom. No implementation fee. 1-month free trial, no card needed.",
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`${displayFont.variable} ${sansFont.variable} ${titleFont.variable} ${monoFont.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* JSON-LD Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col">
        {/* Google Analytics 4 with Consent Mode: analytics cookies are on unless the
            visitor turned them off, or is in the EU, UK or Switzerland and has not said yes. Ad storage is always off. Admin pages are never tracked. */}
        <Script
          id="google-consent"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            var choice = null;
            try { choice = localStorage.getItem('${CONSENT_KEY}'); } catch (e) {}
            var zone = '';
            try { zone = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
            var askFirst = !choice && new RegExp('${ASK_FIRST_TIME_ZONES}').test(zone);
            if (!choice) {
              gtag('consent', 'default', {
                analytics_storage: 'denied',
                ad_storage: 'denied',
                ad_user_data: 'denied',
                ad_personalization: 'denied',
                region: ${JSON.stringify(ASK_FIRST_COUNTRIES)}
              });
            }
            gtag('consent', 'default', {
              analytics_storage: choice === 'denied' || askFirst ? 'denied' : 'granted',
              ad_storage: 'denied',
              ad_user_data: 'denied',
              ad_personalization: 'denied'
            });
            if (location.pathname.indexOf('/admin') === 0) { window['ga-disable-${GA_ID}'] = true; }
            gtag('js', new Date());
            gtag('config', '${GA_ID}');
          `,
          }}
        />
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />

        <MarketingChrome>{children}</MarketingChrome>
        <CookieBanner />
      </body>
    </html>
  );
}
