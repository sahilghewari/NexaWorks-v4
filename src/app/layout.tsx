import type { Metadata, Viewport } from "next";
import Script from "next/script";
import localFont from "next/font/local";
import MarketingChrome from "@/components/layout/MarketingChrome";
import CookieBanner from "@/components/layout/CookieBanner";
import { CONSENT_KEY, GA_ID } from "@/lib/analytics";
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
  themeColor: "#F8F8FF",
};

export const metadata: Metadata = {
  title: {
    default: "Muster AI | Revenue Retention Assistant for CS Teams",
    template: "%s | Muster AI",
  },
  description:
    "Muster AI is the revenue retention assistant for CS teams. It watches every account, warns you while a renewal can be saved, and drafts the save.",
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
    title: "Muster AI | Revenue Retention Assistant for CS Teams",
    description:
      "Muster AI is the revenue retention assistant for CS teams. It watches every account, warns you while a renewal can be saved, and drafts the save.",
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
    title: "Muster AI | Revenue Retention Assistant for CS Teams",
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
      {
        "@type": "Organization",
        "@id": "https://mustercs.com/#organization",
        name: "NexaWorks Technologies",
        url: "https://mustercs.com",
        logo: "https://mustercs.com/logo.png",
        description: "NexaWorks Technologies builds Muster AI, the revenue retention assistant for CS teams.",
        sameAs: ["https://www.linkedin.com/company/nexaworks"],
        address: {
          "@type": "PostalAddress",
          addressLocality: "Mumbai",
          addressCountry: "IN",
        },
        contactPoint: {
          "@type": "ContactPoint",
          email: "hello@nexaworks.tech",
          contactType: "customer support",
        },
      },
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
          "@id": "https://mustercs.com/#organization",
        },
        description:
          "Muster AI is the revenue retention assistant for CS teams. It watches every account across your CRM, tickets, calls, billing and product usage, warns you while a renewal can still be saved, and drafts the save, for CSM approval. Fewer renewals slip. NRR stops leaking quietly.",
      },
      {
        "@type": "WebSite",
        "@id": "https://mustercs.com/#website",
        name: "Muster AI",
        alternateName: "mustercs.com",
        url: "https://mustercs.com",
        inLanguage: "en",
        publisher: {
          "@id": "https://mustercs.com/#organization",
        },
      },
      {
        "@type": "Service",
        "@id": "https://mustercs.com/#service",
        name: "Muster AI",
        provider: {
          "@id": "https://mustercs.com/#organization",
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
        {/* Google Analytics 4 with Consent Mode: analytics cookies stay off until the visitor
            accepts in the cookie banner. Admin pages are never tracked. */}
        <Script
          id="google-consent"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            var choice = null;
            try { choice = localStorage.getItem('${CONSENT_KEY}'); } catch (e) {}
            gtag('consent', 'default', {
              analytics_storage: choice === 'granted' ? 'granted' : 'denied',
              ad_storage: 'denied',
              ad_user_data: 'denied',
              ad_personalization: 'denied',
              wait_for_update: 500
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
