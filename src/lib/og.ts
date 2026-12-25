import type { Metadata } from "next";

/**
 * Default share image. A page that sets its own `openGraph` replaces the root one completely,
 * so it must list the image again or link previews on LinkedIn and Slack show no picture.
 */
export const OG_IMAGES = [
  { url: "/og-muster.jpg", width: 1200, height: 630, alt: "Muster AI, the revenue retention assistant for CS teams" },
];

// Keep the page title, canonical and link previews together so a guide never
// inherits the homepage's headline when shared.
export function pageMetadata({
  title,
  description,
  path,
  images = OG_IMAGES,
}: {
  title: string;
  description: string;
  path: string;
  images?: Array<string | (typeof OG_IMAGES)[number]>;
}): Metadata {
  const headline = title.endsWith("| Muster AI") || title.startsWith("Muster AI |")
    ? title
    : title + " | Muster AI";
  return {
    title: { absolute: headline },
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: "Muster AI", url: path, title: headline, description, images },
    twitter: { card: "summary_large_image", title: headline, description, images },
  };
}
