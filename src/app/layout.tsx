import type { Metadata, Viewport } from "next";
import Script from "next/script";
import localFont from "next/font/local";
import MarketingChrome from "@/components/layout/MarketingChrome";
import "./globals.css";
import "./muster-brand.css";
import "./marketing-system.css";

const displayFont = localFont({
  src: [
    { path: "./fonts/instrument-serif.woff2", weight: "400", style: "normal" },
    {
      path: "./fonts/instrument-serif-italic.woff2",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-editorial",
  display: "swap",
  fallback: ["Georgia"],
});
const sansFont = localFont({
  src: "./fonts/inter.woff2",
  weight: "400 600",
  variable: "--font-interface",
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
    template: "%s | Muster AI: Revenue Retention Assistant for CS Teams",
  },
  description:
    "Muster AI is the revenue retention assistant for CS teams. It watches every account, warns you while a renewal can still be saved, and drafts the save for CSM approval.",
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
  metadataBase: new URL("https://nexaworks.tech"),
  robots: { index: true, follow: true },
  openGraph: {
    title: "Muster AI | Revenue Retention Assistant for CS Teams",
    description:
      "Muster AI is the revenue retention assistant for CS teams. It watches every account, warns you while a renewal can still be saved, and drafts the save for CSM approval.",
    siteName: "NexaWorks",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/og-image.webp",
        width: 1024,
        height: 1024,
        alt: "Muster AI, the revenue retention assistant for CS teams",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Muster AI | Revenue Retention Assistant for CS Teams",
    description: "Protect the revenue you already won. Muster watches every account, warns you early and drafts the save. Your CSMs approve.",
    images: ["/og-image.webp"],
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
        "@id": "https://nexaworks.tech/#organization",
        name: "NexaWorks Technologies",
        url: "https://nexaworks.tech",
        logo: "https://nexaworks.tech/logo.png",
        description: "NexaWorks Technologies builds Muster AI, the revenue retention assistant for CS teams.",
        contactPoint: {
          "@type": "ContactPoint",
          email: "hello@nexaworks.tech",
          contactType: "customer support",
        },
      },
      {
        "@type": "SoftwareApplication",
        "@id": "https://nexaworks.tech/#muster",
        name: "Muster AI",
        applicationCategory: "BusinessApplication",
        url: "https://mustercs.com",
        publisher: {
          "@id": "https://nexaworks.tech/#organization",
        },
        description:
          "Muster AI is the revenue retention assistant for CS teams. It watches every account across your CRM, tickets, calls, billing and product usage, warns you while a renewal can still be saved, and drafts the save, for CSM approval. Fewer renewals slip. NRR stops leaking quietly.",
      },
      {
        "@type": "Service",
        "@id": "https://nexaworks.tech/#service",
        name: "Muster AI",
        provider: {
          "@id": "https://nexaworks.tech/#organization",
        },
        description:
          "Muster AI, the revenue retention assistant for CS teams: it watches every account, warns you while a renewal can still be saved, and drafts the save for CSM approval. Starter $100 a month, Pro $625 a month, Enterprise custom. No implementation fee. 1-month free trial, no card needed.",
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`${displayFont.variable} ${sansFont.variable} ${monoFont.variable}`}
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
        {/* Google Analytics 4 */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-ESGQWS77L4"
          strategy="afterInteractive"
        />
        <Script
          id="google-analytics"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-ESGQWS77L4', {
              page_path: window.location.pathname,
            });
          `,
          }}
        />

        <MarketingChrome>{children}</MarketingChrome>
      </body>
    </html>
  );
}
