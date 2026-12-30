import type { Metadata } from "next";
import Link from "next/link";
import ProductTour from "@/components/marketing/muster-home/ProductTour";
import { pageMetadata } from "@/lib/og";
import "../muster-home.css";
import "@/components/marketing/muster-home/pro.css";
import "@/components/marketing/integrations/integrations.css";

export const metadata: Metadata = pageMetadata({
  title: "Product Tour: Click Through Muster | Muster AI",
  description:
    "Click through Muster AI with sample data. Follow one at-risk account from the first warning to a renewal plan, in eight clicks.",
  path: "/tour",
});

export default function TourPage() {
  return (
    <div className="mh mh-pro pg">
      <div className="pg-wrap">
        <h1>Click through Muster.</h1>
        <p className="pg-lede">
          Follow a sample account from a risk signal to a renewal plan. Eight clicks, no sign-up. Click the highlighted
          spot to move on.
        </p>
      </div>
      <ProductTour />
      <div className="pg-wrap">
        <div className="pg-end">
          <p>Want to see it with your own accounts?</p>
          <Link href="/free-trial" className="mh-btn mh-btn-violet">
            Start free trial
          </Link>
        </div>
      </div>
    </div>
  );
}
